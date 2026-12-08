import { describe, it, expect, beforeEach } from 'vitest';
import type { Exercise } from '../../content/schema/exercise';
import {
  firstTryByExercise,
  recordAnswers,
  getDueReviewCards,
  loadStoredLeitnerCards,
  saveStoredLeitnerCards,
  createLeitnerCard,
  LEITNER_INTERVALS_MS,
  MAX_LEITNER_CARDS,
} from './leitner';

const ex = (id: string) => ({ id }) as unknown as Exercise;
const now = 1_700_000_000_000;

describe('firstTryByExercise', () => {
  it.each([
    // status, attempts, isReview, expected
    ['correct', 1, false, true],
    ['correct', 0, false, true],
    ['correct', 2, false, false], // second try
    ['revealed', 3, false, false],
    ['partial', 1, false, false],
    ['correct', 1, true, false], // a review copy means the first attempt failed
  ] as const)('%s after %i attempts (review=%s) → %s', (status, attemptsCount, isReview, expected) => {
    expect(firstTryByExercise([{ exercise: ex('a'), status, attemptsCount, isReview }])[0].correctFirstTry).toBe(expected);
  });

  it('folds a review copy into its original', () => {
    const res = firstTryByExercise([
      { exercise: ex('a'), status: 'wrong', attemptsCount: 1 },
      { exercise: ex('a'), status: 'correct', attemptsCount: 1, isReview: true },
      { exercise: ex('b'), status: 'correct', attemptsCount: 1 },
    ]);
    expect(res.map((r) => [r.exercise.id, r.correctFirstTry])).toEqual([['a', false], ['b', true]]);
  });
});

describe('recordAnswers', () => {
  it('adds a missed question, due right away, and ignores questions never missed', () => {
    const cards = recordAnswers([], 'g6-b16', [
      { exercise: ex('a'), correctFirstTry: false },
      { exercise: ex('b'), correctFirstTry: true },
    ], now);
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({ exerciseId: 'a', lessonId: 'g6-b16', box: 1, nextReviewDate: now });
    expect(cards[0].exercise?.id).toBe('a');
    expect(getDueReviewCards(cards, now)).toHaveLength(1);
  });

  it('moves a card up when answered right, back to box 1 (due now) when wrong', () => {
    let cards = recordAnswers([], 'g6-b16', [{ exercise: ex('a'), correctFirstTry: false }], now);
    cards = recordAnswers(cards, 'review', [{ exercise: ex('a'), correctFirstTry: true }], now + 1);
    expect(cards[0]).toMatchObject({ box: 2, lessonId: 'g6-b16', nextReviewDate: now + 1 + LEITNER_INTERVALS_MS[2] });
    expect(getDueReviewCards(cards, now + 2)).toHaveLength(0);
    cards = recordAnswers(cards, 'g6-b16', [{ exercise: ex('a'), correctFirstTry: false }], now + 3);
    expect(cards[0]).toMatchObject({ box: 1, nextReviewDate: now + 3 });
  });

  it(`keeps at most ${MAX_LEITNER_CARDS} cards, dropping the best-known first`, () => {
    const many = Array.from({ length: MAX_LEITNER_CARDS }, (_, i) => ({
      ...createLeitnerCard(`x${i}`, 'g6-b16', now), box: (i === 0 ? 5 : 1) as 1 | 5, exercise: ex(`x${i}`),
    }));
    const cards = recordAnswers(many, 'g6-b16', [{ exercise: ex('new'), correctFirstTry: false }], now);
    expect(cards).toHaveLength(MAX_LEITNER_CARDS);
    expect(cards.some((c) => c.exerciseId === 'new')).toBe(true);
    expect(cards.some((c) => c.exerciseId === 'x0')).toBe(false);
  });
});

describe('stored cards', () => {
  beforeEach(() => localStorage.clear());
  it('drops old sample cards that have no question snapshot', () => {
    saveStoredLeitnerCards([createLeitnerCard('tf-1', 'g8-b03', now), { ...createLeitnerCard('a', 'g6-b16', now), exercise: ex('a') }]);
    expect(loadStoredLeitnerCards().map((c) => c.exerciseId)).toEqual(['a']);
  });
});
