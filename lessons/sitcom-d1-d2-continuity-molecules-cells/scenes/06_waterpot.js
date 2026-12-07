/* Scene 6: D2.3 Osmolarity, tonicity & water potential (SL + HL).
   Covers Osmosis & Aquaporin membrane animation, showpiece 3-state Animal vs Plant Tonicity spectrum
   (Hypotonic HYPO=HIPPO / Isotonic zero NET flow / Hypertonic), Medical 0.9% IV saline & Potato %Δm
   x-intercept graph, Potato mass-change worked example (4.00->3.64 g = -9.0% hypertonic),
   [HL] Water Potential equation Ψ = Ψs + Ψp & states (0 kPa pure water, incipient plasmolysis, full turgor, xylem),
   and [HL] showpiece Adjacent Cells (Cell A -400 vs Cell B -550 kPa) with vertical signed number line & halophytes. */
scene('waterpot', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('atp'); d.who('nina'); d.who('dr_ho');

  // 1. Animated Osmosis & Aquaporin Membrane ('osmosis')
  const osmG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, osmG);
  T(osmG, 0, -184, 'OSMOSIS ACROSS A PARTIALLY PERMEABLE MEMBRANE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chamber split by dashed membrane + Aquaporin channel
  E('rect', { x: -320, y: -140, width: 640, height: 248, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, osmG);
  E('line', { x1: 0, y1: -140, x2: 0, y2: -34, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-dasharray': '10 7' }, osmG);
  E('line', { x1: 0, y1: 34, x2: 0, y2: 108, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-dasharray': '10 7' }, osmG);
  // Aquaporin protein barrel
  E('rect', { x: -24, y: -38, width: 48, height: 76, rx: 14, fill: 'rgba(20,184,166,0.35)', stroke: '#14B8A6', 'stroke-width': 3.5 }, osmG);
  T(osmG, 0, -48, 'Aquaporin', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(osmG, -165, -112, 'LOWER SOLUTE (Higher Ψ)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(osmG, 165, -112, 'HIGHER SOLUTE (Lower Ψ)', { size: 17, weight: 800, anchor: 'middle', fill: '#F5B731' });
  // Solutes (2 on left, 9 on right)
  [[-220, -40], [-140, 48]].forEach(([sx, sy]) => E('circle', { cx: sx, cy: sy, r: 14, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 2 }, osmG));
  [[95, -52], [185, -62], [258, -32], [118, 22], [198, 12], [268, 42], [148, 72], [234, 78], [84, 74]].forEach(([sx, sy]) => {
    E('circle', { cx: sx, cy: sy, r: 14, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 2 }, osmG);
  });
  // Animated H2O molecules streaming through aquaporin left -> right
  const h2os = [];
  for (let i = 0; i < 6; i++) {
    h2os.push(E('circle', { cx: -200, cy: -16 + (i % 3) * 16, r: 9, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, osmG));
  }
  arrow(osmG, -78, 72, 78, 72, { color: '#38BDF8', width: 6, head: 18 });
  T(osmG, 0, 146, 'Passive net H₂O flow: **higher Ψ (lower solute) → lower Ψ (higher solute)**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(osmG, 0, 182, '**Osmolarity** = total osmotically active solutes (**mol dm⁻³** or **osmol dm⁻³**)', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: 3-State Animal vs Plant Tonicity Spectrum ('tonicity')
  const tonG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, tonG);
  T(tonG, 0, -184, 'TONICITY: ANIMAL vs PLANT CELLS (HYPO = HIPPO)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tStates = [
    { x: -222, title: 'HYPOTONIC', sub: 'H₂O ENTERS', col: '#38BDF8', animal: 'Swells & bursts\n(LYSIS)', plant: 'Turgid (Ψp > 0)\nCell wall resists!' },
    { x: 0, title: 'ISOTONIC', sub: 'ZERO NET FLOW', col: '#F5B731', animal: 'Normal shape\n(equilibrium)', plant: 'Flaccid / Incipient\nplasmolysis (Ψp=0)' },
    { x: 222, title: 'HYPERTONIC', sub: 'H₂O EXITS', col: '#F87171', animal: 'Shrivels\n(CRENATION)', plant: 'Protoplast detaches\n(PLASMOLYSIS)' },
  ];
  const tonCols = tStates.map((st, idx) => {
    const cg = G(tonG);
    E('rect', { x: st.x - 104, y: -152, width: 208, height: 320, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: st.col, 'stroke-width': 3 }, cg);
    T(cg, st.x, -120, st.title, { size: 19, weight: 800, anchor: 'middle', fill: st.col });
    T(cg, st.x, -94, st.sub, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    // Plant cell icon
    E('rect', { x: st.x - 54, y: -74, width: 108, height: 68, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 4 }, cg);
    const vacW = idx === 0 ? 86 : idx === 1 ? 62 : 34;
    const vacH = idx === 0 ? 48 : idx === 1 ? 36 : 22;
    E('rect', { x: st.x - vacW / 2, y: -40 - vacH / 2, width: vacW, height: vacH, rx: 8, fill: '#38BDF8', opacity: 0.85 }, cg);
    T(cg, st.x, 22, 'PLANT CELL', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(cg, st.x, 44, st.plant, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 19, font: FB });
    E('line', { x1: st.x - 84, y1: 80, x2: st.x + 84, y2: 80, stroke: '#475569', 'stroke-width': 2 }, cg);
    T(cg, st.x, 102, 'ANIMAL (No Wall)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F472B6' });
    T(cg, st.x, 124, st.animal, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 19, font: FB });
    return cg;
  });
  T(tonG, 0, 198, 'Isotonic = **dynamic equilibrium** (equal flow both ways, NEVER "water stops")!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 3. Medical IV Saline + Potato Osmolarity Graph ('medical')
  const medG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, medG);
  T(medG, 0, -184, 'ISOTONIC IV SALINE & POTATO %Δm GRAPH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Medical IV saline box
  E('rect', { x: -330, y: -144, width: 280, height: 278, rx: 16, fill: 'rgba(15,118,110,0.32)', stroke: '#14B8A6', 'stroke-width': 3 }, medG);
  T(medG, -190, -108, 'MEDICAL APPLICATIONS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  E('rect', { x: -242, y: -82, width: 104, height: 92, rx: 14, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, medG);
  T(medG, -190, -40, '0.9% NaCl', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(medG, -190, -14, '~0.30 osmol', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(medG, -190, 44, 'IV drips & donor-organ\nbaths MUST be **isotonic**', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', lh: 23, font: FB });
  T(medG, -190, 102, 'Prevents RBC lysis\nor crenation!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', lh: 21, font: FB });
  // Right: Potato %Δm vs Sucrose plot
  E('rect', { x: -26, y: -144, width: 356, height: 278, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 3 }, medG);
  T(medG, 152, -112, 'POTATO CYLINDER OSMOLARITY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: 28, y1: -86, x2: 28, y2: 104, stroke: '#94A3B8', 'stroke-width': 2.5 }, medG);
  E('line', { x1: 28, y1: 12, x2: 308, y2: 12, stroke: '#94A3B8', 'stroke-width': 2.5 }, medG);
  T(medG, 16, -74, '+%Δm', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(medG, 16, 98, '−%Δm', { size: 13.5, weight: 800, anchor: 'end', fill: '#F87171', font: FB });
  T(medG, 294, 34, '[Sucrose]', { size: 13.5, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  const potLine = E('path', { d: 'M46,-68 L286,88', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, medG);
  const xInt = G(medG); tr(xInt, 169, 12);
  E('circle', { r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, xInt);
  T(xInt, 146, -24, 'x-intercept = ISOTONIC!', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(medG, 0, 178, 'Where **%Δm = 0%** (no net mass change), sucrose matches tissue **osmolarity**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Worked Example: Potato Mass Change ('massmath')
  const masG = ibbioSteps(d.fg, 'WORKED EXAMPLE: POTATO %Δm & TONICITY', [
    ['FORMULA', '**%Δm = ((m_f − m_i) ÷ m_i) × 100%**'],
    ['GIVEN', 'Initial **m_i = 4.00 g** · Final **m_f = 3.64 g**'],
    ['CHANGE', '3.64 − 4.00 = **−0.36 g** (keep sign!)'],
    ['COMPUTE', '(−0.36 ÷ 4.00) × 100 = **−9.0%** (initial mass!)'],
    ['TONICITY', 'Mass lost → water exited → **hypertonic**'],
  ], { w: 720, stroke: IBBIO.gold });

  // 5. [HL] Water Potential Equation & States ('psieq')
  const psiG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, psiG);
  T(psiG, 0, -184, '[HL] QUANTITATIVE WATER POTENTIAL (kPa / MPa)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqChip = chip(psiG, 'Ψ  =  Ψs  +  Ψp      (Pure H₂O = 0 kPa · 1 MPa = 1,000 kPa)', { size: 21, fill: '#1E1B4B', stroke: '#A78BFA', sw: 3, color: '#FFE45C' });
  tr(eqChip, 0, -122);
  const psiCards = [
    [-168, -28, 'SOLUTE POTENTIAL (Ψs)', '#F87171', 'Always ≤ 0 (negative/zero)\nHydration shells trap free H₂O'],
    [168, -28, 'INCIPIENT PLASMOLYSIS', '#F5B731', 'Membrane just detaches\nΨp = 0 → Ψ = Ψs'],
    [-168, 108, 'FULL TURGOR (Pure H₂O)', '#34D399', 'Equilibrium at Ψ = 0 kPa\nWall pressure Ψp = −Ψs'],
    [168, 108, 'XYLEM TENSION', '#38BDF8', 'Transpiration pull creates\nNEGATIVE pressure (Ψp < 0)'],
  ];
  const psiEls = psiCards.map(([cx, cy, title, col, desc]) => {
    const g = G(psiG); tr(g, cx, cy);
    E('rect', { x: -154, y: -56, width: 308, height: 112, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -22, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 10, desc, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 22, font: FB });
    return g;
  });
  T(psiG, 0, 196, 'Open beaker has **Ψp = 0** · More solute = **more negative Ψs**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 6. [HL] Showpiece: Adjacent Cells + Vertical Signed Number Line ('flow')
  const flG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, flG);
  T(flG, 0, -184, '[HL] ADJACENT CELLS: PREDICTING NET H₂O FLOW', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cell A
  E('rect', { x: -332, y: -136, width: 226, height: 224, rx: 18, fill: 'rgba(20,83,45,0.45)', stroke: '#34D399', 'stroke-width': 4 }, flG);
  T(flG, -219, -98, 'CELL A', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flG, -219, -58, 'Ψs = −720 kPa', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(flG, -219, -28, 'Ψp = +320 kPa', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -312, y: 2, width: 186, height: 48, rx: 10, fill: '#064E3B', stroke: '#34D399', 'stroke-width': 2.5 }, flG);
  T(flG, -219, 34, 'ΨA = −400 kPa', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flG, -219, 74, '(HIGHER / less negative)', { size: 14, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Flow arrow A -> B
  const abArr = arrow(flG, -100, -24, -18, -24, { color: '#38BDF8', width: 8, head: 22 });
  T(flG, -59, -46, 'H₂O', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Cell B
  E('rect', { x: -12, y: -136, width: 226, height: 224, rx: 18, fill: 'rgba(127,29,29,0.45)', stroke: '#F87171', 'stroke-width': 4 }, flG);
  T(flG, 101, -98, 'CELL B', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flG, 101, -58, 'Ψs = −680 kPa', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(flG, 101, -28, 'Ψp = +130 kPa', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 8, y: 2, width: 186, height: 48, rx: 10, fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 2.5 }, flG);
  T(flG, 101, 34, 'ΨB = −550 kPa', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flG, 101, 74, '(LOWER / more negative)', { size: 14, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Vertical number line on far right
  E('line', { x1: 256, y1: -122, x2: 256, y2: 86, stroke: '#94A3B8', 'stroke-width': 4 }, flG);
  [[0, -118, '0', '#38BDF8'], [-400, -34, '−400', '#56D69B'], [-550, 14, '−550', '#F87171'], [-1000, 82, '−1000', '#94A3B8']].forEach(([, yy, lab, col]) => {
    E('circle', { cx: 256, cy: yy, r: 6, fill: col }, flG);
    T(flG, 270, yy + 6, lab, { size: 15, weight: 800, fill: col, font: FB });
  });
  const nlDot = E('circle', { cx: 256, cy: -34, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, flG);

  T(flG, 0, 140, 'Since **−400 > −550**, net water moves passively **Cell A → Cell B**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(flG, 0, 178, '**Halophytes** (mangroves) pump solutes so root Ψs drops below seawater (**−2.5 MPa**)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tonicity') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('medical') - 0.05, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('massmath') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('psieq') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('flow') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(osmG, at('osmosis') + 0.06, end('osmosis') + 0.2, 780, 385);
  d.pop(tonG, at('tonicity') + 0.06, end('tonicity') + 0.2, 780, 385);
  d.pop(medG, at('medical') + 0.06, end('medical') + 0.2, 780, 385);
  d.pop(masG, at('massmath') + 0.06, end('massmath') + 0.2, 780, 385);
  d.pop(psiG, at('psieq') + 0.06, end('psieq') + 0.2, 780, 385);
  d.pop(flG, at('flow') + 0.06, end('flow') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('osmosis') && t <= end('osmosis') + 0.3) {
      h2os.forEach((h, i) => {
        const f = ((t * 0.48) + i / 6) % 1;
        attr(h, 'cx', lerp(-250, 220, f));
        attr(h, 'cy', Math.sin(f * TAU + i) * 14);
      });
    }
    if (t >= at('tonicity') && t <= end('tonicity') + 0.3) {
      tonCols.forEach((c, i) => op(c, P(t, mid('tonicity', i * 0.26), 0.4, pop)));
    }
    if (t >= at('medical') && t <= end('medical') + 0.3) {
      const p = P(t, mid('medical', 0.28), 1.1, easeOut);
      potLine.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(xInt, P(t, mid('medical', 0.52), 0.4, pop));
    }
    if (t >= at('massmath') && t <= end('massmath') + 0.3) {
      masG.step(1 + 4.5 * P(t, at('massmath') + 0.12, Math.max(0.5, (end('massmath') - at('massmath')) * 0.68), linear));
    }
    if (t >= at('psieq') && t <= end('psieq') + 0.3) {
      psiEls.forEach((el, i) => op(el, P(t, mid('psieq', i * 0.18), 0.35, pop)));
    }
    if (t >= at('flow') && t <= end('flow') + 0.4) {
      abArr.set(P(t, mid('flow', 0.22), 0.8, easeOut));
      attr(nlDot, 'cy', lerp(-34, 14, (t * 0.7) % 1));
    }
  };
});
