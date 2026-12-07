/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's error-packed Theme D speed-sheet ->
   Dr Ho examiner alert stamp -> Codon animated 5'->3' synthesis panel -> ATP vertical water-potential
   number line -> Niche CRISPR/Meiosis/Epigenetics preview -> Nina's Paper 2 panic ->
   CELL DIVISION Episode 7 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 7: Copy, Paste, Mutate'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · Theme D (1–2)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Lagging DNA grows in the 3\'→5\' direction"\n2. "Stop codons add a special stop amino acid"\n3. "Red blood cells plasmolyse; water flows −500 → −200 kPa"',
    { w: 700, size: 25, tab: "NINA'S THEME D SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 3  EXAMINER ALERT', '#EF4444');

  // Animated Codon 5'->3' & Stop Codon panel
  const codG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, codG);
  T(codG, 0, -148, 'STRICT 5′ → 3′ SYNTHESIS & STOP CODONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Template strand 3'->5'
  E('line', { x1: -260, y1: -72, x2: 260, y2: -72, stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, codG);
  T(codG, -292, -64, "3'", { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(codG, 292, -64, "5'", { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(codG, 0, -96, 'Template strand (read 3′ → 5′)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Growing new strand 5'->3'
  const newArr = arrow(codG, -255, -18, 225, -18, { color: '#34D399', width: 8, head: 24 });
  T(codG, -292, -10, "5'", { size: 22, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  T(codG, 268, -10, "3'-OH", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const polDot = G(codG);
  E('ellipse', { rx: 46, ry: 22, fill: ball('#A78BFA', '#6D28D9'), stroke: '#EDE9FE', 'stroke-width': 2.5 }, polDot);
  T(polDot, 0, 7, 'DNA Pol', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Stop codon badges
  ['UAA', 'UAG', 'UGA'].forEach((sc, idx) => {
    const bx = -165 + idx * 165;
    E('rect', { x: bx - 54, y: 54, width: 108, height: 48, rx: 12, fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 3 }, codG);
    T(codG, bx, 86, sc, { size: 24, weight: 800, anchor: 'middle', fill: '#FEF2F2' });
  });
  T(codG, 0, 138, 'Stop codons bind a **release factor** — **ZERO** amino acids added!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(codG, 0, 170, 'Polymerases NEVER build 3′ → 5′ on either strand!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Animated ATP Water-Potential Vertical Number Line + Animal Cell Note
  const atpG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, atpG);
  T(atpG, 0, -148, 'WATER FLOWS DOWNHILL ON A SIGNED SCALE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical axis on left side of panel
  E('line', { x1: -185, y1: -102, x2: -185, y2: 128, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, atpG);
  [[0, -96, '0 kPa (Pure H₂O)', '#38BDF8'], [-200, -28, '−200 kPa (HIGHER Ψ)', '#56D69B'], [-500, 74, '−500 kPa (LOWER Ψ)', '#F87171']].forEach(([, yy, lab, col]) => {
    E('line', { x1: -200, y1: yy, x2: -170, y2: yy, stroke: col, 'stroke-width': 4 }, atpG);
    E('circle', { cx: -185, cy: yy, r: 8, fill: col }, atpG);
    T(atpG, -152, yy + 7, lab, { size: 19, weight: 800, fill: col, font: FB });
  });
  const dropArr = arrow(atpG, -225, -24, -225, 72, { color: '#38BDF8', width: 7, head: 22 });
  const wDrop = E('circle', { cx: -225, cy: -10, r: 9, fill: '#BAE6FD', stroke: '#0284C7', 'stroke-width': 2 }, atpG);
  // Right info box inside panel
  E('rect', { x: 112, y: -98, width: 205, height: 220, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#F5B731', 'stroke-width': 3 }, atpG);
  T(atpG, 214, -62, 'ANIMAL CELLS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(atpG, 214, -34, '(No cell wall!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(atpG, 214, 12, 'Hypotonic →\n**LYSIS**', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', boldFill: '#38BDF8', lh: 24 });
  T(atpG, 214, 78, 'Hypertonic →\n**CRENATION**', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#F87171', lh: 24 });
  T(atpG, 0, 166, 'Never call animal cells plasmolysed — and keep every minus sign!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const cNiche = ibbioCard(d.fg,
    '**ALSO IN THEME D (1–2):**\n• **CRISPR–Cas9** gene editing & sickle-cell missense\n• **Meiosis I** crossing over, cyclins & checkpoints\n• **Epigenetics** — DNA methylation vs histone acetylation!',
    { w: 700, size: 25, tab: 'SL + HL ROADMAP', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cFix = pill('FIXING BEFORE PAPER 2 MUTATES MY GRADE!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('nina1') - 0.05, { set: 'room', cast: { nina: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ho1') - 0.05, { set: 'room', cast: { dr_ho: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, nina: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('codon1') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('atp1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('niche1') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('nina2') - 0.05, { set: 'room', cast: { nina: { x: 245, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nina: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_ho: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      atp: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      codon: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      niche: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('nina', at('nina1') + 0.1, 2.7);
  d.lower('dr_ho', at('ho1') + 0.1, 2.7);
  d.lower('codon', at('codon1') + 0.1, 2.7);
  d.lower('atp', at('atp1') + 0.1, 2.7);
  d.lower('niche', at('niche1') + 0.1, 2.7);
  d.shake(at('ho1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cNina, at('nina1') + 0.08, end('nina1') + 0.2, 775, 345);
  d.pop(stmp, at('ho1') + 0.12, end('ho1') + 0.25, 615, 290);
  d.pop(codG, at('codon1') + 0.06, end('codon1') + 0.2, 785, 360);
  d.pop(atpG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 360);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 355);
  d.pop(cFix, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('codon1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('codon1') && t < at('atp1')) {
      const p = P(t, at('codon1') + 0.15, 1.4, easeOut);
      newArr.set(p);
      tr(polDot, lerp(-230, 170, p), -18);
    }
    if (t >= at('atp1') && t < at('niche1')) {
      const p = P(t, at('atp1') + 0.15, 1.0, easeOut);
      dropArr.set(p);
      const cy = lerp(-24, 68, (t * 0.65) % 1);
      attr(wDrop, 'cy', cy);
    }
  };
});
