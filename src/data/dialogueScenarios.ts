import { DialogueScenario } from '../types/japanese';

export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'free_tutor',
    title: 'Ask Anything',
    japaneseTitle: 'しつもん',
    emoji: '✨',
    settingDescription: 'Free Japanese Q&A and short conversation practice. Ask anything in English, romaji, or Japanese.',
    starterPromptHiragana: 'こんにちは！ にほんご で なに を れんしゅう したい です か？',
    starterPromptRomaji: 'Konnichiwa! Nihongo de nani o renshuu shitai desu ka?',
    starterPromptEnglish: 'Hello! Ask me anything about Japanese or start a short conversation.',
    starterHints: [
      { hiragana: "How do you say 'I have a cat'?", romaji: 'Ask a translation', english: 'Pet / living rule' },
      { hiragana: 'When do I use は vs が?', romaji: 'Ask grammar', english: 'Particles' },
      { hiragana: 'こんにちは、げんき です か？', romaji: 'Konnichiwa, genki desu ka?', english: 'Start Japanese chat' }
    ]
  },
  {
    id: 'cafe',
    title: 'Café & Ordering',
    japaneseTitle: 'カフェ',
    emoji: '☕',
    settingDescription: 'You are ordering a drink and a snack at a friendly neighborhood café in Tokyo.',
    starterPromptHiragana: 'いらっしゃいませ！ なに を のみます か？',
    starterPromptRomaji: 'Irasshaimase! Nani o nomimasu ka?',
    starterPromptEnglish: 'Welcome! What would you like to drink?',
    starterHints: [
      { hiragana: 'コーヒー を ください。', romaji: 'Koohii o kudasai.', english: 'Coffee, please.' },
      { hiragana: 'おちゃ を のみたい です。', romaji: 'Ocha o nomitai desu.', english: 'I want to drink tea.' }
    ]
  },
  {
    id: 'station',
    title: 'Train Station',
    japaneseTitle: 'えき',
    emoji: '🚆',
    settingDescription: 'Asking station staff for help buying a ticket and finding the right train.',
    starterPromptHiragana: 'こんにちは！ どこ へ いきます か？',
    starterPromptRomaji: 'Konnichiwa! Doko e ikimasu ka?',
    starterPromptEnglish: 'Hello! Where are you heading?',
    starterHints: [
      { hiragana: 'しぶや へ いきます。', romaji: 'Shibuya e ikimasu.', english: 'I am going to Shibuya.' },
      { hiragana: 'どこ で きっぷ を かいます か？', romaji: 'Doko de kippu o kaimasu ka?', english: 'Where do I buy a ticket?' }
    ]
  },
  {
    id: 'hospital',
    title: 'Hospital Reception',
    japaneseTitle: 'びょういん',
    emoji: '🏥',
    settingDescription: 'Checking in at a clinic reception desk and explaining how you feel.',
    starterPromptHiragana: 'こんにちは。きょう は どう しました か？',
    starterPromptRomaji: 'Konnichiwa. Kyou wa dou shimashita ka?',
    starterPromptEnglish: 'Hello. What brings you in today?',
    starterHints: [
      { hiragana: 'ねつ が あります。', romaji: 'Netsu ga arimasu.', english: 'I have a fever.' },
      { hiragana: 'どこ で まちます か？', romaji: 'Doko de machimasu ka?', english: 'Where should I wait?' }
    ]
  },
  {
    id: 'home',
    title: 'At Home',
    japaneseTitle: 'いえ',
    emoji: '🏠',
    settingDescription: 'Chatting with a Japanese roommate about dinner and daily plans at home.',
    starterPromptHiragana: 'おかえりなさい！ ばんごはん は なに を たべます か？',
    starterPromptRomaji: 'Okaerinasai! Bangohan wa nani o tabemasu ka?',
    starterPromptEnglish: 'Welcome home! What shall we eat for dinner?',
    starterHints: [
      { hiragana: 'カレー を つくりたい です。', romaji: 'Karee o tsukuritai desu.', english: 'I want to make curry.' },
      { hiragana: 'すし を たべましょう。', romaji: 'Sushi o tabemashou.', english: "Let's eat sushi." }
    ]
  },
  {
    id: 'shopping',
    title: 'Clothing Shop',
    japaneseTitle: 'かいもの',
    emoji: '🛍️',
    settingDescription: 'Browsing a clothing shop and asking about sizes or prices.',
    starterPromptHiragana: 'いらっしゃいませ！ なに を さがしています か？',
    starterPromptRomaji: 'Irasshaimase! Nani o sagashite imasu ka?',
    starterPromptEnglish: 'Welcome! What are you looking for?',
    starterHints: [
      { hiragana: 'シャツ を さがしています。', romaji: 'Shatsu o sagashite imasu.', english: 'I am looking for a shirt.' },
      { hiragana: 'これ は いくら です か？', romaji: 'Kore wa ikura desu ka?', english: 'How much is this?' }
    ]
  }
];
