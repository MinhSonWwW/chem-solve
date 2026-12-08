import type { ChemicalReagent, ReagentId, ChemistryReactionResult, LabTemperature } from './types';

export const REAGENTS: Record<ReagentId, ChemicalReagent> = {
  // ── Acid ──
  hcl: {
    id: 'hcl',
    name: 'Hydrochloric acid',
    formula: 'HCl',
    type: 'acid',
    color: 'rgba(224, 242, 254, 0.4)',
    state: 'liquid',
    description: 'Dung dịch acid mạnh, không màu, làm đỏ quỳ tím.',
  },
  h2so4: {
    id: 'h2so4',
    name: 'Sulfuric acid loãng',
    formula: 'H2SO4',
    type: 'acid',
    color: 'rgba(238, 242, 255, 0.4)',
    state: 'liquid',
    description: 'Sulfuric acid loãng, tác dụng với kim loại đứng trước H và với muối barium.',
  },
  ch3cooh: {
    id: 'ch3cooh',
    name: 'Acetic acid (giấm)',
    formula: 'CH3COOH',
    type: 'acid',
    color: 'rgba(254, 249, 195, 0.35)',
    state: 'liquid',
    description: 'Acid hữu cơ yếu có trong giấm ăn, làm đỏ quỳ tím, tác dụng với đá vôi và kim loại hoạt động.',
  },
  // ── Base ──
  naoh: {
    id: 'naoh',
    name: 'Sodium hydroxide',
    formula: 'NaOH',
    type: 'base',
    color: 'rgba(240, 253, 250, 0.4)',
    state: 'liquid',
    description: 'Dung dịch kiềm mạnh, làm xanh quỳ tím, làm phenolphthalein hóa hồng.',
  },
  caoh2: {
    id: 'caoh2',
    name: 'Nước vôi trong',
    formula: 'Ca(OH)2',
    type: 'base',
    color: 'rgba(248, 250, 252, 0.4)',
    state: 'liquid',
    description: 'Dung dịch calcium hydroxide trong suốt, dùng để nhận biết khí CO2.',
  },
  // ── Chỉ thị & trung tính ──
  water: {
    id: 'water',
    name: 'Nước cất',
    formula: 'H2O',
    type: 'neutral',
    color: 'rgba(186, 230, 253, 0.3)',
    state: 'liquid',
    description: 'Dung môi tinh khiết, môi trường trung tính.',
  },
  litmus: {
    id: 'litmus',
    name: 'Dung dịch quỳ tím',
    formula: 'Quỳ tím',
    type: 'indicator',
    color: '#8b5cf6',
    state: 'liquid',
    description: 'Chất chỉ thị: đỏ trong acid, xanh trong base, tím trong môi trường trung tính.',
  },
  phenol: {
    id: 'phenol',
    name: 'Phenolphthalein',
    formula: 'PP',
    type: 'indicator',
    color: 'rgba(255, 255, 255, 0.3)',
    state: 'liquid',
    description: 'Chất chỉ thị không màu, chuyển sang màu hồng trong môi trường base.',
  },
  iodine: {
    id: 'iodine',
    name: 'Dung dịch iodine',
    formula: 'I2',
    type: 'indicator',
    color: 'rgba(180, 83, 9, 0.55)',
    state: 'liquid',
    description: 'Dung dịch màu vàng nâu, dùng để nhận biết tinh bột (hóa xanh tím).',
  },
  // ── Kim loại ──
  mg: {
    id: 'mg',
    name: 'Magnesium',
    formula: 'Mg',
    type: 'metal',
    color: '#cbd5e1',
    state: 'solid',
    description: 'Dải kim loại màu trắng bạc, hoạt động mạnh hơn Al, Zn, Fe.',
  },
  al: {
    id: 'al',
    name: 'Aluminium',
    formula: 'Al',
    type: 'metal',
    color: '#e2e8f0',
    state: 'solid',
    description: 'Lá nhôm nhẹ, có lớp oxide mỏng bảo vệ; tác dụng với acid và với dung dịch kiềm.',
  },
  zinc: {
    id: 'zinc',
    name: 'Kẽm kim loại',
    formula: 'Zn',
    type: 'metal',
    color: '#94a3b8',
    state: 'solid',
    description: 'Viên kẽm xám sáng, tác dụng với acid giải phóng khí H2.',
  },
  iron: {
    id: 'iron',
    name: 'Đinh sắt',
    formula: 'Fe',
    type: 'metal',
    color: '#64748b',
    state: 'solid',
    description: 'Đinh sắt xám, tác dụng với acid loãng sinh khí H2 và muối iron(II).',
  },
  copper: {
    id: 'copper',
    name: 'Mảnh đồng',
    formula: 'Cu',
    type: 'metal',
    color: '#f97316',
    state: 'solid',
    description: 'Kim loại màu đỏ, đứng sau H trong dãy hoạt động nên không tan trong HCl, H2SO4 loãng.',
  },
  // ── Muối ──
  bacl2: {
    id: 'bacl2',
    name: 'Barium chloride',
    formula: 'BaCl2',
    type: 'salt',
    color: 'rgba(248, 250, 252, 0.4)',
    state: 'liquid',
    description: 'Dung dịch muối dùng để nhận biết gốc sulfate.',
  },
  caco3: {
    id: 'caco3',
    name: 'Đá vôi (Calcium carbonate)',
    formula: 'CaCO3',
    type: 'salt',
    color: '#f1f5f9',
    state: 'solid',
    description: 'Chất rắn màu trắng, không tan trong nước, tan trong acid và sủi bọt khí CO2.',
  },
  cuso4: {
    id: 'cuso4',
    name: 'Copper(II) sulfate',
    formula: 'CuSO4',
    type: 'salt',
    color: 'rgba(59, 130, 246, 0.55)',
    state: 'liquid',
    description: 'Dung dịch màu xanh lam, tạo kết tủa xanh với base, bị kim loại mạnh hơn đẩy Cu ra.',
  },
  na2co3: {
    id: 'na2co3',
    name: 'Sodium carbonate',
    formula: 'Na2CO3',
    type: 'salt',
    color: 'rgba(248, 250, 252, 0.4)',
    state: 'liquid',
    description: 'Dung dịch muối carbonate (soda), có môi trường base, sủi bọt CO2 với acid.',
  },
  nacl: {
    id: 'nacl',
    name: 'Sodium chloride',
    formula: 'NaCl',
    type: 'salt',
    color: 'rgba(241, 245, 249, 0.35)',
    state: 'liquid',
    description: 'Dung dịch muối ăn, môi trường trung tính.',
  },
  agno3: {
    id: 'agno3',
    name: 'Silver nitrate',
    formula: 'AgNO3',
    type: 'salt',
    color: 'rgba(241, 245, 249, 0.35)',
    state: 'liquid',
    description: 'Dung dịch dùng để nhận biết gốc chloride (kết tủa trắng AgCl).',
  },
  na2so4: {
    id: 'na2so4',
    name: 'Sodium sulfate',
    formula: 'Na2SO4',
    type: 'salt',
    color: 'rgba(241, 245, 249, 0.35)',
    state: 'liquid',
    description: 'Dung dịch muối sulfate, môi trường trung tính.',
  },
  // ── Oxide ──
  cao: {
    id: 'cao',
    name: 'Vôi sống (Calcium oxide)',
    formula: 'CaO',
    type: 'oxide',
    color: '#f8fafc',
    state: 'solid',
    description: 'Oxide base màu trắng, tác dụng mạnh với nước và tỏa nhiều nhiệt.',
  },
  cuo: {
    id: 'cuo',
    name: 'Copper(II) oxide',
    formula: 'CuO',
    type: 'oxide',
    color: '#1f2937',
    state: 'solid',
    description: 'Bột màu đen, không tan trong nước, tan trong acid tạo dung dịch màu xanh.',
  },
  co2: {
    id: 'co2',
    name: 'Khí carbon dioxide (thổi vào)',
    formula: 'CO2',
    type: 'oxide',
    color: 'rgba(226, 232, 240, 0.2)',
    state: 'gas',
    description: 'Oxide acid; làm vẩn đục nước vôi trong.',
  },
  // ── Khác ──
  h2o2: {
    id: 'h2o2',
    name: 'Hydrogen peroxide',
    formula: 'H2O2',
    type: 'neutral',
    color: 'rgba(224, 242, 254, 0.35)',
    state: 'liquid',
    description: 'Dung dịch nước oxy già, phân hủy chậm thành nước và khí oxygen.',
  },
  mno2: {
    id: 'mno2',
    name: 'Manganese dioxide',
    formula: 'MnO2',
    type: 'oxide',
    color: '#292524',
    state: 'solid',
    description: 'Bột màu đen, là chất xúc tác cho phản ứng phân hủy H2O2.',
  },
  ethanol: {
    id: 'ethanol',
    name: 'Ethylic alcohol',
    formula: 'C2H5OH',
    type: 'organic',
    color: 'rgba(241, 245, 249, 0.3)',
    state: 'liquid',
    description: 'Chất lỏng không màu, tan vô hạn trong nước.',
  },
  starch: {
    id: 'starch',
    name: 'Hồ tinh bột',
    formula: '(C6H10O5)n',
    type: 'organic',
    color: 'rgba(248, 250, 252, 0.55)',
    state: 'liquid',
    description: 'Dung dịch hồ tinh bột hơi đục, hóa xanh tím với iodine.',
  },
  eggwhite: {
    id: 'eggwhite',
    name: 'Lòng trắng trứng',
    formula: 'Protein',
    type: 'organic',
    color: 'rgba(254, 252, 232, 0.5)',
    state: 'liquid',
    description: 'Dung dịch protein, bị đông tụ khi đun nóng hoặc gặp acid, alcohol, muối kim loại nặng.',
  },
  oil: {
    id: 'oil',
    name: 'Dầu ăn',
    formula: 'Chất béo',
    type: 'organic',
    color: 'rgba(250, 204, 21, 0.55)',
    state: 'liquid',
    description: 'Chất béo lỏng, không tan trong nước, nhẹ hơn nước.',
  },
};

