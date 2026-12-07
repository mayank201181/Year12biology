/* Scene 5: C4.2 Energy pyramids, NPP & carbon cycle (SL).
   Covers open energy flow vs closed matter cycling (photo/chemoautotrophs, detritivores, saprotrophs, prey -> predator arrows),
   animated upright stepped Pyramid of Energy (kJ m-2 yr-1, 10,000 -> 10, ~90% heat losses, no triangles),
   worked NPP = GPP - R meadow productivity (24,000 - 14,400 = 9,600; 1,152/9,600 = 12%),
   carbon pools/sinks/sources (anaerobic acidic peat bogs + ocean acidification depleting CO3 2-),
   animated boreal forest sink-to-source flux balance (+0.7 -> -2.4 t C ha-1 yr-1),
   and animated Mauna Loa Keeling curve (1958 315 ppm -> >420 ppm + Northern Hemisphere May-Sep / Oct-Apr sawtooth). */
scene('energy', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('atp'); d.who('niche'); d.who('nina'); d.who('dr_ho');

  // 1. Open Energy Flow vs Closed Matter Cycling ('systems')
  const sysG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, sysG);
  T(sysG, 0, -186, 'C4.2 OPEN ENERGY FLOW vs CLOSED MATTER CYCLING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: OPEN ENERGY (one-way)
  E('rect', { x: -328, y: -148, width: 312, height: 294, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, sysG);
  T(sysG, -172, -116, 'ENERGY: OPEN (ONE-WAY)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -292, y: -90, width: 240, height: 34, rx: 8, fill: '#F59E0B', opacity: 0.28, stroke: '#FDE047', 'stroke-width': 2 }, sysG);
  T(sysG, -172, -68, 'Sunlight / Vent H₂S', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  arrow(sysG, -172, -54, -172, -32, { color: '#FFE45C', width: 3.5 });
  E('rect', { x: -292, y: -28, width: 240, height: 34, rx: 8, fill: '#22C55E', opacity: 0.28, stroke: '#86EFAC', 'stroke-width': 2 }, sysG);
  T(sysG, -172, -6, 'Autotrophs (Photo & Chemo)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  arrow(sysG, -172, 8, -172, 30, { color: '#56D69B', width: 3.5 });
  E('rect', { x: -292, y: 34, width: 240, height: 34, rx: 8, fill: '#38BDF8', opacity: 0.24, stroke: '#7DD3FC', 'stroke-width': 2 }, sysG);
  T(sysG, -172, 56, 'Heterotrophs (Consumers)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  arrow(sysG, -172, 70, -172, 96, { color: '#EF4444', width: 3.5 });
  T(sysG, -172, 122, 'Lost as HEAT (never recycled!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: CLOSED MATTER (cycles)
  E('rect', { x: 16, y: -148, width: 312, height: 294, rx: 14, fill: 'rgba(20,184,166,0.10)', stroke: '#14B8A6', 'stroke-width': 3 }, sysG);
  T(sysG, 172, -116, 'MATTER: CLOSED (CYCLES)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Circular recycle ring
  const cycRing = E('circle', { cx: 172, cy: -10, r: 66, fill: 'none', stroke: '#34D399', 'stroke-width': 5, 'stroke-dasharray': '14 8' }, sysG);
  T(sysG, 172, -24, 'C, N, Minerals\nRECYCLED', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });
  T(sysG, 32, 84, '• **Detritivores** (earthworms): internal\n• **Saprotrophs** (fungi/bacteria):\n  secrete extracellular enzymes',
    { size: 14, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  T(sysG, 0, 188, 'Food-web arrow rule: ALWAYS point **PREY → PREDATOR** (direction of energy flow)!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 2. SHOWPIECE 1: Animated Upright Stepped Pyramid of Energy ('pyramid')
  const pyrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -186, 'PYRAMID OF ENERGY (kJ m⁻² yr⁻¹) — ALWAYS UPRIGHT & STEPPED', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stepped bars (bottom-up animation)
  const pBars = [
    [-316, 46, 336, 48, '#22C55E', '10,000  (Producers, T1)'],
    [-248, -12, 200, 46, '#EAB308', '1,000  (Primary, T2)'],
    [-204, -68, 112, 44, '#F97316', '100  (T3)'],
    [-176, -122, 56, 42, '#EF4444', '10'],
  ];
  const pBarEls = pBars.map(([x, y, w, h, fill, lb], i) => {
    const bg = G(pyrG);
    E('rect', { x, y, width: w, height: h, rx: 6, fill, opacity: 0.88, stroke: '#0F172A', 'stroke-width': 2.5 }, bg);
    T(bg, x + w / 2, y + h * 0.65, lb, { size: i < 2 ? 16 : 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    if (i === 3) T(bg, x - 12, y + 26, 'Tertiary (T4)', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
    return bg;
  });
  const pyrHeat = heatWaves(pyrG, { n: 3, h: 132, spacing: 18, color: '#FF8A3D', width: 4.5 });
  tr(pyrHeat, 92, 66);
  T(pyrG, 92, -124, '~90% LOST\nper step!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 17 });

  // Right rule box (no triangles + why 90% lost)
  E('rect', { x: 162, y: -138, width: 170, height: 248, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#EF4444', 'stroke-width': 2.5 }, pyrG);
  T(pyrG, 247, -108, 'WHY ~90% LOST', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pyrG, 174, -76, '1. **Respiratory heat**\n2. **Uneaten** parts\n   (bones, wood)\n3. **Faeces / urea**\n\n**Strict IB rules:**\n• Units **kJ m⁻² yr⁻¹**\n• Stepped bars\n  (**NO triangles!**)',
    { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  T(pyrG, 0, 148, 'Only ~10% (5–20%) transfers upward → caps food chains at 4–5 trophic levels!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pyrG, 0, 186, '2nd Law of Thermodynamics: pyramids of energy can NEVER be inverted!',
    { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 3. Worked NPP & Trophic Efficiency ('npp')
  const nppG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, nppG);
  T(nppG, 0, -186, 'WORKED PRODUCTIVITY: NPP = GPP − R & 12% EFFICIENCY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Proportional energy bar (total width 624 -> 24,000 kJ m-2 yr-1)
  E('rect', { x: -312, y: -134, width: 624, height: 52, rx: 10, fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 3 }, nppG);
  T(nppG, 0, -102, 'GPP = 24,000 kJ m⁻² yr⁻¹  (Total photosynthesis)', { size: 18, weight: 800, anchor: 'middle', fill: '#DCFCE7' });

  // Split row below: R = 14,400 (60% -> 374 px) + NPP = 9,600 (40% -> 250 px)
  const rBar = E('rect', { x: -312, y: -62, width: 374, height: 52, rx: 10, fill: 'rgba(239,68,68,0.35)', stroke: '#EF4444', 'stroke-width': 2.5 }, nppG);
  const rLbl = T(nppG, -125, -30, 'Plant Respiration R = 14,400 (60%)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const nBar = E('rect', { x: 66, y: -62, width: 246, height: 52, rx: 10, fill: 'rgba(34,197,94,0.38)', stroke: '#22C55E', 'stroke-width': 3 }, nppG);
  const nLbl = T(nppG, 189, -30, 'NPP = 9,600 (40%)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Step cards
  const nStep1 = G(nppG);
  E('rect', { x: -312, y: 18, width: 300, height: 124, rx: 14, fill: 'rgba(34,197,94,0.10)', stroke: '#22C55E', 'stroke-width': 2.5 }, nStep1);
  T(nStep1, -162, 48, 'STEP 1: FIND NPP', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nStep1, -162, 84, 'NPP = GPP − R\n= 24,000 − 14,400\n= **9,600 kJ m⁻² yr⁻¹**',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  const nStep2 = G(nppG);
  E('rect', { x: 12, y: 18, width: 300, height: 124, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, nStep2);
  T(nStep2, 162, 48, 'STEP 2: EFFICIENCY (%)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(nStep2, 162, 84, 'Herbivores = **1,152**\n(1,152 ÷ 9,600) × 100\n= **12%** (inside 5–20%!)',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });

  T(nppG, 0, 186, 'Only **NPP** (not GPP!) is stored as new plant biomass available to primary consumers!',
    { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 4. Carbon Pools, Peat Sinks & Ocean Acidification ('carbon')
  const carG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, carG);
  T(carG, 0, -186, 'CARBON POOLS, SINKS vs SOURCES & OCEAN ACIDIFICATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 4 pool badges
  const pools = [
    [-246, '#38BDF8', 'ATMOSPHERE\nCO₂, CH₄'],
    [-82, '#22C55E', 'BIOSPHERE\nBiomass, Soil'],
    [82, '#0EA5E9', 'HYDROSPHERE\nHCO₃⁻, CO₃²⁻'],
    [246, '#F59E0B', 'LITHOSPHERE\nFossils, Peat, CaCO₃'],
  ];
  pools.forEach(([px, col, txt]) => {
    E('rect', { x: px - 74, y: -152, width: 148, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, carG);
    T(carG, px, -124, txt, { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', lh: 18 });
  });

  // Middle left: Sinks (Peat!) vs Sources
  E('rect', { x: -328, y: -68, width: 316, height: 214, rx: 14, fill: 'rgba(34,197,94,0.10)', stroke: '#22C55E', 'stroke-width': 2.5 }, carG);
  T(carG, -170, -38, 'CARBON SINKS vs SOURCES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(carG, -310, -4, '• **Sinks** (uptake > release): forests,\n  oceans, **CaCO₃** shells & **peat bogs**\n• **Peat:** waterlogged, acidic, anaerobic\n  → inhibits **saprotrophs** (slow decay!)\n• **Sources** (release > uptake): fossil\n  fuels, deforestation, **drained peat**',
    { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  // Middle right: Ocean Acidification
  E('rect', { x: 12, y: -68, width: 316, height: 214, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 2.5 }, carG);
  T(carG, 170, -38, 'OCEAN ACIDIFICATION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(carG, 30, -4, '1. ~25% human CO₂ dissolves in sea\n2. CO₂ + H₂O ⇌ H₂CO₃ ⇌ **H⁺ + HCO₃⁻**\n3. Extra **H⁺** lowers ocean pH\n4. **H⁺ + CO₃²⁻ → HCO₃⁻** depletes\n   carbonate ions!\n5. Corals & molluscs lose **CaCO₃**',
    { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 23 });

  T(carG, 0, 186, 'Waterlogged anaerobic acidity locks peat carbon away — draining peat flips it into a source!',
    { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. Animated Boreal Forest Sink-to-Source Budget ('fluxmath')
  const flxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, flxG);
  T(flxG, 0, -186, 'CARBON BUDGET: BOREAL FOREST SINK → SOURCE FLIP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Today (Net Sink +0.7)
  const flxNow = G(flxG);
  E('rect', { x: -328, y: -146, width: 310, height: 294, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, flxNow);
  T(flxNow, -173, -112, 'TODAY: NET CARBON SINK', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flxNow, -308, -72, '• Photosynthesis in: **+8.4**\n• Plant respiration: **4.6**\n• Soil saprotrophs: **3.1**\n• Total output = 4.6 + 3.1 = **7.7**\n\nNet = 8.4 − 7.7 = **+0.7 t C ha⁻¹ yr⁻¹**',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });
  E('rect', { x: -292, y: 98, width: 238, height: 34, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2 }, flxNow);
  T(flxNow, -173, 121, 'UPTAKE > RELEASE  (+0.7)', { size: 15, weight: 800, anchor: 'middle', fill: '#DCFCE7' });

  // Right: Permafrost Thaw (Net Source -2.4)
  const flxThaw = G(flxG);
  E('rect', { x: 18, y: -146, width: 310, height: 294, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, flxThaw);
  T(flxThaw, 173, -112, 'THAW: NET CARBON SOURCE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flxThaw, 38, -72, '• Photosynthesis in: **+8.4**\n• Plant respiration: **4.6**\n• Soil saprotrophs **×2**: **6.2**\n• Total output = 4.6 + 6.2 = **10.8**\n\nNet = 8.4 − 10.8 = **−2.4 t C ha⁻¹ yr⁻¹**',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 27 });
  E('rect', { x: 54, y: 98, width: 238, height: 34, rx: 10, fill: '#7F1D1D', stroke: '#EF4444', 'stroke-width': 2 }, flxThaw);
  T(flxThaw, 173, 121, 'POSITIVE FEEDBACK  (−2.4)', { size: 15, weight: 800, anchor: 'middle', fill: '#FEE2E2' });

  T(flxG, 0, 188, 'Warming thaws permafrost → extra microbial CO₂ → even more warming (positive feedback)!',
    { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6. SHOWPIECE 2: Animated Mauna Loa Keeling Curve ('keeling')
  const keelG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, keelG);
  T(keelG, 0, -186, 'MAUNA LOA KEELING CURVE (ATMOSPHERIC CO₂ · 1958–2025)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x [-292..116], y [104..-134]
  E('line', { x1: -292, y1: 104, x2: 122, y2: 104, stroke: '#CBD5E1', 'stroke-width': 2.5 }, keelG);
  E('line', { x1: -292, y1: -140, x2: -292, y2: 104, stroke: '#CBD5E1', 'stroke-width': 2.5 }, keelG);
  [[104, '310'], [26, '350'], [-52, '390'], [-130, '430']].forEach(([y, lb]) => {
    E('line', { x1: -292, y1: y, x2: 118, y2: y, stroke: '#1E293B', 'stroke-width': 1.5 }, keelG);
    T(keelG, -300, y + 5, lb, { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  [[-286, '1958'], [-156, '1980'], [-26, '2002'], [104, '2025']].forEach(([x, lb]) => {
    T(keelG, x, 126, lb, { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  T(keelG, -334, -18, 'CO₂\nppm', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB, lh: 17 });
  T(keelG, -88, 150, 'Year (Mauna Loa Observatory, Hawaii)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Generate sawtooth rising from 315 ppm (y ~ 94) to 425 ppm (y ~ -120)
  let kPts = '';
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const x = -286 + u * 392;
    const baseY = 94 - (u * 155 + u * u * 59);
    const tooth = (i % 2 === 0 ? 7 : -7);
    kPts += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(baseY + tooth).toFixed(1)} `;
  }
  const keelCurve = E('path', {
    d: kPts, fill: 'none', stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, keelG);
  // Trend dashed overlay
  E('path', { d: 'M-286,94 Q-90,10 106,-120', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.7 }, keelG);

  // Right callout box
  E('rect', { x: 136, y: -140, width: 196, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, keelG);
  T(keelG, 234, -110, 'TWO PATTERNS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(keelG, 150, -76, '**1. Annual sawtooth**\n(~5–7 ppm · N. Hem.):\n• **May–Sep:** summer\n  photosynthesis **↓**\n• **Oct–Apr:** winter\n  respiration **↑**\n\n**2. Upward trend:**\n~315 → **>420 ppm**\n(fossil fuels & land)',
    { size: 14, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 20 });

  T(keelG, 0, 192, 'Northern Hemisphere (~68% of land) drives the annual sawtooth — NOT Earth\'s orbit!',
    { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('pyramid') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('npp') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('carbon') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('fluxmath') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'annoyed' } } })
    .shot(at('keeling') - 0.05, { conf: 'niche', cast: { niche: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(sysG, at('systems') + 0.06, end('systems') + 0.2, 780, 385);
  d.pop(pyrG, at('pyramid') + 0.06, end('pyramid') + 0.2, 780, 385);
  d.pop(nppG, at('npp') + 0.06, end('npp') + 0.2, 780, 385);
  d.pop(carG, at('carbon') + 0.06, end('carbon') + 0.2, 780, 385);
  d.pop(flxG, at('fluxmath') + 0.06, end('fluxmath') + 0.2, 780, 385);
  d.pop(keelG, at('keeling') + 0.06, end('keeling') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('systems') && t <= end('systems') + 0.3) {
      attr(cycRing, 'stroke-dashoffset', (-t * 28).toFixed(1));
    }
    if (t >= at('pyramid') && t <= end('pyramid') + 0.3) {
      pBarEls.forEach((el, i) => op(el, P(t, at('pyramid') + 0.15 + i * 0.45, 0.35, pop)));
      pyrHeat.upd(t);
    }
    if (t >= at('npp') && t <= end('npp') + 0.3) {
      const p1 = P(t, at('npp') + 0.35, 0.45, linear);
      op(rBar, p1); op(rLbl, p1); op(nBar, p1); op(nLbl, p1);
      op(nStep1, P(t, mid('npp', 0.22), 0.35, linear));
      op(nStep2, P(t, mid('npp', 0.56), 0.35, linear));
    }
    if (t >= at('fluxmath') && t <= end('fluxmath') + 0.3) {
      op(flxNow, P(t, at('fluxmath') + 0.12, 0.35, linear));
      op(flxThaw, P(t, mid('fluxmath', 0.48), 0.4, pop));
    }
    if (t >= at('keeling') && t <= end('keeling') + 0.3) {
      keelCurve.setAttribute('stroke-dashoffset', (1 - P(t, at('keeling') + 0.2, 2.8, easeOut)).toFixed(4));
    }
  };
});
