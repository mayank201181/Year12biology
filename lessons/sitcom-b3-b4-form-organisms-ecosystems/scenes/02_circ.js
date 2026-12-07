/* Scene 2: B3.2 Animal circulation, cardiac cycle & tissue fluid (SL + HL).
   Covers artery/capillary/vein structure & pulmonary artery exception, single (fish) vs double (mammal) circulation,
   coronary plaque/thrombus/stent, [HL] animated Wiggers left-heart pressure curve (AV close S1 lub, SL close S2 dub +
   dicrotic notch), [HL] worked cardiac output math (5.76 dm3/min), and [HL] capillary hydrostatic vs oncotic tissue fluid + lymph. */
scene('circ', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('codon');

  // 1. Artery vs Capillary vs Vein ('vessels')
  const vesG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, vesG);
  T(vesG, 0, -186, 'BLOOD VESSELS: STRUCTURE MATCHES LOCAL PRESSURE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    [-220, 'ARTERY', '#EF4444', 56, 20, 'AWAY from heart\nThick elastic wall\nRecoil (~16 kPa)'],
    [0, 'CAPILLARY', '#F59E0B', 26, 20, '7–8 µm lumen\n1-cell fenestrated\nFast diffusion'],
    [220, 'VEIN', '#38BDF8', 56, 40, 'TOWARD heart\nWide lumen (1–2 kPa)\nPocket valves'],
  ];
  const artRing = [];
  cols.forEach(([cx, name, col, rOut, rIn, txt], idx) => {
    E('rect', { x: cx - 102, y: -148, width: 204, height: 300, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, vesG);
    T(vesG, cx, -114, name, { size: 20, weight: 800, anchor: 'middle', fill: col });
    const ringG = G(vesG); tr(ringG, cx, -32);
    E('circle', { r: rOut, fill: col, opacity: idx === 1 ? 0.25 : 0.72, stroke: '#F8FAFC', 'stroke-width': 2.5 }, ringG);
    E('circle', { r: rIn, fill: '#0F172A', stroke: idx === 1 ? '#FDE047' : '#FCA5A5', 'stroke-width': idx === 1 ? 3 : 2, 'stroke-dasharray': idx === 1 ? '6 4' : '' }, ringG);
    if (idx === 2) {
      // Pocket valve flaps inside vein lumen
      E('path', { d: 'M-34,-6 Q-12,10 0,-18 Q12,10 34,-6', fill: 'none', stroke: '#BAE6FD', 'stroke-width': 4, 'stroke-linecap': 'round' }, ringG);
    }
    if (idx === 0) artRing.push(ringG);
    T(vesG, cx, 62, txt, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
  });
  T(vesG, 0, 188, 'Trap: **Pulmonary artery** = deoxygenated · **Pulmonary vein** = oxygenated!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Single vs Double circulation ('double')
  const dblG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, dblG);
  T(dblG, 0, -186, 'SINGLE (FISH) vs DOUBLE CIRCULATION (MAMMALS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Single loop
  E('rect', { x: -328, y: -148, width: 300, height: 304, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dblG);
  T(dblG, -178, -114, 'SINGLE (BONY FISH)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('ellipse', { cx: -178, cy: -8, rx: 86, ry: 68, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, dblG);
  const fChip1 = chip(dblG, '2-Chamber Heart', { size: 15, fill: '#991B1B', stroke: '#FCA5A5', sw: 2 }); tr(fChip1, -178, 58);
  const fChip2 = chip(dblG, 'Gill Capillaries', { size: 15, fill: '#0369A1', stroke: '#7DD3FC', sw: 2 }); tr(fChip2, -178, -74);
  const fishDot = E('circle', { r: 8, fill: '#FFE45C' }, dblG);
  T(dblG, -178, 122, 'Gill capillaries cut pressure\n→ slower systemic flow', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });

  // Right: Double figure-8 loop
  E('rect', { x: 20, y: -148, width: 308, height: 304, rx: 16, fill: 'rgba(239,68,68,0.09)', stroke: '#EF4444', 'stroke-width': 2.5 }, dblG);
  T(dblG, 174, -114, 'DOUBLE (MAMMALS & BIRDS)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('ellipse', { cx: 174, cy: -54, rx: 88, ry: 34, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, dblG);
  E('ellipse', { cx: 174, cy: 46, rx: 102, ry: 42, fill: 'none', stroke: '#EF4444', 'stroke-width': 5.5 }, dblG);
  const hChip = chip(dblG, '4-Chamber + Septum', { size: 14.5, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5 }); tr(hChip, 174, -8);
  T(dblG, 174, -52, 'Low-P Pulmonary', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(dblG, 174, 52, 'High-P Systemic (LV)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const mamDot1 = E('circle', { r: 7, fill: '#38BDF8' }, dblG);
  const mamDot2 = E('circle', { r: 8, fill: '#FFE45C' }, dblG);
  T(dblG, 174, 124, 'Complete septum separates\npulmonary & systemic pressure!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 20 });
  T(dblG, 0, 188, 'Right ventricle protects delicate alveoli · Thick left ventricle drives full-body flow', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 3. Coronary occlusion & stent ('coronary')
  const corG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, corG);
  T(corG, 0, -180, 'CORONARY OCCLUSION, THROMBUS & STENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Artery longitudinal pipe
  E('rect', { x: -300, y: -88, width: 600, height: 140, rx: 14, fill: 'rgba(220,38,38,0.22)', stroke: '#EF4444', 'stroke-width': 6 }, corG);
  // Cholesterol atherosclerotic plaque bulge
  const plq = E('path', { d: 'M-150,-85 Q0,-12 150,-85 Z', fill: '#FACC15', stroke: '#CA8A04', 'stroke-width': 3 }, corG);
  const plqB = E('path', { d: 'M-140,49 Q0,-8 140,49 Z', fill: '#FACC15', stroke: '#CA8A04', 'stroke-width': 3 }, corG);
  T(corG, 0, -56, 'Atherosclerotic Plaque', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Thrombus clot
  const clot = E('ellipse', { cx: 0, cy: -18, rx: 46, ry: 22, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, corG);
  const clotT = T(corG, 0, -12, 'THROMBUS', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Wire-mesh stent overlay (appears late in line)
  const stent = G(corG);
  E('rect', { x: -130, y: -56, width: 260, height: 76, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, stent);
  T(stent, 0, -10, 'WIRE-MESH STENT REOPENS LUMEN', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(corG, 0, 108, 'Plaque narrows lumen → rupture triggers **thrombus** → cuts O₂ & glucose', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(corG, 0, 144, '→ **Myocardial infarction** (heart attack) · Treated by angioplasty **stents** or bypass!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE: [HL] Animated Wiggers Left-Heart Pressure Graph ('wiggers')
  const wigG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, wigG);
  T(wigG, 0, -188, '[HL] LEFT-HEART CARDIAC CYCLE PRESSURE (0.8 s · 75 bpm)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Plot area: x in [-285..285] (0..0.8 s), y in [102..-126] (0..16 kPa)
  const wx = sec => -285 + (sec / 0.8) * 570;
  const wy = kpa => 102 - (kpa / 16) * 228;
  // Phase shading bands
  E('rect', { x: wx(0), y: -130, width: wx(0.1) - wx(0), height: 232, fill: 'rgba(56,189,248,0.10)' }, wigG);
  E('rect', { x: wx(0.1), y: -130, width: wx(0.4) - wx(0.1), height: 232, fill: 'rgba(239,68,68,0.08)' }, wigG);
  E('rect', { x: wx(0.4), y: -130, width: wx(0.8) - wx(0.4), height: 232, fill: 'rgba(52,211,153,0.07)' }, wigG);
  T(wigG, wx(0.05), -110, 'Atrial', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(wigG, wx(0.25), -110, 'Ventricular Systole (0.3 s)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wigG, wx(0.60), -110, 'Diastole (0.4 s)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });

  E('line', { x1: -285, y1: 102, x2: 295, y2: 102, stroke: '#CBD5E1', 'stroke-width': 2.5 }, wigG);
  E('line', { x1: -285, y1: -132, x2: -285, y2: 102, stroke: '#CBD5E1', 'stroke-width': 2.5 }, wigG);
  [0, 4, 10, 16].forEach(k => T(wigG, -295, wy(k) + 5, String(k), { size: 14.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB }));
  [0, 0.2, 0.4, 0.6, 0.8].forEach(s => T(wigG, wx(s), 124, String(s), { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
  T(wigG, -328, -14, 'kPa', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Aorta (orange dashed), Left Ventricle (red), Left Atrium (blue)
  E('path', {
    d: `M${wx(0)},${wy(10.8)} L${wx(0.16)},${wy(10.0)} C${wx(0.21)},${wy(14.8)} ${wx(0.29)},${wy(15.8)} ${wx(0.39)},${wy(12.2)} L${wx(0.41)},${wy(11.3)} L${wx(0.43)},${wy(12.3)} C${wx(0.54)},${wy(11.6)} ${wx(0.68)},${wy(11.0)} ${wx(0.8)},${wy(10.6)}`,
    fill: 'none', stroke: '#F59E0B', 'stroke-width': 4, 'stroke-dasharray': '9 5',
  }, wigG);
  E('path', {
    d: `M${wx(0)},${wy(0.8)} L${wx(0.08)},${wy(1.6)} L${wx(0.11)},${wy(1.1)} L${wx(0.16)},${wy(10.0)} C${wx(0.21)},${wy(15.2)} ${wx(0.29)},${wy(16.0)} ${wx(0.39)},${wy(12.2)} L${wx(0.44)},${wy(0.9)} C${wx(0.56)},${wy(0.5)} ${wx(0.69)},${wy(0.7)} ${wx(0.8)},${wy(0.9)}`,
    fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5,
  }, wigG);
  E('path', {
    d: `M${wx(0)},${wy(1.3)} Q${wx(0.06)},${wy(2.8)} ${wx(0.11)},${wy(1.3)} Q${wx(0.26)},${wy(1.0)} ${wx(0.44)},${wy(2.1)} Q${wx(0.60)},${wy(1.3)} ${wx(0.8)},${wy(1.3)}`,
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5,
  }, wigG);

  // Valve crossover dots
  E('circle', { cx: wx(0.11), cy: wy(1.3), r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, wigG);
  T(wigG, wx(0.11) + 10, wy(1.3) - 14, 'AV shut (S1 LUB)', { size: 14, weight: 800, fill: '#56D69B' });
  E('circle', { cx: wx(0.16), cy: wy(10.0), r: 6.5, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, wigG);
  T(wigG, wx(0.16) + 12, wy(10.0) + 18, 'SL open', { size: 14, weight: 800, fill: '#C4B5FD' });
  E('circle', { cx: wx(0.41), cy: wy(11.3), r: 6.5, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, wigG);
  T(wigG, wx(0.47), wy(13.8), 'SL shut (S2 DUB)', { size: 14, weight: 800, fill: '#FFE45C' });
  T(wigG, wx(0.47), wy(8.6), '← dicrotic notch', { size: 13.5, weight: 700, fill: '#FDBA74', font: FB });

  // Sweeping vertical time cursor
  const wCur = E('line', { x1: wx(0), y1: -130, x2: wx(0), y2: 102, stroke: '#FFFFFF', 'stroke-width': 3, opacity: 0.85 }, wigG);
  T(wigG, 0, 154, 'Red: L. Ventricle   ·   Dashed Gold: Aorta   ·   Blue: L. Atrium', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wigG, 0, 190, 'Valves snap PASSIVELY at pressure crossovers (LUB = Lower AV · DUB = Departing SL)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. [HL] Worked Cardiac Output Math ('cardiacmath')
  const cmSteps = ibbioSteps(d.fg, '[HL] HEART RATE & CARDIAC OUTPUT WORKED EXAMPLE', [
    ['GIVEN', 'Cycle **T = 0.75 s** · Stroke volume **SV = 72 cm³**'],
    ['STEP 1 · HR', '**HR = 60 ÷ 0.75 = 80 beats min⁻¹**'],
    ['STEP 2 · CO', '**CO = HR × SV = 80 × 72 = 5,760 cm³ min⁻¹**'],
    ['CONVERT', 'Divide by **1,000** → **5.76 dm³ min⁻¹**!'],
  ], { w: 710, stroke: IBBIO.gold });

  // 6. [HL] Tissue fluid & lymphatic drainage ('tissue')
  const tisG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, tisG);
  T(tisG, 0, -186, '[HL] CAPILLARY TISSUE FLUID & LYMPHATIC DRAINAGE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Capillary tube across middle
  E('rect', { x: -310, y: -76, width: 620, height: 74, rx: 14, fill: linGrad('#DC2626', '#2563EB', false), opacity: 0.78, stroke: '#F8FAFC', 'stroke-width': 3, 'stroke-dasharray': '14 8' }, tisG);
  T(tisG, -170, -32, 'ARTERIOLAR END', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(tisG, 170, -32, 'VENULAR END', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Pressures & arrows
  const aOut1 = arrow(tisG, -200, 4, -200, 74, { color: '#FFE45C', width: 5 });
  const aOut2 = arrow(tisG, -140, 4, -140, 74, { color: '#FFE45C', width: 5 });
  T(tisG, -170, -108, 'Hydrostatic 4.3 > Oncotic 3.3 kPa', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tisG, -170, 102, 'ULTRAFILTRATION OUT\n(H₂O, O₂, glucose, amino acids)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 21 });

  const aIn1 = arrow(tisG, 130, 74, 130, 4, { color: '#56D69B', width: 5 });
  const aIn2 = arrow(tisG, 190, 74, 190, 4, { color: '#56D69B', width: 5 });
  T(tisG, 170, -108, 'Hydrostatic 1.6 < Oncotic 3.3 kPa', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(tisG, 170, 102, '~90% returns by OSMOSIS\n~10% → Lymphatics → Thoracic duct', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 21 });
  // Lymph vessel bar bottom
  E('rect', { x: -240, y: 146, width: 480, height: 32, rx: 14, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 2.5 }, tisG);
  T(tisG, 0, 168, 'Low plasma albumin (protein deficiency) ↓ oncotic P → OEDEMA!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('double') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('coronary') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('wiggers') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cardiacmath') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('tissue') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(vesG, at('vessels') + 0.06, end('vessels') + 0.2, 780, 385);
  d.pop(dblG, at('double') + 0.06, end('double') + 0.2, 780, 385);
  d.pop(corG, at('coronary') + 0.06, end('coronary') + 0.2, 780, 385);
  d.pop(wigG, at('wiggers') + 0.06, end('wiggers') + 0.2, 780, 385);
  d.pop(cmSteps, at('cardiacmath') + 0.06, end('cardiacmath') + 0.2, 780, 385);
  d.pop(tisG, at('tissue') + 0.06, end('tissue') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('vessels') && t <= end('vessels') + 0.3) {
      const p = 1 + 0.09 * wave(t, 0.85);
      tr(artRing[0], -220, -32, p);
    }
    if (t >= at('double') && t <= end('double') + 0.3) {
      const a = t * 1.9;
      tr(fishDot, -178 + Math.cos(a) * 86, -8 + Math.sin(a) * 68);
      tr(mamDot1, 174 + Math.cos(a * 1.4) * 88, -54 + Math.sin(a * 1.4) * 34);
      tr(mamDot2, 174 + Math.cos(-a * 1.4) * 102, 46 + Math.sin(-a * 1.4) * 42);
    }
    if (t >= at('coronary') && t <= end('coronary') + 0.3) {
      const stP = P(t, mid('coronary', 0.65), 0.6, pop);
      op(stent, stP);
      op(clot, 1 - stP * 0.85);
      op(clotT, 1 - stP * 0.9);
      tr(plq, 0, -stP * 18); tr(plqB, 0, stP * 18);
    }
    if (t >= at('wiggers') && t <= end('wiggers') + 0.3) {
      const cyc = ((t - at('wiggers')) % 3.6) / 3.6;
      const cx = wx(cyc * 0.8);
      attr(wCur, 'x1', cx); attr(wCur, 'x2', cx);
    }
    if (t >= at('cardiacmath') && t <= end('cardiacmath') + 0.3) {
      cmSteps.step(1 + 3 * P(t, at('cardiacmath') + 0.25, 3.2, linear));
    }
    if (t >= at('tissue') && t <= end('tissue') + 0.3) {
      const p1 = P(t, at('tissue') + 0.2, 0.9, easeOut);
      const p2 = P(t, mid('tissue', 0.44), 0.9, easeOut);
      aOut1.set(p1); aOut2.set(p1);
      aIn1.set(p2); aIn2.set(p2);
    }
  };
});
