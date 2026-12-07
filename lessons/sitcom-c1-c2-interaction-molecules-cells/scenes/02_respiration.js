/* Scene 2: C1.2 Cell respiration & chemiosmosis (SL + HL).
   Covers ATP currency (~30.5 vs 2870 kJ), aerobic (~32-36 ATP) vs anaerobic (lactate vs ethanol + CO2),
   KOH respirometer & thermobarometer, [HL] glycolysis + link reaction, [HL] Krebs cycle (doubled per glucose),
   [HL] animated mitochondrial crista chemiosmosis (Mito-IMS, O2 terminal acceptor), and [HL] lipids beta-oxidation. */
scene('respiration', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('atp'); d.who('nina'); d.who('niche'); d.who('dr_ho'); d.who('codon');

  // 1. ATP Universal Energy Currency ('atp')
  const atpG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, atpG);
  T(atpG, 0, -184, 'ATP: THE UNIVERSAL ENERGY CURRENCY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Comparison strip
  E('rect', { x: -328, y: -150, width: 312, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2 }, atpG);
  T(atpG, -172, -124, 'Direct glucose burn: 2870 kJ', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(atpG, -172, -100, 'One violent flash — cooks cells!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 16, y: -150, width: 312, height: 64, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2 }, atpG);
  T(atpG, 172, -124, 'ATP packets: ~30.5 kJ mol⁻¹', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(atpG, 172, -100, 'Controlled, water-soluble & rapid!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated ATP molecule
  E('rect', { x: -286, y: -42, width: 120, height: 68, rx: 14, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, atpG);
  T(atpG, -226, 0, 'Adenine', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('polygon', { points: '-148,-42 -84,-42 -62,-8 -84,26 -148,26', fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 3 }, atpG);
  T(atpG, -110, 0, 'Ribose', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -166, y1: -8, x2: -148, y2: -8, stroke: '#CBD5E1', 'stroke-width': 4 }, atpG);
  E('line', { x1: -62, y1: -8, x2: -22, y2: -8, stroke: '#CBD5E1', 'stroke-width': 4 }, atpG);
  // 2 attached phosphates + 3rd cleaving terminal phosphate
  [0, 74].forEach(dx => {
    E('circle', { cx: dx, cy: -8, r: 26, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 3 }, atpG);
    T(atpG, dx, 0, 'P', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('line', { x1: 26, y1: -8, x2: 48, y2: -8, stroke: '#FFE45C', 'stroke-width': 5 }, atpG);
  const pBond = E('line', { x1: 100, y1: -8, x2: 124, y2: -8, stroke: '#FFE45C', 'stroke-width': 6 }, atpG);
  const p3G = G(atpG);
  E('circle', { cx: 0, cy: 0, r: 26, fill: ball('#EF4444', '#B91C1C'), stroke: '#FFE45C', 'stroke-width': 3 }, p3G);
  T(p3G, 0, 8, 'Pᵢ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const atpSpark = spark(atpG, 24, { color: '#FFE45C' }); tr(atpSpark, 148, -46);
  T(atpG, 0, 78, '**ATP + H₂O → ADP + Pᵢ**  (hydrolysis)  ↔  **Phosphorylation** regenerates ATP', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  const u1 = chip(atpG, 'Na⁺/K⁺ active pump', { size: 16, fill: '#1E293B', stroke: '#38BDF8', sw: 2 }); tr(u1, -210, 142);
  const u2 = chip(atpG, 'Anabolic synthesis', { size: 16, fill: '#1E293B', stroke: '#56D69B', sw: 2 }); tr(u2, 0, 142);
  const u3 = chip(atpG, 'Myosin movement', { size: 16, fill: '#1E293B', stroke: '#F5B731', sw: 2 }); tr(u3, 210, 142);

  // 2. Aerobic vs Anaerobic Respiration ('aeroanaero')
  const aaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, aaG);
  T(aaG, 0, -184, 'AEROBIC vs ANAEROBIC CELL RESPIRATION (SL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Aerobic
  E('rect', { x: -328, y: -148, width: 312, height: 344, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 3 }, aaG);
  T(aaG, -172, -112, 'AEROBIC (REQUIRES O₂)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mit = mitochondrion(aaG, 180, 76, { glow: true }); tr(mit, -172, -40);
  T(aaG, -172, 30, 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(aaG, -172, 64, 'Cytosol + Mitochondria', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const aeroChip = chip(aaG, 'HIGH YIELD: ~32–36 ATP', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#56D69B' }); tr(aeroChip, -172, 118);
  T(aaG, -172, 168, 'Complete oxidation of glucose', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Right: Anaerobic
  E('rect', { x: 16, y: -148, width: 312, height: 344, rx: 16, fill: 'rgba(245,158,11,0.10)', stroke: '#F59E0B', 'stroke-width': 3 }, aaG);
  T(aaG, 172, -112, 'ANAEROBIC (NO O₂)', { size: 19, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  T(aaG, 172, -76, 'Cytosol only · Restores NAD⁺', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const anaChip = chip(aaG, 'FAST · 2 NET ATP ONLY', { size: 17, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(anaChip, 172, -26);
  E('rect', { x: 34, y: 12, width: 276, height: 74, rx: 12, fill: 'rgba(236,72,153,0.12)', stroke: '#F472B6', 'stroke-width': 2 }, aaG);
  T(aaG, 172, 42, 'Mammals (skeletal muscle):', { size: 16, weight: 800, anchor: 'middle', fill: '#F9A8D4', font: FB });
  T(aaG, 172, 68, 'Glucose → **2 lactate (0 CO₂)**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: 34, y: 102, width: 276, height: 74, rx: 12, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2 }, aaG);
  T(aaG, 172, 132, 'Yeast & plants (brewing/bread):', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(aaG, 172, 158, 'Glucose → **2 ethanol + 2 CO₂**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Respirometer with KOH & Glass-Bead Thermobarometer ('respiro')
  const respG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, respG);
  T(respG, 0, -184, 'RESPIROMETER: MEASURING O₂ UPTAKE (SL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left test tube (experimental: seeds + KOH)
  const ttL = testTube(respG, 84, 188, { level: 0.25, liquid: '#CBD5E1' }); tr(ttL, -220, -24);
  T(respG, -220, 96, 'KOH / Soda lime', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Wire mesh + germinating seeds
  E('line', { x1: -260, y1: -4, x2: -180, y2: -4, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '5 3' }, respG);
  [[-234, -24], [-210, -30], [-196, -18], [-222, -42]].forEach(([sx, sy]) => E('ellipse', { cx: sx, cy: sy, rx: 11, ry: 7, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 1.5 }, respG));
  T(respG, -220, -138, 'Germinating seeds', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right test tube (thermobarometer control: glass beads)
  const ttR = testTube(respG, 84, 188, { level: 0.25, liquid: '#CBD5E1' }); tr(ttR, 220, -24);
  [200, 220, 240, 210, 232].forEach((bx, i) => E('circle', { cx: bx, cy: -22 - (i % 2) * 16, r: 9, fill: ball('#94A3B8', '#475569') }, respG));
  T(respG, 220, -138, 'Glass-bead control', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(respG, 220, 96, 'Thermobarometer', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Manometer U-tube connecting left & right tubes
  E('path', { d: 'M -220,-118 L -220,-104 L -126,-104 L -126,34 L 126,34 L 126,-104 L 220,-104 L 220,-118', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 14, 'stroke-linejoin': 'round' }, respG);
  E('path', { d: 'M -220,-118 L -220,-104 L -126,-104 L -126,34 L 126,34 L 126,-104 L 220,-104 L 220,-118', fill: 'none', stroke: '#0F172A', 'stroke-width': 8, 'stroke-linejoin': 'round' }, respG);
  // Sliding red indicator liquid drop inside horizontal capillary
  const drop = E('rect', { x: 20, y: 29, width: 42, height: 10, rx: 4, fill: '#EF4444' }, respG);
  const dArr = arrow(respG, 72, -16, -68, -16, { color: '#FFE45C', width: 4, head: 12 });
  T(respG, 0, -40, 'Meniscus shifts', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(respG, 0, 70, 'toward seeds (O₂ used)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(respG, 0, 144, 'KOH absorbs all **CO₂** → volume drop = **O₂ consumed** directly!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(respG, 0, 182, 'Volume: **V = πr²d**   ·   Rate: **V ÷ (t × m)**   ·   Controls T & pressure', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 4. [HL] Glycolysis (Cytosol) + Link Reaction (Matrix) ('glylink')
  const glG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, glG);
  T(glG, 0, -184, '[HL] GLYCOLYSIS (CYTOSOL) → LINK REACTION (MATRIX)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Glycolysis
  E('rect', { x: -328, y: -146, width: 304, height: 320, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, glG);
  T(glG, -176, -112, '1. GLYCOLYSIS (CYTOSOL)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cGlu = chip(glG, 'Glucose (6C)', { size: 17, fill: '#78350F', stroke: '#F5B731', sw: 2 }); tr(cGlu, -176, -64);
  T(glG, -176, -18, '−2 ATP phosphorylation → 2×3C TP', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  arrow(glG, -176, -42, -176, 18, { color: '#38BDF8', width: 3.5, head: 10 });
  const cPyr = chip(glG, '2 Pyruvate (3C)', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5 }); tr(cPyr, -176, 44);
  T(glG, -176, 102, 'Yields per glucose:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(glG, -176, 130, '**2 net ATP** (4 gross) + **2 NADH**', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  // Right: Link Reaction
  E('rect', { x: 24, y: -146, width: 304, height: 320, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 3 }, glG);
  T(glG, 176, -112, '2. LINK REACTION (MATRIX)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(glG, 176, -72, 'Oxidative decarboxylation', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const cAc = chip(glG, '2 Acetyl-CoA (2C)', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5 }); tr(cAc, 176, -12);
  T(glG, 176, 48, 'Per pyruvate: 1 CO₂ · 1 NADH', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const lkBox = chip(glG, 'PER GLUCOSE (×2): 2 CO₂ · 2 NADH', { size: 15, fill: '#3B0764', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' }); tr(lkBox, 176, 108);
  T(glG, 176, 152, 'Enters Krebs cycle in matrix!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Bridge arrow cleanly across gap between compartments
  const glBridge = arrow(glG, -22, 16, 22, 16, { color: '#FFE45C', width: 5, head: 13 });
  T(glG, 0, 202, '1 glucose → **2 pyruvates** → ALWAYS double link reaction outputs per glucose!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 5. [HL] Krebs Cycle ('krebs')
  const krG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, krG);
  T(krG, 0, -184, '[HL] KREBS CYCLE (MITOCHONDRIAL MATRIX)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left rotating cycle ring
  const krRing = G(krG); tr(krRing, -142, 14);
  E('circle', { r: 108, fill: 'none', stroke: '#A78BFA', 'stroke-width': 6, 'stroke-dasharray': '155 18' }, krRing);
  E('circle', { cx: 108, cy: 0, r: 10, fill: '#FFE45C' }, krRing);
  // Cycle labels
  const cAco = chip(krG, 'Acetyl-CoA (2C)', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2 }); tr(cAco, -142, -134);
  arrow(krG, -142, -112, -142, -88, { color: '#56D69B', width: 3.5, head: 10 });
  const cCit = chip(krG, 'Citrate (6C)', { size: 16, fill: '#4C1D95', stroke: '#C4B5FD', sw: 2 }); tr(cCit, -48, -56);
  const cOxa = chip(krG, 'Oxaloacetate (4C)', { size: 15, fill: '#1E3A8A', stroke: '#60A5FA', sw: 2 }); tr(cOxa, -228, -56);
  T(krG, -142, 16, '2 decarboxylations', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(krG, -142, 38, '+ 4 oxidations', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(krG, -142, 152, 'Regenerates 4C oxaloacetate', { size: 15.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  // Right tally card
  E('rect', { x: 42, y: -144, width: 288, height: 328, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 3 }, krG);
  T(krG, 186, -108, 'PER 1 TURN (1 PYRUVATE)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(krG, 186, -74, '2 CO₂ · 3 NADH · 1 FADH₂ · 1 ATP', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('line', { x1: 64, y1: -44, x2: 308, y2: -44, stroke: '#475569', 'stroke-width': 2 }, krG);
  const x2Tag = chip(krG, '×2 PER GLUCOSE!', { size: 18, fill: '#B91C1C', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' }); tr(x2Tag, 186, -8);
  T(krG, 186, 44, '**4 CO₂**  released', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(krG, 186, 80, '**6 NADH**  to ETC', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(krG, 186, 116, '**2 FADH₂**  to ETC', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
  T(krG, 186, 152, '**2 ATP**  (substrate-level)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 6. Showpiece: [HL] Mitochondrial Crista Chemiosmosis ('chemi')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -186, '[HL] OXIDATIVE PHOSPHORYLATION & CHEMIOSMOSIS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: Intermembrane space
  E('rect', { x: -328, y: -156, width: 656, height: 92, rx: 12, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 2.5 }, chG);
  T(chG, -312, -130, 'INTERMEMBRANE SPACE — High [H⁺], low pH (Mito-IMS)', { size: 17, weight: 800, fill: '#FDE68A' });
  const hTops = [-250, -160, -70, 20, 100, 195].map(x => {
    const h = G(chG);
    E('circle', { r: 14, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2 }, h);
    T(h, 0, 5, 'H⁺', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    tr(h, x, -94);
    return { h, x };
  });
  // Middle: Inner membrane (Crista)
  E('rect', { x: -328, y: -64, width: 656, height: 74, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, chG);
  T(chG, -314, -22, 'Crista', { size: 15, weight: 800, fill: '#CBD5E1' });
  // ETC complexes I, III, IV
  [[-200, 'I'], [-80, 'III'], [40, 'IV']].forEach(([cx, lbl]) => {
    E('rect', { x: cx - 34, y: -74, width: 68, height: 94, rx: 12, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, chG);
    T(chG, cx, -19, lbl, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Electron wire & moving electron dots
  E('path', { d: 'M -200,-34 L -80,-34 L 40,-34', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, chG);
  const eDots = [0, 1, 2].map(() => E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, chG));
  // H+ pump arrows UP
  arrow(chG, -200, 32, -200, -96, { color: '#FB923C', width: 3.5, head: 11 });
  arrow(chG, 40, 32, 40, -96, { color: '#FB923C', width: 3.5, head: 11 });
  // ATP Synthase channel on right
  E('rect', { x: 196, y: -78, width: 92, height: 102, rx: 16, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 3 }, chG);
  T(chG, 242, -32, 'ATP', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(chG, 242, -8, 'Synthase', { size: 16, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  const hFlow = E('circle', { cx: 242, cy: -80, r: 10, fill: '#FFE45C', stroke: '#14532D', 'stroke-width': 2 }, chG);
  arrow(chG, 242, -96, 242, 54, { color: '#56D69B', width: 4.5, head: 13 });
  // Bottom: Matrix
  E('rect', { x: -328, y: 10, width: 656, height: 158, rx: 12, fill: 'rgba(22,163,74,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, chG);
  T(chG, -312, 154, 'MITOCHONDRIAL MATRIX — Low [H⁺]', { size: 16, weight: 800, fill: '#86EFAC' });
  T(chG, -200, 68, 'NADH / FADH₂', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(chG, -200, 94, 'donate e⁻ + H⁺', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(chG, 40, 68, 'Terminal acceptor:', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(chG, 40, 94, '**½ O₂ + 2e⁻ + 2H⁺ → H₂O**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(chG, 242, 82, '**ADP + Pᵢ → ATP**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });
  T(chG, 242, 110, '(Chemiosmosis)', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(chG, 0, 200, 'No O₂ → ETC backs up → NADH stays reduced → Link & Krebs ALL stall!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 7. [HL] Lipids vs Carbohydrates & 24-Hr Plant Respiration ('lipids')
  const lipG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, lipG);
  T(lipG, 0, -178, '[HL] LIPIDS vs CARBOHYDRATES & PLANT RESPIRATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mLip = meter(lipG, { w: 590, h: 36, color: '#F59E0B', label: 'Lipids (β-oxidation → 2C acetyl-CoA): ~2× energy/g (AEROBIC ONLY)', labelSize: 16 }); tr(mLip, -295, -82);
  const mCarb = meter(lipG, { w: 590, h: 36, color: '#38BDF8', label: 'Carbohydrates (glucose): ~1× energy/g (aerobic OR anaerobic)', labelSize: 16 }); tr(mCarb, -295, 12);
  E('rect', { x: -315, y: 88, width: 630, height: 102, rx: 16, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 3 }, lipG);
  T(lipG, 0, 126, 'MYTH BUSTED: PLANTS RESPIRE 24 HOURS A DAY!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lipG, 0, 162, 'Daylight photosynthesis exceeds respiration (net CO₂ in) — respiration NEVER stops!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  d.shot(0, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('aeroanaero') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('respiro') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('glylink') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('krebs') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('chemi') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lipids') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(atpG, at('atp') + 0.06, end('atp') + 0.2, 780, 385);
  d.pop(aaG, at('aeroanaero') + 0.06, end('aeroanaero') + 0.2, 780, 385);
  d.pop(respG, at('respiro') + 0.06, end('respiro') + 0.2, 780, 385);
  d.pop(glG, at('glylink') + 0.06, end('glylink') + 0.2, 780, 385);
  d.pop(krG, at('krebs') + 0.06, end('krebs') + 0.2, 780, 385);
  d.pop(chG, at('chemi') + 0.06, end('chemi') + 0.2, 780, 385);
  d.pop(lipG, at('lipids') + 0.06, end('lipids') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('atp') && t <= end('atp') + 0.3) {
      const f = wave(t, 2.2);
      tr(p3G, lerp(150, 224, f), -8);
      op(pBond, 1 - f * 0.9);
      atpSpark.upd(t);
      op(atpSpark, f);
    }
    if (t >= at('aeroanaero') && t <= end('aeroanaero') + 0.3) mit.upd(t);
    if (t >= at('respiro') && t <= end('respiro') + 0.3) {
      const p = P(t, at('respiro') + 0.3, end('respiro') - at('respiro') - 0.8, ease);
      attr(drop, 'x', lerp(42, -78, p));
    }
    if (t >= at('krebs') && t <= end('krebs') + 0.3) tr(krRing, -142, 14, 1, (t * 42) % 360);
    if (t >= at('chemi') && t <= end('chemi') + 0.3) {
      hTops.forEach(({ h, x }, i) => tr(h, x, -94 + Math.sin(t * 3 + i) * 5));
      eDots.forEach((ed, i) => {
        const f = ((t * 0.55 + i / 3) % 1);
        attr(ed, 'cx', lerp(-200, 40, f)); attr(ed, 'cy', -34);
      });
      const hf = ((t * 0.7) % 1);
      attr(hFlow, 'cy', lerp(-94, 48, hf));
    }
    if (t >= at('lipids') && t <= end('lipids') + 0.4) {
      const p = P(t, at('lipids') + 0.25, 1.2, easeOut);
      mLip.set(0.94 * p);
      mCarb.set(0.47 * p);
    }
  };
});
