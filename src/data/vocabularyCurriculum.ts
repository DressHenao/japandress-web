import { VocabBoxChallenge, VocabWord } from '../types/japanese';

export const VOCAB_WORDS: VocabWord[] = [
  // Animals
  { id: 'ani_neko', japanese: 'ねこ', romaji: 'neko', english: 'cat', category: 'ANIMALS', emoji: '🐱', exampleJapanese: 'ねこ が すき です。', exampleRomaji: 'Neko ga suki desu.', exampleEnglish: 'I like cats.' },
  { id: 'ani_inu', japanese: 'いぬ', romaji: 'inu', english: 'dog', category: 'ANIMALS', emoji: '🐶', exampleJapanese: 'こうえん に いぬ が います。', exampleRomaji: 'Kouen ni inu ga imasu.', exampleEnglish: 'There is a dog in the park.' },
  { id: 'ani_tori', japanese: 'とり', romaji: 'tori', english: 'bird', category: 'ANIMALS', emoji: '🐦', exampleJapanese: 'そら に とり が います。', exampleRomaji: 'Sora ni tori ga imasu.', exampleEnglish: 'There is a bird in the sky.' },
  { id: 'ani_sakana', japanese: 'さかな', romaji: 'sakana', english: 'fish', category: 'ANIMALS', emoji: '🐟', exampleJapanese: 'さかな を たべます。', exampleRomaji: 'Sakana o tabemasu.', exampleEnglish: 'I eat fish.' },
  { id: 'ani_uma', japanese: 'うま', romaji: 'uma', english: 'horse', category: 'ANIMALS', emoji: '🐴', exampleJapanese: 'おおきい うま を みました。', exampleRomaji: 'Ookii uma o mimashita.', exampleEnglish: 'I saw a big horse.' },
  { id: 'ani_usagi', japanese: 'うさぎ', romaji: 'usagi', english: 'rabbit', category: 'ANIMALS', emoji: '🐰', exampleJapanese: 'しろい うさぎ が います。', exampleRomaji: 'Shiroi usagi ga imasu.', exampleEnglish: 'There is a white rabbit.' },
  { id: 'ani_kuma', japanese: 'くま', romaji: 'kuma', english: 'bear', category: 'ANIMALS', emoji: '🐻', exampleJapanese: 'やま に くま が います。', exampleRomaji: 'Yama ni kuma ga imasu.', exampleEnglish: 'There is a bear in the mountain.' },
  { id: 'ani_saru', japanese: 'さる', romaji: 'saru', english: 'monkey', category: 'ANIMALS', emoji: '🐒', exampleJapanese: 'き の うえ に さる が います。', exampleRomaji: 'Ki no ue ni saru ga imasu.', exampleEnglish: 'There is a monkey on the tree.' },

  // Objects
  { id: 'obj_hon', japanese: 'ほん', romaji: 'hon', english: 'book', category: 'OBJECTS', emoji: '📖', exampleJapanese: 'わたし は ほん を よみます。', exampleRomaji: 'Watashi wa hon o yomimasu.', exampleEnglish: 'I read a book.' },
  { id: 'obj_kaban', japanese: 'かばん', romaji: 'kaban', english: 'bag', category: 'OBJECTS', emoji: '🎒', exampleJapanese: 'かばん の なか に かぎ が あります。', exampleRomaji: 'Kaban no naka ni kagi ga arimasu.', exampleEnglish: 'The key is inside the bag.' },
  { id: 'obj_kagi', japanese: 'かぎ', romaji: 'kagi', english: 'key', category: 'OBJECTS', emoji: '🔑', exampleJapanese: 'かぎ は どこ です か？', exampleRomaji: 'Kagi wa doko desu ka?', exampleEnglish: 'Where is the key?' },
  { id: 'obj_kasa', japanese: 'かさ', romaji: 'kasa', english: 'umbrella', category: 'OBJECTS', emoji: '☂️', exampleJapanese: 'かさ を もって います。', exampleRomaji: 'Kasa o motte imasu.', exampleEnglish: 'I have an umbrella.' },
  { id: 'obj_sumaho', japanese: 'スマホ', romaji: 'sumaho', english: 'smartphone', category: 'OBJECTS', emoji: '📱', exampleJapanese: 'スマホ を つかいます。', exampleRomaji: 'Sumaho o tsukaimasu.', exampleEnglish: 'I use my smartphone.' },
  { id: 'obj_tokei', japanese: 'とけい', romaji: 'tokei', english: 'watch / clock', category: 'OBJECTS', emoji: '⌚', exampleJapanese: 'あたらしい とけい を かいました。', exampleRomaji: 'Atarashii tokei o kaimashita.', exampleEnglish: 'I bought a new watch.' },
  { id: 'obj_tsukue', japanese: 'つくえ', romaji: 'tsukue', english: 'desk', category: 'OBJECTS', emoji: '🪑', exampleJapanese: 'つくえ の うえ に ほん が あります。', exampleRomaji: 'Tsukue no ue ni hon ga arimasu.', exampleEnglish: 'There is a book on the desk.' },
  { id: 'obj_pen', japanese: 'ペン', romaji: 'pen', english: 'pen', category: 'OBJECTS', emoji: '🖊️', exampleJapanese: 'ペン で なまえ を かきます。', exampleRomaji: 'Pen de namae o kakimasu.', exampleEnglish: 'I write my name with a pen.' },

  // Transportation
  { id: 'trn_densha', japanese: 'でんしゃ', romaji: 'densha', english: 'train', category: 'TRANSPORTATION', emoji: '🚆', exampleJapanese: 'でんしゃ で えき へ いきます。', exampleRomaji: 'Densha de eki e ikimasu.', exampleEnglish: 'I go to the station by train.' },
  { id: 'trn_basu', japanese: 'バス', romaji: 'basu', english: 'bus', category: 'TRANSPORTATION', emoji: '🚌', exampleJapanese: 'ここ で バス に のります。', exampleRomaji: 'Koko de basu ni norimasu.', exampleEnglish: 'I board the bus here.' },
  { id: 'trn_kuruma', japanese: 'くるま', romaji: 'kuruma', english: 'car', category: 'TRANSPORTATION', emoji: '🚗', exampleJapanese: 'くるま で がっこう へ いきます。', exampleRomaji: 'Kuruma de gakkou e ikimasu.', exampleEnglish: 'I go to school by car.' },
  { id: 'trn_jitensha', japanese: 'じてんしゃ', romaji: 'jitensha', english: 'bicycle', category: 'TRANSPORTATION', emoji: '🚲', exampleJapanese: 'じてんしゃ に のります。', exampleRomaji: 'Jitensha ni norimasu.', exampleEnglish: 'I ride a bicycle.' },
  { id: 'trn_takushii', japanese: 'タクシー', romaji: 'takushii', english: 'taxi', category: 'TRANSPORTATION', emoji: '🚕', exampleJapanese: 'タクシー を よびます。', exampleRomaji: 'Takushii o yobimasu.', exampleEnglish: 'I call a taxi.' },
  { id: 'trn_hikouki', japanese: 'ひこうき', romaji: 'hikouki', english: 'airplane', category: 'TRANSPORTATION', emoji: '✈️', exampleJapanese: 'ひこうき で にほん へ いきます。', exampleRomaji: 'Hikouki de Nihon e ikimasu.', exampleEnglish: 'I go to Japan by airplane.' },
  { id: 'trn_chikatetsu', japanese: 'ちかてつ', romaji: 'chikatetsu', english: 'subway', category: 'TRANSPORTATION', emoji: '🚇', exampleJapanese: 'ちかてつ は はやい です。', exampleRomaji: 'Chikatetsu wa hayai desu.', exampleEnglish: 'The subway is fast.' },
  { id: 'trn_fune', japanese: 'ふね', romaji: 'fune', english: 'ship / boat', category: 'TRANSPORTATION', emoji: '⛴️', exampleJapanese: 'うみ で ふね に のります。', exampleRomaji: 'Umi de fune ni norimasu.', exampleEnglish: 'I ride a boat on the sea.' },

  // Food & Drink
  { id: 'food_mizu', japanese: 'みず', romaji: 'mizu', english: 'water', category: 'FOOD_DRINK', emoji: '💧', exampleJapanese: 'みず を ください。', exampleRomaji: 'Mizu o kudasai.', exampleEnglish: 'Water, please.' },
  { id: 'food_kohi', japanese: 'コーヒー', romaji: 'koohii', english: 'coffee', category: 'FOOD_DRINK', emoji: '☕', exampleJapanese: 'まいあさ コーヒー を のみます。', exampleRomaji: 'Maiasa koohii o nomimasu.', exampleEnglish: 'I drink coffee every morning.' },
  { id: 'food_pan', japanese: 'パン', romaji: 'pan', english: 'bread', category: 'FOOD_DRINK', emoji: '🍞', exampleJapanese: 'あさ パン を たべます。', exampleRomaji: 'Asa pan o tabemasu.', exampleEnglish: 'I eat bread in the morning.' },
  { id: 'food_ramen', japanese: 'ラーメン', romaji: 'raamen', english: 'ramen', category: 'FOOD_DRINK', emoji: '🍜', exampleJapanese: 'ラーメン が たべたい です。', exampleRomaji: 'Raamen ga tabetai desu.', exampleEnglish: 'I want to eat ramen.' },
  { id: 'food_ringo', japanese: 'りんご', romaji: 'ringo', english: 'apple', category: 'FOOD_DRINK', emoji: '🍎', exampleJapanese: 'スーパー で りんご を かいます。', exampleRomaji: 'Suupaa de ringo o kaimasu.', exampleEnglish: 'I buy apples at the supermarket.' },
  { id: 'food_ocha', japanese: 'おちゃ', romaji: 'ocha', english: 'green tea', category: 'FOOD_DRINK', emoji: '🍵', exampleJapanese: 'おちゃ を のみます か？', exampleRomaji: 'Ocha o nomimasu ka?', exampleEnglish: 'Will you drink tea?' },
  { id: 'food_gohan', japanese: 'ごはん', romaji: 'gohan', english: 'rice / meal', category: 'FOOD_DRINK', emoji: '🍚', exampleJapanese: 'いえ で ごはん を たべます。', exampleRomaji: 'Ie de gohan o tabemasu.', exampleEnglish: 'I eat a meal at home.' },
  { id: 'food_sushi', japanese: 'すし', romaji: 'sushi', english: 'sushi', category: 'FOOD_DRINK', emoji: '🍣', exampleJapanese: 'すし は おいしい です。', exampleRomaji: 'Sushi wa oishii desu.', exampleEnglish: 'Sushi is delicious.' },

  // Places
  { id: 'plc_eki', japanese: 'えき', romaji: 'eki', english: 'station', category: 'PLACES', emoji: '🚉', exampleJapanese: 'えき は どこ です か？', exampleRomaji: 'Eki wa doko desu ka?', exampleEnglish: 'Where is the station?' },
  { id: 'plc_ie', japanese: 'いえ', romaji: 'ie', english: 'house / home', category: 'PLACES', emoji: '🏠', exampleJapanese: 'いえ に かえります。', exampleRomaji: 'Ie ni kaerimasu.', exampleEnglish: 'I go back home.' },
  { id: 'plc_kouen', japanese: 'こうえん', romaji: 'kouen', english: 'park', category: 'PLACES', emoji: '🌳', exampleJapanese: 'こうえん で あるきます。', exampleRomaji: 'Kouen de arukimasu.', exampleEnglish: 'I walk in the park.' },
  { id: 'plc_gakkou', japanese: 'がっこう', romaji: 'gakkou', english: 'school', category: 'PLACES', emoji: '🏫', exampleJapanese: 'がっこう へ いきます。', exampleRomaji: 'Gakkou e ikimasu.', exampleEnglish: 'I go to school.' },
  { id: 'plc_byouin', japanese: 'びょういん', romaji: 'byouin', english: 'hospital', category: 'PLACES', emoji: '🏥', exampleJapanese: 'びょういん に いきます。', exampleRomaji: 'Byouin ni ikimasu.', exampleEnglish: 'I go to the hospital.' },
  { id: 'plc_mise', japanese: 'みせ', romaji: 'mise', english: 'shop / store', category: 'PLACES', emoji: '🏪', exampleJapanese: 'この みせ は やすい です。', exampleRomaji: 'Kono mise wa yasui desu.', exampleEnglish: 'This shop is cheap.' },
  { id: 'plc_kafe', japanese: 'カフェ', romaji: 'kafe', english: 'café', category: 'PLACES', emoji: '☕', exampleJapanese: 'カフェ で コーヒー を のみます。', exampleRomaji: 'Kafe de koohii o nomimasu.', exampleEnglish: 'I drink coffee at the café.' },
  { id: 'plc_hoteru', japanese: 'ホテル', romaji: 'hoteru', english: 'hotel', category: 'PLACES', emoji: '🏨', exampleJapanese: 'ホテル は えき の まえ です。', exampleRomaji: 'Hoteru wa eki no mae desu.', exampleEnglish: 'The hotel is in front of the station.' },

  // People
  { id: 'ppl_tomodachi', japanese: 'ともだち', romaji: 'tomodachi', english: 'friend', category: 'PEOPLE', emoji: '🤝', exampleJapanese: 'ともだち と はなします。', exampleRomaji: 'Tomodachi to hanashimasu.', exampleEnglish: 'I talk with a friend.' },
  { id: 'ppl_sensei', japanese: 'せんせい', romaji: 'sensei', english: 'teacher / doctor', category: 'PEOPLE', emoji: '👩‍🏫', exampleJapanese: 'せんせい に ききます。', exampleRomaji: 'Sensei ni kikimasu.', exampleEnglish: 'I ask the teacher.' },
  { id: 'ppl_kazoku', japanese: 'かぞく', romaji: 'kazoku', english: 'family', category: 'PEOPLE', emoji: '👨‍👩‍👧‍👦', exampleJapanese: 'かぞく と たべます。', exampleRomaji: 'Kazoku to tabemasu.', exampleEnglish: 'I eat with my family.' },
  { id: 'ppl_kodomo', japanese: 'こども', romaji: 'kodomo', english: 'child', category: 'PEOPLE', emoji: '🧒', exampleJapanese: 'こども が こうえん で あそびます。', exampleRomaji: 'Kodomo ga kouen de asobimasu.', exampleEnglish: 'Children play in the park.' },
  { id: 'ppl_haha', japanese: 'はは', romaji: 'haha', english: 'my mother', category: 'PEOPLE', emoji: '👩', exampleJapanese: 'はは は コーヒー が すき です。', exampleRomaji: 'Haha wa koohii ga suki desu.', exampleEnglish: 'My mother likes coffee.' },
  { id: 'ppl_chichi', japanese: 'ちち', romaji: 'chichi', english: 'my father', category: 'PEOPLE', emoji: '👨', exampleJapanese: 'ちち は くるま で いきます。', exampleRomaji: 'Chichi wa kuruma de ikimasu.', exampleEnglish: 'My father goes by car.' },
  { id: 'ppl_hito', japanese: 'ひと', romaji: 'hito', english: 'person', category: 'PEOPLE', emoji: '🧑', exampleJapanese: 'あの ひと は だれ です か？', exampleRomaji: 'Ano hito wa dare desu ka?', exampleEnglish: 'Who is that person?' },
  { id: 'ppl_tenin', japanese: 'てんいん', romaji: 'ten\'in', english: 'shop staff', category: 'PEOPLE', emoji: '🧑‍💼', exampleJapanese: 'てんいん に ききます。', exampleRomaji: 'Ten\'in ni kikimasu.', exampleEnglish: 'I ask the shop staff.' }
];

