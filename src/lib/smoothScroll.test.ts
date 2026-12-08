import { describe, it, expect } from 'vitest';
import { shouldSmoothScroll } from './smoothScroll';

const media = (matches: Record<string, boolean>) => ({
  matchMedia: (q: string) => ({ matches: matches[q] ?? false }) as MediaQueryList,
});
const MOUSE = '(hover: hover) and (pointer: fine)';
const REDUCE = '(prefers-reduced-motion: reduce)';

describe('shouldSmoothScroll', () => {
  it('is on for a mouse with motion allowed', () => {
    expect(shouldSmoothScroll(media({ [MOUSE]: true }))).toBe(true);
  });
  it('is off on touch screens', () => {
    expect(shouldSmoothScroll(media({ [MOUSE]: false }))).toBe(false);
  });
  it('is off when the OS asks for reduced motion', () => {
    expect(shouldSmoothScroll(media({ [MOUSE]: true, [REDUCE]: true }))).toBe(false);
  });
});
