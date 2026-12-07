/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's 4-trap Theme B poster ->
   Dr Ho examiner alert stamp -> ATP animated alpha vs beta glucose C1 -OH flip showpiece ->
   Codon denaturation vs peptide bond & nuclear splicing card -> Niche cholesterol buffer + SA:V drop ->
   Nina grabs red marker -> CELL DIVISION Episode 3: Shape Shifters title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 3: Shape Shifters'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · IB DP Biology (2025)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Starch and cellulose use totally different sugars"\n2. "Boiling denatures proteins by snapping peptide bonds"\n3. "Cholesterol always makes membranes more rigid"\n4. "Bigger cells have a bigger SA:V ratio"',
    { w: 710, size: 23, tab: "NINA'S THEME B POSTER", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated alpha-glucose vs beta-glucose C1 -OH flip studio for ATP
  const glucG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, glucG);
  T(glucG, 0, -150, 'SAME C₆H₁₂O₆ FORMULA · ONE C1 −OH FLIP!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.4 });

  const drawRing = (parent, cx, cy, col, dk, title, ohDown, sub) => {
    const g = G(parent); tr(g, cx, cy);
    T(g, 0, -84, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    E('polygon', { points: '-42,-36 28,-36 62,0 28,36 -42,36 -72,0', fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
    E('circle', { cx: 28, cy: -36, r: 14, fill: dk, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 28, -30, 'O', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 76, 6, 'C1', { size: 15, weight: 800, anchor: 'start', fill: '#CBD5E1', font: FB });
    // H and OH branches at C1 (x=62, y=0)
    const ohY = ohDown ? 44 : -44, hY = ohDown ? -40 : 40;
    E('line', { x1: 62, y1: 0, x2: 62, y2: hY, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    T(g, 62, ohDown ? hY - 8 : hY + 18, 'H', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    const ohBond = E('line', { x1: 62, y1: 0, x2: 62, y2: ohY, stroke: '#FF6B6B', 'stroke-width': 5 }, g);
    const ohBadge = G(g); tr(ohBadge, 62, ohDown ? ohY + 20 : ohY - 18);
    E('rect', { x: -34, y: -15, width: 68, height: 30, rx: 8, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2 }, ohBadge);
    T(ohBadge, 0, 6, ohDown ? 'OH ↓' : 'OH ↑', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 96, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { g, ohBond, ohBadge };
  };

  const rAlpha = drawRing(glucG, -172, 2, '#38BDF8', '#0369A1', 'α-GLUCOSE (STARCH)', true, 'α-1,4 helix → digestible rice');
  const rBeta = drawRing(glucG, 152, 2, '#34D399', '#047857', 'β-GLUCOSE (CELLULOSE)', false, 'β-1,4 flips → redwood wall');
  const midArrow = arrow(glucG, -52, 0, 26, 0, { color: '#FFE45C', width: 5 });
  const atpPill = chip(glucG, 'AND FACILITATED DIFFUSION SPENDS ZERO ATP!', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(atpPill, 0, 154);

  const cCodon = ibbioCard(d.fg,
    '**PROTEIN & NUCLEUS REALITY CHECK:**\n• **Denaturation** disrupts weak 3D bonds — covalent **peptide bonds stay intact**!\n• **[HL]** Nuclear envelope separates transcription & **mRNA splicing** from translation',
    { w: 700, size: 24, tab: "CODON'S RULE", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  const cNiche = ibbioCard(d.fg,
    '**FLUIDITY & GEOMETRY CHECK:**\n• **[HL]** **Cholesterol** buffers fluidity at **BOTH high & low T**\n• Cube growth: **V = L³** outpaces **SA = 6L²** → **SA:V = 6/L** drops!',
    { w: 700, size: 24, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cFix = pill('RED MARKER OUT · FIX BEFORE THE IB MOCK!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('nina1') - 0.05, { set: 'room', cast: { nina: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ho1') - 0.05, { set: 'room', cast: { dr_ho: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, nina: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('atp1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('codon1') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('niche1') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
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
  d.lower('atp', at('atp1') + 0.1, 2.7);
  d.lower('codon', at('codon1') + 0.1, 2.7);
  d.lower('niche', at('niche1') + 0.1, 2.7);
  d.shake(at('ho1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cNina, at('nina1') + 0.08, end('nina1') + 0.2, 775, 345);
  d.pop(stmp, at('ho1') + 0.12, end('ho1') + 0.25, 615, 290);
  d.pop(glucG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 355);
  d.pop(cCodon, at('codon1') + 0.08, end('codon1') + 0.2, 785, 355);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 355);
  d.pop(cFix, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const k = 1 + 0.08 * wave(t, 1.1);
      tr(rAlpha.ohBadge, 62, 64, k);
      tr(rBeta.ohBadge, 62, -62, k);
      midArrow.set(P(t, at('atp1') + 0.25, 0.6, easeOut));
    }
  };
});
