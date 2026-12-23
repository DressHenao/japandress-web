import { DailyVerb, VerbSpace } from '../types/japanese';
import { capitalize, conjugateTeForm, toRomaji } from './romajiConverter';

export interface JapanesePronoun {
  japanese: string;
  romaji: string;
  english: string;
  note: string;
}

export const JAPANESE_PRONOUNS: JapanesePronoun[] = [
  { japanese: 'わたし', romaji: 'watashi', english: 'I / me', note: 'Polite & universal (often omitted once clear)' },
  { japanese: 'あなた', romaji: 'anata', english: 'you', note: 'Use the person’s name + さん when you know it' },
  { japanese: 'かれ', romaji: 'kare', english: 'he / him', note: 'Third-person male' },
  { japanese: 'かのじょ', romaji: 'kanojo', english: 'she / her', note: 'Third-person female' },
  { japanese: 'わたしたち', romaji: 'watashitachi', english: 'we / us', note: 'わたし + たち (plural)' },
  { japanese: 'かれら', romaji: 'karera', english: 'they / them', note: 'Plural third-person' }
];

export const VERB_SPACES: Array<{ id: VerbSpace; label: string; emoji: string; dialogueId?: string }> = [
  { id: 'ESSENTIALS', label: 'Essentials', emoji: '⭐', dialogueId: 'free_tutor' },
  { id: 'HOME', label: 'Home', emoji: '🏠', dialogueId: 'home' },
  { id: 'RESTAURANT', label: 'Café & Food', emoji: '☕', dialogueId: 'cafe' },
  { id: 'STATION', label: 'Station', emoji: '🚆', dialogueId: 'station' },
  { id: 'HOSPITAL', label: 'Hospital', emoji: '🏥', dialogueId: 'hospital' },
  { id: 'SHOPPING', label: 'Shopping', emoji: '🛍️', dialogueId: 'shopping' },
  { id: 'WORKPLACE', label: 'Work & Study', emoji: '💼', dialogueId: 'free_tutor' }
];

interface VerbSeed {
  id: string;
  space: VerbSpace;
  spaceTag: string;
  dialogueId: string;
  dict: string;
  masu: string;
  meaning: string;
  group: string;
  formula: string;
  explanation: string;
  exampleJp: string;
  exampleEn: string;
  particle: [string, string, string];
  overrideNeg?: string;
  overridePast?: string;
  overrideTe?: string;
  overrideWant?: string;
  whObject?: string;
}

function buildVerb(s: VerbSeed): DailyVerb {
  const stem = s.masu.endsWith('ます') ? s.masu.slice(0, -2) : s.dict;
  const neg = s.overrideNeg ?? (s.masu.endsWith('ます') ? `${stem}ません` : `${s.dict}じゃありません`);
  const past = s.overridePast ?? (s.masu.endsWith('ます') ? `${stem}ました` : `${s.dict}でした`);
  const te = s.overrideTe ?? conjugateTeForm(s.dict, s.masu);
  const want = s.overrideWant ?? (s.masu.endsWith('ます') ? `${stem}たい` : `${s.dict}たい`);

  const shortMeaning = s.meaning.replace(/^to\s+/i, '').split('/')[0].trim();
  const objPrompt = s.whObject ?? `なに を ${s.masu} か？`;

  return {
    id: s.id,
    hiragana: s.dict,
    romaji: toRomaji(s.dict),
    meaning: s.meaning,
    groupLabel: s.group,
    spaceTag: s.spaceTag,
    space: s.space,
    dialogueScenarioId: s.dialogueId,
    conjugation: {
      dictionaryHiragana: s.dict,
      dictionaryRomaji: toRomaji(s.dict),
      politePresentHiragana: s.masu,
      politePresentRomaji: toRomaji(s.masu),
      politeNegativeHiragana: neg,
      politeNegativeRomaji: toRomaji(neg),
      politePastHiragana: past,
      politePastRomaji: toRomaji(past),
      teFormHiragana: te,
      teFormRomaji: toRomaji(te),
      wantToHiragana: want,
      wantToRomaji: toRomaji(want)
    },
    grammarFormula: {
      formula: s.formula,
      explanation: s.explanation,
      particles: [{ particle: s.particle[0], romaji: s.particle[1], role: s.particle[2] }],
      exampleHiragana: s.exampleJp,
      exampleRomaji: capitalize(toRomaji(s.exampleJp)),
      exampleEnglish: s.exampleEn
    },
    whQuestions: [
      {
        englishWh: 'What',
        japaneseWh: 'なに',
        romajiWh: 'nani',
        pattern: objPrompt,
        sampleHiragana: objPrompt,
        sampleRomaji: capitalize(toRomaji(objPrompt)),
        sampleEnglish: `What do you ${shortMeaning}?`
      },
      {
        englishWh: 'Where',
        japaneseWh: 'どこ',
        romajiWh: 'doko',
        pattern: `どこ で ${s.masu} か？`,
        sampleHiragana: `どこ で ${s.masu} か？`,
        sampleRomaji: capitalize(toRomaji(`どこ で ${s.masu} か？`)),
        sampleEnglish: `Where do you ${shortMeaning}?`
      },
      {
        englishWh: 'When',
        japaneseWh: 'いつ',
        romajiWh: 'itsu',
        pattern: `いつ ${s.masu} か？`,
        sampleHiragana: `いつ ${s.masu} か？`,
        sampleRomaji: capitalize(toRomaji(`いつ ${s.masu} か？`)),
        sampleEnglish: `When do you ${shortMeaning}?`
      },
      {
        englishWh: 'Who',
        japaneseWh: 'だれ',
        romajiWh: 'dare',
        pattern: `だれ と ${s.masu} か？`,
        sampleHiragana: `だれ と ${s.masu} か？`,
        sampleRomaji: capitalize(toRomaji(`だれ と ${s.masu} か？`)),
        sampleEnglish: `Who do you ${shortMeaning} with?`
      },
      {
        englishWh: 'Why',
        japaneseWh: 'なぜ / どうして',
        romajiWh: 'naze / doushite',
        pattern: `なぜ ${s.masu} か？`,
        sampleHiragana: `どうして ${s.masu} か？`,
        sampleRomaji: capitalize(toRomaji(`どうして ${s.masu} か？`)),
        sampleEnglish: `Why do you ${shortMeaning}?`
      }
    ]
  };
}

