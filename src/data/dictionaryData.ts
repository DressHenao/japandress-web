import { DictionaryEntry, DictionaryPartOfSpeech } from '../types/japanese';
import { PARTICLES, PREPOSITIONS } from './particlesCurriculum';
import { capitalize, romajiToHiragana, toRomaji } from './romajiConverter';
import { VERB_CURRICULUM } from './verbCurriculum';
import { VOCAB_WORDS } from './vocabularyCurriculum';

const d = (
  japanese: string,
  kanji: string,
  romaji: string,
  english: string,
  partOfSpeech: DictionaryPartOfSpeech,
  exampleJapanese: string,
  exampleEnglish: string
): DictionaryEntry => ({
  id: `dict_${romaji.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${partOfSpeech.toLowerCase()}`,
  japanese,
  kanji,
  romaji,
  english,
  partOfSpeech,
  exampleJapanese,
  exampleRomaji: capitalize(toRomaji(exampleJapanese)),
  exampleEnglish
});

const CURATED_ENTRIES: DictionaryEntry[] = [
  // Expressions & Greetings
  d('おはよう ございます', '', 'ohayou gozaimasu', 'good morning (polite)', 'EXPRESSION', 'おはよう ございます、せんせい。', 'Good morning, teacher.'),
  d('こんにちは', '', 'konnichiwa', 'hello / good afternoon', 'EXPRESSION', 'こんにちは、げんき です か？', 'Hello, how are you?'),
  d('こんばんは', '', 'konbanwa', 'good evening', 'EXPRESSION', 'こんばんは、きょう は さむい です ね。', "Good evening, it's cold today."),
  d('おやすみなさい', '', 'oyasuminasai', 'good night', 'EXPRESSION', 'おやすみなさい、また あした。', 'Good night, see you tomorrow.'),
  d('さようなら', '', 'sayounara', 'goodbye', 'EXPRESSION', 'さようなら、また ね。', 'Goodbye, see you later.'),
  d('ありがとう ございます', '', 'arigatou gozaimasu', 'thank you very much', 'EXPRESSION', 'ありがとう ございます。', 'Thank you very much.'),
  d('すみません', '', 'sumimasen', 'excuse me / sorry', 'EXPRESSION', 'すみません、えき は どこ です か？', 'Excuse me, where is the station?'),
  d('ごめんなさい', '', 'gomennasai', "I'm sorry", 'EXPRESSION', 'おくれて ごめんなさい。', "I'm sorry for being late."),
  d('おねがいします', 'お願いします', 'onegaishimasu', 'please (request)', 'EXPRESSION', 'みず を おねがいします。', 'Water, please.'),
  d('ください', '', 'kudasai', 'please give me', 'EXPRESSION', 'コーヒー を ください。', 'Please give me a coffee.'),
  d('はい', '', 'hai', 'yes', 'EXPRESSION', 'はい、わかりました。', 'Yes, I understood.'),
  d('いいえ', '', 'iie', 'no', 'EXPRESSION', 'いいえ、だいじょうぶ です。', "No, it's okay."),
  d('だいじょうぶ', '大丈夫', 'daijoubu', 'okay / all right', 'EXPRESSION', 'だいじょうぶ です か？', 'Are you okay?'),
  d('わかりました', '分かりました', 'wakarimashita', 'I understand / got it', 'EXPRESSION', 'はい、わかりました。', 'Yes, got it.'),
  d('わかりません', '分かりません', 'wakarimasen', "I don't understand", 'EXPRESSION', 'すみません、わかりません。', "Sorry, I don't understand."),
  d('いただきます', '', 'itadakimasu', 'thank you for the meal (before eating)', 'EXPRESSION', 'いただきます！', "Let's eat!"),
  d('ごちそうさまでした', '', 'gochisousama deshita', 'thank you for the meal (after eating)', 'EXPRESSION', 'おいしかった です。ごちそうさまでした。', 'It was delicious. Thank you for the meal.'),
  d('はじめまして', '初めまして', 'hajimemashite', 'nice to meet you', 'EXPRESSION', 'はじめまして、よろしく おねがいします。', 'Nice to meet you.'),
  d('ちょっと まって ください', 'ちょっと待ってください', 'chotto matte kudasai', 'please wait a moment', 'EXPRESSION', 'ちょっと まって ください。', 'Please wait a moment.'),
  d('もう いちど', 'もう一度', 'mou ichido', 'one more time / again', 'EXPRESSION', 'もう いちど いって ください。', 'Please say it one more time.'),
  d('どこ', '', 'doko', 'where', 'EXPRESSION', 'トイレ は どこ です か？', 'Where is the restroom?'),
  d('なに', '何', 'nani', 'what', 'EXPRESSION', 'これ は なに です か？', 'What is this?'),
  d('だれ', '誰', 'dare', 'who', 'EXPRESSION', 'あの ひと は だれ です か？', 'Who is that person?'),
  d('いつ', '', 'itsu', 'when', 'EXPRESSION', 'いつ にほん へ いきます か？', 'When do you go to Japan?'),
  d('いくら', '', 'ikura', 'how much (price)', 'EXPRESSION', 'これ は いくら です か？', 'How much is this?'),
  d('なぜ', '', 'naze', 'why', 'EXPRESSION', 'なぜ そう おもいます か？', 'Why do you think so?'),
  d('どうやって', '', 'douyatte', 'how (method)', 'EXPRESSION', 'どうやって えき へ いきます か？', 'How do I get to the station?'),

  // Core Adjectives
  d('おおきい', '大きい', 'ookii', 'big / large', 'ADJECTIVE', 'おおきい いぬ が います。', 'There is a big dog.'),
  d('ちいさい', '小さい', 'chiisai', 'small / little', 'ADJECTIVE', 'ちいさい ねこ です。', 'It is a small cat.'),
  d('たかい', '高い', 'takai', 'expensive / tall / high', 'ADJECTIVE', 'この とけい は たかい です。', 'This watch is expensive.'),
  d('やすい', '安い', 'yasui', 'cheap / inexpensive', 'ADJECTIVE', 'この みせ は やすい です。', 'This shop is cheap.'),
  d('あたらしい', '新しい', 'atarashii', 'new', 'ADJECTIVE', 'あたらしい スマホ を かいました。', 'I bought a new smartphone.'),
  d('ふるい', '古い', 'furui', 'old (things)', 'ADJECTIVE', 'ふるい おてら を みました。', 'I saw an old temple.'),
  d('いい', '良い', 'ii', 'good / nice', 'ADJECTIVE', 'きょう は いい てんき です。', 'Today is nice weather.'),
  d('わるい', '悪い', 'warui', 'bad', 'ADJECTIVE', 'てんき が わるい です。', 'The weather is bad.'),
  d('あつい', '暑い', 'atsui', 'hot (weather / touch)', 'ADJECTIVE', 'きょう は とても あつい です。', 'Today is very hot.'),
  d('さむい', '寒い', 'samui', 'cold (weather)', 'ADJECTIVE', 'ふゆ は さむい です。', 'Winter is cold.'),
  d('あたたかい', '暖かい', 'atatakai', 'warm', 'ADJECTIVE', 'はる は あたたかい です。', 'Spring is warm.'),
  d('すずしい', '涼しい', 'suzushii', 'cool (weather)', 'ADJECTIVE', 'あき は すずしい です。', 'Autumn is cool.'),
  d('つめたい', '冷たい', 'tsumetai', 'cold (drink / touch)', 'ADJECTIVE', 'つめたい みず を ください。', 'Cold water, please.'),
  d('おいしい', '美味しい', 'oishii', 'delicious / tasty', 'ADJECTIVE', 'この ラーメン は おいしい です。', 'This ramen is delicious.'),
  d('あまい', '甘い', 'amai', 'sweet', 'ADJECTIVE', 'この りんご は あまい です。', 'This apple is sweet.'),
  d('からい', '辛い', 'karai', 'spicy', 'ADJECTIVE', 'カレー は ちょっと からい です。', 'The curry is a bit spicy.'),
  d('はやい', '速い', 'hayai', 'fast / early', 'ADJECTIVE', 'でんしゃ は はやい です。', 'The train is fast.'),
  d('おそい', '遅い', 'osoi', 'slow / late', 'ADJECTIVE', 'バス は すこし おそい です。', 'The bus is a little slow.'),
  d('ながい', '長い', 'nagai', 'long', 'ADJECTIVE', 'ながい みち を あるきます。', 'I walk a long road.'),
  d('みじかい', '短い', 'mijikai', 'short', 'ADJECTIVE', 'じかん が みじかい です。', 'The time is short.'),
  d('ひろい', '広い', 'hiroi', 'wide / spacious', 'ADJECTIVE', 'この こうえん は ひろい です。', 'This park is spacious.'),
  d('せまい', '狭い', 'semai', 'narrow / cramped', 'ADJECTIVE', 'へや が すこし せまい です。', 'The room is a little small.'),
  d('おもい', '重い', 'omoi', 'heavy', 'ADJECTIVE', 'この かばん は おもい です。', 'This bag is heavy.'),
  d('かるい', '軽い', 'karui', 'light (weight)', 'ADJECTIVE', 'この かさ は かるい です。', 'This umbrella is light.'),
  d('たのしい', '楽しい', 'tanoshii', 'fun / enjoyable', 'ADJECTIVE', 'にほんご の べんきょう は たのしい です。', 'Studying Japanese is fun.'),
  d('うれしい', '嬉しい', 'ureshii', 'happy / glad', 'ADJECTIVE', 'ともだち に あえて うれしい です。', "I'm happy to meet my friend."),
  d('かなしい', '悲しい', 'kanashii', 'sad', 'ADJECTIVE', 'かなしい えいが を みました。', 'I watched a sad movie.'),
  d('おもしろい', '面白い', 'omoshiroi', 'interesting / funny', 'ADJECTIVE', 'この ほん は おもしろい です。', 'This book is interesting.'),
  d('むずかしい', '難しい', 'muzukashii', 'difficult / hard', 'ADJECTIVE', 'かんじ は すこし むずかしい です。', 'Kanji is a little difficult.'),
  d('やさしい', '優しい', 'yasashii', 'kind / easy', 'ADJECTIVE', 'せんせい は とても やさしい です。', 'The teacher is very kind.'),
  d('いそがしい', '忙しい', 'isogashii', 'busy', 'ADJECTIVE', 'きょう は いそがしい です。', 'I am busy today.'),
  d('いたい', '痛い', 'itai', 'painful / hurts', 'ADJECTIVE', 'あたま が いたい です。', 'My head hurts.'),
  d('しずか', '静か', 'shizuka', 'quiet', 'ADJECTIVE', 'としょかん は しずか です。', 'The library is quiet.'),
  d('きれい', '綺麗', 'kirei', 'beautiful / clean', 'ADJECTIVE', 'はな が きれい です。', 'The flowers are beautiful.'),
  d('かわいい', '可愛い', 'kawaii', 'cute', 'ADJECTIVE', 'この ねこ は かわいい です。', 'This cat is cute.'),
  d('すき', '好き', 'suki', 'like / favorite', 'ADJECTIVE', 'わたし は おんがく が すき です。', 'I like music.'),
  d('きらい', '嫌い', 'kirai', 'dislike', 'ADJECTIVE', 'さむい ふゆ は きらい です。', 'I dislike cold winter.'),
  d('げんき', '元気', 'genki', 'healthy / energetic', 'ADJECTIVE', 'わたし は げんき です。', 'I am fine / energetic.'),
  d('べんり', '便利', 'benri', 'convenient', 'ADJECTIVE', 'ちかてつ は べんり です。', 'The subway is convenient.'),
  d('ゆうめい', '有名', 'yuumei', 'famous', 'ADJECTIVE', 'ここ は ゆうめい な こうえん です。', 'This is a famous park.'),

  // Colors, Weather, Nature & Body
  d('あか', '赤', 'aka', 'red', 'NOUN', 'あか が すき です。', 'I like red.'),
  d('あお', '青', 'ao', 'blue', 'NOUN', 'そら は あおい です。', 'The sky is blue.'),
  d('みどり', '緑', 'midori', 'green', 'NOUN', 'やま は みどり です。', 'The mountain is green.'),
  d('きいろ', '黄色', 'kiiro', 'yellow', 'NOUN', 'きいろ の かさ を かいました。', 'I bought a yellow umbrella.'),
  d('くろ', '黒', 'kuro', 'black', 'NOUN', 'くろい くつ を はきます。', 'I wear black shoes.'),
  d('しろ', '白', 'shiro', 'white', 'NOUN', 'しろい ねこ が います。', 'There is a white cat.'),
  d('てんき', '天気', 'tenki', 'weather', 'NOUN', 'きょう の てんき は はれ です。', "Today's weather is sunny."),
  d('あめ', '雨', 'ame', 'rain', 'NOUN', 'きょう は あめ です。', 'It is raining today.'),
  d('ゆき', '雪', 'yuki', 'snow', 'NOUN', 'ふゆ に ゆき が ふります。', 'It snows in winter.'),
  d('かぜ', '風', 'kaze', 'wind / cold (illness)', 'NOUN', 'つよい かぜ が ふいて います。', 'A strong wind is blowing.'),
  d('そら', '空', 'sora', 'sky', 'NOUN', 'そら が あおい です。', 'The sky is blue.'),
  d('うみ', '海', 'umi', 'sea / ocean', 'NOUN', 'なつ に うみ へ いきます。', 'I go to the sea in summer.'),
  d('やま', '山', 'yama', 'mountain', 'NOUN', 'おおきい やま が みえます。', 'I can see a big mountain.'),
  d('はな', '花', 'hana', 'flower', 'NOUN', 'にわ に はな が あります。', 'There are flowers in the garden.'),
  d('あたま', '頭', 'atama', 'head', 'NOUN', 'あたま が いたい です。', 'I have a headache.'),
  d('て', '手', 'te', 'hand', 'NOUN', 'みず で て を あらいます。', 'I wash my hands with water.'),
  d('おなか', 'お腹', 'onaka', 'stomach / belly', 'NOUN', 'おなか が すきました。', 'I am hungry.'),
  d('ねつ', '熱', 'netsu', 'fever / temperature', 'NOUN', 'ねつ を はかります。', 'I measure my temperature.'),
  d('くすり', '薬', 'kusuri', 'medicine', 'NOUN', 'くすり を のみます。', 'I take medicine.'),

  // Time, Days & Travel
  d('いま', '今', 'ima', 'now', 'TIME_NUMBER', 'いま なんじ です か？', 'What time is it now?'),
  d('きょう', '今日', 'kyou', 'today', 'TIME_NUMBER', 'きょう は いい てんき です。', 'Today is good weather.'),
  d('あした', '明日', 'ashita', 'tomorrow', 'TIME_NUMBER', 'あした ともだち に あいます。', 'I will meet my friend tomorrow.'),
  d('きのう', '昨日', 'kinou', 'yesterday', 'TIME_NUMBER', 'きのう ラーメン を たべました。', 'I ate ramen yesterday.'),
  d('まいにち', '毎日', 'mainichi', 'every day', 'TIME_NUMBER', 'まいにち にほんご を べんきょうします。', 'I study Japanese every day.'),
  d('じかん', '時間', 'jikan', 'time / hour', 'TIME_NUMBER', 'じかん が あります か？', 'Do you have time?'),
  d('くうこう', '空港', 'kuukou', 'airport', 'NOUN', 'でんしゃ で くうこう へ いきます。', 'I go to the airport by train.'),
  d('ぎんこう', '銀行', 'ginkou', 'bank', 'NOUN', 'ぎんこう は えき の となり です。', 'The bank is next to the station.'),
  d('としょかん', '図書館', 'toshokan', 'library', 'NOUN', 'としょかん で ほん を よみます。', 'I read books at the library.'),
  d('じんじゃ', '神社', 'jinja', 'Shinto shrine', 'NOUN', 'じんじゃ に いきました。', 'I went to a shrine.'),
  d('おてら', 'お寺', 'otera', 'Buddhist temple', 'NOUN', 'きょうと で おてら を みました。', 'I saw a temple in Kyoto.'),
  d('きっぷ', '切符', 'kippu', 'ticket', 'NOUN', 'えき で きっぷ を かいます。', 'I buy a ticket at the station.'),
  d('さいふ', '財布', 'saifu', 'wallet', 'NOUN', 'かばん の なか に さいふ が あります。', 'The wallet is inside the bag.'),
  d('しゃしん', '写真', 'shashin', 'photo / photograph', 'NOUN', 'こうえん で しゃしん を とります。', 'I take photos in the park.'),
  d('おんがく', '音楽', 'ongaku', 'music', 'NOUN', 'まいにち おんがく を ききます。', 'I listen to music every day.'),
  d('えいが', '映画', 'eiga', 'movie', 'NOUN', 'おもしろい えいが を みました。', 'I watched an interesting movie.'),
  d('べんきょう', '勉強', 'benkyou', 'study', 'NOUN', 'にほんご の べんきょう が たのしい です。', 'Studying Japanese is fun.'),
  d('りょこう', '旅行', 'ryokou', 'travel / trip', 'NOUN', 'にほん へ りょこう に いきます。', 'I go on a trip to Japan.'),
  d('にほん', '日本', 'nihon', 'Japan', 'NOUN', 'にほん に いきたい です。', 'I want to go to Japan.'),
  d('にほんご', '日本語', 'nihongo', 'Japanese language', 'NOUN', 'にほんご を はなします。', 'I speak Japanese.'),
  d('おかね', 'お金', 'okane', 'money', 'NOUN', 'カード で おかね を はらいます。', 'I pay money by card.'),

  // Extra Core Verbs
  d('くる', '来る', 'kuru', 'to come', 'VERB', 'ともだち が いえ に きます。', 'My friend is coming to my house.'),
  d('かえる', '帰る', 'kaeru', 'to return home', 'VERB', 'ろくじ に いえ へ かえります。', 'I return home at 6 o’clock.'),
  d('する', '', 'suru', 'to do', 'VERB', 'しゅくだい を します。', 'I do homework.'),
  d('あう', '会う', 'au', 'to meet', 'VERB', 'えき で ともだち に あいます。', 'I meet my friend at the station.'),
  d('おきる', '起きる', 'okiru', 'to wake up', 'VERB', 'まいあさ ろくじ に おきます。', 'I wake up at 6 every morning.'),
  d('わかる', '分かる', 'wakaru', 'to understand', 'VERB', 'にほんご が すこし わかります。', 'I understand a little Japanese.'),
  d('おぼえる', '覚える', 'oboeru', 'to memorize / remember', 'VERB', 'まいにち あたらしい ことば を おぼえます。', 'I memorize new words every day.'),
  d('わすれる', '忘れる', 'wasureru', 'to forget', 'VERB', 'かぎ を わすれました。', 'I forgot my key.')
];

