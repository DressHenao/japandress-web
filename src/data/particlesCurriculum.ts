import { GrammarParticleItem, SentenceBuilderPuzzle } from '../types/japanese';

export const PARTICLES: GrammarParticleItem[] = [
  {
    id: 'p_wa', japanese: 'は', romaji: 'wa', englishGloss: 'Topic marker (as for...)',
    category: 'PARTICLE', pattern: '[Topic] は + [Comment]',
    explanation: 'Written with hiragana は (ha) but pronounced "wa" as a particle. Sets what the sentence is about.',
    contrastTip: 'は introduces a broad topic; が spotlights a specific subject or new information.',
    exampleHiragana: 'わたし は がくせい です。', exampleRomaji: 'Watashi wa gakusei desu.', exampleEnglish: 'I am a student.'
  },
  {
    id: 'p_ga', japanese: 'が', romaji: 'ga', englishGloss: 'Subject / identifier marker',
    category: 'PARTICLE', pattern: '[Subject] が + あります / います / すき / できます',
    explanation: 'Marks the grammatical subject, especially with existence (あります/います), likes (すき), abilities (できます), and WH-question subjects (だれが).',
    contrastTip: 'Never use は right after a WH-word like だれ or なに — always use が!',
    exampleHiragana: 'いす の した に ねこ が います。', exampleRomaji: 'Isu no shita ni neko ga imasu.', exampleEnglish: 'There is a cat under the chair.'
  },
  {
    id: 'p_wo', japanese: 'を', romaji: 'o (wo)', englishGloss: 'Direct object marker',
    category: 'PARTICLE', pattern: '[Object] を + [Action Verb]',
    explanation: 'Marks the direct object receiving an action (what you eat, drink, buy, read, or watch).',
    contrastTip: 'Pronounced "o" in modern Japanese; typed "wo" on Japanese keyboards.',
    exampleHiragana: 'まいあさ コーヒー を のみます。', exampleRomaji: 'Maiasa koohii o nomimasu.', exampleEnglish: 'I drink coffee every morning.'
  },
  {
    id: 'p_ni', japanese: 'に', romaji: 'ni', englishGloss: 'at / in / to (existence, time, target)',
    category: 'PARTICLE', pattern: '[Place/Time/Person] に + います / いきます / のります',
    explanation: 'Marks static location of existence, specific clock time (7:00), destination, boarding a vehicle, or recipient.',
    contrastTip: 'に = where something sits/exists; で = where an action happens.',
    exampleHiragana: 'しちじ に えき に いきます。', exampleRomaji: 'Shichiji ni eki ni ikimasu.', exampleEnglish: 'I go to the station at 7 o’clock.'
  },
  {
    id: 'p_de', japanese: 'で', romaji: 'de', englishGloss: 'at (action place) · by / with (tool)',
    category: 'PARTICLE', pattern: '[Place] で + [Action] · [Transport/Tool] で',
    explanation: 'Marks the location where an active verb happens (eat at a café) or the means/tool used (by train, with chopsticks).',
    contrastTip: 'Ask: "Is an action happening there?" → で. "Does it just exist there?" → に.',
    exampleHiragana: 'でんしゃ で とうきょう へ いきます。', exampleRomaji: 'Densha de Toukyou e ikimasu.', exampleEnglish: 'I go to Tokyo by train.'
  },
  {
    id: 'p_e', japanese: 'へ', romaji: 'e', englishGloss: 'toward / to (direction)',
    category: 'PARTICLE', pattern: '[Place] へ + いきます / きます / かえります',
    explanation: 'Written へ (he) but pronounced "e". Emphasizes direction of movement toward a place.',
    contrastTip: 'へ focuses on direction; に focuses on the arrival point.',
    exampleHiragana: 'にほん へ いきたい です。', exampleRomaji: 'Nihon e ikitai desu.', exampleEnglish: 'I want to go to Japan.'
  },
  {
    id: 'p_no', japanese: 'の', romaji: 'no', englishGloss: "of / 's (links two nouns)",
    category: 'PARTICLE', pattern: '[Noun A] の [Noun B]',
    explanation: 'Connects two nouns to show possession, category, or position (essential before うえ, した, なか!).',
    contrastTip: 'Always put の before a position word: テーブル の うえ (on the table).',
    exampleHiragana: 'わたし の かばん の なか に あります。', exampleRomaji: 'Watashi no kaban no naka ni arimasu.', exampleEnglish: 'It is inside my bag.'
  },
  {
    id: 'p_to', japanese: 'と', romaji: 'to', englishGloss: 'and (complete list) · with (person)',
    category: 'PARTICLE', pattern: '[A] と [B] · [Person] と + [Verb]',
    explanation: 'Connects nouns in a complete list (coffee and cake), or means "together with" a person.',
    contrastTip: 'Use と for a complete list; use や for partial examples ("coffee, cake, etc.").',
    exampleHiragana: 'ともだち と カフェ で はなします。', exampleRomaji: 'Tomodachi to kafe de hanashimasu.', exampleEnglish: 'I talk with my friend at the café.'
  },
  {
    id: 'p_mo', japanese: 'も', romaji: 'mo', englishGloss: 'also / too',
    category: 'PARTICLE', pattern: '[Noun] も + [Statement]',
    explanation: 'Replaces は, が, or を to mean "also" or "too".',
    contrastTip: 'Never write はも or をも — も completely replaces them.',
    exampleHiragana: 'わたし も ラーメン が すき です。', exampleRomaji: 'Watashi mo raamen ga suki desu.', exampleEnglish: 'I also like ramen.'
  },
  {
    id: 'p_kara', japanese: 'から', romaji: 'kara', englishGloss: 'from · because',
    category: 'PARTICLE', pattern: '[Start] から · [Reason] から、[Result]',
    explanation: 'Marks a starting point in time/space ("from 9:00") or explains a reason ("because").',
    contrastTip: 'Often paired with まで: くじ から ごじ まで (from 9 to 5).',
    exampleHiragana: 'くじ から ごじ まで はたらきます。', exampleRomaji: 'Kuji kara goji made hatarakimasu.', exampleEnglish: 'I work from 9 until 5.'
  },
  {
    id: 'p_made', japanese: 'まで', romaji: 'made', englishGloss: 'until / up to / as far as',
    category: 'PARTICLE', pattern: '[End time / place] まで',
    explanation: 'Marks the ending point of time or distance ("until 5 o’clock", "as far as the station").',
    contrastTip: 'Pair with から for a full range.',
    exampleHiragana: 'えき まで あるきます。', exampleRomaji: 'Eki made arukimasu.', exampleEnglish: 'I walk as far as the station.'
  },
  {
    id: 'p_ka', japanese: 'か', romaji: 'ka', englishGloss: 'question marker (?) · or',
    category: 'PARTICLE', pattern: '[Polite statement] + か？',
    explanation: 'Turns any polite statement into a question without changing word order.',
    contrastTip: 'Also means "or" between two nouns: コーヒー か おちゃ (coffee or tea).',
    exampleHiragana: 'にほんご が わかります か？', exampleRomaji: 'Nihongo ga wakarimasu ka?', exampleEnglish: 'Do you understand Japanese?'
  }
];

