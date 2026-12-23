import { toRomaji } from './romajiConverter';

export interface JapaneseNumberItem {
  value: number;
  kanji: string;
  hiragana: string;
  romaji: string;
  note?: string;
}

export interface CounterEntry {
  count: number;
  hiragana: string;
  romaji: string;
  irregular?: boolean;
}

export interface CounterCategory {
  id: string;
  title: string;
  emoji: string;
  counterHiragana: string;
  counterRomaji: string;
  usedFor: string;
  tip: string;
  entries: CounterEntry[];
}

export const BASIC_NUMBERS: JapaneseNumberItem[] = [
  { value: 0, kanji: '〇 / 零', hiragana: 'ぜろ', romaji: 'zero (rei)', note: 'ぜろ is everyday; れい is formal' },
  { value: 1, kanji: '一', hiragana: 'いち', romaji: 'ichi' },
  { value: 2, kanji: '二', hiragana: 'に', romaji: 'ni' },
  { value: 3, kanji: '三', hiragana: 'さん', romaji: 'san' },
  { value: 4, kanji: '四', hiragana: 'よん', romaji: 'yon (shi)', note: 'よん is preferred in daily speech' },
  { value: 5, kanji: '五', hiragana: 'ご', romaji: 'go' },
  { value: 6, kanji: '六', hiragana: 'ろく', romaji: 'roku' },
  { value: 7, kanji: '七', hiragana: 'なな', romaji: 'nana (shichi)', note: 'なな is clearer and most common' },
  { value: 8, kanji: '八', hiragana: 'はち', romaji: 'hachi' },
  { value: 9, kanji: '九', hiragana: 'きゅう', romaji: 'kyuu (ku)', note: 'きゅう is preferred in daily speech' },
  { value: 10, kanji: '十', hiragana: 'じゅう', romaji: 'juu' }
];

export const BIG_NUMBERS: JapaneseNumberItem[] = [
  { value: 100, kanji: '百', hiragana: 'ひゃく', romaji: 'hyaku' },
  { value: 300, kanji: '三百', hiragana: 'さんびゃく', romaji: 'sanbyaku', note: 'Sound change: hyaku → byaku' },
  { value: 600, kanji: '六百', hiragana: 'ろっぴゃく', romaji: 'roppyaku', note: 'Sound change: hyaku → ppyaku' },
  { value: 800, kanji: '八百', hiragana: 'はっぴゃく', romaji: 'happyaku', note: 'Sound change: hyaku → ppyaku' },
  { value: 1000, kanji: '千', hiragana: 'せん', romaji: 'sen' },
  { value: 3000, kanji: '三千', hiragana: 'さんぜん', romaji: 'sanzen', note: 'Sound change: sen → zen' },
  { value: 8000, kanji: '八千', hiragana: 'はっせん', romaji: 'hassen', note: 'Sound change: hachi + sen → hassen' },
  { value: 10000, kanji: '一万', hiragana: 'いちまん', romaji: 'ichiman', note: 'Japanese groups big numbers by 10,000 (万)' }
];

const digitKana = (d: number): string =>
  ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'][d] ?? '';

export function numberToJapanese(n: number): { hiragana: string; romaji: string } {
  const clamped = Math.max(0, Math.min(9999, Math.floor(n)));
  if (clamped === 0) return { hiragana: 'ぜろ', romaji: 'zero' };

  const parts: string[] = [];
  const thousands = Math.floor(clamped / 1000);
  const hundreds = Math.floor((clamped % 1000) / 100);
  const tens = Math.floor((clamped % 100) / 10);
  const ones = clamped % 10;

  if (thousands > 0) {
    if (thousands === 1) parts.push('せん');
    else if (thousands === 3) parts.push('さんぜん');
    else if (thousands === 8) parts.push('はっせん');
    else parts.push(`${digitKana(thousands)}せん`);
  }
  if (hundreds > 0) {
    if (hundreds === 1) parts.push('ひゃく');
    else if (hundreds === 3) parts.push('さんびゃく');
    else if (hundreds === 6) parts.push('ろっぴゃく');
    else if (hundreds === 8) parts.push('はっぴゃく');
    else parts.push(`${digitKana(hundreds)}ひゃく`);
  }
  if (tens > 0) {
    parts.push(tens === 1 ? 'じゅう' : `${digitKana(tens)}じゅう`);
  }
  if (ones > 0) {
    parts.push(digitKana(ones));
  }

  const hiragana = parts.join(' ');
  return { hiragana, romaji: toRomaji(hiragana) };
}

