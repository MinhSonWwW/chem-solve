import { describe, expect, it } from 'vitest';

const theories = import.meta.glob<{ default: { quickCheck?: { explanation: string } } }>('./theories/**/*.json', {
  eager: true,
});

describe('theory quick check', () => {
  // The page shows "Chính xác!" / "Chưa đúng" itself, so the explanation must read right after a wrong answer too.
  it.each(Object.entries(theories))('%s explanation does not start with praise', (_, mod) => {
    const text = mod.default.quickCheck?.explanation ?? '';
    expect(text).not.toMatch(/^(Chính xác|Đúng rồi|Đúng vậy|Tuyệt|Giỏi)/);
  });
});
