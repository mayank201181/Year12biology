/* Scene 4: B3.3 Sarcomeres, sliding filament mechanism & locomotion [HL].
   Covers muscle fibre architecture (sarcolemma, T-tubules, SR, actin/tropomyosin/troponin, myosin, titin),
   SHOWPIECE live sliding sarcomere with constant A-band dashed guides, worked micrograph math (2.60 -> 2.10 um),
   animated cross-bridge cycle steps 1-4 & 5-7 (ATP detachment/re-cocking, rigor mortis, botulinum),
   animated antagonistic elbow synovial joint, and aquatic/terrestrial/sessile locomotion adaptations. */
scene('muscle', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('codon'); d.who('niche');

  // 1. Muscle fibre & sarcomere architecture ('fibre')
  const fibG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fibG);
  T(fibG, 0, -186, '[HL] STRIATED MUSCLE FIBRE & SARCOMERE ARCHITECTURE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fibre cutaway tube
  E('rect', { x: -316, y: -146, width: 632, height: 122, rx: 18, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 4 }, fibG);
  // T-tubule invaginations + SR sacs
  [-180, 0, 180].forEach(tx => {
    E('line', { x1: tx, y1: -146, x2: tx, y2: -76, stroke: '#38BDF8', 'stroke-width': 5 }, fibG);
    E('rect', { x: tx + 10, y: -132, width: 58, height: 34, rx: 8, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2 }, fibG);
    T(fibG, tx + 39, -110, 'SR Ca²⁺', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(fibG, -248, -110, 'Sarcolemma', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fibG, -180, -56, 'T-tubules', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const fm = mitochondrion(fibG, 62, 22); tr(fm, 52, -52);
  T(fibG, 206, -46, 'Multinucleated · ATP-rich', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom 3 molecular cards
  const mCards = [
    ['THIN ACTIN', 'Anchored to **Z-lines**\nWrapped in **tropomyosin**\n& Ca²⁺-sensing **troponin**', '#38BDF8'],
    ['THICK MYOSIN', 'Centred on **M-line**\nProtruding heads have\nactin + **ATPase** sites', '#EF4444'],
    ['TITIN SPRING', 'Giant elastic protein\nTethers myosin to Z-lines\nPrevents over-stretch', '#F5B731'],
  ];
  mCards.forEach(([h, b, col], i) => {
    const cx = -222 + i * 222;
    E('rect', { x: cx - 102, y: 4, width: 204, height: 152, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, fibG);
    T(fibG, cx, 36, h, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(fibG, cx, 70, b, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  });
  T(fibG, 0, 192, 'Each myofibril repeats sarcomere units stretching from Z-line to Z-line', { size: 16.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // 2. SHOWPIECE: Live Sliding Sarcomere Animation ('bands')
  const bndG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, bndG);
  T(bndG, 0, -186, '[HL] SLIDING FILAMENTS: A-BAND CONSTANT · I & H SHRINK', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fixed A-band dashed vertical reference guides (x = -140 and +140 -> width 280 CONSTANT!)
  E('line', { x1: -140, y1: -144, x2: -140, y2: 122, stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, bndG);
  E('line', { x1: 140, y1: -144, x2: 140, y2: 122, stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, bndG);
  E('line', { x1: 0, y1: -136, x2: 0, y2: 96, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, bndG);
  T(bndG, 0, -146, 'M-line', { size: 14, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Fixed thick myosin rods (always -140 to +140!)
  E('rect', { x: -140, y: -74, width: 280, height: 14, rx: 7, fill: '#EF4444' }, bndG);
  E('rect', { x: -140, y: -20, width: 280, height: 14, rx: 7, fill: '#EF4444' }, bndG);
  E('rect', { x: -140, y: 34, width: 280, height: 14, rx: 7, fill: '#EF4444' }, bndG);

  // Moving Z-lines, thin blue actin filaments (constant length = 195 px!), and gold titin springs
  const sZL = E('line', { x1: -275, y1: -120, x2: -275, y2: 86, stroke: '#F8FAFC', 'stroke-width': 7 }, bndG);
  const sZR = E('line', { x1: 275, y1: -120, x2: 275, y2: 86, stroke: '#F8FAFC', 'stroke-width': 7 }, bndG);
  const sActsL = [-100, -46, 8, 62].map(y => E('line', { x1: -275, y1: y, x2: -80, y2: y, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, bndG));
  const sActsR = [-100, -46, 8, 62].map(y => E('line', { x1: 80, y1: y, x2: 275, y2: y, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, bndG));
  const sTitL = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, bndG);
  const sTitR = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, bndG);

  // Live dynamic brackets below sarcomere
  const brH = E('line', { x1: -80, y1: 98, x2: 80, y2: 98, stroke: '#A78BFA', 'stroke-width': 4 }, bndG);
  const brIL = E('line', { x1: -275, y1: 98, x2: -140, y2: 98, stroke: '#38BDF8', 'stroke-width': 4 }, bndG);
  E('line', { x1: -140, y1: 126, x2: 140, y2: 126, stroke: '#EF4444', 'stroke-width': 4.5 }, bndG);
  T(bndG, 0, 150, 'A-band = CONSTANT (Myosin never shrinks!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bState = T(bndG, 0, -118, 'H-zone (shrinks)', { size: 15, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(bndG, -210, 120, '½ I-band ↓', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bndG, 0, 190, 'ΔL sarcomere = ΔI-band = ΔH-zone · Blue = Actin · Red = Myosin · Gold = Titin', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 3. Worked Micrograph Math ('sarcmath')
  const smSteps = ibbioSteps(d.fg, '[HL] SARCOMERE BAND WIDTH WORKED EXAMPLE', [
    ['GIVEN', '**2.60 µm** (**A = 1.60**, **H = 0.70**) → **2.10 µm**'],
    ['ΔL DROP', '**ΔL = 2.60 − 2.10 = 0.50 µm** (0.25/side)'],
    ['A & H', '**A = 1.60 µm** (same!) · **H = 0.20 µm**'],
    ['I-BAND', 'Combined **I = 2.10 − 1.60 = 0.50 µm**'],
  ], { w: 710, stroke: IBBIO.gold });

  // 4. Cross-Bridge Steps 1-4 ('cycle1')
  const cy1G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, cy1G);
  T(cy1G, 0, -186, '[HL] CROSS-BRIDGE STEPS 1–4: Ca²⁺ & THE POWER STROKE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated actin strand (top) + tropomyosin veil + Ca2+/troponin + pivoting myosin head (bottom)
  const actStrand = G(cy1G);
  for (let i = 0; i < 9; i++) {
    E('circle', { cx: -240 + i * 60, cy: -86, r: 22, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, actStrand);
    E('circle', { cx: -240 + i * 60, cy: -68, r: 6, fill: '#FDE047' }, actStrand); // myosin-binding site
  }
  const tropo = E('line', { x1: -270, y1: -68, x2: 270, y2: -68, stroke: '#F97316', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.9 }, actStrand);
  const trpn = E('circle', { cx: -120, cy: -72, r: 13, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, actStrand);
  const caIon = chip(cy1G, 'Ca²⁺', { size: 15, fill: '#22C55E', stroke: '#DCFCE7', sw: 2, color: '#052E16' });

  // Myosin shaft & hinged head
  E('rect', { x: -280, y: 30, width: 560, height: 22, rx: 10, fill: '#EF4444' }, cy1G);
  const mHead = G(cy1G); tr(mHead, 0, 30);
  E('line', { x1: 0, y1: 0, x2: 24, y2: -76, stroke: '#FCA5A5', 'stroke-width': 10, 'stroke-linecap': 'round' }, mHead);
  E('ellipse', { cx: 28, cy: -88, rx: 22, ry: 14, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, mHead);
  const adpTag = chip(cy1G, 'ADP + Pi released!', { size: 15.5, fill: '#7C2D12', stroke: '#FDBA74', sw: 2, color: '#FFE45C' });

  T(cy1G, 0, 96, '1. T-tubules release SR **Ca²⁺** · 2. Ca²⁺ binds **troponin** → shifts **tropomyosin**', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(cy1G, 0, 130, '3. Cocked myosin (**ADP + Pi**) binds actin · 4. Release → **~45° power stroke**!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(cy1G, 0, 184, 'Examiner trap: Ca²⁺ binds **troponin** — NEVER write "Ca²⁺ binds tropomyosin"!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Cross-Bridge Steps 5-7 & Rigor Mortis ('cycle2')
  const cy2Steps = ibbioSteps(d.fg, '[HL] STEPS 5–7: ATP ROLES, RIGOR MORTIS & RELAXATION', [
    ['5. DETACH', '**ATP** detaches myosin (no ATP → **rigor mortis**)'],
    ['6. RE-COCK', '**ATPase** hydrolyses **ATP → ADP + Pi** to re-cock'],
    ['7. RELAX', '**Ca²⁺-ATPase** pumps return Ca²⁺ to SR'],
    ['TOXIN', '**Botulinum** blocks ACh → **flaccid paralysis**'],
  ], { w: 720, stroke: IBBIO.accent });

  // 6. Antagonistic Pairs & Synovial Joint ('joints')
  const jntG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, jntG);
  T(jntG, 0, -186, '[HL] ANTAGONISTIC MUSCLES & SYNOVIAL JOINTS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left animated elbow hinge lever
  E('rect', { x: -328, y: -146, width: 292, height: 288, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, jntG);
  // Upper arm humerus (vertical)
  E('line', { x1: -222, y1: -112, x2: -222, y2: 42, stroke: '#E2E8F0', 'stroke-width': 18, 'stroke-linecap': 'round' }, jntG);
  // Biceps (bulges) & Triceps (back)
  const bic = E('ellipse', { cx: -190, cy: -42, rx: 18, ry: 48, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2.5 }, jntG);
  const tri = E('ellipse', { cx: -252, cy: -38, rx: 13, ry: 48, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2 }, jntG);
  // Pivoting forearm
  const foreG = G(jntG); tr(foreG, -222, 42);
  E('line', { x1: 0, y1: 0, x2: 120, y2: 0, stroke: '#E2E8F0', 'stroke-width': 15, 'stroke-linecap': 'round' }, foreG);
  E('circle', { cx: 0, cy: 0, r: 16, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, foreG);
  T(jntG, -182, 114, 'Biceps (flexor) ↔ Triceps (extensor)', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right synovial joint anatomy
  const jRows = [
    ['HYALINE CARTILAGE', 'Smooth elastic bone cap · cuts friction & shock', '#38BDF8'],
    ['SYNOVIAL FLUID', 'Secreted by membrane · lubricates & nourishes', '#56D69B'],
    ['LIGAMENTS', 'Tough collagen joining **BONE to BONE**', '#FFE45C'],
    ['TENDONS', 'Inelastic collagen joining **MUSCLE to BONE**', '#FCA5A5'],
  ];
  jRows.forEach(([h, b, col], i) => {
    const y = -114 + i * 74;
    E('rect', { x: -12, y: y - 28, width: 340, height: 62, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, jntG);
    T(jntG, 4, y - 4, h, { size: 16, weight: 800, fill: col });
    T(jntG, 4, y + 20, b, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });
  T(jntG, 0, 188, 'Muscles can ONLY pull, never push — hinge (elbow/knee) & ball-and-socket (hip)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. Locomotion adaptations ('loco')
  const locG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, locG);
  T(locG, 0, -180, '[HL] LOCOMOTION ADAPTATIONS ACROSS MEDIA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lCols = [
    [-222, 'AQUATIC SWIMMERS', '#38BDF8', 'Dolphins · Tuna\n• **Streamlined** fusiform\n  body cuts viscous drag\n• Broad flippers / flukes\n• **Swim bladders** or\n  low-density **blubber**'],
    [0, 'TERRESTRIAL', '#F5B731', 'Land Vertebrates\n• Rigid **endoskeletal**\n  bone levers\n• Anchored at limb\n  girdles\n• Antagonistic pairs'],
    [222, 'SESSILE', '#56D69B', 'Plants · Corals · Barnacles\n• Conserve movement\n  ATP energy\n• Disperse via wind /\n  water **seeds, spores**\n  or **planktonic larvae**'],
  ];
  lCols.forEach(([cx, h, col, txt]) => {
    E('rect', { x: cx - 102, y: -140, width: 204, height: 296, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, locG);
    T(locG, cx, -104, h, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(locG, cx - 88, -66, txt, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });
  });
  T(locG, 0, 186, 'Physical medium (drag, gravity, buoyancy) selects each lineage\'s locomotor engineering!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bands') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'happy' } } })
    .shot(at('sarcmath') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cycle1') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 460, s: 0.96, mood: 'smug' } } })
    .shot(at('cycle2') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 460, s: 0.96, mood: 'annoyed' } } })
    .shot(at('joints') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('loco') - 0.05, { conf: 'niche', cast: { niche: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(fibG, at('fibre') + 0.06, end('fibre') + 0.2, 780, 385);
  d.pop(bndG, at('bands') + 0.06, end('bands') + 0.2, 780, 385);
  d.pop(smSteps, at('sarcmath') + 0.06, end('sarcmath') + 0.2, 780, 385);
  d.pop(cy1G, at('cycle1') + 0.06, end('cycle1') + 0.2, 780, 385);
  d.pop(cy2Steps, at('cycle2') + 0.06, end('cycle2') + 0.2, 780, 385);
  d.pop(jntG, at('joints') + 0.06, end('joints') + 0.2, 780, 385);
  d.pop(locG, at('loco') + 0.06, end('loco') + 0.3, 780, 385);

  const springPath = (x0, x1, y) => {
    const n = 7; let dStr = `M${x0.toFixed(1)},${y}`;
    for (let i = 1; i < n; i++) dStr += ` L${lerp(x0, x1, i / n).toFixed(1)},${y + (i % 2 ? -8 : 8)}`;
    return dStr + ` L${x1.toFixed(1)},${y}`;
  };

  return t => {
    d.upd(t);
    if (t >= at('bands') && t <= end('bands') + 0.3) {
      const sh = 66 * wave(t, 3.0);
      const zL = -275 + sh, zR = 275 - sh;
      attr(sZL, 'x1', zL); attr(sZL, 'x2', zL);
      attr(sZR, 'x1', zR); attr(sZR, 'x2', zR);
      sActsL.forEach(l => { attr(l, 'x1', zL); attr(l, 'x2', zL + 195); });
      sActsR.forEach(l => { attr(l, 'x1', zR - 195); attr(l, 'x2', zR); });
      attr(sTitL, 'd', springPath(zL, -140, -13));
      attr(sTitR, 'd', springPath(140, zR, -13));
      attr(brH, 'x1', zL + 195); attr(brH, 'x2', zR - 195);
      attr(brIL, 'x1', zL); attr(brIL, 'x2', -140);
      setText(bState, sh > 38 ? 'CONTRACTED: H-zone & I-band NARROW!' : 'RELAXED: H-zone & I-band WIDE');
    }
    if (t >= at('sarcmath') && t <= end('sarcmath') + 0.3) {
      smSteps.step(1 + 3 * P(t, at('sarcmath') + 0.25, 3.4, linear));
    }
    if (t >= at('cycle1') && t <= end('cycle1') + 0.3) {
      const pCa = P(t, at('cycle1') + 0.3, 0.9, easeOut);
      tr(caIon, lerp(-260, -120, pCa), lerp(-146, -124, pCa));
      const pShift = P(t, mid('cycle1', 0.28), 0.7, easeOut);
      attr(tropo, 'y1', -68 - pShift * 26); attr(tropo, 'y2', -68 - pShift * 26);
      const pStroke = P(t, mid('cycle1', 0.60), 0.9, ease);
      tr(mHead, 0, 30, 1, -45 * pStroke);
      tr(actStrand, -42 * pStroke, 0);
      tr(adpTag, 130 + 35 * pStroke, -20 + 25 * pStroke);
      op(adpTag, pStroke);
    }
    if (t >= at('cycle2') && t <= end('cycle2') + 0.3) {
      cy2Steps.step(1 + 3 * P(t, at('cycle2') + 0.25, 3.4, linear));
    }
    if (t >= at('joints') && t <= end('joints') + 0.3) {
      const flex = wave(t, 2.8);
      tr(foreG, -222, 42, 1, lerp(10, -78, flex));
      attr(bic, 'rx', 16 + flex * 10);
      attr(tri, 'rx', 18 - flex * 6);
    }
  };
});