// ───────────── Reaction rules ─────────────
type Kind = 'gas' | 'precipitate' | 'displace' | 'dissolve' | 'indicator' | 'neutralize' | 'heat' | 'physical' | 'none';
type Base = Omit<ChemistryReactionResult, 'temperatureNote' | 'bubbleRate'>;
interface Rule {
  needs: ReagentId[];
  kind: Kind;
  r: Base;
  /** Overrides at a given temperature (fields and/or note). */
  at?: Partial<Record<LabTemperature, Partial<ChemistryReactionResult>>>;
  /** Only matches at these temperatures (e.g. egg white coagulating when heated). */
  onlyAt?: LabTemperature[];
}

const ACIDS = ['hcl', 'h2so4', 'ch3cooh'] as const;
const STRONG_ACIDS = ['hcl', 'h2so4'] as const;
const BASES = ['naoh', 'caoh2'] as const;
const NEUTRAL_SOLUTIONS = ['water', 'nacl', 'na2so4', 'bacl2', 'ethanol'] as const;
type Acid = (typeof ACIDS)[number];

const H2 = { gasReleased: 'H2', gasBubbles: true } as const;
const CO2 = { gasReleased: 'CO2', gasBubbles: true } as const;
const ACID_NAME: Record<Acid, string> = { hcl: 'hydrochloric acid', h2so4: 'sulfuric acid', ch3cooh: 'acetic acid' };

const rules: Rule[] = [];
const add = (needs: ReagentId[], kind: Kind, r: Base, extra: Omit<Rule, 'needs' | 'kind' | 'r'> = {}) =>
  rules.push({ needs, kind, r, ...extra });

// ── 1. Kim loại + acid → muối + H2 ──
const METAL_ACID: Record<string, Record<Acid, string | null>> = {
  mg: { hcl: 'Mg + 2HCl → MgCl2 + H2↑', h2so4: 'Mg + H2SO4 → MgSO4 + H2↑', ch3cooh: 'Mg + 2CH3COOH → (CH3COO)2Mg + H2↑' },
  al: { hcl: '2Al + 6HCl → 2AlCl3 + 3H2↑', h2so4: '2Al + 3H2SO4 → Al2(SO4)3 + 3H2↑', ch3cooh: '2Al + 6CH3COOH → 2(CH3COO)3Al + 3H2↑' },
  zinc: { hcl: 'Zn + 2HCl → ZnCl2 + H2↑', h2so4: 'Zn + H2SO4 → ZnSO4 + H2↑', ch3cooh: 'Zn + 2CH3COOH → (CH3COO)2Zn + H2↑' },
  iron: { hcl: 'Fe + 2HCl → FeCl2 + H2↑', h2so4: 'Fe + H2SO4 → FeSO4 + H2↑', ch3cooh: 'Fe + 2CH3COOH → (CH3COO)2Fe + H2↑' },
};
const METAL_PHENOMENON: Record<string, string> = {
  mg: 'Dải magnesium tan nhanh, sủi bọt khí H2 rất mạnh, ống nghiệm nóng lên.',
  al: 'Lúc đầu gần như không có hiện tượng (lớp oxide bảo vệ), sau đó lá nhôm tan dần và sủi bọt khí H2 mạnh.',
  zinc: 'Viên kẽm tan dần, bọt khí không màu H2 thoát ra nhanh và sủi bọt liên tục.',
  iron: 'Đinh sắt tan chậm, có bọt khí thoát ra, dung dịch dần chuyển sang màu lục nhạt của muối iron(II).',
};
const METAL_NAME: Record<string, string> = { mg: 'Magnesium', al: 'Aluminium', zinc: 'Zinc', iron: 'Iron' };
for (const metal of ['mg', 'al', 'zinc', 'iron'] as const) {
  for (const acid of ACIDS) {
    const weak = acid === 'ch3cooh';
    add([metal, acid], 'gas', {
      equation: METAL_ACID[metal][acid]!,
      wordEquation: `${METAL_NAME[metal]} + ${ACID_NAME[acid]} → Muối + Hydrogen`,
      solutionColor: metal === 'iron' ? 'rgba(187, 247, 208, 0.5)' : 'rgba(224, 242, 254, 0.5)',
      ...H2,
      phenomenon: weak
        ? 'Kim loại tan chậm, bọt khí H2 thoát ra ít và thưa hơn so với khi dùng HCl.'
        : METAL_PHENOMENON[metal],
      explanation: weak
        ? 'Acetic acid là acid yếu nhưng vẫn tác dụng với kim loại đứng trước H trong dãy hoạt động hóa học, giải phóng khí H2.'
        : `${METAL_NAME[metal]} đứng trước hydrogen trong dãy hoạt động hóa học nên đẩy được hydrogen ra khỏi ${ACID_NAME[acid]}, giải phóng khí H2.`,
    });
  }
}
for (const acid of STRONG_ACIDS) {
  add(['copper', acid], 'none', {
    equation: 'Cu + ' + (acid === 'hcl' ? 'HCl' : 'H2SO4 loãng') + ' → Không phản ứng',
    wordEquation: 'Đồng + acid loãng → Không phản ứng',
    solutionColor: 'rgba(224, 242, 254, 0.3)',
    noReaction: true,
    phenomenon: 'Mảnh đồng vẫn giữ nguyên màu đỏ, không có bọt khí, không có hiện tượng gì.',
    explanation: 'Trong dãy hoạt động hóa học, đồng (Cu) đứng sau hydrogen (H) nên không đẩy được hydrogen ra khỏi acid loãng.',
  }, {
    at: {
      hot: { temperatureNote: 'Đun nóng cũng không làm Cu tan trong acid loãng, vì Cu đứng sau H trong dãy hoạt động hóa học.' },
      cold: { temperatureNote: 'Khi làm lạnh, Cu vẫn không phản ứng với acid loãng.' },
    },
  });
}

