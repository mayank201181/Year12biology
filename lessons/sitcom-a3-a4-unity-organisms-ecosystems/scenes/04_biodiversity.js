/* Scene 4: A4.2 Biodiversity crisis & Simpson's reciprocal diversity index (SL).
   Covers 3 levels of biodiversity (ecosystem, species richness+evenness, genetic),
   540 Ma trend + 66 Ma asteroid + 100-1,000x anthropogenic extinctions (moa, monk seal, dipterocarps),
   HIPPO + Climate 6-tile board, animated Plot A (D=5.21) vs Plot B (D=1.55) bar charts,
   Simpson's formula D = N(N-1) / sum n(n-1) with D >= 1 sanity bound,
   and animated IB Paper 2 rocky-shore tide-pool scratch table (D = 1560 / 368 = 4.24). */
scene('biodiversity', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('niche'); d.who('dr_ho'); d.who('nina'); d.who('atp');

  // 1. Three Nested Levels of Biodiversity ('levels')
  const levG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, levG);
  T(levG, 0, -184, 'THREE LEVELS OF BIODIVERSITY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const r1 = E('ellipse', { cx: -150, cy: 14, rx: 165, ry: 145, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 3.5 }, levG);
  const r2 = E('ellipse', { cx: -150, cy: 26, rx: 122, ry: 102, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, levG);
  const r3 = E('ellipse', { cx: -150, cy: 40, rx: 74, ry: 58, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3.5 }, levG);
  T(levG, -150, -94, 'ECOSYSTEM', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(levG, -150, -34, 'SPECIES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(levG, -150, 46, 'GENETIC', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right callout cards
  const lCards = [
    ['1. Ecosystem Diversity', 'Mangroves, coral reefs, peat swamps, dipterocarp forests', '#14B8A6', -92],
    ['2. Species Diversity', 'Species RICHNESS (count) + EVENNESS (relative abundance)', '#38BDF8', 16],
    ['3. Genetic Diversity', 'Variety of alleles & genotypes → evolutionary resilience', '#F5B731', 124],
  ];
  lCards.forEach(([title, desc, col, cy]) => {
    E('rect', { x: 34, y: cy - 42, width: 298, height: 86, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, levG);
    T(levG, 50, cy - 12, title, { size: 18, weight: 800, fill: col });
    const lines = ibbioWrap(desc, 15.5, 266, FB, 700);
    lines.forEach((ln, k) => T(levG, 50, cy + 12 + k * 20, ln, { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB }));
  });

  // 2. Anthropogenic Biodiversity Crisis ('crisis')
  const criG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, criG);
  T(criG, 0, -184, 'THE ANTHROPOGENIC BIODIVERSITY CRISIS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Timeline axes
  E('line', { x1: -310, y1: 12, x2: 310, y2: 12, stroke: '#94A3B8', 'stroke-width': 3 }, criG);
  E('line', { x1: -310, y1: 12, x2: -310, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, criG);
  const cCurve = E('path', { d: 'M-306,-4 L-230,-32 L-190,-18 L-120,-62 L-75,-42 L10,-94 L85,-56 L175,-114 L250,-118 L292,-16', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, criG);
  E('circle', { cx: 85, cy: -56, r: 7, fill: '#F59E0B' }, criG);
  T(criG, 85, -24, '66 Ma asteroid', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const redDrop = E('circle', { cx: 292, cy: -16, r: 10, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 3 }, criG);
  T(criG, 250, -138, 'TODAY: 100–1,000×', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(criG, -306, 36, '540 Ma', { size: 15, weight: 700, fill: '#CBD5E1' });
  T(criG, 0, 36, '5 Natural Mass Extinctions', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(criG, 298, 36, 'Now', { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Documented anthropogenic losses cards
  const losses = [
    ['North Island Giant Moa', 'Overhunted in NZ', -216],
    ['Caribbean Monk Seal', 'Overexploited / disturbed', 0],
    ['SE Asian Dipterocarps', 'Rainforest clearance', 216],
  ];
  losses.forEach(([title, sub, lx]) => {
    E('rect', { x: lx - 102, y: 66, width: 204, height: 84, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.2 }, criG);
    T(criG, lx, 98, title, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(criG, lx, 126, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  });
  T(criG, 0, 186, 'Documented by IPBES & IUCN Red List assessments', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. HIPPO + Climate 6-tile Board ('hippo')
  const hipG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, hipG);
  T(hipG, 0, -184, 'ANTHROPOGENIC DRIVERS: HIPPO + CLIMATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hTiles = [
    ['H', 'Habitat Loss', 'Deforestation & fragmentation (#1 driver)', '#EF4444'],
    ['I', 'Invasive Species', 'Guam brown tree snake, cane toad', '#F59E0B'],
    ['P', 'Pollution', 'Plastics, pesticides, ocean acidification', '#A78BFA'],
    ['P', 'Population Growth', 'Expanding human land & resource demand', '#38BDF8'],
    ['O', 'Overexploitation', 'Overfishing, illegal wildlife trade, logging', '#F06A8A'],
    ['C', 'Climate Change', 'Marine heatwaves & coral bleaching', '#14B8A6'],
  ].map(([ltr, name, sub, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const tx = colIdx === 0 ? -170 : 170, ty = -102 + rowIdx * 106;
    const g = G(hipG); tr(g, tx, ty);
    E('rect', { x: -158, y: -42, width: 316, height: 86, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -146, y: -28, width: 48, height: 56, rx: 10, fill: col }, g);
    T(g, -122, 10, ltr, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -86, -8, name, { size: 18, weight: 800, fill: col });
    const ls = ibbioWrap(sub, 14.5, 232, FB, 700);
    ls.forEach((ln, k) => T(g, -86, 14 + k * 18, ln, { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB }));
    return g;
  });

  // 4. Showpiece 1: Plot A (Even, D=5.21) vs Plot B (Dominated, D=1.55) ('plotab')
  const abG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, abG);
  T(abG, 0, -184, 'SAME RICHNESS (S = 5, N = 100) — DIFFERENT EVENNESS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot A left (20,20,20,20,20)
  E('rect', { x: -332, y: -148, width: 316, height: 344, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, abG);
  T(abG, -174, -116, 'PLOT A: EVEN (D = 5.21)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -304, y1: 68, x2: -44, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, abG);
  const cols5 = ['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EC4899'];
  const barsA = [20, 20, 20, 20, 20].map((v, i) => {
    const bx = -292 + i * 48;
    const r = E('rect', { x: bx, y: 68, width: 32, height: 0, rx: 4, fill: cols5[i] }, abG);
    T(abG, bx + 16, 88, 'S' + (i + 1), { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(abG, bx + 16, 22, String(v), { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { r, h: v * 1.9 };
  });
  T(abG, -174, 124, 'Blight hits Sp 1 → **80% survives!**', { size: 17, weight: 800, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });
  T(abG, -174, 154, 'High resilience · Even canopy', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Plot B right (80,5,5,5,5)
  E('rect', { x: 16, y: -148, width: 316, height: 344, rx: 16, fill: 'rgba(239,68,68,0.08)', stroke: '#EF4444', 'stroke-width': 2.5 }, abG);
  T(abG, 174, -116, 'PLOT B: DOMINATED (D = 1.55)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: 44, y1: 68, x2: 304, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, abG);
  const barsB = [80, 5, 5, 5, 5].map((v, i) => {
    const bx = 56 + i * 48;
    const r = E('rect', { x: bx, y: 68, width: 32, height: 0, rx: 4, fill: i === 0 ? '#EF4444' : cols5[i] }, abG);
    T(abG, bx + 16, 88, 'S' + (i + 1), { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(abG, bx + 16, 68 - v * 1.9 - 8, String(v), { size: 15, weight: 800, anchor: 'middle', fill: i === 0 ? '#FCA5A5' : '#FFFFFF' });
    return { r, h: v * 1.9 };
  });
  T(abG, 174, 124, 'Blight hits Sp 1 → **80% WIPED OUT!**', { size: 17, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#EF4444', font: FB });
  T(abG, 174, 154, 'Low evenness · Vulnerable monoculture', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Simpson's Reciprocal Diversity Index Formula ('formula')
  const fmlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fmlG);
  T(fmlG, 0, -178, "SIMPSON'S RECIPROCAL DIVERSITY INDEX (D)", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -140, width: 580, height: 86, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, fmlG);
  T(fmlG, 0, -86, 'D = N(N − 1) ÷ Σ n(n − 1)', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Plot A & Plot B worked values
  E('rect', { x: -325, y: -32, width: 312, height: 118, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, fmlG);
  T(fmlG, -169, 2, 'PLOT A (20 × 5 species)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fmlG, -169, 32, 'Σ n(n−1) = 5 × 380 = 1,900', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(fmlG, -169, 64, 'D = 9,900 ÷ 1,900 = 5.21', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 13, y: -32, width: 312, height: 118, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, fmlG);
  T(fmlG, 169, 2, 'PLOT B (80, 5, 5, 5, 5)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fmlG, 169, 32, 'Σ n(n−1) = 6,320 + 80 = 6,400', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(fmlG, 169, 64, 'D = 9,900 ÷ 6,400 = 1.55', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  T(fmlG, 0, 134, 'N = total individuals · n = count of each species', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(fmlG, 0, 174, 'Sanity bound: **D ≥ 1 ALWAYS** (1 = monoculture; < 1 = inverted!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Showpiece 2: IB Paper 2 Tide-Pool Scratch Table (D = 4.24) ('tidepool')
  const tidG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, tidG);
  T(tidG, 0, -184, 'IB PAPER 2 WORKED TABLE — ROCKY TIDE POOL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table header
  E('rect', { x: -325, y: -152, width: 650, height: 38, rx: 8, fill: 'rgba(56,189,248,0.22)' }, tidG);
  T(tidG, -295, -126, 'Species', { size: 18, weight: 800, fill: '#BAE6FD' });
  T(tidG, -40, -126, 'n', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(tidG, 95, -126, 'n − 1', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(tidG, 240, -126, 'n(n − 1)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tRows = [
    ['Limpets', '12', '11', '132'],
    ['Barnacles', '10', '9', '90'],
    ['Periwinkles', '8', '7', '56'],
    ['Sea anemones', '10', '9', '90'],
  ].map(([sp, n, nm1, prod], i) => {
    const r = G(tidG), ry = -84 + i * 44;
    E('rect', { x: -325, y: ry - 22, width: 650, height: 38, rx: 7, fill: i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)' }, r);
    T(r, -295, ry + 4, sp, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    T(r, -40, ry + 4, n, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 95, ry + 4, nm1, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(r, 240, ry + 4, prod, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return r;
  });

  // Totals & final result
  const tTot = G(tidG);
  E('rect', { x: -325, y: 84, width: 650, height: 42, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, tTot);
  T(tTot, -295, 111, 'TOTALS', { size: 18, weight: 800, fill: '#FFE45C' });
  T(tTot, -40, 111, 'N = 40', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tTot, 95, 111, 'N(N−1) = 1,560', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(tTot, 240, 111, 'Σ = 368', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tAns = G(tidG);
  E('rect', { x: -260, y: 142, width: 520, height: 64, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, tAns);
  T(tAns, 0, 183, 'D = 1,560 ÷ 368 = 4.24   ✓ (≥ 1!)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('crisis') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('hippo') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('plotab') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tidepool') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(levG, at('levels') + 0.06, end('levels') + 0.2, 780, 385);
  d.pop(criG, at('crisis') + 0.06, end('crisis') + 0.2, 780, 385);
  d.pop(hipG, at('hippo') + 0.06, end('hippo') + 0.2, 780, 385);
  d.pop(abG, at('plotab') + 0.06, end('plotab') + 0.2, 780, 385);
  d.pop(fmlG, at('formula') + 0.06, end('formula') + 0.2, 780, 385);
  d.pop(tidG, at('tidepool') + 0.06, end('tidepool') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('levels') && t <= end('levels') + 0.3) {
      op(r1, P(t, at('levels') + 0.2, 0.5, easeOut));
      op(r2, P(t, at('levels') + 1.0, 0.5, easeOut));
      op(r3, P(t, at('levels') + 2.0, 0.5, easeOut));
    }
    if (t >= at('crisis') && t <= end('crisis') + 0.3) {
      const p = P(t, at('crisis') + 0.3, 2.0, easeOut);
      cCurve.setAttribute('stroke-dashoffset', (1 - p).toFixed(3));
      op(redDrop, p > 0.85 ? 1 : 0);
      attr(redDrop, 'r', 8 + 3 * wave(t, 0.8));
    }
    if (t >= at('hippo') && t <= end('hippo') + 0.3) {
      hTiles.forEach((g, i) => op(g, P(t, at('hippo') + 0.2 + i * 0.6, 0.45, pop)));
    }
    if (t >= at('plotab') && t <= end('plotab') + 0.3) {
      const p = P(t, at('plotab') + 0.3, 1.2, easeOut);
      barsA.forEach(({ r, h }) => { attr(r, 'y', 68 - h * p); attr(r, 'height', h * p); });
      barsB.forEach(({ r, h }, i) => {
        const hh = h * p;
        attr(r, 'y', 68 - hh); attr(r, 'height', hh);
        if (i === 0) r.style.opacity = (0.65 + 0.35 * wave(t, 0.8)).toFixed(3);
      });
    }
    if (t >= at('tidepool') && t <= end('tidepool') + 0.3) {
      tRows.forEach((r, i) => op(r, P(t, at('tidepool') + 0.25 + i * 0.55, 0.4, linear)));
      op(tTot, P(t, at('tidepool') + 2.6, 0.5, linear));
      op(tAns, P(t, at('tidepool') + 3.4, 0.5, pop));
    }
  };
});
