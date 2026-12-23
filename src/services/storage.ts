import { AiSettings, ReadingMode, SrsCard } from '../types/japanese';

const KEYS = {
  READING_MODE: 'japandress_reading_mode',
  DARK_MODE: 'japandress_dark_mode',
  COMPLETED_STEPS: 'japandress_completed_steps',
  SRS_CARDS: 'japandress_srs_cards',
  STREAK: 'japandress_streak',
  AI_SETTINGS: 'japandress_ai_settings',
  CUSTOM_DICT: 'japandress_custom_dict'
};

export interface StreakData {
  count: number;
  lastStudyDate: string; // YYYY-MM-DD
}

export const DEFAULT_AI_SETTINGS: AiSettings = {
  mode: 'offline',
  webLlmModelId: 'Qwen3-4B-q4f16_1-MLC',
  geminiApiKey: '',
  geminiModel: 'gemini-4-hydrogen'
};

export function loadReadingMode(): ReadingMode {
  const val = localStorage.getItem(KEYS.READING_MODE);
  return val === 'kana_only' ? 'kana_only' : 'beginner';
}

export function saveReadingMode(mode: ReadingMode): void {
  localStorage.setItem(KEYS.READING_MODE, mode);
}

export function loadDarkMode(): boolean {
  const val = localStorage.getItem(KEYS.DARK_MODE);
  if (val !== null) return val === 'true';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function saveDarkMode(dark: boolean): void {
  localStorage.setItem(KEYS.DARK_MODE, String(dark));
}

export function loadCompletedIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.COMPLETED_STEPS) || '[]');
  } catch {
    return [];
  }
}

export function markCompletedId(id: string): string[] {
  const current = new Set(loadCompletedIds());
  current.add(id);
  const list = Array.from(current);
  localStorage.setItem(KEYS.COMPLETED_STEPS, JSON.stringify(list));
  touchStudyStreak();
  return list;
}

export function loadStreak(): StreakData {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEYS.STREAK) || 'null');
    if (parsed && typeof parsed.count === 'number') return parsed;
  } catch {
    // ignore
  }
  return { count: 0, lastStudyDate: '' };
}

export function touchStudyStreak(): StreakData {
  const today = new Date().toISOString().slice(0, 10);
  const prev = loadStreak();
  if (prev.lastStudyDate === today) return prev;

  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const next: StreakData = {
    count: prev.lastStudyDate === yesterday ? prev.count + 1 : 1,
    lastStudyDate: today
  };
  localStorage.setItem(KEYS.STREAK, JSON.stringify(next));
  return next;
}

export function loadSrsCards(): SrsCard[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.SRS_CARDS) || '[]');
  } catch {
    return [];
  }
}

export function saveSrsCards(cards: SrsCard[]): void {
  localStorage.setItem(KEYS.SRS_CARDS, JSON.stringify(cards));
}

export function upsertSrsCard(
  item: Omit<SrsCard, 'intervalDays' | 'easeFactor' | 'reps' | 'nextReviewAt'>
): SrsCard[] {
  const cards = loadSrsCards();
  if (cards.some((c) => c.id === item.id)) return cards;
  const newCard: SrsCard = {
    ...item,
    intervalDays: 0,
    easeFactor: 2.5,
    reps: 0,
    nextReviewAt: Date.now()
  };
  const updated = [newCard, ...cards];
  saveSrsCards(updated);
  return updated;
}

export function removeSrsCard(id: string): SrsCard[] {
  const updated = loadSrsCards().filter((c) => c.id !== id);
  saveSrsCards(updated);
  return updated;
}

/**
 * SM-2-lite spaced repetition grading: 'again' (10 min), 'good' (1d -> 3d -> 7d...), 'easy' (4d+).
 */
export function reviewSrsCard(id: string, rating: 'again' | 'good' | 'easy'): SrsCard[] {
  const cards = loadSrsCards();
  const now = Date.now();
  const updated = cards.map((card) => {
    if (card.id !== id) return card;
    if (rating === 'again') {
      return {
        ...card,
        reps: 0,
        intervalDays: 0,
        easeFactor: Math.max(1.3, card.easeFactor - 0.2),
        nextReviewAt: now + 10 * 60 * 1000 // 10 minutes
      };
    }
    const nextReps = card.reps + 1;
    let nextInterval = 1;
    if (rating === 'easy') {
      nextInterval = card.intervalDays === 0 ? 4 : Math.round(card.intervalDays * card.easeFactor * 1.3);
    } else {
      nextInterval =
        nextReps === 1 ? 1 : nextReps === 2 ? 3 : Math.round(card.intervalDays * card.easeFactor);
    }
    return {
      ...card,
      reps: nextReps,
      intervalDays: nextInterval,
      easeFactor: rating === 'easy' ? card.easeFactor + 0.15 : card.easeFactor,
      nextReviewAt: now + nextInterval * 86_400_000
    };
  });
  saveSrsCards(updated);
  touchStudyStreak();
  return updated;
}

export function loadAiSettings(): AiSettings {
  const envKey = (import.meta.env?.VITE_GEMINI_API_KEY as string | undefined)?.trim() ?? '';
  try {
    const parsed = JSON.parse(localStorage.getItem(KEYS.AI_SETTINGS) || 'null');
    if (parsed) {
      const merged: AiSettings = { ...DEFAULT_AI_SETTINGS, ...parsed };
      // Upgrade deprecated gemini-2.5-flash automatically
      if (!merged.geminiModel || merged.geminiModel === 'gemini-2.5-flash') {
        merged.geminiModel = 'gemini-4-hydrogen';
      }
      if (!merged.geminiApiKey && envKey) {
        merged.geminiApiKey = envKey;
      }
      return merged;
    }
  } catch {
    // ignore
  }
  if (envKey) {
    return { ...DEFAULT_AI_SETTINGS, mode: 'gemini_byok', geminiApiKey: envKey };
  }
  return DEFAULT_AI_SETTINGS;
}

export function saveAiSettings(settings: AiSettings): void {
  localStorage.setItem(KEYS.AI_SETTINGS, JSON.stringify(settings));
}
