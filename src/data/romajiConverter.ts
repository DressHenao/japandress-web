/**
 * Hepburn Romaji <-> Hiragana/Katakana utilities + accurate Japanese verb te-form conjugator
 * (fixes the Android godan verb te-form bug).
 */

const COMBO_MAP: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ヴぁ: 'va', ヴぃ: 'vi', ヴぇ: 've', ヴぉ: 'vo'
};

const KANA_MAP: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ヴ: 'vu'
};

const ROMAJI_TO_HIRA: Record<string, string> = {
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ',
  shi: 'し', chi: 'ち', tsu: 'つ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お', n: 'ん'
};

const SPECIAL_ROMAJI_WORDS: Record<string, string> = {
  wa: 'は',
  o: 'を',
  wo: 'を',
  e: 'へ',
  konnichiwa: 'こんにちは',
  konbanwa: 'こんばんは',
  koohii: 'コーヒー',
  coffee: 'コーヒー',
  kafe: 'カフェ',
  cafe: 'カフェ',
  basu: 'バス',
  takushii: 'タクシー',
  hoteru: 'ホテル',
  raamen: 'ラーメン',
  ramen: 'ラーメン',
  pan: 'パン',
  pen: 'ペン',
  sumaho: 'スマホ',
  suupaa: 'スーパー',
  resutoran: 'レストラン',
  karee: 'カレー',
  shatsu: 'シャツ',
  kicchin: 'キッチン',
  robii: 'ロビー',
  toire: 'トイレ',
  kaado: 'カード'
};

const UNSPACED_TOPIC_PATTERNS: Array<[string, string]> = [
  ['わたしたちは', 'わたしたち は '],
  ['かのじょは', 'かのじょ は '],
  ['かれらは', 'かれら は '],
  ['わたしは', 'わたし は '],
  ['あなたは', 'あなた は '],
  ['かれは', 'かれ は '],
  ['これは', 'これ は '],
  ['それは', 'それ は '],
  ['あれは', 'あれ は '],
  ['きょうは', 'きょう は '],
  ['なまえは', 'なまえ は '],
  ['にほんごは', 'にほんご は '],
  ['ここは', 'ここ は '],
  ['そこは', 'そこ は ']
];

export function containsKana(text: string): boolean {
  return /[\u3040-\u30FF]/.test(text);
}

export function containsJapanese(text: string): boolean {
  return /[\u3040-\u30FF\u4E00-\u9FFF]/.test(text);
}

export function containsKanji(text: string): boolean {
  return /[\u4E00-\u9FFF]/.test(text);
}

export function toHiragana(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code >= 0x30a1 && code <= 0x30f6 ? String.fromCharCode(code - 0x60) : ch;
    })
    .join('');
}

function lookupRomaji(text: string, index: number): [string, number] {
  if (index + 1 < text.length) {
    const pair = text.slice(index, index + 2);
    if (COMBO_MAP[pair]) return [COMBO_MAP[pair], 2];
  }
  const single = text[index];
  if (KANA_MAP[single]) return [KANA_MAP[single], 1];
  return [single, 1];
}

function convertKanaString(input: string): string {
  const normalized = toHiragana(input);
  let out = '';
  let i = 0;
  while (i < normalized.length) {
    const ch = normalized[i];
    if (ch === 'っ' && i + 1 < normalized.length) {
      const [next] = lookupRomaji(normalized, i + 1);
      if (next.length > 0 && /[a-z]/i.test(next[0])) {
        out += next.startsWith('ch') ? 't' : next[0];
      }
      i++;
      continue;
    }
    if (ch === 'ー' && out.length > 0) {
      const last = out[out.length - 1];
      if ('aeiou'.includes(last)) out += last;
      i++;
      continue;
    }
    const [rom, step] = lookupRomaji(normalized, i);
    out += rom;
    i += step;
  }
  return out;
}

function convertToken(token: string): string {
  const leadMatch = token.match(/^[「『（(]+/);
  const trailMatch = token.match(/[。、！？!?.,」』）)]+$/);
  const leading = leadMatch ? leadMatch[0] : '';
  const trailing = trailMatch ? trailMatch[0] : '';
  const core = token.slice(leading.length, token.length - trailing.length);

  let converted = '';
  if (core === 'は') converted = 'wa';
  else if (core === 'へ') converted = 'e';
  else if (core === 'を') converted = 'o';
  else if (core === 'こんにちは') converted = 'konnichiwa';
  else if (core === 'こんばんは') converted = 'konbanwa';
  else converted = convertKanaString(core);

  return `${leading}${converted}${trailing}`;
}

