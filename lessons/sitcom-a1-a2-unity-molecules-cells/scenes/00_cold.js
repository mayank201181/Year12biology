/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's error-packed Theme A speed-run sheet ->
   Dr Ho examiner alert stamp -> ATP animated polar H2O & H-bond dipole panel -> Codon antiparallel DNA ->
   Niche resolution/LUCA/virus check -> Nina's IA panic -> CELL DIVISION Episode 1 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 1: Polar Opposites'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · IB DP Biology (2025)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "H-bonds hold O to H inside one water molecule"\n2. "Extra light-microscope lenses reveal 25 nm ribosomes"\n3. "Antibiotics burst influenza viral capsids"',
    { w: 700, size: 26, tab: "NINA'S SPEED-RUN SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 3  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated polar covalent vs intermolecular H-bond studio for ATP
  const h2oG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, h2oG);
  T(h2oG, 0, -148, 'POLAR COVALENT (INSIDE) vs H-BOND (BETWEEN)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Water molecule 1 (left)
  const w1 = G(h2oG); tr(w1, -150, -10);
  E('line', { x1: 0, y1: 0, x2: -62, y2: 52, stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linecap': 'round' }, w1);
  E('line', { x1: 0, y1: 0, x2: 68, y2: 26, stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linecap': 'round' }, w1);
  E('circle', { cx: 0, cy: 0, r: 30, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, w1);
  T(w1, 0, 8, 'O', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w1, 0, -40, 'δ−', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: -62, cy: 52, r: 19, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, w1);
  T(w1, -62, 59, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w1, -94, 62, 'δ+', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: 68, cy: 26, r: 19, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, w1);
  T(w1, 68, 33, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w1, 72, -2, 'δ+', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Pulsing dashed H-bond between w1.H(right) and w2.O
  const hBond = E('line', { x1: -62, y1: 16, x2: 112, y2: 16, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-dasharray': '12 9', 'stroke-linecap': 'round' }, h2oG);
  const hTag = chip(h2oG, 'H-BOND (BETWEEN)', { size: 18, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' });
  tr(hTag, 24, -44);

  // Water molecule 2 (right)
  const w2 = G(h2oG); tr(w2, 146, 16);
  E('line', { x1: 0, y1: 0, x2: 68, y2: -36, stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linecap': 'round' }, w2);
  E('line', { x1: 0, y1: 0, x2: 48, y2: 62, stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linecap': 'round' }, w2);
  E('circle', { cx: 0, cy: 0, r: 30, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, w2);
  T(w2, 0, 8, 'O', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w2, -24, 44, 'δ−', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 68, cy: -36, r: 19, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, w2);
  T(w2, 68, -29, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 48, cy: 62, r: 19, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, w2);
  T(w2, 48, 69, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(h2oG, 0, 128, 'Solid = **polar covalent** (within H₂O) · Dashed = **H-bond** (between H₂O)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(h2oG, 0, 162, 'Never confuse intramolecular covalent bonds with intermolecular H-bonds!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const cCodon = ibbioCard(d.fg,
    '**DNA ANTIPARALLEL ORIENTATION:**\n• Strand 1 runs **5\' → 3\'** opposite **3\' ← 5\'**\n• **A = T** shares **2 H-bonds** · **C ≡ G** shares **3 H-bonds**',
    { w: 690, size: 27, tab: "CODON'S RULE", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  const cNiche = ibbioCard(d.fg,
    '**THREE MORE IB REALITY CHECKS:**\n• Light microscope **resolution** caps near **~200 nm**\n• **LUCA** was NOT the very first cell ever formed\n• **Viruses** lack peptidoglycan walls & 70S ribosomes!',
    { w: 700, size: 26, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · BEFORE IA CHECK-IN!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(h2oG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 355);
  d.pop(cCodon, at('codon1') + 0.08, end('codon1') + 0.2, 785, 355);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 355);
  d.pop(cErase, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const pulse = 0.55 + 0.45 * wave(t, 1.1);
      hBond.setAttribute('stroke-dashoffset', (-t * 26).toFixed(1));
      hBond.style.opacity = pulse.toFixed(3);
      tr(w1, -150 + Math.sin(t * 2.2) * 5, -10 + Math.cos(t * 2.2) * 3);
      tr(w2, 146 - Math.sin(t * 2.2) * 5, 16 - Math.cos(t * 2.2) * 3);
    }
  };
});
