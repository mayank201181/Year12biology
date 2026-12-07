/* Scene 1: A1.1 Water as the medium of life (SL + HL).
   Covers H2O vs CH4 boiling-point paradox, 104.5° polar dipole & H-bonding, cohesion (xylem + surface tension)
   vs adhesion (capillary action), hydration shells & lipoproteins, high specific heat capacity (4.18) &
   thermal conductivity (25x air), ringed seal vs black-throated loon, and [HL] asteroid water + Goldilocks zone. */
scene('water', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('nina');

  // 1. H2O vs CH4 Paradox Panel ('methane')
  const methG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, methG);
  T(methG, 0, -184, 'THE WATER vs METHANE PARADOX', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: CH4
  E('rect', { x: -325, y: -148, width: 300, height: 278, rx: 16, fill: 'rgba(255,107,107,0.10)', stroke: '#F87171', 'stroke-width': 3 }, methG);
  T(methG, -175, -112, 'METHANE (CH₄)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(methG, -175, -82, 'Molar mass: 16 g mol⁻¹', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Simple tetrahedral CH4 icon
  const ch4 = G(methG); tr(ch4, -175, -16);
  [[0, -34], [-34, 22], [34, 22], [0, 34]].forEach(([hx, hy]) => {
    E('line', { x1: 0, y1: 0, x2: hx, y2: hy, stroke: '#CBD5E1', 'stroke-width': 4 }, ch4);
    E('circle', { cx: hx, cy: hy, r: 10, fill: ball('#F8FAFC', '#94A3B8') }, ch4);
  });
  E('circle', { cx: 0, cy: 0, r: 16, fill: ball('#94A3B8', '#475569') }, ch4);
  T(ch4, 0, 5, 'C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(methG, -175, 58, 'Boils: −161.5 °C', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(methG, -175, 90, 'Gas across all of Earth', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(methG, -175, 114, 'Non-polar · ZERO H-bonds', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F87171', font: FB });

  // Right box: H2O
  E('rect', { x: 25, y: -148, width: 300, height: 278, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, methG);
  T(methG, 175, -112, 'WATER (H₂O)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(methG, 175, -82, 'Molar mass: 18 g mol⁻¹', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const h2oMini = molH2O(methG, 24, { letter: true }); tr(h2oMini, 175, -18);
  T(methG, 175, 58, 'Liquid: 0 °C to 100 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(methG, 175, 90, 'Climbs 100 m redwood xylem', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(methG, 175, 114, 'Polar · H-bond network!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(methG, 0, 184, 'Almost identical mass — 261.5 °C boiling-point gap!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Showpiece: Bent 104.5° Dipole & Hydrogen-Bond Network ('polar')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, polG);
  T(polG, 0, -184, 'POLAR H₂O (104.5°) & HYDROGEN-BOND NETWORK', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central bent H2O with angle arc
  const cMol = G(polG); tr(cMol, -95, -24);
  E('line', { x1: 0, y1: 0, x2: -68, y2: 56, stroke: '#FFFFFF', 'stroke-width': 8, 'stroke-linecap': 'round' }, cMol);
  E('line', { x1: 0, y1: 0, x2: 74, y2: 46, stroke: '#FFFFFF', 'stroke-width': 8, 'stroke-linecap': 'round' }, cMol);
  E('path', { d: 'M-26,22 A34,34 0 0 0 28,18', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, cMol);
  T(cMol, 2, 54, '104.5°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 0, cy: 0, r: 32, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, cMol);
  T(cMol, 0, 9, 'O', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cMol, 0, -42, 'δ− (more electronegative)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('circle', { cx: -68, cy: 56, r: 20, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, cMol);
  T(cMol, -68, 63, 'H', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cMol, -102, 66, 'δ+', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: 74, cy: 46, r: 20, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, cMol);
  T(cMol, 74, 53, 'H', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cMol, 78, 16, 'δ+', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Neighbour H2O molecules linked by animated dashed H-bonds
  const hb1 = E('line', { x1: -2, y1: 22, x2: 122, y2: 22, stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round' }, polG);
  const hb2 = E('line', { x1: -182, y1: 42, x2: -242, y2: 88, stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round' }, polG);
  const nMol1 = molH2O(polG, 25, { letter: true }); tr(nMol1, 158, 22, 1, -24);
  T(polG, 158, -14, 'δ−', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const nMol2 = molH2O(polG, 21, { letter: true }); tr(nMol2, -264, 104, 1, 15);
  T(polG, 62, -2, 'H-bond', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(polG, 0, 158, 'Unequal O–H electron sharing → polar dipole → **intermolecular H-bonds**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(polG, 0, 194, 'Non-polar CH₄ shares electrons symmetrically → ZERO dipoles, ZERO H-bonds', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Cohesion vs Adhesion animated split panel ('cohadh')
  const caG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, caG);
  T(caG, 0, -184, 'COHESION vs ADHESION IN PLANTS & HABITATS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Cohesion xylem column
  E('rect', { x: -325, y: -148, width: 300, height: 325, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3 }, caG);
  T(caG, -175, -114, 'COHESION (H₂O ↔ H₂O)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -208, y: -90, width: 66, height: 185, rx: 8, fill: 'rgba(14,165,233,0.16)', stroke: '#A16207', 'stroke-width': 6 }, caG);
  const xDrops = [];
  for (let i = 0; i < 4; i++) xDrops.push(E('circle', { cx: -175, cy: 0, r: 12, fill: ball('#38BDF8', '#0284C7') }, caG));
  const xLink = E('line', { x1: -175, y1: -70, x2: -175, y2: 74, stroke: '#BAE6FD', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, caG);
  T(caG, -175, 122, 'Unbroken xylem columns', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(caG, -175, 148, '+ Surface tension (water strider)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Right: Adhesion cellulose wall
  E('rect', { x: 25, y: -148, width: 300, height: 325, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 3 }, caG);
  T(caG, 175, -114, 'ADHESION (H₂O ↔ POLAR)', { size: 20, weight: 800, anchor: 'middle', fill: '#34D399' });
  // Narrow capillary tube with concave meniscus
  E('rect', { x: 148, y: -90, width: 54, height: 185, rx: 6, fill: 'rgba(52,211,153,0.10)', stroke: '#F5B731', 'stroke-width': 5 }, caG);
  const capFill = E('path', { d: '', fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, caG);
  T(caG, 175, 122, 'Capillary action in soil', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(caG, 175, 148, '& hydrophilic cellulose walls', { size: 16.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 4. Solvent of life: Hydration shells + lipoprotein ('solvent')
  const solvG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, solvG);
  T(solvG, 0, -184, 'SOLVENT OF LIFE — HYDRATION SHELLS & LIPIDS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Na+ ion with δ- O pointing inward
  const naG = G(solvG); tr(naG, -190, -12);
  E('circle', { r: 28, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 3 }, naG);
  T(naG, 0, 8, 'Na⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const naRing = G(naG);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6, x = Math.cos(a) * 68, y = Math.sin(a) * 68;
    const m = molH2O(naRing, 11); tr(m, x, y, 1, a * 180 / Math.PI + 90);
  }
  T(solvG, -190, 102, 'Polar shell (δ− O inward)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(solvG, -190, 128, 'Na⁺, Cl⁻, glucose, amino acids', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Lipoprotein droplet on right
  const lpG = G(solvG); tr(lpG, 170, -12);
  E('circle', { r: 74, fill: 'rgba(245,183,49,0.20)', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-dasharray': '10 5' }, lpG);
  E('circle', { r: 44, fill: ball('#F5B731', '#B45309') }, lpG);
  T(lpG, 0, -4, 'Non-polar', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(lpG, 0, 16, 'LIPIDS', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(solvG, 170, 102, 'Lipoprotein droplet', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(solvG, 170, 128, 'Transports hydrophobic fats', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(solvG, 0, 184, 'Blood plasma · Phloem sap · Cytoplasmic enzyme-substrate collisions', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Thermal properties panel ('thermal')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, thG);
  T(thG, 0, -178, 'WATER THERMAL PROPERTIES (H-BOND DRIVEN)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Specific heat capacity + thermometer + heat waves
  E('rect', { x: -325, y: -140, width: 310, height: 318, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#F5B731', 'stroke-width': 2.5 }, thG);
  T(thG, -170, -104, 'HIGH SPECIFIC HEAT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(thG, -170, -72, 'c = 4.18 J g⁻¹ °C⁻¹', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const thm = thermometer(thG, 118, '#38BDF8'); tr(thm, -230, 96);
  const hw = heatWaves(thG, { n: 3, h: 62, color: '#FF8A3D' }); tr(hw, -130, 68);
  T(thG, -170, 132, 'H-bonds absorb heat first', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(thG, -170, 158, '→ stable ocean & enzyme T', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Right: Thermal conductivity bars
  E('rect', { x: 15, y: -140, width: 310, height: 318, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, thG);
  T(thG, 170, -104, 'THERMAL CONDUCTIVITY', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(thG, 170, -72, '~25× faster than air!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mWater = meter(thG, { w: 240, h: 28, color: '#38BDF8', label: 'Liquid water (fast heat loss)', labelSize: 17 }); tr(mWater, 50, -8);
  const mAir = meter(thG, { w: 240, h: 28, color: '#94A3B8', label: 'Air (good insulator)', labelSize: 17 }); tr(mAir, 50, 68);
  T(thG, 170, 136, 'Cold water drains body heat', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(thG, 170, 162, '→ demands blubber / plumage', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6. IB Case Study: Ringed seal vs Black-throated loon ('case')
  const caseG = ibbioCompare(d.fg,
    { title: 'RINGED SEAL (Pusa hispida)', col: '#38BDF8',
      body: '• **Buoyancy (~1,000 kg m⁻³):** water supports heavy body\n• **Viscosity (drag):** streamlined torpedo body & flippers\n• **Thermal loss (25×):** thick insulating **blubber**' },
    { title: 'BLACK-THROATED LOON', col: '#56D69B',
      body: '• **Air vs water:** wings generate lift in air; **dense solid bones** help diving\n• **Viscosity:** rear webbed feet\n• **Heat loss:** oil-waterproofed feathers trap warm air' },
    { w: 720 });

  // 7. [HL] Extraplanetary Water & Goldilocks Zone ('goldilocks')
  const goldG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(8,18,28,0.97)', stroke: IBBIO.gold, 'stroke-width': 4 }, goldG);
  const gzClipId = 'gzclip1';
  const gzCp = E('clipPath', { id: gzClipId }, defs());
  E('rect', { x: -351, y: -221, width: 702, height: 442, rx: 20 }, gzCp);
  const goldIn = G(goldG, { 'clip-path': `url(#${gzClipId})` });
  T(goldG, 0, -178, '[HL] EXTRATERRESTRIAL WATER & GOLDILOCKS ZONE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const star = sun(goldIn, 34); tr(star, -230, -8);
  // Habitable zone green arc (clipped cleanly inside panel)
  E('circle', { cx: -230, cy: -8, r: 230, fill: 'none', stroke: 'rgba(52,211,153,0.28)', 'stroke-width': 64 }, goldIn);
  E('circle', { cx: -230, cy: -8, r: 230, fill: 'none', stroke: '#34D399', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, goldIn);
  // Earth orbiting on arc
  const earth = G(goldIn); tr(earth, 0, -8);
  E('circle', { r: 28, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#BAE6FD', 'stroke-width': 2.5 }, earth);
  E('path', { d: 'M-12,-10 Q2,-18 14,-4 Q8,14 -8,8 Z', fill: '#22C55E', opacity: 0.85 }, earth);
  T(earth, 0, 48, 'Earth (~4.5 Ga)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Incoming icy asteroid
  const ast = G(goldIn);
  E('polygon', { points: '-14,-8 6,-12 16,2 4,14 -12,10', fill: '#94A3B8', stroke: '#38BDF8', 'stroke-width': 2.5 }, ast);
  T(goldG, 195, -96, 'Water-rich asteroids', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(goldG, 195, -70, '(carbonaceous chondrites)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(goldG, 195, 18, 'GOLDILOCKS ZONE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(goldG, 195, 46, 'Temperatures permit', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(goldG, 195, 70, 'stable LIQUID WATER', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(goldG, 0, 178, 'Gravity retains oceans · Exoplanet searches prioritize habitable-zone water!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('polar') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cohadh') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('solvent') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('thermal') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('case') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('goldilocks') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(methG, at('methane') + 0.06, end('methane') + 0.2, 780, 385);
  d.pop(polG, at('polar') + 0.06, end('polar') + 0.2, 780, 385);
  d.pop(caG, at('cohadh') + 0.06, end('cohadh') + 0.2, 780, 385);
  d.pop(solvG, at('solvent') + 0.06, end('solvent') + 0.2, 780, 385);
  d.pop(thG, at('thermal') + 0.06, end('thermal') + 0.2, 780, 385);
  d.pop(caseG, at('case') + 0.06, end('case') + 0.2, 780, 385);
  d.pop(goldG, at('goldilocks') + 0.06, end('goldilocks') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('polar') && t <= end('polar') + 0.3) {
      hb1.setAttribute('stroke-dashoffset', (-t * 24).toFixed(1));
      hb2.setAttribute('stroke-dashoffset', (-t * 24).toFixed(1));
    }
    if (t >= at('cohadh') && t <= end('cohadh') + 0.3) {
      xDrops.forEach((dr, i) => {
        const y = 78 - (((t * 36 + i * 42) % 162));
        attr(dr, 'cy', y);
      });
      const rise = 65 - 110 * P(t, at('cohadh') + 0.2, 3.0, easeOut);
      attr(capFill, 'd', `M151,92 L151,${rise.toFixed(1)} Q175,${(rise + 14).toFixed(1)} 199,${rise.toFixed(1)} L199,92 Z`);
    }
    if (t >= at('solvent') && t <= end('solvent') + 0.3) {
      tr(naRing, 0, 0, 1, (t * 16) % 360);
    }
    if (t >= at('thermal') && t <= end('thermal') + 0.3) {
      hw.upd(t);
      thm.set(0.32 + 0.08 * wave(t, 2.2));
      mWater.set(0.92 * P(t, at('thermal') + 0.3, 1.0, easeOut));
      mAir.set(0.08 * P(t, at('thermal') + 0.3, 1.0, easeOut));
    }
    if (t >= at('goldilocks') && t <= end('goldilocks') + 0.4) {
      star.upd(t);
      const p = (t - at('goldilocks')) % 3.2 / 3.2;
      tr(ast, lerp(190, 26, ease(p)), lerp(-130, -24, ease(p)), 1, t * 50);
      op(ast, p < 0.85 ? 1 : 1 - (p - 0.85) / 0.15);
    }
  };
});