// ── 2. Kim loại + dung dịch kiềm / nước ──
add(['al', 'naoh'], 'gas', {
  equation: '2Al + 2NaOH + 2H2O → 2NaAlO2 + 3H2↑',
  wordEquation: 'Aluminium + Sodium hydroxide + Nước → Sodium aluminate + Hydrogen',
  solutionColor: 'rgba(240, 253, 250, 0.5)',
  ...H2,
  phenomenon: 'Lá nhôm tan dần trong dung dịch kiềm, sủi bọt khí H2.',
  explanation: 'Dung dịch kiềm phá lớp oxide bảo vệ, sau đó nhôm tác dụng với nước trong dung dịch giải phóng H2. Vì vậy không nên đựng dung dịch kiềm trong đồ nhôm.',
});
add(['mg', 'water'], 'gas', {
  equation: 'Mg + 2H2O → Mg(OH)2 + H2↑ (khi đun nóng)',
  wordEquation: 'Magnesium + Nước → Magnesium hydroxide + Hydrogen',
  solutionColor: 'rgba(186, 230, 253, 0.3)',
  phenomenon: 'Ở nhiệt độ phòng hầu như không thấy hiện tượng: magnesium phản ứng với nước lạnh rất chậm.',
  explanation: 'Magnesium chỉ tác dụng rõ với nước nóng, tạo Mg(OH)2 và khí H2.',
}, {
  at: {
    hot: {
      ...H2,
      phenomenon: 'Có bọt khí H2 thoát ra từ bề mặt dải magnesium.',
      temperatureNote: 'Khi đun nóng, magnesium phản ứng với nước rõ rệt hơn và sủi bọt khí; nếu nhỏ thêm phenolphthalein, dung dịch hóa hồng nhạt do tạo Mg(OH)2.',
    },
    cold: { temperatureNote: 'Khi làm lạnh, magnesium gần như không phản ứng với nước.' },
  },
});

// ── 3. Kim loại + dung dịch muối (dãy hoạt động hóa học) ──
const COPPER_DEPOSIT = { precipitateColor: '#b45309', precipitateName: 'Cu màu đỏ' };
const SILVER_DEPOSIT = { precipitateColor: '#cbd5e1', precipitateName: 'Ag màu xám bạc' };
const DISPLACE_CU: [ReagentId, string, string][] = [
  ['iron', 'Fe + CuSO4 → FeSO4 + Cu', 'Đinh sắt'],
  ['zinc', 'Zn + CuSO4 → ZnSO4 + Cu', 'Viên kẽm'],
  ['mg', 'Mg + CuSO4 → MgSO4 + Cu', 'Dải magnesium'],
  ['al', '2Al + 3CuSO4 → Al2(SO4)3 + 3Cu', 'Lá nhôm'],
];
for (const [metal, equation, label] of DISPLACE_CU) {
  add([metal, 'cuso4'], 'displace', {
    equation,
    wordEquation: `${METAL_NAME[metal]} + Copper(II) sulfate → Muối + Copper`,
    solutionColor: 'rgba(147, 197, 253, 0.35)',
    ...COPPER_DEPOSIT,
    phenomenon: `${label} được phủ một lớp kim loại màu đỏ (Cu), màu xanh lam của dung dịch nhạt dần.`,
    explanation: `${METAL_NAME[metal]} hoạt động mạnh hơn Cu trong dãy hoạt động hóa học nên đẩy Cu ra khỏi dung dịch muối.`,
  });
}
const DISPLACE_AG: [ReagentId, string][] = [
  ['copper', 'Cu + 2AgNO3 → Cu(NO3)2 + 2Ag'],
  ['iron', 'Fe + 2AgNO3 → Fe(NO3)2 + 2Ag'],
  ['zinc', 'Zn + 2AgNO3 → Zn(NO3)2 + 2Ag'],
  ['mg', 'Mg + 2AgNO3 → Mg(NO3)2 + 2Ag'],
  ['al', 'Al + 3AgNO3 → Al(NO3)3 + 3Ag'],
];
for (const [metal, equation] of DISPLACE_AG) {
  const cu = metal === 'copper';
  add([metal, 'agno3'], 'displace', {
    equation,
    wordEquation: `${cu ? 'Copper' : METAL_NAME[metal]} + Silver nitrate → Muối + Silver`,
    solutionColor: cu ? 'rgba(59, 130, 246, 0.45)' : 'rgba(241, 245, 249, 0.4)',
    ...SILVER_DEPOSIT,
    phenomenon: cu
      ? 'Mảnh đồng được phủ lớp bạc màu xám trắng, dung dịch không màu chuyển dần sang màu xanh lam.'
      : 'Bề mặt kim loại được phủ một lớp bạc (Ag) màu xám trắng.',
    explanation: `${cu ? 'Cu' : METAL_NAME[metal]} đứng trước Ag trong dãy hoạt động hóa học nên đẩy được Ag ra khỏi dung dịch muối.`,
  });
}

