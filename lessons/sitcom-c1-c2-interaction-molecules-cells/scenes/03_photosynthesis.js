/* Scene 3: C1.3 Photosynthesis & Calvin cycle (SL + HL).
   Covers absorption vs action spectra (430-450 blue, 550 green reflected, 650-680 red + carotenoids),
   TLC chromatography Rf worked example (chlorophyll b 0.45, beta-carotene 0.95, unitless),
   limiting factors & FACE (~550 ppm), [HL] light-dependent thylakoid photolysis/photophosphorylation (Chloro-Lumen),
   [HL] animated Calvin cycle (RuBisCO, 6 GP -> 6 TP -> 1 TP export + 3 RuBP), and [HL] 2-glucose stoichiometry (36 ATP, 24 NADPH). */
scene('photosynthesis', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('niche'); d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon');

  // 1. Absorption vs Action Spectra ('spectra')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, spG);
  T(spG, 0, -186, 'ABSORPTION vs ACTION SPECTRA (SL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -156, '6 CO₂ + 6 H₂O  →  C₆H₁₂O₆ + 6 O₂', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Axes & rainbow bar
  E('line', { x1: -275, y1: 90, x2: 290, y2: 90, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  E('line', { x1: -275, y1: 90, x2: -275, y2: -124, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  const bands = [[-275, 95, '#6366F1'], [-180, 95, '#3B82F6'], [-85, 115, '#22C55E'], [30, 100, '#F59E0B'], [130, 160, '#EF4444']];
  bands.forEach(([bx, bw, col]) => E('rect', { x: bx, y: 92, width: bw, height: 14, fill: col, opacity: 0.85 }, spG));
  T(spG, -225, 128, 'Blue 430–450', { size: 15, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(spG, -26, 128, 'Green ~550 (reflected)', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(spG, 215, 128, 'Red 650–680 nm', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Chlorophyll a & b absorption curve
  const cChl = E('path', { d: 'M -270,84 C -245,-98 -210,-108 -172,22 C -125,84 -55,86 45,78 C 142,68 188,-96 226,-86 C 254,-76 268,62 284,84', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, spG);
  // Carotenoid accessory peak in blue-green
  const cCar = E('path', { d: 'M -255,86 C -215,-22 -145,-52 -88,18 C -60,60 -35,84 10,88', fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5 }, spG);
  // Action spectrum (bold dashed white matching both peaks + broader blue-green)
  const cAct = E('path', { d: 'M -270,76 C -235,-112 -185,-114 -120,-26 C -68,48 25,52 105,36 C 165,12 196,-106 232,-92 C 258,-76 270,58 284,78', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, spG);
  T(spG, -210, -116, 'Action spectrum (rate)', { size: 15.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(spG, -108, -46, 'Carotenoids', { size: 15.5, weight: 800, fill: '#FDE68A', font: FB });
  T(spG, 144, -98, 'Chlorophyll a & b', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });
  T(spG, 0, 174, 'Close match proves absorbed wavelengths drive photosynthesis · Carotenoids broaden capture!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. TLC Chromatography & Rf Worked Example ('chroma')
  const chrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, chrG);
  T(chrG, 0, -184, 'TLC CHROMATOGRAPHY & Rf WORKED EXAMPLE (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Animated TLC plate
  E('rect', { x: -292, y: -140, width: 170, height: 326, rx: 10, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 4 }, chrG);
  // Solvent rising fill
  const solvFill = E('rect', { x: -290, y: 146, width: 166, height: 0, fill: 'rgba(56,189,248,0.16)' }, chrG);
  // Origin line (y = 146) and solvent front (y = -110 -> span 256 px = 8.0 cm -> 32 px/cm)
  E('line', { x1: -288, y1: 146, x2: -126, y2: 146, stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, chrG);
  T(chrG, -207, 172, 'Origin (0.0 cm)', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  const frontLine = E('line', { x1: -288, y1: -110, x2: -126, y2: -110, stroke: '#0284C7', 'stroke-width': 3 }, chrG);
  T(chrG, -207, -118, 'Front: 8.0 cm', { size: 15, weight: 800, anchor: 'middle', fill: '#0369A1', font: FB });
  // Pigment spots: Chl b at 3.6 cm (146 - 3.6*32 = 30.8), beta-carotene at 7.6 cm (146 - 7.6*32 = -97.2)
  const spChl = E('ellipse', { cx: -207, cy: 146, rx: 40, ry: 12, fill: '#16A34A', stroke: '#14532D', 'stroke-width': 2 }, chrG);
  const spCar = E('ellipse', { cx: -207, cy: 146, rx: 40, ry: 12, fill: '#F97316', stroke: '#9A3412', 'stroke-width': 2 }, chrG);
  T(chrG, -207, 36, 'Chl b (3.6)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chrG, -207, -92, 'β-car (7.6)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right: Formula & Calculation Steps
  E('rect', { x: -88, y: -140, width: 416, height: 326, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, chrG);
  const fChip = chip(chrG, 'Rf = d_pigment ÷ d_solvent', { size: 20, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' }); tr(fChip, 120, -96);
  T(chrG, 120, -40, 'Chlorophyll b (polar affinity):', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(chrG, 120, -10, 'Rf = 3.6 cm ÷ 8.0 cm = **0.45**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  E('line', { x1: -62, y1: 18, x2: 302, y2: 18, stroke: '#475569', 'stroke-width': 2 }, chrG);
  T(chrG, 120, 56, 'β-carotene (highly non-polar):', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(chrG, 120, 86, 'Rf = 7.6 cm ÷ 8.0 cm = **0.95**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const uChip = chip(chrG, '0 < Rf < 1  ·  DIMENSIONLESS (NO UNITS!)', { size: 15.5, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2, color: '#FFE45C' }); tr(uChip, 120, 146);

  // 3. Limiting Factors & FACE Experiments ('limits')
  const limG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, limG);
  T(limG, 0, -186, 'LIMITING FACTORS & FACE EXPERIMENTS (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 mini graphs
  const mkMini = (cx, title, pathD, col, note) => {
    E('rect', { x: cx - 102, y: -152, width: 204, height: 174, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, limG);
    T(limG, cx, -126, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: cx - 78, y1: -26, x2: cx + 82, y2: -26, stroke: '#94A3B8', 'stroke-width': 2 }, limG);
    E('line', { x1: cx - 78, y1: -26, x2: cx - 78, y2: -108, stroke: '#94A3B8', 'stroke-width': 2 }, limG);
    E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 4 }, limG);
    T(limG, cx, 4, note, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };
  mkMini(-224, 'LIGHT INTENSITY', 'M -302,-26 L -240,-96 L -144,-96', '#FFE45C', 'Plateau = CO₂ or T limits');
  mkMini(0, 'CO₂ CONC.', 'M -78,-26 L -16,-96 L 80,-96', '#38BDF8', 'Plateau = Light or T limits');
  mkMini(224, 'TEMPERATURE', 'M 150,-32 C 180,-44 205,-102 228,-102 C 254,-102 270,-42 292,-26', '#F87171', 'Optimum → denatures');
  T(limG, 0, 52, 'X-axis factor limits **ONLY on the rising slope** — plateau means another factor limits!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  // Bottom FACE forest ring panel
  E('rect', { x: -326, y: 76, width: 652, height: 126, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, limG);
  const fRing = E('ellipse', { cx: -210, cy: 140, rx: 78, ry: 40, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-dasharray': '12 7' }, limG);
  [-240, -210, -180].forEach(tx => E('circle', { cx: tx, cy: 138, r: 16, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 2 }, limG));
  T(limG, 92, 114, 'FACE (Free-Air CO₂ Enrichment)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(limG, 92, 144, 'Open forest rings elevate CO₂ to **~550 ppm**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(limG, 92, 172, 'Tests real-world photosynthesis & carbon sequestration', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. [HL] Light-Dependent Reactions (Thylakoid Membrane) ('lightdep')
  const ldG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, ldG);
  T(ldG, 0, -186, '[HL] LIGHT-DEPENDENT REACTIONS (THYLAKOID MEMBRANE)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: Stroma
  E('rect', { x: -328, y: -158, width: 656, height: 98, rx: 12, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, ldG);
  T(ldG, -312, -134, 'STROMA — Low [H⁺]  (feeds Calvin cycle!)', { size: 15.5, weight: 800, fill: '#86EFAC' });
  T(ldG, 94, -92, '**NADP⁺ → NADPH**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', boldFill: '#7DD3FC', font: FB });
  T(ldG, 248, -92, '**ADP + Pᵢ → ATP**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  // Middle: Thylakoid membrane
  E('rect', { x: -328, y: -60, width: 656, height: 74, fill: '#14532D', stroke: '#22C55E', 'stroke-width': 2 }, ldG);
  // PSII, ETC, PSI, ATP Synthase
  E('rect', { x: -282, y: -72, width: 84, height: 98, rx: 14, fill: '#16A34A', stroke: '#FFE45C', 'stroke-width': 3 }, ldG);
  T(ldG, -240, -18, 'PSII', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -136, y: -68, width: 72, height: 90, rx: 12, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, ldG);
  T(ldG, -100, -18, 'ETC', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 14, y: -72, width: 84, height: 98, rx: 14, fill: '#16A34A', stroke: '#FFE45C', 'stroke-width': 3 }, ldG);
  T(ldG, 56, -18, 'PSI', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 184, y: -74, width: 92, height: 102, rx: 16, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 3 }, ldG);
  T(ldG, 230, -30, 'ATP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ldG, 230, -8, 'Synthase', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  // Photons & electron flow
  const ph1 = arrow(ldG, -290, -118, -252, -74, { color: '#FFE45C', width: 3.5, head: 10 });
  const ph2 = arrow(ldG, 6, -118, 44, -74, { color: '#FFE45C', width: 3.5, head: 10 });
  E('path', { d: 'M -198,-24 L -136,-24 M -64,-24 L 14,-24', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, ldG);
  const ldE = E('circle', { cx: -198, cy: -24, r: 8, fill: '#FFE45C' }, ldG);
  // Cyclic dashed loop PSI -> ETC cleanly below stroma header
  const cycLoop = E('path', { d: 'M 56,-72 C 56,-106 -100,-106 -100,-70', fill: 'none', stroke: '#C4B5FD', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, ldG);
  T(ldG, -22, -108, 'Cyclic (ATP)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  // H+ pumping DOWN into lumen + UP alongside ATP synthase
  arrow(ldG, -100, -74, -100, 48, { color: '#FB923C', width: 3.5, head: 11 });
  arrow(ldG, 294, 52, 294, -78, { color: '#56D69B', width: 4.5, head: 13 });
  // Bottom: Thylakoid lumen
  E('rect', { x: -328, y: 14, width: 656, height: 152, rx: 12, fill: 'rgba(245,158,11,0.16)', stroke: '#F59E0B', 'stroke-width': 2.5 }, ldG);
  T(ldG, -312, 150, 'THYLAKOID LUMEN — High [H⁺]  (Chloro-Lumen)', { size: 16.5, weight: 800, fill: '#FDE68A' });
  T(ldG, -206, 62, 'Photolysis splits water:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(ldG, -206, 90, '**2 H₂O → 4 H⁺ + 4 e⁻ + O₂**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ldG, 118, 76, 'H⁺ accumulates in LUMEN →\nphotophosphorylation via ATP synthase', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(ldG, 0, 200, 'Non-cyclic makes **ATP, NADPH & O₂** · Cyclic makes **ATP only** (no NADPH or O₂)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 5. Showpiece: [HL] Calvin Cycle (Stroma) ('calvin')
  const calG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, calG);
  T(calG, 0, -186, '[HL] CALVIN CYCLE — LIGHT-INDEPENDENT (STROMA)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const calRing = G(calG); tr(calRing, 0, 4);
  E('circle', { r: 108, fill: 'none', stroke: '#34D399', 'stroke-width': 6, 'stroke-dasharray': '160 18' }, calRing);
  E('circle', { cx: 108, cy: 0, r: 10, fill: '#FFE45C' }, calRing);
  // Top input: 3 CO2 + RuBisCO
  const cCo2 = chip(calG, '3 CO₂ (1C)', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5 }); tr(cCo2, 0, -138);
  arrow(calG, 0, -114, 0, -90, { color: '#38BDF8', width: 3.5, head: 10 });
  T(calG, 98, -112, '1. RuBisCO', { size: 17, weight: 800, fill: '#C4B5FD' });
  T(calG, 98, -90, '(Carbon fixation)', { size: 14.5, weight: 700, fill: '#DDD6FE', font: FB });
  // Right: 6 GP (3C)
  const cGp = chip(calG, '6 GP (3C)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5 }); tr(cGp, 198, -28);
  T(calG, 212, 34, '2. Reduction:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(calG, 212, 58, '**6 ATP + 6 NADPH**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  // Bottom: 6 TP (3C)
  const cTp = chip(calG, '6 TP (3C)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5 }); tr(cTp, 0, 114);
  // Export arrow right/down from 6 TP
  arrow(calG, 82, 114, 152, 114, { color: '#56D69B', width: 4, head: 12 });
  T(calG, 242, 110, '**1 net TP** exits', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(calG, 242, 134, '(2 TP → 1 glucose)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Left: 3 RuBP (5C) regenerated
  const cRubp = chip(calG, '3 RuBP (5C)', { size: 18, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(cRubp, -198, -28);
  T(calG, -214, 34, '3. Regeneration:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(calG, -214, 58, '**5 TP + 3 ATP**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB });
  T(calG, 0, 194, 'Stops within seconds in darkness — depends directly on light-made **ATP & NADPH**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 6. [HL] Calvin Cycle Stoichiometry Worked Example ('calvmath')
  const calSteps = ibbioSteps(d.fg, '[HL] CALVIN CYCLE GLUCOSE BUDGET', [
    ['1 NET TP', '3 CO₂ → 6+3 ATP & 6 NADPH = **9 ATP, 6 NADPH**'],
    ['1 GLUCOSE', '2 TP (6 CO₂) → **18 ATP** & **12 NADPH**'],
    ['2 GLUCOSE', '2 × (18, 12) = **36 ATP** & **24 NADPH**'],
  ], { w: 720, stroke: IBBIO.emerald });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('chroma') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('lightdep') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('calvin') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('calvmath') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(spG, at('spectra') + 0.06, end('spectra') + 0.2, 780, 385);
  d.pop(chrG, at('chroma') + 0.06, end('chroma') + 0.2, 780, 385);
  d.pop(limG, at('limits') + 0.06, end('limits') + 0.2, 780, 385);
  d.pop(ldG, at('lightdep') + 0.06, end('lightdep') + 0.2, 780, 385);
  d.pop(calG, at('calvin') + 0.06, end('calvin') + 0.2, 780, 385);
  d.pop(calSteps, at('calvmath') + 0.06, end('calvmath') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('spectra') && t <= end('spectra') + 0.3) {
      const p = P(t, at('spectra') + 0.2, 1.8, easeOut);
      cChl.setAttribute('stroke-dashoffset', (1 - p).toFixed(3));
      cCar.style.opacity = clamp(p * 1.5).toFixed(3);
      cAct.style.opacity = clamp((p - 0.2) * 1.5).toFixed(3);
    }
    if (t >= at('chroma') && t <= end('chroma') + 0.3) {
      const p = P(t, at('chroma') + 0.2, 2.2, easeOut);
      const fy = lerp(146, -110, p);
      attr(solvFill, 'y', fy); attr(solvFill, 'height', 146 - fy);
      attr(frontLine, 'y1', fy); attr(frontLine, 'y2', fy);
      attr(spChl, 'cy', lerp(146, 30.8, p));
      attr(spCar, 'cy', lerp(146, -97.2, p));
    }
    if (t >= at('limits') && t <= end('limits') + 0.3) {
      fRing.setAttribute('stroke-dashoffset', (-t * 22).toFixed(1));
    }
    if (t >= at('lightdep') && t <= end('lightdep') + 0.3) {
      const f = ((t * 0.6) % 1);
      attr(ldE, 'cx', lerp(-198, 22, f));
      cycLoop.setAttribute('stroke-dashoffset', (-t * 24).toFixed(1));
    }
    if (t >= at('calvin') && t <= end('calvin') + 0.3) {
      tr(calRing, 0, 4, 1, (t * 44) % 360);
    }
    if (t >= at('calvmath') && t <= end('calvmath') + 0.4) {
      const st = 1 + 2 * P(t, at('calvmath') + 0.35, end('calvmath') - at('calvmath') - 1.0, linear);
      calSteps.step(st);
    }
  };
});