/**
 * 10 real-life verbs per space (2 full sets of 5!) so every space shows 5 verbs at a time
 * and the "Refresh 5 New Verbs" button works instantly even offline!
 */
const VERB_SEEDS: VerbSeed[] = [
  // === ESSENTIALS (10) ===
  {
    id: 'ess_desu', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'です', masu: 'です', meaning: 'to be (am / is / are)', group: 'Copula (Essential)',
    formula: '[A] は + [B] + です', explanation: 'Links topic A to B. Stays です for every pronoun!',
    exampleJp: 'これ は わたし の ほん です。', exampleEn: 'This is my book.',
    particle: ['は', 'wa', 'topic marker'],
    overrideNeg: 'じゃありません', overridePast: 'でした', overrideTe: 'で', overrideWant: 'なりたい',
    whObject: 'これ は なん です か？'
  },
  {
    id: 'ess_aru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'ある', masu: 'あります', meaning: 'to exist / have (objects)', group: 'Godan (Essential)',
    formula: '[Place] に + [Object] が + あります', explanation: 'Strictly for non-living things, places, and events.',
    exampleJp: 'つくえ の うえ に ほん が あります。', exampleEn: 'There is a book on the desk.',
    particle: ['が', 'ga', 'marks the object'], overrideWant: 'ほしい です',
    whObject: 'かばん の なか に なに が あります か？'
  },
  {
    id: 'ess_iru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'いる', masu: 'います', meaning: 'to exist / have (living)', group: 'Ichidan (Essential)',
    formula: '[Place] に + [Living] が + います', explanation: 'Always use います for people and animals.',
    exampleJp: 'わたし は ねこ が さんびき います。', exampleEn: 'I have three cats.',
    particle: ['が', 'ga', 'marks living thing'], whObject: 'こうえん に だれ が います か？'
  },
  {
    id: 'ess_dekiru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'できる', masu: 'できます', meaning: 'can / to be able to', group: 'Ichidan (Essential)',
    formula: '[Skill] が + できます', explanation: 'Always use が before できます!',
    exampleJp: 'わたし は にほんご が できます。', exampleEn: 'I can speak Japanese.',
    particle: ['が', 'ga', 'marks ability'], overrideWant: 'できるようになりたい',
    whObject: 'なに が できます か？'
  },
  {
    id: 'ess_suru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'する', masu: 'します', meaning: 'to do', group: 'Irregular (Essential)',
    formula: '[Action Noun] を + します', explanation: 'Pairs with hundreds of nouns (べんきょうします, かいものします).',
    exampleJp: 'まいにち べんきょう を します。', exampleEn: 'I study every day.',
    particle: ['を', 'o', 'direct object']
  },
  {
    id: 'ess_wakaru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'わかる', masu: 'わかります', meaning: 'to understand', group: 'Godan (u-verb)',
    formula: '[Topic] が + わかります', explanation: 'Use が (not を) with わかります!',
    exampleJp: 'にほんご が すこし わかります。', exampleEn: 'I understand a little Japanese.',
    particle: ['が', 'ga', 'what you understand'], whObject: 'なに が わかります か？'
  },
  {
    id: 'ess_motsu', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'もつ', masu: 'もちます', meaning: 'to hold / carry / have', group: 'Godan (u-verb)',
    formula: '[Object] を + もって います', explanation: 'もって います means "to have/carry with you".',
    exampleJp: 'かさ を もって います。', exampleEn: 'I have an umbrella.',
    particle: ['を', 'o', 'thing held']
  },
  {
    id: 'ess_iu', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'いう', masu: 'いいます', meaning: 'to say', group: 'Godan (u-verb)',
    formula: '「[Quote]」 と + いいます', explanation: 'Use と to quote what someone says.',
    exampleJp: 'もう いちど いって ください。', exampleEn: 'Please say it one more time.',
    particle: ['と', 'to', 'quotation marker']
  },
  {
    id: 'ess_miru', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'みる', masu: 'みます', meaning: 'to see / watch / look', group: 'Ichidan (ru-verb)',
    formula: '[Thing] を + みます', explanation: 'Drop る and add ます.',
    exampleJp: 'えいが を みます。', exampleEn: 'I watch a movie.',
    particle: ['を', 'o', 'thing watched']
  },
  {
    id: 'ess_kiku', space: 'ESSENTIALS', spaceTag: 'Essentials', dialogueId: 'free_tutor',
    dict: 'きく', masu: 'ききます', meaning: 'to listen / ask', group: 'Godan (u-verb)',
    formula: '[Music] を ききます · [Person] に ききます', explanation: 'With を it means listen; with に it means ask someone!',
    exampleJp: 'せんせい に ききます。', exampleEn: 'I ask the teacher.',
    particle: ['に', 'ni', 'person asked']
  },

  // === HOME (10) ===
  {
    id: 'home_taberu', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'たべる', masu: 'たべます', meaning: 'to eat', group: 'Ichidan (ru-verb)',
    formula: '[Place] で + [Food] を + たべます', explanation: 'Use を for food and で for where you eat.',
    exampleJp: 'いえ で ごはん を たべます。', exampleEn: 'I eat a meal at home.',
    particle: ['を', 'o', 'food eaten']
  },
  {
    id: 'home_tsukuru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'つくる', masu: 'つくります', meaning: 'to make / cook', group: 'Godan (u-verb)',
    formula: '[Place] で + [Dish] を + つくります', explanation: 'Godan -る verb → te-form is つくって.',
    exampleJp: 'キッチン で カレー を つくります。', exampleEn: 'I make curry in the kitchen.',
    particle: ['を', 'o', 'what you make']
  },
  {
    id: 'home_neru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'ねる', masu: 'ねます', meaning: 'to sleep / go to bed', group: 'Ichidan (ru-verb)',
    formula: '[Time] に + ねます', explanation: 'Use に with specific clock times.',
    exampleJp: 'じゅういちじ に ねます。', exampleEn: 'I go to bed at 11 o’clock.',
    particle: ['に', 'ni', 'clock time']
  },
  {
    id: 'home_okiru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'おきる', masu: 'おきます', meaning: 'to wake up', group: 'Ichidan (ru-verb)',
    formula: '[Time] に + おきます', explanation: 'Ichidan verb → te-form is おきて.',
    exampleJp: 'まいあさ ろくじ に おきます。', exampleEn: 'I wake up at 6 every morning.',
    particle: ['に', 'ni', 'wake-up time']
  },
  {
    id: 'home_arau', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'あらう', masu: 'あらいます', meaning: 'to wash', group: 'Godan (u-verb)',
    formula: '[Object] を + あらいます', explanation: 'Godan -う verb → te-form is あらって.',
    exampleJp: 'みず で て を あらいます。', exampleEn: 'I wash my hands with water.',
    particle: ['を', 'o', 'thing washed']
  },
  {
    id: 'home_souji', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'そうじする', masu: 'そうじします', meaning: 'to clean (a room)', group: 'Irregular (suru)',
    formula: '[Room] を + そうじします', explanation: 'Noun + する verb.',
    exampleJp: 'へや を そうじします。', exampleEn: 'I clean my room.',
    particle: ['を', 'o', 'room cleaned']
  },
  {
    id: 'home_akeru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'あける', masu: 'あけます', meaning: 'to open', group: 'Ichidan (ru-verb)',
    formula: '[Door/Window] を + あけます', explanation: 'Opposite of しめる (to close).',
    exampleJp: 'まど を あけます。', exampleEn: 'I open the window.',
    particle: ['を', 'o', 'thing opened']
  },
  {
    id: 'home_shimeru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'しめる', masu: 'しめます', meaning: 'to close / shut', group: 'Ichidan (ru-verb)',
    formula: '[Door/Window] を + しめます', explanation: 'Opposite of あける (to open).',
    exampleJp: 'ドア を しめます。', exampleEn: 'I close the door.',
    particle: ['を', 'o', 'thing closed']
  },
  {
    id: 'home_yasumu', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'やすむ', masu: 'やすみます', meaning: 'to rest / take a break', group: 'Godan (u-verb)',
    formula: '[Place] で + やすみます', explanation: 'Godan -む verb → te-form is やすんで.',
    exampleJp: 'ソファ で やすみます。', exampleEn: 'I rest on the sofa.',
    particle: ['で', 'de', 'where you rest']
  },
  {
    id: 'home_kaeru', space: 'HOME', spaceTag: 'Home', dialogueId: 'home',
    dict: 'かえる', masu: 'かえります', meaning: 'to return home', group: 'Godan (u-verb)',
    formula: '[Place] へ + かえります', explanation: 'Tricky godan verb ending in -える! Te-form is かえって.',
    exampleJp: 'ろくじ に いえ へ かえります。', exampleEn: 'I return home at 6 o’clock.',
    particle: ['へ', 'e', 'direction home']
  },

  // === CAFÉ & FOOD (10) ===
  {
    id: 'cafe_nomu', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'のむ', masu: 'のみます', meaning: 'to drink', group: 'Godan (u-verb)',
    formula: '[Place] で + [Drink] を + のみます', explanation: 'Godan -む verb → te-form is のんで.',
    exampleJp: 'カフェ で コーヒー を のみます。', exampleEn: 'I drink coffee at the café.',
    particle: ['を', 'o', 'the drink']
  },
  {
    id: 'cafe_tanomu', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'たのむ', masu: 'たのみます', meaning: 'to order / request', group: 'Godan (u-verb)',
    formula: '[Dish] を + たのみます', explanation: 'Used for ordering food or asking a favor.',
    exampleJp: 'ラーメン と おちゃ を たのみます。', exampleEn: 'I order ramen and tea.',
    particle: ['を', 'o', 'dish ordered']
  },
  {
    id: 'cafe_suwaru', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'すわる', masu: 'すわります', meaning: 'to sit down', group: 'Godan (u-verb)',
    formula: '[Seat] に + すわります', explanation: 'Use に for the seat you sit on.',
    exampleJp: 'ここ に すわっても いい です か？', exampleEn: 'May I sit here?',
    particle: ['に', 'ni', 'seat location']
  },
  {
    id: 'cafe_erabu', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'えらぶ', masu: 'えらびます', meaning: 'to choose / pick', group: 'Godan (u-verb)',
    formula: '[Item] を + えらびます', explanation: 'Godan -ぶ verb → te-form is えらんで.',
    exampleJp: 'メニュー から ケーキ を えらびます。', exampleEn: 'I choose a cake from the menu.',
    particle: ['を', 'o', 'item chosen']
  },
  {
    id: 'cafe_yobu', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'よぶ', masu: 'よびます', meaning: 'to call (staff / taxi)', group: 'Godan (u-verb)',
    formula: '[Person] を + よびます', explanation: 'Godan -ぶ verb → te-form is よんで.',
    exampleJp: 'てんいん を よびます。', exampleEn: 'I call the waiter.',
    particle: ['を', 'o', 'person called']
  },
  {
    id: 'cafe_chuumon', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'ちゅうもんする', masu: 'ちゅうもんします', meaning: 'to place an order', group: 'Irregular (suru)',
    formula: '[Food] を + ちゅうもんします', explanation: 'Standard restaurant verb for ordering.',
    exampleJp: 'すし を ちゅうもんします。', exampleEn: 'I order sushi.',
    particle: ['を', 'o', 'food ordered']
  },
  {
    id: 'cafe_kiru', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'きる', masu: 'きります', meaning: 'to cut / slice', group: 'Godan (u-verb)',
    formula: '[Tool] で + [Food] を + きります', explanation: 'Godan verb → きります / きって.',
    exampleJp: 'ナイフ で パン を きります。', exampleEn: 'I cut bread with a knife.',
    particle: ['で', 'de', 'cutting tool']
  },
  {
    id: 'cafe_yaku', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'やく', masu: 'やきます', meaning: 'to bake / grill', group: 'Godan (u-verb)',
    formula: '[Food] を + やきます', explanation: 'Godan -く verb → te-form is やいて.',
    exampleJp: 'さかな を やきます。', exampleEn: 'I grill fish.',
    particle: ['を', 'o', 'food grilled']
  },
  {
    id: 'cafe_mottekuru', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'もってくる', masu: 'もってきます', meaning: 'to bring', group: 'Irregular (kuru)',
    formula: '[Thing] を + もってきます', explanation: 'もって + きます = bring here.',
    exampleJp: 'みず を もってきて ください。', exampleEn: 'Please bring water.',
    particle: ['を', 'o', 'item brought'], overrideTe: 'もってきて'
  },
  {
    id: 'cafe_owaru', space: 'RESTAURANT', spaceTag: 'Café & Food', dialogueId: 'cafe',
    dict: 'おわる', masu: 'おわります', meaning: 'to finish / end', group: 'Godan (u-verb)',
    formula: '[Event] が + おわります', explanation: 'Use が for the thing that ends.',
    exampleJp: 'ばんごはん が おわりました。', exampleEn: 'Dinner has finished.',
    particle: ['が', 'ga', 'what finishes']
  },

  // === STATION (10) ===
  {
    id: 'stn_iku', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'いく', masu: 'いきます', meaning: 'to go', group: 'Godan (irregular te-form)',
    formula: '[Transport] で + [Place] へ + いきます', explanation: 'Special te-form: いって (not いいて)!',
    exampleJp: 'でんしゃ で しぶや へ いきます。', exampleEn: 'I go to Shibuya by train.',
    particle: ['へ', 'e', 'destination']
  },
  {
    id: 'stn_noru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'のる', masu: 'のります', meaning: 'to board / ride', group: 'Godan (u-verb)',
    formula: '[Vehicle] に + のります', explanation: 'Always use に (never を) with のります!',
    exampleJp: 'ここ で バス に のります。', exampleEn: 'I board the bus here.',
    particle: ['に', 'ni', 'vehicle boarded']
  },
  {
    id: 'stn_oriru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'おりる', masu: 'おります', meaning: 'to get off (train/bus)', group: 'Ichidan (ru-verb)',
    formula: '[Vehicle] を + おります', explanation: 'Opposite of のる — uses を for what you exit!',
    exampleJp: 'つぎ の えき で でんしゃ を おります。', exampleEn: 'I get off the train at the next station.',
    particle: ['を', 'o', 'vehicle exited']
  },
  {
    id: 'stn_norikaeru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'のりかえる', masu: 'のりかえます', meaning: 'to transfer trains', group: 'Ichidan (ru-verb)',
    formula: '[Station] で + のりかえます', explanation: 'Essential for Tokyo subways!',
    exampleJp: 'しんじゅく で のりかえます。', exampleEn: 'I transfer at Shinjuku.',
    particle: ['で', 'de', 'transfer station']
  },
  {
    id: 'stn_aruku', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'あるく', masu: 'あるきます', meaning: 'to walk', group: 'Godan (u-verb)',
    formula: '[Place] まで + あるきます', explanation: 'Godan -く verb → te-form is あるいて.',
    exampleJp: 'えき まで あるきます。', exampleEn: 'I walk to the station.',
    particle: ['まで', 'made', 'as far as']
  },
  {
    id: 'stn_tsuku', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'つく', masu: 'つきます', meaning: 'to arrive', group: 'Godan (u-verb)',
    formula: '[Place] に + つきます', explanation: 'Use に for the arrival point.',
    exampleJp: 'くうこう に つきました。', exampleEn: 'I arrived at the airport.',
    particle: ['に', 'ni', 'arrival place']
  },
  {
    id: 'stn_deru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'でる', masu: 'でます', meaning: 'to leave / exit', group: 'Ichidan (ru-verb)',
    formula: '[Place] を + でます', explanation: 'Use を for the place you exit.',
    exampleJp: 'はちじ に いえ を でます。', exampleEn: 'I leave home at 8 o’clock.',
    particle: ['を', 'o', 'place exited']
  },
  {
    id: 'stn_isogu', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'いそぐ', masu: 'いそぎます', meaning: 'to hurry', group: 'Godan (u-verb)',
    formula: 'いそぎます / いそいで ください', explanation: 'Godan -ぐ verb → te-form is いそいで.',
    exampleJp: 'えき へ いそぎます。', exampleEn: 'I hurry to the station.',
    particle: ['へ', 'e', 'direction']
  },
  {
    id: 'stn_hashiru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'はしる', masu: 'はしります', meaning: 'to run', group: 'Godan (u-verb)',
    formula: '[Place] を + はしります', explanation: 'Godan -る verb → te-form is はしって.',
    exampleJp: 'こうえん を はしります。', exampleEn: 'I run through the park.',
    particle: ['を', 'o', 'path run along']
  },
  {
    id: 'stn_kuru', space: 'STATION', spaceTag: 'Station', dialogueId: 'station',
    dict: 'くる', masu: 'きます', meaning: 'to come', group: 'Irregular (kuru)',
    formula: '[Place] に + きます', explanation: 'Irregular verb: くる → きます → きて.',
    exampleJp: 'でんしゃ が きました。', exampleEn: 'The train has arrived/come.',
    particle: ['が', 'ga', 'what comes']
  },

  // === HOSPITAL (10) ===
  {
    id: 'hosp_matsu', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'まつ', masu: 'まちます', meaning: 'to wait', group: 'Godan (u-verb)',
    formula: '[Place] で + まちます', explanation: 'まって ください = Please wait.',
    exampleJp: 'ロビー で まちます。', exampleEn: 'I wait in the lobby.',
    particle: ['で', 'de', 'waiting place']
  },
  {
    id: 'hosp_hakaru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'はかる', masu: 'はかります', meaning: 'to measure (temperature)', group: 'Godan (u-verb)',
    formula: 'ねつ を + はかります', explanation: 'Used for fever/weight at clinics.',
    exampleJp: 'ねつ を はかります。', exampleEn: 'I measure my temperature.',
    particle: ['を', 'o', 'thing measured']
  },
  {
    id: 'hosp_tsutaeru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'つたえる', masu: 'つたえます', meaning: 'to tell / explain symptoms', group: 'Ichidan (ru-verb)',
    formula: '[Person] に + [Info] を + つたえます', explanation: 'Tell the doctor or nurse what hurts.',
    exampleJp: 'せんせい に いたみ を つたえます。', exampleEn: 'I tell the doctor my pain.',
    particle: ['に', 'ni', 'recipient']
  },
  {
    id: 'hosp_naoru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'なおる', masu: 'なおります', meaning: 'to recover / get better', group: 'Godan (u-verb)',
    formula: '[Illness] が + なおります', explanation: 'Godan -る verb → なおって.',
    exampleJp: 'かぜ が なおりました。', exampleEn: 'My cold got better.',
    particle: ['が', 'ga', 'what heals']
  },
  {
    id: 'hosp_miseru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'みせる', masu: 'みせます', meaning: 'to show (ID / card)', group: 'Ichidan (ru-verb)',
    formula: '[Person] に + [Card] を + みせます', explanation: 'Show your insurance card or passport.',
    exampleJp: 'カード を みせます。', exampleEn: 'I show my card.',
    particle: ['を', 'o', 'thing shown']
  },
  {
    id: 'hosp_tasukeru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'たすける', masu: 'たすけます', meaning: 'to help / rescue', group: 'Ichidan (ru-verb)',
    formula: 'たすけて ください', explanation: 'たすけて！ = Help!',
    exampleJp: 'ともだち を たすけます。', exampleEn: 'I help my friend.',
    particle: ['を', 'o', 'person helped']
  },
  {
    id: 'hosp_tsukareru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'つかれる', masu: 'つかれます', meaning: 'to get tired', group: 'Ichidan (ru-verb)',
    formula: 'つかれました', explanation: 'Use past tense つかれました to mean "I am tired".',
    exampleJp: 'きょう は とても つかれました。', exampleEn: 'I am very tired today.',
    particle: ['は', 'wa', 'topic']
  },
  {
    id: 'hosp_shinpai', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'しんぱいする', masu: 'しんぱいします', meaning: 'to worry', group: 'Irregular (suru)',
    formula: 'しんぱいしないで ください', explanation: 'しんぱいしないで = Don’t worry.',
    exampleJp: 'かぞく を しんぱいします。', exampleEn: 'I worry about my family.',
    particle: ['を', 'o', 'who you worry about']
  },
  {
    id: 'hosp_kakeru', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'でんわをかける', masu: 'でんわをかけます', meaning: 'to make a phone call', group: 'Ichidan (ru-verb)',
    formula: '[Place/Person] に + でんわ を かけます', explanation: 'Use に for who you call.',
    exampleJp: 'びょういん に でんわ を かけます。', exampleEn: 'I call the hospital.',
    particle: ['に', 'ni', 'who you call'], overrideTe: 'でんわをかけて'
  },
  {
    id: 'hosp_yoyaku', space: 'HOSPITAL', spaceTag: 'Hospital', dialogueId: 'hospital',
    dict: 'よやくする', masu: 'よやくします', meaning: 'to book / make an appointment', group: 'Irregular (suru)',
    formula: '[Place] を + よやくします', explanation: 'Works for clinics, hotels, and restaurants!',
    exampleJp: 'びょういん を よやくします。', exampleEn: 'I book a clinic appointment.',
    particle: ['を', 'o', 'what you reserve']
  },

  // === SHOPPING (10) ===
  {
    id: 'shop_kau', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'かう', masu: 'かいます', meaning: 'to buy', group: 'Godan (u-verb)',
    formula: '[Shop] で + [Item] を + かいます', explanation: 'Use で for the shop and を for the item.',
    exampleJp: 'スーパー で りんご を かいます。', exampleEn: 'I buy apples at the supermarket.',
    particle: ['を', 'o', 'item bought']
  },
  {
    id: 'shop_harau', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'はらう', masu: 'はらいます', meaning: 'to pay', group: 'Godan (u-verb)',
    formula: '[Method] で + はらいます', explanation: 'Use で for payment method (カード で).',
    exampleJp: 'カード で はらいます。', exampleEn: 'I pay by card.',
    particle: ['で', 'de', 'payment method']
  },
  {
    id: 'shop_sagasu', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'さがす', masu: 'さがします', meaning: 'to look for / search', group: 'Godan (u-verb)',
    formula: '[Item] を + さがしています', explanation: 'Godan -す verb → te-form is さがして.',
    exampleJp: 'あたらしい シャツ を さがしています。', exampleEn: 'I am looking for a new shirt.',
    particle: ['を', 'o', 'item sought']
  },
  {
    id: 'shop_kiru_wear', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'きる', masu: 'きます', meaning: 'to wear (top/shirt/coat)', group: 'Ichidan (ru-verb)',
    formula: '[Clothing] を + きます', explanation: 'Ichidan verb (unlike きる "to cut" which is godan!).',
    exampleJp: 'しろい シャツ を きます。', exampleEn: 'I wear a white shirt.',
    particle: ['を', 'o', 'clothing worn']
  },
  {
    id: 'shop_haku', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'はく', masu: 'はきます', meaning: 'to wear (shoes/pants)', group: 'Godan (u-verb)',
    formula: '[Shoes/Pants] を + はきます', explanation: 'Used for anything worn below the waist.',
    exampleJp: 'くろい くつ を はきます。', exampleEn: 'I wear black shoes.',
    particle: ['を', 'o', 'footwear/pants']
  },
  {
    id: 'shop_uru', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'うる', masu: 'うります', meaning: 'to sell', group: 'Godan (u-verb)',
    formula: '[Shop] で + [Item] を + うります', explanation: 'Godan -る verb → うって.',
    exampleJp: 'この みせ で ほん を うっています。', exampleEn: 'They sell books at this shop.',
    particle: ['を', 'o', 'item sold']
  },
  {
    id: 'shop_kaesu', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'かえす', masu: 'かえします', meaning: 'to return (an item)', group: 'Godan (u-verb)',
    formula: '[Person] に + [Item] を + かえします', explanation: 'Godan -す verb → かえして.',
    exampleJp: 'ともだち に ほん を かえします。', exampleEn: 'I return the book to my friend.',
    particle: ['に', 'ni', 'recipient']
  },
  {
    id: 'shop_kariru', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'かりる', masu: 'かります', meaning: 'to borrow / rent', group: 'Ichidan (ru-verb)',
    formula: '[Person/Place] から + [Item] を + かります', explanation: 'Ichidan verb → かりて.',
    exampleJp: 'としょかん で ほん を かります。', exampleEn: 'I borrow a book at the library.',
    particle: ['を', 'o', 'item borrowed']
  },
  {
    id: 'shop_tsukau', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'つかう', masu: 'つかいます', meaning: 'to use', group: 'Godan (u-verb)',
    formula: '[Tool/Card] を + つかいます', explanation: 'Godan -う verb → つかって.',
    exampleJp: 'スマホ を つかいます。', exampleEn: 'I use my smartphone.',
    particle: ['を', 'o', 'thing used']
  },
  {
    id: 'shop_kimeru', space: 'SHOPPING', spaceTag: 'Shopping', dialogueId: 'shopping',
    dict: 'きめる', masu: 'きめます', meaning: 'to decide', group: 'Ichidan (ru-verb)',
    formula: '[Thing] を + きめます', explanation: 'Ichidan verb → きめて.',
    exampleJp: 'これ に きめました！', exampleEn: 'I decided on this one!',
    particle: ['に', 'ni', 'choice decided on']
  },

  // === WORK & STUDY (10) ===
  {
    id: 'work_yomu', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'よむ', masu: 'よみます', meaning: 'to read', group: 'Godan (u-verb)',
    formula: '[Place] で + [Book] を + よみます', explanation: 'Godan -む verb → te-form is よんで.',
    exampleJp: 'としょかん で ほん を よみます。', exampleEn: 'I read a book at the library.',
    particle: ['を', 'o', 'what you read']
  },
  {
    id: 'work_kaku', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'かく', masu: 'かきます', meaning: 'to write / draw', group: 'Godan (u-verb)',
    formula: '[Tool] で + [Thing] を + かきます', explanation: 'Godan -く verb → te-form is かいて.',
    exampleJp: 'ペン で なまえ を かきます。', exampleEn: 'I write my name with a pen.',
    particle: ['で', 'de', 'writing tool']
  },
  {
    id: 'work_hataraku', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'はたらく', masu: 'はたらきます', meaning: 'to work', group: 'Godan (u-verb)',
    formula: '[Place] で + はたらきます', explanation: 'Godan -く verb → はたらいて.',
    exampleJp: 'くじ から ごじ まで はたらきます。', exampleEn: 'I work from 9 to 5.',
    particle: ['で', 'de', 'workplace']
  },
  {
    id: 'work_benkyou', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'べんきょうする', masu: 'べんきょうします', meaning: 'to study', group: 'Irregular (suru)',
    formula: '[Subject] を + べんきょうします', explanation: 'Irregular する verb → べんきょうして.',
    exampleJp: 'まいにち にほんご を べんきょうします。', exampleEn: 'I study Japanese every day.',
    particle: ['を', 'o', 'subject studied']
  },
  {
    id: 'work_hanasu', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'はなす', masu: 'はなします', meaning: 'to speak / talk', group: 'Godan (u-verb)',
    formula: '[Person] と + はなします', explanation: 'Godan -す verb → はなして.',
    exampleJp: 'ともだち と にほんご で はなします。', exampleEn: 'I talk with my friend in Japanese.',
    particle: ['と', 'to', 'person you talk with']
  },
  {
    id: 'work_oboeru', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'おぼえる', masu: 'おぼえます', meaning: 'to memorize / remember', group: 'Ichidan (ru-verb)',
    formula: '[Word] を + おぼえます', explanation: 'Ichidan verb → おぼえて.',
    exampleJp: 'まいにち あたらしい ことば を おぼえます。', exampleEn: 'I memorize new words every day.',
    particle: ['を', 'o', 'thing memorized']
  },
  {
    id: 'work_wasureru', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'わすれる', masu: 'わすれます', meaning: 'to forget', group: 'Ichidan (ru-verb)',
    formula: '[Thing] を + わすれます', explanation: 'Ichidan verb → わすれて.',
    exampleJp: 'かぎ を わすれました。', exampleEn: 'I forgot my key.',
    particle: ['を', 'o', 'thing forgotten']
  },
  {
    id: 'work_oshieru', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'おしえる', masu: 'おしえます', meaning: 'to teach / tell', group: 'Ichidan (ru-verb)',
    formula: '[Person] に + [Topic] を + おしえます', explanation: 'おしえて ください = Please teach/tell me.',
    exampleJp: 'せんせい が にほんご を おしえます。', exampleEn: 'The teacher teaches Japanese.',
    particle: ['に', 'ni', 'who you teach']
  },
  {
    id: 'work_narau', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'ならう', masu: 'ならいます', meaning: 'to learn (from someone)', group: 'Godan (u-verb)',
    formula: '[Person] に + [Skill] を + ならいます', explanation: 'Godan -う verb → ならって.',
    exampleJp: 'せんせい に にほんご を ならいます。', exampleEn: 'I learn Japanese from a teacher.',
    particle: ['を', 'o', 'skill learned']
  },
  {
    id: 'work_okuru', space: 'WORKPLACE', spaceTag: 'Work & Study', dialogueId: 'free_tutor',
    dict: 'おくる', masu: 'おくります', meaning: 'to send (email/letter)', group: 'Godan (u-verb)',
    formula: '[Person] に + [Message] を + おくります', explanation: 'Godan -る verb → おくって.',
    exampleJp: 'メール を おくります。', exampleEn: 'I send an email.',
    particle: ['を', 'o', 'thing sent']
  }
];

export const VERB_CURRICULUM: DailyVerb[] = VERB_SEEDS.map(buildVerb);

export function createDailyVerbFromAi(
  space: VerbSpace,
  spaceTag: string,
  dialogueId: string,
  raw: {
    hiragana: string;
    politeMasu: string;
    meaning: string;
    group?: string;
    exampleJp?: string;
    exampleEn?: string;
  },
  index: number
): DailyVerb {
  const dict = raw.hiragana.trim();
  const masu = raw.politeMasu.trim() || `${dict}ます`;
  return buildVerb({
    id: `ai_verb_${space}_${Date.now()}_${index}`,
    space,
    spaceTag,
    dialogueId,
    dict,
    masu,
    meaning: raw.meaning.trim() || 'verb',
    group: raw.group || 'AI Generated Verb',
    formula: `[Object] を + ${masu}`,
    explanation: `AI-generated verb for ${spaceTag}. Conjugations are computed with exact Japanese rules!`,
    exampleJp: raw.exampleJp?.trim() || `ここ で ${masu}。`,
    exampleEn: raw.exampleEn?.trim() || `I ${raw.meaning.replace(/^to\s+/i, '')} here.`,
    particle: ['を', 'o', 'direct object']
  });
}
