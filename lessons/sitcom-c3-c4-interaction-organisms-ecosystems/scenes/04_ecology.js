/* Scene 4: C4.1 Sampling, chi-squared & communities (SL).
   Covers random quadrats vs Lincoln index N = (M*n)/m (woodlice 75*80/15 = 400 + mark-loss overestimate),
   animated Sigmoid growth curve (E-T-P & carrying capacity K, density-dependent vs independent),
   2x2 chi-squared test framework & worked rocky-shore barnacles/dogwhelks table (chi2 = 14.0625 > 3.841, df = 1),
   competition/allelopathy + 3 mandatory IB mutualisms (+/+), and lagged hare-lynx cycles + top-down/bottom-up/Wolbachia. */
scene('ecology', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('atp'); d.who('dr_ho'); d.who('nina');

  // 1. SHOWPIECE 1: Random Quadrats + Lincoln Index Woodlice Recapture ('sampling')
  const smpG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, smpG);
  T(smpG, 0, -186, 'C4.1 POPULATION SAMPLING: QUADRATS vs LINCOLN INDEX', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Random Quadrats (sessile)
  E('rect', { x: -328, y: -148, width: 292, height: 294, rx: 14, fill: 'rgba(34,197,94,0.08)', stroke: '#22C55E', 'stroke-width': 2.5 }, smpG);
  T(smpG, -182, -116, 'RANDOM QUADRATS (Sessile)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 4x4 coordinate grid with 3 glowing random quadrats
  for (let r = 0; r <= 4; r++) {
    E('line', { x1: -282, y1: -96 + r * 32, x2: -82, y2: -96 + r * 32, stroke: '#334155', 'stroke-width': 2 }, smpG);
    E('line', { x1: -282 + r * 50, y1: -96, x2: -282 + r * 50, y2: 32, stroke: '#334155', 'stroke-width': 2 }, smpG);
  }
  const qSquares = [[-232, -96], [-132, -64], [-282, 0]].map(([qx, qy]) =>
    E('rect', { x: qx + 2, y: qy + 2, width: 46, height: 28, rx: 4, fill: 'rgba(52,211,153,0.35)', stroke: '#FFE45C', 'stroke-width': 2.5 }, smpG)
  );
  T(smpG, -182, 66, 'Random (x, y) cuts bias!\n**N = mean × (total ÷ quadrat)**',
    { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
  T(smpG, -182, 120, 'Plants · Barnacles · Coral', { size: 14, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Right box: Lincoln Index (motile) + worked woodlice + bias warning
  E('rect', { x: -16, y: -148, width: 344, height: 294, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, smpG);
  T(smpG, 156, -116, 'LINCOLN INDEX (Motile Animals)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(smpG, 156, -80, '**N = (M × n) / m**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(smpG, 4, -44, '• **M = 75** marked & released\n• **n = 80** caught in 2nd sample\n• **m = 15** marked recaptures\n• **N = (75 × 80) ÷ 15 = 400** woodlice',
    { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  E('rect', { x: 2, y: 66, width: 308, height: 64, rx: 10, fill: 'rgba(239,68,68,0.20)', stroke: '#EF4444', 'stroke-width': 2 }, smpG);
  T(smpG, 156, 92, 'BIAS TRAP: Lost marks / predation', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(smpG, 156, 114, 'Smaller **m** → **OVERESTIMATES N**!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  T(smpG, 0, 188, 'Assumes closed population, permanent marks, random mixing & equal catchability!',
    { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 2. Animated Sigmoid Population Growth Curve ('sigmoid')
  const sigG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, sigG);
  T(sigG, 0, -186, 'SIGMOID (LOGISTIC) GROWTH CURVE — E-T-P & CARRYING CAPACITY K', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left graph: x [-308..82], y [96..-128]
  E('rect', { x: -308, y: -124, width: 122, height: 220, fill: 'rgba(34,197,94,0.10)' }, sigG);
  E('rect', { x: -186, y: -124, width: 120, height: 220, fill: 'rgba(245,183,49,0.10)' }, sigG);
  E('rect', { x: -66, y: -124, width: 148, height: 220, fill: 'rgba(56,189,248,0.10)' }, sigG);
  E('line', { x1: -308, y1: 96, x2: 88, y2: 96, stroke: '#CBD5E1', 'stroke-width': 2.5 }, sigG);
  E('line', { x1: -308, y1: -134, x2: -308, y2: 96, stroke: '#CBD5E1', 'stroke-width': 2.5 }, sigG);
  // Carrying capacity K line
  E('line', { x1: -308, y1: -86, x2: 84, y2: -86, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, sigG);
  T(sigG, 80, -64, 'Carrying capacity (K)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
  const sigCurve = E('path', {
    d: 'M-302,90 C-256,88 -216,66 -180,6 C-146,-54 -108,-82 -60,-85 C-22,-88 0,-80 30,-88 C52,-94 68,-82 82,-86',
    fill: 'none', stroke: '#34D399', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, sigG);
  T(sigG, -247, -108, 'E: Exp.', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sigG, -126, -108, 'T: Trans.', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sigG, 8, -108, 'P: Plateau', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sigG, -244, 74, 'b+i ≫ d+e', { size: 13.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(sigG, 10, -38, 'b+i ≈ d+e', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(sigG, -112, 126, 'Time', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(sigG, -334, -18, 'N', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right boxes: Density-dependent vs independent
  E('rect', { x: 104, y: -130, width: 226, height: 120, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, sigG);
  T(sigG, 217, -102, 'DENSITY-DEPENDENT', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sigG, 118, -74, 'Scale with density (set K):\n• Competition & waste\n• Disease, predation',
    { size: 14, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });

  E('rect', { x: 104, y: 6, width: 226, height: 118, rx: 12, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, sigG);
  T(sigG, 217, 34, 'DENSITY-INDEPENDENT', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sigG, 118, 62, 'Strike at ANY density:\n• Wildfires & floods\n• Hurricanes & frosts',
    { size: 14, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });

  T(sigG, 0, 186, 'Negative feedback from density-dependent factors stabilizes populations around **K**!',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 3 & 4. SHOWPIECE 2: 2x2 Chi-Squared Test & Worked Rocky-Shore Table ('chisquare' + 'chimatch')
  const chiG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, chiG);
  const chiTitle = T(chiG, 0, -186, '2 × 2 CHI-SQUARED (χ²) TEST OF SPECIES ASSOCIATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Phase A ('chisquare'): Rules & formula card
  const chiRules = G(chiG);
  E('rect', { x: -326, y: -146, width: 652, height: 136, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, chiRules);
  T(chiRules, -304, -114, '• **H₀ (Null):** Two species are distributed **independently** (no association)', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(chiRules, -304, -80, '• **H₁ (Alt):** Statistically significant **association** between the two species', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(chiRules, -304, -46, '• Expected: **E = (row total × col total) / grand total**  ·  **χ² = Σ((O − E)² / E)**', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });

  E('rect', { x: -326, y: 12, width: 652, height: 126, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, chiRules);
  T(chiRules, 0, 48, 'DEGREES OF FREEDOM & CRITICAL VALUE (p = 0.05)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiRules, 0, 86, '**df = (r − 1)(c − 1) = (2 − 1)(2 − 1) = 1**   →   Critical value = **3.841**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(chiRules, 0, 120, 'If χ² > 3.841: **reject H₀**! Check "Both present": O > E (+), O < E (−).', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  // Phase B ('chimatch'): Worked 2x2 table (Barnacles & Dogwhelks, 100 quadrats)
  const chiWork = G(chiG);
  // Table header & cells (left side)
  E('rect', { x: -332, y: -144, width: 396, height: 222, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, chiWork);
  const colsX = [-324, -208, -110, -14];
  T(chiWork, -266, -118, '100 Quadrats', { size: 13.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(chiWork, -159, -118, 'Whelk +', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(chiWork, -62, -118, 'Whelk −', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(chiWork, 24, -118, 'Total', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -326, y1: -104, x2: 58, y2: -104, stroke: '#475569', 'stroke-width': 2 }, chiWork);
  E('line', { x1: -326, y1: -34, x2: 58, y2: -34, stroke: '#475569', 'stroke-width': 1.5 }, chiWork);
  E('line', { x1: -326, y1: 36, x2: 58, y2: 36, stroke: '#475569', 'stroke-width': 2 }, chiWork);

  T(chiWork, -266, -64, 'Barnacle +', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chiWork, -159, -74, 'O = 45', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiWork, -159, -52, 'E = 36', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(chiWork, -62, -74, 'O = 15', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(chiWork, -62, -52, 'E = 24', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(chiWork, 24, -64, '60', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(chiWork, -266, 6, 'Barnacle −', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chiWork, -159, -4, 'O = 15', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(chiWork, -159, 18, 'E = 24', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(chiWork, -62, -4, 'O = 25', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(chiWork, -62, 18, 'E = 16', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(chiWork, 24, 6, '40', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(chiWork, -266, 62, 'Total', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiWork, -159, 62, '60', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiWork, -62, 62, '40', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiWork, 24, 62, '100', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right calculation column inside chiWork
  E('rect', { x: 80, y: -144, width: 252, height: 222, rx: 12, fill: 'rgba(34,197,94,0.10)', stroke: '#22C55E', 'stroke-width': 2.5 }, chiWork);
  T(chiWork, 206, -114, 'χ² = Σ((O − E)² / E)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chiWork, 96, -80, '• 81/36 = **2.25**\n• 81/24 = **3.375** (×2)\n• 81/16 = **5.0625**\n• Sum = **14.0625**\n• **14.06 > 3.841** (df = 1)\n→ **REJECT H₀!**',
    { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // Verdict bar at bottom of chiWork
  const chiVerd = G(chiWork);
  E('rect', { x: -332, y: 94, width: 664, height: 58, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, chiVerd);
  T(chiVerd, 0, 119, 'Observed Both (**45**) > Expected (**36**) → Significant **POSITIVE ASSOCIATION**!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(chiVerd, 0, 141, 'Exam rule: χ² shows association — it NEVER alone "proves" mutualism!',
    { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(chiG, 0, 192, 'Always check that your four expected values E sum to the exact grand total (36+24+24+16 = 100)!',
    { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. Competition, Allelopathy & 3 Mandatory IB Mutualisms ('mutual')
  const mutG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, mutG);
  T(mutG, 0, -186, 'COMPETITION, ALLELOPATHY & THREE IB MUTUALISMS (+/+)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: Competition + Allelopathy
  E('rect', { x: -328, y: -152, width: 656, height: 82, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, mutG);
  T(mutG, -310, -120, '• **Intraspecific** (same niche, fiercest) vs **Interspecific** (partitioning / exclusion)',
    { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(mutG, -310, -90, '• **Allelopathy:** chemical inhibitors (**Penicillium** penicillin; **black walnut** juglone)',
    { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Three mutualism (+/+) cards
  const mCards = [
    [-328, '#22C55E', '1. LEGUME NODULES', 'Fabaceae + **Rhizobium**\n• Bacteria fix **N₂ → NH₃**\n• Plant gives **sugars** &\n  low-O₂ leghaemoglobin'],
    [-104, '#A78BFA', '2. MYCORRHIZAE', 'Fungi + **Orchids / Trees**\n• Hyphae boost **water**\n  & **phosphate** uptake\n• Plant gives **sugars**'],
    [120, '#38BDF8', '3. REEF CORALS', 'Polyps + **Zooxanthellae**\n• Algae give **organic C**\n  & **O₂** (photosynthesis)\n• Coral gives **shelter, CO₂**'],
  ];
  const mCardEls = mCards.map(([x, col, head, body]) => {
    const cg = G(mutG);
    E('rect', { x, y: -50, width: 208, height: 204, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, x + 104, -18, head, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, x + 14, 18, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
    return cg;
  });
  T(mutG, 0, 190, 'Mutualism (+/+): BOTH partners gain fitness — know all three IB examples by name!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Predator-Prey Oscillations, Top-Down vs Bottom-Up & Invasives/Wolbachia ('cycles')
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -186, 'PREDATOR–PREY CYCLES, CASCADES & INVASIVE SPECIES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated Hare-Lynx graph
  E('rect', { x: -328, y: -148, width: 374, height: 286, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#14B8A6', 'stroke-width': 2.5 }, cycG);
  E('line', { x1: -294, y1: 86, x2: 26, y2: 86, stroke: '#CBD5E1', 'stroke-width': 2 }, cycG);
  E('line', { x1: -294, y1: -116, x2: -294, y2: 86, stroke: '#CBD5E1', 'stroke-width': 2 }, cycG);
  const hareCurve = E('path', {
    d: 'M-290,34 C-268,-44 -250,-86 -226,-86 C-202,-86 -178,56 -146,56 C-114,56 -90,-86 -62,-86 C-34,-86 -8,56 22,52',
    fill: 'none', stroke: '#14B8A6', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1',
  }, cycG);
  const lynxCurve = E('path', {
    d: 'M-290,62 C-256,62 -224,-40 -192,-40 C-160,-40 -138,68 -106,68 C-74,68 -52,-40 -22,-40 C2,-40 14,34 24,62',
    fill: 'none', stroke: '#F97316', 'stroke-width': 4, 'stroke-dasharray': '8 4',
  }, cycG);
  // Purple lag bracket
  E('line', { x1: -226, y1: -98, x2: -192, y2: -98, stroke: '#C084FC', 'stroke-width': 3 }, cycG);
  T(cycG, -209, -106, 'LAG', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(cycG, -141, 114, 'Teal: **Prey (Hare)** 1st · Orange: **Predator (Lynx)** lags',
    { size: 12.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Right: Top-down, Bottom-up & Invasives/Wolbachia
  const cBoxes = [
    ['TOP-DOWN CONTROL', '**Sea otters** eat urchins → **kelp** thrives!', '#56D69B'],
    ['BOTTOM-UP CONTROL', '**Nitrate runoff** fuels **algal blooms**', '#38BDF8'],
    ['INVASIVES & WOLBACHIA', '**Cane toads / lionfish** lack predators\nSG NEA: **Wolbachia** dengue control', '#FFE45C'],
  ];
  cBoxes.forEach(([h, b, col], i) => {
    const y = -114 + i * 94;
    E('rect', { x: 64, y: y - 34, width: 266, height: 80, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cycG);
    T(cycG, 78, y - 10, h, { size: 14.5, weight: 800, fill: col });
    T(cycG, 78, y + 14, b, { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 19 });
  });
  T(cycG, 0, 188, 'Predator peaks ALWAYS lag prey peaks — identify the earlier-peaking curve as prey!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('sigmoid') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('chisquare') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('chimatch') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mutual') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('cycles') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(smpG, at('sampling') + 0.06, end('sampling') + 0.2, 780, 385);
  d.pop(sigG, at('sigmoid') + 0.06, end('sigmoid') + 0.2, 780, 385);
  d.pop(chiG, at('chisquare') + 0.06, end('chimatch') + 0.25, 780, 385);
  d.pop(mutG, at('mutual') + 0.06, end('mutual') + 0.2, 780, 385);
  d.pop(cycG, at('cycles') + 0.06, end('cycles') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sampling') && t <= end('sampling') + 0.3) {
      qSquares.forEach((sq, i) => op(sq, P(t, at('sampling') + 0.2 + i * 0.35, 0.3, pop)));
    }
    if (t >= at('sigmoid') && t <= end('sigmoid') + 0.3) {
      sigCurve.setAttribute('stroke-dashoffset', (1 - P(t, at('sigmoid') + 0.2, 2.2, easeOut)).toFixed(4));
    }
    if (t >= at('chisquare') && t <= end('chimatch') + 0.3) {
      const inWork = t >= at('chimatch') - 0.05;
      op(chiRules, inWork ? 0 : 1);
      op(chiWork, inWork ? 1 : 0);
      op(chiVerd, inWork ? P(t, mid('chimatch', 0.55), 0.4, pop) : 0);
      setText(chiTitle, inWork ? 'WORKED χ²: BARNACLES & DOGWHELKS (χ² = 14.06 > 3.841)' : '2 × 2 CHI-SQUARED (χ²) TEST OF SPECIES ASSOCIATION');
    }
    if (t >= at('mutual') && t <= end('mutual') + 0.3) {
      mCardEls.forEach((el, i) => op(el, P(t, mid('mutual', 0.32) + i * 0.65, 0.35, pop)));
    }
    if (t >= at('cycles') && t <= end('cycles') + 0.3) {
      hareCurve.setAttribute('stroke-dashoffset', (1 - P(t, at('cycles') + 0.15, 1.8, easeOut)).toFixed(4));
      op(lynxCurve, P(t, at('cycles') + 0.55, 0.8, linear));
    }
  };
});
