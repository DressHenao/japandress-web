import {
  AiSettings,
  DailyVerb,
  DialogueAiTurn,
  DialogueMessage,
  DialogueScenario,
  DictionaryEntry,
  ScratchLesson,
  SentenceCheckMode,
  SentenceCheckResult,
  VerbSpace
} from '../types/japanese';
import { capitalize, containsJapanese, romajiToHiragana, toRomaji } from '../data/romajiConverter';
import { analyzeSentenceOffline } from '../data/sentenceAnalyzer';
import { createDailyVerbFromAi } from '../data/verbCurriculum';

export const GEMINI_MODELS: Array<{ id: string; label: string }> = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Recommended · Free tier)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Fastest)' }
];

export interface WebLlmModelOption {
  id: string;
  label: string;
  sizeLabel: string;
  vramNote: string;
}

export const WEBLLM_MODELS: WebLlmModelOption[] = [
  {
    id: 'Qwen3-4B-q4f16_1-MLC',
    label: 'Qwen3 4B (Recommended)',
    sizeLabel: '~2.5 GB',
    vramNote: 'Best balance of smart Japanese grammar & speed (5+ GB VRAM)'
  },
  {
    id: 'Qwen2.5-3B-Instruct-q4f16_1-MLC',
    label: 'Qwen2.5 3B (Lighter)',
    sizeLabel: '~1.8 GB',
    vramNote: 'Great for standard laptops with 4 GB VRAM'
  },
  {
    id: 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
    label: 'Qwen2.5 1.5B (Compact)',
    sizeLabel: '~1.1 GB',
    vramNote: 'Fastest download, basic Japanese tutoring'
  }
];

export interface WebLlmStatus {
  state: 'idle' | 'loading' | 'ready' | 'error';
  progress: number;
  text: string;
  loadedModelId?: string;
}

type WebLlmEngineLike = {
  chat: {
    completions: {
      create: (req: {
        messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
        temperature?: number;
        max_tokens?: number;
        response_format?: { type: 'json_object' };
      }) => Promise<{ choices: Array<{ message?: { content?: string } }> }>;
    };
  };
};

let webLlmEngine: WebLlmEngineLike | null = null;
let loadedModelId: string | null = null;

export function isWebGpuAvailable(): boolean {
  return typeof navigator !== 'undefined' && 'gpu' in navigator;
}

export async function initWebLlmEngine(
  modelId: string,
  onProgress: (status: WebLlmStatus) => void
): Promise<void> {
  if (webLlmEngine && loadedModelId === modelId) {
    onProgress({ state: 'ready', progress: 1, text: `${modelId} is ready!`, loadedModelId: modelId });
    return;
  }
  if (!isWebGpuAvailable()) {
    const errText = 'WebGPU is not available in this browser. Try desktop Chrome/Edge or use Gemini BYOK in Settings.';
    onProgress({ state: 'error', progress: 0, text: errText });
    throw new Error(errText);
  }

  onProgress({ state: 'loading', progress: 0.02, text: 'Initializing WebLLM runtime…' });
  try {
    const webllm = await import('@mlc-ai/web-llm');
    const engine = await webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (report) => {
        onProgress({
          state: 'loading',
          progress: report.progress ?? 0,
          text: report.text || 'Downloading model from Hugging Face…'
        });
      }
    });
    webLlmEngine = engine as unknown as WebLlmEngineLike;
    loadedModelId = modelId;
    onProgress({ state: 'ready', progress: 1, text: 'Local WebGPU AI ready!', loadedModelId: modelId });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to load WebGPU model.';
    onProgress({ state: 'error', progress: 0, text: msg });
    throw err;
  }
}

export function isWebLlmReady(modelId: string): boolean {
  return Boolean(webLlmEngine && loadedModelId === modelId);
}

/**
 * Calls the active AI backend (WebLLM or Gemini BYOK) asking for strict JSON, eliminating
 * the fragile regex parsing & cascading fallback bugs from the Android version.
 */
