/* Scene 5: D2.2 Epigenetics & regulation of gene expression [HL].
   Covers Differential gene expression (beta-cell vs photoreceptor from identical 3.2B bp DNA),
   animated Enhancer DNA-looping + Promoters/Silencers/Steroid hormone receptors,
   showpiece animated Chromatin Accessibility Switch (DNA Methylation Heterochromatin OFF vs
   Histone Acetylation Euchromatin ON), HDAC Inhibitor CDKN2A worked example,
   Mitotic stability / Embryonic reprogramming / Genomic Imprinting (Liger vs Tigon),
   and Environmental Epigenetics (Agouti mice, Dutch Hunger Winter, MZ Twin 20% vs 65% worked example). */
scene('epigenetics', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('nina'); d.who('codon'); d.who('dr_ho'); d.who('atp'); d.who('niche');

  // 1. Differential Gene Expression from Identical Genome ('diff')
  const diffG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, diffG);
  T(diffG, 0, -178, '[HL] SAME GENOME, DIFFERENT TRANSCRIPTOME', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const genChip = chip(diffG, 'IDENTICAL GENOME · 3.2 BILLION BASE PAIRS (100%)', { size: 19, fill: '#1E3A8A', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(genChip, 0, -110);
  arrow(diffG, -70, -78, -165, -24, { color: '#34D399', width: 5, head: 16 });
  arrow(diffG, 70, -78, 165, -24, { color: '#F5B731', width: 5, head: 16 });
  // Left cell: Pancreatic beta cell
  E('rect', { x: -322, y: -14, width: 294, height: 158, rx: 16, fill: 'rgba(20,83,45,0.48)', stroke: '#34D399', 'stroke-width': 3 }, diffG);
  T(diffG, -175, 22, 'PANCREATIC β-CELL', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(diffG, -175, 58, 'Insulin gene: **ON**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(diffG, -175, 88, 'Rhodopsin gene: **OFF**', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', boldFill: '#F87171', font: FB });
  T(diffG, -175, 120, 'Secretes insulin hormone', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  // Right cell: Retinal photoreceptor
  E('rect', { x: 28, y: -14, width: 294, height: 158, rx: 16, fill: 'rgba(120,53,15,0.48)', stroke: '#F5B731', 'stroke-width': 3 }, diffG);
  T(diffG, 175, 22, 'RETINAL PHOTORECEPTOR', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diffG, 175, 58, 'Rhodopsin gene: **ON**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(diffG, 175, 88, 'Insulin gene: **OFF**', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', boldFill: '#F87171', font: FB });
  T(diffG, 175, 120, 'Absorbs light signals', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(diffG, 0, 182, 'Cell specialization = **differential gene expression** (unique transcriptome & proteome)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Animated Enhancer DNA-Looping & Transcription Factors ('tfs')
  const tfG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, tfG);
  T(tfG, 0, -184, '[HL] TRANSCRIPTION FACTORS & ENHANCER LOOPING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bent DNA loop bringing Enhancer right over Promoter
  E('path', { d: 'M-305,40 L-195,40 C-265,-118 -45,-128 -25,-18 C-10,48 40,40 305,40', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, tfG);
  // Enhancer & Activator protein
  E('rect', { x: -165, y: -116, width: 112, height: 34, rx: 8, fill: '#F59E0B' }, tfG);
  T(tfG, -109, -93, 'ENHANCER', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const actBlob = G(tfG);
  E('ellipse', { cx: -52, cy: -52, rx: 56, ry: 28, fill: ball('#34D399', '#047857'), stroke: '#A7F3D0', 'stroke-width': 2.5 }, actBlob);
  T(actBlob, -52, -46, 'Activator', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Promoter + General TFs + RNA Pol
  E('rect', { x: 42, y: 24, width: 112, height: 32, rx: 8, fill: '#A78BFA' }, tfG);
  T(tfG, 98, 46, 'PROMOTER', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const rpol = G(tfG);
  E('ellipse', { cx: 126, cy: -16, rx: 62, ry: 26, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2.5 }, rpol);
  T(rpol, 126, -10, 'RNA Pol + TFs', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Coding gene + mRNA arrow
  E('rect', { x: 168, y: 24, width: 122, height: 32, rx: 8, fill: '#14B8A6' }, tfG);
  T(tfG, 229, 46, 'GENE', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const mrnaArr = arrow(tfG, 184, -36, 286, -78, { color: '#FFE45C', width: 5, head: 16 });
  T(tfG, 250, -90, 'mRNA ↑↑', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Footer notes
  T(tfG, 0, 118, '**Silencers** bind **repressors** to block RNA polymerase', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(tfG, 0, 152, 'Intracellular **steroid receptors** (oestradiol, testosterone) act directly as TFs!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(tfG, 0, 186, 'DNA loops bring distant enhancers straight to the promoter complex.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Showpiece: Animated Heterochromatin (OFF) vs Euchromatin (ON) ('chromatin')
  const chrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, chrG);
  T(chrG, 0, -184, '[HL] EPIGENOME: DNA METHYLATION vs ACETYLATION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: SILENCED Heterochromatin
  E('rect', { x: -332, y: -152, width: 664, height: 146, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#F87171', 'stroke-width': 3 }, chrG);
  T(chrG, -314, -124, 'OFF · HETEROCHROMATIN (Methyl = Mute)', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  T(chrG, 314, -124, 'RNA Pol BLOCKED', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  [-220, -158, -96, -34].forEach(hx => {
    E('circle', { cx: hx, cy: -58, r: 24, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, chrG);
    T(chrG, hx, -52, 'H+', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('path', { d: 'M-264,-64 C-246,-96 -190,-96 -182,-58 C-174,-20 -138,-20 -126,-58 C-114,-96 -78,-96 -66,-58 C-54,-20 -14,-20 8,-60', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, chrG);
  const meTags = [[-190, -88], [-126, -28], [-64, -88]].map(([mx, my]) => {
    const g = G(chrG); tr(g, mx, my);
    E('circle', { r: 13, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 5, 'Me', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  T(chrG, 168, -66, '−CH₃ on CpG cytosines\nStrong (+) histone / (−) DNA pull', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', lh: 22, font: FB });

  // Bottom box: ACTIVE Euchromatin
  E('rect', { x: -332, y: 12, width: 664, height: 152, rx: 14, fill: 'rgba(20,83,45,0.48)', stroke: '#34D399', 'stroke-width': 3 }, chrG);
  T(chrG, -314, 40, 'ON · EUCHROMATIN (Acetyl = Access)', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(chrG, 314, 40, 'RNA Pol TRANSCRIBES', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -292, y1: 108, x2: 292, y2: 108, stroke: '#38BDF8', 'stroke-width': 5 }, chrG);
  const euchHist = [-236, -64, 240].map(hx => {
    const g = G(chrG); tr(g, hx, 108);
    E('circle', { r: 22, fill: '#0D9488', stroke: '#99F6E4', 'stroke-width': 2 }, g);
    T(g, 0, 6, 'H⁰', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('circle', { cx: 22, cy: -22, r: 13, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 22, -17, 'Ac', { size: 11.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return g;
  });
  const euchPol = G(chrG);
  E('ellipse', { cx: 88, cy: 102, rx: 56, ry: 22, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, euchPol);
  T(euchPol, 88, 108, 'RNA Pol →', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(chrG, 0, 196, 'DNA base sequence stays **100% UNCHANGED** (reversible chemical tags!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 4. Worked Example 1: HDAC Inhibitor ('hdac')
  const hdacG = ibbioSteps(d.fg, '[HL] WORKED EXAMPLE: HDAC INHIBITOR ON CDKN2A', [
    ['STATUS', 'CDKN2A: **0 mutations**, 85% methylated'],
    ['HDAC ROLE', 'HDAC **removes** acetyls → tightens chromatin'],
    ['INHIBITOR', 'Blocks HDAC → lysines stay **hyperacetylated**'],
    ['CHROMATIN', 'Neutralizes (+) tails → opens **euchromatin**'],
    ['OUTCOME', 'RNA Pol binds → **CDKN2A** transcription restored!'],
  ], { w: 720, stroke: IBBIO.gold });

  // 5. Reprogramming & Genomic Imprinting (Liger vs Tigon) ('imprint')
  const impG = ibbioCompare(d.fg,
    { title: 'REPROGRAMMING (EMBRYO)', col: '#38BDF8',
      body: '• Across **mitosis**, methyltransferases copy tags to keep cell identity\n• In **gametes / early embryo**, most tags are **erased**\n• Restores **totipotency** in zygote' },
    { title: 'GENOMIC IMPRINTING', col: '#F5B731',
      body: '• Some imprinted loci escape erasure (maternal or paternal silenced)\n• **Male lion × female tiger** = giant **LIGER**\n• **Male tiger × female lion** = smaller **TIGON**' },
    { w: 720 });

  // 6. Environment & MZ Twin Worked Example ('twins')
  const twG = ibbioSteps(d.fg, '[HL] ENVIRONMENT & MZ TWIN DRIFT (40 CpG SITES)', [
    ['TRIGGERS', '**Agouti mice** (folate) · **Dutch Hunger Winter**'],
    ['TWIN A', 'Low stress: 8 ÷ 40 = **20%** methylated'],
    ['TWIN B', 'High stress: 26 ÷ 40 = **65%** (+45 pts!)'],
    ['mRNA', 'Methylation silences → **Twin A** makes **MORE**'],
    ['KEY FACT', 'Identical DNA sequence, diverging epigenomes!'],
  ], { w: 720, stroke: IBBIO.emerald });

  d.shot(0, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tfs') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('chromatin') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hdac') - 0.05, { set: 'room', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('imprint') - 0.05, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('twins') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(diffG, at('diff') + 0.06, end('diff') + 0.2, 780, 385);
  d.pop(tfG, at('tfs') + 0.06, end('tfs') + 0.2, 780, 385);
  d.pop(chrG, at('chromatin') + 0.06, end('chromatin') + 0.2, 780, 385);
  d.pop(hdacG, at('hdac') + 0.06, end('hdac') + 0.2, 780, 385);
  d.pop(impG, at('imprint') + 0.06, end('imprint') + 0.2, 780, 385);
  d.pop(twG, at('twins') + 0.06, end('twins') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('tfs') && t <= end('tfs') + 0.3) {
      mrnaArr.set(P(t, mid('tfs', 0.25), 0.9, easeOut));
      tr(actBlob, 0, Math.sin(t * 2.5) * 4);
    }
    if (t >= at('chromatin') && t <= end('chromatin') + 0.3) {
      meTags.forEach((m, i) => tr(m, i === 0 ? -190 : i === 1 ? -126 : -64, i === 1 ? -28 : -88, 0.9 + 0.14 * wave(t, 1.1, i * 0.25)));
      tr(euchPol, Math.sin(t * 1.8) * 28, 0);
    }
    if (t >= at('hdac') && t <= end('hdac') + 0.3) {
      hdacG.step(1 + 4.5 * P(t, at('hdac') + 0.12, Math.max(0.5, (end('hdac') - at('hdac')) * 0.68), linear));
    }
    if (t >= at('twins') && t <= end('twins') + 0.4) {
      twG.step(1 + 4.5 * P(t, at('twins') + 0.12, Math.max(0.5, (end('twins') - at('twins')) * 0.68), linear));
    }
  };
});