// ── 4. Muối carbonate + acid → CO2 ──
const CARBONATE_ACID: Record<'caco3' | 'na2co3', Record<Acid, string>> = {
  caco3: {
    hcl: 'CaCO3 + 2HCl → CaCl2 + H2O + CO2↑',
    h2so4: 'CaCO3 + H2SO4 → CaSO4 + H2O + CO2↑',
    ch3cooh: 'CaCO3 + 2CH3COOH → (CH3COO)2Ca + H2O + CO2↑',
  },
  na2co3: {
    hcl: 'Na2CO3 + 2HCl → 2NaCl + H2O + CO2↑',
    h2so4: 'Na2CO3 + H2SO4 → Na2SO4 + H2O + CO2↑',
    ch3cooh: 'Na2CO3 + 2CH3COOH → 2CH3COONa + H2O + CO2↑',
  },
};
for (const salt of ['caco3', 'na2co3'] as const) {
  for (const acid of ACIDS) {
    const gypsum = salt === 'caco3' && acid === 'h2so4';
    add([salt, acid], 'gas', {
      equation: CARBONATE_ACID[salt][acid],
      wordEquation: `${salt === 'caco3' ? 'Calcium carbonate' : 'Sodium carbonate'} + ${ACID_NAME[acid]} → Muối + Nước + Carbon dioxide`,
      solutionColor: 'rgba(241, 245, 249, 0.5)',
      ...CO2,
      phenomenon: gypsum
        ? 'Đá vôi sủi bọt khí CO2, nhưng sau một lúc bọt khí yếu dần.'
        : salt === 'caco3'
          ? 'Đá vôi sủi bọt khí CO2 và tan dần trong dung dịch.'
          : 'Sủi bọt khí CO2 mạnh ngay khi trộn hai dung dịch.',
      explanation: gypsum
        ? 'Calcium sulfate ít tan, bám lên bề mặt đá vôi và ngăn acid tiếp xúc, nên phản ứng chậm dần rồi gần như dừng lại.'
        : 'Acid tác dụng với muối carbonate tạo ra carbonic acid (H2CO3) không bền, bị phân hủy ngay thành nước và khí CO2.',
    });
  }
}

// ── 5. Kết tủa ──
const ppt = (needs: ReagentId[], equation: string, wordEquation: string, color: string, name: string, phenomenon: string, explanation: string, solutionColor = 'rgba(255, 255, 255, 0.6)', extra: Omit<Rule, 'needs' | 'kind' | 'r'> = {}) =>
  add(needs, 'precipitate', { equation, wordEquation, solutionColor, precipitateColor: color, precipitateName: name, phenomenon, explanation }, extra);

ppt(['bacl2', 'h2so4'], 'BaCl2 + H2SO4 → BaSO4↓ + 2HCl', 'Barium chloride + Sulfuric acid → Barium sulfate↓ + Hydrochloric acid', '#ffffff', 'BaSO4',
  'Xuất hiện kết tủa trắng lắng xuống đáy ống nghiệm, không tan trong acid dư.',
  'Ion barium kết hợp với gốc sulfate tạo BaSO4 hầu như không tan. Đây là cách nhận biết gốc sulfate.');
ppt(['bacl2', 'na2so4'], 'BaCl2 + Na2SO4 → BaSO4↓ + 2NaCl', 'Barium chloride + Sodium sulfate → Barium sulfate↓ + Sodium chloride', '#ffffff', 'BaSO4',
  'Xuất hiện kết tủa trắng BaSO4. Nếu cân trước và sau phản ứng, khối lượng không đổi.',
  'Phản ứng trao đổi tạo chất không tan. Thí nghiệm này thường dùng để minh họa định luật bảo toàn khối lượng.');
ppt(['bacl2', 'cuso4'], 'BaCl2 + CuSO4 → BaSO4↓ + CuCl2', 'Barium chloride + Copper(II) sulfate → Barium sulfate↓ + Copper(II) chloride', '#ffffff', 'BaSO4',
  'Xuất hiện kết tủa trắng, dung dịch phía trên vẫn có màu xanh.', 'Gốc sulfate trong CuSO4 kết hợp với barium tạo kết tủa BaSO4.', 'rgba(96, 165, 250, 0.45)');
ppt(['bacl2', 'na2co3'], 'BaCl2 + Na2CO3 → BaCO3↓ + 2NaCl', 'Barium chloride + Sodium carbonate → Barium carbonate↓ + Sodium chloride', '#f8fafc', 'BaCO3',
  'Xuất hiện kết tủa trắng BaCO3.', 'Hai muối tan trao đổi với nhau tạo muối BaCO3 không tan.');
ppt(['bacl2', 'agno3'], 'BaCl2 + 2AgNO3 → 2AgCl↓ + Ba(NO3)2', 'Barium chloride + Silver nitrate → Silver chloride↓ + Barium nitrate', '#f8fafc', 'AgCl',
  'Xuất hiện kết tủa trắng AgCl.', 'Gốc chloride kết hợp với ion bạc tạo AgCl không tan.');
ppt(['nacl', 'agno3'], 'NaCl + AgNO3 → AgCl↓ + NaNO3', 'Sodium chloride + Silver nitrate → Silver chloride↓ + Sodium nitrate', '#f8fafc', 'AgCl',
  'Xuất hiện kết tủa trắng AgCl.', 'Đây là cách nhận biết gốc chloride: AgNO3 tạo kết tủa trắng AgCl không tan.');
ppt(['hcl', 'agno3'], 'HCl + AgNO3 → AgCl↓ + HNO3', 'Hydrochloric acid + Silver nitrate → Silver chloride↓ + Nitric acid', '#f8fafc', 'AgCl',
  'Xuất hiện kết tủa trắng AgCl, không tan trong acid.', 'Gốc chloride của HCl kết hợp với ion bạc tạo AgCl không tan.');
ppt(['na2co3', 'agno3'], 'Na2CO3 + 2AgNO3 → Ag2CO3↓ + 2NaNO3', 'Sodium carbonate + Silver nitrate → Silver carbonate↓ + Sodium nitrate', '#fef9c3', 'Ag2CO3',
  'Xuất hiện kết tủa màu trắng ngà (hơi vàng).', 'Muối Ag2CO3 không tan nên tách ra thành kết tủa.');
ppt(['na2co3', 'cuso4'], 'CuSO4 + Na2CO3 → CuCO3↓ + Na2SO4', 'Copper(II) sulfate + Sodium carbonate → Copper(II) carbonate↓ + Sodium sulfate', '#5eead4', 'muối carbonate của đồng',
  'Xuất hiện kết tủa màu xanh, màu xanh lam của dung dịch nhạt dần.', 'Phản ứng trao đổi tạo muối carbonate của đồng không tan (ở THCS viết gọn là CuCO3).', 'rgba(147, 197, 253, 0.35)');
ppt(['caoh2', 'na2co3'], 'Ca(OH)2 + Na2CO3 → CaCO3↓ + 2NaOH', 'Calcium hydroxide + Sodium carbonate → Calcium carbonate↓ + Sodium hydroxide', '#f1f5f9', 'CaCO3',
  'Xuất hiện kết tủa trắng CaCO3.', 'Base tác dụng với muối tạo base mới và muối mới không tan.');