async function callStructuredAi<T>(
  settings: AiSettings,
  systemPrompt: string,
  userPrompt: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }> = []
): Promise<{ data: T; source: 'webllm' | 'gemini' } | null> {
  if (settings.mode === 'webllm' && webLlmEngine) {
    const resp = await webLlmEngine.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history,
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.25,
      max_tokens: 420,
      response_format: { type: 'json_object' }
    });
    const raw = resp.choices[0]?.message?.content ?? '';
    const cleaned = raw.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Local AI returned invalid JSON.');
    return { data: JSON.parse(jsonMatch[0]) as T, source: 'webllm' };
  }

  if (settings.mode === 'gemini_byok' && settings.geminiApiKey.trim()) {
    const apiKey = settings.geminiApiKey.trim();
    const model =
      settings.geminiModel && settings.geminiModel !== 'gemini-2.5-flash'
        ? settings.geminiModel
        : 'gemini-4-hydrogen';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const contents = [
      ...history.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      { role: 'user', parts: [{ text: userPrompt }] }
    ];
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 2048,
          responseMimeType: 'application/json'
        }
      })
    });
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      try {
        const errJson = (await resp.json()) as { error?: { message?: string } };
        if (errJson.error?.message) msg = `${resp.status}: ${errJson.error.message}`;
      } catch {
        const errText = await resp.text().catch(() => '');
        if (errText) msg = `${resp.status}: ${errText.slice(0, 160)}`;
      }
      throw new Error(`Gemini API error (${msg})`);
    }
    const payload = (await resp.json()) as {
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
    };
    const parts = payload.candidates?.[0]?.content?.parts ?? [];
    const nonThoughtText = parts
      .filter((p) => !p.thought && typeof p.text === 'string')
      .map((p) => p.text)
      .join('')
      .trim();
    const raw = (nonThoughtText || parts.map((p) => p.text ?? '').join('')).trim();
    const stripped = raw
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    const jsonMatch = stripped.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      const reason = payload.candidates?.[0]?.finishReason || 'unknown';
      throw new Error(`Gemini returned non-JSON output (finishReason=${reason}). Preview: ${stripped.slice(0, 80)}`);
    }
    return { data: JSON.parse(jsonMatch[0]) as T, source: 'gemini' };
  }

  return null;
}

export async function testGeminiApiKey(
  apiKey: string,
  model = 'gemini-4-hydrogen'
): Promise<{ ok: boolean; message: string }> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) return { ok: false, message: 'Please paste a Gemini API key first.' };

  const targetModel = model === 'gemini-2.5-flash' ? 'gemini-4-hydrogen' : model;
  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': cleanKey
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: 'Reply with the single word: OK' }] }],
          generationConfig: { maxOutputTokens: 16 }
        })
      }
    );
    if (!resp.ok) {
      let detail = `HTTP ${resp.status}`;
      try {
        const errJson = (await resp.json()) as { error?: { message?: string } };
        if (errJson.error?.message) detail = `${resp.status}: ${errJson.error.message}`;
      } catch {
        // ignore
      }
      return { ok: false, message: detail };
    }
    return { ok: true, message: `Connected successfully using ${targetModel}!` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Network error reaching Gemini API.'
    };
  }
}

