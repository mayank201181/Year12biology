/* Scene 4: B2.2 Organelles & compartmentalization (SL + HL).
   Covers NMC double-membrane trio (Nucleus, Mitochondrion cristae/intermembrane space, Chloroplast grana/stroma),
   free vs rER-bound 80S ribosomes + sER + Golgi + pancreatic acinar secretory pathway, lysosomes (pH 5 vs 7 ->
   100x [H+] via V-type H+ pumps) & 4 HL compartmentalization benefits, [HL] separated eukaryotic transcription/splicing
   vs prokaryotic coupling, and [HL] clathrin-coated vesicle endocytosis (LDL). */
scene('organelles', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('niche'); d.who('atp'); d.who('codon'); d.who('nina');

  // 1. NMC Double-Membrane Organelles ('nmc')
  const nmcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, nmcG);
  T(nmcG, 0, -184, 'DOUBLE-MEMBRANE TRIO: NMC (NUCLEUS · MITO · CHLORO)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    [-218, 'NUCLEUS', '#A78BFA', 'Double envelope + pores', 'Controls mRNA/factors', 'Vesicles in mitosis'],
    [0, 'MITOCHONDRION', '#FF9466', 'Cristae → high SA (ETC)', 'Tiny space → steep H⁺', 'Matrix: DNA + 70S'],
    [218, 'CHLOROPLAST', '#5BD27A', 'Grana/thylakoids (light)', 'Tiny lumen → H⁺ build', 'Stroma: RuBisCO/Calvin'],
  ];
  cols.forEach(([cx, title, col, l1, l2, l3], i) => {
    E('rect', { x: cx - 102, y: -146, width: 204, height: 282, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, nmcG);
    T(nmcG, cx, -114, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    if (i === 0) {
      E('circle', { cx, cy: -42, r: 44, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 4, 'stroke-dasharray': '14 6' }, nmcG);
      E('circle', { cx, cy: -42, r: 36, fill: 'none', stroke: '#C4B5FD', 'stroke-width': 2, 'stroke-dasharray': '10 6' }, nmcG);
      E('circle', { cx: cx - 8, cy: -44, r: 14, fill: '#A78BFA', opacity: 0.7 }, nmcG);
    } else if (i === 1) {
      const m = mitochondrion(nmcG, 134, 66, { glow: true }); tr(m, cx, -42);
    } else {
      const ch = chloroplast(nmcG, 138, 68); tr(ch, cx, -42);
    }
    T(nmcG, cx, 36, l1, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(nmcG, cx, 64, l2, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(nmcG, cx, 92, l3, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
  });
  E('rect', { x: -326, y: 154, width: 652, height: 52, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2 }, nmcG);
  T(nmcG, 0, 186, 'Single-membrane: **ER, Golgi, lysosomes, vesicles**   |   No membrane: **ribosomes**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Secretory Pathway (Pancreatic Acinar Cell) ('secretory')
  const secG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, secG);
  T(secG, 0, -184, 'SECRETORY PATHWAY: PANCREATIC ACINAR CELL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flow boxes across top
  const stops = [
    [-264, -68, 'Nucleus', 'mRNA exit', '#A78BFA'],
    [-112, -68, 'Rough ER', '80S bound', '#38BDF8'],
    [48, -68, 'Golgi', 'cis → trans', '#F5B731'],
    [206, -68, 'Vesicle', 'Exocytosis', '#34D399'],
  ];
  stops.forEach(([x, y, t1, t2, col], idx) => {
    E('rect', { x: x - 64, y: y - 44, width: 128, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, secG);
    T(secG, x, y - 6, t1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(secG, x, y + 22, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (idx < stops.length - 1) arrow(secG, x + 66, y, stops[idx + 1][0] - 66, y, { color: '#FFE45C', width: 3.5 });
  });
  // Animated moving cargo dot tracing the secretory route
  const cargo = E('circle', { cx: -264, cy: -120, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, secG);
  // Bottom comparison cards: Free 80S vs Smooth ER + Mitochondria
  E('rect', { x: -326, y: 12, width: 314, height: 174, rx: 14, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, secG);
  T(secG, -169, 46, 'FREE vs BOUND 80S', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(secG, -169, 80, '**Free 80S:** cytosolic proteins', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(secG, -169, 104, '(e.g. glycolytic enzymes)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(secG, -169, 136, '**rER 80S:** secreted, membrane', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(secG, -169, 160, '& lysosomal proteins', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: 12, width: 314, height: 174, rx: 14, fill: 'rgba(245,183,49,0.09)', stroke: '#F5B731', 'stroke-width': 2.5 }, secG);
  T(secG, 169, 46, 'SMOOTH ER & MITOCHONDRIA', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(secG, 169, 80, '**sER:** phospholipids, steroids,', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F5B731', font: FB });
  T(secG, 169, 104, 'liver drug detox & Ca²⁺ storage', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(secG, 169, 136, '**Mitochondria** fuel vesicle', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(secG, 169, 160, 'transport & ATP exocytosis!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Lysosomes & [HL] Quantitative pH Gradient ('lyso')
  const lysG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, lysG);
  T(lysG, 0, -184, 'LYSOSOMES & [HL] COMPARTMENTALIZATION MATH', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Acidic lysosome + proton pumps
  E('rect', { x: -328, y: -146, width: 320, height: 332, rx: 16, fill: 'rgba(239,68,68,0.08)', stroke: '#F87171', 'stroke-width': 2.5 }, lysG);
  T(lysG, -168, -114, 'CYTOSOL pH ~7.0–7.2', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const lysBall = G(lysG); tr(lysBall, -168, -4);
  E('circle', { r: 74, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 4 }, lysBall);
  T(lysBall, 0, -14, 'LYSOSOME', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lysBall, 0, 14, 'pH ~5.0', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lysBall, 0, 38, 'Acid hydrolases', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const pPump = arrow(lysG, -296, -4, -242, -4, { color: '#FFE45C', width: 5 });
  T(lysG, -280, -24, 'H⁺ (ATP)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lysG, -168, 108, '7.0 − 5.0 = **2.0 pH units**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(lysG, -168, 136, '10² = **100× higher [H⁺]**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(lysG, -168, 164, 'Pumped by V-type H⁺-ATPases', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: 4 HL Compartmentalization Benefits
  E('rect', { x: 14, y: -146, width: 314, height: 332, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#34D399', 'stroke-width': 2.5 }, lysG);
  T(lysG, 171, -114, '[HL] 4 BIG ADVANTAGES', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    '1. **Concentrates** enzymes & substrates',
    '2. **Isolates** conflicting pH & H⁺ gradients',
    '3. **Sequesters** lytic/toxic hydrolases',
    '4. **Vast internal surfaces** (cristae/rER)',
  ].forEach((ln, i) => {
    E('rect', { x: 28, y: -82 + i * 64, width: 286, height: 50, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#34D399', 'stroke-width': 1.8 }, lysG);
    T(lysG, 42, -51 + i * 64, ln, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });

  // 4. [HL] Separated Transcription & Splicing ('splicing')
  const splG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, splG);
  T(splG, 0, -184, '[HL] SEPARATED TRANSCRIPTION & mRNA SPLICING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: Prokaryote coupled
  E('rect', { x: -326, y: -146, width: 652, height: 100, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#F87171', 'stroke-width': 2.5 }, splG);
  T(splG, -304, -114, 'PROKARYOTE (no nucleus): COUPLED AT ONCE', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(splG, -304, -84, '70S ribosomes translate mRNA while RNA polymerase still transcribes\n— leaving ZERO window for pre-mRNA splicing!', { size: 15, weight: 700, fill: '#F8FAFC', lh: 22, font: FB });

  // Bottom: Eukaryote separated + animated intron removal
  E('rect', { x: -326, y: -28, width: 652, height: 220, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, splG);
  T(splG, -304, 2, 'EUKARYOTE (nuclear envelope separates transcription & translation):', { size: 15.5, weight: 800, fill: '#C4B5FD' });
  // Pre-mRNA bar: Exon1 - Intron - Exon2 - Intron - Exon3
  const ex1 = E('rect', { x: -304, y: 24, width: 90, height: 32, rx: 6, fill: '#34D399' }, splG);
  const in1 = E('rect', { x: -210, y: 24, width: 76, height: 32, rx: 6, fill: '#EF4444' }, splG);
  const ex2 = E('rect', { x: -130, y: 24, width: 90, height: 32, rx: 6, fill: '#38BDF8' }, splG);
  const in2 = E('rect', { x: -36, y: 24, width: 76, height: 32, rx: 6, fill: '#EF4444' }, splG);
  const ex3 = E('rect', { x: 44, y: 24, width: 90, height: 32, rx: 6, fill: '#F5B731' }, splG);
  T(splG, -259, 46, 'Exon 1', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(splG, -172, 46, 'Intron', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(splG, -85, 46, 'Exon 2', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(splG, 2, 46, 'Intron', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(splG, 89, 46, 'Exon 3', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(splG, 224, 46, 'pre-mRNA', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Spliced mature mRNA row
  const matG = G(splG); tr(matG, 0, 108);
  E('rect', { x: -304, y: -16, width: 62, height: 32, rx: 6, fill: '#A78BFA' }, matG);
  T(matG, -273, 6, "5' cap", { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -238, y: -16, width: 88, height: 32, rx: 6, fill: '#34D399' }, matG);
  T(matG, -194, 6, 'Exon 1', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: -146, y: -16, width: 88, height: 32, rx: 6, fill: '#38BDF8' }, matG);
  T(matG, -102, 6, 'Exon 2', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: -54, y: -16, width: 88, height: 32, rx: 6, fill: '#F5B731' }, matG);
  T(matG, -10, 6, 'Exon 3', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: 38, y: -16, width: 92, height: 32, rx: 6, fill: '#A78BFA' }, matG);
  T(matG, 84, 6, 'poly-A tail', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(matG, 226, 6, '→ 80S ribosome', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(splG, 0, 166, '**Alternative exon splicing** lets 1 gene encode multiple protein isoforms!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. [HL] Clathrin-Coated Vesicles ('clathrin')
  const claG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, claG);
  T(claG, 0, -184, '[HL] CLATHRIN-COATED VESICLE ENDOCYTOSIS (LDL)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSteps = [
    [-218, '1. COATED PIT', '#38BDF8', 'LDL binds receptors;\nclathrin bends bilayer'],
    [0, '2. VESICLE BUDS', '#A78BFA', 'Geodesic clathrin\ncage pinches off'],
    [218, '3. UNCOAT & FUSE', '#34D399', 'Clathrin recycles;\nbare vesicle → endosome'],
  ];
  cSteps.forEach(([cx, title, col, note], i) => {
    E('rect', { x: cx - 102, y: -146, width: 204, height: 282, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, claG);
    T(claG, cx, -114, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    if (i === 0) {
      E('path', { d: `M${cx - 78},-48 L${cx - 32},-48 C${cx - 24},-48 ${cx - 26},14 ${cx},14 C${cx + 26},14 ${cx + 24},-48 ${cx + 32},-48 L${cx + 78},-48`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, claG);
      E('path', { d: `M${cx - 34},-4 C${cx - 18},28 ${cx + 18},28 ${cx + 34},-4`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '7 5' }, claG);
      E('circle', { cx, cy: -16, r: 12, fill: '#F59E0B' }, claG);
    } else if (i === 1) {
      E('line', { x1: cx - 78, y1: -56, x2: cx + 78, y2: -56, stroke: '#38BDF8', 'stroke-width': 4 }, claG);
      E('circle', { cx, cy: 2, r: 32, fill: 'rgba(167,139,250,0.2)', stroke: '#38BDF8', 'stroke-width': 4 }, claG);
      E('circle', { cx, cy: 2, r: 40, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '9 6' }, claG);
      E('circle', { cx, cy: 2, r: 12, fill: '#F59E0B' }, claG);
    } else {
      E('circle', { cx, cy: -8, r: 30, fill: 'rgba(52,211,153,0.22)', stroke: '#34D399', 'stroke-width': 4 }, claG);
      E('circle', { cx, cy: -8, r: 12, fill: '#F59E0B' }, claG);
      T(claG, cx, -54, 'Clathrin recycles ↑', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    }
    T(claG, cx, 78, note, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 21, font: FB });
  });
  T(claG, 0, 178, 'Adaptor mutations block LDL uptake → **familial hypercholesterolaemia**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('secretory') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lyso') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('splicing') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('clathrin') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(nmcG, at('nmc') + 0.06, end('nmc') + 0.2, 780, 385);
  d.pop(secG, at('secretory') + 0.06, end('secretory') + 0.2, 780, 385);
  d.pop(lysG, at('lyso') + 0.06, end('lyso') + 0.2, 780, 385);
  d.pop(splG, at('splicing') + 0.06, end('splicing') + 0.2, 780, 385);
  d.pop(claG, at('clathrin') + 0.06, end('clathrin') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('secretory') && t <= end('secretory') + 0.3) {
      const p = ((t - at('secretory')) * 0.22) % 1;
      attr(cargo, 'cx', lerp(-264, 206, p));
    }
    if (t >= at('lyso') && t <= end('lyso') + 0.3) {
      pPump.set(0.35 + 0.65 * wave(t, 1.3));
    }
    if (t >= at('splicing') && t <= end('splicing') + 0.3) {
      const fade = 1 - 0.65 * P(t, mid('splicing', 0.35), 0.7, ease);
      op(in1, fade); op(in2, fade);
      op(matG, P(t, mid('splicing', 0.45), 0.5, easeOut));
    }
  };
});
