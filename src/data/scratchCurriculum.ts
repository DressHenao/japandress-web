import { ScratchBreakdownPiece, ScratchLesson, ScratchLessonStep } from '../types/japanese';
import { capitalize, toRomaji } from './romajiConverter';

const piece = (japanese: string, meaning: string): ScratchBreakdownPiece => ({
  japanese,
  romaji: toRomaji(japanese),
  meaning
});

const step = (
  id: string,
  stepTag: string,
  japanese: string,
  english: string,
  shortNote: string,
  breakdown: ScratchBreakdownPiece[] = [],
  isPracticeStep = false,
  practiceBoxOrder: string[] = []
): ScratchLessonStep => ({
  id,
  stepTag,
  japanese,
  romaji: capitalize(toRomaji(japanese)),
  english,
  shortNote,
  breakdown,
  isPracticeStep,
  practiceBoxOrder
});

/**
 * Reordered beginner curve:
 * 1. です (A は B です) — easiest foundational pattern first!
 * 2. あります (Objects & Things)
 * 3. います / かって います (Living things & Pets)
 * 4. いきます (Going to Places)
 * 5. たべます & のみます (Everyday Actions)
 * 6. できます (Can / Ability)
 * Each ladder now includes a Yes/No か question right before WH-questions!
 */
