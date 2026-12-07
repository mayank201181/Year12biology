/* Scene 5: D4.2 Ecosystem stability, toxins & succession (SL + HL).
   Covers 4 requirements for stability + sealed mesocosm, keystone sea otters trophic cascade & Amazon 20-25%
   transpiration tipping point, 4-step eutrophication cascade (BOD & aerobic saprotrophs), bioaccumulation vs
   biomagnification, 4-tier methylmercury pyramid (0.02 -> 20 ppm, BMF = 1,000), [HL] primary succession + rising
   ecological trends, and [HL] secondary succession vs arrested climax (plagioclimax). */
scene('stability', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('atp'); d.who('dr_ho'); d.who('nina');

  // 1. Sealed Mesocosm & 4 Stability Pillars ('sustain')
  const susG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, susG);
  T(susG, 0, -184, 'ECOSYSTEM STABILITY & SEALED MESOCOSMS (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sealed glass jar mesocosm on left
  const jar = G(susG); tr(jar, -195, 16);
  const mSun = sun(jar, 24); tr(mSun, -64, -126);
  E('rect', { x: -82, y: -88, width: 164, height: 210, rx: 24, fill: 'rgba(200,235,255,0.09)', stroke: '#CFE7F5', 'stroke-width': 4 }, jar);
  E('rect', { x: -58, y: -102, width: 116, height: 18, rx: 6, fill: '#B07A45', stroke: '#FDE68A', 'stroke-width': 2 }, jar);
  E('rect', { x: -78, y: 66, width: 156, height: 52, rx: 14, fill: '#6B4A33' }, jar);
  // Small plants inside jar
  const lf1 = leaf(jar, 0.36, { color: '#34D399' }); tr(lf1, -4, 58, 0.36, -55);
  const lf2 = leaf(jar, 0.32, { color: '#5BD27A' }); tr(lf2, 4, 62, 0.32, -125);
  const jBub = bubbles(jar, -60, -68, 120, 120, { n: 6, r: 5, speed: 0.25, color: '#BAE6FD', seed: 41 });
  T(jar, 0, 152, 'Sealed Mesocosm', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right: 4 Pillars
  const pillars = [
    ['1. CONTINUOUS SUNLIGHT', 'External energy supply (never recycled)', '#FFE45C'],
    ['2. NUTRIENT CYCLING', 'Saprotrophic bacteria & fungi recycle matter', '#34D399'],
    ['3. BIODIVERSITY', 'Functional redundancy buffers disturbances', '#38BDF8'],
    ['4. CLIMATIC STABILITY', 'Conditions stay within tolerance ranges', '#A78BFA'],
  ];
  pillars.forEach(([h, txt, col], i) => {
    const yy = -104 + i * 74;
    E('rect', { x: -58, y: yy - 28, width: 382, height: 60, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2.5 }, susG);
    T(susG, -40, yy - 4, h, { size: 16.5, weight: 800, fill: col });
    T(susG, -40, yy + 20, txt, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  });

  // 2. SHOWPIECE 1: Keystone Sea Otters + Amazon 20-25% Tipping Point ('keystone')
  const keyG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, keyG);
  T(keyG, 0, -184, 'KEYSTONE SPECIES & ECOSYSTEM TIPPING POINTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Sea Otters -> Urchins -> Giant Kelp
  E('rect', { x: -328, y: -146, width: 314, height: 300, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, keyG);
  T(keyG, -171, -114, 'KEYSTONE: SEA OTTERS', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const kTiers = [
    [-68, 'Sea Otters removed ↓', '#FCA5A5', '#EF4444'],
    [2, 'Sea Urchins explode ↑↑', '#FFE45C', '#F59E0B'],
    [72, 'Giant Kelp → Urchin Barrens!', '#6EE7B7', '#34D399'],
  ];
  kTiers.forEach(([yy, txt, tc, sc]) => {
    E('rect', { x: -308, y: yy - 22, width: 274, height: 46, rx: 10, fill: 'rgba(15,23,42,0.88)', stroke: sc, 'stroke-width': 2.5 }, keyG);
    T(keyG, -171, yy + 7, txt, { size: 16, weight: 800, anchor: 'middle', fill: tc, font: FB });
  });
  arrow(keyG, -171, -44, -171, -22, { color: '#FF6B6B', width: 4 });
  arrow(keyG, -171, 26, -171, 48, { color: '#F59E0B', width: 4 });
  T(keyG, -171, 132, 'Healthy kelp captures **12× more CO₂**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Right: Amazon 20-25% Tipping Point
  E('rect', { x: 14, y: -146, width: 314, height: 300, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, keyG);
  T(keyG, 171, -114, 'AMAZON TIPPING POINT', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const amLoop = E('circle', { cx: 171, cy: 2, r: 85, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '12 7' }, keyG);
  T(keyG, 171, -36, 'Clear **20–25%** forest', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(keyG, 171, -8, 'Transpiration drops ↓', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(keyG, 171, 18, '("Flying rivers" fail)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(keyG, 171, 46, 'Drought + Fires ↑', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(keyG, 171, 112, 'Positive feedback locks', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(keyG, 171, 134, 'Rainforest → **DRY SAVANNA**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FF6B6B', font: FB });
  T(keyG, 0, 190, 'Disproportionate keystone control & non-linear threshold flips!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. 4-Step Eutrophication Cascade ('eutro')
  const eutG = ibbioSteps(d.fg, 'EUTROPHICATION CASCADE (SL)', [
    ['1 · RUNOFF', '**NO₃⁻ & PO₄³⁻** spark a surface **algal bloom**'],
    ['2 · SHADE', 'Bloom blocks light → plants & algae **die**'],
    ['3 · BOD ↑', '**Aerobic saprotrophs** decompose dead matter'],
    ['4 · ANOXIA', 'Dissolved **O₂ collapses** → **fish suffocate**!'],
  ], { w: 720, stroke: IBBIO.sky });

  // 4. Bioaccumulation vs Biomagnification ('bioacc')
  const bioG = ibbioCompare(d.fg,
    { title: 'BIOACCUMULATION', col: '#F59E0B',
      body: '• Buildup of persistent, **fat-soluble** toxins (**DDT, methylmercury, PCBs, microplastics**)\n• Happens inside **ONE ORGANISM** over its lifetime\n• Uptake rate exceeds excretion or breakdown' },
    { title: 'BIOMAGNIFICATION', col: '#FF6B6B',
      body: '• Exponential rise in concentration across **HIGHER TROPHIC LEVELS**\n• ~**90%** of biomass/energy lost as heat per step\n• Predators eat huge prey mass while retaining ~**100%** of toxin' },
    { w: 720 });

  // 5. SHOWPIECE 2: Animated 4-Tier Biomagnification Pyramid ('bmfmath')
  const bmfG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, bmfG);
  T(bmfG, 0, -190, 'BIOMAGNIFICATION PYRAMID (×10 PER TRANSFER)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pTiers = [
    ['M-255,96 L255,96 L205,36 L-205,36 Z', 'rgba(52,211,153,0.28)', '#34D399', 74, 'Level 1 · Phytoplankton:  0.02 ppm Hg'],
    ['M-205,36 L205,36 L155,-24 L-155,-24 Z', 'rgba(250,204,21,0.28)', '#FACC15', 14, 'Level 2 · Zooplankton:  0.2 ppm'],
    ['M-155,-24 L155,-24 L105,-84 L-105,-84 Z', 'rgba(251,146,60,0.32)', '#FB923C', -46, 'Level 3 · Small Fish:  2.0 ppm'],
    ['M-105,-84 L105,-84 L0,-152 Z', 'rgba(239,68,68,0.42)', '#EF4444', -98, 'Tuna: 20 ppm'],
  ].map(([dStr, fill, stroke, ty, lbl]) => {
    const tg = G(bmfG);
    E('path', { d: dStr, fill, stroke, 'stroke-width': 3 }, tg);
    T(tg, 0, ty, lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return tg;
  });

  const bmfEq = G(bmfG);
  E('rect', { x: -315, y: 118, width: 630, height: 90, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 3 }, bmfEq);
  T(bmfEq, 0, 154, '3 transfers (×10³):  **BMF = C_tuna ÷ C_phytoplankton = 20 ÷ 0.02 = 1,000**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bmfEq, 0, 186, 'Biomass drops ~90% per level  →  persistent toxin concentration jumps ×10!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. [HL] Primary Succession & Trend Meters ('succ1')
  const sc1G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, sc1G);
  T(sc1G, 0, -184, '[HL] PRIMARY SUCCESSION (BARE ROCK → CLIMAX)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5 visual stages across top
  const stages = [
    [-265, 'Bare Rock', 'No soil (lava)', '#94A3B8', 18],
    [-132, 'Pioneers', 'Lichens/moss', '#A3E635', 34],
    [0, 'Grasses', 'Thin humus', '#4ADE80', 58],
    [132, 'Shrubs', 'Deep soil', '#22C55E', 86],
    [265, 'Climax', 'Stable forest', '#15803D', 118],
  ];
  E('rect', { x: -328, y: 6, width: 656, height: 22, rx: 4, fill: '#6B4A33' }, sc1G);
  const stBars = stages.map(([sx, t1, t2, col, bh]) => {
    const sg = G(sc1G);
    E('rect', { x: sx - 44, y: 6 - bh, width: 88, height: bh, rx: 10, fill: col, stroke: '#F8FAFC', 'stroke-width': 2 }, sg);
    T(sg, sx, 48, t1, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, sx, 68, t2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return sg;
  });

  // Rising ecological trends card
  E('rect', { x: -328, y: 90, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#34D399', 'stroke-width': 2.5 }, sc1G);
  T(sc1G, 0, 124, 'ALL INCREASE ACROSS SUCCESSION  ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sc1G, 0, 156, '**Soil organic matter (humus)** · **GPP** · **Total biomass**', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(sc1G, 0, 184, '**Species richness** · **Food-web complexity** · Water retention', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });

  // 7. [HL] Secondary Succession vs Arrested Climax ('succ2')
  const sc2G = ibbioCompare(d.fg,
    { title: 'SECONDARY SUCCESSION [HL]', col: '#34D399',
      body: '• Follows wildfire, storm, or abandoned farmland\n• **Soil and a seed bank remain intact**\n• Skips bare-rock weathering → **far faster** recovery to climax community!' },
    { title: 'ARRESTED CLIMAX [HL]', col: '#F5B731',
      body: '• Also called a **plagioclimax**\n• Human intervention — **livestock grazing**, **mowing**, or controlled **heather burning**\n• Halts succession before woodland can establish!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('keystone') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('eutro') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bioacc') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bmfmath') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('succ1') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('succ2') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(susG, at('sustain') + 0.06, end('sustain') + 0.2, 780, 385);
  d.pop(keyG, at('keystone') + 0.06, end('keystone') + 0.2, 780, 385);
  d.pop(eutG, at('eutro') + 0.06, end('eutro') + 0.2, 780, 385);
  d.pop(bioG, at('bioacc') + 0.06, end('bioacc') + 0.2, 780, 385);
  d.pop(bmfG, at('bmfmath') + 0.06, end('bmfmath') + 0.2, 780, 385);
  d.pop(sc1G, at('succ1') + 0.06, end('succ1') + 0.2, 780, 385);
  d.pop(sc2G, at('succ2') + 0.06, end('succ2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sustain') && t <= end('sustain') + 0.3) {
      mSun.upd(t);
      jBub.upd(t);
    }
    if (t >= at('keystone') && t <= end('keystone') + 0.3) {
      amLoop.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    }
    if (t >= at('eutro') && t <= end('eutro') + 0.3) {
      const f = clamp((t - at('eutro')) / Math.max(1, end('eutro') - at('eutro')));
      eutG.step(1 + f * 3.8);
    }
    if (t >= at('bmfmath') && t <= end('bmfmath') + 0.3) {
      pTiers.forEach((tg, i) => op(tg, P(t, at('bmfmath') + 0.12 + i * 0.45, 0.4, pop)));
      op(bmfEq, P(t, mid('bmfmath', 0.52), 0.4, pop));
    }
    if (t >= at('succ1') && t <= end('succ1') + 0.3) {
      stBars.forEach((sg, i) => op(sg, P(t, at('succ1') + 0.15 + i * 0.4, 0.4, pop)));
    }
  };
});
