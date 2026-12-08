import { describe, it, expect } from 'vitest';
import { autoBalance } from './autoBalance';
import { checkBalance } from './checkBalance';

describe('autoBalance', () => {
  it.each([
    ['H2 + O2 -> H2O', [2, 1, 2]],
    ['Fe + O2 -> Fe3O4', [3, 2, 1]],
    ['Al + H2SO4 -> Al2(SO4)3 + H2', [2, 3, 1, 3]],
    ['Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O', [3, 2, 1, 6]],
    ['KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O', [2, 16, 2, 2, 5, 8]],
    ['FeS2 + O2 -> Fe2O3 + SO2', [4, 11, 2, 8]],
    ['CuSO4.5H2O -> CuSO4 + H2O', [1, 1, 5]],
    ['4H2 + 2O2 = 4H2O', [2, 1, 2]], // typed coefficients are ignored
  ])('balances %s', (equation, expected) => {
    const res = autoBalance(equation);
    expect(res.ok && res.coefficients).toEqual(expected);
    if (res.ok) {
      const all = [...res.reactants, ...res.products].map((f, i) => `${res.coefficients[i]} ${f}`);
      const check = checkBalance(
        `${all.slice(0, res.reactants.length).join(' + ')} -> ${all.slice(res.reactants.length).join(' + ')}`
      );
      expect(check.isBalanced && check.isSimplest).toBe(true);
    }
  });

  it.each([
    ['', 'syntax'],
    ['H2 + O2', 'syntax'],
    ['-> H2O', 'syntax'],
    ['fe + o2 -> feo', 'syntax'],
    ['Ca(OH2 -> CaO + H2O', 'syntax'],
    ['H2 + O2 -> NaCl', 'element'],
    ['H2 + O2 -> H2', 'element'],
    ['NaCl -> Na2Cl', 'none'],
    ['H2 + O2 -> H2O + H2O2', 'many'],
  ])('rejects "%s" as %s', (equation, error) => {
    expect(autoBalance(equation)).toEqual({ ok: false, error });
  });
});
