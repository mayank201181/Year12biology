/* Scene 5: A2.3 Viruses & rapid evolution [HL].
   Covers non-cellular obligate intracellular parasites & antibiotic failure, 3 IB viral case studies
   (Phage λ, SARS-CoV-2, HIV), lytic cycle + exponential burst math (1 × 100³ = 1,000,000),
   lysogenic cycle (prophage, repressor, stress excision), multiple convergent origins (progressive,
   regressive, virus-first), RNA polymerase / RT error rate (30,000 × 10⁻⁴ = 3.0), and influenza
   antigenic drift vs shift + HIV three-drug HAART (10⁻⁵ -> 10⁻¹⁵). */
scene('viruses', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('codon'); d.who('atp'); d.who('niche'); d.who('nina');

  // 1. Non-cellular Obligate Parasites & Antibiotic Failure ('noncell')
  const nonG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, nonG);
  T(nonG, 0, -184, '[HL] VIRUSES (20–300 nm) — NON-CELLULAR PARASITES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -146, width: 306, height: 248, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 3 }, nonG);
  T(nonG, -173, -110, '✓ WHAT VIRUSES HAVE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nonG, -308, -72, '• Fixed tiny size (**20–300 nm**)\n• **DNA OR RNA** (never both!)\n• Protein **capsid** built from\n  repeating **capsomeres**\n• Optional lipid envelope', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });
  E('rect', { x: 20, y: -146, width: 306, height: 248, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, nonG);
  T(nonG, 173, -110, '✗ WHAT VIRUSES LACK', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nonG, 38, -72, '• **NO peptidoglycan** wall\n• **NO 70S ribosomes**\n• **NO cytoplasm** or organelles\n• **NO independent metabolism**\n  or ATP production', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 30 });
  E('rect', { x: -326, y: 122, width: 652, height: 76, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, nonG);
  T(nonG, 0, 154, '**ANTIBIOTICS HAVE ZERO EFFECT ON VIRUSES!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nonG, 0, 184, 'Antibiotics target bacterial cell walls or 70S ribosomes that viruses lack.', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // 2. Showpiece: Three IB Viral Case Studies ('cases')
  const casG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -184, '[HL] THREE IB VIRAL CASE STUDIES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Card 1: Phage lambda
  E('rect', { x: -332, y: -148, width: 210, height: 344, rx: 16, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 3 }, casG);
  const ph = G(casG); tr(ph, -227, -64);
  E('polygon', { points: '0,-44 34,-24 34,14 0,34 -34,14 -34,-24', fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, ph);
  E('rect', { x: -8, y: 34, width: 16, height: 44, fill: '#93C5FD', stroke: '#3B82F6', 'stroke-width': 2 }, ph);
  E('path', { d: 'M-8,78 L-34,104 M8,78 L34,104 M-3,78 L-18,108 M3,78 L18,108', stroke: '#BAE6FD', 'stroke-width': 3 }, ph);
  T(casG, -227, 74, 'PHAGE λ', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(casG, -227, 102, 'Linear **dsDNA**\nNon-enveloped\nHead + tail fibres\nInfects E. coli', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  // Card 2: SARS-CoV-2
  E('rect', { x: -105, y: -148, width: 210, height: 344, rx: 16, fill: 'rgba(245,183,49,0.09)', stroke: '#F5B731', 'stroke-width': 3 }, casG);
  const cov = G(casG); tr(cov, 0, -44);
  E('circle', { r: 44, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 4 }, cov);
  E('path', { d: 'M-24,0 Q-12,-20 0,0 T24,0', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, cov);
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    E('line', { x1: Math.cos(a) * 44, y1: Math.sin(a) * 44, x2: Math.cos(a) * 60, y2: Math.sin(a) * 60, stroke: '#EF4444', 'stroke-width': 3.5 }, cov);
    E('circle', { cx: Math.cos(a) * 62, cy: Math.sin(a) * 62, r: 5.5, fill: '#EF4444' }, cov);
  }
  T(casG, 0, 74, 'SARS-CoV-2', { size: 20, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(casG, 0, 102, '**+ssRNA** (~30 kb)\nEnveloped + **Spike S**\nBinds **ACE2** receptor\nUses viral RdRp', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  // Card 3: HIV Retrovirus
  E('rect', { x: 122, y: -148, width: 210, height: 344, rx: 16, fill: 'rgba(240,106,138,0.10)', stroke: '#F06A8A', 'stroke-width': 3 }, casG);
  const hiv = G(casG); tr(hiv, 227, -44);
  E('circle', { r: 44, fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 4 }, hiv);
  E('polygon', { points: '-14,-28 14,-28 9,28 -9,28', fill: '#9D174D', stroke: '#F9A8D4', 'stroke-width': 2.5 }, hiv);
  E('path', { d: 'M-5,-18 Q0,0 -5,18 M5,-18 Q0,0 5,18', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, hiv);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    E('circle', { cx: Math.cos(a) * 50, cy: Math.sin(a) * 50, r: 5.5, fill: '#F472B6' }, hiv);
  }
  T(casG, 227, 74, 'HIV (Retrovirus)', { size: 19, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(casG, 227, 102, '**2× +ssRNA** + **gp120**\nInfects CD4⁺ T-cells\n**Reverse transcriptase**\n& **integrase** → provirus', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  // 3. Lytic Cycle + Burst Math ('lytic')
  const lytG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, lytG);
  T(lytG, 0, -184, '[HL] PHAGE λ — LYTIC CYCLE & EXPONENTIAL BURST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lSteps = [
    [-230, '1. ATTACH & INJECT', 'Tail fibres bind E. coli;\ndsDNA injected inside'],
    [0, '2. BIOSYNTHESIS', 'Host 70S ribosomes copy\nphage DNA & capsids'],
    [230, '3. ASSEMBLY & LYSIS', 'Phage **lysozyme** digests\nwall → host bursts!'],
  ];
  lSteps.forEach(([cx, head, body], i) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 158, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, lytG);
    T(lytG, cx, -100, head, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(lytG, cx, -58, body, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
    if (i < 2) arrow(lytG, cx + 104, -56, cx + 124, -56, { color: '#FFE45C', width: 4, head: 12 });
  });
  // Math box
  E('rect', { x: -326, y: 50, width: 652, height: 150, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, lytG);
  T(lytG, 0, 86, 'EXPONENTIAL LYTIC AMPLIFICATION:  N = N₀ × Bᵏ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lytG, 0, 126, 'N₀ = 1 phage · Burst size B = **100** · k = **3** cycles:', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8', font: FB });
  const burstNum = T(lytG, 0, 0, '1 × 100³  =  1,000,000 virions!', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  tr(burstNum, 0, 174);

  // 4. Lysogenic Cycle & Stress Induction ('lyso')
  const lysG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, lysG);
  T(lysG, 0, -184, '[HL] PHAGE λ — LYSOGENIC CYCLE & STRESS SWITCH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Host bacterium with integrated prophage ring
  E('rect', { x: -306, y: -124, width: 280, height: 196, rx: 84, fill: 'rgba(20,83,45,0.45)', stroke: '#34D399', 'stroke-width': 5 }, lysG);
  E('circle', { cx: -166, cy: -26, r: 58, fill: 'none', stroke: '#94A3B8', 'stroke-width': 7 }, lysG);
  // Highlighted prophage segment
  const proArc = E('path', { d: 'M-166,-84 A58,58 0 0 1 -108,-26', fill: 'none', stroke: '#F06A8A', 'stroke-width': 9, 'stroke-linecap': 'round' }, lysG);
  T(lysG, -166, -20, 'Dormant\nPROPHAGE', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4', lh: 23 });
  T(lysG, -166, 102, 'Copied silently in every daughter cell\nby host **binary fission**!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB, lh: 24 });
  // Right switch box
  E('rect', { x: 8, y: -128, width: 320, height: 262, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#F5B731', 'stroke-width': 3 }, lysG);
  T(lysG, 168, -92, 'THE LYSOGENIC SWITCH', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lysG, 24, -52, '• **Integrase** splices phage DNA\n  into bacterial chromosome\n• **Repressor protein** silences\n  lytic genes while host thrives\n• **UV / DNA damage** breaks\n  repressor → **EXCISE → LYTIC**!', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });
  const uvBolt = bolt(lysG, 0.32, '#FFE45C'); tr(uvBolt, 296, 108);
  T(lysG, 0, 192, 'Smart survival strategy: wait when hosts are scarce, escape when hosts die!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. Multiple Convergent Origins ('origins')
  const oriG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, oriG);
  T(oriG, 0, -178, '[HL] MULTIPLE CONVERGENT ORIGINS OF VIRUSES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const noUni = chip(oriG, 'NO SINGLE GENE SHARED ACROSS ALL VIRUSES (unlike LUCA!)', { size: 16, fill: '#4C1D95', stroke: '#A78BFA', sw: 2.5, color: '#EDE9FE' });
  tr(noUni, 0, -124);
  const hyps = [
    [-222, 'PROGRESSIVE', '#38BDF8', 'Escape hypothesis\nMobile transposons\ngained protein coats\n& escaped cells'],
    [0, 'REGRESSIVE', '#F5B731', 'Reduction hypothesis\nCellular parasites\nshed ribosomes\n(giant Mimivirus)'],
    [222, 'VIRUS-FIRST', '#34D399', 'Pre-cellular origin\nSelf-replicating\nnucleic acids before\nLUCA evolved'],
  ];
  hyps.forEach(([cx, head, col, body]) => {
    E('rect', { x: cx - 102, y: -76, width: 204, height: 222, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, oriG);
    T(oriG, cx, -40, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(oriG, cx, 4, body, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 27 });
  });
  T(oriG, 0, 186, 'Radically different genomes (dsDNA, +ssRNA, retroviruses) → convergent origins!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. Rapid RNA Viral Evolution & Error Math ('evolve')
  const evoG = ibbioSteps(d.fg, '[HL] WHY RNA VIRUSES MUTATE 100–10,000× FASTER', [
    ['SPEED', 'Short cycles (hours) & huge burst sizes'],
    ['NO CHECK', '**RdRp** & **RT** lack **3′→5′ proofreading**'],
    ['FORMULA', 'Mutations per copy: **E = µ × L**'],
    ['EXAMPLE', '30,000 × 1.0×10⁻⁴ = **3.0 mutations/copy**'],
  ], { w: 720, stroke: IBBIO.rose });

  // 7. Influenza Drift vs Shift + HIV HAART ('fluhiv')
  const fhG = ibbioCompare(d.fg,
    { title: 'INFLUENZA: DRIFT vs SHIFT', col: '#38BDF8',
      body: '• **Antigenic drift:** gradual point mutations in **HA/NA** → annual flu vaccines\n• **Antigenic shift:** reassorting **8 RNA segments** during co-infection → abrupt pandemics!' },
    { title: 'HIV & 3-DRUG HAART', col: '#56D69B',
      body: '• Rapid **gp120** mutation defeats vaccines & 1-drug therapy (**10⁻⁵** escape)\n• **3-drug HAART** targets 3 enzymes at once → simultaneous escape drops toward **10⁻¹⁵**!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cases') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lytic') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lyso') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('origins') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('evolve') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fluhiv') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(nonG, at('noncell') + 0.06, end('noncell') + 0.2, 780, 385);
  d.pop(casG, at('cases') + 0.06, end('cases') + 0.2, 780, 385);
  d.pop(lytG, at('lytic') + 0.06, end('lytic') + 0.2, 780, 385);
  d.pop(lysG, at('lyso') + 0.06, end('lyso') + 0.2, 780, 385);
  d.pop(oriG, at('origins') + 0.06, end('origins') + 0.2, 780, 385);
  d.pop(evoG, at('evolve') + 0.06, end('evolve') + 0.2, 780, 385);
  d.pop(fhG, at('fluhiv') + 0.06, end('fluhiv') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cases') && t <= end('cases') + 0.3) {
      tr(ph, -227, -64 + Math.sin(t * 2.5) * 4);
      tr(cov, 0, -44, 1, (t * 14) % 360);
      tr(hiv, 227, -44, 1, (-t * 12) % 360);
    }
    if (t >= at('lytic') && t <= end('lytic') + 0.3) {
      const s = 0.96 + 0.06 * wave(t, 1.2);
      tr(burstNum, 0, 174, s);
    }
    if (t >= at('lyso') && t <= end('lyso') + 0.3) {
      const pulse = 0.55 + 0.45 * wave(t, 1.0);
      op(proArc, pulse);
      op(uvBolt, t >= mid('lyso', 0.45) ? 0.5 + 0.5 * wave(t, 0.7) : 0.2);
    }
    if (t >= at('evolve') && t <= end('evolve') + 0.3) {
      evoG.step(1 + 3.5 * P(t, at('evolve') + 0.15, Math.max(0.5, (end('evolve') - at('evolve')) * 0.65), linear));
    }
  };
});
