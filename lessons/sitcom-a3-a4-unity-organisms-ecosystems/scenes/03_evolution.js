/* Scene 3: A4.1 Evolution, homology & speciation (SL + HL).
   Covers population evolution & selective breeding (Brassica oleracea, dogs),
   homologous pentadactyl limb (divergent evolution), analogous convergent structures,
   animated Congo River allopatric speciation (Pan troglodytes vs Pan paniscus),
   [HL] sympatric temporal (Howea palms) & behavioural isolation (Drosophila/cichlids),
   [HL] adaptive radiation (Darwin's finches >14 species),
   [HL] animated allopolyploidy (Grass P 2n=14 x Q 2n=16 -> sterile F1 15 -> fertile 4n=30),
   and [HL] backcross sterility (22) + bread wheat (Triticum aestivum 6n=42), Allium, Persicaria. */
scene('evolution', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('niche'); d.who('nina'); d.who('codon');

  // 1. Evolution Definition & Selective Breeding ('evol')
  const evG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, evG);
  T(evG, 0, -184, 'EVOLUTION & SELECTIVE BREEDING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -325, y: -148, width: 650, height: 74, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, evG);
  T(evG, 0, -116, 'Heritable change in **population allele frequencies** over generations', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(evG, 0, -86, 'Golden rule: **POPULATIONS** evolve — individuals NEVER do!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });

  // Selective breeding fan from wild mustard (Brassica oleracea)
  E('rect', { x: -130, y: -50, width: 260, height: 46, rx: 12, fill: '#065F46', stroke: '#34D399', 'stroke-width': 2.5 }, evG);
  T(evG, 0, -21, 'Wild Mustard (Brassica oleracea)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const crops = ['Broccoli', 'Cabbage', 'Kale', 'Cauliflower', 'Brussels'];
  const cropEls = crops.map((c, i) => {
    const cx = -260 + i * 130;
    const ln = E('line', { x1: 0, y1: -4, x2: cx, y2: 64, stroke: '#56D69B', 'stroke-width': 3 }, evG);
    const box = G(evG); tr(box, cx, 88);
    E('rect', { x: -56, y: -22, width: 112, height: 44, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, box);
    T(box, 0, 7, c, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { ln, box };
  });
  T(evG, 0, 166, 'Artificial selection also shaped grey wolves into hundreds of dog breeds!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. Showpiece 1: Homologous Pentadactyl Limb ('homolog')
  const homG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, homG);
  T(homG, 0, -184, 'HOMOLOGOUS PENTADACTYL LIMB (DIVERGENT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Legend chips for conserved bones
  const legend = [['Humerus', '#F59E0B', -245], ['Radius/Ulna', '#38BDF8', -75], ['Carpals', '#A78BFA', 82], ['5 Phalanges', '#34D399', 240]];
  legend.forEach(([txt, col, lx]) => {
    E('circle', { cx: lx - 54, cy: -146, r: 7, fill: col }, homG);
    T(homG, lx - 40, -140, txt, { size: 16, weight: 800, fill: col, font: FB });
  });
  // 4 simplified colour-coded pentadactyl limbs side by side
  const limbs = [
    { name: 'HUMAN', job: 'Grasping', x: -248, hum: 46, ru: 48, ph: [34, 42, 46, 42, 32] },
    { name: 'BAT', job: 'Flying', x: -82, hum: 40, ru: 56, ph: [20, 82, 92, 84, 72] },
    { name: 'WHALE', job: 'Swimming', x: 84, hum: 24, ru: 24, ph: [32, 66, 76, 56, 36] },
    { name: 'HORSE', job: 'Running', x: 248, hum: 36, ru: 52, ph: [0, 0, 88, 0, 0] },
  ];
  const limbGs = limbs.map(L => {
    const g = G(homG); tr(g, L.x, -104);
    E('rect', { x: -68, y: -12, width: 136, height: 244, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, g);
    // Humerus
    E('rect', { x: -9, y: 8, width: 18, height: L.hum, rx: 7, fill: '#F59E0B' }, g);
    // Radius/Ulna
    const yRU = 12 + L.hum;
    E('rect', { x: -13, y: yRU, width: 10, height: L.ru, rx: 4, fill: '#38BDF8' }, g);
    E('rect', { x: 3, y: yRU, width: 10, height: L.ru, rx: 4, fill: '#38BDF8' }, g);
    // Carpals
    const yC = yRU + L.ru + 4;
    E('rect', { x: -16, y: yC, width: 32, height: 12, rx: 5, fill: '#A78BFA' }, g);
    // Phalanges
    const yP = yC + 16;
    L.ph.forEach((len, k) => {
      if (len <= 0) return;
      const dx = (k - 2) * (L.name === 'BAT' ? 14 : 9);
      E('line', { x1: (k - 2) * 5, y1: yP, x2: dx * 1.35, y2: yP + Math.min(len, 94), stroke: '#34D399', 'stroke-width': L.name === 'HORSE' ? 11 : 5, 'stroke-linecap': 'round' }, g);
    });
    T(g, 0, 262, L.name, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 286, L.job, { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    return g;
  });

  // 3. Analogous Structures & Convergent Evolution ('analog')
  const anaG = ibbioCompare(d.fg,
    { title: 'CONVERGENT MARINE BODIES', col: '#38BDF8',
      body: '• **Shark** (cartilaginous fish)\n• **Ichthyosaur** (extinct reptile)\n• **Dolphin** (mammal)\n• Streamlined fins = **ANALOGOUS** (similar marine drag selection)' },
    { title: 'WINGS: ANALOGY NUANCE', col: '#F59E0B',
      body: '• **Insect wing** (chitin cuticle) vs **bird/bat wing** = **ANALOGOUS**\n• **Exam nuance:** bird & bat forelimbs are homologous AS tetrapod limbs, while powered flight evolved independently!' },
    { w: 720 });

  // 4. Showpiece 2: Animated Congo River Allopatric Speciation ('allo')
  const allG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, allG);
  T(allG, 0, -184, 'ALLOPATRIC SPECIATION — CONGO RIVER (~1–2 Ma)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ancestral top box
  E('rect', { x: -165, y: -148, width: 330, height: 50, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, allG);
  T(allG, 0, -116, '1 Ancestral Ape Population (Gene Flow)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Animated Congo River curving down the center
  const river = E('path', { d: 'M-8,-88 Q18,-26 -14,22 Q-34,68 10,122', fill: 'none', stroke: '#0EA5E9', 'stroke-width': 24, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, allG);
  const noFlow = chip(allG, 'NO GENE FLOW', { size: 16, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' }); tr(noFlow, 0, 12);

  // North Bank -> Pan troglodytes
  const northG = G(allG); tr(northG, -195, -8);
  E('rect', { x: -125, y: -64, width: 250, height: 158, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, northG);
  T(northG, 0, -32, 'NORTH BANK', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(northG, 0, -4, 'Independent mutations,', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(northG, 0, 20, 'drift & selection', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(northG, 0, 56, 'Chimpanzee', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(northG, 0, 80, 'Pan troglodytes', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // South Bank -> Pan paniscus
  const southG = G(allG); tr(southG, 195, -8);
  E('rect', { x: -125, y: -64, width: 250, height: 158, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F59E0B', 'stroke-width': 2.5 }, southG);
  T(southG, 0, -32, 'SOUTH BANK', { size: 18, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(southG, 0, -4, 'Different mutations,', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(southG, 0, 20, 'drift & selection', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(southG, 0, 56, 'Bonobo', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(southG, 0, 80, 'Pan paniscus', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 4-step chain footer
  E('rect', { x: -330, y: 128, width: 660, height: 74, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#56D69B', 'stroke-width': 2.2 }, allG);
  T(allG, 0, 158, '4-Step Chain: **Barrier halts gene flow** → **Mutations/drift/selection**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(allG, 0, 184, '→ **Allele frequencies diverge** → **Reproductive isolation**!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  // 5. [HL] Sympatric Speciation: Temporal vs Behavioural ('symp')
  const symG = ibbioCompare(d.fg,
    { title: '[HL] TEMPORAL ISOLATION', col: '#56D69B',
      body: '• Same habitat, **different breeding times**\n• **Lord Howe Island** palms:\n• Howea forsteriana (calcareous soil) vs Howea belmoreana (volcanic soil)\n• Soil pH shifted flowering by **~6 weeks**!' },
    { title: '[HL] BEHAVIOURAL ISOLATION', col: '#A78BFA',
      body: '• Same habitat, **different courtship signals**\n• Diverging mating dances, songs, plumage or pheromones\n• Examples: Hawaiian **Drosophila** dances & East African **cichlid** mate-colour choice' },
    { w: 720 });

  // 6. [HL] Adaptive Radiation: Darwin's Finches ('rad')
  const radG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, radG);
  T(radG, 0, -178, "[HL] ADAPTIVE RADIATION — DARWIN'S FINCHES", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Central ancestor node radiating to 4 specialised beak niches
  const niches = [
    ['Heavy Crushing Beak', 'Hard large seeds', -215, -72, '#F59E0B'],
    ['Slender Probing Beak', 'Insects in bark', 215, -72, '#38BDF8'],
    ['Cactus-Probing Beak', 'Cactus nectar & pulp', -215, 88, '#34D399'],
    ['Medium Generalist', 'Small seeds & buds', 215, 88, '#A78BFA'],
  ];
  const radLines = niches.map(([title, sub, nx, ny, col]) => {
    const ln = arrow(radG, 0, 8, nx * 0.56, ny * 0.65, { color: col, width: 4 });
    const box = G(radG); tr(box, nx, ny);
    E('rect', { x: -118, y: -38, width: 236, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, box);
    T(box, 0, -6, title, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(box, 0, 22, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { ln, box };
  });
  E('circle', { cx: 0, cy: 8, r: 58, fill: '#0F2922', stroke: '#FFE45C', 'stroke-width': 3.5 }, radG);
  T(radG, 0, -2, '1 Mainland', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(radG, 0, 20, 'Ancestor', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(radG, 0, 178, 'Rapid diversification across vacant Galápagos niches → **>14 finch species**!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 7. Showpiece 3 [HL]: Animated Allopolyploidy Chromosome Accounting ('poly')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, polG);
  T(polG, 0, -184, '[HL] ALLOPOLYPLOIDY — INSTANT PLANT SPECIATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Parents row
  E('rect', { x: -315, y: -146, width: 246, height: 72, rx: 14, fill: 'rgba(99,102,241,0.18)', stroke: '#818CF8', 'stroke-width': 2.5 }, polG);
  T(polG, -192, -114, 'Grass P (2n = 14)', { size: 19, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  T(polG, -192, -88, 'Haploid gamete: n = 7', { size: 17, weight: 700, anchor: 'middle', fill: '#E0E7FF', font: FB });
  T(polG, 0, -104, '×', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 69, y: -146, width: 246, height: 72, rx: 14, fill: 'rgba(244,114,182,0.18)', stroke: '#F472B6', 'stroke-width': 2.5 }, polG);
  T(polG, 192, -114, 'Grass Q (2n = 16)', { size: 19, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(polG, 192, -88, 'Haploid gamete: n = 8', { size: 17, weight: 700, anchor: 'middle', fill: '#FCE7F3', font: FB });

  // Sterile F1 box
  const f1G = G(polG);
  E('rect', { x: -245, y: -42, width: 490, height: 78, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, f1G);
  T(f1G, 0, -8, 'STERILE F₁ HYBRID: 7 + 8 = 15 CHROMOSOMES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(f1G, 0, 20, 'Non-homologous sets cannot pair in meiosis I', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Non-disjunction x2 badge
  const ndTag = chip(polG, 'NON-DISJUNCTION / GENOME DOUBLING (×2)', { size: 17.5, fill: '#065F46', stroke: '#34D399', sw: 2.5, color: '#FFE45C' });
  tr(ndTag, 0, 68);

  // Fertile Allotetraploid box
  const tetG = G(polG);
  E('rect', { x: -285, y: 102, width: 570, height: 98, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, tetG);
  T(tetG, 0, 138, 'FERTILE ALLOTETRAPLOID: 4n = 30 CHROMOSOMES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tetG, 0, 166, '15 matching homologous pairs → normal meiosis → gametes n = 15!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 8. [HL] Backcross Isolation & Plant Examples ('polyback')
  const pbG = ibbioSteps(d.fg, '[HL] INSTANT ISOLATION & CLASSIC EXAMPLES', [
    ['BACKCROSS', 'n=15 × n=7 → 22 chr (8 unpaired) = STERILE'],
    ['WHEAT', 'Bread wheat (Triticum aestivum): 6n = 42'],
    ['PLANTS', 'Allium (onions) & Persicaria (knotweeds)'],
    ['WHY PLANTS?', 'Self-pollinate; mammals fail X/Y balance'],
  ], { w: 720, stroke: IBBIO.gold });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('homolog') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('analog') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('allo') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('symp') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('rad') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('poly') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('polyback') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(evG, at('evol') + 0.06, end('evol') + 0.2, 780, 385);
  d.pop(homG, at('homolog') + 0.06, end('homolog') + 0.2, 780, 385);
  d.pop(anaG, at('analog') + 0.06, end('analog') + 0.2, 780, 385);
  d.pop(allG, at('allo') + 0.06, end('allo') + 0.2, 780, 385);
  d.pop(symG, at('symp') + 0.06, end('symp') + 0.2, 780, 385);
  d.pop(radG, at('rad') + 0.06, end('rad') + 0.2, 780, 385);
  d.pop(polG, at('poly') + 0.06, end('poly') + 0.2, 780, 385);
  d.pop(pbG, at('polyback') + 0.06, end('polyback') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('evol') && t <= end('evol') + 0.3) {
      cropEls.forEach(({ ln, box }, i) => {
        const p = P(t, at('evol') + 1.0 + i * 0.25, 0.5, pop);
        op(ln, clamp(p * 2)); op(box, clamp(p * 2));
      });
    }
    if (t >= at('homolog') && t <= end('homolog') + 0.3) {
      limbGs.forEach((g, i) => {
        const p = P(t, at('homolog') + 0.3 + i * 0.45, 0.5, easeOut);
        op(g, p);
      });
    }
    if (t >= at('allo') && t <= end('allo') + 0.3) {
      const pr = P(t, at('allo') + 0.3, 1.5, easeOut);
      river.setAttribute('stroke-dashoffset', (1 - pr).toFixed(3));
      op(noFlow, P(t, at('allo') + 1.2, 0.5, linear));
      const sep = 15 * P(t, at('allo') + 1.0, 2.0, ease);
      tr(northG, -185 - sep, -8);
      tr(southG, 185 + sep, -8);
    }
    if (t >= at('rad') && t <= end('rad') + 0.3) {
      radLines.forEach(({ ln, box }, i) => {
        const p = P(t, at('rad') + 0.3 + i * 0.35, 0.7, easeOut);
        ln.set(p); op(box, clamp(p * 1.6));
      });
    }
    if (t >= at('poly') && t <= end('poly') + 0.3) {
      op(f1G, P(t, at('poly') + 1.2, 0.6, linear));
      op(ndTag, P(t, at('poly') + 2.4, 0.5, linear));
      op(tetG, P(t, at('poly') + 2.9, 0.7, pop));
    }
    if (t >= at('polyback') && t <= end('polyback') + 0.3) {
      pbG.step(1 + 3.4 * P(t, at('polyback') + 0.2, 4.5, linear));
    }
  };
});
