/* Scene 3: B3.2 Vascular plants — xylem cohesion-tension & phloem pressure-flow (SL + HL).
   Covers >110 m redwood vs 10.3 m vacuum limit + dead lignified xylem vessel, passive unidirectional cohesion-tension,
   animated capillary potometer bubble + worked math (3.14 mm3/min), [HL] living sieve tubes + companion cells + sucrose,
   [HL] animated Munch source-to-sink pressure-flow coupled to xylem, and [HL] aphid stylet proof + 4-way Xylem vs Phloem matrix. */
scene('plants', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('atp'); d.who('nina'); d.who('dr_ho');

  // 1. Redwood >110 m vs 10.3 m vacuum limit + lignified xylem ('xylem')
  const xylG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, xylG);
  T(xylG, 0, -186, 'REDWOOD (>110 m) & LIGNIFIED XYLEM VESSELS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left height gauge
  E('rect', { x: -322, y: -146, width: 292, height: 292, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#34D399', 'stroke-width': 2.5 }, xylG);
  // Vacuum limit bar (10.3 m)
  E('rect', { x: -294, y: 80, width: 72, height: 34, rx: 6, fill: '#EF4444' }, xylG);
  T(xylG, -258, 70, '10.3 m', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(xylG, -258, 134, 'Vacuum limit', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Redwood tension bar (>110 m)
  const rwBar = E('rect', { x: -164, y: -110, width: 84, height: 224, rx: 8, fill: linGrad('#22C55E', '#0F766E', true) }, xylG);
  T(xylG, -122, -120, '>110 m!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(xylG, -122, 134, 'Redwood xylem', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right zoomed dead lignified pipe
  E('rect', { x: -6, y: -146, width: 334, height: 292, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, xylG);
  T(xylG, 161, -114, 'DEAD HOLLOW XYLEM VESSEL', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 28, y: -88, width: 66, height: 206, rx: 6, fill: 'rgba(56,189,248,0.22)', stroke: '#D97706', 'stroke-width': 6 }, xylG);
  // Lignin spiral rings + lateral pits
  for (let i = 0; i < 6; i++) E('line', { x1: 28, y1: -66 + i * 32, x2: 94, y2: -54 + i * 32, stroke: '#F5B731', 'stroke-width': 4 }, xylG);
  [[-42], [22], [78]].forEach(([py]) => E('circle', { cx: 94, cy: py, r: 5, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 2 }, xylG));
  T(xylG, 114, -58, '• **No end walls**\n  or cytoplasm\n• **Lignin** spirals\n  resist collapse\n• **Pits** allow\n  lateral flow',
    { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(xylG, 0, 188, 'Continuous hollow tubes sustain massive negative tension without snapping!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 2. Cohesion-Tension Mechanism ('cohtens')
  const ctG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, ctG);
  T(ctG, 0, -186, 'COHESION–TENSION THEORY (PASSIVE · UNIDIRECTIONAL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSun = sun(ctG, 28); tr(cSun, -245, -112);
  const cLeaf = leaf(ctG, 0.78); tr(cLeaf, -185, -104, 0.78, -14);
  // Transpiration vapour arrows above leaf
  const vapA1 = arrow(ctG, -108, -116, -86, -158, { color: '#7DD3FC', width: 4 });
  const vapA2 = arrow(ctG, -68, -108, -42, -152, { color: '#7DD3FC', width: 4 });
  // Vertical xylem stem tube with rising cohesive beads
  E('rect', { x: -162, y: -62, width: 64, height: 204, rx: 8, fill: 'rgba(56,189,248,0.18)', stroke: '#B45309', 'stroke-width': 6 }, ctG);
  E('line', { x1: -130, y1: -50, x2: -130, y2: 128, stroke: '#BAE6FD', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, ctG);
  const ctBeads = [];
  for (let i = 0; i < 5; i++) ctBeads.push(E('circle', { cx: -130, cy: 0, r: 11, fill: ball('#38BDF8', '#0369A1') }, ctG));
  // Right mechanism breakdown
  const ctRows = [
    ['1. TRANSPIRATION', 'Evaporation from moist mesophyll\ncreates curved-meniscus **tension**', '#FFE45C'],
    ['2. COHESION', 'H-bonds link **H₂O to H₂O** into an\nunbroken tension-pulled column', '#38BDF8'],
    ['3. ADHESION', 'H-bonds anchor **H₂O to cellulose**\n& **lignin** walls opposing gravity', '#56D69B'],
  ];
  ctRows.forEach(([h, b, col], i) => {
    const y = -104 + i * 94;
    E('rect', { x: -48, y: y - 38, width: 374, height: 80, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, ctG);
    T(ctG, -32, y - 12, h, { size: 17, weight: 800, fill: col });
    T(ctG, -32, y + 12, b, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });
  });
  T(ctG, 0, 188, 'Zero ATP used by xylem — solar heat powers the entire transpiration pull!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 3. Animated Potometer + Worked Math ('potometer')
  const potG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, potG);
  T(potG, 0, -186, 'POTOMETER WATER UPTAKE & WORKED MATH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Capillary tube + leaf shoot + moving air bubble
  const pLeaf = leaf(potG, 0.56); tr(pLeaf, -298, -110, 0.56, -42);
  E('rect', { x: -245, y: -88, width: 490, height: 28, rx: 10, fill: 'rgba(56,189,248,0.28)', stroke: '#CBD5E1', 'stroke-width': 3 }, potG);
  // Ruler ticks
  for (let i = 0; i <= 8; i++) E('line', { x1: -200 + i * 50, y1: -58, x2: -200 + i * 50, y2: -46, stroke: '#94A3B8', 'stroke-width': 2.5 }, potG);
  const pBub = E('ellipse', { cx: 190, cy: -74, rx: 16, ry: 9, fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 2.5 }, potG);
  T(potG, 0, -108, 'Air bubble moves d = 40 mm in 10 min (← toward shoot)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom left: Worked example
  E('rect', { x: -326, y: -22, width: 356, height: 176, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#56D69B', 'stroke-width': 2.5 }, potG);
  T(potG, -148, 8, 'WORKED RATE (r = 0.50 mm)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(potG, -308, 42, '• A = πr² = 3.14 × 0.50² = **0.785 mm²**\n• V = A × d = 0.785 × 40 = **31.4 mm³**\n• Rate = 31.4 ÷ 10 = **3.14 mm³ min⁻¹**',
    { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 32 });

  // Bottom right: Environmental factors
  E('rect', { x: 48, y: -22, width: 278, height: 176, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, potG);
  T(potG, 187, 8, 'ENVIRONMENTAL EFFECTS', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(potG, 66, 44, '↑ Light / Temp / Wind → **Rate ↑**\n↑ Humidity → **Rate ↓** (flatter gradient)\nCaveat: measures **water uptake**!',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 30 });
  T(potG, 0, 188, '>95% of absorbed water transpires; <5% is retained for photosynthesis & turgor', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 4. [HL] Living Phloem & Sucrose ('phloem')
  const phlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, phlG);
  T(phlG, 0, -180, '[HL] LIVING PHLOEM SIEVE TUBES & COMPANION CELLS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sieve tube element (left) + Companion cell (middle) connected by plasmodesmata
  E('rect', { x: -300, y: -130, width: 112, height: 256, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 4 }, phlG);
  E('line', { x1: -300, y1: -38, x2: -188, y2: -38, stroke: '#86EFAC', 'stroke-width': 5, 'stroke-dasharray': '10 7' }, phlG);
  E('line', { x1: -300, y1: 52, x2: -188, y2: 52, stroke: '#86EFAC', 'stroke-width': 5, 'stroke-dasharray': '10 7' }, phlG);
  T(phlG, -244, -92, 'Sieve Tube', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(phlG, -244, 14, 'Sieve plates\nNo nucleus', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });

  // Plasmodesmata bridges
  for (let i = 0; i < 4; i++) E('line', { x1: -188, y1: -64 + i * 42, x2: -152, y2: -64 + i * 42, stroke: '#FFE45C', 'stroke-width': 4 }, phlG);

  E('rect', { x: -152, y: -114, width: 118, height: 224, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3.5 }, phlG);
  T(phlG, -93, -78, 'Companion', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -93, cy: -22, r: 22, fill: '#A78BFA', opacity: 0.75 }, phlG);
  const cm1 = mitochondrion(phlG, 56, 22); tr(cm1, -93, 34);
  const cm2 = mitochondrion(phlG, 56, 22); tr(cm2, -93, 72);

  // Right card: Why Sucrose?
  E('rect', { x: -8, y: -130, width: 334, height: 256, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, phlG);
  T(phlG, 159, -92, 'WHY TRANSPORT SUCROSE?', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(phlG, 10, -52, '• **Plasmodesmata** connect companion\n  ATP machinery to sieve tubes\n• Glucose is reactive & respired early\n• **Sucrose** is a non-reducing\n  disaccharide — inert in transit!\n• Packed **>0.5 mol dm⁻³** safely!',
    { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });
  T(phlG, 0, 178, 'Reduced cytoplasm inside sieve tubes cuts resistance to sap flow!', { size: 17, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 5. SHOWPIECE: [HL] Animated Munch Pressure-Flow Coupling Xylem & Phloem ('munch')
  const munG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, munG);
  T(munG, 0, -188, '[HL] MÜNCH PRESSURE-FLOW TRANSLOCATION (BIDIRECTIONAL)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Xylem left column
  E('rect', { x: -292, y: -136, width: 74, height: 276, rx: 8, fill: 'rgba(56,189,248,0.20)', stroke: '#38BDF8', 'stroke-width': 3.5 }, munG);
  T(munG, -255, -146, 'XYLEM', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  arrow(munG, -255, 112, -255, -108, { color: '#38BDF8', width: 4 });
  // Phloem middle column
  E('rect', { x: -124, y: -136, width: 92, height: 276, rx: 8, fill: 'rgba(34,197,94,0.20)', stroke: '#22C55E', 'stroke-width': 3.5 }, munG);
  T(munG, -78, -146, 'PHLOEM', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -124, y1: -34, x2: -32, y2: -34, stroke: '#86EFAC', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, munG);
  E('line', { x1: -124, y1: 52, x2: -32, y2: 52, stroke: '#86EFAC', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, munG);
  T(munG, -78, -94, 'HIGH P', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(munG, -78, 108, 'LOW P', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Flowing sucrose dots down phloem
  const sucDots = [];
  for (let i = 0; i < 4; i++) sucDots.push(E('circle', { cx: -78, cy: 0, r: 9, fill: '#F5B731', stroke: '#FEF08A', 'stroke-width': 2 }, munG));

  // Source box (top right) & Sink box (bottom right)
  E('rect', { x: 46, y: -132, width: 280, height: 108, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, munG);
  T(munG, 186, -98, 'SOURCE (Leaf / Spring Tuber)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(munG, 186, -68, 'ATP H⁺ pump cotransports **sucrose**\n↓ Ψw → H₂O enters from xylem!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 22 });

  E('rect', { x: 46, y: 24, width: 280, height: 108, rx: 14, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 3 }, munG);
  T(munG, 186, 58, 'SINK (Shoot / Fruit / Root)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(munG, 186, 88, 'Sucrose unloaded → resp. / **starch**\n↑ Ψw → H₂O exits back to xylem!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Horizontal exchange arrows
  const mLoad = arrow(munG, 40, -78, -26, -78, { color: '#F5B731', width: 4.5 });
  const mH2oIn = arrow(munG, -214, -78, -130, -78, { color: '#38BDF8', width: 4.5 });
  T(munG, -172, -92, 'H₂O', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const mUnload = arrow(munG, -26, 78, 40, 78, { color: '#FB923C', width: 4.5 });
  const mH2oOut = arrow(munG, -130, 78, -214, 78, { color: '#38BDF8', width: 4.5 });
  T(munG, -172, 64, 'H₂O', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(munG, 0, 188, 'Early spring: underground storage tubers become SOURCES pumping sucrose UPWARD!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 6. [HL] Aphid stylet + 4-way Xylem vs Phloem Matrix ('aphid')
  const aphG = ibbioCompare(d.fg,
    { title: 'XYLEM (SL)', col: '#38BDF8',
      body: '• **Dead**, hollow lignified vessels\n• **Negative pressure** (tension)\n• **Unidirectional** (roots → leaves)\n• **Passive** (solar evaporation)' },
    { title: 'PHLOEM [HL] · APHID PROOF', col: '#56D69B',
      body: '• **Living** sieve tubes + companions\n• **Positive hydrostatic pressure**\n• **Bidirectional** (source → sink)\n• **ATP-loaded** · Cut aphid stylets exude sap!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('cohtens') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('potometer') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('phloem') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('munch') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('aphid') - 0.05, { conf: 'niche', cast: { niche: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(xylG, at('xylem') + 0.06, end('xylem') + 0.2, 780, 385);
  d.pop(ctG, at('cohtens') + 0.06, end('cohtens') + 0.2, 780, 385);
  d.pop(potG, at('potometer') + 0.06, end('potometer') + 0.2, 780, 385);
  d.pop(phlG, at('phloem') + 0.06, end('phloem') + 0.2, 780, 385);
  d.pop(munG, at('munch') + 0.06, end('munch') + 0.2, 780, 385);
  d.pop(aphG, at('aphid') + 0.06, end('aphid') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('xylem') && t <= end('xylem') + 0.3) {
      const h = 224 * P(t, at('xylem') + 0.15, 1.1, easeOut);
      attr(rwBar, 'y', 114 - h); attr(rwBar, 'height', h);
    }
    if (t >= at('cohtens') && t <= end('cohtens') + 0.3) {
      cSun.upd(t);
      const p = P(t, at('cohtens') + 0.2, 0.9, easeOut);
      vapA1.set(p); vapA2.set(p);
      ctBeads.forEach((b, i) => attr(b, 'cy', 124 - ((t * 44 + i * 36) % 176)));
    }
    if (t >= at('potometer') && t <= end('potometer') + 0.3) {
      const p = P(t, at('potometer') + 0.3, 3.6, ease);
      attr(pBub, 'cx', lerp(185, -145, p));
    }
    if (t >= at('munch') && t <= end('munch') + 0.3) {
      const p1 = P(t, at('munch') + 0.2, 0.9, easeOut);
      const p2 = P(t, mid('munch', 0.50), 0.9, easeOut);
      mLoad.set(p1); mH2oIn.set(p1);
      mUnload.set(p2); mH2oOut.set(p2);
      sucDots.forEach((s, i) => attr(s, 'cy', -84 + ((t * 48 + i * 44) % 176)));
    }
  };
});
