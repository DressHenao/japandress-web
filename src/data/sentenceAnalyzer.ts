import {
  ParticleRecommendation,
  SentenceCheckMode,
  SentenceCheckResult
} from '../types/japanese';
import { romajiToHiragana, toRomaji } from './romajiConverter';

const PRONOUNS = new Set(['わたし', 'あなた', 'かれ', 'かのじょ', 'わたしたち', 'かれら']);
const PLACES = new Set([
  'いえ', 'えき', 'こうえん', 'がっこう', 'びょういん', 'みせ', 'カフェ', 'ホテル',
  'へや', 'ロビー', 'キッチン', 'スーパー', 'レストラン', 'にほん', 'しぶや', 'しんじゅく',
  'ここ', 'そこ', 'あそこ', 'どこ', 'としょかん', 'くうこう', 'ぎんこう'
]);
const VEHICLES = new Set([
  'でんしゃ', 'バス', 'くるま', 'じてんしゃ', 'タクシー', 'ひこうき', 'ちかてつ', 'ふね'
]);
const TOOLS = new Set(['ペン', 'はし', 'スマホ', 'カード', 'にほんご', 'えいご']);
const PEOPLE = new Set(['ともだち', 'せんせい', 'かぞく', 'こども', 'はは', 'ちち', 'ひと', 'てんいん', 'だれ']);
const BOARDING_VERBS = ['のります', 'のりません', 'のりました', 'のる'];
const MOTION_VERBS = ['いきます', 'いきません', 'いきました', 'いく', 'きます', 'きません', 'きました', 'くる', 'かえります', 'かえりました', 'かえる'];
const EXISTENCE_VERBS = ['います', 'いません', 'いました', 'あります', 'ありません', 'ありました'];
const LIKING_WORDS = ['すき', 'きらい', 'ほしい', 'じょうず', 'できます', 'できません'];
const WH_WORDS = new Set(['だれ', 'なに', 'なん', 'どこ', 'いつ', 'いくら', 'どれ']);

function cleanToken(t: string): string {
  return t.replace(/[。、！？!?.,「」()]/g, '').trim();
}

function ensureJapanesePunctuation(s: string): string {
  const trimmed = s.trim();
  if (!trimmed) return '';
  if (/[。！？?!]$/.test(trimmed)) return trimmed;
  if (trimmed.endsWith('か')) return `${trimmed}？`;
  return `${trimmed}。`;
}

function pickParticleForContext(prev: string, next: string, tail: string[]): ParticleRecommendation {
  const last = tail[tail.length - 1] ?? '';

  if (WH_WORDS.has(prev) && (last.endsWith('ます') || last.endsWith('ました') || LIKING_WORDS.some((w) => tail.includes(w)))) {
    return { particle: 'が', romaji: 'ga', role: 'subject after WH-question word (never は!)' };
  }
  if (PRONOUNS.has(prev)) {
    return { particle: 'は', romaji: 'wa', role: 'topic marker' };
  }
  if (VEHICLES.has(prev)) {
    if (BOARDING_VERBS.some((v) => tail.includes(v))) {
      return { particle: 'に', romaji: 'ni', role: 'boarding a vehicle (〜に のる)' };
    }
    return { particle: 'で', romaji: 'de', role: 'means of transport (by train/bus)' };
  }
  if (TOOLS.has(prev)) {
    return { particle: 'で', romaji: 'de', role: 'tool / means used' };
  }
  if (PEOPLE.has(prev)) {
    if (tail.some((w) => ['あいます', 'あう', 'ききます', 'きく', 'あげます'].includes(w))) {
      return { particle: 'に', romaji: 'ni', role: 'target person (meet / ask)' };
    }
    return { particle: 'と', romaji: 'to', role: 'together with a person' };
  }
  if (PLACES.has(prev)) {
    if (MOTION_VERBS.some((v) => tail.includes(v))) {
      return { particle: 'へ', romaji: 'e', role: 'direction / destination' };
    }
    if (EXISTENCE_VERBS.some((v) => tail.includes(v))) {
      return { particle: 'に', romaji: 'ni', role: 'location where something exists' };
    }
    return { particle: 'で', romaji: 'de', role: 'place where an action happens' };
  }
  if (LIKING_WORDS.some((w) => next.startsWith(w) || tail.some((t) => t.startsWith(w)))) {
    return { particle: 'が', romaji: 'ga', role: 'object of liking / ability (すき・できる)' };
  }
  if (EXISTENCE_VERBS.some((v) => tail.includes(v))) {
    return { particle: 'が', romaji: 'ga', role: 'subject with います / あります' };
  }
  return { particle: 'を', romaji: 'o', role: 'direct object of an action verb' };
}