export function toRomaji(input: string): string {
  let text = input.trim();
  if (!text) return '';

  for (const [joined, spaced] of UNSPACED_TOPIC_PATTERNS) {
    if (text.includes(joined)) {
      text = text.replaceAll(joined, spaced);
    }
  }

  return text
    .split(/\s+/)
    .filter(Boolean)
    .map(convertToken)
    .join(' ')
    .replaceAll('！', '!')
    .replaceAll('？', '?')
    .replaceAll('。', '.')
    .replaceAll('、', ', ')
    .replace(/\s+([!?.])/g, '$1')
    .trim();
}

export function capitalize(str: string): string {
  return str ? str[0].toUpperCase() + str.slice(1) : '';
}

function convertRomajiWord(raw: string): string {
  const leadMatch = raw.match(/^[(\["']+/);
  const trailMatch = raw.match(/[.?!,)\]"'。？！、]+$/);
  const leading = leadMatch ? leadMatch[0] : '';
  const trailing = trailMatch ? trailMatch[0] : '';
  const core = raw.slice(leading.length, raw.length - trailing.length).toLowerCase();
  if (!core) return raw;

  const special = SPECIAL_ROMAJI_WORDS[core];
  const mappedTrailing = trailing.replaceAll('?', '？').replaceAll('.', '。');
  if (special) return `${leading}${special}${mappedTrailing}`;

  let out = '';
  let i = 0;
  while (i < core.length) {
    if (
      i + 1 < core.length &&
      core[i] === core[i + 1] &&
      'bcdfghjklmpqrstvwxyz'.includes(core[i]) &&
      core[i] !== 'n'
    ) {
      out += 'っ';
      i++;
      continue;
    }
    if (core.slice(i, i + 3) === 'tch') {
      out += 'っ';
      i++;
      continue;
    }
    const three = ROMAJI_TO_HIRA[core.slice(i, i + 3)];
    if (three) {
      out += three;
      i += 3;
      continue;
    }
    const two = ROMAJI_TO_HIRA[core.slice(i, i + 2)];
    if (two) {
      out += two;
      i += 2;
      continue;
    }
    if (core[i] === 'n') {
      const next = core[i + 1];
      if (!next || next === "'" || !'aeiouy'.includes(next)) {
        out += 'ん';
        i += next === "'" ? 2 : 1;
        continue;
      }
    }
    const one = ROMAJI_TO_HIRA[core[i]];
    out += one ?? core[i];
    i++;
  }
  return `${leading}${out}${mappedTrailing}`;
}

export function romajiToHiragana(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (containsJapanese(trimmed) && !/[A-Za-z]/.test(trimmed)) return trimmed;

  return trimmed
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => {
      if (tok === '_' || tok === '___' || tok === '?' || tok === '[?]') return '_';
      if (containsJapanese(tok)) return tok;
      return convertRomajiWord(tok);
    })
    .join(' ');
}

/**
 * Accurate Japanese te-form conjugator (handles irregulars, ichidan, and all godan sound changes!).
 */
export function conjugateTeForm(dictionaryHira: string, politeMasuHira?: string): string {
  const dict = dictionaryHira.trim();
  if (dict === 'いく') return 'いって';
  if (dict === 'くる') return 'きて';
  if (dict.endsWith('する')) return `${dict.slice(0, -2)}して`;

  // Detect ichidan if politeMasuHira drops る directly before ます (e.g., たべる -> たべます)
  if (dict.endsWith('る') && politeMasuHira && politeMasuHira === `${dict.slice(0, -1)}ます`) {
    return `${dict.slice(0, -1)}て`;
  }

  const stem = dict.slice(0, -1);
  const last = dict.slice(-1);
  switch (last) {
    case 'う':
    case 'つ':
    case 'る':
      return `${stem}って`;
    case 'む':
    case 'ぶ':
    case 'ぬ':
      return `${stem}んで`;
    case 'く':
      return `${stem}いて`;
    case 'ぐ':
      return `${stem}いで`;
    case 'す':
      return `${stem}して`;
    default:
      return politeMasuHira?.endsWith('ます') ? `${politeMasuHira.slice(0, -2)}て` : `${dict}て`;
  }
}
