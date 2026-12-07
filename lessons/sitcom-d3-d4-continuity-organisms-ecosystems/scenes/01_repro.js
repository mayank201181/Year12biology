/* Scene 1: D3.1 Reproduction & menstrual hormones (SL + HL).
   Covers asexual vs sexual reproduction, animated 28-day menstrual hormone cycle (FSH/Oestrogen/LH/Progesterone
   & Day 12-13 negative->positive feedback flip), Day 21 worked example & contraceptive pill, IVF 5-step protocol,
   flowering plants (pollination vs fertilisation, seed dispersal, gibberellin->amylase germination),
   [HL] spermatogenesis vs oogenesis, and [HL] acrosome/cortical reactions + hCG/placenta + oxytocin birth loop. */
scene('repro', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('niche'); d.who('codon');

  // 1. Asexual vs Sexual Reproduction ('asexsex')
  const asexG = ibbioCompare(d.fg,
    { title: 'ASEXUAL REPRODUCTION', col: '#F59E0B',
      body: '• **Mitosis**, binary fission, budding\n• Genetically identical **clones** from 1 parent\n• Rapid in stable habitats, but **vulnerable** to pathogens or shifts' },
    { title: 'SEXUAL REPRODUCTION', col: '#34D399',
      body: '• Haploid gametes from **meiosis**\n• **Crossing over** (prophase I) + **random orientation** (metaphase I)\n• Random fertilisation → **heritable variation** for selection' },
    { w: 720 });

  // 2. SHOWPIECE: Animated 28-Day Menstrual Hormone Graph ('menstrual')
  const menG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, menG);
  T(menG, 0, -190, '28-DAY MENSTRUAL HORMONE CYCLE (SL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes & Phase Bars (graph x: -295..315, y: -145..95)
  const gx0 = -295, gx1 = 315, gy0 = -145, gy1 = 95, gOvX = gx0 + (gx1 - gx0) * (13 / 27);
  E('rect', { x: gx0, y: gy1 + 4, width: (gx1 - gx0) * (4.5 / 27), height: 24, fill: 'rgba(239,68,68,0.32)', stroke: '#EF4444', 'stroke-width': 1.5 }, menG);
  T(menG, gx0 + (gx1 - gx0) * (2.25 / 27), gy1 + 21, 'Menses', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: gx0 + (gx1 - gx0) * (4.5 / 27), y: gy1 + 4, width: (gx1 - gx0) * (8.5 / 27), height: 24, fill: 'rgba(52,211,153,0.22)', stroke: '#34D399', 'stroke-width': 1.5 }, menG);
  T(menG, gx0 + (gx1 - gx0) * (8.75 / 27), gy1 + 21, 'Follicular phase', { size: 14, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  E('rect', { x: gOvX, y: gy1 + 4, width: gx1 - gOvX, height: 24, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 1.5 }, menG);
  T(menG, (gOvX + gx1) / 2, gy1 + 21, 'Luteal phase (Corpus luteum)', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  E('line', { x1: gx0, y1: gy1, x2: gx1, y2: gy1, stroke: '#94A3B8', 'stroke-width': 2.5 }, menG);
  E('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: '#94A3B8', 'stroke-width': 2.5 }, menG);
  // Day 14 Ovulation line
  E('line', { x1: gOvX, y1: gy0, x2: gOvX, y2: gy1, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, menG);
  T(menG, gOvX, gy0 - 10, 'OVULATION · DAY 14', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Day ticks
  [[1, 0], [7, 6 / 27], [14, 13 / 27], [21, 20 / 27], [28, 1]].forEach(([day, f]) => {
    const xx = gx0 + (gx1 - gx0) * f;
    T(menG, xx, gy1 + 48, 'D' + day, { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });

  // Four hormone curves (pathLength=1 so they draw smoothly with cursor!)
  const pFSH = E('path', { d: 'M-295,55 Q-190,15 -80,45 Q-18,30 -2,-35 Q25,45 145,58 Q245,62 315,42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, menG);
  const pEst = E('path', { d: 'M-295,78 Q-170,65 -60,-42 Q-24,-62 5,25 Q115,-12 205,20 Q275,65 315,78', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, menG);
  const pLH = E('path', { d: 'M-295,72 Q-120,68 -45,52 Q-16,-15 -2,-130 Q14,-15 45,58 Q180,74 315,72', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, menG);
  const pProg = E('path', { d: 'M-295,86 L-12,84 Q55,48 145,-52 Q225,-56 280,42 L315,84', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, menG);

  const sweepLine = E('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: '#FFE45C', 'stroke-width': 2.5, opacity: 0.7 }, menG);
  const flipTag = chip(menG, 'DAY 12–13 PEAK → +VE FEEDBACK → LH SURGE', { size: 14.5, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(flipTag, 152, -112);

  // Legend row
  [[-265, '#38BDF8', 'FSH (follicle)'], [-105, '#34D399', 'Oestrogen'], [45, '#FF6B6B', 'LH surge'], [190, '#A78BFA', 'Progesterone']].forEach(([lx, col, lbl]) => {
    E('line', { x1: lx, y1: 168, x2: lx + 26, y2: 168, stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }, menG);
    T(menG, lx + 34, 174, lbl, { size: 16.5, weight: 800, fill: '#F8FAFC', font: FB });
  });
  T(menG, 0, 208, 'Moderate oestrogen = **−ve feedback** · Peak oestrogen = **+ve feedback** → ovulation!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 3. Day 21 Worked Example & Combined Pill ('day21')
  const d21G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, d21G);
  T(d21G, 0, -180, 'DAY 21 DIAGNOSIS & ORAL CONTRACEPTIVE PILL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -325, y: -145, width: 310, height: 270, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, d21G);
  T(d21G, -170, -110, 'DAY 21 BLOOD TEST', { size: 19.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(d21G, -170, -76, 'High Progesterone + Mod. Oestrogen', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(d21G, -170, -48, 'Very low FSH & LH', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(d21G, -170, -10, '• Corpus luteum locks −ve feedback\n• No new follicle matures\n• No fertilisation → degenerates\n  Days 24–26 → **Menstruation**\n  + FSH rebounds!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 15, y: -145, width: 310, height: 270, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, d21G);
  T(d21G, 170, -110, 'COMBINED PILL', { size: 19.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(d21G, 170, -76, 'Steady synthetic Oestrogen', { size: 16.5, weight: 800, anchor: 'middle', fill: '#34D399', font: FB });
  T(d21G, 170, -52, '+ Progesterone', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(d21G, 170, -10, '• Keeps **negative feedback** ON\n• Suppresses pituitary FSH & LH\n• No dominant follicle develops\n• **No LH surge → No ovulation!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(d21G, 0, 178, 'Progesterone maintains a thick vascular endometrium ready for implantation!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 4. IVF 5-Step Protocol ('ivf')
  const ivfG = ibbioSteps(d.fg, 'IN VITRO FERTILISATION (IVF) PROTOCOL (SL)', [
    ['1 · GnRH', 'Halts the natural pituitary hormone cycle'],
    ['2 · FSH', 'Injected **FSH** triggers **superovulation**'],
    ['3 · hCG/LH', 'Trigger matures oocytes for collection'],
    ['4 · DISH', 'Eggs fertilised with sperm **in vitro**'],
    ['5 · PROG.', 'Embryos transferred + **progesterone**'],
  ], { w: 720, stroke: IBBIO.sky });

  // 5. Flowering Plants & Germination ('plants')
  const plG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, plG);
  T(plG, 0, -184, 'FLOWERING PLANTS: POLLINATION → GERMINATION (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Pollination vs Fertilisation
  E('rect', { x: -325, y: -148, width: 315, height: 295, rx: 16, fill: 'rgba(52,211,153,0.09)', stroke: '#34D399', 'stroke-width': 2.5 }, plG);
  T(plG, -168, -116, 'POLLINATION ≠ FERTILISATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Stylised pistil + anther
  E('path', { d: 'M-178,-70 L-158,-70 L-162,10 C-142,20 -142,60 -168,66 C-194,60 -194,20 -174,10 Z', fill: 'rgba(52,211,153,0.35)', stroke: '#34D399', 'stroke-width': 3 }, plG);
  E('circle', { cx: -168, cy: 38, r: 12, fill: '#FDE68A', stroke: '#F59E0B', 'stroke-width': 2 }, plG);
  E('line', { x1: -255, y1: 58, x2: -240, y2: -55, stroke: '#A3E635', 'stroke-width': 5, 'stroke-linecap': 'round' }, plG);
  E('ellipse', { cx: -240, cy: -62, rx: 14, ry: 9, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 2 }, plG);
  const pGrain = E('circle', { cx: -240, cy: -66, r: 7, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, plG);
  const pTube = E('line', { x1: -168, y1: -66, x2: -168, y2: -66, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '4 3' }, plG);
  T(plG, -246, -86, 'Anther', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(plG, -110, -64, 'Stigma', { size: 15, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  T(plG, -104, 42, 'Ovule→Seed', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plG, -168, 98, '1. **Pollination:** anther → stigma', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(plG, -168, 124, '2. **Fertilisation:** tube → ovule', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Right: Germination Cascade
  E('rect', { x: 10, y: -148, width: 315, height: 295, rx: 16, fill: 'rgba(245,183,49,0.09)', stroke: '#F5B731', 'stroke-width': 2.5 }, plG);
  T(plG, 168, -116, 'GERMINATION CASCADE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gSteps = [
    ['H₂O + O₂ + Warmth', '#38BDF8', -74],
    ['↓  Embryo releases Gibberellin', '#34D399', -22],
    ['↓  Aleurone makes Amylase', '#A78BFA', 30],
    ['↓  Starch → Maltose / Glucose', '#F5B731', 82],
  ];
  gSteps.forEach(([txt, col, yy]) => {
    E('rect', { x: 30, y: yy - 20, width: 276, height: 38, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2.5 }, plG);
    T(plG, 168, yy + 6, txt, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  T(plG, 168, 132, 'ATP fuels embryo growth!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(plG, 0, 190, 'Seed dispersal (wind, water, animals, pods) cuts intraspecific competition!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. [HL] Spermatogenesis vs Oogenesis ('gametes')
  const gamG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, gamG);
  T(gamG, 0, -184, '[HL] SPERMATOGENESIS vs OOGENESIS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Spermatogenesis -> 4 equal sperm
  E('rect', { x: -325, y: -148, width: 310, height: 300, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, gamG);
  T(gamG, -170, -114, 'SPERMATOGENESIS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gamG, -170, -86, 'Continuous from puberty (testes)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('circle', { cx: -170, cy: -42, r: 22, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, gamG);
  T(gamG, -170, -37, '2n', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  for (let i = 0; i < 4; i++) {
    const sx = -266 + i * 64;
    E('line', { x1: -170, y1: -18, x2: sx, y2: 20, stroke: '#7DD3FC', 'stroke-width': 2 }, gamG);
    E('circle', { cx: sx, cy: 32, r: 12, fill: ball('#38BDF8', '#0284C7') }, gamG);
    E('path', { d: `M${sx},44 Q${sx + 8},56 ${sx - 4},70`, fill: 'none', stroke: '#BAE6FD', 'stroke-width': 3, 'stroke-linecap': 'round' }, gamG);
  }
  T(gamG, -170, 102, '**4 equal haploid (n) sperm**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gamG, -170, 130, 'Sertoli nourish · Leydig → testosterone', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Oogenesis -> 1 large ovum + tiny polar bodies
  E('rect', { x: 15, y: -148, width: 310, height: 300, rx: 16, fill: 'rgba(240,106,138,0.10)', stroke: '#F06A8A', 'stroke-width': 3 }, gamG);
  T(gamG, 170, -114, 'OOGENESIS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(gamG, 170, -86, 'Fetal start · Prophase I → Met. II', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('circle', { cx: 170, cy: -42, r: 22, fill: ball('#F06A8A', '#9D174D'), stroke: '#FECDD3', 'stroke-width': 2 }, gamG);
  T(gamG, 170, -37, '2n', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 130, cy: 36, r: 30, fill: ball('#F06A8A', '#BE185D'), stroke: '#FFE45C', 'stroke-width': 3 }, gamG);
  T(gamG, 130, 42, '1 Ovum', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [214, 242, 270].forEach(px => E('circle', { cx: px, cy: 38, r: 8, fill: '#94A3B8', stroke: '#CBD5E1', 'stroke-width': 1.5 }, gamG));
  T(gamG, 242, 66, 'Polar bodies', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gamG, 170, 102, '**Unequal cytokinesis → 1 ovum**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gamG, 170, 130, 'Cytoplasm & nutrients concentrated', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(gamG, 0, 192, 'Ovum completes meiosis II only after fertilisation by one sperm!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. [HL] Acrosome/Cortical Reaction + Oxytocin Positive Feedback Birth ('fertbirth')
  const fbG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fbG);
  T(fbG, 0, -184, '[HL] FERTILISATION, hCG & OXYTOCIN BIRTH LOOP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Acrosome + Cortical
  E('rect', { x: -325, y: -148, width: 310, height: 300, rx: 16, fill: 'rgba(52,211,153,0.09)', stroke: '#34D399', 'stroke-width': 2.5 }, fbG);
  T(fbG, -170, -114, 'BLOCKING POLYSPERMY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const zpRing = E('circle', { cx: -170, cy: -12, r: 62, fill: 'rgba(240,106,138,0.22)', stroke: '#FDE68A', 'stroke-width': 7 }, fbG);
  E('circle', { cx: -170, cy: -12, r: 42, fill: ball('#F06A8A', '#9D174D') }, fbG);
  T(fbG, -170, -6, 'Ovum', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const spHead = E('circle', { cx: -252, cy: -12, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, fbG);
  T(fbG, -170, 82, '1. **Acrosome** digests zona pellucida', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(fbG, -170, 108, '2. **Cortical granules** cross-link &', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(fbG, -170, 130, 'harden wall → **0 extra sperm**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Right: Pregnancy hCG -> Birth Positive Feedback Loop
  E('rect', { x: 15, y: -148, width: 310, height: 300, rx: 16, fill: 'rgba(255,107,107,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fbG);
  T(fbG, 170, -114, 'BIRTH: POSITIVE FEEDBACK', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 35, y: -88, width: 270, height: 42, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#A78BFA', 'stroke-width': 2 }, fbG);
  T(fbG, 170, -61, 'hCG → Corpus luteum → Placenta', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  // Circular arrows box
  const oxPulse = E('circle', { cx: 170, cy: 32, r: 66, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '12 7' }, fbG);
  T(fbG, 170, 0, 'Cervix stretches', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fbG, 170, 24, '↓ Post. Pituitary', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fbG, 170, 48, '**OXYTOCIN** ↑', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FF6B6B' });
  T(fbG, 170, 72, 'Stronger contractions ↑', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(fbG, 170, 128, 'Amplifies until birth completes!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fbG, 0, 192, 'Falling progesterone + rising oestrogen prime uterine oxytocin receptors!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('menstrual') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('day21') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ivf') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('plants') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('gametes') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('fertbirth') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(asexG, at('asexsex') + 0.06, end('asexsex') + 0.2, 780, 385);
  d.pop(menG, at('menstrual') + 0.06, end('menstrual') + 0.2, 780, 385);
  d.pop(d21G, at('day21') + 0.06, end('day21') + 0.2, 780, 385);
  d.pop(ivfG, at('ivf') + 0.06, end('ivf') + 0.2, 780, 385);
  d.pop(plG, at('plants') + 0.06, end('plants') + 0.2, 780, 385);
  d.pop(gamG, at('gametes') + 0.06, end('gametes') + 0.2, 780, 385);
  d.pop(fbG, at('fertbirth') + 0.06, end('fertbirth') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('menstrual') && t <= end('menstrual') + 0.3) {
      const f = P(t, at('menstrual') + 0.15, Math.max(3.5, end('menstrual') - at('menstrual') - 0.6), linear);
      const off = (1 - f).toFixed(4);
      [pFSH, pEst, pLH, pProg].forEach(p => p.setAttribute('stroke-dashoffset', off));
      const sx = lerp(gx0, gx1, f);
      attr(sweepLine, 'x1', sx); attr(sweepLine, 'x2', sx);
      op(flipTag, P(t, mid('menstrual', 0.42), 0.35, pop));
    }
    if (t >= at('ivf') && t <= end('ivf') + 0.3) {
      const f = clamp((t - at('ivf')) / Math.max(1, end('ivf') - at('ivf')));
      ivfG.step(1 + f * 4.6);
    }
    if (t >= at('plants') && t <= end('plants') + 0.3) {
      const p1 = P(t, at('plants') + 0.2, 1.8, ease);
      attr(pGrain, 'cx', lerp(-240, -168, p1));
      attr(pGrain, 'cy', lerp(-66, -72, p1) - Math.sin(p1 * Math.PI) * 26);
      const p2 = P(t, mid('plants', 0.3), 1.8, easeOut);
      attr(pTube, 'y2', lerp(-66, 26, p2));
    }
    if (t >= at('fertbirth') && t <= end('fertbirth') + 0.3) {
      const p1 = P(t, at('fertbirth') + 0.2, 1.6, ease);
      attr(spHead, 'cx', lerp(-262, -222, p1));
      zpRing.setAttribute('stroke', p1 > 0.75 ? '#56D69B' : '#FDE68A');
      oxPulse.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    }
  };
});