function buildAllEntries(): DictionaryEntry[] {
  const combined: DictionaryEntry[] = [...CURATED_ENTRIES];

  for (const w of VOCAB_WORDS) {
    combined.push({
      id: `dict_v_${w.id}`,
      japanese: w.japanese,
      kanji: '',
      romaji: w.romaji,
      english: w.english,
      partOfSpeech: 'NOUN',
      exampleJapanese: w.exampleJapanese,
      exampleRomaji: w.exampleRomaji,
      exampleEnglish: w.exampleEnglish
    });
  }

  for (const v of VERB_CURRICULUM) {
    combined.push({
      id: `dict_vb_${v.id}`,
      japanese: v.hiragana,
      kanji: '',
      romaji: v.romaji,
      english: v.meaning,
      partOfSpeech: 'VERB',
      exampleJapanese: v.grammarFormula.exampleHiragana,
      exampleRomaji: v.grammarFormula.exampleRomaji,
      exampleEnglish: v.grammarFormula.exampleEnglish
    });
  }

  for (const p of [...PARTICLES, ...PREPOSITIONS]) {
    combined.push({
      id: `dict_p_${p.id}`,
      japanese: p.japanese,
      kanji: '',
      romaji: p.romaji,
      english: p.englishGloss,
      partOfSpeech: 'PARTICLE',
      exampleJapanese: p.exampleHiragana,
      exampleRomaji: p.exampleRomaji,
      exampleEnglish: p.exampleEnglish
    });
  }

  const seen = new Set<string>();
  return combined.filter((e) => {
    const key = `${e.japanese}_${e.english.toLowerCase().split(' ')[0]}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const DICTIONARY_ENTRIES: DictionaryEntry[] = buildAllEntries();

export function searchDictionary(
  query: string,
  pool: DictionaryEntry[] = DICTIONARY_ENTRIES,
  posFilter: DictionaryPartOfSpeech | null = null
): DictionaryEntry[] {
  const filtered = posFilter ? pool.filter((e) => e.partOfSpeech === posFilter) : pool;
  const q = query.trim().toLowerCase();
  if (!q) return filtered;

  const qHira = romajiToHiragana(q);
  return filtered
    .map((entry) => {
      const en = entry.english.toLowerCase();
      const ro = entry.romaji.toLowerCase();
      const jp = entry.japanese;
      const kj = entry.kanji;
      let score = 0;

      if (en === q || ro === q || jp === q || (kj && kj === q) || jp === qHira) score = 100;
      else if (en.split(/[/,;()]/).some((part) => part.trim().replace(/^to /, '') === q)) score = 95;
      else if (en.startsWith(q) || en.startsWith(`to ${q}`) || ro.startsWith(q) || jp.startsWith(q) || jp.startsWith(qHira)) score = 80;
      else if (en.includes(q) || ro.includes(q) || jp.includes(q) || (kj && kj.includes(q))) score = 60;
      else if (entry.exampleEnglish.toLowerCase().includes(q)) score = 20;

      return { entry, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.entry);
}
