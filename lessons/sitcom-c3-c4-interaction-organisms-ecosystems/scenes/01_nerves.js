/* Scene 1: C3.1 Reflexes, medulla & hormones (SL).
   Covers nervous vs endocrine + CNS/PNS, animated spinal pain-withdrawal reflex arc (~30 ms, SAME DAVE),
   cerebellum + medulla oblongata CO2/pH negative feedback, worked cardiac output (4.5 -> 18.4 dm3/min),
   hypothalamus-pituitary axis + pineal melatonin/SCN circadian rhythm, and adrenal medulla epinephrine. */
scene('nerves', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('codon');

  // 1. Nervous vs Endocrine + CNS/PNS ('systems')
  const sysG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, sysG);
  T(sysG, 0, -186, 'C3.1 ANIMAL INTEGRATION: NERVOUS vs ENDOCRINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: Nervous
  E('rect', { x: -330, y: -150, width: 315, height: 270, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, sysG);
  T(sysG, -172, -114, 'NERVOUS SYSTEM', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Animated axon wire
  E('line', { x1: -296, y1: -72, x2: -48, y2: -72, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, sysG);
  const pulseDot = E('circle', { cx: -296, cy: -72, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sysG);
  T(sysG, -312, -26, '• **Electrical impulses** along axons\n• **Millisecond** speed\n• **Localized**, short-lived effect\n• **CNS**: brain + spinal cord\n• **PNS**: sensory (afferent) &\n  motor (efferent) nerves',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  // Right card: Endocrine
  E('rect', { x: 15, y: -150, width: 315, height: 270, rx: 16, fill: 'rgba(167,139,250,0.10)', stroke: '#A78BFA', 'stroke-width': 3 }, sysG);
  T(sysG, 172, -114, 'ENDOCRINE SYSTEM', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Animated bloodstream + hormone dots
  E('rect', { x: 42, y: -86, width: 260, height: 28, rx: 14, fill: 'rgba(239,68,68,0.35)', stroke: '#F87171', 'stroke-width': 2 }, sysG);
  const hDots = [];
  for (let i = 0; i < 4; i++) hDots.push(E('circle', { cy: -72, r: 7, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 1.5 }, sysG));
  T(sysG, 33, -26, '• **Chemical hormones** in blood\n• **Slower** onset via circulation\n• **Longer-lasting**, widespread\n• Targets ONLY cells with\n  **complementary receptors**\n• Coordinates growth & stress',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 23 });

  T(sysG, 0, 166, 'PNS Motor branches: **Somatic** (voluntary muscle) · **Autonomic** (sympathetic & parasympathetic)',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 2. SHOWPIECE: Animated Spinal Pain-Withdrawal Reflex Arc ('reflex')
  const refG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, refG);
  T(refG, 0, -188, 'SPINAL PAIN-WITHDRAWAL REFLEX ARC (~30 ms · SL)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spinal cord cross-section on right side of panel
  const scG = G(refG); tr(scG, 145, -10);
  E('ellipse', { cx: 0, cy: 0, rx: 156, ry: 108, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 4 }, scG);
  // Butterfly grey matter
  E('path', {
    d: 'M-68,-58 C-32,-40 -20,-18 0,-18 C20,-18 32,-40 68,-58 C82,-32 64,-8 46,0 C64,8 82,32 68,58 C32,40 20,18 0,18 C-20,18 -32,40 -68,58 C-82,32 -64,8 -46,0 C-64,-8 -82,-32 -68,-58 Z',
    fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5,
  }, scG);
  T(scG, 24, 6, 'Grey matter', { size: 14, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(scG, 0, 128, 'Spinal cord (CNS)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Hot kettle stimulus + skin receptor (top-left)
  E('rect', { x: -326, y: -124, width: 132, height: 64, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, refG);
  T(refG, -260, -96, 'HOT KETTLE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(refG, -260, -72, 'Pain nociceptor', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Effector biceps muscle (bottom-left)
  const effBox = E('rect', { x: -326, y: 54, width: 132, height: 64, rx: 12, fill: 'rgba(34,197,94,0.20)', stroke: '#22C55E', 'stroke-width': 3 }, refG);
  T(refG, -260, 82, 'EFFECTOR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const effLbl = T(refG, -260, 106, 'Muscle contracts!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // Sensory neuron (blue) via dorsal root + dorsal root ganglion
  E('path', { d: 'M-194,-92 L-90,-92 C-42,-92 -8,-66 86,-42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, refG);
  E('circle', { cx: -102, cy: -108, r: 14, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3 }, refG);
  T(refG, -96, -132, 'Dorsal root ganglion', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(refG, -96, -64, '1. Sensory (Dorsal)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Relay neuron (purple) in grey matter + ascending collateral to brain
  E('path', { d: 'M90,-40 C106,-16 106,4 90,26', fill: 'none', stroke: '#A78BFA', 'stroke-width': 6, 'stroke-linecap': 'round' }, refG);
  E('circle', { cx: 102, cy: -8, r: 8, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, refG);
  T(refG, 184, -44, '2. Relay neuron', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  const ascLine = E('path', { d: 'M102,-18 L102,-142', fill: 'none', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, refG);
  E('polygon', { points: '102,-152 95,-138 109,-138', fill: '#F5B731' }, refG);
  T(refG, 214, -142, 'To brain (pain felt later)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Motor neuron (green) via ventral root
  E('path', { d: 'M86,28 C12,56 -48,86 -184,86', fill: 'none', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round' }, refG);
  E('polygon', { points: '-196,86 -180,77 -180,95', fill: '#22C55E' }, refG);
  T(refG, -52, 114, '3. Motor neuron (Ventral root)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Travelling electric impulse spark
  const refDot = E('circle', { r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, refG);
  const refHalo = E('circle', { r: 24, fill: glow('#FFE45C') }, refG);

  // SAME DAVE banner
  E('rect', { x: -326, y: 150, width: 652, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, refG);
  T(refG, 0, 183, '**SAME DAVE:** Sensory Afferent · Motor Efferent · Dorsal Afferent · Ventral Efferent',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Cerebellum + Medulla oblongata CO2/pH negative feedback ('medulla')
  const medG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, medG);
  T(medG, 0, -188, 'MEDULLA OBLONGATA: CO₂ / pH NEGATIVE FEEDBACK', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: Cerebellum vs Baroreceptors
  E('rect', { x: -328, y: -154, width: 312, height: 60, rx: 12, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, medG);
  T(medG, -172, -130, 'CEREBELLUM', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(medG, -172, -108, 'Unconscious balance, posture & fine motor', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('rect', { x: 16, y: -154, width: 312, height: 60, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, medG);
  T(medG, 172, -130, 'BARORECEPTORS', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(medG, 172, -108, 'Carotid sinus & aortic arch monitor BP', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Negative feedback chain boxes
  const mBoxes = [
    [-328, -72, 198, 96, '#EF4444', '1. EXERCISE CO₂ ↑', 'CO₂ + H₂O ⇌ H₂CO₃\n⇌ **H⁺ + HCO₃⁻**\nBlood **pH drops!**'],
    [-100, -72, 200, 96, '#F5B731', '2. CHEMORECEPTORS', 'Carotid, aortic &\nmedulla detect **pH ↓**\n(**NOT** low O₂!)'],
    [130, -72, 198, 96, '#38BDF8', '3. MEDULLA', 'Autonomic centre\nadjusts **HR** &\n**ventilation rate**'],
  ];
  mBoxes.forEach(([x, y, w, h, col, head, body]) => {
    E('rect', { x, y, width: w, height: h, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, medG);
    T(medG, x + w / 2, y + 24, head, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(medG, x + w / 2, y + 48, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });
  });
  const mArr1 = arrow(medG, -126, -24, -104, -24, { color: '#FFE45C', width: 4 });
  const mArr2 = arrow(medG, 104, -24, 126, -24, { color: '#FFE45C', width: 4 });

  // Sympathetic vs Parasympathetic output cards
  E('rect', { x: -328, y: 48, width: 312, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, medG);
  T(medG, -172, 74, 'SYMPATHETIC (SPEED UP ↑)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(medG, -312, 100, '• Accelerator → **noradrenaline** (**SA**)\n• Faster impulses to **diaphragm & ribs**',
    { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 16, y: 48, width: 312, height: 112, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, medG);
  T(medG, 172, 74, 'PARASYMPATHETIC (SLOW DOWN ↓)', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(medG, 32, 100, '• Once CO₂ normalizes → **vagus nerve**\n• Releases **acetylcholine** → slows **SA**',
    { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 22 });

  T(medG, 0, 194, 'Exam trap: chemoreceptors track rising **CO₂ / falling pH** well before O₂ drops!',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FCA5A5', font: FB });

  // 4. Worked Cardiac Output Math ('cardiac')
  const coG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, coG);
  T(coG, 0, -186, 'WORKED EXAMPLE: CARDIAC OUTPUT (CO = HR × SV)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated ECG strip at top
  E('rect', { x: -326, y: -152, width: 652, height: 74, rx: 12, fill: '#081512', stroke: '#10B981', 'stroke-width': 2 }, coG);
  const ecgPath = E('path', {
    d: 'M-312,-115 L-260,-115 L-248,-126 L-238,-115 L-224,-115 L-216,-142 L-204,-92 L-194,-115 L-172,-124 L-156,-115 L-90,-115 L-78,-126 L-68,-115 L-54,-115 L-46,-142 L-34,-92 L-24,-115 L-2,-124 L14,-115 L80,-115 L92,-126 L102,-115 L116,-115 L124,-142 L136,-92 L146,-115 L168,-124 L184,-115 L250,-115 L262,-126 L272,-115 L286,-115 L294,-142 L306,-92 L316,-115',
    fill: 'none', stroke: '#34D399', 'stroke-width': 3.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, coG);

  // Rest card (left) vs Sprint card (right)
  const coRest = G(coG);
  E('rect', { x: -326, y: -56, width: 306, height: 212, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, coRest);
  T(coRest, -173, -20, 'AT REST', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(coRest, -306, 18, 'HR = **60 beats min⁻¹**\nSV = **75 cm³**\n\nCO = 60 × 75 = **4,500 cm³ min⁻¹**\n÷ 1,000 = **4.5 dm³ min⁻¹**',
    { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  const coSprint = G(coG);
  E('rect', { x: 20, y: -56, width: 306, height: 212, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, coSprint);
  T(coSprint, 173, -20, '400 m SPRINT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(coSprint, 40, 18, 'HR = **160 beats min⁻¹**\nSV = **115 cm³**\n\nCO = 160 × 115 = **18,400 cm³ min⁻¹**\n÷ 1,000 = **18.4 dm³ min⁻¹**',
    { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });

  T(coG, 0, 192, '4.5 → **18.4 dm³ min⁻¹** (over 4-fold increase!) · Always divide cm³ by **1,000** for dm³!',
    { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 5. Hypothalamus-Pituitary & Pineal Melatonin/SCN ('hormones')
  const horG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, horG);
  T(horG, 0, -186, 'HYPOTHALAMUS–PITUITARY & PINEAL MELATONIN', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Hypothalamus -> Anterior vs Posterior Pituitary
  E('rect', { x: -328, y: -150, width: 324, height: 302, rx: 16, fill: 'rgba(167,139,250,0.10)', stroke: '#A78BFA', 'stroke-width': 2.5 }, horG);
  E('rect', { x: -272, y: -132, width: 212, height: 48, rx: 12, fill: '#5B21B6', stroke: '#DDD6FE', 'stroke-width': 2.5 }, horG);
  T(horG, -166, -101, 'HYPOTHALAMUS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Two pathways down
  arrow(horG, -220, -82, -242, -24, { color: '#F5B731', width: 4 });
  arrow(horG, -112, -82, -90, -24, { color: '#38BDF8', width: 4 });
  T(horG, -278, -50, 'Portal\ncapillaries', { size: 13, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 15 });
  T(horG, -54, -50, 'Direct\naxons', { size: 13, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 15 });

  E('rect', { x: -312, y: -16, width: 140, height: 146, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, horG);
  T(horG, -242, 12, 'ANTERIOR\nPITUITARY', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 18 });
  T(horG, -242, 62, '• **TSH**\n• **FSH**\n• **LH**', { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: -160, y: -16, width: 140, height: 146, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, horG);
  T(horG, -90, 12, 'POSTERIOR\nPITUITARY', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 18 });
  T(horG, -90, 66, '• **ADH**\n• **Oxytocin**', { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 24 });

  // Right panel: Pineal melatonin + SCN rotating circadian dial
  E('rect', { x: 16, y: -150, width: 312, height: 302, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, horG);
  T(horG, 172, -118, 'CIRCADIAN RHYTHM (~24 h)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const dialG = G(horG); tr(dialG, 172, -26);
  E('circle', { r: 66, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3 }, dialG);
  E('path', { d: 'M-66,0 A66,66 0 0 1 66,0 Z', fill: 'rgba(250,204,21,0.20)' }, dialG);
  E('path', { d: 'M66,0 A66,66 0 0 1 -66,0 Z', fill: 'rgba(99,102,241,0.28)' }, dialG);
  T(dialG, 0, -28, 'DAY (Blue light)', { size: 13, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  T(dialG, 0, 38, 'DARK (Melatonin ↑)', { size: 13, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const dialHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -54, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, dialG);
  E('circle', { r: 6, fill: '#FFE45C' }, dialG);
  T(horG, 172, 74, 'Retina → **SCN** (hypothalamus)\n→ **Pineal gland** secretes **melatonin**\nBlue night light suppresses it → **Jet lag**',
    { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  T(horG, 0, 192, 'Hypothalamus bridges fast neural sensing with endocrine pituitary & pineal control!',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 6. Adrenal Medulla Epinephrine ('adrenaline')
  const adrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, adrG);
  T(adrG, 0, -186, 'EPINEPHRINE (ADRENALINE) — ADRENAL MEDULLA', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(adrG, 0, -148, 'Sympathetic stimulation during threat or intense exercise triggers 4 rapid responses:',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const adrCards = [
    [-324, -112, '#EF4444', 'HEART (SA NODE & MYOCARDIUM)', 'Raises **heart rate** &\n**stroke volume** → CO ↑'],
    [16, -112, '#38BDF8', 'AIRWAYS (BRONCHIOLES)', '**Dilates bronchioles** →\nlower airway resistance, O₂ ↑'],
    [-324, 34, '#22C55E', 'ARTERIOLES (BLOOD SHIFT)', '**Dilates** skeletal muscle vessels;\n**constricts** gut arterioles'],
    [16, 34, '#F5B731', 'LIVER (GLYCOGENOLYSIS)', 'Converts **glycogen → glucose**\nraising blood glucose for ATP'],
  ];
  const adrEls = adrCards.map(([x, y, col, head, body]) => {
    const cg = G(adrG);
    E('rect', { x, y, width: 308, height: 122, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, x + 154, y + 32, head, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, x + 154, y + 66, body, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
    return cg;
  });
  T(adrG, 0, 194, 'Bonus: anticipatory epinephrine primes heart & breathing even at the starting blocks!',
    { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('reflex') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('medulla') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cardiac') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('hormones') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('adrenaline') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(sysG, at('systems') + 0.06, end('systems') + 0.2, 780, 385);
  d.pop(refG, at('reflex') + 0.06, end('reflex') + 0.2, 780, 385);
  d.pop(medG, at('medulla') + 0.06, end('medulla') + 0.2, 780, 385);
  d.pop(coG, at('cardiac') + 0.06, end('cardiac') + 0.2, 780, 385);
  d.pop(horG, at('hormones') + 0.06, end('hormones') + 0.2, 780, 385);
  d.pop(adrG, at('adrenaline') + 0.06, end('adrenaline') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('systems') && t <= end('systems') + 0.3) {
      const u = (t * 0.85) % 1;
      attr(pulseDot, 'cx', lerp(-296, -48, u));
      hDots.forEach((hd, i) => attr(hd, 'cx', lerp(54, 290, (t * 0.28 + i * 0.25) % 1)));
    }
    if (t >= at('reflex') && t <= end('reflex') + 0.3) {
      const cyc = (t * 0.42) % 1;
      let rx, ry;
      if (cyc < 0.42) {
        const u = cyc / 0.42;
        rx = lerp(-194, 86, u);
        ry = u < 0.38 ? -92 : lerp(-92, -42, (u - 0.38) / 0.62);
      } else if (cyc < 0.56) {
        const u = (cyc - 0.42) / 0.14;
        rx = 98; ry = lerp(-40, 26, u);
      } else {
        const u = (cyc - 0.56) / 0.44;
        rx = lerp(86, -184, u);
        ry = lerp(28, 86, easeOut(u));
      }
      tr(refDot, rx, ry); tr(refHalo, rx, ry);
      const fire = cyc > 0.85 ? 1 : 0;
      attr(effBox, 'fill', fire ? 'rgba(34,197,94,0.48)' : 'rgba(34,197,94,0.20)');
      setText(effLbl, fire ? 'HAND WITHDRAWS!' : 'Muscle contracts!');
      op(ascLine, 0.45 + 0.55 * wave(t, 1.4));
    }
    if (t >= at('medulla') && t <= end('medulla') + 0.3) {
      mArr1.set(P(t, mid('medulla', 0.22), 0.5, easeOut));
      mArr2.set(P(t, mid('medulla', 0.45), 0.5, easeOut));
    }
    if (t >= at('cardiac') && t <= end('cardiac') + 0.3) {
      ecgPath.setAttribute('stroke-dashoffset', (1 - P(t, at('cardiac') + 0.1, 2.2, easeOut)).toFixed(4));
      op(coRest, P(t, mid('cardiac', 0.15), 0.35, linear));
      op(coSprint, P(t, mid('cardiac', 0.48), 0.35, linear));
    }
    if (t >= at('hormones') && t <= end('hormones') + 0.3) {
      const ang = (t * 48) % 360;
      attr(dialHand, 'transform', `rotate(${ang.toFixed(1)})`);
    }
    if (t >= at('adrenaline') && t <= end('adrenaline') + 0.3) {
      adrEls.forEach((cg, i) => op(cg, P(t, at('adrenaline') + 0.25 + i * 0.55, 0.35, linear)));
    }
  };
});
