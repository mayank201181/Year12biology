/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's error-packed Theme B (3-4) revision sheet ->
   Dr Ho examiner alert stamp -> ATP Boyle's law & sliding filament preview -> Codon artery & Bohr right-shift ->
   Niche xylem tension / bidirectional phloem / functional niche -> Nina's rescue panic -> CELL DIVISION Ep 4 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 4: Under Pressure'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · Theme B (3–4)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Lungs actively suck air inside"\n2. "Arteries always carry oxygenated blood"\n3. "Actin & myosin shrink when muscles contract"\n4. "A niche is just an organism\'s habitat"',
    { w: 700, size: 24, tab: "NINA'S SPEED-RUN SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece preview: ATP animated Boyle's Law bellows + sliding filament badge
  const atpG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, atpG);
  T(atpG, 0, -162, "PRESSURE GRADIENTS & SLIDING FILAMENTS", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left sub-box: Boyle's law thorax
  E('rect', { x: -322, y: -130, width: 300, height: 270, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, atpG);
  T(atpG, -172, -96, "BOYLE'S LAW VENTILATION", { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cLung = lungs(atpG, 0.56); tr(cLung, -172, -4);
  const diaph = E('path', { d: 'M-252,72 Q-172,46 -92,72', fill: 'none', stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, atpG);
  T(atpG, -172, 118, 'Volume ↑ ⇒ Pressure ↓ ⇒ Air IN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right sub-box: Sliding filaments preview
  E('rect', { x: 22, y: -130, width: 300, height: 270, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, atpG);
  T(atpG, 172, -96, 'SARCOMERES SLIDE [HL]', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const zL = E('line', { x1: 54, y1: -56, x2: 54, y2: 52, stroke: '#F8FAFC', 'stroke-width': 5 }, atpG);
  const zR = E('line', { x1: 290, y1: -56, x2: 290, y2: 52, stroke: '#F8FAFC', 'stroke-width': 5 }, atpG);
  const actL1 = E('line', { x1: 54, y1: -34, x2: 146, y2: -34, stroke: '#38BDF8', 'stroke-width': 5 }, atpG);
  const actL2 = E('line', { x1: 54, y1: 30, x2: 146, y2: 30, stroke: '#38BDF8', 'stroke-width': 5 }, atpG);
  const actR1 = E('line', { x1: 198, y1: -34, x2: 290, y2: -34, stroke: '#38BDF8', 'stroke-width': 5 }, atpG);
  const actR2 = E('line', { x1: 198, y1: 30, x2: 290, y2: 30, stroke: '#38BDF8', 'stroke-width': 5 }, atpG);
  E('rect', { x: 106, y: -14, width: 132, height: 10, rx: 5, fill: '#EF4444' }, atpG);
  E('rect', { x: 106, y: 10, width: 132, height: 10, rx: 5, fill: '#EF4444' }, atpG);
  T(atpG, 172, 86, 'A-band CONSTANT!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(atpG, 172, 118, 'Actin slides — never shrinks', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(atpG, 0, 180, 'Physics drives both lungs and sarcomeres — zero "sucking" or "shrinking"!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const cCodon = ibbioCard(d.fg,
    '**CIRCULATION & BOHR REALITY CHECK:**\n• **Arteries** carry blood **AWAY** from the heart (pulmonary artery = deoxygenated!)\n• **[HL] High CO₂ / low pH** shifts Hb **RIGHT** → lower affinity → **MORE O₂ unloaded**!',
    { w: 700, size: 24, tab: "CODON'S RULE", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  const cNiche = ibbioCard(d.fg,
    '**PLANTS & ECOLOGY REALITY CHECK:**\n• Redwood **xylem** pulls water past **110 m** under negative **tension**\n• **[HL] Phloem** flows **bidirectionally** (source → sink)\n• **Niche** = complete functional role, NOT just physical habitat!',
    { w: 700, size: 24, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cErase = pill('RESCUE MISSION · MOCK REVISION SHEET!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('nina1') - 0.05, { set: 'room', cast: { nina: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ho1') - 0.05, { set: 'room', cast: { dr_ho: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, nina: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('atp1') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('codon1') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('niche1') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('nina2') - 0.05, { set: 'room', cast: { nina: { x: 240, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.pop(cNina, at('nina1') + 0.08, end('nina1') + 0.2, 775, 360);
  d.pop(stmp, at('ho1') + 0.12, end('ho1') + 0.25, 615, 290);
  d.pop(atpG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 375);
  d.pop(cCodon, at('codon1') + 0.08, end('codon1') + 0.2, 785, 375);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 375);
  d.pop(cErase, at('nina2') + 0.08, end('nina2') + 0.2, 760, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const b = wave(t, 2.2);
      cLung.set(b);
      attr(diaph, 'd', `M-252,72 Q-172,${(46 + b * 28).toFixed(1)} -92,72`);
      const s = 26 * wave(t, 2.0, 0.25);
      attr(zL, 'x1', 54 + s); attr(zL, 'x2', 54 + s);
      attr(zR, 'x1', 290 - s); attr(zR, 'x2', 290 - s);
      attr(actL1, 'x1', 54 + s); attr(actL1, 'x2', 146 + s);
      attr(actL2, 'x1', 54 + s); attr(actL2, 'x2', 146 + s);
      attr(actR1, 'x1', 198 - s); attr(actR1, 'x2', 290 - s);
      attr(actR2, 'x1', 198 - s); attr(actR2, 'x2', 290 - s);
    }
  };
});