ppt(['caoh2', 'co2'], 'CO2 + Ca(OH)2 → CaCO3↓ + H2O', 'Carbon dioxide + Calcium hydroxide → Calcium carbonate↓ + Nước', '#f1f5f9', 'CaCO3',
  'Nước vôi trong bị vẩn đục (xuất hiện kết tủa trắng).', 'Oxide acid CO2 tác dụng với dung dịch base tạo muối CaCO3 không tan. Đây là cách nhận biết khí CO2.', 'rgba(241, 245, 249, 0.7)');
const CUOH2_HOT = {
  hot: {
    precipitateColor: '#111827',
    precipitateName: 'CuO màu đen',
    temperatureNote: 'Khi đun nóng, kết tủa Cu(OH)2 xanh lam bị nhiệt phân thành CuO màu đen và nước.',
  },
};
ppt(['naoh', 'cuso4'], 'CuSO4 + 2NaOH → Cu(OH)2↓ + Na2SO4', 'Copper(II) sulfate + Sodium hydroxide → Copper(II) hydroxide↓ + Sodium sulfate', '#2563eb', 'Cu(OH)2 xanh lam',
  'Xuất hiện kết tủa màu xanh lam, dung dịch nhạt màu dần.', 'Base tác dụng với dung dịch muối tạo base không tan Cu(OH)2.', 'rgba(147, 197, 253, 0.35)', { at: CUOH2_HOT });
ppt(['caoh2', 'cuso4'], 'CuSO4 + Ca(OH)2 → Cu(OH)2↓ + CaSO4', 'Copper(II) sulfate + Calcium hydroxide → Copper(II) hydroxide↓ + Calcium sulfate', '#2563eb', 'Cu(OH)2 xanh lam',
  'Xuất hiện kết tủa màu xanh lam.', 'Base tác dụng với dung dịch muối tạo base không tan Cu(OH)2.', 'rgba(147, 197, 253, 0.35)', { at: CUOH2_HOT });
ppt(['naoh', 'agno3'], '2AgNO3 + 2NaOH → Ag2O↓ + 2NaNO3 + H2O', 'Silver nitrate + Sodium hydroxide → Silver oxide↓ + Sodium nitrate + Nước', '#3f2a1d', 'Ag2O nâu đen',
  'Xuất hiện kết tủa màu nâu đen.', 'AgOH tạo thành không bền, bị phân hủy ngay thành Ag2O màu nâu đen.');
ppt(['caoh2', 'agno3'], '2AgNO3 + Ca(OH)2 → Ag2O↓ + Ca(NO3)2 + H2O', 'Silver nitrate + Calcium hydroxide → Silver oxide↓ + Calcium nitrate + Nước', '#3f2a1d', 'Ag2O nâu đen',
  'Xuất hiện kết tủa màu nâu đen.', 'AgOH tạo thành không bền, bị phân hủy ngay thành Ag2O màu nâu đen.');

ppt(['cao', 'cuso4'], 'CaO + H2O → Ca(OH)2; Ca(OH)2 + CuSO4 → Cu(OH)2↓ + CaSO4', 'Vôi sống + Copper(II) sulfate → Copper(II) hydroxide↓', '#2563eb', 'Cu(OH)2 xanh lam',
  'Ống nghiệm nóng lên, xuất hiện kết tủa xanh lam.', 'CaO tác dụng với nước trong dung dịch tạo Ca(OH)2 (tỏa nhiệt); Ca(OH)2 tác dụng với CuSO4 tạo kết tủa Cu(OH)2.', 'rgba(147, 197, 253, 0.35)', { at: CUOH2_HOT });
ppt(['cao', 'na2co3'], 'CaO + H2O → Ca(OH)2; Ca(OH)2 + Na2CO3 → CaCO3↓ + 2NaOH', 'Vôi sống + Sodium carbonate → Calcium carbonate↓', '#f1f5f9', 'CaCO3',
  'Ống nghiệm nóng lên, xuất hiện kết tủa trắng.', 'CaO tác dụng với nước trong dung dịch tạo Ca(OH)2 (tỏa nhiệt); Ca(OH)2 tác dụng với Na2CO3 tạo kết tủa CaCO3.');
ppt(['cao', 'agno3'], 'CaO + H2O → Ca(OH)2; Ca(OH)2 + 2AgNO3 → Ag2O↓ + Ca(NO3)2 + H2O', 'Vôi sống + Silver nitrate → Silver oxide↓', '#3f2a1d', 'Ag2O nâu đen',
  'Ống nghiệm nóng lên, xuất hiện kết tủa nâu đen.', 'CaO tác dụng với nước trong dung dịch tạo base Ca(OH)2; base này tạo với AgNO3 kết tủa Ag2O màu nâu đen.');

