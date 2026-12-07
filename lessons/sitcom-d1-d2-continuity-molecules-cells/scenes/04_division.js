/* Scene 4: D2.1 Mitosis, meiosis & cancer (SL + HL).
   Covers Interphase (G1/S/G2) & Mitosis IPMAT-C wheel, Animal vs Plant Cytokinesis,
   [HL] Mitotic Index onion root-tip worked example (24/150 = 0.16 = 16%),
   showpiece animated Meiosis I Crossing Over at chiasmata & Random Orientation (2^n),
   Meiosis II + 2n=16 worked example + Non-disjunction (Trisomy 21),
   [HL] showpiece animated Cyclin (D, E, A, B) Waves & CDK Checkpoints graph,
   and [HL] Proto-oncogenes vs Tumour Suppressor Genes (TP53/p53) & Metastasis. */
scene('division', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('nina'); d.who('atp'); d.who('niche'); d.who('codon');

  // 1. Cell Cycle Interphase + IPMAT-C ('mitosis')
  const mitG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, mitG);
  T(mitG, 0, -184, 'INTERPHASE (G₁ · S · G₂) & MITOSIS (IPMAT-C)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Cell cycle ring
  const cycG = G(mitG); tr(cycG, -172, -14);
  E('circle', { r: 108, fill: 'none', stroke: '#334155', 'stroke-width': 26 }, cycG);
  E('circle', { r: 108, fill: 'none', stroke: '#38BDF8', 'stroke-width': 26, 'stroke-dasharray': '190 500', transform: 'rotate(-90)' }, cycG);
  E('circle', { r: 108, fill: 'none', stroke: '#F59E0B', 'stroke-width': 26, 'stroke-dasharray': '195 500', transform: 'rotate(12)' }, cycG);
  E('circle', { r: 108, fill: 'none', stroke: '#A78BFA', 'stroke-width': 26, 'stroke-dasharray': '130 500', transform: 'rotate(116)' }, cycG);
  E('circle', { r: 108, fill: 'none', stroke: '#34D399', 'stroke-width': 26, 'stroke-dasharray': '155 500', transform: 'rotate(186)' }, cycG);
  T(cycG, 62, -62, 'G₁', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cycG, 52, 86, 'S', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycG, -88, 56, 'G₂', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(cycG, -68, -68, 'M', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cycG, 0, -8, 'DNA copies\nin S phase!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 22 });
  // Orbiting marker dot
  const cycDot = E('circle', { cx: 0, cy: -108, r: 10, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, cycG);
  // Right: PMAT list
  const pmat = [
    ['P', 'Prophase', 'Chromatin condenses; spindle forms', '#38BDF8'],
    ['M', 'Metaphase', 'Chromosomes line up singly at equator', '#F5B731'],
    ['A', 'Anaphase', 'Centromeres split → sister chromatids apart', '#EF4444'],
    ['T', 'Telophase', '2 genetically identical 2n nuclei reform', '#34D399'],
  ];
  pmat.forEach(([l, nm, desc, col], i) => {
    const y = -114 + i * 66;
    E('rect', { x: -16, y: y - 22, width: 344, height: 54, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.5 }, mitG);
    E('circle', { cx: 14, cy: y + 5, r: 18, fill: col }, mitG);
    T(mitG, 14, y + 12, l, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(mitG, 42, y - 2, nm, { size: 17, weight: 800, fill: col });
    T(mitG, 42, y + 20, desc, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
  });
  T(mitG, 0, 178, 'DNA replicates in **S phase of Interphase** — NEVER in Prophase!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });

  // 2. Cytokinesis Compare ('cyto')
  const cytoG = ibbioCompare(d.fg,
    { title: 'ANIMAL CYTOKINESIS', col: '#F472B6',
      body: '• Actin–myosin contractile ring pinches inward\n• Forms a **cleavage furrow**\n• Splits plasma membrane into 2 cells\n• Unequal: mammalian **oogenesis** (polar bodies)' },
    { title: 'PLANT CYTOKINESIS', col: '#34D399',
      body: '• Rigid cellulose wall cannot pinch\n• **Golgi vesicles** fuse along equator\n• Builds a **cell plate** → new cellulose wall\n• Also unequal in **yeast budding**!' },
    { w: 720 });

  // 3. [HL] Mitotic Index Worked Example ('mi')
  const miG = ibbioSteps(d.fg, '[HL] MITOTIC INDEX — ONION ROOT TIP (150 CELLS)', [
    ['FORMULA', '**MI = (P + M + A + T) ÷ total cells**'],
    ['COUNTS', '126 interphase · **11 P + 5 M + 4 A + 4 T**'],
    ['DIVIDING', '11 + 5 + 4 + 4 = **24** mitotic (no interphase!)'],
    ['COMPUTE', '24 ÷ 150 = **0.16** → 0.16 × 100 = **16%**'],
    ['MEANING', 'High MI signals rapid meristem or **tumour**'],
  ], { w: 720, stroke: IBBIO.gold });

  // 4. Showpiece: Animated Meiosis I Crossing Over & Random Orientation ('meiosis1')
  const m1G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, m1G);
  T(m1G, 0, -184, 'MEIOSIS I: CROSSING OVER & RANDOM ORIENTATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Synapsis & Chiasma (Prophase I)
  const synG = G(m1G); tr(synG, -170, -24);
  T(synG, 0, -114, 'Prophase I: Synapsis', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  E('path', { d: 'M-52,-88 L-52,82 M-24,-88 L-24,82', stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, synG);
  E('circle', { cx: -38, cy: -22, r: 9, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, synG);
  E('path', { d: 'M24,-88 L24,82 M52,-88 L52,82', stroke: '#F87171', 'stroke-width': 11, 'stroke-linecap': 'round' }, synG);
  E('circle', { cx: 38, cy: -22, r: 9, fill: '#B91C1C', stroke: '#FFFFFF', 'stroke-width': 2 }, synG);
  // Crossing arms at chiasma
  E('path', { d: 'M-24,18 Q0,38 24,58', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8 }, synG);
  E('path', { d: 'M24,18 Q0,38 -24,58', fill: 'none', stroke: '#F87171', 'stroke-width': 8 }, synG);
  const chiasmaDot = E('circle', { cx: 0, cy: 38, r: 11, fill: '#FFE45C', stroke: '#92400E', 'stroke-width': 3 }, synG);
  T(synG, 0, 114, 'Chiasma (**non-sister** swap)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFFFFF', font: FB });

  // Arrow -> Recombinants
  arrow(m1G, -76, -24, -22, -24, { color: '#FFE45C', width: 6, head: 18 });

  // Right: Recombinant Homologues separating in Anaphase I
  const recG = G(m1G); tr(recG, 145, -24);
  T(recG, 0, -114, '2 Recombinant Chromatids', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const homL = G(recG), homR = G(recG);
  E('path', { d: 'M-64,-88 L-64,82', stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, homL);
  E('path', { d: 'M-36,-88 L-36,36', stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, homL);
  E('path', { d: 'M-36,42 L-36,82', stroke: '#F87171', 'stroke-width': 11, 'stroke-linecap': 'round' }, homL);
  E('circle', { cx: -50, cy: -22, r: 9, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, homL);
  E('path', { d: 'M36,-88 L36,36', stroke: '#F87171', 'stroke-width': 11, 'stroke-linecap': 'round' }, homR);
  E('path', { d: 'M36,42 L36,82', stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, homR);
  E('path', { d: 'M64,-88 L64,82', stroke: '#F87171', 'stroke-width': 11, 'stroke-linecap': 'round' }, homR);
  E('circle', { cx: 50, cy: -22, r: 9, fill: '#B91C1C', stroke: '#FFFFFF', 'stroke-width': 2 }, homR);
  T(recG, 0, 114, 'Anaphase I splits **homologues** (2n→n)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  T(m1G, 0, 152, 'Metaphase I **random orientation** = **2ⁿ** combos (humans: **2²³ ≈ 8.4 million**!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(m1G, 0, 186, 'Centromeres stay intact in Anaphase I · Crossing over swaps **non-sister** chromatids!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 5. Meiosis II + 2n=16 Worked Example + Non-disjunction ('meiosis2')
  const m2G = ibbioSteps(d.fg, 'MEIOSIS II, 2n = 16 TRACKER & NON-DISJUNCTION', [
    ['MEIOSIS II', 'Centromeres split → **sister chromatids** (4 n)'],
    ['G₂ (2n=16)', '16 replicated chromosomes = **32 chromatids**'],
    ['MIT / MEI', 'Mitosis → **16** (2n) · Meiosis gamete → **8** (n)'],
    ['COMBOS', 'Random orientation = 2⁸ = **256** combinations'],
    ['NON-DISJ.', 'Failed split → **n+1 / n−1** → **trisomy 21**'],
  ], { w: 720, stroke: IBBIO.violet });

  // 6. [HL] Showpiece: Animated Cyclin Waves & CDK Checkpoints ('cyclins')
  const clG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, clG);
  T(clG, 0, -184, '[HL] CYCLIN WAVES & CDK CELL-CYCLE CHECKPOINTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -270, y1: 102, x2: 300, y2: 102, stroke: '#94A3B8', 'stroke-width': 3 }, clG);
  E('line', { x1: -270, y1: -124, x2: -270, y2: 102, stroke: '#94A3B8', 'stroke-width': 3 }, clG);
  T(clG, -304, -10, '[Cyclin]', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Phase bars along X
  [[-266, 152, 'G₁', '#0369A1'], [-110, 146, 'S', '#B45309'], [40, 124, 'G₂', '#6D28D9'], [168, 128, 'M', '#B91C1C']].forEach(([x, w, lab, col]) => {
    E('rect', { x, y: 110, width: w, height: 30, rx: 6, fill: col }, clG);
    T(clG, x + w / 2, 131, lab, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Checkpoint lines
  [[-112, 'G₁/S'], [166, 'G₂/M'], [238, 'M']].forEach(([x, lab]) => {
    E('line', { x1: x, y1: -120, x2: x, y2: 102, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, clG);
    T(clG, x, -128, lab, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  // Cyclin curves D, E, A, B
  const curves = [
    ['M-266,94 Q-160,-18 20,-24 Q170,-28 292,22', '#38BDF8', 'D', -200, -14],
    ['M-200,98 Q-120,-96 -62,96', '#F59E0B', 'E', -124, -68],
    ['M-100,98 Q48,-102 182,96', '#A78BFA', 'A', 46, -74],
    ['M38,98 Q182,-112 246,96', '#EF4444', 'B', 206, -98],
  ];
  const cycPaths = curves.map(([dp, col, ltr, lx, ly]) => {
    const p = E('path', { d: dp, fill: 'none', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, clG);
    T(clG, lx, ly, 'Cyclin ' + ltr, { size: 15.5, weight: 800, fill: col });
    return p;
  });
  T(clG, 0, 176, 'Cyclins bind **CDKs** → threshold **phosphorylation** triggers checkpoint transition', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 7. [HL] Oncogenes vs Tumour Suppressor Genes & Metastasis ('cancer')
  const canG = ibbioCompare(d.fg,
    { title: 'ONCOGENES (GAS PEDAL)', col: '#EF4444',
      body: '• **Proto-oncogenes** drive normal division\n• **Gain-of-function** mutation → overactive **oncogene**\n• Accelerates uncontrolled mitosis → **primary tumour**' },
    { title: 'TUMOUR SUPPRESSORS', col: '#38BDF8',
      body: '• E.g. **TP53 (p53)** halts cycle for DNA repair or **apoptosis**\n• **Loss-of-function** removes braking control\n• **Malignant** cells invade blood/lymph → **metastasis**' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cyto') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mi') - 0.05, { set: 'room', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('meiosis1') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('meiosis2') - 0.05, { set: 'room', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('cyclins') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cancer') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(mitG, at('mitosis') + 0.06, end('mitosis') + 0.2, 780, 385);
  d.pop(cytoG, at('cyto') + 0.06, end('cyto') + 0.2, 780, 385);
  d.pop(miG, at('mi') + 0.06, end('mi') + 0.2, 780, 385);
  d.pop(m1G, at('meiosis1') + 0.06, end('meiosis1') + 0.2, 780, 385);
  d.pop(m2G, at('meiosis2') + 0.06, end('meiosis2') + 0.2, 780, 385);
  d.pop(clG, at('cyclins') + 0.06, end('cyclins') + 0.2, 780, 385);
  d.pop(canG, at('cancer') + 0.06, end('cancer') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mitosis') && t <= end('mitosis') + 0.3) {
      const ang = ((t - at('mitosis')) * 0.7 - 0.25) * TAU;
      attr(cycDot, 'cx', Math.cos(ang) * 108);
      attr(cycDot, 'cy', Math.sin(ang) * 108);
    }
    if (t >= at('mi') && t <= end('mi') + 0.3) {
      miG.step(1 + 4.5 * P(t, at('mi') + 0.12, Math.max(0.5, (end('mi') - at('mi')) * 0.65), linear));
    }
    if (t >= at('meiosis1') && t <= end('meiosis1') + 0.3) {
      const sep = P(t, mid('meiosis1', 0.55), 0.9, easeOut) * 18;
      tr(homL, -sep, 0); tr(homR, sep, 0);
      tr(chiasmaDot, 0, 38, 0.85 + 0.25 * wave(t, 0.9));
    }
    if (t >= at('meiosis2') && t <= end('meiosis2') + 0.3) {
      m2G.step(1 + 4.5 * P(t, at('meiosis2') + 0.12, Math.max(0.5, (end('meiosis2') - at('meiosis2')) * 0.68), linear));
    }
    if (t >= at('cyclins') && t <= end('cyclins') + 0.3) {
      cycPaths.forEach((p, i) => {
        const prog = P(t, at('cyclins') + 0.2 + i * 0.35, 1.0, easeOut);
        p.setAttribute('stroke-dashoffset', (1 - prog).toFixed(4));
      });
    }
  };
});