export async function checkSentenceWithAi(
  settings: AiSettings,
  userInput: string,
  mode: SentenceCheckMode
): Promise<SentenceCheckResult> {
  const offline = analyzeSentenceOffline(userInput, mode);
  if (settings.mode === 'offline') return offline;

  try {
    const system = `You are a friendly, accurate Japanese grammar & particle tutor for beginners.
Return ONLY valid JSON with these exact keys:
{
  "isCorrect": boolean,
  "correctedJapanese": "natural polite Japanese in hiragana/katakana (spaced for beginners)",
  "englishMeaning": "short clear English translation",
  "particles": [{"particle": "で", "romaji": "de", "role": "action place"}],
  "shortWhy": "1 crisp encouraging English sentence (max 18 words)"
}`;
    const task =
      mode === 'RECOMMEND_PARTICLE'
        ? 'Fill any "_" blanks with the best Japanese particle(s) and explain why.'
        : 'Check if this Japanese/romaji sentence is natural and fix any particle or grammar mistakes.';
    const res = await callStructuredAi<{
      isCorrect: boolean;
      correctedJapanese: string;
      englishMeaning: string;
      particles?: Array<{ particle: string; romaji: string; role: string }>;
      shortWhy: string;
    }>(settings, system, `${task}\nStudent input: "${userInput}"\nKana reading: "${romajiToHiragana(userInput)}"`);

    if (!res) return offline;
    const jp = containsJapanese(res.data.correctedJapanese)
      ? res.data.correctedJapanese.trim()
      : offline.correctedJapanese;
    return {
      id: `chk_${Date.now()}`,
      originalInput: userInput,
      isCorrect: Boolean(res.data.isCorrect),
      correctedJapanese: jp,
      correctedRomaji: toRomaji(jp),
      englishMeaning: res.data.englishMeaning || '',
      recommendedParticles: res.data.particles?.length ? res.data.particles.slice(0, 4) : offline.recommendedParticles,
      shortWhy: res.data.shortWhy || offline.shortWhy,
      source: res.source
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'AI request failed';
    return {
      ...offline,
      shortWhy: `${offline.shortWhy} (AI note: ${errMsg})`
    };
  }
}

export async function continueDialogueWithAi(
  settings: AiSettings,
  scenario: DialogueScenario,
  history: DialogueMessage[],
  userReply: string
): Promise<DialogueAiTurn> {
  if (settings.mode !== 'offline') {
    try {
      const system = `You are a warm, accurate native Japanese teacher.
Scenario: ${scenario.title} — ${scenario.settingDescription}.
If the user asks an open question in English, answer clearly in tutorFeedback AND provide a natural beginner Japanese example in replyJapanese.
Otherwise, reply naturally in character using polite beginner hiragana/katakana (no kanji) and ask a short follow-up question.
Return ONLY valid JSON:
{
  "replyJapanese": "pure Japanese hiragana/katakana only, spaced for beginners",
  "replyEnglish": "clean English translation of replyJapanese",
  "tutorFeedback": "1-2 short helpful English sentences (tip or direct answer)",
  "suggestedReplies": [
    {"hiragana": "polite beginner reply", "english": "English meaning"},
    {"hiragana": "another reply option", "english": "English meaning"}
  ]
}`;
      // Build clean alternating user -> assistant history excluding the current userReply
      const priorMessages =
        history.length > 0 && history[history.length - 1].isUser && history[history.length - 1].japanese === userReply
          ? history.slice(0, -1)
          : history;
      const firstUserIdx = priorMessages.findIndex((m) => m.isUser);
      const validSlice = firstUserIdx >= 0 ? priorMessages.slice(firstUserIdx).slice(-6) : [];
      const chatHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [];
      for (const m of validSlice) {
        const role: 'user' | 'assistant' = m.isUser ? 'user' : 'assistant';
        if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === role) continue;
        chatHistory.push({
          role,
          content: m.isUser ? m.japanese : `${m.japanese} (${m.english || ''})`
        });
      }
      if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === 'user') {
        chatHistory.pop();
      }
      const res = await callStructuredAi<{
        replyJapanese: string;
        replyEnglish: string;
        tutorFeedback: string;
        suggestedReplies?: Array<{ hiragana: string; english: string }>;
      }>(settings, system, userReply, chatHistory);

      if (res) {
        const jp = res.data.replyJapanese?.trim() || 'わかりました！ もう いちど おしえて ください。';
        const hints = (res.data.suggestedReplies || [])
          .filter((h) => h.hiragana)
          .slice(0, 3)
          .map((h) => ({
            hiragana: h.hiragana,
            romaji: capitalize(toRomaji(h.hiragana)),
            english: h.english || ''
          }));
        return {
          replyJapanese: jp,
          replyRomaji: capitalize(toRomaji(jp)),
          replyEnglish: res.data.replyEnglish || '',
          tutorFeedback: res.data.tutorFeedback || '',
          suggestedReplies: hints.length ? hints : scenario.starterHints
        };
      }
    } catch (err) {
      return {
        replyJapanese: 'すみません、いま AI に つながりません。',
        replyRomaji: 'Sumimasen, ima AI ni tsunagarimasen.',
        replyEnglish: 'Sorry, I could not reach the AI right now.',
        tutorFeedback: err instanceof Error ? err.message : 'Check your AI Settings or switch to Offline mode.',
        suggestedReplies: scenario.starterHints
      };
    }
  }

  // Instant offline roleplay response so Dialogue is still interactive with zero setup!
  const lower = userReply.toLowerCase();
  if (lower.includes('cat') || userReply.includes('ねこ')) {
    return {
      replyJapanese: 'わたし は ねこ を かって います。',
      replyRomaji: 'Watashi wa neko o katte imasu.',
      replyEnglish: 'I have a pet cat.',
      tutorFeedback: 'Offline tip: For owning pets, use かって います (or ねこ が います), never あります! Enable WebGPU AI or Gemini in Settings for open-ended chat.',
      suggestedReplies: scenario.starterHints
    };
  }
  if (lower.includes('は') && lower.includes('が')) {
    return {
      replyJapanese: 'わたし は ねこ が すき です。',
      replyRomaji: 'Watashi wa neko ga suki desu.',
      replyEnglish: 'I like cats.',
      tutorFeedback: 'は sets the broad topic ("As for me…"), while が spotlights the specific subject or what you like/can do.',
      suggestedReplies: scenario.starterHints
    };
  }
  const jp = romajiToHiragana(userReply);
  return {
    replyJapanese: 'いいですね！ とても じょうず です。もう すこし おしえて ください。',
    replyRomaji: 'Ii desu ne! Totemo jouzu desu. Mou sukoshi oshiete kudasai.',
    replyEnglish: 'That sounds great! Very good. Please tell me a bit more.',
    tutorFeedback: `You said: "${jp}". Enable free Local WebGPU AI or a Gemini key in AI Settings (top right) for full dynamic conversations!`,
    suggestedReplies: scenario.starterHints
  };
}

