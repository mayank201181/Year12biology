/* Scene 3: A2.2 Cells, microscopy & endosymbiosis (SL + HL).
   Covers universal cell features & atypical eukaryotes (striated muscle, aseptate hyphae, Acetabularia),
   microscopy resolution spectrum (LM, TEM, SEM, freeze-fracture, cryo-EM, immunofluorescence),
   M = I / A scale-bar worked example (0.5 µm = 25 mm -> ×50,000 -> 1.2 µm), prokaryotic vs eukaryotic
   ultrastructure & kingdoms, [HL] endosymbiosis (MAD-70B + homology), and [HL] differentiation & multicellularity. */
scene('cells', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('niche'); d.who('atp'); d.who('nina');

  // 1. Cell Theory & Atypical Eukaryotes ('theory')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, thG);
  T(thG, 0, -184, 'UNIVERSAL FEATURES & ATYPICAL EUKARYOTES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -150, width: 644, height: 54, rx: 12, fill: 'rgba(20,83,45,0.65)', stroke: '#34D399', 'stroke-width': 2.5 }, thG);
  T(thG, 0, -116, 'ALL CELLS SHARE:  Membrane · Cytoplasm · DNA · Ribosomes', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 3 atypical cards
  const atyps = [
    [-218, 'STRIATED MUSCLE', '#F87171', '30+ mm fibre\nHundreds of nuclei\n(fused myoblasts)'],
    [0, 'ASEPTATE HYPHAE', '#FBBF24', 'No cross-walls\nContinuous tube\nMany free nuclei'],
    [218, 'ACETABULARIA', '#34D399', 'Giant green alga\n5–10 cm tall cell\nONLY ONE nucleus'],
  ];
  atyps.forEach(([cx, head, col, body], idx) => {
    E('rect', { x: cx - 100, y: -74, width: 200, height: 248, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 3 }, thG);
    T(thG, cx, -40, head, { size: 17, weight: 800, anchor: 'middle', fill: col });
    if (idx === 0) {
      E('rect', { x: cx - 72, y: -22, width: 144, height: 34, rx: 14, fill: 'rgba(248,113,113,0.22)', stroke: col, 'stroke-width': 2.5 }, thG);
      [-48, -16, 16, 48].forEach(nx => E('circle', { cx: cx + nx, cy: -5, r: 6, fill: '#C4B5FD' }, thG));
    } else if (idx === 1) {
      E('path', { d: `M${cx - 68},2 L${cx + 68},2 M${cx - 68},-20 L${cx + 68},-20`, stroke: col, 'stroke-width': 3.5 }, thG);
      [-40, -8, 24, 52].forEach(nx => E('circle', { cx: cx + nx, cy: -9, r: 5.5, fill: '#C4B5FD' }, thG));
    } else {
      E('line', { x1: cx, y1: 24, x2: cx, y2: -18, stroke: col, 'stroke-width': 5 }, thG);
      E('ellipse', { cx, cy: -22, rx: 32, ry: 10, fill: col }, thG);
      E('circle', { cx, cy: 26, r: 7, fill: '#C4B5FD' }, thG);
    }
    T(thG, cx, 64, body, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });
  });
  T(thG, 0, 202, 'Challenges simplistic "one tiny compartment = one nucleus" stereotype!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. Microscopy & Resolution Comparator ('micro')
  const micG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, micG);
  T(micG, 0, -184, 'MICROSCOPY — RESOLUTION BEATS MAGNIFICATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const swLight = sineWave(micG, { w: 260, amp: 18, wl: 95, color: '#FBBF24', width: 4 }); tr(swLight, -310, -124);
  T(micG, -180, -82, 'Visible light (400–700 nm)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const swElec = sineWave(micG, { w: 260, amp: 14, wl: 24, color: '#38BDF8', width: 3.5 }); tr(swElec, 50, -124);
  T(micG, 180, -82, 'Electron beam (ultra-short λ)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const mRows = [
    ['LIGHT (LM)', '~200 nm', 'Living or dead · colour · mitosis', '#FBBF24'],
    ['TEM', '~0.1–1 nm', 'Dead in vacuum · 2D internal ultrastructure', '#38BDF8'],
    ['SEM', '~3–10 nm', 'Metal-coated · 3D surface topography', '#34D399'],
    ['FREEZE-FRAC', '~1–2 nm', 'Splits lipid bilayer → membrane proteins', '#A78BFA'],
    ['CRYO-EM', '~0.2 nm', 'Flash-frozen −180 °C · native viruses', '#F472B6'],
    ['IMMUNO-FL.', '~200 nm', 'Antibody-linked fluorophores tag proteins', '#FB923C'],
  ];
  mRows.forEach(([tag, res, desc, col], i) => {
    const y = -42 + i * 42;
    E('rect', { x: -326, y: y - 15, width: 138, height: 32, rx: 8, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, micG);
    T(micG, -257, y + 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(micG, -172, y + 6, res, { size: 17, weight: 800, fill: '#FFE45C', font: FB });
    T(micG, -68, y + 6, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // 3. Showpiece: Scale-Bar Magnification Solver ('magmath')
  const magG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, magG);
  T(magG, 0, -184, 'MAGNIFICATION WORKED EXAMPLE (M = I ÷ A)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left visual TEM box with mitochondrion & scale bar
  E('rect', { x: -328, y: -148, width: 310, height: 215, rx: 14, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, magG);
  const temMito = mitochondrion(magG, 210, 90, { folds: 6 }); tr(temMito, -173, -64);
  // Ruler brackets
  E('path', { d: 'M-278,-122 L-68,-122', stroke: '#FFE45C', 'stroke-width': 3 }, magG);
  T(magG, -173, -128, 'Image I = 60 mm', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Scale bar
  E('rect', { x: -248, y: 24, width: 120, height: 8, rx: 3, fill: '#FFFFFF' }, magG);
  T(magG, -188, 52, '0.5 µm bar = 25 mm', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right: I AM triangle + unit ladder
  E('polygon', { points: '170,-142 75,-2 265,-2', fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3.5 }, magG);
  E('line', { x1: 122, y1: -68, x2: 218, y2: -68, stroke: '#F5B731', 'stroke-width': 3 }, magG);
  T(magG, 170, -86, 'I', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(magG, 170, -24, 'A  ×  M', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(magG, 170, 40, '1 mm = 1,000 µm = 10⁶ nm', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Bottom step box
  E('rect', { x: -328, y: 84, width: 656, height: 118, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#34D399', 'stroke-width': 2.5 }, magG);
  const st1 = T(magG, 0, 118, '1) Scale bar: 25 mm = **25,000 µm**  →  M = 25,000 ÷ 0.5 = **×50,000**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  const st2 = T(magG, 0, 154, '2) Organelle: 60 mm = **60,000 µm**  →  A = 60,000 ÷ 50,000 = **1.2 µm**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(magG, 0, 186, 'Realism check: 60 ÷ 25 = 2.4 × 0.5 µm = 1.2 µm (realistic mitochondrion!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. Prokaryotic Cell Cutaway ('prok')
  const prokG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, prokG);
  T(prokG, 0, -184, 'PROKARYOTE (0.5–5 µm) — ZERO NUCLEUS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -292, y: -102, width: 420, height: 204, rx: 102, fill: 'none', stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, prokG);
  E('rect', { x: -278, y: -88, width: 392, height: 176, rx: 88, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 7 }, prokG);
  E('rect', { x: -266, y: -76, width: 368, height: 152, rx: 76, fill: 'rgba(15,41,34,0.95)', stroke: '#38BDF8', 'stroke-width': 3 }, prokG);
  E('path', { d: 'M-185,-10 C-195,-52 -115,-58 -98,-16 C-82,25 -140,56 -178,30 C-204,10 -150,-32 -115,-6 C-92,14 -138,44 -185,-10 Z', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5 }, prokG);
  T(prokG, -142, 6, 'Nucleoid\n(naked DNA)', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE', lh: 21 });
  const pl1 = E('circle', { cx: 14, cy: -28, r: 19, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, prokG);
  const pl2 = E('circle', { cx: 40, cy: 28, r: 15, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, prokG);
  T(prokG, 20, 62, 'Plasmids', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [[-45, -36], [-32, 32], [-60, 44], [62, -12], [-220, -16], [-212, 22]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 4.5, fill: '#FFE45C' }, prokG));
  const flagP = E('path', { d: '', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 5, 'stroke-linecap': 'round' }, prokG);
  T(prokG, -200, -130, 'Peptidoglycan wall', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(prokG, -20, -130, 'Capsule & pili', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(prokG, 155, -130, '70S ribosomes', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prokG, 255, -52, 'Flagellum', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(prokG, 0, 148, 'Divides asexually by **BINARY FISSION** — NEVER mitosis!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FFE45C', font: FB });
  T(prokG, 0, 186, 'No membrane-bound nucleus, mitochondria, ER, or chloroplasts', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Eukaryotic Compartmentalization + 3 Kingdoms ('euk')
  const eukG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, eukG);
  T(eukG, 0, -184, 'EUKARYOTES (10–100 µm) — COMPARTMENTALIZED', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Compact 3-column kingdom comparison
  const kings = [
    [-218, 'ANIMAL', '#38BDF8', '• No cell wall\n• No chloroplasts\n• Small vacuoles\n• Centrioles ✓\n• Stores **glycogen**'],
    [0, 'PLANT', '#56D69B', '• **Cellulose** wall\n• Chloroplasts ✓\n• Central vacuole\n• No centrioles\n• Stores **starch**'],
    [218, 'FUNGAL', '#F5B731', '• **Chitin** wall\n• No chloroplasts\n• Large vacuoles\n• No centrioles\n• Stores **glycogen**'],
  ];
  kings.forEach(([cx, head, col, body]) => {
    E('rect', { x: cx - 102, y: -146, width: 204, height: 224, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 3 }, eukG);
    T(eukG, cx, -112, head, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(eukG, cx - 88, -76, body, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  });
  E('rect', { x: -322, y: 98, width: 644, height: 102, rx: 14, fill: 'rgba(14,165,233,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, eukG);
  T(eukG, 0, 130, 'Why compartmentalize? **Double nucleus**, **rER + 80S**, **Golgi**, **cristae/thylakoids**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(eukG, 0, 166, 'Isolates acidic **lysosomes (pH ~4.5)** & concentrates enzymes + substrates!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // 6. [HL] Endosymbiosis + MAD-70B ('endo')
  const endoG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, endoG);
  T(endoG, 0, -184, '[HL] ENDOSYMBIOTIC THEORY (~1.5–2.0 Ga)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Host cell engulfing aerobic bacterium + cyanobacterium
  const host = animalCell(endoG, 134, 88, { fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', sw: 4, nx: -52, ny: -6, nr: 28, seed: 4 });
  tr(host, -182, -24);
  const engMito = mitochondrion(endoG, 68, 32, { glow: true, folds: 4 });
  const engChloro = chloroplast(endoG, 68, 32);
  T(endoG, -182, 92, 'Ancestral host engulfs', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(endoG, -182, 116, 'aerobic bact. & cyanobacterium', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right checklist: MAD-70B + homology
  E('rect', { x: -12, y: -146, width: 344, height: 300, rx: 14, fill: 'rgba(20,83,45,0.35)', stroke: '#34D399', 'stroke-width': 2.5 }, endoG);
  T(endoG, 160, -112, 'SIX PROOFS (MAD-70B +)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const proofs = [
    'M · **Double membranes** (host+bact)',
    'A · **Autonomous binary fission**',
    'D · **Circular naked DNA** (no histones)',
    '70 · **70S ribosomes** (bacterial size)',
    'B · **Bacterial size** (~1–10 µm)',
    '+ · **Prokaryotic rRNA** homology',
  ];
  proofs.forEach((p, i) => T(endoG, 4, -74 + i * 38, p, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
  T(endoG, 0, 192, 'Cite ≥3 specific traits — never just write "they were eaten"!', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. [HL] Differentiation & Multicellularity ('multi')
  const mulG = ibbioCard(d.fg,
    '**[HL] DIFFERENTIATION & MULTICELLULARITY**\n• Every somatic cell shares the **exact same genome**\n• **Differential gene expression** switches different gene subsets on/off (neurons, palisade, epithelial)\n• Multicellularity evolved **independently multiple times** → larger size, **division of labour**, longer lifespan!',
    { w: 710, size: 24, tab: 'HL EXTENSION', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('micro') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('magmath') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('prok') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('euk') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('endo') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('multi') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(thG, at('theory') + 0.06, end('theory') + 0.2, 780, 385);
  d.pop(micG, at('micro') + 0.06, end('micro') + 0.2, 780, 385);
  d.pop(magG, at('magmath') + 0.06, end('magmath') + 0.2, 780, 385);
  d.pop(prokG, at('prok') + 0.06, end('prok') + 0.2, 780, 385);
  d.pop(eukG, at('euk') + 0.06, end('euk') + 0.2, 780, 385);
  d.pop(endoG, at('endo') + 0.06, end('endo') + 0.2, 780, 385);
  d.pop(mulG, at('multi') + 0.06, end('multi') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('micro') && t <= end('micro') + 0.3) {
      swLight.set({ phase: t * 0.6 });
      swElec.set({ phase: t * 1.4 });
    }
    if (t >= at('magmath') && t <= end('magmath') + 0.3) {
      op(st1, P(t, mid('magmath', 0.28), 0.35, linear));
      op(st2, P(t, mid('magmath', 0.58), 0.35, linear));
    }
    if (t >= at('prok') && t <= end('prok') + 0.3) {
      let fd = 'M116,-5 ';
      for (let x = 0; x <= 185; x += 10) {
        const y = -5 + Math.sin(x * 0.055 - t * 9) * (6 + x * 0.14);
        fd += `L${(116 + x).toFixed(1)},${y.toFixed(1)} `;
      }
      attr(flagP, 'd', fd);
      tr(pl1, 0, Math.sin(t * 2.5) * 3);
      tr(pl2, 0, Math.cos(t * 2.8) * 3);
    }
    if (t >= at('endo') && t <= end('endo') + 0.3) {
      host.upd(t); engMito.upd(t);
      const p1 = P(t, at('endo') + 0.3, 1.5, easeOut);
      const p2 = P(t, mid('endo', 0.35), 1.5, easeOut);
      tr(engMito, lerp(-10, -108, p1), lerp(-96, -54, p1), 1, -12);
      tr(engChloro, lerp(-12, -116, p2), lerp(68, 22, p2), 1, 10);
    }
  };
});
