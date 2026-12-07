/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's error-packed Theme C crash sheet ->
   Dr Ho examiner alert stamp -> ATP animated Activation Energy (Ea) hill -> Codon HL signaling check ->
   Niche respiration/Calvin/action-potential reality check -> Nina's red-pen panic -> CELL DIVISION Ep 5 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 5: Chain Reaction'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · IB DP Biology (2025)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Boiling kills enzymes; freezing denatures them"\n2. "High substrate [S] beats every enzyme inhibitor"\n3. "Plants only respire at night"\n4. "Stronger stimuli make taller spikes (> +30 mV)"',
    { w: 700, size: 24, tab: "NINA'S THEME C CRASH SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated Activation Energy (Ea) barrier studio for ATP
  const eaG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, eaG);
  T(eaG, 0, -152, 'ENZYMES LOWER ACTIVATION ENERGY (Ea) — ΔG UNCHANGED', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.4 });
  // Axes
  E('line', { x1: -270, y1: 88, x2: 280, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, eaG);
  E('line', { x1: -270, y1: 88, x2: -270, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, eaG);
  T(eaG, 5, 114, 'Reaction progress', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(eaG, -296, -15, 'Free\nenergy', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Reference baselines
  E('line', { x1: -255, y1: -2, x2: 265, y2: -2, stroke: '#475569', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, eaG);
  E('line', { x1: 95, y1: 58, x2: 265, y2: 58, stroke: '#475569', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, eaG);
  // Uncatalysed curve (high red dashed)
  E('path', { d: 'M -255,-2 C -175,-2 -135,-118 -45,-118 C 45,-118 80,58 255,58', fill: 'none', stroke: '#F87171', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, eaG);
  // Catalysed curve (lower emerald solid)
  E('path', { d: 'M -255,-2 C -185,-2 -125,-56 -45,-56 C 35,-56 85,58 255,58', fill: 'none', stroke: '#34D399', 'stroke-width': 5 }, eaG);
  // Ea arrows
  E('line', { x1: -45, y1: -2, x2: -45, y2: -112, stroke: '#F87171', 'stroke-width': 3 }, eaG);
  E('polygon', { points: '-45,-118 -52,-104 -38,-104', fill: '#F87171' }, eaG);
  T(eaG, 36, -104, 'Ea (no enzyme)', { size: 17, weight: 800, anchor: 'start', fill: '#FCA5A5', font: FB });
  E('line', { x1: -80, y1: -2, x2: -80, y2: -50, stroke: '#34D399', 'stroke-width': 3 }, eaG);
  E('polygon', { points: '-80,-56 -87,-42 -73,-42', fill: '#34D399' }, eaG);
  T(eaG, -104, -58, 'Lower Ea', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  // Delta G arrow
  E('line', { x1: 225, y1: -1, x2: 225, y2: 52, stroke: '#38BDF8', 'stroke-width': 3.5 }, eaG);
  E('polygon', { points: '225,58 218,45 232,45', fill: '#38BDF8' }, eaG);
  T(eaG, 240, 34, 'ΔG', { size: 19, weight: 800, anchor: 'start', fill: '#38BDF8' });
  T(eaG, -245, -14, 'Reactants', { size: 16, weight: 700, anchor: 'start', fill: '#E2E8F0', font: FB });
  T(eaG, 155, 76, 'Products', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated reaction bead riding catalysed path
  const bead = E('circle', { cx: -255, cy: -2, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, eaG);
  T(eaG, 0, 146, 'Heat **denatures** proteins (never "killed") · Cold only slows collisions', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(eaG, 0, 174, 'And **ATP** continuously powers cell metabolism, pumps & motion!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  const cCodon = ibbioCard(d.fg,
    '**[HL] TWO INSTANT CORRECTIONS:**\n• High [S] beats **competitive** inhibitors ONLY (not non-competitive!)\n• Polar **epinephrine** → membrane **GPCR** → fast **cAMP** cascade\n• Non-polar **steroids** → diffuse inside → nuclear **genes**',
    { w: 700, size: 24, tab: "CODON'S HL CHECK", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  const cNiche = ibbioCard(d.fg,
    '**THREE MORE THEME C REALITY CHECKS:**\n• Plants carry out cell respiration **24 hours a day**\n• **Calvin cycle** (stroma) stops without light-made **ATP & NADPH**\n• Axons fire **all-or-nothing +30 mV** spikes (encoded by **frequency**)',
    { w: 700, size: 24, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cRedPen = pill('RED PEN OUT · BEFORE PAPER 2 MOCK!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(eaG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 355);
  d.pop(cCodon, at('codon1') + 0.08, end('codon1') + 0.2, 785, 355);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 355);
  d.pop(cRedPen, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const f = ((t - at('atp1')) % 2.8) / 2.8;
      let bx, by;
      if (f < 0.45) {
        const u = f / 0.45;
        bx = lerp(-255, -45, u);
        by = lerp(-2, -56, Math.sin(u * Math.PI * 0.5));
      } else {
        const u = (f - 0.45) / 0.55;
        bx = lerp(-45, 255, u);
        by = lerp(-56, 58, ease(u));
      }
      attr(bead, 'cx', bx); attr(bead, 'cy', by);
    }
  };
});
