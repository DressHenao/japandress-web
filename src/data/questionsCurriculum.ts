/**
 * Dedicated "Asking Questions (しつもん)" curriculum bridging the 3 English question mechanisms
 * (Do/Does/Did, Modals, WH-questions including WHY & WHEN) to Japanese's unified rule (+ か).
 */

export interface YesNoFlipExample {
  id: string;
  englishStatement: string;
  statementJp: string;
  statementRomaji: string;
  questionJp: string;
  questionRomaji: string;
  englishQuestion: string;
  pastQuestionJp: string;
  pastQuestionRomaji: string;
  englishPastQuestion: string;
}

export interface ModalQuestionPattern {
  id: string;
  englishModal: string;
  japaneseEnding: string;
  romajiEnding: string;
  formula: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleEn: string;
  tip: string;
}

export interface WhReferenceItem {
  english: string;
  japanese: string;
  romaji: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleEn: string;
  tip: string;
}

export interface WhSlotSentence {
  id: string;
  baseEnglish: string;
  chunks: Array<{
    text: string;
    romaji: string;
    role: string;
    whReplacement?: {
      whJp: string;
      whRomaji: string;
      englishQuestion: string;
      resultJp: string;
      resultRomaji: string;
      note: string;
    };
  }>;
}

export interface QuestionMinigameItem {
  id: string;
  category: 'Yes/No (Do/Did)' | 'Modal' | 'WH-Question';
  englishPrompt: string;
  correctJp: string;
  correctRomaji: string;
  options: string[];
  tip: string;
}

export const WH_WORD_REFERENCE: WhReferenceItem[] = [
  {
    english: 'What', japanese: 'なに / なん', romaji: 'nani / nan',
    exampleJp: 'これ は なん です か？', exampleRomaji: 'Kore wa nan desu ka?', exampleEn: 'What is this?',
    tip: 'Use なん before です and counters; なに before particles like を/が.'
  },
  {
    english: 'Where', japanese: 'どこ', romaji: 'doko',
    exampleJp: 'えき は どこ です か？', exampleRomaji: 'Eki wa doko desu ka?', exampleEn: 'Where is the station?',
    tip: 'Pair with に for existence (どこ に います か) or で for actions (どこ で たべます か).'
  },
  {
    english: 'When', japanese: 'いつ', romaji: 'itsu',
    exampleJp: 'いつ にほん へ いきます か？', exampleRomaji: 'Itsu Nihon e ikimasu ka?', exampleEn: 'When are you going to Japan?',
    tip: 'No particle に is needed right after いつ! Just place いつ directly in the sentence.'
  },
  {
    english: 'Why', japanese: 'なぜ / どうして', romaji: 'naze / doushite',
    exampleJp: 'どうして にほんご を べんきょうします か？', exampleRomaji: 'Doushite nihongo o benkyou shimasu ka?', exampleEn: 'Why do you study Japanese?',
    tip: 'どうして is warm/everyday; なぜ is slightly more formal. Answer with 〜から です ("because…").'
  },
  {
    english: 'Who', japanese: 'だれ', romaji: 'dare',
    exampleJp: 'だれ が きます か？', exampleRomaji: 'Dare ga kimasu ka?', exampleEn: 'Who is coming?',
    tip: 'Never use は right after だれ — always use だれ が!'
  },
  {
    english: 'How', japanese: 'どう / どうやって', romaji: 'dou / douyatte',
    exampleJp: 'どうやって えき へ いきます か？', exampleRomaji: 'Douyatte eki e ikimasu ka?', exampleEn: 'How do I get to the station?',
    tip: 'どう asks "How is it?"; どうやって asks "By what method / how do you do it?"'
  },
  {
    english: 'How much', japanese: 'いくら', romaji: 'ikura',
    exampleJp: 'これ は いくら です か？', exampleRomaji: 'Kore wa ikura desu ka?', exampleEn: 'How much is this?',
    tip: 'Essential for shopping and restaurants.'
  },
  {
    english: 'How many', japanese: 'いくつ / なん〜', romaji: 'ikutsu / nan-',
    exampleJp: 'りんご が いくつ あります か？', exampleRomaji: 'Ringo ga ikutsu arimasu ka?', exampleEn: 'How many apples are there?',
    tip: 'いくつ works for general objects; なんびき (animals), なんにん (people), なんじ (what time).'
  }
];

