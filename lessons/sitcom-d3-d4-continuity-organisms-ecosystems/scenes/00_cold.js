/* Scene 0: Cold open (no card). IB Bio Lab B1: Nina's 4-error Theme D finale sheet ->
   Dr Ho examiner alert stamp -> ATP animated ADH collecting-duct aquaporin mini-studio ->
   Codon q² vs q & X/Y chromosome check -> Niche selection/BOD/IR check -> Nina's eraser panic ->
   CELL DIVISION Episode 8: Tipping Point title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(11,27,24,0.94)', stroke: o.stroke || IBBIO.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibbioRoom(d.bg));
  d.add('title', ibbioTitle(d.bg, 'Episode 8: Tipping Point'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const cLoc = pill('IB Bio Lab B1 · Singapore · Theme D (3–4) Season Finale', { stroke: IBBIO.accent });

  const cNina = ibbioCard(d.fg,
    '1. "High ADH produces large volumes of dilute urine"\n2. "9% recessive phenotype means q = 0.09"\n3. "Antibiotics mutate bacteria so they become immune"\n4. "Living algae choke fish; greenhouse gases trap UV"',
    { w: 710, size: 24, tab: "NINA'S FINALE SHEET", tabCol: '#047857', stroke: IBBIO.accent, boldFill: '#FFE45C' });

  const stmp = ibbioStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated Collecting Duct + ADH Aquaporins for ATP
  const adhG = G(d.fg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, adhG);
  T(adhG, 0, -154, 'ADH = ANTI-DIURETIC (COLLECTING DUCT)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Duct lumen (left) -> Epithelial wall (middle) -> Hypertonic Medulla & Blood (right)
  E('rect', { x: -305, y: -112, width: 170, height: 220, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, adhG);
  T(adhG, -220, -82, 'FILTRATE', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(adhG, -220, -58, '(Lumen)', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(adhG, -220, 84, 'Small volume', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(adhG, -220, 102, 'CONC. URINE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F59E0B', font: FB });

  // Collecting duct wall with 3 glowing aquaporin pores
  E('rect', { x: -115, y: -112, width: 170, height: 220, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, adhG);
  T(adhG, -30, -82, 'DUCT CELL', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const aqpPores = [];
  for (let i = 0; i < 3; i++) {
    const yy = -34 + i * 48;
    const p = G(adhG); tr(p, -112, yy);
    E('rect', { x: -14, y: -11, width: 28, height: 22, rx: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, p);
    aqpPores.push(p);
  }
  T(adhG, -30, 86, '+ADH inserts', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(adhG, -30, 104, 'AQUAPORINS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Hypertonic medulla & blood
  E('rect', { x: 75, y: -112, width: 230, height: 220, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, adhG);
  T(adhG, 190, -82, 'HYPERTONIC MEDULLA', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(adhG, 190, -56, '→ Blood (Vasa Recta)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(adhG, 190, 26, 'H₂O reabsorbed', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(adhG, 190, 54, 'by OSMOSIS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(adhG, 190, 92, 'Blood water potential ↑', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Animated water molecules crossing aquaporins
  const h2oDrops = [];
  for (let i = 0; i < 6; i++) {
    const drop = E('circle', { r: 9, fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2 }, adhG);
    h2oDrops.push({ el: drop, row: i % 3, ph: i / 6 });
  }
  T(adhG, 0, 152, 'High **ADH** → more aquaporins → more H₂O recovered → **concentrated urine**!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Codon card: q² vs q + X/Y
  const cCodon = ibbioCard(d.fg,
    '**HARDY–WEINBERG & SEX-LINKAGE RULES:**\n• Recessive 9% = **q² = 0.09** → take √ first: **q = 0.30**!\n• Never set **q = 0.09** without taking the square root!\n• Always write **X** and **Y** chromosomes (**XᴴXʰ × XʰY**)!',
    { w: 700, size: 25, tab: "CODON'S RULE", tabCol: '#6D28D9', stroke: IBBIO.violet, boldFill: '#FFE45C' });

  // Niche card: 3 ecology & evolution reality checks
  const cNiche = ibbioCard(d.fg,
    '**THREE MORE IB REALITY CHECKS:**\n• Random mutations exist **before** antibiotic exposure\n• Eutrophication kills fish via **aerobic saprotrophs** (BOD ↑)\n• Greenhouse gases trap **long-wave infrared**, NOT UV!',
    { w: 700, size: 25, tab: 'SL + HL CHECK', tabCol: '#0F766E', stroke: IBBIO.teal, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · BEFORE THE FINAL IB MOCK!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(cNina, at('nina1') + 0.08, end('nina1') + 0.2, 775, 355);
  d.pop(stmp, at('ho1') + 0.12, end('ho1') + 0.25, 615, 290);
  d.pop(adhG, at('atp1') + 0.06, end('atp1') + 0.2, 785, 365);
  d.pop(cCodon, at('codon1') + 0.08, end('codon1') + 0.2, 785, 360);
  d.pop(cNiche, at('niche1') + 0.08, end('niche1') + 0.2, 785, 360);
  d.pop(cErase, at('nina2') + 0.08, end('nina2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('ho1') && t < at('atp1')) stmp.set(P(t, at('ho1') + 0.12, 0.35, linear));
    if (t >= at('atp1') && t < at('codon1')) {
      const glowPulse = 0.8 + 0.2 * wave(t, 1.0);
      aqpPores.forEach(p => { p.style.opacity = glowPulse.toFixed(3); });
      h2oDrops.forEach(dr => {
        const f = ((t * 0.55) + dr.ph) % 1;
        const x = lerp(-180, 125, f);
        const y = -34 + dr.row * 48 + Math.sin(f * TAU) * 4;
        attr(dr.el, 'cx', x); attr(dr.el, 'cy', y);
        dr.el.style.opacity = Math.min(1, f * 5, (1 - f) * 5).toFixed(3);
      });
    }
  };
});
