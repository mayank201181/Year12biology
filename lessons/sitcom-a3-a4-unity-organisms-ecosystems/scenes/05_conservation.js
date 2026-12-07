/* Scene 5: A4.2 Conservation & EDGE prioritization (SL).
   Covers in-situ conservation (Singapore Bukit Timah 163 ha + Eco-Link@BKE animated corridor, MPAs, rewilding),
   ex-situ conservation (Svalbard Global Seed Vault >1.2M samples at -18°C, recalcitrant tropical seeds),
   EDGE of Existence animated phylogenetic tree (Sunda pangolin Manis javanica in order Pholidota,
   Chinese giant salamander, pygmy hippo, kakapo), and 6-8 mark IB Paper 2 blended evaluation blueprint. */
scene('conservation', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('niche'); d.who('atp'); d.who('codon'); d.who('dr_ho');

  // 1. Showpiece 1: In-Situ Conservation & Bukit Timah Eco-Link@BKE ('insitu')
  const inG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, inG);
  T(inG, 0, -184, 'IN-SITU CONSERVATION — WITHIN NATURAL HABITAT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Reserve map diagram
  // Left forest block: Bukit Timah
  E('rect', { x: -322, y: -140, width: 228, height: 158, rx: 16, fill: 'rgba(34,197,94,0.20)', stroke: '#22C55E', 'stroke-width': 3 }, inG);
  T(inG, -208, -104, 'BUKIT TIMAH', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(inG, -208, -76, '163 ha primary rainforest', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(inG, -208, -50, 'More native tree spp.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(inG, -208, -26, 'than all North America!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Highway gap (BKE)
  E('rect', { x: -80, y: -140, width: 160, height: 158, fill: '#334155', rx: 6 }, inG);
  E('line', { x1: 0, y1: -135, x2: 0, y2: 12, stroke: '#FDE68A', 'stroke-width': 3, 'stroke-dasharray': '10 8' }, inG);
  T(inG, 0, -110, 'BKE Expressway', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Right forest block: Central Catchment
  E('rect', { x: 94, y: -140, width: 228, height: 158, rx: 16, fill: 'rgba(34,197,94,0.20)', stroke: '#22C55E', 'stroke-width': 3 }, inG);
  T(inG, 208, -104, 'CENTRAL CATCHMENT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(inG, 208, -72, 'Protected reserves, MPAs', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(inG, 208, -46, 'Invasive control &', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(inG, 208, -20, '**Rewilding** trophic webs', { size: 15.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });

  // Eco-Link@BKE vegetated wildlife bridge
  E('rect', { x: -102, y: -56, width: 204, height: 34, rx: 10, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, inG);
  T(inG, 0, -68, 'Eco-Link@BKE Corridor', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const mover1 = E('circle', { cx: -70, cy: -39, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, inG);
  const mover2 = E('circle', { cx: 60, cy: -39, r: 7, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, inG);

  // Strengths vs Limitations boxes
  E('rect', { x: -322, y: 42, width: 312, height: 148, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.2 }, inG);
  T(inG, -166, 72, 'STRENGTHS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(inG, -306, 102, '• Preserves intact food webs', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(inG, -306, 128, '• Keeps natural behaviours', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(inG, -306, 154, '• Ongoing evolution & gene flow', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });

  E('rect', { x: 10, y: 42, width: 312, height: 148, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 2.2 }, inG);
  T(inG, 166, 72, 'LIMITATIONS', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(inG, 26, 102, '• Vulnerable to climate change', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(inG, 26, 128, '• Poaching & edge effects', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(inG, 26, 154, '• Enforcement & funding gaps', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });

  // 2. Ex-Situ Conservation & Svalbard Global Seed Vault ('exsitu')
  const exG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(8,20,34,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, exG);
  T(exG, 0, -184, 'EX-SITU CONSERVATION — OUTSIDE NATURAL HABITAT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Svalbard icy vault graphic on left
  E('polygon', { points: '-325,14 -200,-128 -36,14', fill: '#1E3A5F', stroke: '#7DD3FC', 'stroke-width': 3 }, exG);
  E('polygon', { points: '-238,-84 -200,-128 -158,-84', fill: '#E0F2FE' }, exG);
  E('rect', { x: -242, y: -44, width: 84, height: 58, rx: 6, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, exG);
  T(exG, -200, -10, '−18 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const coldPulse = E('circle', { cx: -200, cy: -16, r: 44, fill: glow('#38BDF8') }, exG);
  T(exG, -180, -142, 'SVALBARD SEED VAULT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(exG, -180, 42, '120 m inside Arctic sandstone', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(exG, -180, 68, '**>1.2 million** duplicate samples', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right: Methods + Trade-offs
  E('rect', { x: -12, y: -144, width: 338, height: 224, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.2 }, exG);
  T(exG, 157, -112, 'METHODS & STRENGTHS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(exG, 6, -80, '• Seed banks & botanical gardens', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(exG, 6, -54, '• Zoos & captive-breeding studbooks', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(exG, 6, -28, '• Cryopreservation tissue banks', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(exG, 6, 4, '✓ Rescues critically tiny populations', { size: 16, weight: 800, fill: '#A7F3D0', font: FB });
  T(exG, 6, 30, '✓ Stores huge plant diversity compactly', { size: 15.5, weight: 800, fill: '#A7F3D0', font: FB });
  T(exG, 6, 62, '✕ Costly; inbreeding & lost wild skills', { size: 15.5, weight: 800, fill: '#FCA5A5', font: FB });

  E('rect', { x: -325, y: 102, width: 650, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, exG);
  T(exG, 0, 134, 'CRITICAL TROPICAL LIMITATION:', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(exG, 0, 166, '**Recalcitrant tropical seeds** (dipterocarps) die if frozen → in-situ vital!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece 2: EDGE of Existence Phylogeny & Sunda Pangolin ('edge')
  const edgG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(20,12,38,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, edgG);
  T(edgG, 0, -184, 'EDGE OF EXISTENCE PRIORITIZATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(edgG, 0, -150, '**E**volutionarily **D**istinct  +  **G**lobally **E**ndangered', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Left: Phylogenetic tree with 1 long isolated glowing EDGE branch
  E('line', { x1: -285, y1: 112, x2: -285, y2: -88, stroke: '#94A3B8', 'stroke-width': 4 }, edgG);
  // Bushy sister cluster on top (many close relatives)
  E('line', { x1: -285, y1: -50, x2: -140, y2: -50, stroke: '#94A3B8', 'stroke-width': 3.5 }, edgG);
  [-86, -64, -42, -20].forEach(yy => {
    E('line', { x1: -140, y1: -50, x2: -55, y2: yy, stroke: '#94A3B8', 'stroke-width': 2.8 }, edgG);
    E('circle', { cx: -55, cy: yy, r: 4.5, fill: '#94A3B8' }, edgG);
  });
  T(edgG, -140, -100, 'Many close relatives', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Long isolated EDGE branch at bottom
  const edgBranch = E('line', { x1: -285, y1: 68, x2: -55, y2: 68, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, edgG);
  const edgDot = E('circle', { cx: -55, cy: 68, r: 12, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 3.5 }, edgG);
  T(edgG, -170, 50, 'LONG ISOLATED BRANCH', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(edgG, -170, 96, 'Order Pholidota (unique!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Flagship EDGE species panel
  E('rect', { x: -12, y: -116, width: 342, height: 248, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, edgG);
  T(edgG, 159, -82, 'TOP EDGE FLAGSHIP SPECIES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(edgG, 8, -44, '• **Sunda pangolin** (Manis javanica)', { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(edgG, 24, -18, 'Critically Endangered · sole family', { size: 15.5, weight: 700, fill: '#FCA5A5', font: FB });
  T(edgG, 8, 18, '• **Chinese giant salamander**', { size: 17, weight: 700, fill: '#E2E8F0', boldFill: '#BAE6FD', font: FB });
  T(edgG, 8, 52, '• **Pygmy hippopotamus**', { size: 17, weight: 700, fill: '#E2E8F0', boldFill: '#BAE6FD', font: FB });
  T(edgG, 8, 86, '• **Kakapo** (flightless NZ parrot)', { size: 17, weight: 700, fill: '#E2E8F0', boldFill: '#BAE6FD', font: FB });

  T(edgG, 0, 178, 'Losing an EDGE species erases tens of millions of years of phylogeny!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. IB Evaluation Blueprint ('blend')
  const bldG = ibbioSteps(d.fg, 'IB 6–8 MARK CONSERVATION EVALUATION PLAN', [
    ['PRIMARY', 'In-situ reserves, MPAs & wildlife corridors'],
    ['BACKUP', 'Ex-situ Svalbard vault, zoos & studbooks'],
    ['PRIORITY', 'EDGE funding: unique branch + IUCN threat'],
    ['LINK BACK', 'Tie to genetic diversity & habitat viability'],
  ], { w: 720, stroke: IBBIO.accent });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('exsitu') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('edge') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('blend') - 0.05, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(inG, at('insitu') + 0.06, end('insitu') + 0.2, 780, 385);
  d.pop(exG, at('exsitu') + 0.06, end('exsitu') + 0.2, 780, 385);
  d.pop(edgG, at('edge') + 0.06, end('edge') + 0.2, 780, 385);
  d.pop(bldG, at('blend') + 0.06, end('blend') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('insitu') && t <= end('insitu') + 0.3) {
      const f1 = ((t - at('insitu')) * 0.28) % 1;
      const f2 = ((t - at('insitu')) * 0.28 + 0.5) % 1;
      attr(mover1, 'cx', lerp(-86, 86, f1));
      attr(mover2, 'cx', lerp(86, -86, f2));
    }
    if (t >= at('exsitu') && t <= end('exsitu') + 0.3) {
      op(coldPulse, 0.35 + 0.35 * wave(t, 1.5));
    }
    if (t >= at('edge') && t <= end('edge') + 0.3) {
      attr(edgDot, 'r', 10 + 3.5 * wave(t, 0.85));
      edgBranch.style.opacity = (0.75 + 0.25 * wave(t, 1.2)).toFixed(3);
    }
    if (t >= at('blend') && t <= end('blend') + 0.3) {
      bldG.step(1 + 3.4 * P(t, at('blend') + 0.2, 4.0, linear));
    }
  };
});
