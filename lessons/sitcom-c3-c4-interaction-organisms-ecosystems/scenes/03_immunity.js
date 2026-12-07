/* Scene 3: C3.2 Clotting, immunity, vaccines & AMR (SL).
   Covers primary barriers (skin + mucous/lysozyme/HCl), animated blood clotting cascade (Please Call Professor To Fix Fractures)
   + coronary thrombosis, innate phagocytosis & MHC APC, adaptive clonal selection (TH cytokines -> B plasma & memory),
   animated log-scale Primary vs Secondary antibody graph (F-H-L) + vaccines, herd immunity p_c = 1 - 1/R0 (measles 93.8% vs flu 37.5%),
   and HIV/CD4+ TH -> AIDS + antibiotics vs viruses + Darwinian AMR + zoonoses. */
scene('immunity', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('codon'); d.who('nina');

  // 1. Primary Barriers ('barriers')
  const barG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, barG);
  T(barG, 0, -186, 'C3.2 PRIMARY SURFACE BARRIERS AGAINST PATHOGENS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Skin
  E('rect', { x: -328, y: -148, width: 312, height: 296, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, barG);
  T(barG, -172, -114, 'INTACT SKIN SHIELD', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Brick epidermis layer
  for (let i = 0; i < 6; i++) E('rect', { x: -306 + i * 45, y: -88, width: 40, height: 26, rx: 5, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, barG);
  T(barG, -172, -70, 'Dry keratinized epidermis', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(barG, -310, -28, '• Physical waterproof wall\n• **Acidic sebum** inhibits microbes\n• Protective **skin microbiome**\n  outcompetes pathogens\n• Intact until cut or punctured!',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  // Right: Mucous membranes
  E('rect', { x: 16, y: -148, width: 312, height: 296, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, barG);
  T(barG, 172, -114, 'MUCOUS MEMBRANES', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Animated beating respiratory cilia
  const ciliaLines = [];
  for (let i = 0; i < 9; i++) {
    ciliaLines.push(E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, barG));
  }
  T(barG, 34, -28, '• **Sticky mucus** traps microbes\n• **Ciliated airways** sweep mucus\n• **Lysozyme** in tears & saliva\n  digests bacterial cell walls\n• **Stomach HCl** at **pH ~2** kills\n  ingested pathogens',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 25 });

  T(barG, 0, 188, 'First line of defence: non-specific physical & chemical barriers keeping pathogens OUT!',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 2. SHOWPIECE 1: Animated Blood Clotting Cascade ('clotting')
  const clotG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, clotG);
  T(clotG, 0, -186, 'BLOOD CLOTTING CASCADE — PLEASE CALL PROFESSOR TO FIX FRACTURES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: step-by-step enzyme cascade
  const cSteps = [
    [-324, -146, 332, 46, '#EF4444', '1. Vessel damage → **Platelets** adhere'],
    [-324, -84, 332, 46, '#F5B731', '2. Release **clotting factors** (+ **Ca²⁺**)'],
    [-324, -22, 332, 50, '#38BDF8', '3. **Prothrombin** (inactive) → **Thrombin**'],
    [-324, 44, 332, 54, '#22C55E', '4. **Fibrinogen** (soluble) → **Fibrin** (insoluble)'],
  ];
  const cStepEls = cSteps.map(([x, y, w, h, col, txt], i) => {
    const sg = G(clotG);
    E('rect', { x, y, width: w, height: h, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, x + w / 2, y + h * 0.62, txt, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: col, font: FB });
    if (i < 3) arrow(sg, x + w / 2, y + h + 2, x + w / 2, y + h + 15, { color: '#CBD5E1', width: 3 });
    return sg;
  });

  // Right: Live fibrin mesh weaving over trapped RBCs + Coronary thrombosis box
  E('rect', { x: 28, y: -146, width: 300, height: 174, rx: 14, fill: 'rgba(127,29,29,0.35)', stroke: '#F87171', 'stroke-width': 2.5 }, clotG);
  T(clotG, 178, -118, 'INSOLUBLE FIBRIN MESH', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const rbcPos = [[102, -56], [156, -42], [218, -60], [128, -14], [198, -12], [256, -32]];
  rbcPos.forEach(([x, y]) => E('ellipse', { cx: x, cy: y, rx: 20, ry: 12, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2 }, clotG));
  const meshLines = [];
  const meshCoords = [
    [68, -88, 286, 4], [74, -54, 288, -86], [96, -94, 240, 12], [160, -96, 118, 12], [234, -96, 182, 12], [72, -16, 282, -46],
  ];
  meshCoords.forEach(([x1, y1, x2, y2]) => {
    meshLines.push(E('line', { x1, y1, x2, y2, stroke: '#FDE047', 'stroke-width': 3.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, clotG));
  });

  // Coronary thrombosis warning
  E('rect', { x: 28, y: 42, width: 300, height: 96, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, clotG);
  T(clotG, 178, 68, 'CORONARY THROMBOSIS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(clotG, 178, 94, 'Clot over ruptured plaque inside\n**coronary artery** starves myocardium\nof O₂ → myocardial infarction!',
    { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 18 });

  T(clotG, 0, 186, 'Exam rule: name **thrombin**, **soluble** fibrinogen, and **insoluble** fibrin mesh!',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 3. Innate Phagocytosis & APC ('innate')
  const innG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, innG);
  T(innG, 0, -186, 'INNATE IMMUNITY: PHAGOCYTOSIS & ANTIGEN PRESENTATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated macrophage left-centre
  const macCell = animalCell(innG, 126, 98, { fill: 'rgba(20,184,166,0.20)', stroke: '#14B8A6', nx: -36, ny: -12, nr: 30, seed: 19 });
  tr(macCell, -158, -14);
  const bact = G(innG);
  E('rect', { x: -16, y: -8, width: 32, height: 16, rx: 8, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, bact);
  const lyso = E('circle', { cx: -190, cy: 36, r: 16, fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 2 }, innG);
  T(innG, -190, 40, 'Lys', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // MHC antigen presented on surface right of macrophage
  const mhcFlag = G(innG); tr(mhcFlag, -32, -32);
  E('line', { x1: 0, y1: 0, x2: 24, y2: -10, stroke: '#FFE45C', 'stroke-width': 5 }, mhcFlag);
  E('polygon', { points: '24,-18 38,-10 24,-2', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 1.5 }, mhcFlag);
  T(mhcFlag, 32, -28, 'MHC + Ag', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right steps
  const iRows = [
    ['NON-SPECIFIC · NO MEMORY', 'Rapid innate neutrophils & macrophages\nexit capillaries by amoeboid movement', '#38BDF8'],
    ['PHAGOSOME + LYSOSOME', 'Endocytosis engulfs pathogen → fuses\nwith **lysosome** hydrolytic enzymes', '#F5B731'],
    ['ANTIGEN-PRESENTING CELL', 'Macrophage displays digested fragments\non surface **MHC** → activates adaptive!', '#56D69B'],
  ];
  iRows.forEach(([h, b, col], i) => {
    const y = -114 + i * 94;
    E('rect', { x: 16, y: y - 34, width: 312, height: 80, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, innG);
    T(innG, 32, y - 10, h, { size: 15, weight: 800, fill: col });
    T(innG, 32, y + 14, b, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });
  });
  T(innG, 0, 188, 'Macrophage APCs bridge fast non-specific innate defence to targeted adaptive immunity!',
    { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 4. Adaptive Immunity & Clonal Selection ('adaptive')
  const adaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, adaG);
  T(adaG, 0, -186, 'ADAPTIVE IMMUNITY: CLONAL SELECTION & ANTIBODIES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal chain: APC -> TH -> B cell -> Plasma + Memory
  const mkCellNode = (x, y, r, col, t1, t2) => {
    const ng = G(adaG); tr(ng, x, y);
    E('circle', { r, fill: col, opacity: 0.28, stroke: col, 'stroke-width': 3.5 }, ng);
    T(ng, 0, -4, t1, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ng, 0, 16, t2, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  };
  const nApc = mkCellNode(-274, -36, 46, '#14B8A6', 'APC', 'MHC + Ag');
  const nTh = mkCellNode(-116, -36, 46, '#38BDF8', 'Helper T', 'T_H cell');
  const nB = mkCellNode(48, -36, 46, '#A78BFA', 'B-Cell', 'Mitosis');
  const nPl = mkCellNode(242, -96, 48, '#22C55E', 'Plasma', 'Antibodies');
  const nMem = mkCellNode(242, 34, 48, '#F5B731', 'Memory', 'Long-lived');

  const a1 = arrow(adaG, -224, -36, -166, -36, { color: '#FFE45C', width: 4 });
  const a2 = arrow(adaG, -66, -36, -2, -36, { color: '#38BDF8', width: 4 });
  T(adaG, -34, -56, 'Cytokines', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const a3 = arrow(adaG, 98, -50, 190, -88, { color: '#22C55E', width: 4 });
  const a4 = arrow(adaG, 98, -20, 190, 26, { color: '#F5B731', width: 4 });

  // Antibody functions footer box
  E('rect', { x: -326, y: 102, width: 652, height: 84, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, adaG);
  T(adaG, 0, 130, 'PLASMA CELLS (packed with rough ER & Golgi) secrete specific **ANTIBODIES**:',
    { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(adaG, 0, 160, '1. **Agglutinate** (clump) pathogens  ·  2. **Neutralize** toxins  ·  3. **Opsonize** (tag for phagocytes)',
    { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  // 5. SHOWPIECE 2: Animated Log-Scale Primary vs Secondary Response Graph ('secondary')
  const secG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, secG);
  T(secG, 0, -186, 'PRIMARY vs SECONDARY ANTIBODY RESPONSE (F-H-L)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x [-296..108], y [104..-136]
  E('line', { x1: -296, y1: 104, x2: 118, y2: 104, stroke: '#CBD5E1', 'stroke-width': 2.5 }, secG);
  E('line', { x1: -296, y1: -140, x2: -296, y2: 104, stroke: '#CBD5E1', 'stroke-width': 2.5 }, secG);
  T(secG, -90, 146, 'Time (days)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(secG, -332, -18, 'Log\n[Ab]', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB, lh: 18 });

  // Exposure markers
  arrow(secG, -264, 130, -264, 108, { color: '#EF4444', width: 3.5 });
  T(secG, -242, 128, '1st Ag', { size: 13.5, weight: 800, fill: '#FCA5A5', font: FB });
  arrow(secG, -90, 130, -90, 108, { color: '#22C55E', width: 3.5 });
  T(secG, -68, 128, '2nd Ag (same)', { size: 13.5, weight: 800, fill: '#56D69B', font: FB });

  const primCurve = E('path', {
    d: 'M-292,100 L-220,100 C-204,100 -184,12 -162,6 C-140,0 -122,60 -90,78',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, secG);
  const secCurve = E('path', {
    d: 'M-90,78 C-78,74 -64,-108 -34,-122 C-2,-134 38,-72 108,-42',
    fill: 'none', stroke: '#22C55E', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, secG);
  T(secG, -242, 84, '5–10 d lag', { size: 13, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(secG, -162, -10, 'Primary peak', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(secG, 18, -126, 'Secondary peak!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right F-H-L + Vaccine card
  E('rect', { x: 134, y: -140, width: 198, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#22C55E', 'stroke-width': 2.5 }, secG);
  T(secG, 233, -108, 'F-H-L MARKS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(secG, 148, -74, '• **F**aster onset\n  (1–2 d vs 5–10 d)\n• **H**igher peak\n  antibody titre\n• **L**onger persistence\n\n**Vaccines:** harmless\n**antigens** / mRNA\n(NOT antibodies!)',
    { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });

  T(secG, 0, 192, 'Memory B-cells bypass initial clonal search and crush re-infection before symptoms!',
    { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6. Herd Immunity Threshold Worked Math ('herd')
  const herdG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, herdG);
  T(herdG, 0, -186, 'HERD IMMUNITY THRESHOLD:  p_c = 1 − 1 / R₀', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Measles R0 = 16 -> 93.8% (16-dot grid: 15 green immune + 1 red susceptible)
  E('rect', { x: -328, y: -146, width: 312, height: 294, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 3 }, herdG);
  T(herdG, -172, -112, 'MEASLES (R₀ = 16)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mDots = [];
  for (let i = 0; i < 16; i++) {
    const col = i < 15 ? '#22C55E' : '#EF4444';
    mDots.push(E('circle', { cx: -252 + (i % 4) * 52, cy: -68 + Math.floor(i / 4) * 38, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, herdG));
  }
  T(herdG, -172, 82, 'p_c = 1 − 1/16 = **15/16**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(herdG, -172, 114, '= **93.8%** immune needed!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Seasonal Flu R0 = 1.6 -> 37.5% (16-dot grid: 6 green + 10 slate)
  E('rect', { x: 16, y: -146, width: 312, height: 294, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, herdG);
  T(herdG, 172, -112, 'SEASONAL FLU (R₀ = 1.6)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const fDots = [];
  for (let i = 0; i < 16; i++) {
    const col = i < 6 ? '#22C55E' : '#64748B';
    fDots.push(E('circle', { cx: 92 + (i % 4) * 52, cy: -68 + Math.floor(i / 4) * 38, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, herdG));
  }
  T(herdG, 172, 82, 'p_c = 1 − 1/1.6 = **1 − 0.625**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(herdG, 172, 114, '= **37.5%** immune needed!', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  T(herdG, 0, 188, 'High R₀ demands huge vaccination coverage — small MMR dips quickly spark outbreaks!',
    { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. HIV, Antibiotics vs Viruses, AMR & Zoonoses ('hivamr')
  const thrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, thrG);
  T(thrG, 0, -186, 'HIV / AIDS · ANTIBIOTICS vs VIRUSES · AMR · ZOONOSES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const thrCols = [
    [-330, '#EF4444', 'HIV → AIDS', '• Retrovirus destroys\n  **CD4⁺ helper T-cells**\n• Blocks **cytokines**\n• B & cytotoxic T fail\n• **Opportunistic**\n  infections dominate'],
    [-106, '#38BDF8', 'ANTIBIOTICS & AMR', '• Hit bacterial **walls**\n  & **70S ribosomes**\n• **ZERO** effect on\n  acellular **viruses**\n• **AMR** = **Darwinian**\n  selection of pre-existing\n  mutants (MRSA, MDR-TB)'],
    [118, '#F5B731', 'ZOONOTIC DISEASES', '• Jump naturally from\n  **vertebrate animals**\n  to humans\n• **Rabies, Ebola,**\n  **influenza, SARS-CoV-2**\n• Driven by habitat\n  loss & livestock'],
  ];
  const thrEls = thrCols.map(([x, col, head, body]) => {
    const cg = G(thrG);
    E('rect', { x, y: -146, width: 212, height: 294, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, x + 106, -112, head, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, x + 14, -76, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
    return cg;
  });
  T(thrG, 0, 188, 'AMR rule: mutations arise **RANDOMLY BEFORE** exposure — drugs select survivors!',
    { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('clotting') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('innate') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('adaptive') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('secondary') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('herd') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hivamr') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } });

  d.pop(barG, at('barriers') + 0.06, end('barriers') + 0.2, 780, 385);
  d.pop(clotG, at('clotting') + 0.06, end('clotting') + 0.2, 780, 385);
  d.pop(innG, at('innate') + 0.06, end('innate') + 0.2, 780, 385);
  d.pop(adaG, at('adaptive') + 0.06, end('adaptive') + 0.2, 780, 385);
  d.pop(secG, at('secondary') + 0.06, end('secondary') + 0.2, 780, 385);
  d.pop(herdG, at('herd') + 0.06, end('herd') + 0.2, 780, 385);
  d.pop(thrG, at('hivamr') + 0.06, end('hivamr') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('barriers') && t <= end('barriers') + 0.3) {
      ciliaLines.forEach((cl, i) => {
        const bx = 46 + i * 30, sway = Math.sin(t * 6 - i * 0.6) * 10;
        attr(cl, 'd', `M${bx},-62 Q${(bx + sway).toFixed(1)},-78 ${(bx + sway * 1.4).toFixed(1)},-92`);
      });
    }
    if (t >= at('clotting') && t <= end('clotting') + 0.3) {
      cStepEls.forEach((el, i) => op(el, P(t, at('clotting') + 0.15 + i * 0.65, 0.35, linear)));
      const pMesh = P(t, mid('clotting', 0.45), 1.4, easeOut);
      meshLines.forEach((ml, i) => {
        const u = clamp((pMesh * meshLines.length - i * 0.55) / 0.8);
        ml.setAttribute('stroke-dashoffset', (1 - u).toFixed(4));
      });
    }
    if (t >= at('innate') && t <= end('innate') + 0.3) {
      macCell.upd(t);
      const u = P(t, at('innate') + 0.3, 2.2, easeOut);
      tr(bact, lerp(-30, -134, u), lerp(16, 12, u));
      op(bact, 1 - P(t, mid('innate', 0.62), 0.5, linear));
      attr(lyso, 'cx', lerp(-190, -148, P(t, mid('innate', 0.35), 1.0, easeOut)));
      attr(lyso, 'cy', lerp(36, 14, P(t, mid('innate', 0.35), 1.0, easeOut)));
      op(mhcFlag, P(t, mid('innate', 0.64), 0.4, pop));
    }
    if (t >= at('adaptive') && t <= end('adaptive') + 0.3) {
      op(nApc, P(t, at('adaptive') + 0.1, 0.3, linear));
      a1.set(P(t, at('adaptive') + 0.35, 0.45, easeOut));
      op(nTh, P(t, at('adaptive') + 0.6, 0.3, linear));
      a2.set(P(t, mid('adaptive', 0.30), 0.45, easeOut));
      op(nB, P(t, mid('adaptive', 0.38), 0.3, linear));
      a3.set(P(t, mid('adaptive', 0.55), 0.45, easeOut));
      a4.set(P(t, mid('adaptive', 0.62), 0.45, easeOut));
      op(nPl, P(t, mid('adaptive', 0.60), 0.3, linear));
      op(nMem, P(t, mid('adaptive', 0.68), 0.3, linear));
    }
    if (t >= at('secondary') && t <= end('secondary') + 0.3) {
      primCurve.setAttribute('stroke-dashoffset', (1 - P(t, at('secondary') + 0.25, 1.5, easeOut)).toFixed(4));
      secCurve.setAttribute('stroke-dashoffset', (1 - P(t, mid('secondary', 0.38), 1.5, easeOut)).toFixed(4));
    }
    if (t >= at('herd') && t <= end('herd') + 0.3) {
      mDots.forEach((dot, i) => op(dot, P(t, at('herd') + 0.15 + i * 0.05, 0.25, pop)));
      fDots.forEach((dot, i) => op(dot, P(t, mid('herd', 0.45) + i * 0.04, 0.25, pop)));
    }
    if (t >= at('hivamr') && t <= end('hivamr') + 0.3) {
      thrEls.forEach((el, i) => op(el, P(t, at('hivamr') + 0.15 + i * 0.85, 0.35, linear)));
    }
  };
});
