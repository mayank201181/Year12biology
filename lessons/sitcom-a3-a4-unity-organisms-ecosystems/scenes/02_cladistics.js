/* Scene 2: A3.2 Cladistics, three domains & molecular clocks [HL].
   Covers Linnaean hierarchy vs monophyletic clades (one-snip test, synapomorphies),
   Carl Woese's 16S/18S rRNA Three Domains (Archaea sister to Eukarya + chemistry table),
   animated vertebrate cladogram with live node rotation invariance, primate 500 bp DNA matrix,
   fossil-calibrated molecular clock (40 Ma/20 bp -> 0.50/Ma -> 14 bp = 28 Ma),
   pairwise vs per-lineage factor-of-2 trap, and figwort (Scrophulariaceae) reclassification. */
scene('cladistics', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('dr_ho'); d.who('codon'); d.who('niche'); d.who('nina'); d.who('atp');

  // 1. Linnaean Ranks vs Monophyletic Clade One-Snip Test ('clade')
  const clG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, clG);
  T(clG, 0, -184, '[HL] LINNAEAN RANKS vs MONOPHYLETIC CLADES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: D-K-P-C-O-F-G-S ladder
  E('rect', { x: -328, y: -146, width: 256, height: 326, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#94A3B8', 'stroke-width': 2.2 }, clG);
  T(clG, -200, -114, 'LINNAEAN RANKS', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  ['Domain (Dear)', 'Kingdom (King)', 'Phylum (Philip)', 'Class (Came)', 'Order (Over)', 'Family (For)', 'Genus (Good)', 'Species (Soup)'].forEach((rk, i) => {
    T(clG, -308, -80 + i * 32, rk, { size: 17.5, weight: 700, fill: i === 0 ? '#FFE45C' : '#E2E8F0', font: FB });
  });

  // Right: Monophyletic clade one-snip diagram
  E('rect', { x: -46, y: -146, width: 374, height: 326, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, clG);
  T(clG, 141, -114, 'CLADISTICS: ONE-SNIP TEST', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Highlight clade box
  const snipBox = E('rect', { x: 86, y: -92, width: 220, height: 120, rx: 14, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-dasharray': '6 4', 'stroke-width': 2.5 }, clG);
  // Branches
  E('line', { x1: 30, y1: 72, x2: 125, y2: 20, stroke: '#F8FAFC', 'stroke-width': 4 }, clG);
  E('line', { x1: 30, y1: 72, x2: -10, y2: -62, stroke: '#94A3B8', 'stroke-width': 3.5 }, clG);
  E('line', { x1: 125, y1: 20, x2: 112, y2: -62, stroke: '#56D69B', 'stroke-width': 4 }, clG);
  E('line', { x1: 125, y1: 20, x2: 214, y2: -22, stroke: '#56D69B', 'stroke-width': 4 }, clG);
  E('line', { x1: 214, y1: -22, x2: 196, y2: -62, stroke: '#56D69B', 'stroke-width': 4 }, clG);
  E('line', { x1: 214, y1: -22, x2: 280, y2: -62, stroke: '#56D69B', 'stroke-width': 4 }, clG);
  E('circle', { cx: 125, cy: 20, r: 6.5, fill: '#FFE45C' }, clG);
  // Animated scissor cut bar
  const cutBar = E('line', { x1: 72, y1: 30, x2: 96, y2: 58, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, clG);
  T(clG, 54, 62, '1 snip!', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(clG, 196, -72, '1 ancestor + ALL descendants', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clG, 141, 114, '**Monophyletic** = true clade (synapomorphies)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(clG, 141, 142, 'Paraphyletic (Reptilia − birds) / Polyphyletic: INVALID', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Showpiece 1: Carl Woese Three Domains (rRNA tree + chemistry table) ('domains')
  const domG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, domG);
  T(domG, 0, -184, '[HL] THREE DOMAINS OF LIFE (CARL WOESE · rRNA)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top mini tree showing Archaea + Eukarya sister node
  E('line', { x1: 0, y1: -50, x2: -175, y2: -124, stroke: '#F59E0B', 'stroke-width': 4.5 }, domG);
  E('line', { x1: 0, y1: -50, x2: 92, y2: -88, stroke: '#34D399', 'stroke-width': 5 }, domG);
  E('line', { x1: 92, y1: -88, x2: 18, y2: -124, stroke: '#34D399', 'stroke-width': 5 }, domG);
  E('line', { x1: 92, y1: -88, x2: 190, y2: -124, stroke: '#38BDF8', 'stroke-width': 5 }, domG);
  const domNode = E('circle', { cx: 92, cy: -88, r: 8, fill: '#FFE45C' }, domG);
  T(domG, -175, -136, 'BACTERIA', { size: 19, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(domG, 18, -136, 'ARCHAEA', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(domG, 190, -136, 'EUKARYA', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(domG, 240, -78, 'Sister domains!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Comparison table
  const cols = [-325, -110, 108];
  const rows = [
    ['Nucleus / Ribosomes', 'None · 70S', 'None · 70S', 'Present · 80S'],
    ['Peptidoglycan wall', 'PRESENT', 'ABSENT', 'ABSENT (cell./chitin)'],
    ['Membrane lipids', 'Ester unbranched', 'ETHER branched', 'Ester unbranched'],
    ['Histones & introns', 'Absent (rare)', 'Present (many)', 'Present'],
  ];
  // Column headers
  [['BACTERIA', '#FBBF24'], ['ARCHAEA', '#56D69B'], ['EUKARYA', '#38BDF8']].forEach(([lbl, col], j) => {
    E('rect', { x: -120 + j * 148, y: -32, width: 142, height: 34, rx: 8, fill: 'rgba(255,255,255,0.08)' }, domG);
    T(domG, -49 + j * 148, -9, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
  });
  rows.forEach((r, i) => {
    const ry = 28 + i * 44;
    E('rect', { x: -332, y: ry - 22, width: 664, height: 38, rx: 8, fill: i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)' }, domG);
    T(domG, -322, ry + 3, r[0], { size: 15.5, weight: 800, fill: '#E2E8F0', font: FB });
    T(domG, -49, ry + 3, r[1], { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(domG, 99, ry + 3, r[2], { size: 15, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
    T(domG, 247, ry + 3, r[3], { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  });
  T(domG, 0, 204, '16S / 18S rRNA proves Archaea & Eukarya share a closer MRCA!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Showpiece 2: Animated Rooted Vertebrate Cladogram with Live Node Rotation ('tree')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, trG);
  T(trG, 0, -184, '[HL] READING CLADOGRAMS & ROTATION INVARIANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Amniote clade highlight
  E('rect', { x: -38, y: -146, width: 345, height: 216, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-dasharray': '6 4', 'stroke-width': 2.5 }, trG);
  T(trG, 134, -124, 'AMNIOTE CLADE (Monophyletic)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Main trunk & fixed branches
  E('line', { x1: -265, y1: 154, x2: -265, y2: 112, stroke: '#F8FAFC', 'stroke-width': 5 }, trG); // root
  E('line', { x1: -265, y1: 112, x2: -280, y2: -88, stroke: '#94A3B8', 'stroke-width': 4 }, trG); // Shark
  E('line', { x1: -265, y1: 112, x2: -135, y2: 56, stroke: '#F8FAFC', 'stroke-width': 5 }, trG);
  E('line', { x1: -135, y1: 56, x2: -155, y2: -88, stroke: '#F8FAFC', 'stroke-width': 4 }, trG); // Frog
  E('line', { x1: -135, y1: 56, x2: 12, y2: -2, stroke: '#56D69B', 'stroke-width': 5 }, trG);
  E('line', { x1: 12, y1: -2, x2: -2, y2: -88, stroke: '#56D69B', 'stroke-width': 4 }, trG); // Mammal
  E('line', { x1: 12, y1: -2, x2: 174, y2: -32, stroke: '#56D69B', 'stroke-width': 5 }, trG);

  // Rotating Lizard-Bird sister pair around node (174, -32)
  const lbL = E('line', { x1: 174, y1: -32, x2: 118, y2: -88, stroke: '#FFE45C', 'stroke-width': 4.5 }, trG);
  const lbR = E('line', { x1: 174, y1: -32, x2: 242, y2: -88, stroke: '#FFE45C', 'stroke-width': 4.5 }, trG);
  const lizT = T(trG, 118, -98, 'Lizard', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const brdT = T(trG, 242, -98, 'Bird', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Fixed taxa labels
  T(trG, -280, -98, 'Shark', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(trG, -280, -120, '(outgroup)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(trG, -155, -98, 'Frog', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(trG, -2, -98, 'Mammal', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC' });

  // Nodes + synapomorphy ticks
  [[-265, 112], [-135, 56], [12, -2], [174, -32]].forEach(([nx, ny], i) => {
    E('circle', { cx: nx, cy: ny, r: 7, fill: i >= 2 ? '#FFE45C' : '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, trG);
  });
  // Tick marks
  E('line', { x1: -208, y1: 74, x2: -194, y2: 96, stroke: '#EF4444', 'stroke-width': 4 }, trG);
  T(trG, -186, 102, '4 limbs', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: -72, y1: 16, x2: -58, y2: 38, stroke: '#EF4444', 'stroke-width': 4 }, trG);
  T(trG, -50, 44, 'Amniotic egg', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: 84, y1: -28, x2: 96, y2: -6, stroke: '#EF4444', 'stroke-width': 4 }, trG);
  T(trG, 102, 2, 'Keratin scales', { size: 15.5, weight: 800, fill: '#FCA5A5' });

  T(trG, -265, 178, 'Root (MRCA)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(trG, 62, 136, '5 taxa → **k − 1 = 4 internal nodes** · Parsimony = fewest changes', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trG, 62, 174, 'Spinning Lizard ↔ Bird around node 4 NEVER alters sister status!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Primate 500 bp DNA Matrix ('primate')
  const priG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, priG);
  T(priG, 0, -178, '[HL] WORKED EXAMPLE: 500 bp PRIMATE MATRIX', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left distance cards
  const pdists = [
    ['Human ↔ Chimp', '6 bp', 'Sister taxa (closest!)', '#56D69B'],
    ['Gorilla ↔ Human/Chimp', '10 bp', 'Joins 1 node below', '#38BDF8'],
    ['Orangutan ↔ all 3', '18–19 bp', 'Deepest outgroup', '#F59E0B'],
  ];
  pdists.forEach(([pair, diff, note, col], i) => {
    const y = -114 + i * 78;
    E('rect', { x: -330, y: y - 24, width: 324, height: 64, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, priG);
    T(priG, -314, y + 2, pair, { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
    T(priG, -22, y + 2, diff, { size: 20, weight: 800, anchor: 'end', fill: col });
    T(priG, -314, y + 26, note, { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  });
  // Right resulting primate cladogram
  E('line', { x1: 60, y1: 112, x2: 32, y2: -86, stroke: '#F59E0B', 'stroke-width': 4 }, priG);
  E('line', { x1: 60, y1: 112, x2: 145, y2: 52, stroke: '#F8FAFC', 'stroke-width': 4.5 }, priG);
  E('line', { x1: 145, y1: 52, x2: 120, y2: -86, stroke: '#38BDF8', 'stroke-width': 4 }, priG);
  E('line', { x1: 145, y1: 52, x2: 235, y2: -14, stroke: '#56D69B', 'stroke-width': 4.5 }, priG);
  E('line', { x1: 235, y1: -14, x2: 205, y2: -86, stroke: '#56D69B', 'stroke-width': 4 }, priG);
  E('line', { x1: 235, y1: -14, x2: 292, y2: -86, stroke: '#56D69B', 'stroke-width': 4 }, priG);
  T(priG, 32, -98, 'Orang.', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(priG, 120, -98, 'Gorilla', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(priG, 205, -98, 'Chimp', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(priG, 292, -98, 'Human', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, priG);
  T(priG, 0, 166, '✕ Gorilla + Orangutan excludes Human & Chimp → **PARAPHYLETIC**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 5. Showpiece 3: Calibrated Molecular Clock Graph ('clock')
  const clkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, clkG);
  T(clkG, 0, -184, '[HL] FOSSIL-CALIBRATED MOLECULAR CLOCK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes on left
  const gx0 = -280, gy0 = 112;
  E('line', { x1: gx0, y1: gy0, x2: gx0 + 300, y2: gy0, stroke: '#E2E8F0', 'stroke-width': 3 }, clkG);
  E('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy0 - 220, stroke: '#E2E8F0', 'stroke-width': 3 }, clkG);
  // Ticks: x = 0,20,40,60 Ma (5 px/Ma); y = 0,10,20,30 bp (6.67 px/bp)
  [0, 20, 40, 60].forEach(ma => {
    const x = gx0 + ma * 5;
    E('line', { x1: x, y1: gy0, x2: x, y2: gy0 - 205, stroke: 'rgba(255,255,255,0.10)', 'stroke-width': 1.5 }, clkG);
    T(clkG, x, gy0 + 24, String(ma), { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  });
  [10, 20, 30].forEach(bp => {
    const y = gy0 - bp * 6.67;
    E('line', { x1: gx0, y1: y, x2: gx0 + 300, y2: y, stroke: 'rgba(255,255,255,0.10)', 'stroke-width': 1.5 }, clkG);
    T(clkG, gx0 - 10, y + 5, String(bp), { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  });
  T(clkG, gx0 + 150, gy0 + 52, 'Divergence Time (Ma)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const yLbl = T(clkG, gx0 - 44, gy0 - 102, 'DNA Diff (bp)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  yLbl.setAttribute('transform', `rotate(-90 ${gx0 - 44} ${gy0 - 102})`);

  // Regression line from (0,0) to (60, 30)
  const regLine = E('line', { x1: gx0, y1: gy0, x2: gx0 + 300, y2: gy0 - 200, stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, clkG);
  // Fossil calibration point (40 Ma, 20 bp) -> (gx0+200, gy0-133.3)
  E('circle', { cx: gx0 + 200, cy: gy0 - 133.3, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, clkG);
  T(clkG, gx0 + 195, gy0 - 152, 'Fossil (40 Ma, 20 bp)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Animated interpolation for C & D: 14 bp -> 28 Ma -> (gx0+140, gy0-93.3)
  const trH = E('line', { x1: gx0, y1: gy0 - 93.3, x2: gx0, y2: gy0 - 93.3, stroke: '#EF4444', 'stroke-dasharray': '7 5', 'stroke-width': 3.5 }, clkG);
  const trV = E('line', { x1: gx0 + 140, y1: gy0 - 93.3, x2: gx0 + 140, y2: gy0 - 93.3, stroke: '#EF4444', 'stroke-dasharray': '7 5', 'stroke-width': 3.5 }, clkG);
  const cdDot = E('circle', { cx: gx0 + 140, cy: gy0 - 93.3, r: 7.5, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2.5 }, clkG);
  const cdLbl = T(clkG, gx0 + 70, gy0 - 104, '14 bp → 28 Ma', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Calculation panel on right
  E('rect', { x: 52, y: -124, width: 278, height: 274, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, clkG);
  T(clkG, 191, -88, 'WORKED EXAMPLE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clkG, 68, -48, '1. Calibrate rate (A–B):', { size: 17, weight: 800, fill: '#BAE6FD', font: FB });
  T(clkG, 68, -20, 'r = 20 ÷ 40 = **0.50 / Ma**', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(clkG, 68, 28, '2. Apply to C–D (14 bp):', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  T(clkG, 68, 58, 't = d ÷ r = 14 ÷ 0.50', { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
  T(clkG, 191, 108, 't = 28 Ma', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Pairwise vs Per-Lineage Factor-of-2 Trap ('clocktrap')
  const trapG = ibbioCompare(d.fg,
    { title: 'PAIRWISE RATE (r)', col: '#38BDF8',
      body: '• Quoted **between two species**\n• Formula: **t = d ÷ r**\n• Already sums both branches\n• Check: 20 bp ÷ 0.50 = **40 Ma**' },
    { title: 'PER-LINEAGE RATE (r_L)', col: '#F59E0B',
      body: '• Quoted **per single lineage**\n• BOTH branches mutate at r_L!\n• **d = 2 r_L t → t = d ÷ (2 r_L)**\n• Also varies by gene & selection' },
    { w: 720 });

  // 7. Reclassification of Figworts (Scrophulariaceae) ('figwort')
  const figG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, figG);
  T(figG, 0, -178, '[HL] RECLASSIFICATION OF FIGWORTS (SCROPHULARIACEAE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Old morphology grouping
  E('rect', { x: -328, y: -136, width: 286, height: 244, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, figG);
  T(figG, -185, -100, 'OLD MORPHOLOGY (200 yrs)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(figG, -185, -62, 'Foxglove (Digitalis)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(figG, -185, -34, '+ Snapdragon (Antirrhinum)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(figG, -185, -6, '+ Mullein (Verbascum)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(figG, -185, 40, 'Similar bee-pollinated tubes', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(figG, -185, 72, '= **ANALOGOUS** (polyphyletic!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#EF4444', font: FB });

  // Center arrow
  const fArr = arrow(figG, -30, -14, 34, -14, { color: '#56D69B', width: 6 });
  T(figG, 2, -46, 'cpDNA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: New chloroplast DNA clades
  E('rect', { x: 46, y: -136, width: 282, height: 244, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, figG);
  T(figG, 187, -100, 'CHLOROPLAST DNA CLADES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(figG, 187, -62, 'Genes: **rbcL, ndhF, rps2**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(figG, 187, -20, '**>80% of genera moved!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(figG, 187, 18, 'Digitalis & Antirrhinum →', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(figG, 187, 46, '**Plantaginaceae**', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', boldFill: '#38BDF8', font: FB });
  T(figG, 187, 82, 'Restored true monophyly!', { size: 17, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  T(figG, 0, 158, 'Exam tip: state BOTH convergent floral analogy AND chloroplast DNA proof!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('domains') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('tree') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('primate') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('clock') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('clocktrap') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('figwort') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(clG, at('clade') + 0.06, end('clade') + 0.2, 780, 385);
  d.pop(domG, at('domains') + 0.06, end('domains') + 0.2, 780, 385);
  d.pop(trG, at('tree') + 0.06, end('tree') + 0.2, 780, 385);
  d.pop(priG, at('primate') + 0.06, end('primate') + 0.2, 780, 385);
  d.pop(clkG, at('clock') + 0.06, end('clock') + 0.2, 780, 385);
  d.pop(trapG, at('clocktrap') + 0.06, end('clocktrap') + 0.2, 780, 385);
  d.pop(figG, at('figwort') + 0.06, end('figwort') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('clade') && t <= end('clade') + 0.3) {
      const k = 0.65 + 0.35 * wave(t, 1.0);
      cutBar.style.opacity = k.toFixed(3);
      snipBox.setAttribute('stroke-dashoffset', (-t * 14).toFixed(1));
    }
    if (t >= at('domains') && t <= end('domains') + 0.3) {
      attr(domNode, 'r', 7 + 3 * wave(t, 0.9));
    }
    if (t >= at('tree') && t <= end('tree') + 0.3) {
      // Smoothly rotate Lizard & Bird around node 4 (174, -32) with vertical arc so labels never touch
      const ph = ((t - at('tree')) % 5.0) / 5.0;
      const p = ph < 0.35 ? 0 : ph < 0.55 ? ease((ph - 0.35) / 0.20) : ph < 0.85 ? 1 : 1 - ease((ph - 0.85) / 0.15);
      const xl = lerp(118, 242, p), xb = lerp(242, 118, p);
      const arc = Math.sin(p * Math.PI) * 16;
      attr(lbL, 'x2', xl); attr(lbR, 'x2', xb);
      attr(lizT, 'x', xl); attr(lizT, 'y', -98 - arc);
      attr(brdT, 'x', xb); attr(brdT, 'y', -98 + arc * 0.6);
    }
    if (t >= at('clock') && t <= end('clock') + 0.3) {
      const p1 = P(t, at('clock') + 0.3, 1.2, easeOut);
      regLine.setAttribute('stroke-dashoffset', (1 - p1).toFixed(3));
      const p2 = P(t, at('clock') + 2.2, 1.0, easeOut);
      const p3 = P(t, at('clock') + 3.2, 1.0, easeOut);
      attr(trH, 'x2', lerp(gx0, gx0 + 140, p2));
      attr(trV, 'y2', lerp(gy0 - 93.3, gy0, p3));
      op(cdDot, p2 > 0.8 ? 1 : 0);
      op(cdLbl, p3 > 0.7 ? 1 : 0);
    }
    if (t >= at('figwort') && t <= end('figwort') + 0.3) {
      fArr.set(P(t, at('figwort') + 0.6, 1.2, easeOut));
    }
  };
});
