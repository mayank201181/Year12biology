/* Scene 4: A2.1 Origins of cells & LUCA [HL].
   Covers prebiotic anoxic Earth vs Pasteur (1859) swan-neck flasks, Miller-Urey (1953) animated spark
   apparatus & NOS evaluation, 4 abiogenesis steps & amphipathic fatty-acid protocell vesicle,
   RNA World ribozyme/template paradox solution, LUCA universal evidence (NOT first protocell),
   Lost City alkaline hydrothermal vents natural H+ gradient, and deep-time dating + worked math. */
scene('origins', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('codon'); d.who('nina');

  // 1. Prebiotic Earth (4.0-4.5 Ga) vs Modern Earth / Pasteur (1859) ('prebiotic')
  const preG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#F97316', 'stroke-width': 4 }, preG);
  T(preG, 0, -184, '[HL] PREBIOTIC EARTH vs PASTEUR (1859)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Early Earth 4.0-4.5 Ga
  E('rect', { x: -326, y: -146, width: 304, height: 318, rx: 16, fill: 'rgba(249,115,22,0.12)', stroke: '#F97316', 'stroke-width': 3 }, preG);
  T(preG, -174, -112, 'EARLY EARTH (4.0–4.5 Ga)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const zBolt = bolt(preG, 0.55, '#FFE45C'); tr(zBolt, -174, -52);
  T(preG, -174, 18, '• Anoxic: **NO free O₂**\n• **NO ozone (O₃)** layer\n• Intense **UV** & **lightning**\n• Volcanic heat & impacts\n→ Abiotic organic synthesis!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });
  // Right: Modern Earth & Pasteur swan-neck flask
  E('rect', { x: 22, y: -146, width: 304, height: 318, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, preG);
  T(preG, 174, -112, 'PASTEUR (1859) & TODAY', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Swan-neck flask graphic
  E('circle', { cx: 120, cy: -36, r: 30, fill: 'rgba(245,183,49,0.35)', stroke: '#CFE7F5', 'stroke-width': 3.5 }, preG);
  E('path', { d: 'M146,-46 Q178,-62 198,-32 Q218,-2 246,-42', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 6, 'stroke-linecap': 'round' }, preG);
  E('circle', { cx: 204, cy: -18, r: 5, fill: '#F87171' }, preG);
  T(preG, 212, -52, 'Dust trapped', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(preG, 174, 24, '• Sterile broth stays **sterile**\n• Cells ONLY from cells\n• Modern **O₂** oxidizes polymers\n• Living microbes eat monomers', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 28 });
  T(preG, 0, 198, 'Spontaneous abiotic origin of new cells CANNOT happen on modern Earth!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 2. Showpiece: Miller-Urey (1953) Apparatus ('miller')
  const milG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, milG);
  T(milG, 0, -184, '[HL] MILLER–UREY EXPERIMENT (1953)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Boiling ocean flask bottom-left
  const fOcean = flask(milG, 0.70, { level: 0.55, liquid: '#38BDF8' }); tr(fOcean, -210, 32);
  const fBub = bubbles(milG, -242, 26, 64, 58, { n: 7, r: 4.5, speed: 0.55 });
  T(milG, -210, 122, 'Boiling H₂O (ocean)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Steam tube up to spark chamber
  E('path', { d: 'M-210,-34 L-210,-112 L-56,-112', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 6 }, milG);
  // Upper spark chamber
  E('circle', { cx: 12, cy: -84, r: 62, fill: 'rgba(200,230,250,0.12)', stroke: '#CFE7F5', 'stroke-width': 4 }, milG);
  T(milG, 12, -110, 'CH₄ · NH₃ · H₂', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  E('line', { x1: -28, y1: -76, x2: -8, y2: -76, stroke: '#94A3B8', 'stroke-width': 5 }, milG);
  E('line', { x1: 52, y1: -76, x2: 32, y2: -76, stroke: '#94A3B8', 'stroke-width': 5 }, milG);
  const mSpark = spark(milG, 18, { color: '#FFE45C', seed: 3 }); tr(mSpark, 12, -76);
  T(milG, 12, -40, 'Sparks (lightning)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Condenser tube down to amber trap
  E('path', { d: 'M74,-84 L196,-84 L196,64 L112,64', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 6 }, milG);
  E('rect', { x: 180, y: -36, width: 32, height: 68, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, milG);
  T(milG, 266, 4, 'Condenser', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Collection trap
  E('rect', { x: 46, y: 32, width: 88, height: 64, rx: 14, fill: 'rgba(217,119,6,0.55)', stroke: '#F59E0B', 'stroke-width': 3.5 }, milG);
  T(milG, 90, 62, 'Amber broth', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(milG, 90, 82, 'AMINO ACIDS!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // NOS footer
  E('rect', { x: -326, y: 148, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, milG);
  T(milG, 0, 182, 'NOS: Revised CO₂/N₂ mixtures & meteorites still yield **monomers** (not polymers)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Protocells & 4 Abiogenesis Steps ('proto')
  const proG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, proG);
  T(proG, 0, -184, '[HL] FOUR ABIOGENESIS MILESTONES & PROTOCELLS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated bilayer fatty-acid vesicle on right
  const vesG = G(proG); tr(vesG, 210, -8);
  E('circle', { r: 96, fill: 'rgba(56,189,248,0.16)', stroke: '#F5B731', 'stroke-width': 11, 'stroke-dasharray': '7 5' }, vesG);
  E('circle', { r: 70, fill: 'rgba(20,83,45,0.45)', stroke: '#F5B731', 'stroke-width': 7, 'stroke-dasharray': '6 5' }, vesG);
  T(vesG, 0, -14, 'Internal', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vesG, 0, 10, 'chemistry', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vesG, 0, 34, '(concentrated)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(proG, 210, 128, 'Amphipathic fatty-acid bilayer', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // 4 numbered steps on left
  const pSteps = [
    ['1', 'Abiotic synthesis of organic monomers'],
    ['2', 'Polymerization on hot mineral clay'],
    ['3', 'Amphipathic vesicles (protocells)'],
    ['4', 'Self-replicating heredity (RNA World)'],
  ];
  pSteps.forEach(([num, txt], i) => {
    const y = -114 + i * 74;
    E('rect', { x: -328, y: y - 24, width: 392, height: 54, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: i === 2 ? '#F5B731' : '#34D399', 'stroke-width': 2.5 }, proG);
    E('circle', { cx: -300, cy: y + 3, r: 16, fill: '#F5B731' }, proG);
    T(proG, -300, y + 10, num, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(proG, -272, y + 9, txt, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  });
  T(proG, 0, 194, 'Hydrophilic carboxyl heads face water; hydrophobic tails shield core!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 4. RNA World resolving the DNA-Protein Paradox ('rnaworld')
  const rnaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, rnaG);
  T(rnaG, 0, -184, '[HL] RNA WORLD SOLVES THE CHICKEN–EGG PARADOX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top paradox pill
  const pxChip = chip(rnaG, 'PARADOX: DNA needs protein enzymes ↔ Proteins need DNA', { size: 16.5, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, color: '#FECACA' });
  tr(pxChip, 0, -126);
  // Two huge green RNA role boxes
  E('rect', { x: -326, y: -78, width: 308, height: 184, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, rnaG);
  T(rnaG, -172, -42, '1. GENETIC TEMPLATE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rnaG, -172, -4, 'A–U, C–G base pairing\nreplicates sequence\ninformation directly!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });

  E('rect', { x: 18, y: -78, width: 308, height: 184, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, rnaG);
  T(rnaG, 172, -42, '2. CATALYTIC RIBOZYME', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(rnaG, 172, -4, 'Folds into 3D enzymes!\nLiving fossil: **rRNA** forms\npeptide bonds in ribosomes', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });

  // Bottom handover arrow
  E('rect', { x: -326, y: 126, width: 652, height: 74, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rnaG);
  T(rnaG, 0, 158, 'LATER HANDOVER: **DNA** (more stable, no 2′-OH) → long-term storage', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(rnaG, 0, 186, '**Proteins** (20 diverse amino acids) → superior enzymatic catalysis!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. LUCA 3-Domain Tree ('luca')
  const lucG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, lucG);
  T(lucG, 0, -184, '[HL] LUCA — LAST UNIVERSAL COMMON ANCESTOR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3-domain tree
  E('path', { d: 'M0,44 L-205,-110 M0,44 L0,-110 M0,44 L205,-110', fill: 'none', stroke: '#34D399', 'stroke-width': 6, 'stroke-linecap': 'round' }, lucG);
  // Extinct earlier lineages below LUCA
  E('path', { d: 'M0,44 L-120,104 M0,44 L120,104', fill: 'none', stroke: '#64748B', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, lucG);
  T(lucG, -135, 124, '✗ Extinct early protocells', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(lucG, 135, 124, '✗ Rival lineages extinct', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  [[-205, 'BACTERIA', '#38BDF8'], [0, 'ARCHAEA', '#F5B731'], [205, 'EUKARYA', '#56D69B']].forEach(([cx, lbl, col]) => {
    const ch = chip(lucG, lbl, { size: 19, fill: '#0F172A', stroke: col, sw: 3, color: col }); tr(ch, cx, -122);
  });
  const lucNode = chip(lucG, 'LUCA (~3.8–4.2 Ga)', { size: 21, fill: '#1E3A8A', stroke: '#FFE45C', sw: 3.5, color: '#FFE45C' });
  tr(lucNode, 0, 44);
  T(lucG, 0, 166, 'Evidence: **Universal genetic code** · **ATP** · L-amino acids & D-sugars', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(lucG, 0, 198, 'Shared **glycolysis** + **~355 conserved core genes** · NOT the first cell ever!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 6. Lost City Alkaline Hydrothermal Vent ('vents')
  const vntG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(7,20,34,0.97)', stroke: IBBIO.accent, 'stroke-width': 4 }, vntG);
  T(vntG, 0, -184, '[HL] ALKALINE HYDROTHERMAL VENTS (LOST CITY)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chimney
  E('polygon', { points: '-230,130 -185,-56 -115,-56 -70,130', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 4 }, vntG);
  const vBub = bubbles(vntG, -195, -145, 90, 95, { n: 10, r: 6, color: '#7DD3FC', speed: 0.65 });
  T(vntG, -150, 48, 'Alkaline fluid\npH ~9–11\nH₂ + Fe–S', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 23 });
  T(vntG, -278, -56, 'Acidic ocean\npH ~5–6\nHigh [H⁺]', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 22 });
  // Proton gradient callout on right
  E('rect', { x: 4, y: -136, width: 324, height: 274, rx: 16, fill: 'rgba(20,83,45,0.35)', stroke: '#34D399', 'stroke-width': 3 }, vntG);
  T(vntG, 166, -98, 'WHY VENTS SUITED LUCA', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vntG, 24, -60, '• **Obligate anaerobe** & thermophile\n• **Chemoautotroph** (CO₂ + H₂)\n• Catalytic **Fe–S** mineral pores\n• Shielded from lethal surface **UV**\n• **Natural H⁺ gradient** drives\n  early chemiosmosis!', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(vntG, 0, 186, 'pH 5–6 ocean outside vs pH 9–11 vent fluid inside → free energy without light!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 7. Deep-Time Dating + Worked Math ('dating')
  const datG = ibbioSteps(d.fg, '[HL] DEEP-TIME EVIDENCE & WORKED MATH', [
    ['~3.5 Ga', 'Fossil **stromatolites** (microbial mats)'],
    ['3.7–4.1 Ga', 'Biological **¹²C** enrichment in rocks'],
    ['3.8–4.2 Ga', '**Molecular clocks** date **LUCA**'],
    ['RNA SPACE', '10-base RNA: **4¹⁰ = 1,048,576** seqs'],
    ['CLOCK MATH', '60 changes ÷ 15/Ga = **4.0 Ga**'],
  ], { w: 720, stroke: IBBIO.gold });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('miller') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('proto') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rnaworld') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('luca') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vents') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('dating') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(preG, at('prebiotic') + 0.06, end('prebiotic') + 0.2, 780, 385);
  d.pop(milG, at('miller') + 0.06, end('miller') + 0.2, 780, 385);
  d.pop(proG, at('proto') + 0.06, end('proto') + 0.2, 780, 385);
  d.pop(rnaG, at('rnaworld') + 0.06, end('rnaworld') + 0.2, 780, 385);
  d.pop(lucG, at('luca') + 0.06, end('luca') + 0.2, 780, 385);
  d.pop(vntG, at('vents') + 0.06, end('vents') + 0.2, 780, 385);
  d.pop(datG, at('dating') + 0.06, end('dating') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('miller') && t <= end('miller') + 0.3) {
      fBub.upd(t); mSpark.upd(t);
    }
    if (t >= at('proto') && t <= end('proto') + 0.3) {
      tr(vesG, 210, -8, 0.97 + 0.04 * wave(t, 2.0));
    }
    if (t >= at('vents') && t <= end('vents') + 0.3) {
      vBub.upd(t);
    }
    if (t >= at('dating') && t <= end('dating') + 0.4) {
      datG.step(1 + 4.5 * P(t, at('dating') + 0.15, Math.max(0.5, (end('dating') - at('dating')) * 0.65), linear));
    }
  };
});
