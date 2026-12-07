/* Scene 2: D3.3 Homeostasis & kidney nephron (SL + HL).
   Covers negative feedback setpoint loop, animated blood glucose seesaw (β cells/insulin/GLUT4/glycogenesis
   vs α cells/glucagon/glycogenolysis/gluconeogenesis), Type 1 vs Type 2 diabetes, thermoregulation (~37 °C),
   [HL] Bowman's capsule ultrafiltration + PCT 100% glucose, [HL] Loop of Henle countercurrent (300->1200 mOsm)
   & ADH aquaporins in collecting duct, and [HL] 120 cm³ min⁻¹ filtrate worked calculation (1.2 vs 0.48 cm³ min⁻¹). */
scene('homeo', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('niche');

  // 1. Negative Feedback Loop ('feedback')
  const fbG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, fbG);
  T(fbG, 0, -178, 'HOMEOSTASIS: NEGATIVE FEEDBACK LOOP (SL)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const boxes = [
    [-210, -82, 'RECEPTOR', 'Detects deviation', '#38BDF8'],
    [0, -82, 'CONTROL CENTRE', 'Compares to setpoint', '#FFE45C'],
    [210, -82, 'EFFECTORS', 'Antagonistic response', '#34D399'],
  ];
  boxes.forEach(([bx, by, t1, t2, col]) => {
    E('rect', { x: bx - 95, y: by - 44, width: 190, height: 88, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, fbG);
    T(fbG, bx, by - 8, t1, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(fbG, bx, by + 20, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  arrow(fbG, -112, -82, -98, -82, { color: '#FFE45C', width: 4 });
  arrow(fbG, 98, -82, 112, -82, { color: '#FFE45C', width: 4 });
  const fbRet = E('path', { d: 'M210,-36 L210,48 L-210,48 L-210,-36', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '12 8' }, fbG);
  const revTag = chip(fbG, 'REVERSES DEVIATION → BACK TO SETPOINT', { size: 18, fill: '#064E3B', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(revTag, 0, 48);
  T(fbG, 0, 128, '**Negative feedback** = reverses deviation (stability, NOT "bad"!)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(fbG, 0, 166, '**Positive feedback** = amplifies change (LH surge, oxytocin, ice-albedo)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  // 2. SHOWPIECE 1: Animated Blood Glucose Seesaw ('glucose')
  const gluG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, gluG);
  T(gluG, 0, -184, 'BLOOD GLUCOSE HOMEOSTASIS (~5 mmol dm⁻³)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fulcrum + oscillating seesaw beam
  E('polygon', { points: '0,6 -24,48 24,48', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, gluG);
  T(gluG, 0, 72, 'SETPOINT ~5 mmol dm⁻³', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const beam = G(gluG); tr(beam, 0, 2);
  E('line', { x1: -260, y1: 0, x2: 260, y2: 0, stroke: '#F8FAFC', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: -220, cy: -22, r: 20, fill: ball('#38BDF8', '#0284C7') }, beam);
  T(beam, -220, -15, 'β', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 220, cy: -22, r: 20, fill: ball('#F59E0B', '#B45309') }, beam);
  T(beam, 220, -15, 'α', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Left box: High glucose -> Insulin
  E('rect', { x: -328, y: -160, width: 304, height: 96, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gluG);
  T(gluG, -176, -132, 'HIGH GLUCOSE (after meal)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gluG, -176, -106, 'Pancreatic **β cells** → **INSULIN**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gluG, -176, -80, 'GLUT4 uptake + **glycogenesis**', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // Right box: Low glucose -> Glucagon
  E('rect', { x: 24, y: -160, width: 304, height: 96, rx: 14, fill: 'rgba(245,158,11,0.12)', stroke: '#F59E0B', 'stroke-width': 2.5 }, gluG);
  T(gluG, 176, -132, 'LOW GLUCOSE (fasting)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(gluG, 176, -106, 'Pancreatic **α cells** → **GLUCAGON**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gluG, 176, -80, '**Glycogenolysis** + **gluconeogenesis**', { size: 15, weight: 700, anchor: 'middle', fill: '#FED7AA', boldFill: '#F59E0B', font: FB });

  // Bottom memory strip
  E('rect', { x: -328, y: 94, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#34D399', 'stroke-width': 2.5 }, gluG);
  T(gluG, 0, 128, 'Target organs: **Liver, skeletal muscle & adipose** (islets of Langerhans)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gluG, 0, 162, 'Glucose (sugar)  ≠  **Glycogen** (storage)  ≠  **Glucagon** (hormone)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });
  T(gluG, 0, 190, 'Insulin = Glucose goes IN  ·  Glucagon = Glucose is GONE', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Type 1 vs Type 2 Diabetes ('diabetes')
  const diabG = ibbioCompare(d.fg,
    { title: 'TYPE 1 DIABETES', col: '#FF6B6B',
      body: '• **Autoimmune destruction** of pancreatic **β cells**\n• **No insulin** produced (usually early onset)\n• Treated with monitored **insulin injections**\n• Excess glucose passes PCT max → sweet **polyuria**' },
    { title: 'TYPE 2 DIABETES', col: '#F5B731',
      body: '• Target cells develop **insulin resistance**\n• Downregulated / unresponsive insulin receptors\n• Linked to diet, obesity & genetics\n• Managed with **diet, exercise & sensitisers**' },
    { w: 720 });

  // 4. Thermoregulation Studio ('thermo')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, thG);
  T(thG, 0, -184, 'THERMOREGULATION (~37 °C · SKIN & HYPOTHALAMUS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const thm = thermometer(thG, 185, '#EF4444'); tr(thm, 0, 88);
  T(thG, 0, 136, '37 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -330, y: -140, width: 280, height: 265, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, thG);
  T(thG, -190, -104, 'TOO HOT (> 37 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(thG, -190, -64, '• Skin arteriole\n  **vasodilation**\n• **Sweat** evaporative\n  cooling\n• Lower metabolic rate', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 50, y: -140, width: 280, height: 265, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, thG);
  T(thG, 190, -104, 'TOO COLD (< 37 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(thG, 190, -64, '• **Vasoconstriction**\n• **Shivering** (skeletal\n  muscle contractions)\n• **Thyroxin** & brown fat\n• Hair erectors contract', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(thG, 0, 186, 'Peripheral skin & core **hypothalamus** thermoreceptors coordinate effectors!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 5. [HL] Ultrafiltration & PCT ('nephron')
  const nepG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, nepG);
  T(nepG, 0, -184, '[HL] ULTRAFILTRATION (BOWMAN) & PCT REABSORPTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bowman's capsule + wider afferent / narrower efferent
  E('rect', { x: -328, y: -148, width: 324, height: 300, rx: 16, fill: 'rgba(239,68,68,0.09)', stroke: '#F87171', 'stroke-width': 2.5 }, nepG);
  T(nepG, -166, -116, "BOWMAN'S CAPSULE", { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Afferent (thick) -> Glomerulus -> Efferent (thin)
  E('line', { x1: -310, y1: -55, x2: -206, y2: -45, stroke: '#EF4444', 'stroke-width': 13, 'stroke-linecap': 'round' }, nepG);
  E('line', { x1: -130, y1: -45, x2: -32, y2: -55, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, nepG);
  E('circle', { cx: -168, cy: -38, r: 36, fill: 'rgba(239,68,68,0.35)', stroke: '#FCA5A5', 'stroke-width': 3 }, nepG);
  T(nepG, -168, -32, 'HIGH P', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nepG, -264, -76, 'Wider Afferent', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nepG, -76, -76, 'Narrow Efferent', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Cup & basement membrane
  E('path', { d: 'M-220,-18 C-220,42 -116,42 -116,-18', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, nepG);
  E('path', { d: 'M-212,-14 C-212,30 -124,30 -124,-14', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, nepG);
  const fDots = [];
  for (let i = 0; i < 4; i++) fDots.push(E('circle', { r: 5, fill: '#38BDF8' }, nepG));
  T(nepG, -166, 62, 'Fenestrations + **basement membrane**', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(nepG, -166, 86, '+ **podocyte** slits block proteins & RBCs', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(nepG, -166, 118, 'Mirrored by Singapore NEWater!', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Right: PCT Selective Reabsorption
  E('rect', { x: 10, y: -148, width: 318, height: 300, rx: 16, fill: 'rgba(52,211,153,0.09)', stroke: '#34D399', 'stroke-width': 2.5 }, nepG);
  T(nepG, 169, -116, 'PROXIMAL TUBULE (PCT)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nepG, 169, -68, '• Dense **microvilli** (huge SA)\n• Abundant **mitochondria** (ATP)\n• Active **Na⁺ pumping** drives\n  Na⁺-cotransport:\n  **100% glucose & amino acids**\n• ~**80% water** reabsorbed by\n  osmosis back to blood!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(nepG, 0, 190, 'Size & negative-charge filter passes H₂O, glucose, amino acids, salts & urea!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6. SHOWPIECE 2: [HL] Animated Loop of Henle + ADH Collecting Duct ('henle')
  const henG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, henG);
  T(henG, 0, -190, '[HL] LOOP OF HENLE & ADH COLLECTING DUCT', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cortex & Medulla gradient zones
  E('rect', { x: -328, y: -158, width: 656, height: 90, rx: 10, fill: 'rgba(254,240,138,0.12)', stroke: '#FDE68A', 'stroke-width': 1.5 }, henG);
  E('rect', { x: -328, y: -68, width: 656, height: 222, rx: 10, fill: 'rgba(249,115,22,0.15)', stroke: '#FB923C', 'stroke-width': 1.5 }, henG);
  T(henG, -314, -134, 'CORTEX (~300 mOsm kg⁻¹)', { size: 15, weight: 800, fill: '#FDE68A' });
  T(henG, -314, -44, 'MEDULLA (300 → 1,200 mOsm kg⁻¹)', { size: 15, weight: 800, fill: '#FDBA74' });

  // Nephron Loop + Collecting Duct path
  const tubD = 'M-240,-108 L-160,-108 L-160,114 C-160,142 -42,142 -42,114 L-42,-108 C-42,-135 90,-135 125,-104 L125,136';
  E('path', { d: tubD, fill: 'none', stroke: '#0284C7', 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, henG);
  E('path', { d: tubD, fill: 'none', stroke: '#BAE6FD', 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, henG);

  // Descending limb H2O arrows out
  T(henG, -248, 12, 'H₂O out', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(henG, -248, 34, '(osmosis)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  arrow(henG, -172, -10, -214, -10, { color: '#38BDF8', width: 4 });
  arrow(henG, -172, 54, -214, 54, { color: '#38BDF8', width: 4 });

  // Ascending limb Na+/Cl- active transport
  T(henG, 36, 12, 'Na⁺/Cl⁻ out', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(henG, 36, 34, '(ATP · no H₂O)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  arrow(henG, -30, -10, 12, -10, { color: '#FB923C', width: 4 });
  arrow(henG, -30, 54, 12, 54, { color: '#FB923C', width: 4 });

  // Collecting duct + ADH Aquaporins box
  E('rect', { x: 165, y: -44, width: 150, height: 158, rx: 12, fill: 'rgba(124,58,237,0.28)', stroke: '#A78BFA', 'stroke-width': 3 }, henG);
  T(henG, 240, -16, '+ADH (Pituitary)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(henG, 240, 12, 'Inserts', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(henG, 240, 34, 'AQUAPORINS', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(henG, 240, 62, 'H₂O out →', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(henG, 240, 88, 'Small volume', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(henG, 240, 106, 'CONC. URINE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cdH2O = [];
  for (let i = 0; i < 3; i++) cdH2O.push(E('circle', { r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, henG));
  T(henG, 125, -130, 'Collecting Duct', { size: 15.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(henG, 0, 194, 'Hypothalamus osmoreceptors → Posterior pituitary **ADH** → **Collecting duct**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 7. [HL] Worked Filtrate Math (120 cm³ min⁻¹) ('adhmath')
  const mathG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, mathG);
  T(mathG, 0, -178, '[HL] WORKED EXAMPLE: FILTRATE = 120 cm³ min⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: -136, width: 650, height: 118, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mathG);
  T(mathG, -300, -104, 'HYDRATED (LOW ADH): 99.0% reabsorbed → 1.0% (0.010) urine', { size: 17, weight: 800, fill: '#7DD3FC', font: FB });
  const mHyd = meter(mathG, { w: 335, h: 28, color: '#38BDF8' }); tr(mHyd, -300, -78);
  T(mathG, 52, -56, '120 × 0.010 = 1.2 cm³ min⁻¹', { size: 17, weight: 800, fill: '#FFFFFF' });
  T(mathG, -300, -32, 'Larger volume of dilute (hypotonic) urine', { size: 15.5, weight: 700, fill: '#BAE6FD', font: FB });

  E('rect', { x: -325, y: 6, width: 650, height: 118, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, mathG);
  T(mathG, -300, 38, 'DEHYDRATED (HIGH ADH): 99.6% reabsorbed → 0.4% (0.004) urine', { size: 17, weight: 800, fill: '#FDE68A', font: FB });
  const mDeh = meter(mathG, { w: 335, h: 28, color: '#F59E0B' }); tr(mDeh, -300, 64);
  T(mathG, 52, 86, '120 × 0.004 = 0.48 cm³ min⁻¹', { size: 17, weight: 800, fill: '#FFE45C' });
  T(mathG, -300, 110, 'Concentrated urine — **60% LESS urine volume**!', { size: 16, weight: 700, fill: '#FED7AA', boldFill: '#56D69B', font: FB });
  T(mathG, 0, 176, 'Just +0.6% extra water reabsorption cuts urine output by 60%!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('glucose') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('diabetes') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('thermo') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nephron') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('henle') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('adhmath') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(fbG, at('feedback') + 0.06, end('feedback') + 0.2, 780, 385);
  d.pop(gluG, at('glucose') + 0.06, end('glucose') + 0.2, 780, 385);
  d.pop(diabG, at('diabetes') + 0.06, end('diabetes') + 0.2, 780, 385);
  d.pop(thG, at('thermo') + 0.06, end('thermo') + 0.2, 780, 385);
  d.pop(nepG, at('nephron') + 0.06, end('nephron') + 0.2, 780, 385);
  d.pop(henG, at('henle') + 0.06, end('henle') + 0.2, 780, 385);
  d.pop(mathG, at('adhmath') + 0.06, end('adhmath') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('feedback') && t <= end('feedback') + 0.3) {
      fbRet.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    }
    if (t >= at('glucose') && t <= end('glucose') + 0.3) {
      const ang = Math.sin((t - at('glucose')) * 1.4) * 5;
      tr(beam, 0, 2, 1, ang);
    }
    if (t >= at('thermo') && t <= end('thermo') + 0.3) {
      thm.set(0.5 + 0.36 * Math.sin((t - at('thermo')) * 1.3));
    }
    if (t >= at('nephron') && t <= end('nephron') + 0.3) {
      fDots.forEach((dot, i) => {
        const f = ((t * 0.65) + i * 0.25) % 1;
        attr(dot, 'cx', -190 + i * 15);
        attr(dot, 'cy', lerp(-14, 24, f));
        dot.style.opacity = (1 - f * 0.7).toFixed(3);
      });
    }
    if (t >= at('henle') && t <= end('henle') + 0.3) {
      cdH2O.forEach((c, i) => {
        const f = ((t * 0.6) + i * 0.33) % 1;
        attr(c, 'cx', lerp(128, 178, f));
        attr(c, 'cy', -10 + i * 42);
        c.style.opacity = Math.min(1, f * 5, (1 - f) * 5).toFixed(3);
      });
    }
    if (t >= at('adhmath') && t <= end('adhmath') + 0.4) {
      mHyd.set(0.95 * P(t, at('adhmath') + 0.2, 1.0, easeOut));
      mDeh.set(0.38 * P(t, mid('adhmath', 0.42), 1.0, easeOut));
    }
  };
});
