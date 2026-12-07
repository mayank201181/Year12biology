/* Scene 1: B1.1 Carbohydrates & lipids (SL).
   Covers carbon tetravalency & condensation vs hydrolysis, monosaccharides (ribose, alpha/beta glucose + ABBA),
   polysaccharides (amylose, amylopectin, glycogen, cellulose microfibrils + glycoproteins), triglycerides
   (3 ester bonds + 3 H2O, saturated vs cis/trans), energy density (12 g lipid -> 26.8 g carb) + BMI (22.4),
   and amphipathic phospholipids + 4-ring steroids. */
scene('carbs', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('nina');

  // 1. Carbon Tetravalency + Condensation vs Hydrolysis ('carbon')
  const carbG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, carbG);
  T(carbG, 0, -184, 'CARBON TETRAVALENCY · CONDENSATION vs HYDROLYSIS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Carbon atom with 4 glowing covalent bonds
  E('rect', { x: -328, y: -146, width: 230, height: 326, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#34D399', 'stroke-width': 2.5 }, carbG);
  T(carbG, -213, -110, '4 COVALENT BONDS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cAtom = G(carbG); tr(cAtom, -213, 2);
  const cArms = [[0, -68], [0, 68], [-68, 0], [68, 0]];
  cArms.forEach(([ax, ay]) => {
    E('line', { x1: 0, y1: 0, x2: ax, y2: ay, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, cAtom);
    E('circle', { cx: ax, cy: ay, r: 12, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, cAtom);
  });
  E('circle', { r: 30, fill: ball('#64748B', '#1E293B'), stroke: '#F8FAFC', 'stroke-width': 3 }, cAtom);
  T(cAtom, 0, 9, 'C', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(carbG, -213, 122, 'Chains · Branches', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(carbG, -213, 148, '& Stable Rings', { size: 17, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // Right: Condensation (top) & Hydrolysis (bottom)
  E('rect', { x: -76, y: -146, width: 404, height: 150, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, carbG);
  T(carbG, 126, -114, 'CONDENSATION (ANABOLIC)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const m1 = molGlucose(carbG, 20); tr(m1, -24, -64);
  const m2 = molGlucose(carbG, 20); tr(m2, 34, -64);
  const cArr = arrow(carbG, 66, -64, 134, -64, { color: '#38BDF8', width: 4.5 });
  const dim = G(carbG); tr(dim, 182, -64);
  tr(molGlucose(dim, 18), -18, 0); tr(molGlucose(dim, 18), 18, 0);
  E('line', { x1: -2, y1: 0, x2: 2, y2: 0, stroke: '#FFE45C', 'stroke-width': 5 }, dim);
  const h2oOut = molH2O(carbG, 13); tr(h2oOut, 266, -64);
  T(carbG, 266, -34, '+ H₂O', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(carbG, 126, -12, 'n monomers → **n − 1** bonds & **n − 1** H₂O released', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -76, y: 26, width: 404, height: 154, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, carbG);
  T(carbG, 126, 60, 'HYDROLYSIS (CATABOLIC)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(carbG, 126, 98, 'Polymer  +  **H₂O**  →  Monomers', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(carbG, 126, 134, 'Adds **1 H₂O** to break each covalent bond', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FDE68A', font: FB });
  T(carbG, 126, 160, '(e.g. enzymatic digestion in the gut)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Showpiece: Monosaccharides & ABBA Ring Flip ('glucose')
  const abbaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, abbaG);
  T(abbaG, 0, -184, 'MONOSACCHARIDES (CH₂O)ₙ · ABBA C1 −OH FLIP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ribose pentose top-left pill
  E('rect', { x: -328, y: -152, width: 656, height: 50, rx: 12, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2 }, abbaG);
  E('polygon', { points: '-298,-138 -282,-128 -288,-112 -308,-112 -314,-128', fill: 'rgba(167,139,250,0.4)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, abbaG);
  T(abbaG, -268, -121, '**Ribose (C₅H₁₀O₅):** RNA/ATP pentose   |   **Glucose (C₆H₁₂O₆):** polar hexose', { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });

  // Alpha vs Beta Haworth rings
  const makeHaworth = (cx, col, dk, title, isAlpha, foot) => {
    const g = G(abbaG); tr(g, cx, 24);
    E('rect', { x: -156, y: -112, width: 312, height: 236, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -84, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    E('polygon', { points: '-54,-26 16,-26 50,10 16,46 -54,46 -84,10', fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 4 }, g);
    E('circle', { cx: 16, cy: -26, r: 14, fill: dk, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 16, -20, 'O', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 20, 14, 'C1', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const ohY = isAlpha ? 56 : -36, hY = isAlpha ? -30 : 50;
    E('line', { x1: 50, y1: 10, x2: 50, y2: hY, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    T(g, 72, isAlpha ? hY + 4 : hY + 8, 'H', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    E('line', { x1: 50, y1: 10, x2: 50, y2: ohY, stroke: '#FF6B6B', 'stroke-width': 5 }, g);
    const b = G(g); tr(b, 92, isAlpha ? 62 : -38);
    E('rect', { x: -38, y: -15, width: 76, height: 30, rx: 8, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2 }, b);
    T(b, 0, 6, isAlpha ? 'OH ↓' : 'OH ↑', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 104, foot, { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return b;
  };
  const bA = makeHaworth(-168, '#38BDF8', '#0369A1', 'α-D-GLUCOSE', true, 'C1 −OH BELOW ring');
  const bB = makeHaworth(168, '#34D399', '#047857', 'β-D-GLUCOSE', false, 'C1 −OH ABOVE ring');
  const abbaTag = chip(abbaG, 'ABBA: Alpha Below, Beta Above!', { size: 20, fill: '#78350F', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(abbaTag, 0, 192);

  // 3. Polysaccharides & Glycoproteins ('polysacc')
  const polyG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, polyG);
  T(polyG, 0, -184, 'FOUR POLYSACCHARIDES + CELL-RECOGNITION GLYCOPROTEINS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['AMYLOSE', 'α-1,4 unbranched helix · compact plant energy store', '#38BDF8'],
    ['AMYLOPECTIN', 'α-1,4 & α-1,6 branched · faster plant hydrolysis', '#60A5FA'],
    ['GLYCOGEN', 'α-1,4 + frequent α-1,6 · rapid animal liver/muscle store', '#F5B731'],
    ['CELLULOSE', 'β-1,4 (180° alternating flips) + H-bonds → plant cell wall', '#34D399'],
  ];
  const pItems = pRows.map(([name, desc, col], i) => {
    const r = G(polyG); tr(r, 0, -124 + i * 76);
    E('rect', { x: -328, y: -28, width: 656, height: 60, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -318, y: -20, width: 150, height: 44, rx: 9, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -243, 8, name, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(r, -154, 7, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  E('rect', { x: -328, y: 158, width: 656, height: 50, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, polyG);
  T(polyG, 0, 189, '**Glycoproteins** on outer membranes → cell–cell recognition (**ABO blood groups**)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Triglycerides & Saturated vs Cis/Trans ('triglyc')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, -184, 'TRIGLYCERIDES: 3 ESTER BONDS + 3 H₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: 1 glycerol + 3 fatty acids schematic
  E('rect', { x: -328, y: -146, width: 320, height: 326, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, triG);
  T(triG, -168, -112, '1 GLYCEROL + 3 FATTY ACIDS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -298, y: -84, width: 42, height: 154, rx: 10, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, triG);
  T(triG, -277, -2, 'G\nL\nY', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 24 });
  [-58, -8, 42].forEach((y, idx) => {
    E('rect', { x: -252, y: y - 12, width: 44, height: 24, rx: 6, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 1.8 }, triG);
    T(triG, -230, y + 5, 'ester', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    const tailD = idx === 1
      ? `M-206,${y} L-156,${y} L-134,${y + 24} L-48,${y + 24}`
      : `M-206,${y} L-48,${y}`;
    E('path', { d: tailD, fill: 'none', stroke: idx === 1 ? '#34D399' : '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, triG);
  });
  T(triG, -168, 114, '**3 condensations → 3 ester bonds**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(triG, -168, 144, '**+ 3 H₂O released** (NOT 1 H₂O!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  // Right: Saturated vs Cis vs Trans
  E('rect', { x: 14, y: -146, width: 314, height: 326, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, triG);
  T(triG, 171, -112, 'FATTY-ACID PACKING', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Saturated lines
  T(triG, 28, -74, 'Saturated (no C=C):', { size: 16, weight: 800, fill: '#FDE68A', font: FB });
  E('path', { d: 'M28,-54 L304,-54 M28,-40 L304,-40', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, triG);
  T(triG, 28, -14, 'Tight packing → higher m.p. (solid)', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  // Cis kink
  T(triG, 28, 24, 'Cis-unsaturated (kinked C=C):', { size: 16, weight: 800, fill: '#56D69B', font: FB });
  E('path', { d: 'M28,46 L142,46 L192,76 L304,76', fill: 'none', stroke: '#34D399', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, triG);
  T(triG, 28, 104, 'Loose packing → lower m.p. (oil)', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  // Trans straighter
  T(triG, 28, 140, 'Trans-isomer: straighter, tighter', { size: 14.5, weight: 800, fill: '#FCA5A5', font: FB });

  // 5. Energy Density & BMI Worked Examples ('energy')
  const enG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, enG);
  T(enG, 0, -184, 'WORKED MATH: ENERGY DENSITY & BMI', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Energy Density
  E('rect', { x: -328, y: -146, width: 320, height: 328, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, enG);
  T(enG, -168, -112, 'LIPID vs CARB ENERGY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mLip = meter(enG, { w: 256, h: 24, color: '#F5B731', label: 'Lipid: ~38 kJ g⁻¹ (~2.2×)', labelSize: 16 }); tr(mLip, -296, -64);
  const mCrb = meter(enG, { w: 256, h: 24, color: '#38BDF8', label: 'Carb: ~17 kJ g⁻¹ (+ water)', labelSize: 16 }); tr(mCrb, -296, 6);
  T(enG, -168, 66, 'Bird stores 12.0 g lipid:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(enG, -168, 94, '12.0 × 38 = **456 kJ**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(enG, -168, 122, '456 ÷ 17 = **26.8 g carbs**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(enG, -168, 152, 'Anhydrous · zero osmotic draw', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: BMI
  E('rect', { x: 14, y: -146, width: 314, height: 328, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, enG);
  T(enG, 171, -112, 'BODY MASS INDEX (BMI)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(enG, 171, -64, 'BMI = mass (kg) ÷ height² (m²)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(enG, 171, -18, 'm = 68.6 kg   ·   h = 1.75 m', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(enG, 171, 24, '1.75² = **3.0625 m²**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(enG, 171, 68, '68.6 ÷ 3.0625 = **22.4 kg m⁻²**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const bmiPill = chip(enG, 'Convert cm → m & SQUARE!', { size: 15.5, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(bmiPill, 171, 134);

  // 6. Phospholipids (Amphipathic Bilayer) & Steroids ('phospho')
  const phosG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, phosG);
  T(phosG, 0, -184, 'AMPHIPATHIC PHOSPHOLIPIDS & 4-RING STEROIDS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated bilayer row of 7 phospholipids
  const bil = G(phosG); tr(bil, -108, -14);
  const heads = [];
  for (let i = 0; i < 6; i++) {
    const x = -170 + i * 54;
    const col = G(bil); tr(col, x, 0);
    // top leaflet
    E('path', { d: 'M-6,-56 L-6,-6 M6,-56 L6,-30 L14,-6', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, col);
    E('circle', { cx: 0, cy: -68, r: 16, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, col);
    // bottom leaflet
    E('path', { d: 'M-6,56 L-6,6 M6,56 L6,30 L14,6', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, col);
    E('circle', { cx: 0, cy: 68, r: 16, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, col);
    heads.push({ col, x, i });
  }
  T(phosG, -138, -124, 'Hydrophilic phosphate heads (water-loving)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(phosG, -138, 108, 'Hydrophobic fatty-acid core (excludes water)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(phosG, -138, 138, 'Self-assembles via the **hydrophobic effect**', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // Right: 4-ring steroid hormone diffusing through bilayer
  E('rect', { x: 108, y: -136, width: 218, height: 298, rx: 16, fill: 'rgba(167,139,250,0.10)', stroke: '#A78BFA', 'stroke-width': 2.5 }, phosG);
  T(phosG, 217, -104, 'STEROIDS', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const ster = G(phosG); tr(ster, 217, -20);
  // 4 fused rings (3 hexagons + 1 pentagon)
  E('polygon', { points: '-56,6 -36,-10 -16,6 -16,28 -36,42 -56,28', fill: 'rgba(167,139,250,0.3)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, ster);
  E('polygon', { points: '-16,6 4,-10 24,6 24,28 4,42 -16,28', fill: 'rgba(167,139,250,0.3)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, ster);
  E('polygon', { points: '4,-28 24,-42 44,-28 44,-6 24,6 4,-6', fill: 'rgba(167,139,250,0.3)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, ster);
  E('polygon', { points: '44,-28 66,-22 66,0 44,-6', fill: 'rgba(167,139,250,0.3)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, ster);
  T(phosG, 217, 68, '4 fused carbon rings', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(phosG, 217, 96, 'Cholesterol, oestradiol,', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(phosG, 217, 118, 'testosterone', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(phosG, 217, 146, 'Diffuse straight across!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('glucose') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('polysacc') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('triglyc') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('energy') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('phospho') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(carbG, at('carbon') + 0.06, end('carbon') + 0.2, 780, 385);
  d.pop(abbaG, at('glucose') + 0.06, end('glucose') + 0.2, 780, 385);
  d.pop(polyG, at('polysacc') + 0.06, end('polysacc') + 0.2, 780, 385);
  d.pop(triG, at('triglyc') + 0.06, end('triglyc') + 0.2, 780, 385);
  d.pop(enG, at('energy') + 0.06, end('energy') + 0.2, 780, 385);
  d.pop(phosG, at('phospho') + 0.06, end('phospho') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('carbon') && t <= end('carbon') + 0.3) {
      tr(cAtom, -213, 2, 1, Math.sin(t * 1.4) * 8);
      cArr.set(P(t, at('carbon') + 0.4, 0.8, easeOut));
    }
    if (t >= at('glucose') && t <= end('glucose') + 0.3) {
      const s = 1 + 0.08 * wave(t, 1.1);
      tr(bA, 92, 62, s); tr(bB, 92, -38, s);
    }
    if (t >= at('polysacc') && t <= end('polysacc') + 0.3) {
      pItems.forEach((el, i) => op(el, P(t, at('polysacc') + 0.15 + i * 0.65, 0.45, easeOut)));
    }
    if (t >= at('energy') && t <= end('energy') + 0.3) {
      const p = P(t, at('energy') + 0.25, 1.0, easeOut);
      mLip.set(0.95 * p);
      mCrb.set(0.425 * p);
    }
    if (t >= at('phospho') && t <= end('phospho') + 0.4) {
      heads.forEach(({ col, x, i }) => tr(col, x, Math.sin(t * 2.8 + i * 0.9) * 5));
      tr(ster, 217, -20 + Math.sin(t * 2.2) * 8);
    }
  };
});
