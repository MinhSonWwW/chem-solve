import { parseEquation } from './parseEquation';
import { parseFormula } from './parseFormula';
import { coefficientsGcd } from './checkBalance';

/** syntax: unreadable · element: one side lacks an element · none: no solution · many: not unique */
export type BalanceError = 'syntax' | 'element' | 'none' | 'many';

export type AutoBalanceResult =
  | {
      ok: true;
      reactants: string[];
      products: string[];
      /** Smallest whole numbers, reactants first. */
      coefficients: number[];
      /** One row per element: atoms of that element in each substance, reactants first. */
      atoms: { element: string; counts: number[] }[];
    }
  | { ok: false; error: BalanceError };

/** Divides a row by the gcd of its entries so numbers stay small (and exact). */
function reduce(row: number[]): number[] {
  const g = coefficientsGcd(row);
  return g > 1 ? row.map((v) => v / g) : row;
}

/**
 * Balances an equation with Gauss-Jordan elimination on whole numbers: one unknown per substance,
 * one equation per element (atoms left − atoms right = 0). Ions are not supported.
 */
export function autoBalance(input: string): AutoBalanceResult {
  const fail = (error: BalanceError): AutoBalanceResult => ({ ok: false, error });

  let reactants: string[];
  let products: string[];
  try {
    const parsed = parseEquation(input);
    reactants = parsed.reactants.map((p) => p.formula);
    products = parsed.products.map((p) => p.formula);
  } catch {
    return fail('syntax');
  }
  const formulas = [...reactants, ...products];
  if (!reactants.length || !products.length) return fail('syntax');
  // Letters must be element-like (Fe, not fe); brackets must pair up.
  const valid = (f: string) =>
    /^(?:[A-Z][a-z]?|\d|[()[\].·])+$/.test(f) && f.split(/[([]/).length === f.split(/[)\]]/).length;
  if (!formulas.every(valid)) return fail('syntax');

  const parts = formulas.map((f) => parseFormula(f).elements);
  const elements = [...new Set(parts.flatMap((p) => Object.keys(p)))];
  const atoms = elements.map((element) => ({ element, counts: parts.map((p) => p[element] ?? 0) }));
  const split = reactants.length;
  if (atoms.some((a) => a.counts.slice(0, split).every((c) => !c) || a.counts.slice(split).every((c) => !c)))
    return fail('element');

  const m = atoms.map((a) => a.counts.map((c, i) => (i < split ? c : -c)));
  const pivots: number[] = [];
  for (let col = 0; col < formulas.length && pivots.length < m.length; col++) {
    const r = pivots.length;
    const found = m.findIndex((row, i) => i >= r && row[col] !== 0);
    if (found < 0) continue;
    [m[r], m[found]] = [m[found], m[r]];
    for (let i = 0; i < m.length; i++) {
      if (i === r || m[i][col] === 0) continue;
      const factor = m[i][col];
      m[i] = reduce(m[i].map((v, j) => v * m[r][col] - m[r][j] * factor));
    }
    pivots.push(col);
  }

  const free = formulas.map((_, i) => i).filter((i) => !pivots.includes(i));
  if (free.length === 0) return fail('none');
  if (free.length > 1) return fail('many');

  // Give the free unknown a value every pivot divides, then read the others off their rows.
  const f = free[0];
  const scale = pivots.reduce((acc, col, r) => {
    const d = Math.abs(m[r][col]);
    return (acc * d) / coefficientsGcd([acc, d]);
  }, 1);
  const x = formulas.map(() => 0);
  x[f] = scale;
  pivots.forEach((col, r) => (x[col] = (-m[r][f] * scale) / m[r][col]));
  if (x.some((v) => v <= 0)) return fail('none');

  return { ok: true, reactants, products, coefficients: reduce(x), atoms };
}
