/* Scene 2: B1.2 Amino acids & protein folding (SL + HL).
   Covers amino acid monomer + animated peptide bond condensation (20^n, proteome), mature insulin stoichiometry
   (21+30 aa -> 20+29 = 49 peptide bonds + 49 H2O, 85-glucose amylose -> 84 H2O), denaturation (3D unfolds,
   peptide bonds intact), [HL] 1° & 2° (backbone H-bonds), [HL] 3° (4 R-group bonds) & 4° (haemoglobin/collagen),
   and [HL] globular vs fibrous protein comparison. */
scene('proteins', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('codon'); d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('niche');

  // 1. Showpiece: Peptide Bond Condensation ('amino')
  const aaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, aaG);
  T(aaG, 0, -184, 'AMINO ACIDS & PEPTIDE BOND CONDENSATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Reactants row
  const aa1 = G(aaG); tr(aa1, -172, -88);
  E('rect', { x: -146, y: -44, width: 292, height: 88, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, aa1);
  T(aa1, 0, -14, 'Amino Acid 1 (α-carbon)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(aa1, 0, 22, 'H₂N − CH(R₁) − CO**−OH**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  const aa2 = G(aaG); tr(aa2, 172, -88);
  E('rect', { x: -146, y: -44, width: 292, height: 88, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, aa2);
  T(aa2, 0, -14, 'Amino Acid 2 (α-carbon)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(aa2, 0, 22, '**H−**NH − CH(R₂) − COOH', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  const pArr = arrow(aaG, 0, -34, 0, 32, { color: '#FFE45C', width: 5 });
  T(aaG, 20, 6, 'Condensation (−H₂O)', { size: 17.5, weight: 800, fill: '#38BDF8', font: FB });

  // Product dipeptide + water
  const dip = G(aaG); tr(dip, -58, 84);
  E('rect', { x: -264, y: -40, width: 528, height: 80, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, dip);
  T(dip, 0, -10, 'DIPEPTIDE (Covalent Peptide Bond)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(dip, 0, 22, 'H₂N − CH(R₁) − **CO−NH** − CH(R₂) − COOH', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const watDrop = G(aaG); tr(watDrop, 268, 84);
  E('rect', { x: -52, y: -32, width: 104, height: 64, rx: 14, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2.5 }, watDrop);
  T(watDrop, 0, 8, '+ H₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  T(aaG, 0, 168, '20 amino acids → **20ⁿ** possible sequences · Full expressed set = **proteome**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(aaG, 0, 198, 'Essential amino acids come from diet (e.g. complementary legumes + grains)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Mature Insulin Stoichiometry ('insulin')
  const insG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, insG);
  T(insG, 0, -184, 'WORKED STOICHIOMETRY: HUMAN INSULIN (2 CHAINS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chain A
  E('rect', { x: -320, y: -140, width: 640, height: 62, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, insG);
  T(insG, -296, -102, 'Chain A:  21 amino acids  →  21 − 1 = **20 peptide bonds**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  // Disulfide bridges between chains
  [-150, 150].forEach(x => {
    E('line', { x1: x, y1: -78, x2: x, y2: -32, stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-dasharray': '7 4' }, insG);
  });
  const dsChip = chip(insG, '−S−S− Disulfide bridges (R-group, NOT peptide!)', { size: 16, fill: '#78350F', stroke: '#F5B731', sw: 2, color: '#FFE45C' });
  tr(dsChip, 0, -55);
  // Chain B
  E('rect', { x: -320, y: -32, width: 640, height: 62, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, insG);
  T(insG, -296, 6, 'Chain B:  30 amino acids  →  30 − 1 = **29 peptide bonds**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Total box
  const insTot = G(insG); tr(insTot, 0, 92);
  E('rect', { x: -320, y: -36, width: 640, height: 74, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, insTot);
  T(insTot, 0, -4, 'TOTAL = 20 + 29 = **49 peptide bonds**  &  **49 H₂O released**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(insTot, 0, 24, 'General rule for c separate linear chains:  bonds = **n − c**  (51 − 2 = 49)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#D1FAE5', boldFill: '#56D69B', font: FB });
  T(insG, 0, 178, 'Bonus check: 85-glucose unbranched amylose → **85 − 1 = 84 H₂O released**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 3. Denaturation Animation ('denat')
  const denG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, denG);
  T(denG, 0, -184, 'DENATURATION: 3D SHAPE LOST · PEPTIDE BONDS INTACT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Native folded globular protein
  E('rect', { x: -328, y: -144, width: 240, height: 248, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, denG);
  T(denG, -208, -112, 'NATIVE 3D SHAPE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-266,-44 C-266,-86 -164,-84 -162,-32 C-160,18 -254,18 -250,52 C-246,84 -154,76 -150,24', fill: 'none', stroke: '#56D69B', 'stroke-width': 9, 'stroke-linecap': 'round' }, denG);
  E('line', { x1: -232, y1: -56, x2: -206, y2: -14, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, denG);
  E('line', { x1: -182, y1: 12, x2: -214, y2: 46, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, denG);
  T(denG, -208, 86, 'Active site functional', { size: 15.5, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });

  // Center: Heat / Extreme pH arrow + thermometer
  const dThm = thermometer(denG, 114, '#FF6B6B'); tr(dThm, -26, 36);
  const dHeat = heatWaves(denG, { n: 2, h: 52, color: '#FF8A3D' }); tr(dHeat, 28, 12);
  T(denG, 0, -108, 'Extreme Heat\nor Extreme pH', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 22 });

  // Right: Unfolded chain with glowing intact peptide beads
  E('rect', { x: 88, y: -144, width: 240, height: 248, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, denG);
  T(denG, 208, -112, 'DENATURED CHAIN', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const unChain = E('path', { d: 'M116,-30 Q148,-70 180,-24 T244,-10 T302,-32', fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, denG);
  for (let i = 0; i < 6; i++) E('circle', { cx: 124 + i * 34, cy: -30 + Math.sin(i * 1.4) * 18, r: 8, fill: ball('#F5B731', '#B45309') }, denG);
  T(denG, 208, 34, 'Weak H / ionic /', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(denG, 208, 56, 'hydrophobic BROKEN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(denG, 208, 86, 'Peptide bonds INTACT!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const denFoot = chip(denG, 'Only HYDROLYSIS breaks covalent peptide bonds — NEVER denaturation!', { size: 16.5, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(denFoot, 0, 162);

  // 4. [HL] 1° & 2° Protein Structure ('levels12')
  const l12G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, l12G);
  T(l12G, 0, -184, '[HL] PRIMARY (1°) & SECONDARY (2°) PROTEIN STRUCTURE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: 1° beads
  E('rect', { x: -326, y: -146, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, l12G);
  T(l12G, -306, -114, '1° PRIMARY: DNA-encoded linear sequence (covalent peptide bonds)', { size: 17.5, weight: 800, fill: '#7DD3FC', font: FB });
  const cols = ['#F59E0B', '#38BDF8', '#34D399', '#A78BFA', '#F472B6', '#FB7185', '#60A5FA', '#FACC15'];
  const lbls = ['Gly', 'Ala', 'Val', 'Cys', 'Ser', 'Lys', 'Glu', 'Pro'];
  for (let i = 0; i < 8; i++) {
    const x = -270 + i * 76;
    if (i < 7) E('line', { x1: x + 22, y1: -66, x2: x + 54, y2: -66, stroke: '#FFFFFF', 'stroke-width': 4 }, l12G);
    E('circle', { cx: x, cy: -66, r: 21, fill: cols[i], stroke: '#0F172A', 'stroke-width': 2.5 }, l12G);
    T(l12G, x, -60, lbls[i], { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  }
  // Bottom: 2° α-helix & β-pleated sheet
  E('rect', { x: -326, y: -14, width: 316, height: 198, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, l12G);
  T(l12G, -168, 20, '2° α-HELIX', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const hel = E('path', { d: 'M-276,78 Q-246,34 -216,78 T-156,78 T-96,78 T-52,78', fill: 'none', stroke: '#A78BFA', 'stroke-width': 8, 'stroke-linecap': 'round' }, l12G);
  [-234, -174, -114].forEach(x => E('line', { x1: x, y1: 58, x2: x + 36, y2: 58, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, l12G));
  T(l12G, -168, 128, 'Coiled ribbon + dashed', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(l12G, -168, 152, 'backbone C=O···H–N bonds', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: 10, y: -14, width: 316, height: 198, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, l12G);
  T(l12G, 168, 20, '2° β-PLEATED SHEET', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M46,60 L96,46 L146,60 L196,46 L246,60 L288,46', fill: 'none', stroke: '#34D399', 'stroke-width': 6 }, l12G);
  E('path', { d: 'M46,96 L96,82 L146,96 L196,82 L246,96 L288,82', fill: 'none', stroke: '#34D399', 'stroke-width': 6 }, l12G);
  [96, 146, 196, 246].forEach(x => E('line', { x1: x, y1: 56, x2: x, y2: 88, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '4 4' }, l12G));
  T(l12G, 168, 132, 'Strictly **BACKBONE** H-bonds', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(l12G, 168, 156, '(ZERO R-group involvement!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. [HL] 3° & 4° Protein Structure ('levels34')
  const l34G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, l34G);
  T(l34G, 0, -184, '[HL] TERTIARY (3° R-GROUPS) & QUATERNARY (4° SUBUNITS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: 3° four R-group bonds
  E('rect', { x: -328, y: -146, width: 324, height: 332, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#F5B731', 'stroke-width': 2.5 }, l34G);
  T(l34G, -166, -112, '3° TERTIARY (1 CHAIN)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rBonds = [
    ['Hydrogen bonds', 'between polar R-groups', '#38BDF8'],
    ['Ionic bonds', 'between + and − R-groups', '#F472B6'],
    ['Disulfide bridges', 'covalent −S−S− (cysteine)', '#F5B731'],
    ['Hydrophobic core', 'non-polar R-groups inward', '#34D399'],
  ];
  rBonds.forEach(([k, v, c], i) => {
    const y = -68 + i * 62;
    E('rect', { x: -310, y: y - 20, width: 288, height: 48, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: c, 'stroke-width': 2 }, l34G);
    T(l34G, -298, y - 1, k, { size: 15.5, weight: 800, fill: c });
    T(l34G, -298, y + 19, v, { size: 14, weight: 700, fill: '#E2E8F0', font: FB });
  });

  // Right: 4° Haemoglobin + Collagen
  E('rect', { x: 10, y: -146, width: 318, height: 332, rx: 16, fill: 'rgba(239,68,68,0.08)', stroke: '#F87171', 'stroke-width': 2.5 }, l34G);
  T(l34G, 169, -112, '4° QUATERNARY (2+ CHAINS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const hb = G(l34G); tr(hb, 169, -10);
  [[-42, -30, '#38BDF8', 'α₁'], [42, -30, '#60A5FA', 'α₂'], [-42, 34, '#34D399', 'β₁'], [42, 34, '#10B981', 'β₂']].forEach(([x, y, col, lbl]) => {
    E('circle', { cx: x, cy: y, r: 30, fill: col, opacity: 0.85, stroke: '#FFFFFF', 'stroke-width': 2 }, hb);
    E('circle', { cx: x + 12, cy: y - 10, r: 9, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, hb);
    T(hb, x - 4, y + 8, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  T(l34G, 169, 86, '**Haemoglobin:** 2α + 2β + **4 Fe²⁺ haem**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(l34G, 169, 118, '**Collagen:** 3 left-handed helices', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(l34G, 169, 142, 'wound into a right-handed rope', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. [HL] Globular vs Fibrous Comparison ('globfib')
  const gfG = ibbioCompare(d.fg,
    { title: 'GLOBULAR [HL]', col: '#38BDF8',
      body: '• **Shape:** compact, rounded\n• **Surface:** outer hydrophilic R-groups → **water-soluble**\n• **Roles:** metabolic, transport, signalling (**insulin**, **haemoglobin**, enzymes)\n• **Stability:** sensitive to heat/pH' },
    { title: 'FIBROUS [HL]', col: '#56D69B',
      body: '• **Shape:** elongated, repetitive (**Gly–X–Y** in collagen)\n• **Surface:** exposed non-polar R-groups → **insoluble**\n• **Roles:** high tensile strength structural ropes (**collagen**, keratin)' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('insulin') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('denat') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('levels12') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('levels34') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('globfib') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(aaG, at('amino') + 0.06, end('amino') + 0.2, 780, 385);
  d.pop(insG, at('insulin') + 0.06, end('insulin') + 0.2, 780, 385);
  d.pop(denG, at('denat') + 0.06, end('denat') + 0.2, 780, 385);
  d.pop(l12G, at('levels12') + 0.06, end('levels12') + 0.2, 780, 385);
  d.pop(l34G, at('levels34') + 0.06, end('levels34') + 0.2, 780, 385);
  d.pop(gfG, at('globfib') + 0.06, end('globfib') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('amino') && t <= end('amino') + 0.3) {
      pArr.set(P(t, at('amino') + 0.5, 0.7, easeOut));
      op(dip, P(t, at('amino') + 1.0, 0.5, easeOut));
      op(watDrop, P(t, at('amino') + 1.2, 0.5, easeOut));
    }
    if (t >= at('insulin') && t <= end('insulin') + 0.3) {
      op(insTot, P(t, mid('insulin', 0.38), 0.45, easeOut));
    }
    if (t >= at('denat') && t <= end('denat') + 0.3) {
      dHeat.upd(t);
      dThm.set(0.3 + 0.65 * P(t, at('denat') + 0.3, 1.8, easeOut));
    }
    if (t >= at('levels34') && t <= end('levels34') + 0.3) {
      tr(hb, 169, -10, 1 + 0.03 * Math.sin(t * 2.4));
    }
  };
});
