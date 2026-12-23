export type ReadingMode = 'beginner' | 'kana_only';

export type MainTab = 'learn' | 'review' | 'toolkit';

export type ModuleId =
  | 'home'
  | 'kana'
  | 'scratch'
  | 'questions'
  | 'verbs'
  | 'particles'
  | 'vocabulary'
  | 'numbers'
  | 'checker'
  | 'dialogue'
  | 'dictionary';

export type KanaScript = 'hiragana' | 'katakana' | 'modified';

export interface KanaChar {
  symbol: string;
  romaji: string;
  row: string;
  script: KanaScript;
  pronunciationTip: string;
  mnemonic: string;
  exampleWord: string;
  exampleRomaji: string;
  exampleMeaning: string;
}

export interface ScratchBreakdownPiece {
  japanese: string;
  romaji: string;
  meaning: string;
}

export interface ScratchLessonStep {
  id: string;
  stepTag: string;
  japanese: string;
  romaji: string;
  english: string;
  shortNote: string;
  breakdown?: ScratchBreakdownPiece[];
  isPracticeStep?: boolean;
  practiceBoxOrder?: string[];
}

export interface ScratchLesson {
  id: string;
  orderNumber: number;
  title: string;
  focusVerbJapanese: string;
  focusVerbRomaji: string;
  focusVerbEnglish: string;
  emoji: string;
  summary: string;
  steps: ScratchLessonStep[];
}

export interface ParticleNote {
  particle: string;
  romaji: string;
  role: string;
}

export interface VerbConjugation {
  dictionaryHiragana: string;
  dictionaryRomaji: string;
  politePresentHiragana: string;
  politePresentRomaji: string;
  politeNegativeHiragana: string;
  politeNegativeRomaji: string;
  politePastHiragana: string;
  politePastRomaji: string;
  teFormHiragana: string;
  teFormRomaji: string;
  wantToHiragana: string;
  wantToRomaji: string;
}

export interface GrammarFormula {
  formula: string;
  explanation: string;
  particles: ParticleNote[];
  exampleHiragana: string;
  exampleRomaji: string;
  exampleEnglish: string;
}

export interface WhQuestionItem {
  englishWh: string;
  japaneseWh: string;
  romajiWh: string;
  pattern: string;
  sampleHiragana: string;
  sampleRomaji: string;
  sampleEnglish: string;
}

export type VerbSpace =
  | 'ESSENTIALS'
  | 'HOME'
  | 'RESTAURANT'
  | 'STATION'
  | 'HOSPITAL'
  | 'SHOPPING'
  | 'WORKPLACE';

export interface DailyVerb {
  id: string;
  hiragana: string;
  romaji: string;
  meaning: string;
  groupLabel: string;
  spaceTag: string;
  space: VerbSpace;
  conjugation: VerbConjugation;
  grammarFormula: GrammarFormula;
  whQuestions: WhQuestionItem[];
  dialogueScenarioId?: string;
}

export type ParticleCategory = 'PARTICLE' | 'PREPOSITION';

export interface GrammarParticleItem {
  id: string;
  japanese: string;
  romaji: string;
  englishGloss: string;
  category: ParticleCategory;
  pattern: string;
  explanation: string;
  contrastTip: string;
  exampleHiragana: string;
  exampleRomaji: string;
  exampleEnglish: string;
}

export interface SentenceBuilderPuzzle {
  id: string;
  englishPrompt: string;
  beforeBlank: string;
  afterBlank: string;
  correctParticle: string;
  options: string[];
  fullJapanese: string;
  fullRomaji: string;
  tip: string;
}

export type VocabCategory =
  | 'ANIMALS'
  | 'OBJECTS'
  | 'TRANSPORTATION'
  | 'FOOD_DRINK'
  | 'PLACES'
  | 'PEOPLE'
  | 'CUSTOM';

export interface VocabWord {
  id: string;
  japanese: string;
  romaji: string;
  english: string;
  category: VocabCategory;
  emoji: string;
  exampleJapanese: string;
  exampleRomaji: string;
  exampleEnglish: string;
}

export interface VocabBoxChallenge {
  id: string;
  wordId: string;
  englishTask: string;
  targetJapanese: string;
  targetRomaji: string;
  expectedBoxOrder: string[];
  hint: string;
}

export type DictionaryPartOfSpeech =
  | 'NOUN'
  | 'VERB'
  | 'ADJECTIVE'
  | 'PARTICLE'
  | 'EXPRESSION'
  | 'TIME_NUMBER';

export interface DictionaryEntry {
  id: string;
  japanese: string;
  kanji: string;
  romaji: string;
  english: string;
  partOfSpeech: DictionaryPartOfSpeech;
  exampleJapanese: string;
  exampleRomaji: string;
  exampleEnglish: string;
  isAiGenerated?: boolean;
}

export interface QuickReplyHint {
  hiragana: string;
  romaji: string;
  english: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  japaneseTitle: string;
  emoji: string;
  settingDescription: string;
  starterPromptHiragana: string;
  starterPromptRomaji: string;
  starterPromptEnglish: string;
  starterHints: QuickReplyHint[];
}

export interface DialogueMessage {
  id: string;
  isUser: boolean;
  japanese: string;
  romaji?: string;
  english?: string;
  tutorFeedback?: string;
  suggestedReplies?: QuickReplyHint[];
}

export interface DialogueAiTurn {
  replyJapanese: string;
  replyRomaji: string;
  replyEnglish: string;
  tutorFeedback: string;
  suggestedReplies: QuickReplyHint[];
}

export type SentenceCheckMode = 'CHECK_SENTENCE' | 'RECOMMEND_PARTICLE';

export interface ParticleRecommendation {
  particle: string;
  romaji: string;
  role: string;
}

export interface SentenceCheckResult {
  id: string;
  originalInput: string;
  isCorrect: boolean;
  correctedJapanese: string;
  correctedRomaji: string;
  englishMeaning: string;
  recommendedParticles: ParticleRecommendation[];
  shortWhy: string;
  source: 'offline' | 'webllm' | 'gemini';
}

export interface SrsCard {
  id: string;
  frontJapanese: string;
  frontRomaji: string;
  backEnglish: string;
  exampleJapanese?: string;
  exampleEnglish?: string;
  category: 'kana' | 'vocab' | 'particle' | 'verb' | 'dictionary';
  intervalDays: number;
  easeFactor: number;
  reps: number;
  nextReviewAt: number; // epoch ms
}

export type AiBackendMode = 'offline' | 'webllm' | 'gemini_byok';

export interface AiSettings {
  mode: AiBackendMode;
  webLlmModelId: string;
  geminiApiKey: string;
  geminiModel: string;
}
