import { describe, it, expect } from 'vitest';
import { subjectCoverage, CURRICULUM, PHYSICS_CURRICULUM, BIOLOGY_CURRICULUM } from '@/content/curriculum';

const ready = (rec: typeof CURRICULUM) =>
  Object.values(rec).reduce((n, g) => n + g.chapters.flatMap((c) => c.lessons).filter((l) => l.ready).length, 0);

describe('subjectCoverage', () => {
  it.each([
    ['chem', CURRICULUM],
    ['physics', PHYSICS_CURRICULUM],
    ['bio', BIOLOGY_CURRICULUM],
  ] as const)('%s counts every ready lesson of grades 6–9', (subject, rec) => {
    const c = subjectCoverage(subject);
    console.log('COVERAGE', subject, c.lessons, c.grades);
    expect(c.lessons).toBe(ready(rec));
    expect(c.grades).toBe('6–9');
  });
});