// ── 6. Oxide ──
const CUO_ACID: Record<Acid, string> = {
  hcl: 'CuO + 2HCl → CuCl2 + H2O',
  h2so4: 'CuO + H2SO4 → CuSO4 + H2O',
  ch3cooh: 'CuO + 2CH3COOH → (CH3COO)2Cu + H2O',
};
for (const acid of ACIDS) {
  add(['cuo', acid], 'dissolve', {
    equation: CUO_ACID[acid],
    wordEquation: `Copper(II) oxide + ${ACID_NAME[acid]} → Muối copper(II) + Nước`,
    solutionColor: acid === 'hcl' ? 'rgba(45, 212, 191, 0.45)' : 'rgba(59, 130, 246, 0.45)',
    phenomenon: 'Bột CuO màu đen tan rất chậm, dung dịch chuyển dần sang màu xanh.',
    explanation: 'Oxide base tác dụng với acid tạo muối và nước; muối copper(II) tan tạo dung dịch màu xanh. Trong phòng thí nghiệm thường đun nhẹ để phản ứng nhanh hơn.',
  }, {
    at: {
      hot: {
        phenomenon: 'Bột CuO màu đen tan nhanh, dung dịch chuyển sang màu xanh rõ rệt.',
        temperatureNote: 'Đun nóng làm CuO tan nhanh hơn hẳn; đó là lí do SGK hướng dẫn đun nhẹ ống nghiệm.',
      },
      cold: { temperatureNote: 'Khi làm lạnh, CuO tan rất chậm, gần như chưa thấy dung dịch đổi màu.' },
    },
  });
}
const CAO_ACID: Record<Acid, string> = {
  hcl: 'CaO + 2HCl → CaCl2 + H2O',
  h2so4: 'CaO + H2SO4 → CaSO4 + H2O',
  ch3cooh: 'CaO + 2CH3COOH → (CH3COO)2Ca + H2O',
};
for (const acid of ACIDS) {
  add(['cao', acid], 'heat', {
    equation: CAO_ACID[acid],
    wordEquation: `Calcium oxide + ${ACID_NAME[acid]} → Muối calcium + Nước`,
    solutionColor: 'rgba(241, 245, 249, 0.5)',
    phenomenon: acid === 'h2so4'
      ? 'Vôi sống tan một phần, dung dịch nóng lên và có thể hơi vẩn đục (CaSO4 ít tan).'
      : 'Vôi sống tan dần, dung dịch nóng lên.',
    explanation: 'Oxide base tác dụng với acid tạo muối và nước, phản ứng tỏa nhiệt.',
  });
}
add(['cao', 'water'], 'heat', {
  equation: 'CaO + H2O → Ca(OH)2',
  wordEquation: 'Calcium oxide + Nước → Calcium hydroxide',
  solutionColor: 'rgba(248, 250, 252, 0.6)',
  phenomenon: 'Vôi sống tan ra, tỏa nhiều nhiệt (ống nghiệm nóng lên), tạo chất lỏng trắng đục.',
  explanation: 'CaO là oxide base, tác dụng với nước tạo base Ca(OH)2. Đây là phản ứng tôi vôi.',
});
add(['co2', 'naoh'], 'none', {
  equation: 'CO2 + 2NaOH → Na2CO3 + H2O',
  wordEquation: 'Carbon dioxide + Sodium hydroxide → Sodium carbonate + Nước',
  solutionColor: 'rgba(240, 253, 250, 0.4)',
  phenomenon: 'Không thấy hiện tượng gì, dù phản ứng có xảy ra.',
  explanation: 'Oxide acid CO2 tác dụng với dung dịch base tạo muối tan Na2CO3, nên không có kết tủa. Muốn nhận biết CO2 phải dùng nước vôi trong.',
});
add(['h2o2', 'cuo'], 'gas', {
  equation: '2H2O2 → 2H2O + O2↑ (xúc tác CuO)',
  wordEquation: 'Hydrogen peroxide → Nước + Oxygen',
  solutionColor: 'rgba(224, 242, 254, 0.4)',
  gasReleased: 'O2',
  gasBubbles: true,
  phenomenon: 'Có bọt khí oxygen thoát ra từ bề mặt bột CuO, chậm hơn so với khi dùng MnO2.',
  explanation: 'CuO cũng là chất xúc tác cho phản ứng phân hủy H2O2 nhưng kém hiệu quả hơn MnO2; sau phản ứng CuO vẫn còn nguyên.',
});
add(['h2o2', 'mno2'], 'gas', {
  equation: '2H2O2 → 2H2O + O2↑ (xúc tác MnO2)',
  wordEquation: 'Hydrogen peroxide → Nước + Oxygen',
  solutionColor: 'rgba(224, 242, 254, 0.4)',
  gasReleased: 'O2',
  gasBubbles: true,
  phenomenon: 'Sủi bọt khí oxygen rất mạnh ngay khi cho bột MnO2 vào. Que đóm còn tàn đỏ đưa vào miệng ống bùng cháy.',
  explanation: 'MnO2 là chất xúc tác: làm phản ứng phân hủy H2O2 xảy ra nhanh hơn nhưng không bị mất đi sau phản ứng.',
});

// ── 7. Trung hòa ──
const NEUTRALIZE: Record<Acid, Record<(typeof BASES)[number], string>> = {
  hcl: { naoh: 'HCl + NaOH → NaCl + H2O', caoh2: '2HCl + Ca(OH)2 → CaCl2 + 2H2O' },
  h2so4: { naoh: 'H2SO4 + 2NaOH → Na2SO4 + 2H2O', caoh2: 'H2SO4 + Ca(OH)2 → CaSO4 + 2H2O' },
  ch3cooh: { naoh: 'CH3COOH + NaOH → CH3COONa + H2O', caoh2: '2CH3COOH + Ca(OH)2 → (CH3COO)2Ca + 2H2O' },
};

// ── 8. Hữu cơ ──
add(['starch', 'iodine'], 'indicator', {
  equation: 'Hồ tinh bột + Iodine → Màu xanh tím',
  wordEquation: 'Tinh bột + Iodine → Hợp chất màu xanh tím',
  solutionColor: '#4c1d95',
  phenomenon: 'Dung dịch chuyển ngay sang màu xanh tím đậm.',
  explanation: 'Iodine tạo với tinh bột một hợp chất màu xanh tím. Đây là cách nhận biết tinh bột.',
}, {
  at: {
    hot: {
      solutionColor: 'rgba(254, 243, 199, 0.5)',
      phenomenon: 'Khi đun nóng, màu xanh tím biến mất; để nguội, màu xanh tím xuất hiện trở lại.',
      temperatureNote: 'Nhiệt độ cao làm hợp chất màu xanh tím bị phá vỡ tạm thời; khi nguội nó tạo lại.',
    },
    cold: { temperatureNote: 'Khi làm lạnh, màu xanh tím vẫn xuất hiện rõ.' },
  },
});
for (const base of BASES) add(['iodine', base], 'indicator', {
  equation: `I2 + ${REAGENTS[base].formula} → Mất màu`,
  wordEquation: `Iodine + ${REAGENTS[base].name} → Dung dịch mất màu`,
  solutionColor: 'rgba(240, 253, 250, 0.4)',
  phenomenon: 'Màu vàng nâu của iodine nhạt dần rồi mất màu.',
  explanation: 'Iodine tác dụng với dung dịch kiềm tạo các muối không màu.',
});
const COAGULANTS: [ReagentId, string][] = [
  ['hcl', 'acid'], ['h2so4', 'acid'], ['ch3cooh', 'acid'],
  ['ethanol', 'ethylic alcohol'], ['cuso4', 'muối kim loại nặng (copper)'], ['agno3', 'muối kim loại nặng (silver)'],
];
for (const [agent, label] of COAGULANTS) {
  add(['eggwhite', agent], 'precipitate', {
    equation: `Protein + ${label} → Protein đông tụ`,
    wordEquation: 'Lòng trắng trứng → Kết tủa (đông tụ)',
    solutionColor: 'rgba(254, 252, 232, 0.6)',
    precipitateColor: '#ffffff',
    precipitateName: 'protein đông tụ',
    phenomenon: 'Xuất hiện kết tủa trắng (lòng trắng trứng bị đông tụ).',
    explanation: `Protein bị đông tụ khi gặp ${label}. Protein đã đông tụ không tan lại trong nước.`,
  });
}
add(['oil', 'naoh'], 'physical', {
  equation: 'Chất béo + NaOH → Tách lớp (chưa đun)',
  wordEquation: 'Dầu ăn + Sodium hydroxide → Chưa phản ứng rõ ở nhiệt độ phòng',
  solutionColor: 'rgba(240, 253, 250, 0.4)',
  phenomenon: 'Dầu ăn nổi lên trên thành lớp riêng, chưa thấy phản ứng.',
  explanation: 'Chất béo phản ứng với dung dịch kiềm rất chậm ở nhiệt độ phòng; cần đun nóng.',
}, {
  at: {
    hot: {
      equation: '(RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3',
      wordEquation: 'Chất béo + Sodium hydroxide → Xà phòng + Glycerol',
      phenomenon: 'Đun nóng một thời gian, lớp dầu tan dần, hỗn hợp trở nên đồng nhất (tạo xà phòng).',
      explanation: 'Phản ứng xà phòng hóa: chất béo tác dụng với dung dịch kiềm khi đun nóng tạo muối của acid béo (xà phòng) và glycerol.',
      temperatureNote: 'Phản ứng xà phòng hóa cần đun nóng; ở nhiệt độ phòng hầu như không xảy ra.',
    },
  },
});
add(['ethanol', 'water'], 'physical', {
  equation: 'C2H5OH + H2O → Hỗn hợp đồng nhất',
  wordEquation: 'Ethylic alcohol tan vô hạn trong nước',
  solutionColor: 'rgba(224, 242, 254, 0.3)',
  phenomenon: 'Hai chất lỏng trộn lẫn hoàn toàn, không tách lớp.',
  explanation: 'Ethylic alcohol tan vô hạn trong nước. Đây là hiện tượng vật lí, không tạo chất mới.',
});

