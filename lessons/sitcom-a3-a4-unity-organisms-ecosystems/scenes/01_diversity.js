/* Scene 1: A3.1 Species, karyograms & [HL] barcodes.
   Covers continuous vs discontinuous variation, Ernst Mayr biological species concept & 63-chr mule,
   four limitations, Linnaeus binomial & Apis mellifera dichotomous key, genome/C-value paradox & SNPs,
   animated stained metaphase karyogram (Trisomy 21 = 47, XX), [HL] DNA barcoding (COI/rbcL/matK) & eDNA,
   and [HL] animated end-to-end fusion of ancestral ape 2A + 2B into human Chromosome 2. */
scene('diversity', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('nina'); d.who('codon');

  // 1. Continuous vs Discontinuous Variation ('var')
  const varG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, varG);
  T(varG, 0, -178, 'CONTINUOUS vs DISCONTINUOUS VARIATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bell curve (Continuous)
  E('rect', { x: -328, y: -142, width: 310, height: 324, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, varG);
  T(varG, -173, -108, 'CONTINUOUS', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -298, y1: 42, x2: -48, y2: 42, stroke: '#94A3B8', 'stroke-width': 3 }, varG);
  E('line', { x1: -298, y1: 42, x2: -298, y2: -74, stroke: '#94A3B8', 'stroke-width': 3 }, varG);
  const bellFill = E('path', { d: 'M-292,42 C-256,40 -230,-68 -173,-68 C-116,-68 -90,40 -54,42 Z', fill: 'rgba(56,189,248,0.32)' }, varG);
  const bellPath = E('path', { d: 'M-292,42 C-256,40 -230,-68 -173,-68 C-116,-68 -90,40 -54,42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, varG);
  T(varG, -173, 76, 'Unbroken range (bell curve)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(varG, -173, 104, '**Polygenic** + environment', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(varG, -173, 134, 'e.g. human height, leaf length', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Discrete bars (Discontinuous ABO)
  E('rect', { x: 18, y: -142, width: 310, height: 324, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, varG);
  T(varG, 173, -108, 'DISCONTINUOUS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 48, y1: 42, x2: 298, y2: 42, stroke: '#94A3B8', 'stroke-width': 3 }, varG);
  const aboData = [['A', 84, '#34D399'], ['B', 44, '#38BDF8'], ['AB', 24, '#A78BFA'], ['O', 96, '#F5B731']];
  const aboBars = aboData.map(([lbl, h, col], i) => {
    const bx = 66 + i * 58;
    const r = E('rect', { x: bx, y: 42, width: 38, height: 0, rx: 5, fill: col }, varG);
    T(varG, bx + 19, 62, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    return { r, h };
  });
  T(varG, 173, 94, 'Discrete non-overlapping groups', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(varG, 173, 120, '**1 or few genes**, little env.', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });
  T(varG, 173, 146, 'e.g. ABO blood groups, pea coat', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Biological Species Concept + Mule Meiosis ('species')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -178, 'BIOLOGICAL SPECIES CONCEPT (ERNST MAYR)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -142, 'Interbreed in nature → produce **FERTILE OFFSPRING**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Gamete circles converging
  const gHorse = G(spG);
  E('circle', { r: 52, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gHorse);
  T(gHorse, 0, -10, 'Horse', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(gHorse, 0, 14, 'n = 32', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gHorse, 0, 36, '(2n = 64)', { size: 14, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const gDonk = G(spG);
  E('circle', { r: 52, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3.5 }, gDonk);
  T(gDonk, 0, -10, 'Donkey', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(gDonk, 0, 14, 'n = 31', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gDonk, 0, 36, '(2n = 62)', { size: 14, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // Mule meiosis box at bottom
  E('rect', { x: -305, y: 22, width: 610, height: 158, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, spG);
  T(spG, 0, 56, 'MULE SOMATIC CELL: 32 + 31 = 63 CHROMOSOMES', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Draw paired bivalents + 1 lone shaking odd chromosome
  for (let i = 0; i < 6; i++) {
    const px = -248 + i * 62;
    E('rect', { x: px, y: 76, width: 12, height: 34, rx: 5, fill: '#38BDF8' }, spG);
    E('rect', { x: px + 16, y: 76, width: 12, height: 34, rx: 5, fill: '#A78BFA' }, spG);
  }
  const oddChr = E('rect', { x: 158, y: 74, width: 14, height: 38, rx: 6, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2.5 }, spG);
  T(spG, 192, 99, 'NO PAIR!', { size: 16, weight: 800, fill: '#FFE45C' });
  T(spG, 0, 146, 'Odd + structurally mismatched → fails prophase I synapsis → **STERILE**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // 3. Four Limitations of Biological Species Concept ('limits')
  const limG = ibbioSteps(d.fg, '4 LIMITS OF THE BIOLOGICAL SPECIES CONCEPT', [
    ['ASEXUAL', 'Bacteria & lizards never interbreed'],
    ['HGT', 'Prokaryotes swap plasmids across species'],
    ['FOSSILS', 'Extinct fossils → morphology only'],
    ['HYBRIDS', 'Oaks, grolar bears & isolated groups'],
  ], { w: 720, stroke: IBBIO.teal });

  // 4. Binomial System + Dichotomous Key ('binom')
  const binG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, binG);
  T(binG, 0, -180, 'LINNAEAN BINOMIALS & DICHOTOMOUS KEYS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top binomial rule bar
  E('rect', { x: -325, y: -148, width: 650, height: 78, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, binG);
  T(binG, 0, -114, '**Genus** (Capitalised) + **species** (lowercase), italicised / underlined', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(binG, 0, -84, 'Same genus = closer relatives: Pan troglodytes & Pan paniscus', { size: 17.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Step-through dichotomous key
  const keySteps = [
    ['1b', 'Jointed legs present → go to Couplet 2', '#38BDF8'],
    ['2b', '3 pairs of legs (not 4) → go to Couplet 3', '#A78BFA'],
    ['3b', 'Membranous wings, no scales → Genus Apis', '#F5B731'],
    ['✓', 'Formatted binomial: Apis mellifera (honeybee!)', '#56D69B'],
  ].map(([code, txt, col], i) => {
    const r = G(binG); tr(r, 0, -24 + i * 56);
    E('rect', { x: -315, y: -22, width: 630, height: 44, rx: 11, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, r);
    E('rect', { x: -305, y: -15, width: 52, height: 30, rx: 8, fill: col }, r);
    T(r, -279, 7, code, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -238, 7, txt, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  // 5. Genome Unity, SNPs & C-Value / Chromosome Paradox ('genome')
  const genG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, genG);
  T(genG, 0, -178, 'GENOMES: UNITY, SNPs & COMPLEXITY PARADOX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(genG, 0, -142, 'Unity: same gene loci · Diversity: different **alleles** & **SNPs**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  const barsData = [
    ['Fruit fly (Drosophila)', '2n = 8', 22, '#94A3B8'],
    ['Rice (Oryza sativa)', '2n = 24', 42, '#38BDF8'],
    ['Human (Homo sapiens)', '2n = 46 · 3.1 Gbp', 72, '#34D399'],
    ['Chimpanzee (Pan)', '2n = 48', 78, '#A78BFA'],
    ['Adder\'s-tongue fern', '2n = 1,260!', 355, '#F5B731'],
    ['Paris japonica (plant)', '~149 Gbp (48× human!)', 390, '#F06A8A'],
  ];
  const gBars = barsData.map(([name, val, w, col], i) => {
    const y = -94 + i * 44;
    T(genG, -326, y + 6, name, { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: -115, y: y - 14, width: 410, height: 28, rx: 7, fill: 'rgba(255,255,255,0.06)' }, genG);
    const bar = E('rect', { x: -115, y: y - 14, width: 0, height: 28, rx: 7, fill: col }, genG);
    const inside = w > 200;
    T(genG, inside ? -104 : -115 + w + 12, y + 6, val, { size: 16.5, weight: 800, fill: inside ? '#0F172A' : '#F8FAFC' });
    return { bar, w };
  });
  T(genG, 0, 186, 'Neither chromosome count nor genome size predicts complexity!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Showpiece 1: Stained Metaphase Karyogram — Trisomy 21 (47, XX) ('karyo')
  const karG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, karG);
  T(karG, 0, -184, 'METAPHASE KARYOGRAM — TRISOMY 21 & SEX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(karG, 0, -150, 'Sorted by decreasing size, centromere position & G-banding', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Helper to draw a banded chromosome
  const drawChr = (parent, x, y, w, h, fill, band, cy) => {
    E('rect', { x, y, width: w, height: h, rx: w / 2, fill, stroke: '#FFFFFF', 'stroke-width': 1.8 }, parent);
    E('rect', { x: x + 1, y: y + h * 0.22, width: w - 2, height: h * 0.14, fill: band }, parent);
    E('rect', { x: x + 1, y: y + h * 0.62, width: w - 2, height: h * 0.16, fill: band }, parent);
    E('circle', { cx: x + w / 2, cy: y + cy, r: 4.5, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 1.5 }, parent);
  };

  // Pair 1
  const p1G = G(karG); tr(p1G, -250, -96);
  drawChr(p1G, 0, 0, 24, 134, '#93C5FD', '#1D4ED8', 62);
  drawChr(p1G, 36, 0, 24, 134, '#93C5FD', '#1D4ED8', 62);
  T(p1G, 30, 160, 'Pair 1 (largest)', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Trisomy 21 highlight box
  const triBox = E('rect', { x: -108, y: -116, width: 226, height: 194, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3.5 }, karG);
  T(karG, 5, -86, 'TRISOMY 21', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const c21a = G(karG); tr(c21a, -74, -56); drawChr(c21a, 0, 0, 22, 64, '#FCA5A5', '#B91C1C', 18);
  const c21b = G(karG); tr(c21b, -6, -56); drawChr(c21b, 0, 0, 22, 64, '#FCA5A5', '#B91C1C', 18);
  const c21c = G(karG); tr(c21c, 62, -56); drawChr(c21c, 0, 0, 22, 64, '#F87171', '#991B1B', 18);
  T(karG, 5, 38, '3 copies → 47 total!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(karG, 5, 62, 'Down syndrome', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Sex chromosomes XX vs XY
  const sxG = G(karG); tr(sxG, 170, -96);
  drawChr(sxG, 0, 12, 22, 102, '#6EE7B7', '#047857', 40);
  drawChr(sxG, 34, 12, 22, 102, '#6EE7B7', '#047857', 40);
  T(sxG, 28, 140, 'XX = Female', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sxG, 28, 164, '(XY = Male: short Y)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom math summary
  E('rect', { x: -325, y: 100, width: 650, height: 102, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, karG);
  T(karG, 0, 134, '21 pairs (42) + 3 copies of Chr 21 + XX (2) = **47 chromosomes**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(karG, 0, 166, 'Meiotic **non-disjunction**: (n + 1 = 24) gamete + normal (23) gamete', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FCA5A5', font: FB });

  // 7. [HL] DNA Barcoding & eDNA ('barcode')
  const barG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, barG);
  T(barG, 0, -178, '[HL] DNA BARCODING & ENVIRONMENTAL DNA (eDNA)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: DNA Barcode scanner
  E('rect', { x: -328, y: -140, width: 310, height: 322, rx: 16, fill: 'rgba(139,92,246,0.10)', stroke: '#A78BFA', 'stroke-width': 2.5 }, barG);
  T(barG, -173, -106, 'DNA BARCODING', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const barWidths = [8, 4, 12, 5, 9, 4, 14, 6, 8, 5, 11, 7];
  let bxCursor = -286;
  barWidths.forEach((bw, i) => {
    E('rect', { x: bxCursor, y: -74, width: bw, height: 92, fill: i % 2 ? '#C4B5FD' : '#38BDF8', rx: 2 }, barG);
    bxCursor += bw + 10;
  });
  const laser = E('line', { x1: -298, y1: -28, x2: -48, y2: -28, stroke: '#EF4444', 'stroke-width': 4 }, barG);
  T(barG, -173, 54, 'Animals: mtDNA **COI** gene', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(barG, -173, 84, 'Plants: chloroplast **rbcL / matK**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(barG, -173, 122, 'Identifies lookalike', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(barG, -173, 148, '**cryptic species** fast!', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE', boldFill: '#FFE45C', font: FB });

  // Right: eDNA seawater flask
  E('rect', { x: 18, y: -140, width: 310, height: 322, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, barG);
  T(barG, 173, -106, 'ENVIRONMENTAL DNA', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const fl = flask(barG, 0.72, { level: 0.65, liquid: '#0EA5E9' }); tr(fl, 173, -6);
  const bbs = bubbles(barG, 138, -28, 70, 74, { n: 7, r: 5, color: '#FFE45C', fill: 'rgba(255,228,92,0.35)' });
  T(barG, 173, 94, 'Shed mucus, skin & scales', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(barG, 173, 122, '2 L reef seawater → detects', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(barG, 173, 148, '**rare sharks non-invasively**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  // 8. Showpiece 2 [HL]: Human Chromosome 2 Fusion Animation ('fusion')
  const fusG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fusG);
  T(fusG, 0, -184, '[HL] HUMAN CHROMOSOME 2 FUSION (2n = 48 → 46)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: animated Ape 2A + Ape 2B sliding together
  const ape2A = G(fusG);
  E('rect', { x: -18, y: -62, width: 36, height: 124, rx: 14, fill: '#818CF8', stroke: '#E0E7FF', 'stroke-width': 2.5 }, ape2A);
  E('rect', { x: -18, y: -62, width: 36, height: 14, rx: 6, fill: '#F59E0B' }, ape2A);
  E('rect', { x: -18, y: 48, width: 36, height: 14, rx: 6, fill: '#F59E0B' }, ape2A);
  E('rect', { x: -18, y: -12, width: 36, height: 16, fill: '#312E81' }, ape2A);
  E('circle', { cx: 0, cy: -30, r: 6.5, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2 }, ape2A);
  T(ape2A, -42, 6, '2A', { size: 19, weight: 800, anchor: 'end', fill: '#C7D2FE' });

  const ape2B = G(fusG);
  E('rect', { x: -18, y: -68, width: 36, height: 136, rx: 14, fill: '#F472B6', stroke: '#FCE7F3', 'stroke-width': 2.5 }, ape2B);
  E('rect', { x: -18, y: -68, width: 36, height: 14, rx: 6, fill: '#F59E0B' }, ape2B);
  E('rect', { x: -18, y: 54, width: 36, height: 14, rx: 6, fill: '#F59E0B' }, ape2B);
  E('rect', { x: -18, y: 6, width: 36, height: 18, fill: '#831843' }, ape2B);
  E('circle', { cx: 0, cy: -32, r: 6.5, fill: '#64748B', stroke: '#E2E8F0', 'stroke-dasharray': '3 2', 'stroke-width': 2 }, ape2B);
  T(ape2B, -42, 6, '2B', { size: 19, weight: 800, anchor: 'end', fill: '#FBCFE8' });

  // Fusion callouts on right
  const fNote = G(fusG);
  E('rect', { x: -30, y: -130, width: 355, height: 266, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#34D399', 'stroke-width': 2.5 }, fNote);
  T(fNote, 148, -94, '3 CYTOGENETIC PROOFS', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fNote, -10, -54, '1. **Matching G-banding** along', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#BAE6FD', font: FB });
  T(fNote, 12, -28, 'human 2p/2q & ape 2A/2B', { size: 17.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(fNote, -10, 14, '2. **Internal telomeres**', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#F59E0B', font: FB });
  T(fNote, 12, 40, 'head-to-head TTAGGG at 2q13', { size: 17.5, weight: 700, fill: '#FDE68A', font: FB });
  T(fNote, -10, 82, '3. **Inactive 2nd centromere**', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#F472B6', font: FB });
  T(fNote, 12, 108, 'beside the active centromere', { size: 17.5, weight: 700, fill: '#CBD5E1', font: FB });

  const fusGlow = E('circle', { cx: -165, cy: 0, r: 30, fill: glow('#F59E0B') }, fusG);
  T(fusG, -165, 178, 'Human Chr 2 (2n = 46 · n = 23)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fusG, 148, 178, 'Apes (Chimp/Gorilla): 2n = 48', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('species') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('binom') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('genome') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('karyo') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('barcode') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('fusion') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(varG, at('var') + 0.06, end('var') + 0.2, 780, 385);
  d.pop(spG, at('species') + 0.06, end('species') + 0.2, 780, 385);
  d.pop(limG, at('limits') + 0.06, end('limits') + 0.2, 780, 385);
  d.pop(binG, at('binom') + 0.06, end('binom') + 0.2, 780, 385);
  d.pop(genG, at('genome') + 0.06, end('genome') + 0.2, 780, 385);
  d.pop(karG, at('karyo') + 0.06, end('karyo') + 0.2, 780, 385);
  d.pop(barG, at('barcode') + 0.06, end('barcode') + 0.2, 780, 385);
  d.pop(fusG, at('fusion') + 0.06, end('fusion') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('var') && t <= end('var') + 0.3) {
      const p1 = P(t, at('var') + 0.2, 1.4, easeOut);
      bellPath.setAttribute('stroke-dashoffset', (1 - p1).toFixed(3));
      op(bellFill, p1 * 0.9);
      const p2 = P(t, at('var') + 1.4, 1.2, easeOut);
      aboBars.forEach(({ r, h }, i) => {
        const hh = h * clamp((p2 - i * 0.1) * 1.4);
        attr(r, 'y', 42 - hh); attr(r, 'height', hh);
      });
    }
    if (t >= at('species') && t <= end('species') + 0.3) {
      const p = P(t, at('species') + 0.4, 1.6, ease);
      tr(gHorse, lerp(-215, -72, p), -62);
      tr(gDonk, lerp(215, 72, p), -62);
      attr(oddChr, 'x', 158 + Math.sin(t * 16) * 4);
    }
    if (t >= at('limits') && t <= end('limits') + 0.3) {
      limG.step(1 + 3.4 * P(t, at('limits') + 0.2, 4.2, linear));
    }
    if (t >= at('binom') && t <= end('binom') + 0.3) {
      const n = 1 + 3.4 * P(t, at('binom') + 0.6, 3.8, linear);
      keySteps.forEach((r, i) => op(r, clamp(n - i)));
    }
    if (t >= at('genome') && t <= end('genome') + 0.3) {
      gBars.forEach(({ bar, w }, i) => {
        const p = P(t, at('genome') + 0.25 + i * 0.35, 0.9, easeOut);
        attr(bar, 'width', w * p);
      });
    }
    if (t >= at('karyo') && t <= end('karyo') + 0.3) {
      const p3 = P(t, at('karyo') + 1.2, 0.8, pop);
      tr(c21c, lerp(120, 62, clamp(p3)), -56);
      triBox.setAttribute('stroke-width', (3 + 1.5 * wave(t, 1.1)).toFixed(2));
    }
    if (t >= at('barcode') && t <= end('barcode') + 0.3) {
      attr(laser, 'y1', -28 + Math.sin(t * 4) * 34);
      attr(laser, 'y2', -28 + Math.sin(t * 4) * 34);
      bbs.upd(t);
    }
    if (t >= at('fusion') && t <= end('fusion') + 0.4) {
      const pf = P(t, at('fusion') + 0.6, 1.8, ease);
      tr(ape2A, -165, lerp(-92, -62, pf));
      tr(ape2B, -165, lerp(96, 68, pf));
      op(fusGlow, pf > 0.7 ? (0.45 + 0.45 * wave(t, 0.9)) : 0);
    }
  };
});
