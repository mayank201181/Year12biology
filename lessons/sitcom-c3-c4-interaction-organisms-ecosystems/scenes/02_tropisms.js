/* Scene 2: C3.1 Plant tropisms & feedback (SL + HL).
   Covers positive phototropism via shaded-side IAA elongation + root inhibition inset (SL),
   [HL] PIN3 lateral efflux carriers, [HL] acid-growth H+-ATPase + expansin wall loosening,
   [HL] coleoptile impermeable mica barrier worked test, and [HL] ethylene positive feedback ripening. */
scene('tropisms', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('niche'); d.who('codon'); d.who('atp'); d.who('nina'); d.who('dr_ho');

  // 1. SHOWPIECE 1: Animated Shoot Phototropism + Root Gravitropism inset ('auxin')
  const auxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, auxG);
  T(auxG, 0, -188, 'C3.1 SHOOT PHOTOTROPISM & AUXIN (IAA)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left canvas: animated bending shoot under unilateral blue light
  E('rect', { x: -328, y: -152, width: 342, height: 308, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, auxG);
  // Blue light source on left
  E('circle', { cx: -286, cy: -96, r: 22, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, auxG);
  T(auxG, -286, -60, 'Unilateral\nblue light', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 16 });
  arrow(auxG, -258, -96, -184, -84, { color: '#38BDF8', width: 3.5 });
  arrow(auxG, -262, -80, -188, -62, { color: '#38BDF8', width: 3.5 });

  // Soil line
  E('rect', { x: -242, y: 120, width: 196, height: 18, rx: 6, fill: '#78350F', stroke: '#B45309', 'stroke-width': 2 }, auxG);
  // Dynamic bending shoot path + shaded amber side
  const shootBody = E('path', { d: '', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3.5 }, auxG);
  const shootShade = E('path', { d: '', fill: '#F5B731', opacity: 0.65 }, auxG);
  const iaaDots = [];
  for (let i = 0; i < 6; i++) iaaDots.push(E('circle', { r: 5.5, fill: '#FFE45C', stroke: '#92400E', 'stroke-width': 1.5 }, auxG));
  T(auxG, -214, 102, 'Lit side:\nshorter', { size: 13.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB, lh: 16 });
  T(auxG, -58, 46, 'Shaded side:\nHIGH [IAA]\n→ elongates!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 17 });
  T(auxG, -156, -124, 'Phototropin tip', { size: 14, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Right cards: Shoot vs Root contrast
  E('rect', { x: 30, y: -152, width: 298, height: 144, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, auxG);
  T(auxG, 179, -124, 'SHOOTS: + PHOTOTROPISM', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(auxG, 46, -94, '• Apical meristem makes **IAA**\n• Shifts to **shaded side**\n• High IAA **PROMOTES** elongation\n• Shoot curves **TOWARD** light!',
    { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 30, y: 8, width: 298, height: 148, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, auxG);
  T(auxG, 179, 36, 'ROOTS: + GRAVITROPISM', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(auxG, 46, 66, '• Gravity pools IAA on **lower side**\n• High IAA **INHIBITS** root cells\n• Upper cells stretch more\n• Root curves **DOWNWARD**!',
    { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 22 });

  T(auxG, 0, 192, 'No nerves or muscles — **differential cell elongation** curves plant organs!',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 2. [HL] PIN3 Lateral Efflux Carriers ('pin3')
  const pinG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, pinG);
  T(pinG, 0, -186, '[HL] PIN3 AUXIN EFFLUX CARRIER RELOCALIZATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Blue light arrows left
  T(pinG, -296, -86, 'Blue\nlight', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 19 });
  arrow(pinG, -264, -84, -214, -84, { color: '#38BDF8', width: 4 });
  arrow(pinG, -264, -22, -214, -22, { color: '#38BDF8', width: 4 });

  // Three adjacent shoot-tip cells showing PIN3 pumps on right (shaded) membranes
  const cellXs = [-196, -34, 128];
  const pinPumps = [];
  const pinIAA = [];
  cellXs.forEach((cx, i) => {
    E('rect', { x: cx, y: -124, width: 140, height: 180, rx: 14, fill: i === 2 ? 'rgba(245,183,49,0.22)' : 'rgba(34,197,94,0.14)', stroke: '#86EFAC', 'stroke-width': 3 }, pinG);
    T(pinG, cx + 70, -96, i === 0 ? 'LIT CELL' : i === 1 ? 'MIDDLE' : 'SHADED CELL', { size: 14.5, weight: 800, anchor: 'middle', fill: i === 2 ? '#FFE45C' : '#CBD5E1' });
    // Red PIN3 protein on shaded right membrane
    const p1 = E('rect', { x: cx + 131, y: -60, width: 16, height: 28, rx: 5, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, pinG);
    const p2 = E('rect', { x: cx + 131, y: -12, width: 16, height: 28, rx: 5, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, pinG);
    pinPumps.push(p1, p2);
  });
  for (let i = 0; i < 6; i++) pinIAA.push(E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, pinG));

  // Gradient bar below cells
  E('rect', { x: -196, y: 78, width: 464, height: 30, rx: 10, fill: linGrad('#14532D', '#F59E0B', false), stroke: '#FDE68A', 'stroke-width': 2 }, pinG);
  T(pinG, -176, 98, 'Low [IAA]', { size: 15, weight: 800, fill: '#DCFCE7', font: FB });
  T(pinG, 248, 98, 'HIGH [IAA] (Shaded flank)', { size: 15, weight: 800, anchor: 'end', fill: '#0F172A', font: FB });

  T(pinG, 0, 146, 'Red **PIN3 pumps** relocalize to shaded membranes → active lateral IAA pumping!',
    { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(pinG, 0, 186, 'Establishes a steep lateral auxin gradient across the shoot tip.',
    { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. [HL] SHOWPIECE 2: Animated Acid-Growth Wall Loosening ('acidgrowth')
  const acidG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, acidG);
  T(acidG, 0, -186, '[HL] ACID-GROWTH HYPOTHESIS — H⁺ PUMPS & EXPANSINS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: live stretching shaded cell + membrane H+ pumps + wall cellulose microfibrils
  E('rect', { x: -328, y: -148, width: 356, height: 296, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, acidG);
  // Cell wall outer band (stretches horizontally with turgor!)
  const wallOuter = E('rect', { x: -292, y: -116, width: 220, height: 190, rx: 22, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 8, 'stroke-dasharray': '14 8' }, acidG);
  const cellInner = E('rect', { x: -272, y: -96, width: 180, height: 150, rx: 14, fill: 'rgba(34,197,94,0.22)', stroke: '#4ADE80', 'stroke-width': 3 }, acidG);
  // Vacuole / turgor arrow inside
  T(acidG, -182, -24, 'TURGOR\nPRESSURE', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC', lh: 20 });
  const turgL = arrow(acidG, -210, 22, -256, 22, { color: '#38BDF8', width: 4 });
  const turgR = arrow(acidG, -154, 22, -108, 22, { color: '#38BDF8', width: 4 });
  // H+ proton ions moving into wall
  const hIons = [];
  for (let i = 0; i < 5; i++) {
    const hg = G(acidG);
    E('circle', { r: 10, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 1.5 }, hg);
    T(hg, 0, 4, 'H⁺', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    hIons.push(hg);
  }
  const phTag = T(acidG, -150, 118, 'Wall pH: 6.5 → 4.5–5.0', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: 4 crisp ordered steps
  const agSteps = [
    ['1. IAA → NUCLEUS', 'Activates **H⁺-ATPase** proton pumps', '#FFE45C'],
    ['2. ACIDIFY WALL', 'Pumps **H⁺** into apoplast (**pH 4.5–5.0**)', '#FCA5A5'],
    ['3. EXPANSINS ACT', 'Break **H-bonds** in cellulose wall', '#C4B5FD'],
    ['4. TURGOR STRETCH', 'Loosened wall → **cell elongation**', '#56D69B'],
  ];
  const agEls = agSteps.map(([h, b, col], i) => {
    const y = -114 + i * 68;
    const rg = G(acidG);
    E('rect', { x: 44, y: y - 28, width: 288, height: 58, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, 56, y - 6, h, { size: 14, weight: 800, fill: col });
    T(rg, 56, y + 18, b, { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return rg;
  });
  T(acidG, 0, 188, 'Acid pH activates **expansins** — internal osmotic **turgor** does the stretching!',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 4. [HL] Coleoptile Impermeable Mica Barrier Experiment ('mica')
  const micaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.bad, 'stroke-width': 4 }, micaG);
  T(micaG, 0, -186, '[HL] WORKED TEST: IMPERMEABLE MICA BARRIER', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Control shoot bending toward left light
  E('rect', { x: -326, y: -146, width: 204, height: 284, rx: 14, fill: 'rgba(34,197,94,0.10)', stroke: '#22C55E', 'stroke-width': 2.5 }, micaG);
  T(micaG, -224, -118, 'CONTROL (No mica)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(micaG, -310, -74, -264, -64, { color: '#38BDF8', width: 3.5 });
  E('path', { d: 'M-236,96 C-234,30 -244,-22 -268,-62 C-272,-76 -250,-84 -240,-72 C-212,-28 -198,26 -196,96 Z', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3 }, micaG);
  T(micaG, -224, 122, 'Bends toward light', { size: 14.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Middle: Mica inserted on SHADED right side -> stays straight!
  E('rect', { x: -102, y: -146, width: 214, height: 284, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, micaG);
  T(micaG, 5, -118, 'SHADED-SIDE MICA', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(micaG, -88, -74, -42, -64, { color: '#38BDF8', width: 3.5 });
  // Straight shoot
  E('rect', { x: -20, y: -74, width: 48, height: 170, rx: 22, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3 }, micaG);
  // Impermeable mica sheet slicing right (shaded) half
  E('rect', { x: 4, y: -22, width: 58, height: 10, rx: 3, fill: '#E2E8F0', stroke: '#EF4444', 'stroke-width': 2.5 }, micaG);
  T(micaG, 62, -32, 'Mica', { size: 14, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  // Blocked IAA dots piled above mica
  const bDot1 = E('circle', { cx: 14, cy: -34, r: 6, fill: '#FFE45C' }, micaG);
  const bDot2 = E('circle', { cx: 22, cy: -48, r: 6, fill: '#FFE45C' }, micaG);
  T(micaG, 5, 122, 'FAILS TO BEND!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Examiner logic steps
  E('rect', { x: 132, y: -146, width: 198, height: 284, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: IBBIO.gold, 'stroke-width': 2.5 }, micaG);
  T(micaG, 231, -114, 'WHY IT FAILS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(micaG, 146, -78, '1. Light from left →\n   **PIN3** pumps IAA\n   to shaded **right**\n2. **Mica blocks**\n   downward IAA flow\n3. Elongation zone\n   gets **no IAA**\n4. **No bending!**',
    { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  T(micaG, 0, 186, 'Impermeable mica on the shaded flank proves IAA travels down the shaded side!',
    { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. [HL] Ethylene Positive Feedback Loop ('ethylene')
  const ethG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, ethG);
  T(ethG, 0, -186, '[HL] ETHYLENE (C₂H₄) POSITIVE FEEDBACK IN RIPENING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Ripening fruit shifting green -> yellow + expanding gas rings
  const fruitG = G(ethG); tr(fruitG, -172, -16);
  const ring1 = E('circle', { r: 68, fill: 'none', stroke: '#FDE047', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, fruitG);
  const ring2 = E('circle', { r: 98, fill: 'none', stroke: '#F59E0B', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, fruitG);
  const banana = E('path', {
    d: 'M-48,-36 Q-12,46 58,28 Q16,84 -58,24 Q-78,-12 -48,-36 Z',
    fill: '#22C55E', stroke: '#FEF08A', 'stroke-width': 4, 'stroke-linejoin': 'round',
  }, fruitG);
  T(fruitG, 0, -76, 'C₂H₄ gas diffuses out', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  const ethLbl = T(fruitG, 0, 128, 'Green → Ripe Yellow!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Positive feedback cycle diagram
  E('rect', { x: 18, y: -144, width: 312, height: 290, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, ethG);
  T(ethG, 174, -112, 'SELF-AMPLIFYING LOOP', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ethG, 36, -74, '• **Ethylene (C₂H₄)** binds receptors\n• Activates ripening enzymes:\n  – **Pectinase**: softens cell walls\n  – **Amylase**: starch → sweet sugar\n  – **Chlorophyll** breakdown\n• Triggers **MORE ethylene synthesis**\n• Synchronizes neighbouring fruits!',
    { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  T(ethG, 0, 188, 'Climacteric fruits (bananas, apples, tomatoes, mangoes) — used in commercial ripening rooms!',
    { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('pin3') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('acidgrowth') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('mica') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ethylene') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(auxG, at('auxin') + 0.06, end('auxin') + 0.2, 780, 385);
  d.pop(pinG, at('pin3') + 0.06, end('pin3') + 0.2, 780, 385);
  d.pop(acidG, at('acidgrowth') + 0.06, end('acidgrowth') + 0.2, 780, 385);
  d.pop(micaG, at('mica') + 0.06, end('mica') + 0.2, 780, 385);
  d.pop(ethG, at('ethylene') + 0.06, end('ethylene') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('auxin') && t <= end('auxin') + 0.3) {
      const bend = P(t, at('auxin') + 0.4, 2.2, easeOut);
      const bx = lerp(-156, -206, bend), by = lerp(-96, -86, bend);
      attr(shootBody, 'd', `M-174,120 C-174,40 ${lerp(-174, -196, bend).toFixed(1)},-24 ${(bx - 16).toFixed(1)},${by.toFixed(1)} Q${bx.toFixed(1)},${(by - 20).toFixed(1)} ${(bx + 24).toFixed(1)},${(by - 6).toFixed(1)} C${lerp(-134, -148, bend).toFixed(1)},-18 -126,40 -126,120 Z`);
      attr(shootShade, 'd', `M-150,120 C-150,40 ${lerp(-154, -172, bend).toFixed(1)},-22 ${(bx + 4).toFixed(1)},${(by - 10).toFixed(1)} L${(bx + 24).toFixed(1)},${(by - 6).toFixed(1)} C${lerp(-134, -148, bend).toFixed(1)},-18 -126,40 -126,120 Z`);
      iaaDots.forEach((dot, i) => {
        const u = i / 5;
        const x = lerp(bx + 12, -138, u) + Math.sin(t * 2 + i) * 2;
        const y = lerp(by + 12, 98, u);
        attr(dot, 'cx', x); attr(dot, 'cy', y);
      });
    }
    if (t >= at('pin3') && t <= end('pin3') + 0.3) {
      pinPumps.forEach(p => op(p, 0.5 + 0.5 * wave(t, 1.2)));
      pinIAA.forEach((dot, i) => {
        const u = (t * 0.36 + i * 0.16) % 1;
        attr(dot, 'cx', lerp(-150, 230, u));
        attr(dot, 'cy', -42 + (i % 2) * 48 + Math.sin(u * Math.PI * 4) * 6);
      });
    }
    if (t >= at('acidgrowth') && t <= end('acidgrowth') + 0.3) {
      const stretch = P(t, mid('acidgrowth', 0.25), 2.2, easeOut);
      const dw = stretch * 76;
      attr(wallOuter, 'width', 220 + dw);
      attr(cellInner, 'width', 180 + dw);
      turgL.set(P(t, mid('acidgrowth', 0.5), 0.5, easeOut));
      turgR.set(P(t, mid('acidgrowth', 0.5), 0.5, easeOut));
      hIons.forEach((hg, i) => {
        const u = (t * 0.55 + i * 0.2) % 1;
        tr(hg, lerp(-240, -100, i / 4), lerp(-76, -110, u));
      });
      setText(phTag, stretch > 0.35 ? 'Wall pH: 4.5–5.0 (Expansins ACTIVE!)' : 'H⁺-ATPase pumps acidifying wall…');
      agEls.forEach((el, i) => op(el, P(t, at('acidgrowth') + 0.2 + i * 0.65, 0.35, linear)));
    }
    if (t >= at('mica') && t <= end('mica') + 0.3) {
      const j = Math.sin(t * 6) * 2.5;
      attr(bDot1, 'cy', -34 + j); attr(bDot2, 'cy', -48 - j);
    }
    if (t >= at('ethylene') && t <= end('ethylene') + 0.3) {
      const ripe = P(t, at('ethylene') + 0.4, 2.6, easeOut);
      const rCol = ripe > 0.55 ? '#FACC15' : ripe > 0.25 ? '#A3E635' : '#22C55E';
      attr(banana, 'fill', rCol);
      const pulse = (t * 0.6) % 1;
      tr(ring1, 0, 0, 0.75 + pulse * 0.6); op(ring1, (1 - pulse) * 0.9);
      const pulse2 = (t * 0.6 + 0.5) % 1;
      tr(ring2, 0, 0, 0.75 + pulse2 * 0.6); op(ring2, (1 - pulse2) * 0.9);
      setText(ethLbl, ripe > 0.55 ? 'RIPE YELLOW · + FEEDBACK!' : 'Ethylene triggering ripening…');
    }
  };
});
