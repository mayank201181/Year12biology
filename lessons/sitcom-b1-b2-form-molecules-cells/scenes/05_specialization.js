/* Scene 5: B2.3 Stem cells, SA:V ratio & specialized tissues (SL).
   Covers SA:V scaling cubes (L=1,2,3,10 -> 6/L) & spheres (bacterium r=1 vs ovum r=50 -> 50x),
   4 structural SA:V adaptations (flattening, biconcave RBCs, microvilli, elongation/branching),
   stem-cell potency hierarchy (totipotent > pluripotent > multipotent niches), Type I vs Type II
   pneumocytes & preterm NRDS surfactant case study, and skeletal vs cardiac muscle + sperm vs ovum. */
scene('specialization', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('nina'); d.who('niche'); d.who('atp');

  // 1. Showpiece: SA:V Cube & Sphere Scaling ('sav')
  const savG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, savG);
  T(savG, 0, -184, 'GEOMETRIC LIMIT: SURFACE-AREA-TO-VOLUME RATIO', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Isometric cubes L=1, 2, 3
  E('rect', { x: -328, y: -146, width: 344, height: 332, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, savG);
  T(savG, -156, -114, 'CUBES: SA:V = 6 / L', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const drawCube = (x, y, sz, f1, f2, f3, stroke, lbl, ratio, rCol) => {
    const g = G(savG); tr(g, x, y);
    const dx = sz * 0.36, dy = sz * 0.28;
    E('polygon', { points: `0,0 ${sz},0 ${sz},${sz} 0,${sz}`, fill: f1, stroke, 'stroke-width': 2 }, g);
    E('polygon', { points: `0,0 ${dx},${-dy} ${sz + dx},${-dy} ${sz},0`, fill: f2, stroke, 'stroke-width': 2 }, g);
    E('polygon', { points: `${sz},0 ${sz + dx},${-dy} ${sz + dx},${sz - dy} ${sz},${sz}`, fill: f3, stroke, 'stroke-width': 2 }, g);
    T(g, sz / 2, sz + 24, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, sz / 2, sz + 46, ratio, { size: 15.5, weight: 800, anchor: 'middle', fill: rCol });
    return g;
  };
  const cb1 = drawCube(-304, -22, 30, '#38BDF8', '#7DD3FC', '#0284C7', '#E0F2FE', 'L = 1', '6.0', '#56D69B');
  const cb2 = drawCube(-236, -42, 50, '#F59E0B', '#FDE68A', '#B45309', '#FEF3C7', 'L = 2', '3.0', '#FFE45C');
  const cb3 = drawCube(-142, -68, 76, '#EF4444', '#FCA5A5', '#991B1B', '#FEE2E2', 'L = 3', '2.0', '#FCA5A5');
  T(savG, -156, 98, 'L = 1 → 10 µm: SA **×100**, V **×1,000**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(savG, -156, 126, 'SA:V drops **10×** (6.0 → **0.6 µm⁻¹**)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(savG, -156, 156, 'Diffusion time scales as **t ∝ d²**!', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#38BDF8', font: FB });

  // Right: Sphere worked math (Bacterium vs Ovum)
  E('rect', { x: 30, y: -146, width: 298, height: 332, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, savG);
  T(savG, 179, -114, 'SPHERES: SA:V = 3 / r', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(savG, 179, -82, '(4πr²) ÷ (4/3 πr³) = 3/r  (π cancels!)', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Bacterium vs Ovum circles
  E('circle', { cx: 102, cy: -20, r: 14, fill: ball('#34D399', '#047857'), stroke: '#A7F3D0', 'stroke-width': 2 }, savG);
  T(savG, 102, 16, 'Bacterium', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(savG, 102, 36, 'r = 1.0 µm', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(savG, 102, 58, '**3.0 µm⁻¹**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B' });

  E('circle', { cx: 244, cy: -28, r: 35, fill: ball('#F472B6', '#BE185D'), stroke: '#FBCFE8', 'stroke-width': 2.5 }, savG);
  T(savG, 244, 28, 'Ovum (egg)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(savG, 244, 48, 'r = 50.0 µm', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(savG, 244, 70, '**0.06 µm⁻¹**', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B' });

  const spChip = chip(savG, '3.0 ÷ 0.06 = 50× HIGHER SA:V!', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(spChip, 179, 138);

  // 2. Four Structural SA:V Adaptations ('shapes')
  const shpG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, shpG);
  T(shpG, 0, -184, 'FOUR STRUCTURAL ADAPTATIONS TO BOOST SA:V', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    [-166, -64, '1. FLATTENING', '#38BDF8', 'Type I pneumocytes (~0.1–0.2 µm)\nminimize diffusion distance'],
    [166, -64, '2. BICONCAVE DISC', '#F87171', 'Anucleate mammalian RBCs\npack haemoglobin & cut O₂ path'],
    [-166, 98, '3. MEMBRANE FOLDING', '#F5B731', 'Microvilli brush border in gut\nenterocytes & kidney tubules'],
    [166, 98, '4. ELONGATION / BRANCH', '#34D399', 'Root hair cells, neurons &\nphloem sieve tubes stay thin'],
  ];
  const qBoxes = quads.map(([cx, cy, title, col, desc], i) => {
    const g = G(shpG); tr(g, cx, cy);
    E('rect', { x: -156, y: -72, width: 312, height: 144, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -40, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    if (i === 0) E('ellipse', { cx: 0, cy: -10, rx: 86, ry: 9, fill: 'rgba(56,189,248,0.4)', stroke: '#7DD3FC', 'stroke-width': 2.5 }, g);
    else if (i === 1) { E('ellipse', { cx: 0, cy: -10, rx: 52, ry: 20, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2.5 }, g); E('ellipse', { cx: 0, cy: -10, rx: 24, ry: 8, fill: '#7F1D1D' }, g); }
    else if (i === 2) E('path', { d: 'M-80,4 L-80,-22 Q-72,-32 -64,-22 L-64,4 L-48,4 L-48,-22 Q-40,-32 -32,-22 L-32,4 L-16,4 L-16,-22 Q-8,-32 0,-22 L0,4 L16,4 L16,-22 Q24,-32 32,-22 L32,4 L48,4 L48,-22 Q56,-32 64,-22 L64,4 L80,4', fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, g);
    else E('path', { d: 'M-90,-10 L50,-10 M50,-10 L86,-28 M50,-10 L88,-8 M50,-10 L82,12', fill: 'none', stroke: '#34D399', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    T(g, 0, 32, desc, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 20, font: FB });
    return g;
  });

  // 3. Stem-Cell Potency & Niches ('stems')
  const stmG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, stmG);
  T(stmG, 0, -184, 'STEM-CELL POTENCY HIERARCHY & ADULT NICHES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiers = [
    [-106, 'TOTIPOTENT', '#FFE45C', 'Zygote & ~8-cell morula', 'Forms EVERY body cell PLUS placenta (extra-embryonic)'],
    [14, 'PLURIPOTENT', '#38BDF8', 'Blastocyst ICM & iPSCs', 'Forms ANY body tissue (3 germ layers) — NOT placenta!'],
    [134, 'MULTIPOTENT', '#34D399', 'Bone marrow & hair niches', 'Limited related lineages (e.g. RBCs, WBCs, platelets)'],
  ];
  const tCards = tiers.map(([y, tag, col, src, cap]) => {
    const r = G(stmG); tr(r, 0, y);
    E('rect', { x: -326, y: -46, width: 652, height: 96, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -310, y: -28, width: 174, height: 56, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -223, 7, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(r, -116, -12, src, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(r, -116, 18, cap, { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  // 4. Alveolar Pneumocytes & NRDS ('pneumo')
  const pneG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, pneG);
  T(pneG, 0, -184, 'ALVEOLAR PNEUMOCYTES & SURFACTANT (NRDS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Animated alveolus cross-section
  const alv = G(pneG); tr(alv, -144, -4);
  E('circle', { r: 106, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 5 }, alv);
  E('circle', { r: 96, fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, alv);
  T(alv, 0, -10, 'Alveolar Air', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(alv, 0, 16, '(surfactant film)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });
  // Type I sheet at bottom + capillary
  E('ellipse', { cx: 0, cy: 106, rx: 64, ry: 7, fill: '#FDE68A', stroke: '#F59E0B', 'stroke-width': 2 }, alv);
  E('ellipse', { cx: 0, cy: 136, rx: 72, ry: 18, fill: 'rgba(239,68,68,0.35)', stroke: '#EF4444', 'stroke-width': 2.5 }, alv);
  E('ellipse', { cx: -24, cy: 136, rx: 14, ry: 8, fill: '#EF4444' }, alv);
  E('ellipse', { cx: 22, cy: 136, rx: 14, ry: 8, fill: '#EF4444' }, alv);
  T(alv, 0, 174, 'Type I (~0.15 µm) ↔ RBC capillary', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Type II cuboidal cell top-right of alveolus
  E('rect', { x: 58, y: -96, width: 52, height: 46, rx: 10, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, alv);
  T(alv, 84, -67, 'II', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const surfDot = E('circle', { cx: 56, cy: -52, r: 7, fill: '#56D69B' }, alv);

  // Right: Type I vs Type II card
  E('rect', { x: 32, y: -144, width: 296, height: 150, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, pneG);
  T(pneG, 180, -112, 'TYPE I = THIN SHEET', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pneG, 180, -78, 'Wafer-thin (~0.15 µm) squamous', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pneG, 180, -52, 'Covers **~95%** of alveolar area', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pneG, 180, -24, 'Minimizes O₂/CO₂ diffusion path', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 32, y: 24, width: 296, height: 166, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, pneG);
  T(pneG, 180, 56, 'TYPE II = TWO JOBS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pneG, 180, 88, '1. Secretes **pulmonary surfactant**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pneG, 180, 112, '→ cuts H-bond surface tension', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pneG, 180, 136, '→ stops collapse (preterm **NRDS**)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(pneG, 180, 166, '2. Divides to **repair** Type I cells', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Muscle Fibres & Gametes ('musclegamete')
  const mgG = ibbioCompare(d.fg,
    { title: 'SKELETAL vs CARDIAC MUSCLE', col: '#F5B731',
      body: '• **Skeletal (striated):** long cylindrical **multinucleated** syncytia packed with myofibrils, mitochondria & SR\n• **Cardiac:** shorter, **branched**, uninucleate, linked by **intercalated discs** (gap junctions + desmosomes) for synchronized waves' },
    { title: 'SPERM vs OVUM (GAMETES)', col: '#38BDF8',
      body: '• **Sperm:** haploid head, enzyme **acrosome**, mitochondrion-packed **midpiece** & **flagellum**\n• **Ovum:** large yolk/cytoplasm reserves, **zona pellucida** & **cortical granules** (exocytosis blocks polyspermy!)' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shapes') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stems') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pneumo') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('musclegamete') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(savG, at('sav') + 0.06, end('sav') + 0.2, 780, 385);
  d.pop(shpG, at('shapes') + 0.06, end('shapes') + 0.2, 780, 385);
  d.pop(stmG, at('stems') + 0.06, end('stems') + 0.2, 780, 385);
  d.pop(pneG, at('pneumo') + 0.06, end('pneumo') + 0.2, 780, 385);
  d.pop(mgG, at('musclegamete') + 0.06, end('musclegamete') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sav') && t <= end('sav') + 0.3) {
      op(cb1, P(t, at('sav') + 0.1, 0.4, easeOut));
      op(cb2, P(t, at('sav') + 0.45, 0.4, easeOut));
      op(cb3, P(t, at('sav') + 0.8, 0.4, easeOut));
    }
    if (t >= at('shapes') && t <= end('shapes') + 0.3) {
      qBoxes.forEach((el, i) => op(el, P(t, at('shapes') + 0.12 + i * 0.65, 0.4, easeOut)));
    }
    if (t >= at('stems') && t <= end('stems') + 0.3) {
      tCards.forEach((el, i) => op(el, P(t, at('stems') + 0.15 + i * 0.75, 0.45, easeOut)));
    }
    if (t >= at('pneumo') && t <= end('pneumo') + 0.3) {
      const p = (t * 0.7) % 1;
      attr(surfDot, 'cx', lerp(60, 12, p));
      attr(surfDot, 'cy', lerp(-54, -18, p));
      op(surfDot, 1 - p * 0.7);
    }
  };
});
