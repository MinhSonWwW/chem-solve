import type { Exercise } from '../../content/schema/exercise';

export type LeitnerBox = 1 | 2 | 3 | 4 | 5;

export interface LeitnerCard {
  exerciseId: string;
  lessonId: string;
  box: LeitnerBox;
  lastReviewed: number; // timestamp in ms
  nextReviewDate: number; // timestamp in ms
  consecutiveCorrect: number;
  totalAttempts: number;
  /** Snapshot of the question as the student saw it, so review shows exactly that question. */
  exercise?: Exercise;
}

/** Lesson id of the "review my mistakes" session (/play/review/due). */
export const REVIEW_LESSON_ID = 'review';
/** Keeps localStorage small: beyond this, the best-known cards are dropped first. */
export const MAX_LEITNER_CARDS = 150;

// Spaced repetition intervals in milliseconds for boxes 1 to 5 (1, 2, 4, 7, 14 days)
export const LEITNER_INTERVALS_MS: Record<LeitnerBox, number> = {
  1: 1 * 24 * 60 * 60 * 1000,
  2: 2 * 24 * 60 * 60 * 1000,
  3: 4 * 24 * 60 * 60 * 1000,
  4: 7 * 24 * 60 * 60 * 1000,
  5: 14 * 24 * 60 * 60 * 1000,
};

/**
 * Creates a brand new Leitner card in Box 1
 */
export function createLeitnerCard(
  exerciseId: string,
  lessonId: string,
  now = Date.now()
): LeitnerCard {
  return {
    exerciseId,
    lessonId,
    box: 1,
    lastReviewed: now,
    nextReviewDate: now + LEITNER_INTERVALS_MS[1],
    consecutiveCorrect: 0,
    totalAttempts: 1,
  };
}

/**
 * Updates a Leitner card after a review attempt:
 * - Correct on 1st try: advance to next box (up to Box 5)
 * - Incorrect or revealed: demote back to Box 1 immediately
 */
export function updateLeitnerCard(
  card: LeitnerCard,
  isCorrectFirstTry: boolean,
  now = Date.now()
): LeitnerCard {
  const totalAttempts = card.totalAttempts + 1;

  if (isCorrectFirstTry) {
    const nextBox = Math.min(5, card.box + 1) as LeitnerBox;
    const consecutiveCorrect = card.consecutiveCorrect + 1;
    return {
      ...card,
      box: nextBox,
      lastReviewed: now,
      nextReviewDate: now + LEITNER_INTERVALS_MS[nextBox],
      consecutiveCorrect,
      totalAttempts,
    };
  }

  // Failed or needed solution -> demoted to Box 1
  return {
    ...card,
    box: 1,
    lastReviewed: now,
    nextReviewDate: now + LEITNER_INTERVALS_MS[1],
    consecutiveCorrect: 0,
    totalAttempts,
  };
}

/**
 * Filters cards that are due for review (nextReviewDate <= now)
 * Sorted by oldest due date first, capped by maxLimit (default 10)
 */
export function getDueReviewCards(
  cards: LeitnerCard[],
  now = Date.now(),
  maxLimit = 10
): LeitnerCard[] {
  return cards
    .filter((c) => c.nextReviewDate <= now)
    .sort((a, b) => a.nextReviewDate - b.nextReviewDate)
    .slice(0, maxLimit);
}

/**
 * Computes the distribution of cards across the 5 Leitner boxes
 */
export function getLeitnerBoxStats(cards: LeitnerCard[]): Record<LeitnerBox, number> {
  const stats: Record<LeitnerBox, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const card of cards) {
    stats[card.box] = (stats[card.box] || 0) + 1;
  }
  return stats;
}

/** Minimal shape of a finished session question. */
export interface AnsweredQuestion {
  exercise: Exercise;
  status: string;
  attemptsCount: number;
  isReview?: boolean;
}

/** One entry per exercise: right on the first try only if no attempt (or review copy) was wrong. */
export function firstTryByExercise(questions: AnsweredQuestion[]): { exercise: Exercise; correctFirstTry: boolean }[] {
  const byId = new Map<string, { exercise: Exercise; correctFirstTry: boolean }>();
  for (const q of questions) {
    const ok = !q.isReview && q.status === 'correct' && q.attemptsCount <= 1;
    const prev = byId.get(q.exercise.id);
    if (prev) prev.correctFirstTry = prev.correctFirstTry && ok;
    else byId.set(q.exercise.id, { exercise: q.exercise, correctFirstTry: ok });
  }
  return [...byId.values()];
}

/**
 * Updates the deck after a session:
 * - wrong (or needed hints/solution) → new card, or back to Box 1; due right away so it can be reviewed now
 * - right on the first try → an existing card moves up a box; nothing is added for questions never missed
 */
export function recordAnswers(
  cards: LeitnerCard[],
  lessonId: string,
  answers: { exercise: Exercise; correctFirstTry: boolean }[],
  now = Date.now()
): LeitnerCard[] {
  const byId = new Map(cards.map((c) => [c.exerciseId, c]));
  for (const { exercise, correctFirstTry } of answers) {
    const existing = byId.get(exercise.id);
    if (existing) {
      const next = updateLeitnerCard(existing, correctFirstTry, now);
      byId.set(exercise.id, { ...next, exercise, nextReviewDate: correctFirstTry ? next.nextReviewDate : now });
    } else if (!correctFirstTry) {
      byId.set(exercise.id, { ...createLeitnerCard(exercise.id, lessonId, now), exercise, nextReviewDate: now });
    }
  }
  const all = [...byId.values()];
  if (all.length <= MAX_LEITNER_CARDS) return all;
  // Drop what the student knows best (highest box, then least recently seen).
  return all
    .sort((a, b) => a.box - b.box || b.lastReviewed - a.lastReviewed)
    .slice(0, MAX_LEITNER_CARDS);
}

// Local storage repository helpers for client-side persistence
const LEITNER_STORAGE_KEY = 'chem_leitner_cards';

export function loadStoredLeitnerCards(): LeitnerCard[] {
  try {
    const raw = localStorage.getItem(LEITNER_STORAGE_KEY);
    // Older versions seeded sample cards without a question; they cannot be reviewed, so drop them.
    return raw ? (JSON.parse(raw) as LeitnerCard[]).filter((c) => !!c.exercise) : [];
  } catch {
    return [];
  }
}

export function saveStoredLeitnerCards(cards: LeitnerCard[]): void {
  try {
    localStorage.setItem(LEITNER_STORAGE_KEY, JSON.stringify(cards));
  } catch {
    // ignore
  }
}

/** Subject of a curriculum lesson id ('phy-…' physics, 'bio-…' biology, otherwise chemistry). */
export function subjectOfLesson(lessonId: string): 'chem' | 'physics' | 'bio' {
  return lessonId.startsWith('phy-') ? 'physics' : lessonId.startsWith('bio-') ? 'bio' : 'chem';
}

/** Cards of one subject that are due now (oldest first). */
export function dueCardsForSubject(cards: LeitnerCard[], subject: string, now = Date.now(), maxLimit = 10): LeitnerCard[] {
  return getDueReviewCards(cards.filter((c) => subjectOfLesson(c.lessonId) === subject), now, maxLimit);
}