function inferUsedParticles(jp: string): ParticleRecommendation[] {
  const known: Array<[string, string, string]> = [
    ['は', 'wa', 'topic marker'],
    ['が', 'ga', 'subject / identifier'],
    ['を', 'o', 'direct object'],
    ['に', 'ni', 'time / existence / target'],
    ['で', 'de', 'action place / means'],
    ['へ', 'e', 'direction'],
    ['の', 'no', 'possession / noun link'],
    ['と', 'to', 'with / and'],
    ['も', 'mo', 'also / too'],
    ['から', 'kara', 'from / because'],
    ['まで', 'made', 'until / up to'],
    ['か', 'ka', 'question marker']
  ];
  const tokens = jp.split(/\s+/).map(cleanToken);
  return known
    .filter(([p]) => tokens.includes(p))
    .map(([particle, romaji, role]) => ({ particle, romaji, role }))
    .slice(0, 4);
}

export function analyzeSentenceOffline(
  rawInput: string,
  mode: SentenceCheckMode
): SentenceCheckResult {
  const trimmed = rawInput.trim();
  const converted = romajiToHiragana(trimmed);
  const tokens = converted.split(/\s+/).filter(Boolean);
  const cleanTokens = tokens.map(cleanToken);

  // 1. Blank filling mode (e.g. "カフェ _ コーヒー を のみます")
  const hasBlank = tokens.some((t) => t === '_' || t === '?' || t === '[?]');
  if (hasBlank) {
    const filled = [...tokens];
    const recs: ParticleRecommendation[] = [];
    for (let i = 0; i < filled.length; i++) {
      if (filled[i] === '_' || filled[i] === '?' || filled[i] === '[?]') {
        const prev = cleanTokens[i - 1] ?? '';
        const next = cleanTokens[i + 1] ?? '';
        const tail = cleanTokens.slice(i + 1);
        const rec = pickParticleForContext(prev, next, tail);
        filled[i] = rec.particle;
        recs.push(rec);
      }
    }
    const jp = ensureJapanesePunctuation(filled.join(' '));
    const top = recs[0];
    return {
      id: `chk_${Date.now()}`,
      originalInput: trimmed,
      isCorrect: false,
      correctedJapanese: jp,
      correctedRomaji: toRomaji(jp),
      englishMeaning: '',
      recommendedParticles: recs,
      shortWhy: top ? `Use ${top.particle} (${top.romaji}): ${top.role}.` : 'Filled in the best particle.',
      source: 'offline'
    };
  }

  // 2. Check common beginner particle mistakes
  for (let i = 1; i < cleanTokens.length; i++) {
    const prev = cleanTokens[i - 1];
    const curr = cleanTokens[i];
    const tail = cleanTokens.slice(i + 1);

    // わたし わ -> わたし は
    if (curr === 'わ' && PRONOUNS.has(prev)) {
      const fixed = [...tokens];
      fixed[i] = 'は';
      const jp = ensureJapanesePunctuation(fixed.join(' '));
      return {
        id: `chk_${Date.now()}`,
        originalInput: trimmed,
        isCorrect: false,
        correctedJapanese: jp,
        correctedRomaji: toRomaji(jp),
        englishMeaning: '',
        recommendedParticles: [{ particle: 'は', romaji: 'wa', role: 'topic marker (written は, pronounced wa)' }],
        shortWhy: 'The topic particle "wa" is always written は, not わ.',
        source: 'offline'
      };
    }

    // WH-word + は -> WH-word + が (e.g. だれ は きました か -> だれ が)
    if (curr === 'は' && WH_WORDS.has(prev) && !tail.includes('です')) {
      const fixed = [...tokens];
      fixed[i] = 'が';
      const jp = ensureJapanesePunctuation(fixed.join(' '));
      return {
        id: `chk_${Date.now()}`,
        originalInput: trimmed,
        isCorrect: false,
        correctedJapanese: jp,
        correctedRomaji: toRomaji(jp),
        englishMeaning: '',
        recommendedParticles: [{ particle: 'が', romaji: 'ga', role: 'subject after WH-question word' }],
        shortWhy: 'Use が (not は) right after a question word like だれ or なに.',
        source: 'offline'
      };
    }

    // Vehicle + を + のる -> Vehicle + に + のる
    if (curr === 'を' && VEHICLES.has(prev) && BOARDING_VERBS.some((v) => tail.includes(v))) {
      const fixed = [...tokens];
      fixed[i] = 'に';
      const jp = ensureJapanesePunctuation(fixed.join(' '));
      return {
        id: `chk_${Date.now()}`,
        originalInput: trimmed,
        isCorrect: false,
        correctedJapanese: jp,
        correctedRomaji: toRomaji(jp),
        englishMeaning: '',
        recommendedParticles: [{ particle: 'に', romaji: 'ni', role: 'boarding target for のります' }],
        shortWhy: 'のります (to board/ride) takes に, not を.',
        source: 'offline'
      };
    }

    // Place + に + action verb -> Place + で
    if (
      curr === 'に' &&
      PLACES.has(prev) &&
      !MOTION_VERBS.some((v) => tail.includes(v)) &&
      !EXISTENCE_VERBS.some((v) => tail.includes(v)) &&
      tail.some((w) => w.endsWith('ます') || w.endsWith('ました'))
    ) {
      const fixed = [...tokens];
      fixed[i] = 'で';
      const jp = ensureJapanesePunctuation(fixed.join(' '));
      return {
        id: `chk_${Date.now()}`,
        originalInput: trimmed,
        isCorrect: false,
        correctedJapanese: jp,
        correctedRomaji: toRomaji(jp),
        englishMeaning: '',
        recommendedParticles: [{ particle: 'で', romaji: 'de', role: 'place where an action happens' }],
        shortWhy: 'Use で (not に) for the place where an active verb happens.',
        source: 'offline'
      };
    }

    // Object + を + すき / できます -> が
    if (curr === 'を' && LIKING_WORDS.some((w) => tail.some((t) => t.startsWith(w)))) {
      const fixed = [...tokens];
      fixed[i] = 'が';
      const jp = ensureJapanesePunctuation(fixed.join(' '));
      return {
        id: `chk_${Date.now()}`,
        originalInput: trimmed,
        isCorrect: false,
        correctedJapanese: jp,
        correctedRomaji: toRomaji(jp),
        englishMeaning: '',
        recommendedParticles: [{ particle: 'が', romaji: 'ga', role: 'used with すき / できます / ほしい' }],
        shortWhy: 'Use が (not を) before すき, ほしい, or できます.',
        source: 'offline'
      };
    }
  }

  const jp = ensureJapanesePunctuation(converted);
  const used = inferUsedParticles(jp);
  return {
    id: `chk_${Date.now()}`,
    originalInput: trimmed,
    isCorrect: used.length > 0,
    correctedJapanese: jp,
    correctedRomaji: toRomaji(jp),
    englishMeaning: '',
    recommendedParticles: used,
    shortWhy:
      mode === 'RECOMMEND_PARTICLE'
        ? 'Put an underscore "_" where you want a particle suggestion, e.g. "カフェ _ コーヒー _ のみます".'
        : used.length > 0
          ? 'Particles and structure look natural! Enable Local AI or Gemini in Settings for deeper feedback.'
          : 'Try adding a particle like は, が, を, に, or で to connect your words.',
    source: 'offline'
  };
}