// ── 9. Chất chỉ thị (sau các phản ứng: phản ứng khác được ưu tiên hiển thị) ──
const LITMUS_RED = {
  solutionColor: '#ef4444',
  phenomenon: 'Dung dịch quỳ tím chuyển từ màu tím sang màu đỏ.',
  explanation: 'Dung dịch acid làm quỳ tím chuyển màu đỏ.',
};
const LITMUS_BLUE = {
  solutionColor: '#0ea5e9',
  phenomenon: 'Dung dịch quỳ tím đổi màu từ tím sang màu xanh.',
  explanation: 'Dung dịch base làm quỳ tím chuyển màu xanh.',
};
const PP_PINK = {
  solutionColor: '#f43f5e',
  phenomenon: 'Dung dịch không màu chuyển sang màu hồng.',
  explanation: 'Phenolphthalein chuyển màu hồng trong môi trường base.',
};
const BASIC: [ReagentId, string, string][] = [
  ['naoh', 'Sodium hydroxide', ''],
  ['caoh2', 'Nước vôi trong', ''],
  ['na2co3', 'Sodium carbonate', ' Dung dịch Na2CO3 có môi trường base nên cũng làm đổi màu chất chỉ thị.'],
  ['cao', 'Vôi sống', ' CaO tác dụng với nước trong dung dịch tạo base Ca(OH)2 và tỏa nhiệt.'],
];
for (const acid of ACIDS) {
  add([acid, 'litmus'], 'indicator', {
    equation: 'Acid + Quỳ tím → Màu đỏ',
    wordEquation: `${ACID_NAME[acid]} + Quỳ tím → Hóa đỏ`,
    ...LITMUS_RED,
    explanation: acid === 'ch3cooh' ? 'Acetic acid là acid (dù yếu) nên vẫn làm quỳ tím hóa đỏ.' : LITMUS_RED.explanation,
  });
  add([acid, 'phenol'], 'indicator', {
    equation: 'Acid + Phenolphthalein → Không màu',
    wordEquation: `${ACID_NAME[acid]} + Phenolphthalein → Không đổi màu`,
    solutionColor: 'rgba(255, 255, 255, 0.3)',
    phenomenon: 'Dung dịch vẫn không màu.',
    explanation: 'Phenolphthalein không đổi màu trong môi trường acid hoặc trung tính.',
  });
}
for (const [base, name, more] of BASIC) {
  add([base, 'litmus'], 'indicator', { equation: `${REAGENTS[base].formula} + Quỳ tím → Màu xanh`, wordEquation: `${name} + Quỳ tím → Hóa xanh`, ...LITMUS_BLUE, explanation: LITMUS_BLUE.explanation + more });
  add([base, 'phenol'], 'indicator', { equation: `${REAGENTS[base].formula} + Phenolphthalein → Màu hồng`, wordEquation: `${name} + Phenolphthalein → Hóa hồng`, ...PP_PINK, explanation: PP_PINK.explanation + more });
}
add(['cuso4', 'litmus'], 'indicator', {
  equation: 'CuSO4 + Quỳ tím → Hơi đỏ',
  wordEquation: 'Copper(II) sulfate + Quỳ tím → Hóa đỏ nhạt',
  solutionColor: '#c084fc',
  phenomenon: 'Quỳ tím chuyển sang màu đỏ nhạt, lẫn với màu xanh của dung dịch CuSO4.',
  explanation: 'Dung dịch CuSO4 có môi trường acid yếu nên làm quỳ tím hơi đỏ.',
});
add(['co2', 'litmus'], 'indicator', {
  equation: 'CO2 + H2O ⇌ H2CO3 → Quỳ hồng nhạt',
  wordEquation: 'Carbon dioxide + Quỳ tím → Hóa hồng nhạt',
  solutionColor: '#f472b6',
  phenomenon: 'Dung dịch quỳ tím chuyển sang màu hồng nhạt (đỏ nhạt).',
  explanation: 'CO2 là oxide acid, tan trong nước tạo carbonic acid rất yếu nên quỳ tím chỉ chuyển hồng nhạt.',
});
for (const neutral of NEUTRAL_SOLUTIONS) {
  add([neutral, 'litmus'], 'indicator', {
    equation: `${REAGENTS[neutral].formula} + Quỳ tím → Giữ nguyên màu tím`,
    wordEquation: `${REAGENTS[neutral].name} + Quỳ tím → Không đổi màu`,
    solutionColor: '#8b5cf6',
    phenomenon: 'Dung dịch giữ nguyên màu tím, không đổi màu.',
    explanation: 'Dung dịch có môi trường trung tính nên quỳ tím không đổi màu.',
  });
  add([neutral, 'phenol'], 'indicator', {
    equation: `${REAGENTS[neutral].formula} + Phenolphthalein → Không màu`,
    wordEquation: `${REAGENTS[neutral].name} + Phenolphthalein → Không đổi màu`,
    solutionColor: 'rgba(255, 255, 255, 0.3)',
    phenomenon: 'Dung dịch vẫn không màu.',
    explanation: 'Phenolphthalein không đổi màu trong môi trường trung tính.',
  });
}

// ── 10. Trung hòa (không có chỉ thị thì không thấy đổi màu) ──
for (const acid of ACIDS) {
  for (const base of BASES) {
    add([acid, base], 'neutralize', {
      equation: NEUTRALIZE[acid][base],
      wordEquation: `${ACID_NAME[acid]} + ${REAGENTS[base].name} → Muối + Nước`,
      solutionColor: 'rgba(240, 249, 255, 0.3)',
      phenomenon: acid === 'h2so4' && base === 'caoh2'
        ? 'Dung dịch ấm lên và có thể hơi vẩn đục (CaSO4 ít tan). Muốn thấy rõ phản ứng, hãy thêm quỳ tím hoặc phenolphthalein.'
        : 'Dung dịch vẫn trong suốt, hơi ấm lên. Muốn thấy rõ phản ứng, hãy thêm quỳ tím hoặc phenolphthalein.',
      explanation: 'Phản ứng trung hòa: acid tác dụng với base tạo thành muối và nước.',
    });
  }
}

