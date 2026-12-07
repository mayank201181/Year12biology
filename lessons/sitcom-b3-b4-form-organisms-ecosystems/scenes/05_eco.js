/* Scene 5: B4.1-B4.2 Abiotic adaptations, biomes & ecological niches (SL).
   Covers abiotic tolerance curves + belt transects + coral reefs, Xerophytes vs Sungei Buloh Mangrove Halophytes,
   SHOWPIECE 1 Whittaker biome chart + convergent evolution, metabolic & nutritional niches, mammalian dentition +
   herbivore-plant arms race, SHOWPIECE 2 animated Connell rocky-shore barnacles + Gause exclusion, and worked salinity math (60%). */
scene('eco', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('dr_ho'); d.who('codon'); d.who('nina');

  // 1. Abiotic Tolerance Curve, Belt Transect & Coral Reefs ('tolerance')
  const tolG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, tolG);
  T(tolG, 0, -186, 'ABIOTIC RANGE OF TOLERANCE & CORAL REEF LIMITS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bell curve left panel (-318..20)
  E('rect', { x: -318, y: -140, width: 344, height: 228, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2 }, tolG);
  // Shaded optimal band
  E('rect', { x: -206, y: -124, width: 120, height: 174, fill: 'rgba(52,211,153,0.18)' }, tolG);
  const bell = E('path', {
    d: 'M-306,48 C-262,46 -240,-108 -146,-108 C-52,-108 -30,46 14,48',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, tolG);
  E('line', { x1: -308, y1: 50, x2: 18, y2: 50, stroke: '#CBD5E1', 'stroke-width': 2.5 }, tolG);
  T(tolG, -146, -118, 'OPTIMAL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tolG, -242, -24, 'Stress', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tolG, -50, -24, 'Stress', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tolG, -288, 36, 'Intol.', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tolG, -4, 36, 'Intol.', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Belt transect quadrat strip
  for (let i = 0; i < 6; i++) E('rect', { x: -292 + i * 50, y: 60, width: 38, height: 18, rx: 3, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2 }, tolG);
  T(tolG, -146, 114, 'Mapped along gradients via **belt transects**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // Right coral reef box
  E('rect', { x: 42, y: -140, width: 286, height: 266, rx: 14, fill: 'rgba(14,165,233,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tolG);
  T(tolG, 185, -106, 'CORAL REEF LIMITS', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tolG, 58, -70, '• Temp: **20–28 °C**\n• Salinity: **32–42‰**\n• Alkaline **pH 8.1–8.4**\n• Clear shallow light for\n  mutualistic **zooxanthellae**\n• Carbonate for **CaCO₃**!',
    { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(tolG, 0, 188, 'Warming (+2 °C) bleaches zooxanthellae · Acidification (↓ pH) weakens CaCO₃ skeletons!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Xerophytes vs Mangrove Halophytes ('xerohalo')
  const xhG = ibbioCompare(d.fg,
    { title: 'XEROPHYTES (ARID DUNES)', col: '#F5B731',
      body: '• **Marram grass** & **cacti**\n• **Rolled leaves**, sunken pits & **trichomes** trap humid air (flatter gradient)\n• Thick waxy cuticle · **spines** + succulence\n• Night-opening **CAM** photosynthesis' },
    { title: 'HALOPHYTES (SUNGEI BULOH)', col: '#56D69B',
      body: '• Coastal **mangroves** (Avicennia)\n• Root salt **ultrafiltration** & leaf **salt glands**\n• Vacuolar salt + organic osmolytes (↓ Ψw)\n• Vertical **pneumatophores** pierce anoxic mud for O₂!' },
    { w: 720 });

  // 3. SHOWPIECE 1: Animated Whittaker Biome Chart ('biomes')
  const bioG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, bioG);
  T(bioG, 0, -188, 'WHITTAKER BIOME CHART (TEMPERATURE vs PRECIPITATION)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chart frame: x in [-285..145] (-10..30 C), y in [105..-135] (0..4000 mm)
  E('line', { x1: -285, y1: 105, x2: 155, y2: 105, stroke: '#CBD5E1', 'stroke-width': 2.5 }, bioG);
  E('line', { x1: -285, y1: -140, x2: -285, y2: 105, stroke: '#CBD5E1', 'stroke-width': 2.5 }, bioG);
  const polys = [
    ['-283,104 -222,104 -214,62 -283,76', '#94A3B8', 'Tundra', -252, 92, '#0F172A'],
    ['-222,104 -146,104 -136,4 -214,22 -222,62', '#2DD4BF', 'Taiga', -178, 66, '#0F172A'],
    ['-136,4 -34,-14 -30,44 -146,62', '#86EFAC', 'Temperate\nForest', -88, 22, '#052E16'],
    ['-146,62 -30,44 50,68 50,104 -146,104', '#FDE047', 'Grassland / Savanna', -48, 86, '#422006'],
    ['50,68 142,66 142,104 50,104', '#FB923C', 'Hot Desert', 96, 90, '#431407'],
    ['-34,-14 -12,-124 142,-124 142,66 50,68 -30,44', '#22C55E', 'Tropical\nRainforest', 64, -36, '#052E16'],
  ];
  const polyEls = polys.map(([pts, fill, lbl, lx, ly, tc]) => {
    const pg = G(bioG);
    E('polygon', { points: pts, fill, stroke: '#0F172A', 'stroke-width': 2.2, opacity: 0.92 }, pg);
    T(pg, lx, ly, lbl, { size: 14, weight: 800, anchor: 'middle', fill: tc, lh: 16 });
    return pg;
  });
  [-10, 0, 10, 20, 30].forEach((c, i) => T(bioG, -270 + i * 100, 128, c + '°', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
  T(bioG, -68, 152, 'Mean Annual Temperature (°C)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(bioG, -322, -16, 'Rain\n(mm)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB, lh: 18 });

  // Right callout box: Convergent evolution
  E('rect', { x: 164, y: -136, width: 172, height: 244, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, bioG);
  T(bioG, 250, -104, 'CONVERGENT\nEVOLUTION', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
  T(bioG, 176, -50, 'Same climate on\ndifferent continents\nselects matching\nanalogous traits:\n\n• American **cacti**\n• African **Euphorbia**',
    { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 22 });
  T(bioG, 0, 190, 'Rainforest: drip tips & buttress roots · Tundra: permafrost & cushion plants', { size: 16, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 4. Metabolic & Nutritional Niches ('metabolic')
  const metG = ibbioCompare(d.fg,
    { title: 'OXYGEN NICHES', col: '#38BDF8',
      body: '• **Obligate aerobes:** require O₂\n• **Obligate anaerobes:** poisoned by O₂ (Clostridium)\n• **Facultative anaerobes:** switch aerobic ↔ anaerobic (yeast, E. coli)' },
    { title: 'MODES OF NUTRITION', col: '#56D69B',
      body: '• **Photoautotrophs:** plants, algae\n• **Holozoic:** internal digestion (animals)\n• **Saprotrophs:** external enzymes (fungi)\n• **Mixotrophs:** Euglena & **nitrogen**-trapping pitcher plants!' },
    { w: 720 });

  // 5. Mammalian Dentition & Herbivore-Plant Arms Race ('dentition')
  const denG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, denG);
  T(denG, 0, -180, 'MAMMALIAN DENTITION & HERBIVORE–PLANT ARMS RACE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dCols = [
    [-222, 'HERBIVORE', '#56D69B', '• Broad flat ridged\n  **molars** grind\n  tough cellulose\n• **Diastema** gap\n  for tongue / cud'],
    [0, 'CARNIVORE', '#EF4444', '• Long pointed\n  **canines** seize\n  prey\n• Blade-like\n  **carnassials** shear'],
    [222, 'OMNIVORE', '#38BDF8', '• Hominins & bears\n• Generalized\n  incisors, modest\n  canines & bunodont\n  molars'],
  ];
  dCols.forEach(([cx, h, col, txt]) => {
    E('rect', { x: cx - 102, y: -140, width: 204, height: 224, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, denG);
    T(denG, cx, -106, h, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(denG, cx - 86, -68, txt, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
  });
  E('rect', { x: -324, y: 102, width: 648, height: 84, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#F97316', 'stroke-width': 2.5 }, denG);
  T(denG, 0, 134, 'ARMS RACE: Plants deploy spines & toxic **secondary metabolites**', { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(denG, 0, 164, '(alkaloids, tannins)  ↔  Specialist herbivores evolve **detoxification enzymes**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE 2: Animated Connell Barnacles + Gause Exclusion ('connell')
  const conG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, conG);
  T(conG, 0, -188, "CONNELL'S BARNACLES: FUNDAMENTAL vs REALIZED NICHE", { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // High tide & low tide reference lines
  E('line', { x1: -322, y1: -132, x2: 118, y2: -132, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, conG);
  T(conG, -320, -140, 'HIGH TIDE (Hot / Dry Abiotic Stress)', { size: 14, weight: 800, fill: '#7DD3FC' });
  E('line', { x1: -322, y1: 112, x2: 118, y2: 112, stroke: '#38BDF8', 'stroke-width': 2.5 }, conG);
  T(conG, -320, 132, 'LOW TIDE (Submerged)', { size: 14, weight: 800, fill: '#7DD3FC' });

  // Column 1: Chthamalus fundamental (full height)
  E('rect', { x: -304, y: -124, width: 114, height: 228, rx: 10, fill: 'rgba(52,211,153,0.22)', stroke: '#34D399', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, conG);
  T(conG, -247, -14, 'Fundamental\nChthamalus', { size: 15, weight: 800, anchor: 'middle', fill: '#6EE7B7', lh: 20 });

  // Column 2: Chthamalus realized (top) + excluded zone (bottom)
  const chReal = E('rect', { x: -162, y: -124, width: 114, height: 92, rx: 10, fill: '#16A34A', stroke: '#BBF7D0', 'stroke-width': 2.5 }, conG);
  T(conG, -105, -80, 'Realized\nChthamalus', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 19 });
  const chExcl = E('rect', { x: -162, y: -24, width: 114, height: 128, rx: 10, fill: 'rgba(251,146,60,0.20)', stroke: '#FB923C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, conG);
  const chExT = T(conG, -105, 36, 'Excluded by\ncompetition!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 19 });

  // Column 3: Semibalanus (lower shore) + desiccation limit above
  const semBar = E('rect', { x: -20, y: -24, width: 122, height: 128, rx: 10, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 2.5 }, conG);
  T(conG, 41, 36, 'Semibalanus\n(Lower shore)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 19 });
  T(conG, 41, -90, 'Abiotic limit:\ndesiccation\nkills it!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 18 });

  // Right Gause & Resource Partitioning box
  E('rect', { x: 132, y: -136, width: 204, height: 248, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, conG);
  T(conG, 234, -104, "GAUSE'S PRINCIPLE", { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(conG, 146, -68, 'Two species with\n**identical niches**\ncannot coexist\n(P. aurelia beats\nP. caudatum).\n\nCoexistence needs\n**resource**\n**partitioning**!',
    { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 21 });
  T(conG, 0, 188, 'Abiotic limits set upper Semibalanus edge · Biotic competition sets lower Chthamalus edge', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. Worked Salinity Niche Compression Math ('nichemath')
  const nmG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, nmG);
  T(nmG, 0, -180, 'WORKED SALINITY NICHE COMPRESSION (SPECIES A)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Salinity axis 0..50 ppt across x = -280..280
  const sx = ppt => -280 + (ppt / 50) * 560;
  E('line', { x1: -280, y1: 18, x2: 280, y2: 18, stroke: '#CBD5E1', 'stroke-width': 3 }, nmG);
  [0, 5, 29, 45, 50].forEach(v => {
    E('line', { x1: sx(v), y1: 10, x2: sx(v), y2: 26, stroke: '#CBD5E1', 'stroke-width': 2.5 }, nmG);
    T(nmG, sx(v), 48, v + '‰', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  // Fundamental bar (5..45)
  E('rect', { x: sx(5), y: -116, width: sx(45) - sx(5), height: 46, rx: 10, fill: 'rgba(52,211,153,0.28)', stroke: '#34D399', 'stroke-width': 3 }, nmG);
  T(nmG, (sx(5) + sx(45)) / 2, -86, 'Fundamental Niche: 5‰–45‰ (width = 40‰)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  // Lost bar (5..29) + Realized bar (29..45)
  const lostBar = E('rect', { x: sx(5), y: -50, width: sx(29) - sx(5), height: 46, rx: 10, fill: 'rgba(239,68,68,0.26)', stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, nmG);
  T(nmG, (sx(5) + sx(29)) / 2, -20, 'Lost = 24‰ (60%)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: sx(29), y: -50, width: sx(45) - sx(29), height: 46, rx: 10, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3 }, nmG);
  T(nmG, (sx(29) + sx(45)) / 2, -20, 'Realized = 16‰', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -322, y: 74, width: 644, height: 112, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, nmG);
  T(nmG, 0, 110, 'Fundamental = 45 − 5 = **40‰**   ·   Realized = 45 − 29 = **16‰**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(nmG, 0, 148, 'Lost = 40 − 16 = **24‰**  →  (24 ÷ 40) × 100 = **60% LOST** (Realized ≤ 100%)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('xerohalo') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('biomes') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('metabolic') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('dentition') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('connell') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nichemath') - 0.05, { conf: 'niche', cast: { niche: { x: 235, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(tolG, at('tolerance') + 0.06, end('tolerance') + 0.2, 780, 385);
  d.pop(xhG, at('xerohalo') + 0.06, end('xerohalo') + 0.2, 780, 385);
  d.pop(bioG, at('biomes') + 0.06, end('biomes') + 0.2, 780, 385);
  d.pop(metG, at('metabolic') + 0.06, end('metabolic') + 0.2, 780, 385);
  d.pop(denG, at('dentition') + 0.06, end('dentition') + 0.2, 780, 385);
  d.pop(conG, at('connell') + 0.06, end('connell') + 0.2, 780, 385);
  d.pop(nmG, at('nichemath') + 0.06, end('nichemath') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('tolerance') && t <= end('tolerance') + 0.3) {
      const p = P(t, at('tolerance') + 0.15, 1.5, easeOut);
      bell.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
    }
    if (t >= at('biomes') && t <= end('biomes') + 0.3) {
      polyEls.forEach((pg, i) => op(pg, P(t, at('biomes') + 0.12 + i * 0.22, 0.35, pop)));
    }
    if (t >= at('connell') && t <= end('connell') + 0.3) {
      const p = P(t, at('connell') + 0.45, 1.4, easeOut);
      const hSem = 128 * p;
      attr(semBar, 'y', 104 - hSem); attr(semBar, 'height', hSem);
      op(chExcl, p); op(chExT, p);
      attr(chReal, 'height', lerp(228, 92, p));
    }
    if (t >= at('nichemath') && t <= end('nichemath') + 0.4) {
      const p = P(t, at('nichemath') + 0.5, 1.2, easeOut);
      attr(lostBar, 'width', (sx(29) - sx(5)) * p);
    }
  };
});
