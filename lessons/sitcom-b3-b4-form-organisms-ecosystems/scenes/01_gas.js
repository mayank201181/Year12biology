/* Scene 1: B3.1 Gas exchange, ventilation & Bohr shift (SL + HL).
   Covers Fick's principles & Type I/II pneumocytes + surfactant (IRDS), Boyle's law antagonistic ventilation,
   spirometer trace + worked calculation (VE = 6.0 dm3/min, VC = 4.40 dm3), leaf mesophyll & K+/ABA stomatal guard cells,
   [HL] HbA cooperative binding (270M/RBC, 65x), [HL] animated Bohr shift (+22% unloading at 4.0 kPa), and [HL] HbF vs myoglobin. */
scene('gas', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('niche'); d.who('codon');

  // 1. Alveolus & Fick's principles ('fick')
  const fickG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, fickG);
  T(fickG, 0, -186, "B3.1 FICK'S PRINCIPLES & ALVEOLAR DESIGN (~70 m²)", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Alveolus sac (left-centre) + capillary arc (bottom)
  const alvG = G(fickG); tr(alvG, -145, -18);
  E('circle', { r: 108, fill: 'rgba(56,189,248,0.14)', stroke: '#F48FA6', 'stroke-width': 7 }, alvG);
  // Moist surfactant inner lining (dashed sky ring)
  E('circle', { r: 96, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, alvG);
  // Type II pneumocyte (cuboidal green cell inside rim)
  E('rect', { x: -102, y: -24, width: 28, height: 34, rx: 7, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2.5 }, alvG);
  T(alvG, 0, -18, 'ALVEOLUS', { size: 20, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(alvG, 0, 8, '~0.5 µm barrier', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Capillary curved pipe beneath alveolus
  E('path', { d: 'M-142,120 Q0,148 142,120', fill: 'none', stroke: '#DC2626', 'stroke-width': 26, 'stroke-linecap': 'round' }, alvG);
  const fRbc = [];
  for (let i = 0; i < 4; i++) fRbc.push(E('ellipse', { rx: 14, ry: 7, fill: '#FCA5A5', stroke: '#991B1B', 'stroke-width': 2 }, alvG));
  // O2 diffusing down into capillary, CO2 diffusing up
  const o2Dot = molO2(alvG, 9);
  const co2Dot = molCO2(alvG, 8);

  // Right callout cards inside fickG
  const fRows = [
    ['TYPE I PNEUMOCYTE', 'Thin squamous cell (~0.5 µm path)', '#F48FA6'],
    ['TYPE II + SURFACTANT', 'Breaks H-bonds · Stops collapse / IRDS', '#56D69B'],
    ['MOIST + VENTILATED', 'Dissolves gases · Keeps steep gradient', '#38BDF8'],
  ];
  fRows.forEach(([h, b, col], i) => {
    const y = -114 + i * 86;
    E('rect', { x: 26, y: y - 28, width: 306, height: 70, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, fickG);
    T(fickG, 42, y - 2, h, { size: 17, weight: 800, fill: col });
    T(fickG, 42, y + 24, b, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  });
  T(fickG, 0, 192, 'Large SA (~70 m²) · Thin (~0.5 µm) · Moist · Steep gradient (Ventilation + Capillaries)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 2. Boyle's law antagonistic ventilation ('vent')
  const ventG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, ventG);
  T(ventG, 0, -186, "ANTAGONISTIC VENTILATION · BOYLE'S LAW (V ↑ ⇒ P ↓)", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left live animated thorax
  E('rect', { x: -328, y: -148, width: 270, height: 294, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ventG);
  const vLung = lungs(ventG, 0.60); tr(vLung, -193, -24);
  const vDiaph = E('path', { d: 'M-282,76 Q-193,42 -104,76', fill: 'none', stroke: '#F5B731', 'stroke-width': 7, 'stroke-linecap': 'round' }, ventG);
  const vPhase = T(ventG, -193, 122, 'INSPIRATION', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right table: 3 phases
  const vRows = [
    ['INSPIRATION', 'Diaphragm flattens + **EXternal** intercostals\nRibs UP & OUT → Vol ↑ → P < atm → Air IN', '#56D69B'],
    ['QUIET EXPIRATION', 'Diaphragm domes + **passive elastic recoil**\nRibs DOWN & IN → Vol ↓ → P > atm → Air OUT', '#38BDF8'],
    ['FORCED EXPIRATION', '**INternal** intercostals + **abdominals** contract\nSharp Vol ↓ → high P forces reserve air OUT', '#FCA5A5'],
  ];
  vRows.forEach(([h, b, col], i) => {
    const y = -104 + i * 96;
    E('rect', { x: -36, y: y - 40, width: 364, height: 84, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, ventG);
    T(ventG, -20, y - 14, h, { size: 17.5, weight: 800, fill: col });
    T(ventG, -20, y + 10, b, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });
  });
  T(ventG, 0, 192, 'Mnemonic: **EXternal** pulls ribs EXternally (IN) · **INternal** pulls IN (forced EX)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Spirometer trace + worked example ('spiro')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, spG);
  T(spG, 0, -186, 'SPIROMETER TRACE & WORKED VENTILATION MATH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes left panel (-310..-20, y: -135..85)
  E('rect', { x: -308, y: 40, width: 294, height: 44, fill: 'rgba(148,163,184,0.16)' }, spG);
  T(spG, -161, 68, 'Residual Volume (RV ≈ 1.2 dm³)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -308, y1: 84, x2: -10, y2: 84, stroke: '#94A3B8', 'stroke-width': 2.5 }, spG);
  E('line', { x1: -308, y1: -140, x2: -308, y2: 84, stroke: '#94A3B8', 'stroke-width': 2.5 }, spG);
  T(spG, -316, -126, '6.0', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(spG, -316, -24, '3.0', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(spG, -316, 46, '1.2', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  const spWave = E('path', {
    d: 'M-302,-24 Q-288,-48 -274,-24 Q-260,0 -246,-24 Q-232,-48 -218,-24 Q-204,0 -190,-34 Q-172,-130 -156,-126 Q-140,-120 -122,36 Q-110,40 -96,-24 Q-80,-48 -64,-24 Q-48,0 -32,-24',
    fill: 'none', stroke: '#34D399', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, spG);
  // VT and VC brackets
  E('line', { x1: -246, y1: -42, x2: -246, y2: -6, stroke: '#38BDF8', 'stroke-width': 3 }, spG);
  T(spG, -246, -54, 'VT', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -108, y1: -126, x2: -108, y2: 36, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, spG);
  T(spG, -64, -76, 'VC', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, -160, 112, 'Time (s) · Vol (dm³)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right worked math box
  E('rect', { x: 14, y: -140, width: 316, height: 266, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, spG);
  T(spG, 172, -108, 'WORKED CALCULATION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spS1 = T(spG, 32, -70, '1. 6 breaths / 30 s → **f = 12 min⁻¹**', { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  const spS2 = T(spG, 32, -26, '2. **VE = VT × f** = 0.50 × 12\n    = **6.0 dm³ min⁻¹**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });
  const spS3 = T(spG, 32, 40, '3. **VC = VT + IRV + ERV**\n    = 0.50 + 2.80 + 1.10\n    = **4.40 dm³**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(spG, 0, 186, 'RV (~1.2 dm³) cannot be measured directly by a simple spirometer!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Leaf gas exchange & animated stomatal guard cells ('leaf')
  const lfG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, lfG);
  T(lfG, 0, -186, 'LEAF MESOPHYLL & OSMOTIC STOMATAL GUARD CELLS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left leaf layers
  E('rect', { x: -326, y: -146, width: 292, height: 280, rx: 16, fill: 'rgba(34,197,94,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, lfG);
  E('rect', { x: -310, y: -130, width: 260, height: 20, rx: 6, fill: '#F59E0B', opacity: 0.8 }, lfG);
  T(lfG, -180, -115, 'Waxy cuticle (waterproof)', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Palisade cells
  for (let i = 0; i < 6; i++) E('rect', { x: -306 + i * 42, y: -102, width: 34, height: 64, rx: 6, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2 }, lfG);
  T(lfG, -180, -64, 'Palisade (light)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Spongy mesophyll loose circles
  [[-268, 4], [-192, -6], [-110, 6], [-234, 54], [-146, 52]].forEach(([cx, cy]) => {
    E('circle', { cx, cy, r: 22, fill: '#22C55E', opacity: 0.72, stroke: '#86EFAC', 'stroke-width': 2 }, lfG);
  });
  T(lfG, -180, 108, 'Spongy mesophyll air spaces', { size: 16, weight: 800, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // Right animated guard cells (bowing open in daylight vs flaccid with ABA)
  E('rect', { x: -10, y: -146, width: 336, height: 280, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lfG);
  const gcL = E('path', { d: '', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 4 }, lfG);
  const gcR = E('path', { d: '', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 4 }, lfG);
  const gcInL = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6 }, lfG);
  const gcInR = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6 }, lfG);
  const stLbl = T(lfG, 158, -110, 'DAYLIGHT: H⁺ pump → K⁺ in → TURGID OPEN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lfG, 158, 106, 'Thicker inner cellulose wall + radial microfibrils', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(lfG, 0, 186, '0.04% air CO₂ in ↔ H₂O transpiration out · Drought **ABA** triggers K⁺ efflux → CLOSED', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  // 5. [HL] Haemoglobin cooperative binding ('hb')
  const hbG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, hbG);
  T(hbG, 0, -186, '[HL] HAEMOGLOBIN (HbA, α₂β₂) & COOPERATIVE BINDING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left tetramer diagram
  const tetG = G(hbG); tr(tetG, -172, -14);
  const subCols = ['#EF4444', '#F97316', '#3B82F6', '#0EA5E9'];
  const subPos = [[-48, -44, 'α₁'], [48, -44, 'α₂'], [-48, 44, 'β₁'], [48, 44, 'β₂']];
  const o2Slots = [];
  subPos.forEach(([sx, sy, lb], i) => {
    E('circle', { cx: sx, cy: sy, r: 42, fill: subCols[i], opacity: 0.82, stroke: '#F8FAFC', 'stroke-width': 2.5 }, tetG);
    T(tetG, sx, sy - 10, lb, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('circle', { cx: sx, cy: sy + 14, r: 12, fill: '#FDE047', stroke: '#854D0E', 'stroke-width': 2 }, tetG);
    T(tetG, sx, sy + 19, 'Fe', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    const o = molO2(tetG, 8); tr(o, sx + (sx < 0 ? -34 : 34), sy + (sy < 0 ? -24 : 24));
    o2Slots.push(o);
  });
  T(hbG, -172, 118, '270M Hb/RBC · 4 haem Fe²⁺ · 65× O₂!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right stats & sigmoidal summary
  E('rect', { x: -4, y: -140, width: 334, height: 274, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: IBBIO.violet, 'stroke-width': 2.5 }, hbG);
  T(hbG, 163, -104, 'WHY PLASMA ALONE FAILS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(hbG, 16, -66, '• Rest need: **~250 cm³ O₂ min⁻¹**\n• Plasma holds: **~3 cm³ dm⁻³**\n• 1st O₂ twists tetramer → 2nd & 3rd\n  bind easily (**sigmoidal S-curve**)\n• Alveoli (**13 kPa**): **~97% sat**\n• Tissues (**2–6 kPa**): steep drop!',
    { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });
  T(hbG, 0, 188, 'Cooperative binding turns HbA into an automatic O₂ delivery valve!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6 & 7. SHOWPIECE: Animated Oxygen Dissociation & Bohr Shift Graph ('bohr' + 'fetal')
  const bohrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, bohrG);
  const bTitle = T(bohrG, 0, -188, '[HL] THE BOHR SHIFT — RIGHT = LOWER AFFINITY = MORE O₂ UNLOADED', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot axes: x in [-290..110] (width 400 -> 0..14 kPa), y in [105..-135] (height 240 -> 0..100%)
  const gx = kpa => -290 + (kpa / 14) * 400;
  const gy = sat => 105 - (sat / 100) * 240;
  E('line', { x1: -290, y1: 105, x2: 120, y2: 105, stroke: '#CBD5E1', 'stroke-width': 2.5 }, bohrG);
  E('line', { x1: -290, y1: -142, x2: -290, y2: 105, stroke: '#CBD5E1', 'stroke-width': 2.5 }, bohrG);
  E('line', { x1: -290, y1: gy(50), x2: 115, y2: gy(50), stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, bohrG);
  [0, 50, 100].forEach(s => T(bohrG, -300, gy(s) + 6, String(s), { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB }));
  [0, 4, 8, 12].forEach(k => T(bohrG, gx(k), 128, String(k), { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
  T(bohrG, -85, 152, 'Partial pressure of O₂ (kPa)', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(bohrG, -335, -18, '% O₂', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 4 Curves
  const cHbA = E('path', {
    d: `M${gx(0)},${gy(0)} C${gx(1.4)},${gy(5)} ${gx(2.2)},${gy(36)} ${gx(4.0)},${gy(74)} C${gx(6.2)},${gy(93)} ${gx(9.5)},${gy(97)} ${gx(13.5)},${gy(98)}`,
    fill: 'none', stroke: '#34D399', 'stroke-width': 4.5,
  }, bohrG);
  const cBohr = E('path', {
    d: `M${gx(0)},${gy(0)} C${gx(2.0)},${gy(4)} ${gx(3.0)},${gy(26)} ${gx(4.0)},${gy(52)} C${gx(6.8)},${gy(86)} ${gx(10.0)},${gy(95)} ${gx(13.5)},${gy(97)}`,
    fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, bohrG);
  const cHbF = E('path', {
    d: `M${gx(0)},${gy(0)} C${gx(0.9)},${gy(8)} ${gx(1.6)},${gy(48)} ${gx(3.2)},${gy(83)} C${gx(5.2)},${gy(95)} ${gx(9.0)},${gy(98)} ${gx(13.5)},${gy(99)}`,
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1',
  }, bohrG);
  const cMyo = E('path', {
    d: `M${gx(0)},${gy(0)} Q${gx(0.4)},${gy(86)} ${gx(2.2)},${gy(95)} Q${gx(6.0)},${gy(98)} ${gx(13.5)},${gy(99)}`,
    fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5, 'stroke-dasharray': '8 5',
  }, bohrG);

  // Vertical ruler at 4.0 kPa showing 74% vs 52% (+22% Bohr bonus)
  const r4 = G(bohrG);
  E('line', { x1: gx(4), y1: gy(98), x2: gx(4), y2: gy(0), stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, r4);
  E('line', { x1: gx(4), y1: gy(74), x2: gx(4), y2: gy(52), stroke: '#FF6B6B', 'stroke-width': 7 }, r4);
  E('circle', { cx: gx(4), cy: gy(74), r: 6, fill: '#34D399', stroke: '#FFFFFF', 'stroke-width': 2 }, r4);
  E('circle', { cx: gx(4), cy: gy(52), r: 6, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, r4);
  const bArr = arrow(r4, gx(3.5), gy(63), gx(5.6), gy(63), { color: '#EF4444', width: 4 });
  T(r4, gx(6.0), gy(63) + 6, 'Bohr shift →', { size: 15.5, weight: 800, fill: '#FCA5A5' });

  // Right info box (switches cleanly between Bohr math and Fetal/Myoglobin notes)
  const bBox = G(bohrG);
  E('rect', { x: 132, y: -140, width: 204, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#EF4444', 'stroke-width': 2.5 }, bBox);
  T(bBox, 234, -108, 'BOHR MATH (4 kPa)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bBox, 146, -74, 'Lung (13 kPa): **98%**\npH 7.4: **74%** (24% off)\npH 7.2: **52%** (46% off)\nBonus: **+22 pts O₂!**\n\n**CADET faces RIGHT**\nCO₂·Acid·DPG·Ex·T',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  const fBox = G(bohrG);
  E('rect', { x: 132, y: -140, width: 204, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fBox);
  T(fBox, 234, -108, 'LEFT-SHIFTED CURVES', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fBox, 146, -72, '**Myoglobin** (purple):\n1 haem · **hyperbolic**\nEmergency O₂ store\n\n**Fetal HbF** (blue):\nα₂γ₂ · **higher affinity**\nPulls O₂ at placenta\n(**3–4 kPa**)!',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });

  T(bohrG, 0, 192, 'Carbonic anhydrase: CO₂ + H₂O → H⁺ + HCO₃⁻ · Left = tighter grip · Right = faster release!', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('vent') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('spiro') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('leaf') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('hb') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('bohr') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fetal') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(fickG, at('fick') + 0.06, end('fick') + 0.2, 780, 385);
  d.pop(ventG, at('vent') + 0.06, end('vent') + 0.2, 780, 385);
  d.pop(spG, at('spiro') + 0.06, end('spiro') + 0.2, 780, 385);
  d.pop(lfG, at('leaf') + 0.06, end('leaf') + 0.2, 780, 385);
  d.pop(hbG, at('hb') + 0.06, end('hb') + 0.2, 780, 385);
  d.pop(bohrG, at('bohr') + 0.06, end('fetal') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('fick') && t <= end('fick') + 0.3) {
      fRbc.forEach((c, i) => {
        const u = ((t * 0.28 + i * 0.25) % 1);
        const x = lerp(-130, 130, u), y = 122 + Math.sin(u * Math.PI) * 14;
        tr(c, x, y);
      });
      const ph = wave(t, 1.8);
      tr(o2Dot, -36, lerp(44, 118, ph));
      tr(co2Dot, 36, lerp(118, 44, ph));
    }
    if (t >= at('vent') && t <= end('vent') + 0.3) {
      const b = wave(t, 2.8);
      vLung.set(b);
      attr(vDiaph, 'd', `M-282,76 Q-193,${(42 + b * 36).toFixed(1)} -104,76`);
      setText(vPhase, b > 0.5 ? 'INSPIRATION (V ↑, P ↓)' : 'EXPIRATION (V ↓, P ↑)');
    }
    if (t >= at('spiro') && t <= end('spiro') + 0.3) {
      const p = P(t, at('spiro') + 0.1, 2.4, easeOut);
      spWave.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(spS1, P(t, mid('spiro', 0.28), 0.35, linear));
      op(spS2, P(t, mid('spiro', 0.50), 0.35, linear));
      op(spS3, P(t, mid('spiro', 0.72), 0.35, linear));
    }
    if (t >= at('leaf') && t <= end('leaf') + 0.3) {
      const openF = t < mid('leaf', 0.68) ? P(t, mid('leaf', 0.22), 1.0, easeOut) : 1 - P(t, mid('leaf', 0.68), 0.9, easeOut);
      const bow = 14 + openF * 34;
      attr(gcL, 'd', `M158,-72 C${(158 - 72 - bow).toFixed(1)},-48 ${(158 - 72 - bow).toFixed(1)},48 158,72 C${(158 - bow).toFixed(1)},42 ${(158 - bow).toFixed(1)},-42 158,-72 Z`);
      attr(gcR, 'd', `M158,-72 C${(158 + 72 + bow).toFixed(1)},-48 ${(158 + 72 + bow).toFixed(1)},48 158,72 C${(158 + bow).toFixed(1)},42 ${(158 + bow).toFixed(1)},-42 158,-72 Z`);
      attr(gcInL, 'd', `M158,-70 C${(158 - bow).toFixed(1)},-40 ${(158 - bow).toFixed(1)},40 158,70`);
      attr(gcInR, 'd', `M158,-70 C${(158 + bow).toFixed(1)},-40 ${(158 + bow).toFixed(1)},40 158,70`);
      setText(stLbl, openF > 0.45 ? 'DAYLIGHT: K⁺ in → OSMOSIS → OPEN' : 'DROUGHT ABA: K⁺ out → FLACCID CLOSED');
    }
    if (t >= at('hb') && t <= end('hb') + 0.3) {
      o2Slots.forEach((o, i) => op(o, P(t, at('hb') + 0.4 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('bohr') && t <= end('fetal') + 0.4) {
      const inFetal = t >= at('fetal') - 0.05;
      const pBohr = P(t, at('bohr') + 0.5, 1.2, easeOut);
      cBohr.setAttribute('stroke-dashoffset', (1 - pBohr).toFixed(4));
      bArr.set(P(t, at('bohr') + 0.8, 0.7, easeOut));
      op(r4, inFetal ? 0 : P(t, mid('bohr', 0.42), 0.4, linear));
      op(bBox, inFetal ? 0 : 1);
      op(fBox, inFetal ? 1 : 0);
      const pF = inFetal ? P(t, at('fetal') + 0.15, 0.9, easeOut) : 0;
      cHbF.setAttribute('stroke-dashoffset', (1 - pF).toFixed(4));
      op(cMyo, inFetal ? P(t, mid('fetal', 0.45), 0.5, linear) : 0);
      setText(bTitle, inFetal ? '[HL] MYOGLOBIN (HYPERBOLIC) · FETAL HbF (LEFT) · ADULT HbA' : '[HL] THE BOHR SHIFT — RIGHT = LOWER AFFINITY = MORE O₂ UNLOADED');
    }
  };
});