// ── 11. Dầu ăn không tan trong dung dịch nước ──
for (const id of Object.keys(REAGENTS) as ReagentId[]) {
  const r = REAGENTS[id];
  if (id === 'oil' || r.state !== 'liquid' || id === 'ethanol') continue;
  add(['oil', id], 'physical', {
    equation: 'Dầu ăn + dung dịch nước → Tách lớp',
    wordEquation: 'Dầu ăn không tan trong nước',
    solutionColor: '',
    phenomenon: 'Dầu ăn không tan, nổi lên trên tạo thành một lớp riêng.',
    explanation: 'Chất béo không tan trong nước và nhẹ hơn nước. Đây là hiện tượng vật lí.',
  });
}

// ── 12. Vôi sống gặp bất kì dung dịch nước nào: CaO + H2O → Ca(OH)2, tỏa nhiệt ──
for (const id of Object.keys(REAGENTS) as ReagentId[]) {
  if (id === 'cao' || REAGENTS[id].state !== 'liquid' || id === 'ethanol' || id === 'oil') continue;
  add(['cao', id], 'heat', {
    equation: 'CaO + H2O → Ca(OH)2',
    wordEquation: 'Calcium oxide + Nước (trong dung dịch) → Calcium hydroxide',
    solutionColor: 'rgba(248, 250, 252, 0.6)',
    phenomenon: 'Vôi sống tan ra trong dung dịch, ống nghiệm nóng lên, dung dịch hơi đục.',
    explanation: 'CaO tác dụng với nước có trong dung dịch tạo Ca(OH)2 và tỏa nhiều nhiệt.',
  });
}

// ── 13. Một chất, chỉ có hiện tượng khi đổi nhiệt độ ──
add(['eggwhite'], 'precipitate', {
  equation: 'Protein → Protein đông tụ (đun nóng)',
  wordEquation: 'Lòng trắng trứng đông tụ khi đun nóng',
  solutionColor: 'rgba(254, 252, 232, 0.6)',
  precipitateColor: '#ffffff',
  precipitateName: 'protein đông tụ',
  phenomenon: 'Lòng trắng trứng đông tụ thành khối màu trắng.',
  explanation: 'Protein bị đông tụ khi đun nóng; khi đã đông tụ thì không tan lại trong nước, kể cả khi để nguội.',
}, { onlyAt: ['hot'], at: { hot: { temperatureNote: 'Đun nóng làm protein đông tụ. Ở nhiệt độ phòng hay khi làm lạnh, lòng trắng trứng vẫn là dung dịch.' } } });
add(['h2o2'], 'gas', {
  equation: '2H2O2 → 2H2O + O2↑',
  wordEquation: 'Hydrogen peroxide → Nước + Oxygen',
  solutionColor: 'rgba(224, 242, 254, 0.4)',
  gasReleased: 'O2',
  gasBubbles: true,
  phenomenon: 'Có vài bọt khí nhỏ thoát ra.',
  explanation: 'H2O2 tự phân hủy chậm; đun nóng làm phản ứng nhanh hơn một chút, còn MnO2 làm phản ứng nhanh hơn rất nhiều.',
}, { onlyAt: ['hot'], at: { hot: { bubbleRate: 0.5, temperatureNote: 'Nhiệt độ cao làm H2O2 phân hủy nhanh hơn, nhưng vẫn chậm hơn nhiều so với khi có chất xúc tác MnO2.' } } });

// ───────────── Temperature notes by kind ─────────────
function defaultNote(kind: Kind, hot: boolean, r: Base): string | undefined {
  switch (kind) {
    case 'gas':
      return hot
        ? 'Khi đun nóng, phản ứng xảy ra nhanh hơn: bọt khí thoát ra nhiều và mạnh hơn. Nhiệt độ càng cao, phản ứng càng nhanh.'
        : 'Khi làm lạnh, phản ứng xảy ra chậm hơn: bọt khí ít và thưa hơn. Nhiệt độ càng thấp, phản ứng càng chậm.';
    case 'displace':
      return hot
        ? 'Khi đun nóng, kim loại mới bám lên nhanh hơn: phản ứng xảy ra nhanh hơn.'
        : 'Khi làm lạnh, lớp kim loại mới xuất hiện chậm hơn: phản ứng xảy ra chậm hơn.';
    case 'dissolve':
      return hot ? 'Đun nóng làm chất rắn tan nhanh hơn.' : 'Khi làm lạnh, chất rắn tan chậm hơn.';
    case 'precipitate':
      return hot
        ? `Kết tủa ${r.precipitateName ?? ''} vẫn tạo thành và không tan khi đun nóng.`
        : `Kết tủa ${r.precipitateName ?? ''} vẫn tạo thành ngay cả khi làm lạnh.`;
    case 'indicator':
      return 'Màu chất chỉ thị không phụ thuộc vào việc ống nghiệm nóng hay lạnh, mà phụ thuộc môi trường acid, base hay trung tính.';
    case 'neutralize':
      return 'Phản ứng trung hòa vẫn xảy ra ngay lập tức dù ống nghiệm nóng hay lạnh; sản phẩm vẫn là muối và nước.';
    case 'heat':
      return 'Phản ứng vẫn xảy ra và tỏa nhiệt dù ống nghiệm nóng hay lạnh; khi đun nóng thì xảy ra nhanh hơn.';
    case 'physical':
      return 'Nhiệt độ không làm thay đổi hiện tượng này.';
    case 'none':
      return hot ? 'Đun nóng cũng không làm xuất hiện hiện tượng mới.' : 'Làm lạnh cũng không làm xuất hiện hiện tượng mới.';
  }
}

const NO_VISIBLE_CHANGE: ChemistryReactionResult = {
  equation: 'Không thấy hiện tượng đặc trưng',
  wordEquation: 'Không thấy hiện tượng đặc trưng',
  solutionColor: '',
  noReaction: true,
  phenomenon: 'Không thấy đổi màu, không sủi bọt khí, không có kết tủa.',
  explanation: 'Các chất này không phản ứng với nhau, hoặc có phản ứng nhưng không có dấu hiệu quan sát được trong điều kiện lớp học.',
};

/** All rules, in priority order (exported for tests). */
export const REACTION_RULES: readonly Rule[] = rules;

/**
 * What happens in the test tube at the chosen temperature.
 * The first rule whose reagents are all present wins; two or more reagents with no rule give "no visible change".
 */
export function evaluateReaction(reagents: ReagentId[], temperature: LabTemperature = 'room'): ChemistryReactionResult | null {
  const set = new Set(reagents);
  if (set.size === 0) return null;
  const rule = rules.find(
    (r) => r.needs.every((id) => set.has(id)) && (set.size > 1 || r.needs.length === 1) && (!r.onlyAt || r.onlyAt.includes(temperature))
  );
  if (!rule) return set.size >= 2 ? NO_VISIBLE_CHANGE : null;
  if (temperature === 'room') return { ...rule.r };
  const hot = temperature === 'hot';
  const override = rule.at?.[temperature] ?? {};
  const result: ChemistryReactionResult = {
    ...rule.r,
    temperatureNote: defaultNote(rule.kind, hot, rule.r),
    ...override,
  };
  if (result.gasBubbles && override.bubbleRate === undefined) {
    result.bubbleRate = rule.kind === 'gas' && rule.r.gasBubbles ? (hot ? 2 : 0.5) : 1;
  }
  return result;
}