export async function lookupWordWithAi(
  settings: AiSettings,
  query: string
): Promise<DictionaryEntry> {
  if (settings.mode === 'offline') {
    throw new Error('Enable Local WebGPU AI or a free Gemini key in AI Settings to define words outside the built-in dictionary.');
  }
  const system = `You are a precise Japanese dictionary for beginners.
Return ONLY valid JSON:
{
  "japanese": "word in hiragana or katakana only",
  "kanji": "common kanji form or empty string",
  "english": "clear English meaning",
  "partOfSpeech": "NOUN | VERB | ADJECTIVE | PARTICLE | EXPRESSION | TIME_NUMBER",
  "exampleJapanese": "1 natural short polite beginner sentence in hiragana/katakana with spaces",
  "exampleEnglish": "English translation of the example"
}`;
  const res = await callStructuredAi<{
    japanese: string;
    kanji?: string;
    english: string;
    partOfSpeech?: DictionaryEntry['partOfSpeech'];
    exampleJapanese: string;
    exampleEnglish: string;
  }>(settings, system, `Define or translate into beginner Japanese: "${query}"`);

  if (!res || !containsJapanese(res.data.japanese)) {
    throw new Error(`Could not find a Japanese translation for "${query}".`);
  }
  const jp = res.data.japanese.trim();
  const exJp = res.data.exampleJapanese?.trim() || `これ は ${jp} です。`;
  return {
    id: `ai_dict_${Date.now()}`,
    japanese: jp,
    kanji: res.data.kanji || '',
    romaji: toRomaji(jp),
    english: res.data.english || query,
    partOfSpeech: res.data.partOfSpeech || 'NOUN',
    exampleJapanese: exJp,
    exampleRomaji: capitalize(toRomaji(exJp)),
    exampleEnglish: res.data.exampleEnglish || `This is ${query}.`,
    isAiGenerated: true
  };
}

export async function generateFiveVerbsForSpaceWithAi(
  settings: AiSettings,
  space: VerbSpace,
  spaceTag: string,
  dialogueId: string,
  excludeHiragana: string[]
): Promise<DailyVerb[]> {
  if (settings.mode === 'offline') {
    return [];
  }
  const system = `You are a native Japanese teacher for beginners.
Generate 5 NEW, practical beginner Japanese verbs for the topic "${spaceTag}".
Do NOT repeat any of these verbs: ${excludeHiragana.join(', ')}.
Use hiragana ONLY (no kanji).
Return ONLY valid JSON:
{
  "verbs": [
    {
      "hiragana": "dictionary form in hiragana",
      "politeMasu": "polite -masu form in hiragana",
      "meaning": "short English meaning starting with 'to ...'",
      "group": "Godan or Ichidan or Irregular",
      "exampleJp": "short natural beginner sentence in hiragana with spaces",
      "exampleEn": "English translation"
    }
  ]
}`;
  const res = await callStructuredAi<{
    verbs?: Array<{
      hiragana: string;
      politeMasu: string;
      meaning: string;
      group?: string;
      exampleJp?: string;
      exampleEn?: string;
    }>;
  }>(settings, system, `Give 5 fresh everyday Japanese verbs for: ${spaceTag}`);

  if (!res || !Array.isArray(res.data.verbs)) return [];
  return res.data.verbs
    .filter((v) => v.hiragana && containsJapanese(v.hiragana))
    .slice(0, 5)
    .map((v, idx) => createDailyVerbFromAi(space, spaceTag, dialogueId, v, idx));
}

