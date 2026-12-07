/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's 4-error Theme A (3–4) revision poster ->
   Dr Ho examiner alert stamp -> ATP animated mule (64+62 -> 63) & fern 1,260 -> Codon 3-domain
   Archaea-Eukarya tree & Chr 2 fusion -> Niche Simpson's D >= 1 gauge -> Nina poster recall ->
   CELL DIVISION Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 2: Branching Out'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · IB DP Biology (2025)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Homo Sapiens has the largest genome → most evolved!"\n2. "Bacteria & Archaea are sister domains"\n3. "Insect wings & bat wings are homologous"\n4. "Rainforest plot Simpson\'s D = 0.23"',
    { w: 710, size: 25, tab: "NINA'S REVISION POSTER", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece: ATP animated diploid/haploid mule equation + fern chromosome paradox
  const muleG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, muleG);
  T(muleG, 0, -162, 'CHROMOSOMES, MULES & BINOMIAL RULES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horse box
  E('rect', { x: -325, y: -124, width: 175, height: 120, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, muleG);
  T(muleG, -237, -86, 'HORSE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(muleG, -237, -56, '2n = 64', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(muleG, -237, -26, 'gamete n = 32', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  T(muleG, -128, -56, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Donkey box
  E('rect', { x: -106, y: -124, width: 175, height: 120, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, muleG);
  T(muleG, -18, -86, 'DONKEY', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(muleG, -18, -56, '2n = 62', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(muleG, -18, -26, 'gamete n = 31', { size: 17, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  T(muleG, 92, -56, '→', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mule box (pulsing red border)
  const muleBox = G(muleG); tr(muleBox, 218, -64);
  E('rect', { x: -104, y: -60, width: 208, height: 120, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 3 }, muleBox);
  T(muleBox, 0, -22, 'STERILE MULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(muleBox, 0, 10, '63 (ODD!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(muleBox, 0, 38, 'Meiosis I fails!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Bottom bar: fern vs human + Homo sapiens lowercase
  E('rect', { x: -325, y: 26, width: 650, height: 74, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, muleG);
  T(muleG, 0, 56, 'Adder\'s-tongue fern: **2n = 1,260**  vs  Human: **2n = 46**', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(muleG, 0, 84, 'Chromosome count NEVER measures complexity!', { size: 18, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  T(muleG, 0, 148, 'Binomial rule: **Homo sapiens** (Genus capitalised, species **lowercase**!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Codon mini 3-domain tree + analogy + Chr 2 card
  const codG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, codG);
  T(codG, 0, -162, 'MOLECULAR REALITY CHECK [HL + SL]', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini 3-domain cladogram on left
  E('line', { x1: -225, y1: 30, x2: -225, y2: -10, stroke: '#E2E8F0', 'stroke-width': 4 }, codG);
  E('line', { x1: -225, y1: -10, x2: -305, y2: -100, stroke: '#94A3B8', 'stroke-width': 4 }, codG);
  E('line', { x1: -225, y1: -10, x2: -155, y2: -55, stroke: '#34D399', 'stroke-width': 4.5 }, codG);
  E('line', { x1: -155, y1: -55, x2: -200, y2: -100, stroke: '#34D399', 'stroke-width': 4.5 }, codG);
  E('line', { x1: -155, y1: -55, x2: -105, y2: -100, stroke: '#34D399', 'stroke-width': 4.5 }, codG);
  const sisterDot = E('circle', { cx: -155, cy: -55, r: 8, fill: '#FFE45C' }, codG);
  T(codG, -305, -112, 'Bacteria', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(codG, -200, -112, 'Archaea', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(codG, -105, -112, 'Eukarya', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(codG, -205, 64, '16S/18S rRNA: Archaea', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(codG, -205, 88, 'is sister to Eukarya!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right bullet list
  E('rect', { x: -35, y: -124, width: 360, height: 220, rx: 14, fill: 'rgba(139,92,246,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, codG);
  T(codG, -12, -84, '• Insect vs bat wings:', { size: 20, weight: 800, fill: '#F8FAFC', font: FB });
  T(codG, 4, -54, '**ANALOGOUS** (convergent!)', { size: 20, weight: 800, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(codG, -12, -4, '• Human Chr 2 (2n = 46):', { size: 20, weight: 800, fill: '#F8FAFC', font: FB });
  T(codG, 4, 26, 'End-to-end fusion of', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(codG, 4, 54, '**ancestral ape 2A + 2B**!', { size: 20, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(codG, 0, 152, 'Shared ancestry beats superficial lookalikes every time!', { size: 19, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // Niche Simpson's D sanity gauge
  const simpG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, simpG);
  T(simpG, 0, -152, "SIMPSON'S RECIPROCAL INDEX SANITY CHECK", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simpG, 0, -98, 'D = N(N − 1) ÷ Σ n(n − 1)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Number line from 0 to 6
  E('line', { x1: -280, y1: 12, x2: 280, y2: 12, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, simpG);
  // Forbidden red zone 0..1
  E('rect', { x: -280, y: -12, width: 100, height: 48, rx: 8, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, simpG);
  T(simpG, -230, -24, '0.23 INVALID!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(simpG, -230, 62, 'Inverted!', { size: 16, weight: 800, anchor: 'middle', fill: '#F87171', font: FB });
  // Valid green zone >= 1
  E('rect', { x: -176, y: -12, width: 456, height: 48, rx: 8, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, simpG);
  T(simpG, -148, 62, 'D = 1', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simpG, -148, 86, '(monoculture)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(simpG, 92, 62, 'Higher D → Higher richness & evenness', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const simpDot = E('circle', { cx: -258, cy: 12, r: 12, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, simpG);
  T(simpG, 0, 148, 'Rule: **D ≥ 1 ALWAYS** — below 1 means you flipped the fraction!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const cPeel = pill('EMERGENCY POSTER RECALL · BEFORE PERIOD 2!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('nina1') - 0.05, { set: 'room', cast: { nina: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ho1') - 0.05, { set: 'room', cast: { dr_ho: { x: 210, y: 490, s: 0.95, mood: 'deadpan' }, nina: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('atp1') - 0.05, { conf: 'atp', cast: { atp: { x: 235, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('codon1') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 430, s: 0.98, mood: 'smug' } } })
    .shot(at('niche1') - 0.05, { conf: 'niche', cast: { niche: { x: 235, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('nina2') - 0.05, { set: 'room', cast: { nina: { x: 235, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.pop(muleG, at('atp1') + 0.06, end('atp1') + 0.2, 780, 365);
  d.pop(codG, at('codon1') + 0.06, end('codon1') + 0.2, 780, 365);
  d.pop(simpG, at('niche1') + 0.06, end('niche1') + 0.2, 780, 365);
  d.pop(cPeel, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const wob = Math.sin(t * 14) * 3;
      tr(muleBox, 218 + wob, -64);
    }
    if (t >= at('codon1') && t < at('niche1')) {
      attr(sisterDot, 'r', 7 + 3 * wave(t, 0.9));
    }
    if (t >= at('niche1') && t < at('nina2')) {
      const p = P(t, at('niche1') + 0.8, 1.5, ease);
      attr(simpDot, 'cx', lerp(-258, 140, p));
      simpDot.setAttribute('fill', p > 0.35 ? '#22C55E' : '#EF4444');
    }
  };
});
