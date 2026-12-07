/* Scene 4: C2.1 Chemical signaling [HL].
   Covers ligand-receptor specificity & Vibrio fischeri quorum sensing in Hawaiian bobtail squid,
   hydrophilic (transmembrane) vs hydrophobic steroid (intracellular) polarity gate,
   animated epinephrine GPCR -> G-protein -> adenylyl cyclase -> cAMP -> PKA phosphorylation cascade,
   signal amplification worked example (150,000 enzymes + cAMP bypass), ligand-gated ACh & insulin RTK (GLUT4),
   and oestradiol intracellular nuclear transcription factor comparison. */
scene('signaling', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.add('room', ibbioRoom(d.bg));
  d.who('niche'); d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('codon');

  // 1. [HL] Quorum Sensing in Vibrio fischeri ('quorum')
  const qG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, qG);
  T(qG, 0, -184, '[HL] QUORUM SENSING: VIBRIO FISCHERI', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left chamber: Low density (dark)
  E('rect', { x: -328, y: -146, width: 304, height: 296, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#64748B', 'stroke-width': 3 }, qG);
  T(qG, -176, -112, 'LOW DENSITY (DARK)', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  [[-235, -36], [-145, 22], [-195, 76]].forEach(([bx, by]) => E('rect', { x: bx - 18, y: by - 8, width: 36, height: 16, rx: 8, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, qG));
  const loDots = [[-255, -62], [-115, -18], [-250, 96]].map(([dx, dy]) => E('circle', { cx: dx, cy: dy, r: 5, fill: '#38BDF8', opacity: 0.45 }, qG));
  T(qG, -176, 126, 'Autoinducer diffuses away', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right chamber: High density (glowing cyan bioluminescence)
  E('rect', { x: 24, y: -146, width: 304, height: 296, rx: 16, fill: 'rgba(6,78,99,0.55)', stroke: '#38BDF8', 'stroke-width': 3.5 }, qG);
  const bioGlow = E('circle', { cx: 176, cy: 4, r: 120, fill: glow('#38BDF8'), opacity: 0.65 }, qG);
  T(qG, 176, -112, 'ABOVE THRESHOLD (GLOW!)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const hiPos = [[102, -52], [176, -60], [248, -48], [122, -4], [192, 4], [254, 16], [104, 52], [178, 60], [244, 62]];
  hiPos.forEach(([bx, by]) => E('rect', { x: bx - 18, y: by - 8, width: 36, height: 16, rx: 8, fill: '#06B6D4', stroke: '#CFFAFE', 'stroke-width': 2 }, qG));
  const hiDots = [[140, -34], [218, -24], [156, 30], [220, 38], [136, 74], [214, -74]].map(([dx, dy]) => E('circle', { cx: dx, cy: dy, r: 6, fill: '#FFE45C' }, qG));
  T(qG, 176, 126, 'lux genes ON → **luciferase**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CFFAFE', boldFill: '#FFE45C', font: FB });
  T(qG, 0, 192, 'Hawaiian bobtail squid light organ: synchronous colony bioluminescence!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. [HL] Membrane Polarity Gate ('polarity')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, polG);
  T(polG, 0, -186, '[HL] SOLUBILITY PICKS THE RECEPTOR LOCATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Phospholipid bilayer band across middle
  E('rect', { x: -332, y: -32, width: 664, height: 64, rx: 10, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 3 }, polG);
  T(polG, 26, 7, 'PHOSPHOLIPID BILAYER CORE', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Left side: Hydrophilic ligands blocked -> Transmembrane receptor
  E('rect', { x: -242, y: -50, width: 78, height: 100, rx: 14, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 3 }, polG);
  T(polG, -203, 6, 'TM Rec', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const polLig = E('circle', { cx: -203, cy: -102, r: 18, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, polG);
  T(polG, -172, -138, 'HYDROPHILIC (POLAR)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(polG, -172, 92, 'Cannot cross fatty-acid core', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(polG, -172, 122, '**Epinephrine · Insulin · ACh**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(polG, -172, 150, '→ **Transmembrane receptors**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  // Right side: Hydrophobic steroid diffusing straight through
  const steLig = E('polygon', { points: '0,-18 17,-6 11,15 -11,15 -17,-6', fill: '#EC4899', stroke: '#FBCFE8', 'stroke-width': 2.5 }, polG);
  tr(steLig, 172, -96);
  E('rect', { x: 112, y: 62, width: 120, height: 42, rx: 10, fill: '#831843', stroke: '#F472B6', 'stroke-width': 2.5 }, polG);
  T(polG, 172, 89, 'Intracell Rec', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(polG, 172, -138, 'HYDROPHOBIC STEROIDS', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(polG, 172, 134, '**Oestradiol · Progesterone · Testosterone**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F9A8D4', font: FB });
  T(polG, 172, 162, 'Diffuse straight across → **intracellular**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(polG, 0, 202, 'Cells without the specific receptor ignore the ligand completely!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Showpiece: [HL] Epinephrine GPCR & cAMP Cascade ('gpcr')
  const gpG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, gpG);
  T(gpG, 0, -186, '[HL] EPINEPHRINE GPCR → cAMP CASCADE (SECONDS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Membrane across upper middle
  E('rect', { x: -328, y: -110, width: 656, height: 40, rx: 8, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 2.5 }, gpG);
  // Epinephrine ligand docking into 7-TM GPCR
  const epiDot = E('circle', { cx: -210, cy: -146, r: 15, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, gpG);
  T(gpG, -108, -140, 'Epinephrine (polar)', { size: 16.5, weight: 800, fill: '#FCA5A5', font: FB });
  E('rect', { x: -248, y: -124, width: 76, height: 70, rx: 14, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 3 }, gpG);
  T(gpG, -210, -84, '7-TM\nGPCR', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Animated G-protein sliding right to Adenylyl Cyclase
  const gProt = G(gpG);
  E('ellipse', { rx: 52, ry: 22, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2.5 }, gProt);
  T(gProt, 0, 6, 'G-protein (GTP)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  tr(gProt, -138, -26);
  // Adenylyl cyclase in membrane
  E('rect', { x: 76, y: -120, width: 148, height: 64, rx: 12, fill: '#16A34A', stroke: '#86EFAC', 'stroke-width': 3 }, gpG);
  T(gpG, 150, -92, 'Adenylyl', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gpG, 150, -70, 'Cyclase', { size: 16, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  // Cascade downward from Adenylyl cyclase
  arrow(gpG, 150, -54, 150, -4, { color: '#56D69B', width: 4, head: 11 });
  T(gpG, 232, -26, 'ATP →', { size: 17, weight: 800, fill: '#FFE45C' });
  const cCamp = chip(gpG, 'cAMP (2nd messenger)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' }); tr(cCamp, 150, 20);
  arrow(gpG, 150, 44, 150, 82, { color: '#38BDF8', width: 4, head: 11 });
  const cPka = chip(gpG, 'PKA Phosphorylation Cascade (amplified!)', { size: 17.5, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5 }); tr(cPka, 102, 108);
  arrow(gpG, 102, 132, 102, 162, { color: '#F5B731', width: 4, head: 11 });
  T(gpG, 0, 194, '**Glycogen phosphorylase** active → rapid **glycogen → glucose** in **SECONDS**!', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. [HL] Signal Amplification Worked Example ('ampmath')
  const ampSteps = ibbioSteps(d.fg, '[HL] GPCR SIGNAL AMPLIFICATION MATH', [
    ['1 LIGAND', '1 epinephrine activates **10 G-proteins**'],
    ['cAMP BURST', '× **100 cAMP** each = **1,000 cAMP**'],
    ['PER LIGAND', '× **50 enzymes** = **50,000** active enzymes'],
    ['3 LIGANDS', '3 × 50,000 = **150,000** (cAMP bypasses AC)'],
  ], { w: 720, stroke: IBBIO.gold });

  // 5. [HL] Ligand-Gated Ion Channels (ACh) & Receptor Tyrosine Kinases (Insulin) ('ionrtk')
  const irG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, irG);
  T(irG, 0, -186, '[HL] LIGAND-GATED CHANNELS & RECEPTOR TYROSINE KINASES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Nicotinic ACh receptor
  E('rect', { x: -330, y: -152, width: 312, height: 348, rx: 16, fill: 'rgba(167,139,250,0.08)', stroke: '#A78BFA', 'stroke-width': 2.5 }, irG);
  T(irG, -174, -120, 'LIGAND-GATED ION CHANNEL', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -312, y: -30, width: 276, height: 36, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2 }, irG);
  // Channel halves opening
  const chL = E('rect', { x: -214, y: -48, width: 32, height: 72, rx: 8, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2.5 }, irG);
  const chR = E('rect', { x: -166, y: -48, width: 32, height: 72, rx: 8, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2.5 }, irG);
  // 2 ACh green dots + Na+ rushing down pore
  E('circle', { cx: -206, cy: -54, r: 9, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2 }, irG);
  E('circle', { cx: -142, cy: -54, r: 9, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2 }, irG);
  const naIon = E('circle', { cx: -174, cy: -86, r: 11, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, irG);
  T(irG, -174, -92, '2 ACh bind', { size: 15.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(irG, -174, 86, '**Nicotinic ACh receptor**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });
  T(irG, -174, 118, 'Pore opens → **Na⁺ rushes IN**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(irG, -174, 148, 'Depolarizes in **milliseconds**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  // Right: Insulin RTK -> GLUT4 exocytosis
  E('rect', { x: 18, y: -152, width: 312, height: 348, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, irG);
  T(irG, 174, -120, 'RECEPTOR TYROSINE KINASE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 36, y: -30, width: 276, height: 36, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2 }, irG);
  // Insulin RTK dimer
  E('rect', { x: 102, y: -52, width: 24, height: 86, rx: 6, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, irG);
  E('rect', { x: 138, y: -52, width: 24, height: 86, rx: 6, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, irG);
  E('circle', { cx: 132, cy: -62, r: 13, fill: '#F43F5E', stroke: '#FDA4AF', 'stroke-width': 2 }, irG);
  T(irG, 132, -88, 'Insulin', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Autophosphorylation P badges
  [92, 172].forEach(px => {
    E('circle', { cx: px, cy: 26, r: 10, fill: '#FFE45C' }, irG);
    T(irG, px, 31, 'P', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  // Rising GLUT4 vesicle fusing with membrane
  const g4Ves = G(irG);
  E('circle', { r: 24, fill: 'rgba(52,211,153,0.24)', stroke: '#34D399', 'stroke-width': 3 }, g4Ves);
  T(g4Ves, 0, 5, 'GLUT4', { size: 12, weight: 800, anchor: 'middle', fill: '#56D69B' });
  tr(g4Ves, 248, 66);
  T(irG, 174, 108, '**Autophosphorylation** cascade', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(irG, 174, 136, 'Fuses **GLUT4** vesicles by **exocytosis**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(irG, 174, 164, '→ boosts glucose uptake!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. [HL] Oestradiol Intracellular Nuclear Pathway & Comparison ('steroid')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#F472B6', 'stroke-width': 4 }, stG);
  T(stG, 0, -186, '[HL] OESTRADIOL INTRACELLULAR PATHWAY (HOURS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Membrane
  E('rect', { x: -328, y: -124, width: 656, height: 28, rx: 6, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 2 }, stG);
  T(stG, 244, -105, 'Plasma membrane', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Oestradiol diffusing straight down into intracellular receptor -> Nucleus -> DNA
  const oesDot = E('polygon', { points: '0,-14 14,-4 9,12 -9,12 -14,-4', fill: '#EC4899', stroke: '#FBCFE8', 'stroke-width': 2.5 }, stG);
  tr(oesDot, -196, -150);
  T(stG, -78, -142, 'Oestradiol (non-polar steroid)', { size: 16, weight: 800, fill: '#F9A8D4', font: FB });
  arrow(stG, -196, -134, -196, -54, { color: '#F472B6', width: 3.5, head: 10 });
  const cHr = chip(stG, 'Hormone–Receptor Complex', { size: 16.5, fill: '#831843', stroke: '#F472B6', sw: 2.5 }); tr(cHr, -162, -26);
  // Dashed Nucleus box
  E('rect', { x: -316, y: 14, width: 632, height: 118, rx: 16, fill: 'rgba(124,58,237,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5, 'stroke-dasharray': '9 5' }, stG);
  T(stG, -296, 40, 'NUCLEUS', { size: 15.5, weight: 800, fill: '#C4B5FD' });
  arrow(stG, -162, -4, -162, 54, { color: '#C4B5FD', width: 3.5, head: 10 });
  E('line', { x1: -270, y1: 78, x2: 268, y2: 78, stroke: '#6366F1', 'stroke-width': 6, 'stroke-linecap': 'round' }, stG);
  E('rect', { x: -242, y: 58, width: 108, height: 34, rx: 8, fill: '#DB2777', stroke: '#FBCFE8', 'stroke-width': 2 }, stG);
  T(stG, -188, 80, 'TF complex', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stG, 98, 60, 'Hormone-response element → **mRNA transcription**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', boldFill: '#56D69B', font: FB });
  T(stG, 98, 108, 'Translation into **new proteins** (slower, **longer-lasting**!)', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Comparison footer bar
  E('rect', { x: -324, y: 148, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, stG);
  T(stG, 0, 174, '**Epinephrine:** polar · GPCR · cAMP · modifies existing enzymes (**seconds**)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(stG, 0, 198, '**Oestradiol:** non-polar · intracellular · transcription factor (**hours**, sustained)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FBCFE8', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('polarity') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('gpcr') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ampmath') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ionrtk') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('steroid') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(qG, at('quorum') + 0.06, end('quorum') + 0.2, 780, 385);
  d.pop(polG, at('polarity') + 0.06, end('polarity') + 0.2, 780, 385);
  d.pop(gpG, at('gpcr') + 0.06, end('gpcr') + 0.2, 780, 385);
  d.pop(ampSteps, at('ampmath') + 0.06, end('ampmath') + 0.2, 780, 385);
  d.pop(irG, at('ionrtk') + 0.06, end('ionrtk') + 0.2, 780, 385);
  d.pop(stG, at('steroid') + 0.06, end('steroid') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('quorum') && t <= end('quorum') + 0.3) {
      op(bioGlow, 0.35 + 0.55 * wave(t, 1.5));
      hiDots.forEach((hd, i) => attr(hd, 'r', 5 + 2.5 * wave(t, 1.2, i * 0.2)));
    }
    if (t >= at('polarity') && t <= end('polarity') + 0.3) {
      const f = wave(t, 2.2);
      attr(polLig, 'cy', lerp(-102, -62, f));
      const p = ((t - at('polarity')) % 2.8) / 2.8;
      tr(steLig, 172, lerp(-104, 62, ease(p)));
    }
    if (t >= at('gpcr') && t <= end('gpcr') + 0.3) {
      const f = wave(t, 2.8);
      attr(epiDot, 'cy', lerp(-154, -128, Math.min(1, f * 2)));
      tr(gProt, lerp(-156, 48, f), -26);
    }
    if (t >= at('ampmath') && t <= end('ampmath') + 0.3) {
      const st = 1 + 3 * P(t, at('ampmath') + 0.35, end('ampmath') - at('ampmath') - 1.2, linear);
      ampSteps.step(st);
    }
    if (t >= at('ionrtk') && t <= end('ionrtk') + 0.3) {
      const f = wave(t, 2.2);
      attr(chL, 'x', lerp(-206, -220, f));
      attr(chR, 'x', lerp(-174, -160, f));
      const np = ((t * 0.7) % 1);
      attr(naIon, 'cy', lerp(-68, 54, np));
      tr(g4Ves, 248, lerp(68, -12, f));
    }
    if (t >= at('steroid') && t <= end('steroid') + 0.4) {
      const p = ((t - at('steroid')) % 2.8) / 2.8;
      tr(oesDot, -196, lerp(-154, -52, ease(p)));
    }
  };
});