export const PREPOSITIONS: GrammarParticleItem[] = [
  // Everyday English Prepositions in Japanese
  {
    id: 'prep_with_person', japanese: 'と (いっしょに)', romaji: 'to (issho ni)', englishGloss: 'with (a person)',
    category: 'PREPOSITION', pattern: '[Person] と + [Verb]',
    explanation: 'Use と right after a person to say "with [someone]". Adding いっしょに emphasizes "together with".',
    contrastTip: 'With a person → と (ともだち と). With a tool/instrument → で (ペン で)!',
    exampleHiragana: 'ともだち と えいが を みます。', exampleRomaji: 'Tomodachi to eiga o mimasu.', exampleEnglish: 'I watch a movie with my friend.'
  },
  {
    id: 'prep_with_tool', japanese: 'で', romaji: 'de', englishGloss: 'with / by (tool, language, transport)',
    category: 'PREPOSITION', pattern: '[Tool / Means] で + [Verb]',
    explanation: 'Use で for "with a pen", "with chopsticks", "by train", or "in Japanese".',
    contrastTip: 'Never use と for tools — "eat with chopsticks" is はし で たべます (not はし と)!',
    exampleHiragana: 'はし で ごはん を たべます。', exampleRomaji: 'Hashi de gohan o tabemasu.', exampleEnglish: 'I eat rice with chopsticks.'
  },
  {
    id: 'prep_without', japanese: 'なし で', romaji: 'nashi de', englishGloss: 'without',
    category: 'PREPOSITION', pattern: '[Noun] なし で',
    explanation: 'Put なし で after a noun to mean "without [something]" — super useful when ordering food!',
    contrastTip: 'For "without doing [verb]", use [Verb ない-form] + で (たべないで).',
    exampleHiragana: 'さとう なし で おねがいします。', exampleRomaji: 'Satou nashi de onegaishimasu.', exampleEnglish: 'Without sugar, please.'
  },
  {
    id: 'prep_for', japanese: 'の ため に', romaji: 'no tame ni', englishGloss: 'for (someone / purpose)',
    category: 'PREPOSITION', pattern: '[Person / Goal] の ため に',
    explanation: 'Means "for the sake of [person]" or "in order to / for [goal]".',
    contrastTip: 'Always connect nouns with の before ため に.',
    exampleHiragana: 'かぞく の ため に りょうり を つくります。', exampleRomaji: 'Kazoku no tame ni ryouri o tsukurimasu.', exampleEnglish: 'I cook for my family.'
  },
  {
    id: 'prep_about', japanese: 'に ついて', romaji: 'ni tsuite', englishGloss: 'about / regarding',
    category: 'PREPOSITION', pattern: '[Topic] に ついて + はなします / しらべます',
    explanation: 'Means "about [a topic]" when talking, reading, writing, or asking.',
    contrastTip: 'Attach に ついて directly to a noun (にほん に ついて = about Japan).',
    exampleHiragana: 'にほん に ついて はなします。', exampleRomaji: 'Nihon ni tsuite hanashimasu.', exampleEnglish: 'I talk about Japan.'
  },
  {
    id: 'prep_from_until', japanese: 'から 〜 まで', romaji: 'kara … made', englishGloss: 'from … to / until …',
    category: 'PREPOSITION', pattern: '[Start] から [End] まで',
    explanation: 'Expresses a range of time ("from 9 to 5") or distance ("from home to the station").',
    contrastTip: 'から = starting point; まで = ending point.',
    exampleHiragana: 'いえ から えき まで あるきます。', exampleRomaji: 'Ie kara eki made arukimasu.', exampleEnglish: 'I walk from home to the station.'
  },
  {
    id: 'prep_before_time', japanese: 'の まえ に', romaji: 'no mae ni', englishGloss: 'before (time / event)',
    category: 'PREPOSITION', pattern: '[Noun] の まえ に / [Verb dict] まえ に',
    explanation: 'Means "before [an event/action]". Notice まえ works for both space ("in front of") and time ("before")!',
    contrastTip: 'With a verb, use dictionary form + まえ に: ねる まえ に (before sleeping).',
    exampleHiragana: 'ねる まえ に ほん を よみます。', exampleRomaji: 'Neru mae ni hon o yomimasu.', exampleEnglish: 'I read a book before sleeping.'
  },
  {
    id: 'prep_after_time', japanese: 'の あと で', romaji: 'no ato de', englishGloss: 'after (time / event)',
    category: 'PREPOSITION', pattern: '[Noun] の あと で / [Verb past た] あと で',
    explanation: 'Means "after [an event/action]".',
    contrastTip: 'With a verb, use past た-form + あと で: たべた あと で (after eating).',
    exampleHiragana: 'しごと の あと で カフェ へ いきます。', exampleRomaji: 'Shigoto no ato de kafe e ikimasu.', exampleEnglish: 'I go to the café after work.'
  },

  // Spatial Positions (Where things are)
  {
    id: 'prep_ue', japanese: 'うえ', romaji: 'ue', englishGloss: 'on / above / top',
    category: 'PREPOSITION', pattern: '[Thing] の うえ に',
    explanation: 'Position noun meaning top/above. Always link with の.',
    contrastTip: 'Use に for static location (つくえ の うえ に あります).',
    exampleHiragana: 'つくえ の うえ に ほん が あります。', exampleRomaji: 'Tsukue no ue ni hon ga arimasu.', exampleEnglish: 'There is a book on the desk.'
  },
  {
    id: 'prep_shita', japanese: 'した', romaji: 'shita', englishGloss: 'under / below',
    category: 'PREPOSITION', pattern: '[Thing] の した に',
    explanation: 'Position noun meaning under/underneath.',
    contrastTip: 'Opposite of うえ.',
    exampleHiragana: 'いす の した に ねこ が います。', exampleRomaji: 'Isu no shita ni neko ga imasu.', exampleEnglish: 'There is a cat under the chair.'
  },
  {
    id: 'prep_naka', japanese: 'なか', romaji: 'naka', englishGloss: 'inside / in',
    category: 'PREPOSITION', pattern: '[Container] の なか に',
    explanation: 'Inside a bag, room, box, or building.',
    contrastTip: 'Opposite of そと (outside).',
    exampleHiragana: 'かばん の なか に さいふ が あります。', exampleRomaji: 'Kaban no naka ni saifu ga arimasu.', exampleEnglish: 'There is a wallet inside the bag.'
  },
  {
    id: 'prep_soto', japanese: 'そと', romaji: 'soto', englishGloss: 'outside',
    category: 'PREPOSITION', pattern: '[Place] の そと に / で',
    explanation: 'Outside a building, room, or house.',
    contrastTip: 'Opposite of なか (inside).',
    exampleHiragana: 'いえ の そと に いぬ が います。', exampleRomaji: 'Ie no soto ni inu ga imasu.', exampleEnglish: 'There is a dog outside the house.'
  },
  {
    id: 'prep_mae', japanese: 'まえ', romaji: 'mae', englishGloss: 'in front of',
    category: 'PREPOSITION', pattern: '[Place] の まえ に / で',
    explanation: 'Directly in front of a building or person.',
    contrastTip: 'Opposite of うしろ (behind).',
    exampleHiragana: 'ホテル は えき の まえ です。', exampleRomaji: 'Hoteru wa eki no mae desu.', exampleEnglish: 'The hotel is in front of the station.'
  },
  {
    id: 'prep_ushiro', japanese: 'うしろ', romaji: 'ushiro', englishGloss: 'behind / back',
    category: 'PREPOSITION', pattern: '[Thing] の うしろ に',
    explanation: 'Directly behind something.',
    contrastTip: 'Opposite of まえ.',
    exampleHiragana: 'くるま の うしろ に いぬ が います。', exampleRomaji: 'Kuruma no ushiro ni inu ga imasu.', exampleEnglish: 'There is a dog behind the car.'
  },
  {
    id: 'prep_tonari', japanese: 'となり', romaji: 'tonari', englishGloss: 'next to / beside',
    category: 'PREPOSITION', pattern: '[Thing] の となり に',
    explanation: 'Right next to something of a similar kind (buildings, people, seats).',
    contrastTip: 'For general "nearby", use ちかく (chikaku).',
    exampleHiragana: 'ぎんこう は えき の となり です。', exampleRomaji: 'Ginkou wa eki no tonari desu.', exampleEnglish: 'The bank is next to the station.'
  },
  {
    id: 'prep_chikaku', japanese: 'ちかく', romaji: 'chikaku', englishGloss: 'near / close to',
    category: 'PREPOSITION', pattern: '[Place] の ちかく に',
    explanation: 'In the general area near a place.',
    contrastTip: 'となり = immediately next door; ちかく = nearby.',
    exampleHiragana: 'えき の ちかく に カフェ が あります。', exampleRomaji: 'Eki no chikaku ni kafe ga arimasu.', exampleEnglish: 'There is a café near the station.'
  },
  {
    id: 'prep_migi', japanese: 'みぎ', romaji: 'migi', englishGloss: 'on the right (of)',
    category: 'PREPOSITION', pattern: '[Thing] の みぎ に',
    explanation: 'To the right side.',
    contrastTip: 'Opposite of ひだり (left).',
    exampleHiragana: 'ほん は ペン の みぎ に あります。', exampleRomaji: 'Hon wa pen no migi ni arimasu.', exampleEnglish: 'The book is to the right of the pen.'
  },
  {
    id: 'prep_hidari', japanese: 'ひだり', romaji: 'hidari', englishGloss: 'on the left (of)',
    category: 'PREPOSITION', pattern: '[Thing] の ひだり に',
    explanation: 'To the left side.',
    contrastTip: 'Opposite of みぎ (right).',
    exampleHiragana: 'トイレ は ひだり に あります。', exampleRomaji: 'Toire wa hidari ni arimasu.', exampleEnglish: 'The restroom is on the left.'
  },
  {
    id: 'prep_aida', japanese: 'あいだ', romaji: 'aida', englishGloss: 'between',
    category: 'PREPOSITION', pattern: '[A] と [B] の あいだ に',
    explanation: 'Between two things or places — link them with と and の あいだ!',
    contrastTip: 'Always use A と B の あいだ (between A and B).',
    exampleHiragana: 'カフェ は えき と ぎんこう の あいだ です。', exampleRomaji: 'Kafe wa eki to ginkou no aida desu.', exampleEnglish: 'The café is between the station and the bank.'
  }
];

