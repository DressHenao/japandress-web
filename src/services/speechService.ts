import { toHiragana, toRomaji } from '../data/romajiConverter';

/**
 * Strips Latin letters, romaji, English words, and parenthetical annotations so browser TTS
 * ONLY pronounces pure Japanese script (Hiragana, Katakana, Kanji).
 */
export function extractJapaneseOnly(raw: string): string {
  if (!raw.trim()) return '';
  const withoutAnnotations = raw
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/\[[^\]]*]/g, '');
  const japaneseOnly = withoutAnnotations.replace(
    /[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFFー々。、！？]/g,
    ''
  );
  return /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(japaneseOnly) ? japaneseOnly : '';
}

export function speakJapanese(text: string, rate = 0.88): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const cleaned = extractJapaneseOnly(text);
  if (!cleaned) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleaned);
  utterance.lang = 'ja-JP';
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const jpVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jpVoice) utterance.voice = jpVoice;

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\s。、！？!?.,'"「」()\-]/g, '')
    .trim();
}

function phoneticNormalize(romaji: string): string {
  return romaji
    .replaceAll('shi', 'si')
    .replaceAll('chi', 'ti')
    .replaceAll('tsu', 'tu')
    .replaceAll('fu', 'hu')
    .replaceAll('wo', 'o')
    .replaceAll('ou', 'o')
    .replaceAll('oo', 'o')
    .replaceAll('uu', 'u')
    .replaceAll('ee', 'e')
    .replaceAll('ii', 'i')
    .replaceAll('aa', 'a')
    .replaceAll('c', 'k')
    .replaceAll('l', 'r')
    .replace(/([a-z])\1+/g, '$1');
}

function levenshtein(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export function isPronunciationMatch(
  spoken: string,
  targetJapanese: string,
  targetRomaji: string,
  targetEnglish = ''
): boolean {
  const spokenNorm = normalizeText(spoken);
  const targetJpNorm = normalizeText(targetJapanese);
  if (!spokenNorm) return false;
  if (spokenNorm === targetJpNorm || (targetJpNorm.length >= 2 && spokenNorm.includes(targetJpNorm))) {
    return true;
  }

  // Katakana loanword tolerance (e.g., browser hears "coffee" for コーヒー)
  if (/[\u30A0-\u30FF]/.test(targetJapanese) && targetEnglish.trim()) {
    const parts = targetEnglish
      .toLowerCase()
      .split(/[/,()]/)
      .map(normalizeText)
      .filter((p) => p.length >= 3);
    if (parts.some((eng) => spokenNorm === eng || spokenNorm.includes(eng))) return true;
  }

  const spokenKana = toHiragana(spokenNorm);
  const targetKana = toHiragana(targetJpNorm);
  if (spokenKana === targetKana || (targetKana.length >= 2 && spokenKana.includes(targetKana))) {
    return true;
  }

  const spokenRomaji = normalizeText(toRomaji(spoken));
  const targetRomajiNorm = normalizeText(targetRomaji);
  if (!spokenRomaji || !targetRomajiNorm) return false;
  if (
    spokenRomaji === targetRomajiNorm ||
    spokenRomaji.includes(targetRomajiNorm) ||
    (spokenRomaji.length >= 3 && targetRomajiNorm.includes(spokenRomaji))
  ) {
    return true;
  }

  const softSpoken = phoneticNormalize(spokenRomaji);
  const softTarget = phoneticNormalize(targetRomajiNorm);
  if (softSpoken === softTarget) return true;
  if (softTarget.length >= 2 && softSpoken.includes(softTarget)) return true;

  const dist = levenshtein(softSpoken, softTarget);
  if (softTarget.length >= 3 && softTarget.length <= 5 && dist <= 1) return true;
  const maxLen = Math.max(softSpoken.length, softTarget.length);
  return maxLen > 0 && 1 - dist / maxLen >= 0.68;
}

export interface SpeechRecognitionHandle {
  isSupported: boolean;
  start: (
    onResult: (candidates: string[]) => void,
    onPartial: (text: string) => void,
    onError: (msg: string) => void,
    onEnd: () => void
  ) => void;
  stop: () => void;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

export function createJapaneseSpeechRecognizer(): SpeechRecognitionHandle {
  const SpeechRecCtor =
    typeof window !== 'undefined'
      ? ((window as unknown as Record<string, unknown>).SpeechRecognition ||
          (window as unknown as Record<string, unknown>).webkitSpeechRecognition)
      : undefined;

  let activeRec: BrowserSpeechRecognition | null = null;

  return {
    isSupported: Boolean(SpeechRecCtor),
    start(onResult, onPartial, onError, onEnd) {
      if (!SpeechRecCtor) {
        onError('Speech recognition is not supported in this browser (try Chrome, Edge, or Safari).');
        onEnd();
        return;
      }
      stopSpeaking();
      try {
        activeRec?.abort();
      } catch {
        // ignore
      }
      const rec = new (SpeechRecCtor as new () => BrowserSpeechRecognition)();
      activeRec = rec;
      rec.lang = 'ja-JP';
      rec.interimResults = true;
      rec.maxAlternatives = 6;
      rec.continuous = false;

      const seenPartials: string[] = [];
      let delivered = false;

      rec.onresult = (event) => {
        const lastIdx = event.results.length - 1;
        if (lastIdx < 0) return;
        const result = event.results[lastIdx];
        const alts: string[] = [];
        for (let i = 0; i < result.length; i++) {
          const t = result[i].transcript.trim();
          if (t) alts.push(t);
        }
        if (result.isFinal) {
          delivered = true;
          const all = Array.from(new Set([...alts, ...seenPartials.reverse()]));
          onResult(all);
        } else if (alts[0]) {
          onPartial(alts[0]);
          if (!seenPartials.includes(alts[0])) seenPartials.push(alts[0]);
        }
      };

      rec.onerror = (ev) => {
        if (ev.error === 'no-speech' && seenPartials.length > 0 && !delivered) {
          delivered = true;
          onResult([...seenPartials].reverse());
          return;
        }
        if (ev.error === 'not-allowed') {
          onError('Microphone permission denied. Please allow microphone access in your browser.');
        } else if (ev.error === 'no-speech') {
          onError("Didn't catch any speech — tap Speak and try again.");
        } else if (ev.error !== 'aborted') {
          onError(`Voice input error (${ev.error}). Please try again.`);
        }
      };

      rec.onend = () => {
        if (!delivered && seenPartials.length > 0) {
          delivered = true;
          onResult([...seenPartials].reverse());
        }
        onEnd();
      };

      try {
        rec.start();
      } catch (e) {
        onError(e instanceof Error ? e.message : 'Could not start microphone.');
        onEnd();
      }
    },
    stop() {
      try {
        activeRec?.stop();
      } catch {
        // ignore
      }
    }
  };
}
