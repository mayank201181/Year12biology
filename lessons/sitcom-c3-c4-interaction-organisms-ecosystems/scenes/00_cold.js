/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's error-packed Theme C (3-4) revision sheet ->
   Dr Ho examiner alert stamp -> ATP dual CO2/pH + 10% energy pyramid preview -> Codon vaccines & AMR ->
   Niche shaded auxin / Lincoln m / matter vs energy -> Nina's rescue panic -> CELL DIVISION Ep 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 6: Chain Reaction'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · Theme C (3–4)', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "Low blood O₂ makes us breathe faster"\n2. "Auxin hugs sunlight & vaccines inject antibodies"\n3. "Antibiotics make bacteria mutate"\n4. "Decomposers recycle energy back to plants"',
    { w: 700, size: 23, tab: "NINA'S SPEED-RUN SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece preview: ATP animated CO2/pH medulla meter + one-way 10% energy pyramid
  const atpG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, atpG);
  T(atpG, 0, -162, 'CO₂ / pH FEEDBACK & ONE-WAY ENERGY FLOW', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left sub-box: Medulla CO2 -> pH drop -> faster breathing
  E('rect', { x: -322, y: -130, width: 300, height: 270, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, atpG);
  T(atpG, -172, -96, 'MEDULLA CHEMORECEPTORS', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const co2M = meter(atpG, { w: 220, h: 22, color: '#EF4444', label: 'Blood CO₂ ↑', labelSize: 16, labelFill: '#FCA5A5' });
  tr(co2M, -282, -46);
  const phM = meter(atpG, { w: 220, h: 22, color: '#38BDF8', label: 'Blood pH ↓ (H⁺ ↑)', labelSize: 16, labelFill: '#93C5FD' });
  tr(phM, -282, 20);
  T(atpG, -172, 82, 'CO₂ + H₂O ⇌ H⁺ + HCO₃⁻', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(atpG, -172, 116, 'Triggers faster HR & breathing!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right sub-box: Stepped 10% energy pyramid + rising heat waves
  E('rect', { x: 22, y: -130, width: 300, height: 270, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, atpG);
  T(atpG, 172, -96, 'ONE-WAY ENERGY (~10%)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pyrRows = [
    [136, -64, 52, 26, '#EF4444', '10'],
    [114, -32, 96, 26, '#F97316', '100'],
    [88, 0, 148, 28, '#EAB308', '1,000'],
    [54, 34, 216, 32, '#22C55E', '10,000'],
  ];
  pyrRows.forEach(([x, y, w, h, fill, lb]) => {
    E('rect', { x, y, width: w, height: h, rx: 4, fill, opacity: 0.85, stroke: '#0F172A', 'stroke-width': 2 }, atpG);
    T(atpG, x + w / 2, y + h * 0.68, lb, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  const pHeat = heatWaves(atpG, { n: 3, h: 52, spacing: 14, color: '#FF8A3D', width: 4 });
  tr(pHeat, 276, 30);
  T(atpG, 278, -36, '~90%\nheat', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 16 });
  T(atpG, 172, 114, 'kJ m⁻² yr⁻¹ · Never recycled!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(atpG, 0, 180, 'CO₂ drives breathing — and 90% of trophic energy escapes as heat!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const cCodon = ibbioCard(d.fg,
    '**IMMUNITY & AMR REALITY CHECK:**\n• **Vaccines** deliver harmless **antigens** → your own **memory B-cells**\n• **Antibiotics** select **pre-existing** resistant bacteria — **ZERO** effect on viruses!',
    { w: 700, size: 23, tab: "CODON'S RULE", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  const cNiche = ibbioCard(d.fg,
    '**TROPISMS & ECOLOGY REALITY CHECK:**\n• **Auxin (IAA)** builds on the **SHADED** side of shoots\n• Lost marks shrink **m** → Lincoln **OVERESTIMATES** N\n• Decomposers recycle **MATTER** — never energy!',
    { w: 700, size: 23, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cErase = pill('RESCUE MISSION · THEME C (3–4) SHEET!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
      const b = wave(t, 2.4);
      co2M.set(0.35 + 0.58 * b);
      phM.set(0.82 - 0.52 * b);
      pHeat.upd(t);
    }
  };
});
