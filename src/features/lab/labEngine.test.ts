import { describe, it, expect } from 'vitest';
import { evaluateReaction, REACTION_RULES, REAGENTS } from './chemEngine';
import { solveCircuit } from './circuitEngine';
import { calculateFocusClarity, SPECIMENS } from './microscopeEngine';
import type { CircuitComponent, ReagentId } from './types';

describe('Milestone M10: Virtual Lab Simulation Engines', () => {
  // ── Chemistry Reaction Engine Tests ──
  describe('Chemistry Reaction Engine', () => {
    it('evaluates acid + litmus turning red', () => {
      const res = evaluateReaction(['hcl', 'litmus']);
      expect(res).not.toBeNull();
      expect(res?.solutionColor).toBe('#ef4444');
      expect(res?.phenomenon).toContain('màu đỏ');
    });

    it('evaluates base + litmus turning blue', () => {
      const res = evaluateReaction(['naoh', 'litmus']);
      expect(res).not.toBeNull();
      expect(res?.solutionColor).toBe('#0ea5e9');
      expect(res?.phenomenon).toContain('màu xanh');
    });

    it('evaluates base + phenolphthalein turning pink', () => {
      const res = evaluateReaction(['naoh', 'phenol']);
      expect(res).not.toBeNull();
      expect(res?.solutionColor).toBe('#f43f5e');
      expect(res?.phenomenon).toContain('màu hồng');
    });

    it('evaluates zinc + hydrochloric acid releasing H2 gas', () => {
      const res = evaluateReaction(['hcl', 'zinc']);
      expect(res).not.toBeNull();
      expect(res?.gasReleased).toBe('H2');
      expect(res?.gasBubbles).toBe(true);
      expect(res?.equation).toContain('Zn + 2HCl → ZnCl2 + H2↑');
    });

    it('confirms copper does not react with hydrochloric acid', () => {
      const res = evaluateReaction(['hcl', 'copper']);
      expect(res).not.toBeNull();
      expect(res?.equation).toContain('Không phản ứng');
      expect(res?.gasBubbles).toBeUndefined();
    });

    it('evaluates BaCl2 + H2SO4 forming white precipitate BaSO4', () => {
      const res = evaluateReaction(['bacl2', 'h2so4']);
      expect(res).not.toBeNull();
      expect(res?.precipitateColor).toBe('#ffffff');
      expect(res?.equation).toContain('BaSO4↓');
    });
    it('uses the sulfate equations for H2SO4 with Fe and CaCO3', () => {
      expect(evaluateReaction(['h2so4', 'iron'])?.equation).toBe('Fe + H2SO4 → FeSO4 + H2↑');
      expect(evaluateReaction(['h2so4', 'caco3'])?.equation).toBe('CaCO3 + H2SO4 → CaSO4 + H2O + CO2↑');
    });

    describe('temperature', () => {
      it('room temperature is the default and adds no note', () => {
        expect(evaluateReaction(['hcl', 'zinc'], 'room')).toEqual(evaluateReaction(['hcl', 'zinc']));
        expect(evaluateReaction(['hcl', 'zinc'])?.temperatureNote).toBeUndefined();
      });

      it.each([
        // reagents, temperature, bubbleRate, note contains
        [['hcl', 'zinc'], 'hot', 2, 'nhanh hơn'],
        [['hcl', 'zinc'], 'cold', 0.5, 'chậm hơn'],
        [['h2so4', 'iron'], 'hot', 2, 'nhanh hơn'],
        [['hcl', 'caco3'], 'cold', 0.5, 'chậm hơn'],
        [['hcl', 'copper'], 'hot', undefined, 'không làm Cu tan'],
        [['h2so4', 'copper'], 'cold', undefined, 'vẫn không phản ứng'],
        [['bacl2', 'h2so4'], 'hot', undefined, 'không tan khi đun nóng'],
        [['naoh', 'phenol'], 'hot', undefined, 'không phụ thuộc'],
        [['water', 'litmus'], 'cold', undefined, 'không phụ thuộc'],
        [['hcl', 'naoh'], 'hot', undefined, 'muối và nước'],
      ] as const)('%j at %s', (reagents, temp, rate, note) => {
        const room = evaluateReaction([...reagents]);
        const res = evaluateReaction([...reagents], temp);
        expect(res?.bubbleRate).toBe(rate);
        expect(res?.temperatureNote).toContain(note);
        // Temperature changes rate and notes, never the products.
        expect(res?.equation).toBe(room?.equation);
      });

      it('a single reagent shows nothing unless heating changes it', () => {
        expect(evaluateReaction(['hcl'], 'hot')).toBeNull();
        expect(evaluateReaction(['eggwhite'])).toBeNull();
        expect(evaluateReaction(['eggwhite'], 'cold')).toBeNull();
        expect(evaluateReaction(['eggwhite'], 'hot')?.precipitateName).toBe('protein đông tụ');
      });

      it.each([
        // reagents, temperature, expected field, value
        [['naoh', 'cuso4'], 'hot', 'precipitateName', 'CuO màu đen'],
        [['starch', 'iodine'], 'hot', 'phenomenon', 'Khi đun nóng, màu xanh tím biến mất; để nguội, màu xanh tím xuất hiện trở lại.'],
        [['oil', 'naoh'], 'hot', 'equation', '(RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3'],
        [['mg', 'water'], 'hot', 'gasReleased', 'H2'],
        [['mg', 'water'], 'room', 'gasBubbles', undefined],
        [['h2o2'], 'hot', 'gasReleased', 'O2'],
      ] as const)('%j at %s sets %s', (reagents, temp, field, value) => {
        expect(evaluateReaction([...reagents], temp)?.[field]).toBe(value);
      });
    });

    describe('reaction table', () => {
      it.each([
        // reagents, equation contains, check
        [['cuso4', 'naoh'], 'Cu(OH)2↓', { precipitateName: 'Cu(OH)2 xanh lam' }],
        [['cuso4', 'iron'], 'Fe + CuSO4 → FeSO4 + Cu', { precipitateName: 'Cu màu đỏ' }],
        [['copper', 'agno3'], 'Cu + 2AgNO3 → Cu(NO3)2 + 2Ag', { precipitateName: 'Ag màu xám bạc' }],
        [['co2', 'caoh2'], 'CaCO3↓', { precipitateName: 'CaCO3' }],
        [['co2', 'naoh'], 'Na2CO3', { precipitateName: undefined }],
        [['cao', 'water'], 'CaO + H2O → Ca(OH)2', {}],
        [['na2co3', 'hcl'], 'CO2↑', { gasReleased: 'CO2' }],
        [['nacl', 'agno3'], 'AgCl↓', { precipitateName: 'AgCl' }],
        [['hcl', 'agno3'], 'AgCl↓', { precipitateName: 'AgCl' }],
        [['bacl2', 'na2so4'], 'BaSO4↓', { precipitateName: 'BaSO4' }],
        [['cuo', 'h2so4'], 'CuO + H2SO4 → CuSO4 + H2O', {}],
        [['mg', 'hcl'], 'Mg + 2HCl → MgCl2 + H2↑', { gasReleased: 'H2' }],
        [['al', 'naoh'], '3H2↑', { gasReleased: 'H2' }],
        [['h2o2', 'mno2'], 'O2↑', { gasReleased: 'O2' }],
        [['ch3cooh', 'caco3'], 'CO2↑', { gasReleased: 'CO2' }],
        [['ch3cooh', 'litmus'], 'Màu đỏ', { solutionColor: '#ef4444' }],
        [['na2co3', 'phenol'], 'Màu hồng', { solutionColor: '#f43f5e' }],
        [['co2', 'litmus'], 'H2CO3', {}],
        [['h2so4', 'naoh'], 'H2SO4 + 2NaOH → Na2SO4 + 2H2O', {}],
        [['starch', 'iodine'], 'xanh tím', {}],
        [['eggwhite', 'ethanol'], 'đông tụ', { precipitateName: 'protein đông tụ' }],
        [['oil', 'water'], 'Tách lớp', {}],
      ] as const)('%j → %s', (reagents, equation, fields) => {
        const res = evaluateReaction([...reagents]);
        expect(res?.equation).toContain(equation);
        expect(res?.noReaction).toBeUndefined();
        for (const [k, v] of Object.entries(fields)) expect(res?.[k as keyof typeof res]).toBe(v);
      });

      it('reports "no visible change" for pairs with nothing to see', () => {
        for (const pair of [['zinc', 'copper'], ['naoh', 'bacl2'], ['nacl', 'cuso4'], ['copper', 'cuso4']] as const) {
          const res = evaluateReaction([...pair]);
          expect(res?.noReaction).toBe(true);
          expect(res?.gasBubbles).toBeUndefined();
        }
      });

      it('every rule uses known reagents and every pair evaluates', () => {
        const ids = Object.keys(REAGENTS) as ReagentId[];
        for (const rule of REACTION_RULES) for (const id of rule.needs) expect(ids).toContain(id);
        for (const a of ids) for (const b of ids) {
          if (a === b) continue;
          for (const t of ['cold', 'room', 'hot'] as const) {
            const res = evaluateReaction([a, b], t);
            expect(res).not.toBeNull();
            expect(res!.equation.length).toBeGreaterThan(0);
            if (t !== 'room' && !res!.noReaction) expect(res!.temperatureNote).toBeTruthy();
          }
        }
      });
    });

    it('evaluates CaCO3 + HCl releasing CO2 gas effervescence', () => {
      const res = evaluateReaction(['caco3', 'hcl']);
      expect(res).not.toBeNull();
      expect(res?.gasReleased).toBe('CO2');
      expect(res?.gasBubbles).toBe(true);
      expect(res?.equation).toContain('CaCO3 + 2HCl → CaCl2 + H2O + CO2↑');
    });
  });

  // ── Physics Circuit Engine Tests ──
  describe('Physics Circuit Engine', () => {
    it('handles open switch with zero current', () => {
      const components: CircuitComponent[] = [
        { id: 'b1', type: 'battery', value: 3, position: 0 },
        { id: 's1', type: 'switch', value: 0, state: false, position: 1 },
        { id: 'bulb1', type: 'bulb', value: 10, position: 2 },
      ];
      const res = solveCircuit(components);
      expect(res.isClosed).toBe(false);
      expect(res.current).toBe(0);
      expect(res.bulbBrightness).toBe(0);
    });

    it('calculates correct current using Ohm Law: I = U/R', () => {
      const components: CircuitComponent[] = [
        { id: 'b1', type: 'battery', value: 3, position: 0 },
        { id: 's1', type: 'switch', value: 0, state: true, position: 1 },
        { id: 'bulb1', type: 'bulb', value: 10, position: 2 },
      ];
      const res = solveCircuit(components);
      expect(res.isClosed).toBe(true);
      expect(res.isShortCircuit).toBe(false);
      expect(res.totalVoltage).toBe(3);
      expect(res.totalResistance).toBe(10);
      expect(res.current).toBe(0.3); // 3V / 10Ω = 0.3A
      expect(res.bulbBrightness).toBeGreaterThan(0.5);
      expect(res.isBulbBurnt).toBe(false);
    });

    it('handles multiple batteries and series resistor', () => {
      const components: CircuitComponent[] = [
        { id: 'b1', type: 'battery', value: 3, position: 0 },
        { id: 'b2', type: 'battery', value: 1.5, position: 1 },
        { id: 'res1', type: 'resistor', value: 20, position: 2 },
        { id: 'bulb1', type: 'bulb', value: 10, position: 3 },
      ];
      const res = solveCircuit(components);
      expect(res.totalVoltage).toBe(4.5);
      expect(res.totalResistance).toBe(30);
      expect(res.current).toBe(0.15); // 4.5 / 30 = 0.15A
      expect(res.isBulbBurnt).toBe(false);
    });

    it('detects short circuit when battery has no load', () => {
      const components: CircuitComponent[] = [
        { id: 'b1', type: 'battery', value: 9, position: 0 },
        { id: 's1', type: 'switch', value: 0, state: true, position: 1 },
      ];
      const res = solveCircuit(components);
      expect(res.isShortCircuit).toBe(true);
      expect(res.statusMessage).toContain('ĐOẢN MẠCH');
    });

    it('detects overcurrent and burns bulb filament', () => {
      const components: CircuitComponent[] = [
        { id: 'b1', type: 'battery', value: 24, position: 0 }, // Excessive voltage
        { id: 'bulb1', type: 'bulb', value: 10, position: 1 },
      ];
      const res = solveCircuit(components);
      expect(res.current).toBe(2.4); // > 1.2A
      expect(res.isBulbBurnt).toBe(true);
      expect(res.bulbBrightness).toBe(0);
    });
  });

  // ── Biology Microscope Engine Tests ──
  describe('Biology Microscope Engine', () => {
    it('calculates optical focus clarity', () => {
      const optimal = 55;
      const sharpState = calculateFocusClarity(55, optimal);
      expect(sharpState.isSharp).toBe(true);
      expect(sharpState.blurPx).toBe(0);
      expect(sharpState.clarityPercent).toBe(100);

      const blurryState = calculateFocusClarity(20, optimal);
      expect(blurryState.isSharp).toBe(false);
      expect(blurryState.blurPx).toBeGreaterThan(3);
      expect(blurryState.clarityPercent).toBeLessThan(70);
    });

    it('contains all required specimens with organelles', () => {
      expect(SPECIMENS['onion-cell']).toBeDefined();
      expect(SPECIMENS['cheek-cell']).toBeDefined();
      expect(SPECIMENS['leaf-chloroplast']).toBeDefined();
      expect(SPECIMENS['amoeba']).toBeDefined();

      const onion = SPECIMENS['onion-cell'];
      expect(onion.organelles.some((o) => o.name.includes('Thành tế bào'))).toBe(true);
      expect(onion.organelles.some((o) => o.name.includes('Nhân'))).toBe(true);

      const amoeba = SPECIMENS['amoeba'];
      expect(amoeba.organelles.some((o) => o.name.includes('Chân giả'))).toBe(true);
    });
  });
});
