/* Scene 2: D1.2 Transcription & translation (SL + HL).
   Covers Replication vs Transcription vs Translation matrix, Antisense vs Sense strand alignment,
   Antisense->mRNA->4 AA worked example, showpiece animated Ribosome (A, P, E sites + tRNA + Met-Glu-Pro-Lys),
   Genetic Code 4 properties, [HL] Eukaryotic intron splicing & alternative splicing, and
   [HL] Polysomes, preproinsulin->active insulin & ubiquitin-proteasome recycling. */
scene('synthesis', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('codon'); d.who('nina'); d.who('atp'); d.who('niche');

  // 1. Replication vs Transcription vs Translation Matrix ('matrix')
  const matG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, matG);
  T(matG, 0, -184, 'REPLICATION vs TRANSCRIPTION vs TRANSLATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    { x: -225, title: 'REPLICATION', col: '#38BDF8', rows: ['Both DNA strands', 'DNA polymerase', '2 dsDNA helices', 'Nucleus'] },
    { x: 0, title: 'TRANSCRIPTION', col: '#A78BFA', rows: ['Antisense 3′→5′', 'RNA polymerase', 'ss mRNA (U for T)', 'Nucleus'] },
    { x: 225, title: 'TRANSLATION', col: '#34D399', rows: ['Mature mRNA 5′→3′', 'Ribosome + tRNA', 'Polypeptide chain', 'Cytoplasm / rER'] },
  ];
  const matCols = cols.map(c => {
    const cg = G(matG);
    E('rect', { x: c.x - 104, y: -146, width: 208, height: 344, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, c.x, -110, c.title, { size: 18, weight: 800, anchor: 'middle', fill: c.col });
    const headers = ['TEMPLATE', 'ENZYME / COMPLEX', 'PRODUCT', 'LOCATION'];
    c.rows.forEach((txt, i) => {
      const y = -58 + i * 68;
      T(cg, c.x, y - 14, headers[i], { size: 12.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
      T(cg, c.x, y + 12, txt, { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    });
    return cg;
  });

  // 2. Antisense vs Sense vs mRNA Alignment ('strands')
  const strG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, strG);
  T(strG, 0, -172, 'ANTISENSE (TEMPLATE) vs SENSE (CODING) STRAND', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const strandRow = (y, tag, seq, col, note) => {
    E('rect', { x: -325, y: y - 34, width: 650, height: 68, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, strG);
    T(strG, -305, y + 6, tag, { size: 17, weight: 800, fill: col });
    T(strG, -88, y + 7, seq, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(strG, 308, y + 6, note, { size: 15.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  };
  strandRow(-92, 'ANTISENSE', "3'-T A C - C T C-5'", '#38BDF8', 'Template read 3′→5′');
  strandRow(8, 'mRNA', "5'-A U G - G A G-3'", '#34D399', 'Built 5′→3′ (U not T!)');
  strandRow(108, 'SENSE DNA', "5'-A T G - G A G-3'", '#F5B731', 'Same as mRNA (T for U)');
  T(strG, 0, 178, 'Base pairing from antisense: **A→U · T→A · C→G · G→C**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Worked Example: 5 codons -> 4 amino acids ('worked')
  const wrkG = ibbioSteps(d.fg, 'WORKED EXAMPLE: TRANSCRIBE & COUNT AMINO ACIDS', [
    ['ANTISENSE', "Template: **3'-TAC-CTC-GGA-TTT-ATT-5'**"],
    ['mRNA', "Complement: **5'-AUG-GAG-CCU-AAA-UAA-3'**"],
    ['SENSE DNA', "Swap U→T: **5'-ATG-GAG-CCT-AAA-TAA-3'**"],
    ['STOP RULE', '**UAA** = STOP (release factor, 0 amino acids)'],
    ['RESULT', '5 − 1 = **4 amino acids** (Met–Glu–Pro–Lys)'],
  ], { w: 720, stroke: IBBIO.emerald });

  // 4. Showpiece: Animated Ribosome Translation (A, P, E sites) ('ribosome')
  const ribG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, ribG);
  T(ribG, 0, -190, 'RIBOSOME TRANSLATION (5′ → 3′ ALONG mRNA)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ribosome large & small subunits
  const ribBody = G(ribG);
  E('ellipse', { cx: 0, cy: -14, rx: 196, ry: 96, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, ribBody);
  E('ellipse', { cx: 0, cy: 86, rx: 162, ry: 42, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, ribBody);
  // E, P, A sites
  [[-108, 'E', '#94A3B8', 'Exit'], [0, 'P', '#F5B731', 'Peptidyl'], [108, 'A', '#34D399', 'Aminoacyl']].forEach(([sx, ltr, col, nm]) => {
    E('rect', { x: sx - 42, y: -64, width: 84, height: 92, rx: 12, fill: 'rgba(15,23,42,0.86)', stroke: col, 'stroke-width': 3 }, ribBody);
    T(ribBody, sx, -38, ltr, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(ribBody, sx, -16, nm, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  // Growing polypeptide beads above P site
  const polyChain = G(ribBody);
  [[-64, -124, 'Met', '#F59E0B'], [0, -104, 'Glu', '#34D399']].forEach(([cx, cy, aa, col]) => {
    E('circle', { cx, cy, r: 21, fill: ball(col, '#0F172A'), stroke: '#FFFFFF', 'stroke-width': 2 }, polyChain);
    T(polyChain, cx, cy + 6, aa, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('line', { x1: -43, y1: -117, x2: -20, y2: -110, stroke: '#FFE45C', 'stroke-width': 4 }, polyChain);
  // Incoming A-site amino acid
  const aaIn = G(ribBody);
  E('circle', { cx: 108, cy: -102, r: 21, fill: ball('#A78BFA', '#5B21B6'), stroke: '#FFFFFF', 'stroke-width': 2 }, aaIn);
  T(aaIn, 108, -96, 'Pro', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Anticodons inside P and A
  T(ribBody, 0, 14, 'CUC', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ribBody, 108, 14, 'GGA', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // mRNA strand running through ribosome
  E('line', { x1: -315, y1: 58, x2: 315, y2: 58, stroke: '#14B8A6', 'stroke-width': 8, 'stroke-linecap': 'round' }, ribG);
  T(ribG, -325, 42, "5'", { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(ribG, 315, 42, "3' mRNA", { size: 17, weight: 800, anchor: 'end', fill: '#5EEAD4' });
  [[-108, 'AUG'], [0, 'GAG'], [108, 'CCU'], [216, 'AAA']].forEach(([cx, cd]) => {
    E('rect', { x: cx - 34, y: 42, width: 68, height: 32, rx: 8, fill: '#0F172A', stroke: '#5EEAD4', 'stroke-width': 2 }, ribG);
    T(ribG, cx, 64, cd, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(ribG, 0, 152, '**Peptidyl transferase** (catalytic rRNA) links peptide bonds · **5′→3′**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(ribG, 0, 186, '[HL] ATP-dependent **tRNA-activating enzymes** charge 3′ CCA ends', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B', font: FB });

  // 5. Genetic Code 4 Properties ('code')
  const codeG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, codeG);
  T(codeG, 0, -172, 'FOUR PROPERTIES OF THE GENETIC CODE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const props = [
    [-168, -68, 'TRIPLET', '#38BDF8', '3 mRNA bases = 1 codon\n(4³ = 64 possible codons)'],
    [168, -68, 'UNIVERSAL', '#34D399', 'Nearly identical across life\n(human insulin in bacteria!)'],
    [-168, 88, 'DEGENERATE', '#F5B731', '61 sense codons → 20 AAs\n(cushions silent mutations)'],
    [168, 88, 'NON-OVERLAPPING', '#A78BFA', 'Read strictly 3 by 3\n(no shared bases)'],
  ];
  const codeTiles = props.map(([px, py, title, col, desc]) => {
    const g = G(codeG); tr(g, px, py);
    E('rect', { x: -154, y: -62, width: 308, height: 124, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 12, desc, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 24, font: FB });
    return g;
  });

  // 6. [HL] Intron Splicing & Alternative Splicing ('splicing')
  const splG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, splG);
  T(splG, 0, -184, '[HL] EUKARYOTIC SPLICING & ALTERNATIVE SPLICING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(splG, -320, -124, 'pre-mRNA:', { size: 17, weight: 800, fill: '#CBD5E1' });
  // 5' cap + Exon1 + Intron + Exon2 + Intron + Exon3 + poly-A
  E('circle', { cx: -215, cy: -130, r: 18, fill: '#F59E0B' }, splG);
  T(splG, -215, -124, "5'", { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  [[-188, 78, 'Exon 1', '#34D399'], [-106, 62, 'Intron', '#475569'], [-40, 78, 'Exon 2', '#38BDF8'], [42, 62, 'Intron', '#475569'], [108, 78, 'Exon 3', '#A78BFA']].forEach(([x, w, txt, col]) => {
    E('rect', { x, y: -148, width: w, height: 36, rx: 8, fill: col }, splG);
    T(splG, x + w / 2, -124, txt, { size: 14.5, weight: 800, anchor: 'middle', fill: col === '#475569' ? '#CBD5E1' : '#0F172A' });
  });
  E('rect', { x: 192, y: -144, width: 118, height: 28, rx: 14, fill: '#F5B731' }, splG);
  T(splG, 251, -125, 'poly-A tail', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Spliced Isoform A (Exons 1+2+3) & Isoform B (Exons 1+3)
  const isoA = G(splG), isoB = G(splG);
  T(isoA, -310, -20, 'Isoform A:', { size: 17, weight: 800, fill: '#56D69B' });
  [[-190, 'Exon 1', '#34D399'], [-96, 'Exon 2', '#38BDF8'], [-2, 'Exon 3', '#A78BFA']].forEach(([x, txt, col]) => {
    E('rect', { x, y: -44, width: 88, height: 40, rx: 8, fill: col }, isoA);
    T(isoA, x + 44, -18, txt, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  T(isoA, 112, -18, '→ Protein 1', { size: 18, weight: 800, fill: '#FFFFFF' });

  T(isoB, -310, 62, 'Isoform B:', { size: 17, weight: 800, fill: '#C4B5FD' });
  [[-190, 'Exon 1', '#34D399'], [-96, 'Exon 3', '#A78BFA']].forEach(([x, txt, col]) => {
    E('rect', { x, y: 38, width: 88, height: 40, rx: 8, fill: col }, isoB);
    T(isoB, x + 44, 64, txt, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  T(isoB, 18, 64, '→ Protein 2 (different role!)', { size: 18, weight: 800, fill: '#FFFFFF' });

  T(splG, 0, 144, 'RNA Pol binds **promoter** · **Spliceosomes** remove non-coding **introns**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(splG, 0, 180, '~20,000 human genes → **>100,000** proteins via alternative splicing!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 7. [HL] Polysomes, Insulin Activation & Ubiquitin-Proteasome ('post')
  const postG = ibbioSteps(d.fg, '[HL] POLYSOMES, FOLDING & PROTEIN RECYCLING', [
    ['POLYSOME', 'Many ribosomes translate **one mRNA** at once'],
    ['INSULIN', '**Preproinsulin → proinsulin → active insulin**'],
    ['BONDS', '**Proteolytic cleavage** + **disulfide bridges**'],
    ['UBIQUITIN', 'Tags worn-out proteins for disposal'],
    ['PROTEASOME', 'Recycles tagged proteins into **amino acids**'],
  ], { w: 720, stroke: IBBIO.sky });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('strands') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ribosome') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('code') - 0.05, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('splicing') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('post') - 0.05, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(matG, at('matrix') + 0.06, end('matrix') + 0.2, 780, 385);
  d.pop(strG, at('strands') + 0.06, end('strands') + 0.2, 780, 385);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(ribG, at('ribosome') + 0.06, end('ribosome') + 0.2, 780, 385);
  d.pop(codeG, at('code') + 0.06, end('code') + 0.2, 780, 385);
  d.pop(splG, at('splicing') + 0.06, end('splicing') + 0.2, 780, 385);
  d.pop(postG, at('post') + 0.06, end('post') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('matrix') && t <= end('matrix') + 0.3) {
      matCols.forEach((c, i) => op(c, P(t, mid('matrix', i * 0.24), 0.4, pop)));
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      wrkG.step(1 + 4.5 * P(t, at('worked') + 0.12, Math.max(0.5, (end('worked') - at('worked')) * 0.68), linear));
    }
    if (t >= at('ribosome') && t <= end('ribosome') + 0.3) {
      const glide = Math.sin(t * 1.8) * 14;
      tr(ribBody, glide, 0);
      tr(aaIn, 0, -14 * wave(t, 1.4));
    }
    if (t >= at('code') && t <= end('code') + 0.3) {
      codeTiles.forEach((tl, i) => op(tl, P(t, mid('code', i * 0.18), 0.4, pop)));
    }
    if (t >= at('splicing') && t <= end('splicing') + 0.3) {
      op(isoA, P(t, mid('splicing', 0.35), 0.45, pop));
      op(isoB, P(t, mid('splicing', 0.62), 0.45, pop));
    }
    if (t >= at('post') && t <= end('post') + 0.4) {
      postG.step(1 + 4.5 * P(t, at('post') + 0.12, Math.max(0.5, (end('post') - at('post')) * 0.68), linear));
    }
  };
});
