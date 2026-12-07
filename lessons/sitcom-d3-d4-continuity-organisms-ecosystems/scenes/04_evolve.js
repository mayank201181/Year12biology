/* Scene 4: D4.1 Natural selection & Hardy-Weinberg (SL + HL).
   Covers 5-step natural selection pipeline + banned Lamarckian words, classic IB cases (MRSA, Daphne Major
   Geospiza fortis +4%, Biston betularia), sexual selection vs [HL] artificial selection, [HL] animated
   stabilizing/directional/disruptive curves, [HL] Hardy-Weinberg equations & 5 assumptions, [HL] animated
   Punnett area square & 2,500 sheep + CF carrier calculations, and [HL] genetic drift bottleneck vs founder. */
scene('evolve', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('dr_ho'); d.who('nina'); d.who('codon'); d.who('atp');

  // 1. 5-Step Natural Selection + Banned Words ('natselec')
  const nsG = G(d.fg);
  const nsSteps = ibbioSteps(nsG, 'NATURAL SELECTION: 5 LINKED STEPS (SL)', [
    ['1 · VARIATION', 'Pre-existing **random** variation (meiosis)'],
    ['2 · EXCESS', '**Overproduction** beyond local resources'],
    ['3 · PRESSURE', 'Abiotic & biotic **selection pressures**'],
    ['4 · FITNESS', '**Differential survival** & reproduction'],
    ['5 · EVOLVE', 'Advantageous **allele frequency** rises!'],
  ], { w: 720, stroke: IBBIO.emerald });
  tr(nsSteps, 0, -28);
  const banBar = chip(nsG, 'BAN IN IB ANSWERS:  ✗ NEED   ✗ TRY   ✗ BACTERIA BECOME IMMUNE', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(banBar, 0, 212);

  // 2. Classic IB Case Studies ('cases')
  const casG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -184, 'THREE CLASSIC IB NATURAL SELECTION CASE STUDIES', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const caseItems = [
    ['MRSA ANTIBIOTIC RESISTANCE', '#FF6B6B', 'Random mutation / plasmid exists **BEFORE** exposure → methicillin kills susceptible bacteria → resistant cells survive & divide!'],
    ['GALÁPAGOS FINCHES (Daphne Major, 1977)', '#38BDF8', 'Drought killed 85% & removed soft seeds → deeper-beaked **Geospiza fortis** cracked hard Tribulus seeds → beak depth **+4%** in 1 gen!'],
    ['PEPPERED MOTHS (Biston betularia)', '#34D399', 'Industrial soot darkened bark → birds ate light moths → **melanic allele** rose → Clean Air laws reversed predation back to light!'],
  ];
  caseItems.forEach(([title, col, txt], i) => {
    const yy = -102 + i * 124;
    E('rect', { x: -328, y: yy - 46, width: 656, height: 108, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2.5 }, casG);
    T(casG, -308, yy - 16, title, { size: 18, weight: 800, fill: col });
    const lns = ibbioWrap(txt, 17, 616, FB, 700);
    lns.forEach((l, k) => T(casG, -308, yy + 14 + k * 24, l, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
  });

  // 3. Sexual Selection (SL) vs Artificial Selection [HL] ('sexart')
  const saG = ibbioCompare(d.fg,
    { title: 'SEXUAL SELECTION (SL)', col: '#F06A8A',
      body: '• Favours traits boosting **mating success** despite survival costs\n• **Intrasexual:** male stag antlers fighting rivals\n• **Intersexual:** peahens choosing elaborate **peacock trains**' },
    { title: 'ARTIFICIAL SELECTION [HL]', col: '#34D399',
      body: '• Humans intentionally choose breeding parents\n• **Brassica oleracea** → broccoli, kale, cabbage, sprouts\n• Rapid change, but narrows gene pool → **inbreeding depression**' },
    { w: 720 });

  // 4. SHOWPIECE 1: [HL] Animated Three Modes of Selection ('modes')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, modG);
  T(modG, 0, -184, '[HL] THREE MODES OF NATURAL SELECTION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeModeBox = (cx, title, col, sub1, sub2) => {
    E('rect', { x: cx - 104, y: -144, width: 208, height: 296, rx: 14, fill: 'rgba(15,23,42,0.86)', stroke: col, 'stroke-width': 2.5 }, modG);
    T(modG, cx, -114, title, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: cx - 88, y1: 42, x2: cx + 88, y2: 42, stroke: '#94A3B8', 'stroke-width': 2 }, modG);
    // Dashed original bell
    E('path', { d: `M${cx - 82},41 Q${cx},-78 ${cx + 82},41`, fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, modG);
    T(modG, cx, 80, sub1, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(modG, cx, 108, sub2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  };
  makeModeBox(-224, 'STABILIZING', '#34D399', 'Mean same · Var ↓', 'Human birth weight');
  makeModeBox(0, 'DIRECTIONAL', '#38BDF8', 'Mean shifts →', 'MRSA · Finch beaks');
  makeModeBox(224, 'DISRUPTIVE', '#FB923C', 'Bimodal · Var ↑', 'Seedcracker finches');

  const pStab = E('path', { d: 'M-274,41 Q-224,-105 -174,41 Z', fill: 'rgba(52,211,153,0.35)', stroke: '#34D399', 'stroke-width': 3.5 }, modG);
  const pDir = E('path', { d: 'M-44,41 Q26,-78 88,41 Z', fill: 'rgba(56,189,248,0.35)', stroke: '#38BDF8', 'stroke-width': 3.5 }, modG);
  const pDis = E('path', { d: 'M140,41 Q178,-78 224,18 Q270,-78 308,41 Z', fill: 'rgba(251,146,60,0.38)', stroke: '#FB923C', 'stroke-width': 3.5 }, modG);
  T(modG, 0, 190, 'Dashed grey = original population  ·  Shaded curve = after selection!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. [HL] Hardy-Weinberg Null Model & 5 Assumptions ('hweeq')
  const hweG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, hweG);
  T(hweG, 0, -184, '[HL] HARDY–WEINBERG EQUILIBRIUM (NULL MODEL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eq1 = chip(hweG, 'p + q = 1', { size: 24, fill: '#1E1B4B', stroke: '#A78BFA', sw: 3, color: '#FFE45C' }); tr(eq1, -185, -118);
  const eq2 = chip(hweG, 'p² + 2pq + q² = 1', { size: 24, fill: '#1E1B4B', stroke: '#38BDF8', sw: 3, color: '#56D69B' }); tr(eq2, 125, -118);
  T(hweG, 0, -68, 'p² = AA (homo. dom.)  ·  2pq = Aa (carriers)  ·  q² = aa (homo. rec.)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const assump = [
    ['1. LARGE population', 'No genetic drift (sampling error)', '#34D399'],
    ['2. RANDOM mating', 'No sexual selection or inbreeding', '#38BDF8'],
    ['3. NO net mutation', 'No new alleles enter the gene pool', '#FFE45C'],
    ['4. NO migration', 'Closed population (no gene flow)', '#A78BFA'],
    ['5. NO selection', 'All genotypes have equal fitness', '#F06A8A'],
  ];
  assump.forEach(([a, b, col], i) => {
    const yy = -24 + i * 40;
    E('rect', { x: -322, y: yy - 17, width: 644, height: 34, rx: 8, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 1.8 }, hweG);
    T(hweG, -304, yy + 6, a, { size: 16, weight: 800, fill: col });
    T(hweG, -60, yy + 6, b, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
  });
  T(hweG, 0, 198, 'Mnemonic: **Large Random Mutations Migrate Never** · Departure via χ² = evolution!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE 2: [HL] Hardy-Weinberg Worked Math & Area Square ('hwemath')
  const hmG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, hmG);
  T(hmG, 0, -190, '[HL] WORKED HARDY–WEINBERG: START FROM q²!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Scaled Punnett Area Square for p=0.8, q=0.2 (220x220 box: 176px p, 44px q)
  const sqX = -318, sqY = -140, sP = 176, sQ = 44;
  T(hmG, sqX + sP / 2, sqY - 12, 'p = 0.80', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hmG, sqX + sP + sQ / 2, sqY - 12, 'q = 0.2', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  E('rect', { x: sqX, y: sqY, width: sP, height: sP, fill: 'rgba(52,211,153,0.28)', stroke: '#34D399', 'stroke-width': 2.5 }, hmG);
  T(hmG, sqX + sP / 2, sqY + sP / 2 - 4, 'BB = p²', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hmG, sqX + sP / 2, sqY + sP / 2 + 22, '0.64 (1,600)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: sqX + sP, y: sqY, width: sQ, height: sP, fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hmG);
  T(hmG, sqX + sP + sQ / 2, sqY + sP / 2 + 5, 'pq', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  E('rect', { x: sqX, y: sqY + sP, width: sP, height: sQ, fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hmG);
  T(hmG, sqX + sP / 2, sqY + sP + 28, 'Bb = pq = 0.16', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const q2Box = E('rect', { x: sqX + sP, y: sqY + sP, width: sQ, height: sQ, fill: 'rgba(251,146,60,0.45)', stroke: '#FFE45C', 'stroke-width': 3 }, hmG);
  T(hmG, sqX + sP + sQ / 2, sqY + sP + 28, 'q²', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hmG, sqX + 110, sqY + 252, '1,600 + 800 + 100 = 2,500 ✓', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Step-by-step sheep + CF comparison
  E('rect', { x: -58, y: -152, width: 386, height: 186, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hmG);
  T(hmG, 135, -124, '2,500 SHEEP (100 BLACK bb)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hmG, -42, -92, '1. **q²** = 100 ÷ 2,500 = **0.04**', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(hmG, -42, -62, '2. **q** = √0.04 = **0.20**  →  **p** = 1 − 0.20 = **0.80**', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(hmG, -42, -32, '3. **2pq** = 2 × 0.80 × 0.20 = **0.32** (32%)', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(hmG, -42, 0, '4. Carriers = 0.32 × 2,500 = **800 sheep**!', { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -58, y: 48, width: 386, height: 112, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, hmG);
  T(hmG, 135, 76, 'CYSTIC FIBROSIS (1 in 2,500)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(hmG, 135, 106, 'q² = 0.0004 → q = 0.02 → p = 0.98', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(hmG, 135, 136, '**2pq = 0.0392** (~1 in 25 = **98 carriers**!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hmG, 0, 198, 'Carriers outnumber affected ~100 : 1 — hiding recessive alleles for millennia!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. [HL] Genetic Drift: Bottleneck vs Founder Effect ('drift')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, drG);
  T(drG, 0, -184, '[HL] GENETIC DRIFT: RANDOM CHANGE IN SMALL POPULATIONS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bottleneck
  E('rect', { x: -328, y: -146, width: 312, height: 296, rx: 16, fill: 'rgba(251,146,60,0.10)', stroke: '#FB923C', 'stroke-width': 2.5 }, drG);
  T(drG, -172, -114, 'POPULATION BOTTLENECK', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Bottle silhouette
  E('path', { d: 'M-255,-84 L-89,-84 L-145,-12 L-145,26 L-199,26 L-199,-12 Z', fill: 'rgba(255,255,255,0.08)', stroke: '#CBD5E1', 'stroke-width': 3 }, drG);
  const cols = ['#38BDF8', '#F59E0B', '#F06A8A', '#34D399', '#A78BFA', '#38BDF8', '#F59E0B', '#34D399'];
  cols.forEach((c, i) => E('circle', { cx: -225 + (i % 4) * 34, cy: -64 + Math.floor(i / 4) * 26, r: 10, fill: c }, drG));
  const surv = [E('circle', { cx: -180, cy: 48, r: 11, fill: '#38BDF8' }, drG), E('circle', { cx: -154, cy: 52, r: 11, fill: '#38BDF8' }, drG), E('circle', { cx: -168, cy: 74, r: 11, fill: '#F59E0B' }, drG)];
  T(drG, -172, 108, 'Catastrophe slashes population', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(drG, -172, 134, 'Northern elephant seals · Cheetahs', { size: 15, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });

  // Right: Founder Effect
  E('rect', { x: 16, y: -146, width: 312, height: 296, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, drG);
  T(drG, 172, -114, 'FOUNDER EFFECT', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('ellipse', { cx: 102, cy: -14, rx: 64, ry: 52, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2.5 }, drG);
  T(drG, 102, 56, 'Mainland', { size: 14.5, weight: 700, anchor: 'middle', fill: '#6EE7B7' });
  E('ellipse', { cx: 256, cy: -14, rx: 46, ry: 38, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 2.5 }, drG);
  T(drG, 256, 44, 'New Island', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A' });
  arrow(drG, 168, -22, 206, -22, { color: '#FFE45C', width: 4 });
  E('circle', { cx: 244, cy: -18, r: 10, fill: '#F06A8A' }, drG);
  E('circle', { cx: 268, cy: -8, r: 10, fill: '#F06A8A' }, drG);
  T(drG, 172, 108, 'Tiny subgroup colonises new area', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(drG, 172, 134, 'Old Order Amish polydactyly', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(drG, 0, 190, 'Random sampling error — even beneficial alleles can be lost by chance!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cases') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sexart') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('modes') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hweeq') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('hwemath') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('drift') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } });

  d.pop(nsG, at('natselec') + 0.06, end('natselec') + 0.2, 780, 385);
  d.pop(casG, at('cases') + 0.06, end('cases') + 0.2, 780, 385);
  d.pop(saG, at('sexart') + 0.06, end('sexart') + 0.2, 780, 385);
  d.pop(modG, at('modes') + 0.06, end('modes') + 0.2, 780, 385);
  d.pop(hweG, at('hweeq') + 0.06, end('hweeq') + 0.2, 780, 385);
  d.pop(hmG, at('hwemath') + 0.06, end('hwemath') + 0.2, 780, 385);
  d.pop(drG, at('drift') + 0.06, end('drift') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('natselec') && t <= end('natselec') + 0.3) {
      const f = clamp((t - at('natselec')) / Math.max(1, end('natselec') - at('natselec')));
      nsSteps.step(1 + f * 4.8);
      op(banBar, P(t, mid('natselec', 0.62), 0.35, pop));
    }
    if (t >= at('modes') && t <= end('modes') + 0.3) {
      op(pStab, P(t, at('modes') + 0.2, 0.7, easeOut));
      op(pDir, P(t, mid('modes', 0.32), 0.7, easeOut));
      op(pDis, P(t, mid('modes', 0.62), 0.7, easeOut));
    }
    if (t >= at('hwemath') && t <= end('hwemath') + 0.3) {
      q2Box.style.opacity = (0.65 + 0.35 * wave(t, 1.0)).toFixed(3);
    }
    if (t >= at('drift') && t <= end('drift') + 0.3) {
      surv.forEach((s, i) => tr(s, 0, Math.sin(t * 2.4 + i) * 4));
    }
  };
});