export const YES_NO_FLIP_EXAMPLES: YesNoFlipExample[] = [
  {
    id: 'yn_sushi',
    englishStatement: 'You eat sushi.',
    statementJp: 'すし を たべます。', statementRomaji: 'Sushi o tabemasu.',
    questionJp: 'すし を たべます か？', questionRomaji: 'Sushi o tabemasu ka?', englishQuestion: 'Do you eat sushi?',
    pastQuestionJp: 'すし を たべました か？', pastQuestionRomaji: 'Sushi o tabemashita ka?', englishPastQuestion: 'Did you eat sushi?'
  },
  {
    id: 'yn_coffee',
    englishStatement: 'You drink coffee.',
    statementJp: 'コーヒー を のみます。', statementRomaji: 'Koohii o nomimasu.',
    questionJp: 'コーヒー を のみます か？', questionRomaji: 'Koohii o nomimasu ka?', englishQuestion: 'Do you drink coffee?',
    pastQuestionJp: 'コーヒー を のみました か？', pastQuestionRomaji: 'Koohii o nomimashita ka?', englishPastQuestion: 'Did you drink coffee?'
  },
  {
    id: 'yn_japan',
    englishStatement: 'You go to Japan.',
    statementJp: 'にほん へ いきます。', statementRomaji: 'Nihon e ikimasu.',
    questionJp: 'にほん へ いきます か？', questionRomaji: 'Nihon e ikimasu ka?', englishQuestion: 'Do you go to Japan?',
    pastQuestionJp: 'にほん へ いきました か？', pastQuestionRomaji: 'Nihon e ikimashita ka?', englishPastQuestion: 'Did you go to Japan?'
  },
  {
    id: 'yn_student',
    englishStatement: 'You are a student.',
    statementJp: 'がくせい です。', statementRomaji: 'Gakusei desu.',
    questionJp: 'がくせい です か？', questionRomaji: 'Gakusei desu ka?', englishQuestion: 'Are you a student?',
    pastQuestionJp: 'がくせい でした か？', pastQuestionRomaji: 'Gakusei deshita ka?', englishPastQuestion: 'Were you a student?'
  }
];

export const MODAL_QUESTION_PATTERNS: ModalQuestionPattern[] = [
  {
    id: 'mod_can', englishModal: 'Can you…?', japaneseEnding: 'できます か？', romajiEnding: 'dekimasu ka?',
    formula: '[Skill / Verb こと] が できます か？',
    exampleJp: 'にほんご が できます か？', exampleRomaji: 'Nihongo ga dekimasu ka?', exampleEn: 'Can you speak Japanese?',
    tip: 'Always use が (not を) right before できます.'
  },
  {
    id: 'mod_may', englishModal: 'May I…?', japaneseEnding: '〜ても いい です か？', romajiEnding: '-te mo ii desu ka?',
    formula: '[Verb て-form] + も いい です か？',
    exampleJp: 'しゃしん を とっても いい です か？', exampleRomaji: 'Shashin o tottemo ii desu ka?', exampleEn: 'May I take a photo?',
    tip: 'Literally "Even if I do X, is it good?" — essential for polite permission in Japan!'
  },
  {
    id: 'mod_want', englishModal: 'Do you want to…?', japaneseEnding: '〜たい です か？', romajiEnding: '-tai desu ka?',
    formula: '[Verb ます-stem] + たい です か？',
    exampleJp: 'なに を たべたい です か？', exampleRomaji: 'Nani o tabetai desu ka?', exampleEn: 'What do you want to eat?',
    tip: 'Drop ます and add たい です か (たべます → たべたい です か).'
  },
  {
    id: 'mod_shall', englishModal: 'Shall we / Would you like to…?', japaneseEnding: '〜ましょう か？ / 〜ません か？', romajiEnding: '-mashou ka? / -masen ka?',
    formula: '[Verb ます-stem] + ましょう か？',
    exampleJp: 'いっしょ に いきましょう か？', exampleRomaji: 'Issho ni ikimashou ka?', exampleEn: 'Shall we go together?',
    tip: 'Use 〜ましょう か for "Shall we?" and 〜ません か for polite invitations.'
  },
  {
    id: 'mod_must', englishModal: 'Must I / Do I have to…?', japaneseEnding: '〜なければ なりません か？', romajiEnding: '-nakereba narimasen ka?',
    formula: '[Verb ない-stem] + なければ なりません か？',
    exampleJp: 'いま いかなければ なりません か？', exampleRomaji: 'Ima ikanakereba narimasen ka?', exampleEn: 'Must I go now?',
    tip: 'Standard polite obligation.'
  },
  {
    id: 'mod_should', englishModal: 'Should I…?', japaneseEnding: '〜た ほう が いい です か？', romajiEnding: '-ta hou ga ii desu ka?',
    formula: '[Verb past た-form] + ほう が いい です か？',
    exampleJp: 'くすり を のんだ ほう が いい です か？', exampleRomaji: 'Kusuri o nonda hou ga ii desu ka?', exampleEn: 'Should I take medicine?',
    tip: 'Natural way to ask for advice.'
  }
];