interface OfflineLadderTemplate {
  title: string;
  emoji: string;
  nounJp: string;
  nounEn: string;
  placeJp: string;
  placeEn: string;
  verbJp: string;
  verbEn: string;
  particle: 'を' | 'に' | 'へ';
  whWordJp: string;
  whWordEn: string;
}

const OFFLINE_LADDER_TEMPLATES: OfflineLadderTemplate[] = [
  {
    title: 'Buying Things (かいます)', emoji: '🛍️',
    nounJp: 'りんご', nounEn: 'apple', placeJp: 'スーパー', placeEn: 'supermarket',
    verbJp: 'かいます', verbEn: 'buy', particle: 'を', whWordJp: 'どこ で', whWordEn: 'Where'
  },
  {
    title: 'Reading Books (よみます)', emoji: '📚',
    nounJp: 'ほん', nounEn: 'book', placeJp: 'としょかん', placeEn: 'library',
    verbJp: 'よみます', verbEn: 'read', particle: 'を', whWordJp: 'なに を', whWordEn: 'What'
  },
  {
    title: 'Watching Movies (みます)', emoji: '🎬',
    nounJp: 'えいが', nounEn: 'movie', placeJp: 'えいがかん', placeEn: 'movie theater',
    verbJp: 'みます', verbEn: 'watch', particle: 'を', whWordJp: 'いつ', whWordEn: 'When'
  },
  {
    title: 'Taking Photos (とります)', emoji: '📷',
    nounJp: 'しゃしん', nounEn: 'photo', placeJp: 'こうえん', placeEn: 'park',
    verbJp: 'とります', verbEn: 'take', particle: 'を', whWordJp: 'どこ で', whWordEn: 'Where'
  },
  {
    title: 'Meeting Friends (あいます)', emoji: '🤝',
    nounJp: 'ともだち', nounEn: 'friend', placeJp: 'えき', placeEn: 'station',
    verbJp: 'あいます', verbEn: 'meet', particle: 'に', whWordJp: 'だれ に', whWordEn: 'Who'
  },
  {
    title: 'Studying Japanese (べんきょうします)', emoji: '✏️',
    nounJp: 'にほんご', nounEn: 'Japanese', placeJp: 'へや', placeEn: 'room',
    verbJp: 'べんきょうします', verbEn: 'study', particle: 'を', whWordJp: 'どうして', whWordEn: 'Why'
  },
  {
    title: 'Riding the Bus (のります)', emoji: '🚌',
    nounJp: 'バス', nounEn: 'bus', placeJp: 'えき', placeEn: 'station',
    verbJp: 'のります', verbEn: 'board / ride', particle: 'に', whWordJp: 'どこ で', whWordEn: 'Where'
  }
];