export const COUNTERS: CounterCategory[] = [
  {
    id: 'cnt_tsu', title: 'General Things (Native)', emoji: '📦',
    counterHiragana: '〜つ', counterRomaji: '-tsu',
    usedFor: 'Everyday objects, ordering dishes, abstract things (1–10)',
    tip: 'When unsure which counter to use for objects 1–10, 〜つ almost always works!',
    entries: [
      { count: 1, hiragana: 'ひとつ', romaji: 'hitotsu', irregular: true },
      { count: 2, hiragana: 'ふたつ', romaji: 'futatsu', irregular: true },
      { count: 3, hiragana: 'みっつ', romaji: 'mittsu', irregular: true },
      { count: 4, hiragana: 'よっつ', romaji: 'yottsu', irregular: true },
      { count: 5, hiragana: 'いつつ', romaji: 'itsutsu', irregular: true },
      { count: 6, hiragana: 'むっつ', romaji: 'muttsu', irregular: true },
      { count: 7, hiragana: 'ななつ', romaji: 'nanatsu', irregular: true },
      { count: 8, hiragana: 'やっつ', romaji: 'yattsu', irregular: true },
      { count: 9, hiragana: 'ここのつ', romaji: 'kokonotsu', irregular: true },
      { count: 10, hiragana: 'とお', romaji: 'too', irregular: true }
    ]
  },
  {
    id: 'cnt_hiki', title: 'Small Animals & Pets', emoji: '🐱',
    counterHiragana: '〜ひき', counterRomaji: '-hiki',
    usedFor: 'Cats, dogs, fish, insects, rabbits',
    tip: 'Watch 1 (いっぴき), 3 (さんびき), 6 (ろっぴき), 8 (はっぴき), 10 (じゅっぴき)!',
    entries: [
      { count: 1, hiragana: 'いっぴき', romaji: 'ippiki', irregular: true },
      { count: 2, hiragana: 'にひき', romaji: 'nihiki' },
      { count: 3, hiragana: 'さんびき', romaji: 'sanbiki', irregular: true },
      { count: 4, hiragana: 'よんひき', romaji: 'yonhiki' },
      { count: 5, hiragana: 'ごひき', romaji: 'gohiki' },
      { count: 6, hiragana: 'ろっぴき', romaji: 'roppiki', irregular: true },
      { count: 7, hiragana: 'ななひき', romaji: 'nanahiki' },
      { count: 8, hiragana: 'はっぴき', romaji: 'happiki', irregular: true },
      { count: 9, hiragana: 'きゅうひき', romaji: 'kyuuhiki' },
      { count: 10, hiragana: 'じゅっぴき', romaji: 'juppiki', irregular: true }
    ]
  },
  {
    id: 'cnt_nin', title: 'People', emoji: '🧑',
    counterHiragana: '〜にん', counterRomaji: '-nin',
    usedFor: 'Counting people (essential at restaurants!)',
    tip: '1 person = ひとり, 2 people = ふたり, 4 people = よにん!',
    entries: [
      { count: 1, hiragana: 'ひとり', romaji: 'hitori', irregular: true },
      { count: 2, hiragana: 'ふたり', romaji: 'futari', irregular: true },
      { count: 3, hiragana: 'さんにん', romaji: 'sannin' },
      { count: 4, hiragana: 'よにん', romaji: 'yonin', irregular: true },
      { count: 5, hiragana: 'ごにん', romaji: 'gonin' },
      { count: 6, hiragana: 'ろくにん', romaji: 'rokunin' },
      { count: 7, hiragana: 'ななにん', romaji: 'nananin' },
      { count: 8, hiragana: 'はちにん', romaji: 'hachinin' },
      { count: 9, hiragana: 'きゅうにん', romaji: 'kyuunin' },
      { count: 10, hiragana: 'じゅうにん', romaji: 'juunin' }
    ]
  },
  {
    id: 'cnt_hon', title: 'Long Cylindrical Objects', emoji: '☂️',
    counterHiragana: '〜ほん', counterRomaji: '-hon',
    usedFor: 'Pens, umbrellas, bottles, trees, train lines',
    tip: 'Same sound-change pattern as 〜ひき: 1 いっぽん, 3 さんぼん, 6 ろっぽん!',
    entries: [
      { count: 1, hiragana: 'いっぽん', romaji: 'ippon', irregular: true },
      { count: 2, hiragana: 'にほん', romaji: 'nihon' },
      { count: 3, hiragana: 'さんぼん', romaji: 'sanbon', irregular: true },
      { count: 4, hiragana: 'よんほん', romaji: 'yonhon' },
      { count: 5, hiragana: 'ごほん', romaji: 'gohon' },
      { count: 6, hiragana: 'ろっぽん', romaji: 'roppon', irregular: true },
      { count: 7, hiragana: 'ななほん', romaji: 'nanahon' },
      { count: 8, hiragana: 'はっぽん', romaji: 'happon', irregular: true },
      { count: 9, hiragana: 'きゅうほん', romaji: 'kyuuhon' },
      { count: 10, hiragana: 'じゅっぽん', romaji: 'juppon', irregular: true }
    ]
  },
  {
    id: 'cnt_mai', title: 'Flat Thin Objects', emoji: '🎟️',
    counterHiragana: '〜まい', counterRomaji: '-mai',
    usedFor: 'Tickets, shirts, plates, paper, photos',
    tip: 'Zero irregulars! Just number + まい.',
    entries: [
      { count: 1, hiragana: 'いちまい', romaji: 'ichimai' },
      { count: 2, hiragana: 'にまい', romaji: 'nimai' },
      { count: 3, hiragana: 'さんまい', romaji: 'sanmai' },
      { count: 4, hiragana: 'よんまい', romaji: 'yonmai' },
      { count: 5, hiragana: 'ごまい', romaji: 'gomai' },
      { count: 6, hiragana: 'ろくまい', romaji: 'rokumai' },
      { count: 7, hiragana: 'ななまい', romaji: 'nanamai' },
      { count: 8, hiragana: 'はちまい', romaji: 'hachimai' },
      { count: 9, hiragana: 'きゅうまい', romaji: 'kyuumai' },
      { count: 10, hiragana: 'じゅうまい', romaji: 'juumai' }
    ]
  },
  {
    id: 'cnt_hai', title: 'Cups & Bowls', emoji: '☕',
    counterHiragana: '〜はい', counterRomaji: '-hai',
    usedFor: 'Coffee, tea, water, bowls of ramen or rice',
    tip: '1 いっぱい, 3 さんばい, 6 ろっぱい, 8 はっぱい!',
    entries: [
      { count: 1, hiragana: 'いっぱい', romaji: 'ippai', irregular: true },
      { count: 2, hiragana: 'にはい', romaji: 'nihai' },
      { count: 3, hiragana: 'さんばい', romaji: 'sanbai', irregular: true },
      { count: 4, hiragana: 'よんはい', romaji: 'yonhai' },
      { count: 5, hiragana: 'ごはい', romaji: 'gohai' },
      { count: 6, hiragana: 'ろっぱい', romaji: 'roppai', irregular: true },
      { count: 7, hiragana: 'ななはい', romaji: 'nanahai' },
      { count: 8, hiragana: 'はっぱい', romaji: 'happai', irregular: true },
      { count: 9, hiragana: 'きゅうはい', romaji: 'kyuuhai' },
      { count: 10, hiragana: 'じゅっぱい', romaji: 'juppai', irregular: true }
    ]
  }
];