export const PARTICLE_PUZZLES: SentenceBuilderPuzzle[] = [
  {
    id: 'pz_1', englishPrompt: 'I drink coffee at the café.',
    beforeBlank: 'カフェ', afterBlank: 'コーヒー を のみます。',
    correctParticle: 'で', options: ['に', 'で', 'を', 'は'],
    fullJapanese: 'カフェ で コーヒー を のみます。', fullRomaji: 'Kafe de koohii o nomimasu.',
    tip: 'Drinking is an action happening at a place → use で!'
  },
  {
    id: 'pz_2', englishPrompt: 'There is a cat under the chair.',
    beforeBlank: 'いす の した', afterBlank: 'ねこ が います。',
    correctParticle: 'に', options: ['で', 'に', 'へ', 'を'],
    fullJapanese: 'いす の した に ねこ が います。', fullRomaji: 'Isu no shita ni neko ga imasu.',
    tip: 'Static location of existence (います/あります) → use に!'
  },
  {
    id: 'pz_3', englishPrompt: 'I board the bus here.',
    beforeBlank: 'ここ で バス', afterBlank: 'のります。',
    correctParticle: 'に', options: ['を', 'に', 'で', 'は'],
    fullJapanese: 'ここ で バス に のります。', fullRomaji: 'Koko de basu ni norimasu.',
    tip: 'のります (to board a vehicle) always takes に, not を!'
  },
  {
    id: 'pz_4', englishPrompt: 'I go to Japan by airplane.',
    beforeBlank: 'ひこうき', afterBlank: 'にほん へ いきます。',
    correctParticle: 'で', options: ['に', 'で', 'と', 'を'],
    fullJapanese: 'ひこうき で にほん へ いきます。', fullRomaji: 'Hikouki de Nihon e ikimasu.',
    tip: 'Means of transportation ("by airplane") → use で!'
  },
  {
    id: 'pz_5', englishPrompt: 'I like cats.',
    beforeBlank: 'わたし は ねこ', afterBlank: 'すき です。',
    correctParticle: 'が', options: ['を', 'が', 'に', 'で'],
    fullJapanese: 'わたし は ねこ が すき です。', fullRomaji: 'Watashi wa neko ga suki desu.',
    tip: 'すき (like) and できます (can) always take が!'
  },
  {
    id: 'pz_6', englishPrompt: 'I talk with my friend.',
    beforeBlank: 'ともだち', afterBlank: 'はなします。',
    correctParticle: 'と', options: ['と', 'を', 'の', 'へ'],
    fullJapanese: 'ともだち と はなします。', fullRomaji: 'Tomodachi to hanashimasu.',
    tip: 'Doing something together WITH a person → use と!'
  },
  {
    id: 'pz_7', englishPrompt: 'I eat rice with chopsticks.',
    beforeBlank: 'はし', afterBlank: 'ごはん を たべます。',
    correctParticle: 'で', options: ['と', 'で', 'に', 'の'],
    fullJapanese: 'はし で ごはん を たべます。', fullRomaji: 'Hashi de gohan o tabemasu.',
    tip: 'WITH a tool/instrument (chopsticks, pen) → use で, not と!'
  },
  {
    id: 'pz_8', englishPrompt: 'I talk about Japan.',
    beforeBlank: 'にほん', afterBlank: 'はなします。',
    correctParticle: 'に ついて', options: ['に ついて', 'なし で', 'の うえ', 'から'],
    fullJapanese: 'にほん に ついて はなします。', fullRomaji: 'Nihon ni tsuite hanashimasu.',
    tip: 'に ついて = "about / regarding"!'
  }
];