export const SCRATCH_LESSONS: ScratchLesson[] = [
  {
    id: 'scratch_to_be',
    orderNumber: 1,
    title: 'To Be (am / is / are)',
    focusVerbJapanese: 'です',
    focusVerbRomaji: 'desu',
    focusVerbEnglish: 'to be (polite)',
    emoji: '📖',
    summary: 'Start with the easiest Japanese pattern: これ (this) + ほん (book) + です → Yes/No question → What is this?',
    steps: [
      step('s1_1', 'Step 1 · Word', 'ほん', 'book', 'Start with one everyday noun. Tap Listen to hear it!'),
      step('s1_2', 'Step 2 · Pointer', 'これ', 'this', 'Points to something near you.'),
      step('s1_3', 'Step 3 · Polite Ending', 'です', 'am / is / are', 'です always sits at the very end of a polite sentence.'),
      step(
        's1_4', 'Step 4 · First Sentence',
        'これ は ほん です。',
        'This is a book.',
        'A は B です = A is B. Notice は is pronounced "wa" here!',
        [piece('これ', 'this'), piece('は', 'topic'), piece('ほん', 'book'), piece('です', 'is')]
      ),
      step(
        's1_5', 'Step 5 · Yes/No Question',
        'これ は ほん です か？',
        'Is this a book?',
        'Just add か at the end! No word order flip needed.',
        [piece('これ', 'this'), piece('は', 'topic'), piece('ほん', 'book'), piece('です か', 'is it?')]
      ),
      step(
        's1_6', 'Step 6 · Possession (My)',
        'これ は わたし の ほん です。',
        'This is my book.',
        'わたし の means "my". Put it right before the noun.',
        [piece('これ', 'this'), piece('は', 'topic'), piece('わたし の', 'my'), piece('ほん', 'book'), piece('です', 'is')]
      ),
      step(
        's1_7', 'Step 7 · Negative',
        'これ は わたし の ほん じゃありません。',
        'This is not my book.',
        'Swap です for じゃありません to say "is not".',
        [piece('これ', 'this'), piece('は', 'topic'), piece('わたし の', 'my'), piece('ほん', 'book'), piece('じゃありません', 'is not')]
      ),
      step(
        's1_8', 'Step 8 · Ask What & Where',
        'これ は なん です か？',
        'What is this?',
        'The #1 most useful beginner question in Japan!',
        [piece('これ', 'this'), piece('は', 'topic'), piece('なん', 'what'), piece('です か', 'is?')]
      ),
      step(
        's1_9', 'Step 9 · Your Turn!',
        'これ は わたし の ほん です',
        'This is my book.',
        'Build the sentence by tapping the tiles in order or typing Japanese / Romaji!',
        [],
        true,
        ['これ', 'は', 'わたし', 'の', 'ほん', 'です']
      )
    ]
  },
  {
    id: 'scratch_have_object',
    orderNumber: 2,
    title: 'To Have / Exist (Objects)',
    focusVerbJapanese: 'あります',
    focusVerbRomaji: 'arimasu',
    focusVerbEnglish: 'there is / have (non-living)',
    emoji: '🔑',
    summary: 'Build from かぎ (key) + あります → Do you have a key? → There are 2 keys → Where is my key?',
    steps: [
      step('s2_1', 'Step 1 · Word', 'かぎ', 'key', 'A non-living everyday object.'),
      step('s2_2', 'Step 2 · Existence Verb', 'あります', 'exists / have (things)', 'Use あります strictly for non-living things, places, and events.'),
      step(
        's2_3', 'Step 3 · First Sentence',
        'かぎ が あります。',
        'There is a key / I have a key.',
        'Use が right before あります!',
        [piece('かぎ', 'key'), piece('が', 'subject'), piece('あります', 'exists')]
      ),
      step(
        's2_4', 'Step 4 · Yes/No Question',
        'かぎ が あります か？',
        'Do you have a key?',
        'Add か at the end to ask "Do you have...?"',
        [piece('かぎ', 'key'), piece('が', 'subject'), piece('あります か', 'is there?')]
      ),
      step(
        's2_5', 'Step 5 · Add Location',
        'かばん の なか に かぎ が あります。',
        'There is a key inside the bag.',
        'Use に for the static location where an object sits.',
        [piece('かばん の なか', 'inside bag'), piece('に', 'in'), piece('かぎ', 'key'), piece('が', 'subject'), piece('あります', 'is')]
      ),
      step(
        's2_6', 'Step 6 · Ask Where?',
        'わたし の かぎ は どこ に あります か？',
        'Where is my key?',
        'どこ に あります か = Where is it located?',
        [piece('わたし の', 'my'), piece('かぎ', 'key'), piece('は', 'topic'), piece('どこ に', 'where'), piece('あります か', 'is?')]
      ),
      step(
        's2_7', 'Step 7 · Your Turn!',
        'かばん の なか に かぎ が あります',
        'There is a key inside the bag.',
        'Snap the pieces in order!',
        [],
        true,
        ['かばん', 'の', 'なか', 'に', 'かぎ', 'が', 'あります']
      )
    ]
  },
  {
    id: 'scratch_have_pet',
    orderNumber: 3,
    title: 'Living Things & Pets',
    focusVerbJapanese: 'います / かって います',
    focusVerbRomaji: 'imasu / katte imasu',
    focusVerbEnglish: 'to have / keep (living)',
    emoji: '🐱',
    summary: 'ねこ (cat) → There is a cat → I have 3 cats → Where is my cat?',
    steps: [
      step('s3_1', 'Step 1 · Word', 'ねこ', 'cat', 'A living animal.'),
      step('s3_2', 'Step 2 · Living Verb', 'います', 'exists (living)', 'For people & animals, always use います (never あります!).'),
      step(
        's3_3', 'Step 3 · Existence Sentence',
        'こうえん に ねこ が います。',
        'There is a cat in the park.',
        'Place + に + Living thing + が + います.',
        [piece('こうえん', 'park'), piece('に', 'in'), piece('ねこ', 'cat'), piece('が', 'subject'), piece('います', 'exists')]
      ),
      step(
        's3_4', 'Step 4 · Owning a Pet',
        'わたし は ねこ を かって います。',
        'I have (keep) a cat.',
        'For owning a pet, Japanese uses かって います ("keeping/raising").',
        [piece('わたし', 'I'), piece('は', 'topic'), piece('ねこ', 'cat'), piece('を', 'object'), piece('かって います', 'keep/have')]
      ),
      step(
        's3_5', 'Step 5 · Yes/No Question',
        'ねこ を かって います か？',
        'Do you have a cat?',
        'Drop わたし は when asking someone else and add か!',
        [piece('ねこ', 'cat'), piece('を', 'object'), piece('かって います か', 'do you have?')]
      ),
      step(
        's3_6', 'Step 6 · Add Numbers',
        'わたし は ねこ を さんびき かって います。',
        'I have 3 cats.',
        'Drop the animal counter さんびき (3 animals) right before the verb!',
        [piece('わたし', 'I'), piece('は', 'topic'), piece('ねこ', 'cat'), piece('を', 'object'), piece('さんびき', '3 animals'), piece('かって います', 'have')]
      ),
      step(
        's3_7', 'Step 7 · Ask Where?',
        'わたし の ねこ は どこ です か？',
        'Where is my cat?',
        'どこ = where, か = question mark.',
        [piece('わたし の', 'my'), piece('ねこ', 'cat'), piece('は', 'topic'), piece('どこ', 'where'), piece('です か', 'is?')]
      ),
      step(
        's3_8', 'Step 8 · Your Turn!',
        'わたし は ねこ を さんびき かって います',
        'I have 3 cats.',
        'Build the sentence by placing the boxes in order!',
        [],
        true,
        ['わたし', 'は', 'ねこ', 'を', 'さんびき', 'かって います']
      )
    ]
  },
  {
    id: 'scratch_go',
    orderNumber: 4,
    title: 'Going Places (いきます)',
    focusVerbJapanese: 'いきます',
    focusVerbRomaji: 'ikimasu',
    focusVerbEnglish: 'to go',
    emoji: '🚆',
    summary: 'えき (station) + でんしゃ (train) → I go to the station by train → Where are you going?',
    steps: [
      step('s4_1', 'Step 1 · Place', 'えき', 'station', 'A destination.'),
      step('s4_2', 'Step 2 · Action Verb', 'いきます', 'go (polite)', 'Verb always goes at the end.'),
      step(
        's4_3', 'Step 3 · Destination (へ / に)',
        'えき へ いきます。',
        'I go to the station.',
        'へ (pronounced "e") points toward a destination.',
        [piece('えき', 'station'), piece('へ', 'toward'), piece('いきます', 'go')]
      ),
      step(
        's4_4', 'Step 4 · Add Transport (で)',
        'でんしゃ で えき へ いきます。',
        'I go to the station by train.',
        'で marks the means of transport ("by train").',
        [piece('でんしゃ', 'train'), piece('で', 'by'), piece('えき', 'station'), piece('へ', 'to'), piece('いきます', 'go')]
      ),
      step(
        's4_5', 'Step 5 · Ask Where?',
        'どこ へ いきます か？',
        'Where are you going?',
        'Replace えき with どこ and add か!',
        [piece('どこ', 'where'), piece('へ', 'to'), piece('いきます か', 'do you go?')]
      ),
      step(
        's4_6', 'Step 6 · Your Turn!',
        'でんしゃ で えき へ いきます',
        'I go to the station by train.',
        'Build the sentence!',
        [],
        true,
        ['でんしゃ', 'で', 'えき', 'へ', 'いきます']
      )
    ]
  },
  {
    id: 'scratch_eat_drink',
    orderNumber: 5,
    title: 'Eating & Drinking (を・で)',
    focusVerbJapanese: 'のみます / たべます',
    focusVerbRomaji: 'nomimasu / tabemasu',
    focusVerbEnglish: 'to drink / to eat',
    emoji: '☕',
    summary: 'コーヒー (coffee) + カフェ (café) → I drink coffee at the café → What do you want to drink?',
    steps: [
      step('s5_1', 'Step 1 · Object', 'コーヒー', 'coffee', 'Katakana loanword — notice ー stretches the vowel.'),
      step(
        's5_2', 'Step 2 · Direct Object (を)',
        'コーヒー を のみます。',
        'I drink coffee.',
        'を (pronounced "o") marks what receives the action.',
        [piece('コーヒー', 'coffee'), piece('を', 'object'), piece('のみます', 'drink')]
      ),
      step(
        's5_3', 'Step 3 · Action Place (で)',
        'カフェ で コーヒー を のみます。',
        'I drink coffee at the café.',
        'Use で for the place where an action happens.',
        [piece('カフェ', 'café'), piece('で', 'at'), piece('コーヒー', 'coffee'), piece('を', 'object'), piece('のみます', 'drink')]
      ),
      step(
        's5_4', 'Step 4 · Want To (〜たい)',
        'コーヒー を のみたい です。',
        'I want to drink coffee.',
        'Swap ます for たい です to express "want to".',
        [piece('コーヒー', 'coffee'), piece('を', 'object'), piece('のみたい です', 'want to drink')]
      ),
      step(
        's5_5', 'Step 5 · Ask What?',
        'なに を のみたい です か？',
        'What do you want to drink?',
        'Replace コーヒー with なに and add か!',
        [piece('なに', 'what'), piece('を', 'object'), piece('のみたい です か', 'do you want to drink?')]
      ),
      step(
        's5_6', 'Step 6 · Your Turn!',
        'カフェ で コーヒー を のみます',
        'I drink coffee at the café.',
        'Build the sentence!',
        [],
        true,
        ['カフェ', 'で', 'コーヒー', 'を', 'のみます']
      )
    ]
  }
];