export const WH_SLOT_SENTENCES: WhSlotSentence[] = [
  {
    id: 'wh_study_why_when',
    baseEnglish: 'Because it is fun, I study Japanese every day.',
    chunks: [
      {
        text: 'たのしい から、',
        romaji: 'tanoshii kara,',
        role: 'Why (Reason)',
        whReplacement: {
          whJp: 'どうして',
          whRomaji: 'doushite',
          englishQuestion: 'Why do you study Japanese every day?',
          resultJp: 'どうして まいにち にほんご を べんきょうします か？',
          resultRomaji: 'Doushite mainichi nihongo o benkyou shimasu ka?',
          note: 'Replace the reason (〜から) with どうして or なぜ + add か at the end!'
        }
      },
      {
        text: 'まいにち',
        romaji: 'mainichi',
        role: 'When (Time)',
        whReplacement: {
          whJp: 'いつ',
          whRomaji: 'itsu',
          englishQuestion: 'When do you study Japanese?',
          resultJp: 'いつ にほんご を べんきょうします か？',
          resultRomaji: 'Itsu nihongo o benkyou shimasu ka?',
          note: 'Replace the time with いつ (when) — no に particle needed after いつ!'
        }
      },
      {
        text: 'にほんご を',
        romaji: 'nihongo o',
        role: 'What',
        whReplacement: {
          whJp: 'なに を',
          whRomaji: 'nani o',
          englishQuestion: 'What do you study every day?',
          resultJp: 'まいにち なに を べんきょうします か？',
          resultRomaji: 'Mainichi nani o benkyou shimasu ka?',
          note: 'Keep を and swap にほんご → なに!'
        }
      },
      { text: 'べんきょうします。', romaji: 'benkyou shimasu.', role: 'Verb' }
    ]
  },
  {
    id: 'wh_cafe',
    baseEnglish: 'I drink coffee at the café with my friend.',
    chunks: [
      {
        text: 'ともだち と', romaji: 'tomodachi to', role: 'Who with',
        whReplacement: {
          whJp: 'だれ と', whRomaji: 'dare to',
          englishQuestion: 'Who do you drink coffee with at the café?',
          resultJp: 'だれ と カフェ で コーヒー を のみます か？',
          resultRomaji: 'Dare to kafe de koohii o nomimasu ka?',
          note: 'Replace ともだち with だれ right in place + add か!'
        }
      },
      {
        text: 'カフェ で', romaji: 'kafe de', role: 'Where',
        whReplacement: {
          whJp: 'どこ で', whRomaji: 'doko de',
          englishQuestion: 'Where do you drink coffee with your friend?',
          resultJp: 'ともだち と どこ で コーヒー を のみます か？',
          resultRomaji: 'Tomodachi to doko de koohii o nomimasu ka?',
          note: 'Keep で (action place) and swap カフェ → どこ!'
        }
      },
      {
        text: 'コーヒー を', romaji: 'koohii o', role: 'What',
        whReplacement: {
          whJp: 'なに を', whRomaji: 'nani o',
          englishQuestion: 'What do you drink at the café with your friend?',
          resultJp: 'ともだち と カフェ で なに を のみます か？',
          resultRomaji: 'Tomodachi to kafe de nani o nomimasu ka?',
          note: 'Keep を and swap コーヒー → なに!'
        }
      },
      { text: 'のみます。', romaji: 'nomimasu.', role: 'Verb' }
    ]
  },
  {
    id: 'wh_train',
    baseEnglish: 'Tomorrow I go to the station by train.',
    chunks: [
      {
        text: 'あした', romaji: 'ashita', role: 'When',
        whReplacement: {
          whJp: 'いつ', whRomaji: 'itsu',
          englishQuestion: 'When do you go to the station by train?',
          resultJp: 'いつ でんしゃ で えき へ いきます か？',
          resultRomaji: 'Itsu densha de eki e ikimasu ka?',
          note: 'Swap あした → いつ (when) — no particle needed!'
        }
      },
      {
        text: 'でんしゃ で', romaji: 'densha de', role: 'How',
        whReplacement: {
          whJp: 'どうやって', whRomaji: 'douyatte',
          englishQuestion: 'How do you go to the station tomorrow?',
          resultJp: 'あした どうやって えき へ いきます か？',
          resultRomaji: 'Ashita douyatte eki e ikimasu ka?',
          note: 'どうやって asks "by what method / how?"'
        }
      },
      {
        text: 'えき へ', romaji: 'eki e', role: 'Where to',
        whReplacement: {
          whJp: 'どこ へ', whRomaji: 'doko e',
          englishQuestion: 'Where are you going by train tomorrow?',
          resultJp: 'あした でんしゃ で どこ へ いきます か？',
          resultRomaji: 'Ashita densha de doko e ikimasu ka?',
          note: 'Keep へ (direction) and swap えき → どこ!'
        }
      },
      { text: 'いきます。', romaji: 'ikimasu.', role: 'Verb' }
    ]
  }
];