function buildProceduralLadder(tpl: OfflineLadderTemplate, orderNumber: number): ScratchLesson {
  const id = `gen_ladder_${Date.now()}_${orderNumber}`;
  const s1 = `${tpl.nounJp} ${tpl.particle} ${tpl.verbJp}。`;
  const sYesNo = `${tpl.nounJp} ${tpl.particle} ${tpl.verbJp} か？`;
  const sPlace = `${tpl.placeJp} で ${tpl.nounJp} ${tpl.particle} ${tpl.verbJp}。`;
  const sWh = `${tpl.whWordJp} ${tpl.verbJp} か？`;
  const practiceTiles = [tpl.placeJp, 'で', tpl.nounJp, tpl.particle, tpl.verbJp];

  return {
    id,
    orderNumber,
    title: tpl.title,
    focusVerbJapanese: tpl.verbJp,
    focusVerbRomaji: toRomaji(tpl.verbJp),
    focusVerbEnglish: `to ${tpl.verbEn}`,
    emoji: tpl.emoji,
    summary: `Auto-generated ladder: ${tpl.nounJp} (${tpl.nounEn}) → ${tpl.verbJp} → Yes/No → ${tpl.placeJp} で…`,
    steps: [
      {
        id: `${id}_1`, stepTag: 'Step 1 · Word', japanese: tpl.nounJp,
        romaji: capitalize(toRomaji(tpl.nounJp)), english: tpl.nounEn,
        shortNote: 'Start with the core noun. Tap Listen to hear it!'
      },
      {
        id: `${id}_2`, stepTag: 'Step 2 · Verb', japanese: tpl.verbJp,
        romaji: capitalize(toRomaji(tpl.verbJp)), english: `to ${tpl.verbEn} (polite)`,
        shortNote: 'Remember: the verb always sits at the very end.'
      },
      {
        id: `${id}_3`, stepTag: 'Step 3 · First Sentence', japanese: s1,
        romaji: capitalize(toRomaji(s1)), english: `I ${tpl.verbEn} ${tpl.nounEn}.`,
        shortNote: `Connect ${tpl.nounJp} to ${tpl.verbJp} with ${tpl.particle}.`,
        breakdown: [
          { japanese: tpl.nounJp, romaji: toRomaji(tpl.nounJp), meaning: tpl.nounEn },
          { japanese: tpl.particle, romaji: toRomaji(tpl.particle), meaning: 'particle' },
          { japanese: tpl.verbJp, romaji: toRomaji(tpl.verbJp), meaning: tpl.verbEn }
        ]
      },
      {
        id: `${id}_4`, stepTag: 'Step 4 · Yes/No Question', japanese: sYesNo,
        romaji: capitalize(toRomaji(sYesNo)), english: `Do you ${tpl.verbEn} ${tpl.nounEn}?`,
        shortNote: 'Just add か at the end — no word order change!'
      },
      {
        id: `${id}_5`, stepTag: 'Step 5 · Add Place (で)', japanese: sPlace,
        romaji: capitalize(toRomaji(sPlace)), english: `I ${tpl.verbEn} ${tpl.nounEn} at the ${tpl.placeEn}.`,
        shortNote: `Use で after ${tpl.placeJp} to mark where the action happens.`,
        breakdown: [
          { japanese: tpl.placeJp, romaji: toRomaji(tpl.placeJp), meaning: tpl.placeEn },
          { japanese: 'で', romaji: 'de', meaning: 'at (action)' },
          { japanese: tpl.nounJp, romaji: toRomaji(tpl.nounJp), meaning: tpl.nounEn },
          { japanese: tpl.particle, romaji: toRomaji(tpl.particle), meaning: 'particle' },
          { japanese: tpl.verbJp, romaji: toRomaji(tpl.verbJp), meaning: tpl.verbEn }
        ]
      },
      {
        id: `${id}_6`, stepTag: `Step 6 · Ask ${tpl.whWordEn}?`, japanese: sWh,
        romaji: capitalize(toRomaji(sWh)), english: `${tpl.whWordEn} do you ${tpl.verbEn}?`,
        shortNote: `Use ${tpl.whWordJp} + ${tpl.verbJp} か？`
      },
      {
        id: `${id}_7`, stepTag: 'Step 7 · Your Turn!', japanese: practiceTiles.join(' '),
        romaji: capitalize(toRomaji(practiceTiles.join(' '))),
        english: `I ${tpl.verbEn} ${tpl.nounEn} at the ${tpl.placeEn}.`,
        shortNote: 'Snap the tiles in order to build the full Japanese sentence!',
        isPracticeStep: true,
        practiceBoxOrder: practiceTiles
      }
    ]
  };
}

