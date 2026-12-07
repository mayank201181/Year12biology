/* Scene 6: D4.3 Climate change & positive feedbacks (SL + HL).
   Covers greenhouse effect (short-wave solar in -> long-wave IR trapped by CO2/CH4/H2O/N2O, NOT ozone loss),
   animated ice-albedo positive feedback & 300 W m⁻² calculation (45 vs 282 W m⁻², +237 W m⁻²),
   permafrost thaw (methanogenic archaea CH4/CO2) & boreal wildfires, poleward/upslope range shifts (summit trap),
   coral bleaching (warming -> Symbiodinium expulsion) vs ocean acidification (CO2 -> H2CO3 -> H+ -> lower CO3^2-),
   [HL] animated phenological mismatch curves (temperature vs photoperiod), and afforestation + peatland rewetting. */
scene('climate', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('atp'); d.who('dr_ho'); d.who('nina'); d.who('codon');

  // 1. Greenhouse Effect Wavelength Studio ('ghg')
  const ghgG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, ghgG);
  T(ghgG, 0, -184, 'THE GREENHOUSE EFFECT: SHORT-WAVE IN, LONG-WAVE IR TRAPPED', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Atmosphere layer + Earth surface
  E('rect', { x: -325, y: -110, width: 650, height: 78, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, ghgG);
  T(ghgG, 0, -64, 'GREENHOUSE GASES:  CO₂  ·  CH₄  ·  H₂O vapour  ·  N₂O', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  E('rect', { x: -325, y: 74, width: 650, height: 42, rx: 10, fill: '#15803D', stroke: '#34D399', 'stroke-width': 2.5 }, ghgG);
  T(ghgG, 0, 102, "EARTH'S WARMED SURFACE", { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Incoming short-wave yellow rays
  const sw1 = arrow(ghgG, -220, -158, -170, 70, { color: '#FFE45C', width: 6 });
  T(ghgG, -238, 12, 'Short-wave\nsolar passes\nthrough', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Outgoing long-wave IR absorbed & re-radiated down
  const irUp = arrow(ghgG, 10, 70, 60, -40, { color: '#FF6B6B', width: 6 });
  const irDown = arrow(ghgG, 82, -36, 145, 70, { color: '#FF6B6B', width: 6 });
  T(ghgG, 224, 6, 'Long-wave **IR**\nabsorbed &\nre-radiated!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  const noOz = chip(ghgG, '✗ NOT OZONE LAYER DEPLETION (CFCs & UV — SEPARATE ISSUE!)', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(noOz, 0, 174);

  // 2. SHOWPIECE 1: Ice-Albedo Positive Feedback & 300 W m⁻² Math ('albedo')
  const albG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, albG);
  T(albG, 0, -190, 'ICE–ALBEDO POSITIVE FEEDBACK (300 W m⁻² SUNLIGHT)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bright Sea Ice (albedo 0.85 -> 45 W m⁻²)
  E('rect', { x: -328, y: -152, width: 312, height: 274, rx: 16, fill: 'rgba(224,242,254,0.14)', stroke: '#BAE6FD', 'stroke-width': 3 }, albG);
  T(albG, -172, -120, 'BRIGHT SEA ICE', { size: 19, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(albG, -172, -92, 'Albedo = **0.85** (85% reflected)', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  // Ice block + big bounce arrow
  E('rect', { x: -292, y: 12, width: 240, height: 34, rx: 8, fill: '#E0F2FE', stroke: '#7DD3FC', 'stroke-width': 3 }, albG);
  arrow(albG, -245, -72, -182, 8, { color: '#FFE45C', width: 5 });
  const refIce = arrow(albG, -176, 8, -96, -72, { color: '#7DD3FC', width: 7 });
  T(albG, -172, 76, 'Absorbs: 300 × (1 − 0.85)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(albG, -172, 104, '= **45 W m⁻²**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  // Right: Dark Open Ocean (albedo 0.06 -> 282 W m⁻²)
  E('rect', { x: 16, y: -152, width: 312, height: 274, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, albG);
  T(albG, 172, -120, 'DARK OPEN OCEAN', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(albG, 172, -92, 'Albedo = **0.06** (94% absorbed!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FED7AA', boldFill: '#FFE45C', font: FB });
  E('rect', { x: 52, y: 12, width: 240, height: 34, rx: 8, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, albG);
  arrow(albG, 98, -72, 165, 8, { color: '#FFE45C', width: 7 });
  const absHeat = heatWaves(albG, { n: 3, h: 48, color: '#FF8A3D' }); tr(absHeat, 232, 12);
  T(albG, 172, 76, 'Absorbs: 300 × (1 − 0.06)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(albG, 172, 104, '= **282 W m⁻²**', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FF6B6B' });

  // Bottom diff + feedback banner
  E('rect', { x: -328, y: 138, width: 656, height: 74, rx: 14, fill: 'rgba(245,158,11,0.16)', stroke: '#FFE45C', 'stroke-width': 2.5 }, albG);
  T(albG, 0, 168, 'Difference: **282 − 45 = +237 W m⁻²** extra heat (>6× more energy!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(albG, 0, 196, 'More heat absorbed → faster warming → faster ice melt (positive feedback!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });

  // 3. Permafrost Thaw & Boreal Wildfires ('perma')
  const pmG = ibbioCompare(d.fg,
    { title: 'PERMAFROST THAW LOOP', col: '#A78BFA',
      body: '• Warming thaws frozen Arctic soils\n• Anaerobic **methanogenic archaea** & saprotrophs decompose ancient carbon\n• Releases potent **CH₄** & **CO₂** → more IR trapped → deeper thaw!' },
    { title: 'BOREAL WILDFIRE LOOP', col: '#FB923C',
      body: '• Heat & drought stress northern conifer forests\n• Escalating **wildfires** & insect outbreaks\n• Converts huge **carbon sinks** into net **CO₂ sources** → faster warming!' },
    { w: 720 });

  // 4. Poleward & Upslope Range Shifts ('range')
  const rnG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, rnG);
  T(rnG, 0, -184, 'RANGE SHIFTS: POLEWARD & UPSLOPE ("SUMMIT TRAP")', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mountain silhouette on left-center (clear of right callout box!)
  E('polygon', { points: '-322,115 -115,-118 92,115', fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3.5 }, rnG);
  E('polygon', { points: '-162,-65 -115,-118 -68,-65', fill: 'rgba(224,242,254,0.65)' }, rnG);
  const isoLine = E('line', { x1: -296, y1: 60, x2: 70, y2: 60, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, rnG);
  const mDot = E('circle', { cx: -210, cy: 36, r: 12, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, rnG);
  T(rnG, -115, -132, 'SUMMIT TRAP!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rnG, -115, 146, 'Cool habitat shrinks as warming climbs upslope', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right callout box
  E('rect', { x: 112, y: -116, width: 216, height: 225, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rnG);
  T(rnG, 220, -82, 'TWO DIRECTIONS', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rnG, 220, -38, '1. **POLEWARD**\n   (higher latitudes)\n   terrestrial & marine\n\n2. **UPSLOPE**\n   (higher altitudes)\n   → alpine extinction!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(rnG, 0, 192, 'Montane specialists run out of cool mountain area above them!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. SHOWPIECE 2: Coral Bleaching vs Ocean Acidification ('coral')
  const corG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, corG);
  T(corG, 0, -184, 'SEPARATE OCEAN CRISES: BLEACHING vs ACIDIFICATION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Coral Bleaching (Warming)
  E('rect', { x: -328, y: -146, width: 314, height: 300, rx: 16, fill: 'rgba(251,146,60,0.11)', stroke: '#FB923C', 'stroke-width': 3 }, corG);
  T(corG, -171, -114, 'CORAL BLEACHING (WARMING)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Animated coral branch fading from golden-pink to bleached white
  const corBranch = E('path', { d: 'M-171,44 L-171,-22 M-171,12 L-214,-24 M-171,4 L-128,-28 M-171,-16 L-196,-54 M-171,-16 L-146,-54', fill: 'none', stroke: '#F06A8A', 'stroke-width': 13, 'stroke-linecap': 'round' }, corG);
  const zooDots = [];
  for (let i = 0; i < 6; i++) zooDots.push(E('circle', { r: 6, fill: '#F5B731' }, corG));
  T(corG, -171, 78, 'Thermal stress expels mutualistic', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(corG, -171, 102, '**Symbiodinium** zooxanthellae', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(corG, -171, 130, 'Tracked at Singapore Pulau Hantu!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Ocean Acidification (Dissolved CO2)
  E('rect', { x: 14, y: -146, width: 314, height: 300, rx: 16, fill: 'rgba(56,189,248,0.11)', stroke: '#38BDF8', 'stroke-width': 3 }, corG);
  T(corG, 171, -114, 'OCEAN ACIDIFICATION (CO₂)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: 30, y: -82, width: 282, height: 50, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2 }, corG);
  T(corG, 171, -50, 'CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(corG, 171, -4, '• More **H⁺** → **lower ocean pH**\n• H⁺ binds carbonate ions (**CO₃²⁻**)\n• Fewer **CO₃²⁻** available for\n  **CaCO₃** skeleton calcification\n  in corals & molluscs!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(corG, 0, 190, 'IB TRAP: Bleaching is **thermal** stress · Acidification is **CO₂ / CO₃²⁻** chemistry!', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FF6B6B', font: FB });

  // 6. [HL] Animated Phenological Mismatch ('pheno')
  const phG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, phG);
  T(phG, 0, -184, '[HL] PHENOLOGICAL MISMATCH: TWO DIFFERENT CUES', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Seasonal axis
  E('line', { x1: -290, y1: 68, x2: 290, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, phG);
  T(phG, -240, 94, 'Early Spring', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(phG, 0, 94, 'Mid Spring', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(phG, 240, 94, 'Late Spring', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });

  // Fixed bird hatching curve (photoperiod)
  const birdCurve = E('path', { d: 'M-110,67 Q20,-135 150,67 Z', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, phG);
  T(phG, 165, -90, 'Great tit chicks / Caribou', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(phG, 165, -68, 'Cue: **PHOTOPERIOD** (fixed!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // Sliding caterpillar curve (temperature -> shifts left!)
  const catGrp = G(phG);
  E('path', { d: 'M-110,67 Q20,-135 150,67 Z', fill: 'rgba(52,211,153,0.32)', stroke: '#34D399', 'stroke-width': 4 }, catGrp);
  T(catGrp, -10, -110, 'Winter moth caterpillars', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(catGrp, -10, -88, 'Cue: **TEMPERATURE** (shifts earlier!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', boldFill: '#FFE45C', font: FB });

  const gapTag = chip(phG, 'MISMATCH GAP → CHICKS MISS PEAK FOOD!', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(gapTag, 0, 146);
  T(phG, 0, 196, 'Always name BOTH cues: **temperature** (plants/insects) vs **photoperiod** (birds/caribou)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 7. Carbon Sequestration Solutions ('sequester')
  const seqG = ibbioCompare(d.fg,
    { title: 'AFFORESTATION / REFORESTATION', col: '#34D399',
      body: '• Planting & restoring native forests\n• Locks atmospheric **CO₂** into long-lived **woody biomass** and soil organic carbon\n• Co-benefits biodiversity & regional rainfall' },
    { title: 'PEATLAND REWETTING (SE ASIA)', col: '#38BDF8',
      body: '• Blocking drainage canals in **Borneo & Sumatra** peat swamps\n• Restores **waterlogged, anaerobic, acidic** bog conditions\n• Inhibits aerobic **saprotrophs** → preserves millennia of stored carbon!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('albedo') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('perma') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('range') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('coral') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('pheno') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('sequester') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(ghgG, at('ghg') + 0.06, end('ghg') + 0.2, 780, 385);
  d.pop(albG, at('albedo') + 0.06, end('albedo') + 0.2, 780, 385);
  d.pop(pmG, at('perma') + 0.06, end('perma') + 0.2, 780, 385);
  d.pop(rnG, at('range') + 0.06, end('range') + 0.2, 780, 385);
  d.pop(corG, at('coral') + 0.06, end('coral') + 0.2, 780, 385);
  d.pop(phG, at('pheno') + 0.06, end('pheno') + 0.2, 780, 385);
  d.pop(seqG, at('sequester') + 0.06, end('sequester') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ghg') && t <= end('ghg') + 0.3) {
      sw1.set(P(t, at('ghg') + 0.15, 0.7, easeOut));
      irUp.set(P(t, mid('ghg', 0.25), 0.7, easeOut));
      irDown.set(P(t, mid('ghg', 0.45), 0.7, easeOut));
      op(noOz, P(t, mid('ghg', 0.68), 0.35, pop));
    }
    if (t >= at('albedo') && t <= end('albedo') + 0.3) {
      refIce.set(P(t, at('albedo') + 0.2, 0.8, easeOut));
      absHeat.upd(t);
    }
    if (t >= at('range') && t <= end('range') + 0.3) {
      const p = P(t, at('range') + 0.2, 2.8, ease);
      const yy = lerp(65, -75, p);
      attr(isoLine, 'y1', yy); attr(isoLine, 'y2', yy);
      attr(mDot, 'cx', lerp(-220, -115, p));
      attr(mDot, 'cy', lerp(42, -92, p));
    }
    if (t >= at('coral') && t <= end('coral') + 0.3) {
      const p = P(t, at('coral') + 0.3, 2.2, ease);
      corBranch.setAttribute('stroke', p > 0.55 ? '#F1F5F9' : '#F06A8A');
      zooDots.forEach((zd, i) => {
        const ang = (i / 6) * TAU;
        const rad = lerp(18, 86, p);
        attr(zd, 'cx', -171 + Math.cos(ang) * rad);
        attr(zd, 'cy', -12 + Math.sin(ang) * rad * 0.7);
        zd.style.opacity = (1 - p * 0.75).toFixed(3);
      });
    }
    if (t >= at('pheno') && t <= end('pheno') + 0.3) {
      const p = P(t, at('pheno') + 0.35, 2.2, ease);
      tr(catGrp, lerp(0, -145, p), 0);
      op(gapTag, P(t, mid('pheno', 0.55), 0.35, pop));
    }
  };
});