export const QUESTION_MINIGAME_ROUNDS: QuestionMinigameItem[] = [
  {
    id: 'qm_1', category: 'WH-Question',
    englishPrompt: 'Why do you study Japanese?',
    correctJp: 'どうして にほんご を べんきょうします か？',
    correctRomaji: 'Doushite nihongo o benkyou shimasu ka?',
    options: [
      'どうして にほんご を べんきょうします か？',
      'いつ にほんご を べんきょうします か？',
      'どこ で にほんご を べんきょうします か？',
      'だれ が にほんご を べんきょうします か？'
    ],
    tip: 'どうして / なぜ = Why!'
  },
  {
    id: 'qm_2', category: 'WH-Question',
    englishPrompt: 'When are you going to Japan?',
    correctJp: 'いつ にほん へ いきます か？',
    correctRomaji: 'Itsu Nihon e ikimasu ka?',
    options: [
      'どこ へ にほん を いきます か？',
      'いつ にほん へ いきます か？',
      'なぜ にほん へ いきます か？',
      'いくら にほん へ いきます か？'
    ],
    tip: 'いつ = When (no に needed right after いつ)!'
  },
  {
    id: 'qm_3', category: 'Modal',
    englishPrompt: 'May I take a photo?',
    correctJp: 'しゃしん を とっても いい です か？',
    correctRomaji: 'Shashin o tottemo ii desu ka?',
    options: [
      'しゃしん を とっても いい です か？',
      'しゃしん を とりたい です か？',
      'しゃしん を とりましょう か？',
      'しゃしん を とりました か？'
    ],
    tip: '〜ても いい です か = "May I…?"'
  },
  {
    id: 'qm_4', category: 'Yes/No (Do/Did)',
    englishPrompt: 'Did you eat sushi?',
    correctJp: 'すし を たべました か？',
    correctRomaji: 'Sushi o tabemashita ka?',
    options: [
      'すし を たべます か？',
      'すし を たべました か？',
      'すし を たべたい です か？',
      'すし を たべましょう か？'
    ],
    tip: 'Past polite 〜ました + か = "Did you…?"'
  },
  {
    id: 'qm_5', category: 'Modal',
    englishPrompt: 'Can you speak Japanese?',
    correctJp: 'にほんご が できます か？',
    correctRomaji: 'Nihongo ga dekimasu ka?',
    options: [
      'にほんご を できます か？',
      'にほんご が できます か？',
      'にほんご は いつ です か？',
      'にほんご を たべます か？'
    ],
    tip: 'Always use が (not を) right before できます か!'
  },
  {
    id: 'qm_6', category: 'Modal',
    englishPrompt: 'Should I take medicine?',
    correctJp: 'くすり を のんだ ほう が いい です か？',
    correctRomaji: 'Kusuri o nonda hou ga ii desu ka?',
    options: [
      'くすり を のんだ ほう が いい です か？',
      'くすり を のみます か？',
      'くすり は どこ です か？',
      'くすり を のみました か？'
    ],
    tip: '〜た ほう が いい です か = "Should I…?"'
  }
];
