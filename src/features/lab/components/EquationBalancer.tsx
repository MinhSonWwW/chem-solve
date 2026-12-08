import React, { useState } from 'react';
import { autoBalance, type AutoBalanceResult } from '@/chem/autoBalance';
import { Formula } from '@/design-system/components/Formula';
import { copyVi } from '@/copy/vi';

const copy = copyVi.lab.balancer;
const UNKNOWNS = 'abcdefghij';

/** Type an unbalanced equation; shows the coefficients and the element equations behind them. */
export const EquationBalancer: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AutoBalanceResult | null>(null);

  const term = (counts: number[], from: number, to: number) =>
    counts
      .slice(from, to)
      .map((c, i) => (c ? `${c > 1 ? c : ''}${UNKNOWNS[from + i] ?? `x${from + i + 1}`}` : ''))
      .filter(Boolean)
      .join(' + ');

  const side = (formulas: string[], coefficients: number[]) =>
    formulas.map((f, i) => (
      <React.Fragment key={i}>
        {i > 0 && <span>+</span>}
        <span className="whitespace-nowrap">
          {coefficients[i] > 1 && <span className="text-[var(--subject-fg)]">{coefficients[i]}</span>}
          <Formula formula={f} />
        </span>
      </React.Fragment>
    ));

  return (
    <section className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] space-y-3">
      <div>
        <h3 className="text-sm font-black text-[var(--text-primary)]">{copy.title}</h3>
        <p className="text-xs text-[var(--text-secondary)]">{copy.hint}</p>
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setResult(autoBalance(text));
        }}
      >
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setResult(null);
          }}
          aria-label={copy.title}
          placeholder="Fe + O2 -> Fe3O4"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 h-11 px-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)] text-base text-[var(--text-primary)]"
        />
        <button
          type="submit"
          className="shrink-0 h-11 px-4 rounded-xl bg-[var(--subject-fill)] border border-[var(--subject-edge)] text-white text-xs font-black cursor-pointer"
        >
          {copy.button}
        </button>
      </form>

      <div aria-live="polite">
        {result && !result.ok && <p className="text-xs font-bold text-[var(--gold-fg)]">{copy.errors[result.error]}</p>}
        {result?.ok && (
          <div className="space-y-3">
            <p className="flex flex-wrap gap-x-2 text-lg font-black text-[var(--text-primary)]">
              {side(result.reactants, result.coefficients)}
              <span>→</span>
              {side(result.products, result.coefficients.slice(result.reactants.length))}
            </p>
            <details className="text-xs text-[var(--text-secondary)]">
              <summary className="cursor-pointer font-black py-1">{copy.how}</summary>
              <p className="mt-1">
                {copy.unknowns}{' '}
                {[...result.reactants, ...result.products].map((f, i) => (
                  <span key={i} className="inline-block mr-2">
                    {UNKNOWNS[i] ?? `x${i + 1}`} = <Formula formula={f} />
                  </span>
                ))}
              </p>
              <ul className="mt-1 space-y-0.5">
                {result.atoms.map(({ element, counts }) => (
                  <li key={element}>
                    <b>{element}</b>: {term(counts, 0, result.reactants.length)} ={' '}
                    {term(counts, result.reactants.length, counts.length)}
                  </li>
                ))}
              </ul>
              <p className="mt-1">{copy.solve}</p>
            </details>
          </div>
        )}
      </div>
    </section>
  );
};