export const VOCAB_BOX_CHALLENGES: VocabBoxChallenge[] = [
  {
    id: 'box_1', wordId: 'ani_neko', englishTask: 'I like cats.',
    targetJapanese: 'わたし は ねこ が すき です', targetRomaji: 'Watashi wa neko ga suki desu.',
    expectedBoxOrder: ['わたし', 'は', 'ねこ', 'が', 'すき', 'です'],
    hint: 'Topic (わたし は) + what you like (ねこ が) + すき です.'
  },
  {
    id: 'box_2', wordId: 'trn_densha', englishTask: 'I go to the station by train.',
    targetJapanese: 'でんしゃ で えき へ いきます', targetRomaji: 'Densha de eki e ikimasu.',
    expectedBoxOrder: ['でんしゃ', 'で', 'えき', 'へ', 'いきます'],
    hint: 'Means of transport uses で, destination uses へ.'
  },
  {
    id: 'box_3', wordId: 'obj_hon', englishTask: 'I read a book at home.',
    targetJapanese: 'いえ で ほん を よみます', targetRomaji: 'Ie de hon o yomimasu.',
    expectedBoxOrder: ['いえ', 'で', 'ほん', 'を', 'よみます'],
    hint: 'Action place (いえ で) + direct object (ほん を) + verb.'
  },
  {
    id: 'box_4', wordId: 'ani_inu', englishTask: 'There is a dog in the park.',
    targetJapanese: 'こうえん に いぬ が います', targetRomaji: 'Kouen ni inu ga imasu.',
    expectedBoxOrder: ['こうえん', 'に', 'いぬ', 'が', 'います'],
    hint: 'Location of existence uses に, living thing uses が います.'
  },
  {
    id: 'box_5', wordId: 'food_mizu', englishTask: 'Water, please.',
    targetJapanese: 'みず を ください', targetRomaji: 'Mizu o kudasai.',
    expectedBoxOrder: ['みず', 'を', 'ください'],
    hint: '[Item] を ください = "Please give me [item]."'
  }
];