export async function generateSentenceLadder(
  settings: AiSettings,
  orderNumber: number,
  topicHint: string,
  existingTitles: string[]
): Promise<{ lesson: ScratchLesson; source: 'offline' | 'webllm' | 'gemini' }> {
  if (settings.mode !== 'offline') {
    try {
      const cleanTopic = topicHint.trim() || 'a useful everyday Japanese situation (different from existing lessons)';
      const system = `You are a native Japanese teacher designing a progressive "Sentence Ladder" for beginners.
Use ONLY hiragana/katakana with beginner spaces between words (NO kanji).
Avoid repeating these existing lessons: ${existingTitles.join(', ')}.
Return ONLY valid JSON:
{
  "title": "Short English title with Japanese verb in parens, e.g. Ordering Ramen (たのみます)",
  "emoji": "1 fitting emoji",
  "focusVerbJapanese": "polite -masu verb in hiragana",
  "focusVerbEnglish": "to ...",
  "nounJp": "key noun in hiragana/katakana",
  "nounEn": "English noun",
  "firstSentenceJp": "short sentence using noun + verb",
  "firstSentenceEn": "English translation",
  "yesNoJp": "same sentence + か？",
  "yesNoEn": "Do you ...?",
  "expandedJp": "full sentence with place/time + noun + verb (spaced cleanly)",
  "expandedEn": "English translation",
  "whQuestionJp": "natural WH-question using this verb + か？",
  "whQuestionEn": "English WH-question",
  "practiceTiles": ["chunk1", "particle", "chunk2", "particle", "verb"]
}`;
      const res = await callStructuredAi<{
        title: string;
        emoji?: string;
        focusVerbJapanese: string;
        focusVerbEnglish: string;
        nounJp: string;
        nounEn: string;
        firstSentenceJp: string;
        firstSentenceEn: string;
        yesNoJp: string;
        yesNoEn: string;
        expandedJp: string;
        expandedEn: string;
        whQuestionJp: string;
        whQuestionEn: string;
        practiceTiles?: string[];
      }>(settings, system, `Create a beginner Japanese Sentence Ladder for topic: ${cleanTopic}`);

      if (res && containsJapanese(res.data.expandedJp)) {
        const d = res.data;
        const id = `ai_ladder_${Date.now()}`;
        const tiles =
          d.practiceTiles && d.practiceTiles.length >= 3
            ? d.practiceTiles
            : d.expandedJp.replace(/[。！？]/g, '').split(/\s+/).filter(Boolean);
        const lesson: ScratchLesson = {
          id,
          orderNumber,
          title: d.title || 'Custom Ladder',
          focusVerbJapanese: d.focusVerbJapanese || '',
          focusVerbRomaji: toRomaji(d.focusVerbJapanese || ''),
          focusVerbEnglish: d.focusVerbEnglish || '',
          emoji: d.emoji || '✨',
          summary: `AI-generated ladder for ${cleanTopic}`,
          steps: [
            {
              id: `${id}_1`, stepTag: 'Step 1 · Word', japanese: d.nounJp,
              romaji: capitalize(toRomaji(d.nounJp)), english: d.nounEn,
              shortNote: 'Start with the key word for this ladder.'
            },
            {
              id: `${id}_2`, stepTag: 'Step 2 · Verb', japanese: d.focusVerbJapanese,
              romaji: capitalize(toRomaji(d.focusVerbJapanese)), english: d.focusVerbEnglish,
              shortNote: 'Polite verb ending — always sits at the end!'
            },
            {
              id: `${id}_3`, stepTag: 'Step 3 · First Sentence', japanese: d.firstSentenceJp,
              romaji: capitalize(toRomaji(d.firstSentenceJp)), english: d.firstSentenceEn,
              shortNote: 'Snap the word and verb together.'
            },
            {
              id: `${id}_4`, stepTag: 'Step 4 · Yes/No Question', japanese: d.yesNoJp,
              romaji: capitalize(toRomaji(d.yesNoJp)), english: d.yesNoEn,
              shortNote: 'Keep the exact same order and add か!'
            },
            {
              id: `${id}_5`, stepTag: 'Step 5 · Full Sentence', japanese: d.expandedJp,
              romaji: capitalize(toRomaji(d.expandedJp)), english: d.expandedEn,
              shortNote: 'Expanded everyday sentence with full context.'
            },
            {
              id: `${id}_6`, stepTag: 'Step 6 · WH-Question', japanese: d.whQuestionJp,
              romaji: capitalize(toRomaji(d.whQuestionJp)), english: d.whQuestionEn,
              shortNote: 'Practice asking a WH-question with this verb.'
            },
            {
              id: `${id}_7`, stepTag: 'Step 7 · Your Turn!', japanese: tiles.join(' '),
              romaji: capitalize(toRomaji(tiles.join(' '))), english: d.expandedEn,
              shortNote: 'Build the full sentence by tapping the tiles in order!',
              isPracticeStep: true,
              practiceBoxOrder: tiles
            }
          ]
        };
        return { lesson, source: res.source };
      }
    } catch {
      // fall through cleanly to offline procedural ladder
    }
  }

  // Pick an unused offline template (or cycle cleanly)
  const unused = OFFLINE_LADDER_TEMPLATES.filter((t) => !existingTitles.includes(t.title));
  const chosen = unused[0] ?? OFFLINE_LADDER_TEMPLATES[(orderNumber - 1) % OFFLINE_LADDER_TEMPLATES.length];
  return { lesson: buildProceduralLadder(chosen, orderNumber), source: 'offline' };
}
