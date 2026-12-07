/* Scene 5: C2.2 Action potentials & synapses (SL + HL).
   Covers resting potential (-70 mV: 3 Na+ out/2 K+ in pump, K+ leak, negative proteins),
   live oscilloscope trace (-70 -> -55 threshold [HL] -> +30 Na+ influx -> K+ efflux -> -80 refractory),
   saltatory conduction & worked example (1.2 m: 15 ms vs 800 ms, >53x faster),
   cholinergic synapse (AP -> Ca2+ -> exocytosis -> ACh -> Na+ influx), AChE & neonicotinoids,
   [HL] all-or-nothing frequency + EPSP/IPSP summation (-70 + 9 + 9 - 6 = -58 mV, no spike),
   and [HL] nociceptors/lidocaine Na+ block & emergent consciousness. */
scene('neural', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('codon'); d.who('nina');

  // 1. Resting Potential (-70 mV) ('resting')
  const rstG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, rstG);
  T(rstG, 0, -186, 'RESTING POTENTIAL: −70 mV (INSIDE NEGATIVE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Outside / Membrane / Inside bands
  E('rect', { x: -328, y: -156, width: 656, height: 106, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, rstG);
  T(rstG, -310, -132, 'OUTSIDE AXON — High [Na⁺]  (positive relative to inside)', { size: 15.5, weight: 800, fill: '#7DD3FC' });
  E('rect', { x: -328, y: -50, width: 656, height: 64, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, rstG);
  E('rect', { x: -328, y: 14, width: 656, height: 152, rx: 12, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2 }, rstG);
  T(rstG, -310, 150, 'INSIDE AXOPLASM — High [K⁺] · Resting = −70 mV', { size: 16.5, weight: 800, fill: '#DDD6FE' });
  // 1. Na+/K+ ATPase pump
  E('rect', { x: -268, y: -66, width: 136, height: 96, rx: 16, fill: '#0284C7', stroke: '#FFE45C', 'stroke-width': 3 }, rstG);
  T(rstG, -200, -24, 'Na⁺/K⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rstG, -200, 0, 'ATPase', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(rstG, -230, 54, -230, -86, { color: '#FFE45C', width: 4, head: 11 });
  T(rstG, -232, -96, '3 Na⁺ OUT', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(rstG, -168, -86, -168, 54, { color: '#56D69B', width: 4, head: 11 });
  T(rstG, -166, 78, '2 K⁺ IN', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rstG, -200, 108, '(Active · 1 ATP)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // 2. Open K+ leak channel
  E('rect', { x: -46, y: -62, width: 88, height: 88, rx: 14, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 3 }, rstG);
  T(rstG, -2, -22, 'K⁺ Leak', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rstG, -2, 0, 'Channel', { size: 15, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  const kLeak = E('circle', { cx: 60, cy: 46, r: 9, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, rstG);
  arrow(rstG, 60, 48, 60, -86, { color: '#86EFAC', width: 3.5, head: 10 });
  T(rstG, 10, 88, 'Open at rest:\nK⁺ diffuses OUT', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  // 3. Trapped negative proteins inside
  [[168, 66], [234, 86], [278, 52]].forEach(([px, py]) => {
    E('circle', { cx: px, cy: py, r: 22, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2 }, rstG);
    T(rstG, px, py + 7, '−', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(rstG, 224, 128, 'Trapped negative proteins', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(rstG, 0, 200, '3 Na⁺ out / 2 K⁺ in + open K⁺ leak + negative anions = **−70 mV resting potential**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Action Potential Oscilloscope Trace ('ap')
  const apG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, apG);
  T(apG, 0, -186, 'ACTION POTENTIAL OSCILLOSCOPE TRACE (SL/HL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -260, y1: 122, x2: 300, y2: 122, stroke: '#94A3B8', 'stroke-width': 3 }, apG);
  E('line', { x1: -260, y1: 122, x2: -260, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, apG);
  T(apG, -195, 148, 'Time (ms)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Voltage lines: +30 at y=-118, 0 at y=-52, -55 at y=68, -70 at y=98, -80 at y=118
  [[-118, '+30', '#56D69B', false], [-52, '0', '#94A3B8', true], [68, '−55', '#F59E0B', true], [98, '−70', '#CBD5E1', true]].forEach(([yy, lbl, col, dash]) => {
    E('line', { x1: -260, y1: yy, x2: 294, y2: yy, stroke: col, 'stroke-width': lbl === '−55' ? 2.5 : 1.5, 'stroke-dasharray': dash ? '7 5' : null, opacity: lbl === '−55' ? 0.95 : 0.45 }, apG);
    T(apG, -270, yy + 6, lbl, { size: 16, weight: 800, anchor: 'end', fill: col });
  });
  T(apG, 290, 58, 'Threshold −55 mV [HL]', { size: 15, weight: 800, anchor: 'end', fill: '#F5B731', font: FB });
  // Progressive glowing green action potential waveform
  const apPath = E('path', {
    d: 'M -258,98 L -176,98 C -150,98 -134,82 -118,68 C -94,0 -74,-118 -54,-118 C -30,-118 -4,14 26,112 C 46,122 86,118 134,98 L 288,98',
    fill: 'none', stroke: '#34D399', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, apG);
  // Labels
  T(apG, -158, -32, 'Depolarization', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(apG, -158, -10, '(Na⁺ floods IN)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(apG, 98, -42, 'Repolarization', { size: 17, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(apG, 98, -20, '(K⁺ rushes OUT)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(apG, 128, 148, 'Hyperpolarization (~−80 mV) & Refractory (one-way!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(apG, 0, 194, 'Salty Banana: **Na⁺ IN** (+30 mV), **K⁺ OUT** (recover) · NOT caused by Na⁺/K⁺ pump!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Saltatory Conduction & Worked Example ('saltatory')
  const salG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, salG);
  T(salG, 0, -186, 'SALTATORY CONDUCTION & SPEED MATH (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Myelinated axon lane
  T(salG, -322, -150, 'MYELINATED AXON (50–120 m s⁻¹) — leaps node to node!', { size: 16, weight: 800, fill: '#56D69B' });
  E('rect', { x: -322, y: -108, width: 644, height: 18, rx: 9, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, salG);
  [-275, -135, 5, 145].forEach(mx => E('rect', { x: mx, y: -120, width: 112, height: 42, rx: 14, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2.5 }, salG));
  const salJump = E('path', { d: 'M -292,-120 Q -219,-146 -148,-120 Q -79,-146 -8,-120 Q 61,-146 132,-120 Q 201,-146 272,-120', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, salG);
  const fastDot = E('circle', { cx: -292, cy: -99, r: 12, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, salG);
  T(salG, 0, -56, 'Nodes of Ranvier (local currents jump across insulated internodes)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Unmyelinated axon lane
  T(salG, -322, -14, 'UNMYELINATED AXON (0.5–2 m s⁻¹) — continuous propagation', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -322, y: 4, width: 644, height: 18, rx: 9, fill: '#334155', stroke: '#F87171', 'stroke-width': 2 }, salG);
  const slowDot = E('circle', { cx: -310, cy: 13, r: 10, fill: '#F87171' }, salG);
  // Worked example box
  E('rect', { x: -324, y: 54, width: 648, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, salG);
  T(salG, 0, 86, 'WORKED EXAMPLE: 1.2 m MOTOR AXON  (t = d ÷ v)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(salG, 0, 120, 'Myelinated (80 m s⁻¹):  1.2 ÷ 80 = 0.015 s = **15 ms**', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(salG, 0, 152, 'Unmyelinated (1.5 m s⁻¹):  1.2 ÷ 1.5 = 0.80 s = **800 ms**', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(salG, 0, 184, 'Myelination makes this reflex over **53× faster**!', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: Cholinergic Synapse ('synapse')
  const synG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, synG);
  T(synG, 0, -186, 'CHOLINERGIC SYNAPTIC TRANSMISSION (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Presynaptic terminal bulb
  E('path', { d: 'M -155,-154 L -155,-56 C -155,-12 155,-12 155,-56 L 155,-154 Z', fill: 'rgba(2,132,199,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5 }, synG);
  T(synG, 0, -124, 'PRESYNAPTIC TERMINAL', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Voltage-gated Ca2+ channel & influx
  E('rect', { x: -168, y: -96, width: 26, height: 34, rx: 5, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2 }, synG);
  arrow(synG, -252, -79, -118, -79, { color: '#FFE45C', width: 4, head: 11 });
  T(synG, -242, -104, '1. Voltage-gated', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(synG, -242, -52, '**Ca²⁺ influx!**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Moving ACh vesicle
  const ves = G(synG);
  E('circle', { r: 22, fill: '#0F172A', stroke: '#7DD3FC', 'stroke-width': 2.5 }, ves);
  [[-6, -4], [6, -2], [0, 7]].forEach(([vx, vy]) => E('circle', { cx: vx, cy: vy, r: 4.5, fill: '#22C55E' }, ves));
  tr(ves, 0, -76);
  T(synG, 242, -96, '2. ACh vesicles', { size: 15.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(synG, 242, -72, 'fuse (**exocytosis**)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  // Cleft diffusing ACh molecules
  T(synG, -242, 26, '3. ACh diffuses\nacross cleft', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  const achDots = [-48, 0, 48].map(x => E('circle', { cx: x, cy: 12, r: 7, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 1.5 }, synG));
  // Postsynaptic neuron membrane
  E('path', { d: 'M -195,168 L -195,78 C -195,52 195,52 195,78 L 195,168 Z', fill: 'rgba(22,163,74,0.22)', stroke: '#34D399', 'stroke-width': 3.5 }, synG);
  // Ligand-gated Na+ channels
  [-62, 34].forEach(cx => E('rect', { x: cx, y: 46, width: 32, height: 34, rx: 6, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2.5 }, synG));
  arrow(synG, -46, 32, -46, 118, { color: '#FFE45C', width: 4, head: 11 });
  T(synG, 62, 116, '4. **Na⁺ enters** (EPSP)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(synG, 0, 152, 'POSTSYNAPTIC NEURON', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const warnAch = chip(synG, 'ACh NEVER enters cell — ONLY Na⁺ enters!', { size: 16.5, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFE45C' }); tr(warnAch, 0, 198);

  // 5. AChE Breakdown, Neonicotinoids & One-Way Flow ('ache')
  const acG = ibbioCompare(d.fg,
    { title: 'AChE BREAKDOWN', col: '#56D69B',
      body: '• **Acetylcholinesterase** hydrolyses ACh into **acetate + choline**\n• Postsynaptic Na⁺ channels close cleanly\n• **Choline** reabsorbed presynaptic to rebuild ACh' },
    { title: 'NEONICOTINOIDS', col: '#F87171',
      body: '• Bind insect ACh receptors **irreversibly**\n• Resist AChE breakdown → **lethal overstimulation**\n• Impairs bee & pollinator navigation!' },
    { w: 720 });
  const oneWay = chip(acG, 'ONE-WAY FLOW: Vesicles presynaptic ONLY · Receptors postsynaptic ONLY', { size: 15.5, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' }); tr(oneWay, 0, 184);

  // 6. [HL] All-or-Nothing Law & Axon Hillock Summation ('summation')
  const sumG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, sumG);
  T(sumG, 0, -186, '[HL] ALL-OR-NOTHING LAW & SUMMATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top strip: All-or-Nothing frequency encoding
  E('rect', { x: -328, y: -156, width: 656, height: 118, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, sumG);
  T(sumG, -174, -126, 'Weak stimulus (low freq):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('path', { d: 'M -302,-64 L -260,-64 L -252,-112 L -244,-64 L -150,-64 L -142,-112 L -134,-64 L -56,-64', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, sumG);
  T(sumG, 160, -126, 'Strong stimulus (HIGH FREQ, SAME +30 mV!):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('path', { d: 'M 22,-64 L 40,-64 L 46,-112 L 52,-64 L 80,-64 L 86,-112 L 92,-64 L 120,-64 L 126,-112 L 132,-64 L 160,-64 L 166,-112 L 172,-64 L 200,-64 L 206,-112 L 212,-64 L 240,-64 L 246,-112 L 252,-64 L 298,-64', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, sumG);
  // Bottom left: EPSP/IPSP + Spatial vs Temporal
  E('rect', { x: -328, y: -20, width: 312, height: 224, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2.5 }, sumG);
  T(sumG, -172, 14, 'EPSP vs IPSP INTEGRATION', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(sumG, -172, 48, '**EPSP** (ACh/glutamate → Na⁺ in): depolarizes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(sumG, -172, 78, '**IPSP** (GABA → Cl⁻ in / K⁺ out): hyperpolarizes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  E('line', { x1: -306, y1: 100, x2: -38, y2: 100, stroke: '#475569', 'stroke-width': 1.5 }, sumG);
  T(sumG, -172, 130, '**Spatial:** multiple neurons simultaneously', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(sumG, -172, 160, '**Temporal:** one neuron firing rapidly', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(sumG, -172, 188, 'Integrated at the **axon hillock**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  // Bottom right: Worked summation example
  E('rect', { x: 16, y: -20, width: 312, height: 224, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, sumG);
  T(sumG, 172, 14, 'WORKED EXAMPLE (HILLOCK)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sumG, 172, 48, 'Rest = **−70 mV** · Threshold = **−55 mV**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(sumG, 172, 82, 'ΔV = (+9) + (+9) + (−6) = **+12 mV**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(sumG, 172, 118, 'Vm = −70 + 12 = **−58 mV**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  const noSpk = chip(sumG, '−58 < −55 mV  →  NO SPIKE!', { size: 16, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, color: '#FFE45C' }); tr(noSpk, 172, 168);

  // 7. [HL] Local Anaesthetics (Lidocaine) & Consciousness ('pain')
  const pnG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, pnG);
  T(pnG, 0, -180, '[HL] PAIN BLOCKADE & EMERGENT CONSCIOUSNESS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: Lidocaine blocking Na+ channels in nociceptor
  E('rect', { x: -326, y: -146, width: 652, height: 156, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: '#F87171', 'stroke-width': 2.5 }, pnG);
  T(pnG, 0, -114, 'LOCAL ANAESTHETICS (LIDOCAINE / NOVOCAINE)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -292, y: -84, width: 584, height: 28, rx: 10, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, pnG);
  [-180, -40, 100].forEach(cx => {
    E('rect', { x: cx - 18, y: -92, width: 36, height: 44, rx: 6, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2 }, pnG);
    E('circle', { cx, cy: -70, r: 12, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, pnG);
    T(pnG, cx, -66, '×', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(pnG, 0, -10, 'Blocks **voltage-gated Na⁺ channels** in **nociceptors** → no depolarization → no pain to CNS!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Bottom: Emergent consciousness neural web
  E('rect', { x: -326, y: 28, width: 652, height: 170, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, pnG);
  const netPts = [[-250, 96], [-185, 68], [-125, 114], [-190, 152], [-255, 148]];
  [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3]].forEach(([a, b]) => E('line', { x1: netPts[a][0], y1: netPts[a][1], x2: netPts[b][0], y2: netPts[b][1], stroke: '#56D69B', 'stroke-width': 2.5, opacity: 0.7 }, pnG));
  const netNodes = netPts.map(([nx, ny]) => E('circle', { cx: nx, cy: ny, r: 11, fill: '#38BDF8', stroke: '#FFE45C', 'stroke-width': 2 }, pnG));
  T(pnG, 102, 74, 'CONSCIOUSNESS = EMERGENT PROPERTY', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pnG, 102, 110, 'Arises from integrated interactions across', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pnG, 102, 138, '**billions of neurons** & **trillions of synapses**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(pnG, 102, 168, 'Cannot be predicted from any single neuron alone!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ap') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('saltatory') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('synapse') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('ache') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('summation') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('pain') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(rstG, at('resting') + 0.06, end('resting') + 0.2, 780, 385);
  d.pop(apG, at('ap') + 0.06, end('ap') + 0.2, 780, 385);
  d.pop(salG, at('saltatory') + 0.06, end('saltatory') + 0.2, 780, 385);
  d.pop(synG, at('synapse') + 0.06, end('synapse') + 0.2, 780, 385);
  d.pop(acG, at('ache') + 0.06, end('ache') + 0.2, 780, 360);
  d.pop(sumG, at('summation') + 0.06, end('summation') + 0.2, 780, 385);
  d.pop(pnG, at('pain') + 0.06, end('pain') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('resting') && t <= end('resting') + 0.3) {
      const p = ((t * 0.65) % 1);
      attr(kLeak, 'cy', lerp(44, -92, p));
    }
    if (t >= at('ap') && t <= end('ap') + 0.3) {
      const p = P(t, at('ap') + 0.15, end('ap') - at('ap') - 0.8, easeOut);
      apPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(3));
    }
    if (t >= at('saltatory') && t <= end('saltatory') + 0.3) {
      const nodes = [-292, -148, -8, 132, 272];
      const idx = Math.floor(((t - at('saltatory')) * 3.5) % nodes.length);
      attr(fastDot, 'cx', nodes[idx]);
      const sp = ((t - at('saltatory')) * 0.18) % 1;
      attr(slowDot, 'cx', lerp(-310, 305, sp));
      salJump.setAttribute('stroke-dashoffset', (-t * 36).toFixed(1));
    }
    if (t >= at('synapse') && t <= end('synapse') + 0.3) {
      const f = ((t - at('synapse')) % 2.6) / 2.6;
      tr(ves, 0, lerp(-86, -24, Math.min(1, f * 1.6)));
      achDots.forEach((ad, i) => attr(ad, 'cy', lerp(2, 46, ((f + i * 0.15) % 1))));
    }
    if (t >= at('pain') && t <= end('pain') + 0.4) {
      netNodes.forEach((nd, i) => attr(nd, 'r', 9.5 + 3 * wave(t, 1.4, i * 0.2)));
    }
  };
});
