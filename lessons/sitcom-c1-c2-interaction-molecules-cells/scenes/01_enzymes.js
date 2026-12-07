/* Scene 1: C1.1 Enzymes & inhibition kinetics (SL + HL).
   Covers anabolism vs catabolism, induced-fit & Ea (sucrose/sucrase at 37°C), temperature/pH/[S]/immobilized lactase,
   worked catalase rate & 65% inhibition example, [HL] intracellular/extracellular & linear/cyclic pathways,
   [HL] competitive (statins/HMG-CoA reductase) vs non-competitive kinetics, and [HL] isoleucine feedback & penicillin. */
scene('enzymes', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('atp'); d.who('nina'); d.who('niche'); d.who('codon');

  // 1. Anabolism vs Catabolism ('metab')
  const metG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, metG);
  T(metG, 0, -184, 'METABOLISM: ANABOLISM vs CATABOLISM', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Anabolism
  E('rect', { x: -325, y: -146, width: 300, height: 312, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, metG);
  T(metG, -175, -110, 'ANABOLISM (BUILDS)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(metG, -175, -80, 'Monomers → Macromolecules', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const anaM = [0, 1, 2].map(() => E('circle', { r: 16, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, metG));
  const anaAtp = chip(metG, '+ ATP IN', { size: 17, fill: '#78350F', stroke: '#F5B731', sw: 2, color: '#FFE45C' }); tr(anaAtp, -175, 42);
  T(metG, -175, 92, 'Condensation reactions', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(metG, -175, 118, 'Proteins · Glycogen', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(metG, -175, 144, 'Photosynthesis (CO₂ → TP)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right box: Catabolism
  E('rect', { x: 25, y: -146, width: 300, height: 312, rx: 16, fill: 'rgba(245,158,11,0.10)', stroke: '#F59E0B', 'stroke-width': 3 }, metG);
  T(metG, 175, -110, 'CATABOLISM (BREAKS)', { size: 21, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  T(metG, 175, -80, 'Polymers → Smaller subunits', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const catM = [0, 1, 2].map(() => E('circle', { r: 16, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 2 }, metG));
  const catE = chip(metG, 'ENERGY OUT', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#56D69B' }); tr(catE, 175, 42);
  T(metG, 175, 92, 'Hydrolysis / oxidation', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(metG, 175, 118, 'Amylase digesting starch', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(metG, 175, 144, 'Respiration (glucose → CO₂)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(metG, 0, 198, 'All metabolic reactions inside cells are enzyme-catalysed!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Showpiece: Induced-Fit Sucrase & Ea Profile ('ea')
  const eaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, eaG);
  T(eaG, 0, -184, 'INDUCED-FIT CATALYSIS & ACTIVATION ENERGY (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left half: Induced-fit enzyme (Sucrase at 37°C)
  E('rect', { x: -332, y: -146, width: 314, height: 300, rx: 16, fill: 'rgba(52,211,153,0.07)', stroke: '#34D399', 'stroke-width': 2.5 }, eaG);
  T(eaG, -175, -116, 'SUCRASE AT 37 °C (INDUCED FIT)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const enzBody = E('path', { d: '', fill: ball('#14B8A6', '#0F766E'), stroke: '#99F6E4', 'stroke-width': 3 }, eaG);
  const subG1 = E('circle', { r: 19, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 2 }, eaG);
  const subG2 = E('circle', { r: 19, fill: ball('#EC4899', '#9D174D'), stroke: '#FBCFE8', 'stroke-width': 2 }, eaG);
  const subBond = E('line', { stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, eaG);
  const fitState = T(eaG, -175, 118, 'Active site flexes around sucrose', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(eaG, -175, 142, 'Strains bond → transition state!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right half: Ea vs Delta G
  E('rect', { x: -4, y: -146, width: 336, height: 300, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, eaG);
  T(eaG, 164, -116, 'ENERGY PROFILE (ΔG UNCHANGED)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 30, y1: 112, x2: 312, y2: 112, stroke: '#94A3B8', 'stroke-width': 2.5 }, eaG);
  E('line', { x1: 30, y1: 112, x2: 30, y2: -94, stroke: '#94A3B8', 'stroke-width': 2.5 }, eaG);
  E('line', { x1: 38, y1: 22, x2: 302, y2: 22, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, eaG);
  E('line', { x1: 195, y1: 78, x2: 302, y2: 78, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, eaG);
  E('path', { d: 'M 38,22 C 88,22 104,-82 154,-82 C 204,-82 216,78 295,78', fill: 'none', stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, eaG);
  E('path', { d: 'M 38,22 C 84,22 110,-28 154,-28 C 198,-28 220,78 295,78', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5 }, eaG);
  E('line', { x1: 154, y1: 22, x2: 154, y2: -76, stroke: '#F87171', 'stroke-width': 2.5 }, eaG);
  T(eaG, 162, -62, 'Ea (none)', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  E('line', { x1: 132, y1: 22, x2: 132, y2: -24, stroke: '#34D399', 'stroke-width': 2.5 }, eaG);
  T(eaG, 126, -32, 'Ea (enz)', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  E('line', { x1: 274, y1: 23, x2: 274, y2: 74, stroke: '#38BDF8', 'stroke-width': 3 }, eaG);
  T(eaG, 282, 54, 'ΔG', { size: 16, weight: 800, fill: '#38BDF8' });
  T(eaG, 170, 138, 'Reaction progress', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(eaG, 0, 194, 'Enzymes are **not consumed**, lower **Ea**, and never shift **ΔG** or equilibrium!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Factors: Temperature, pH, [S] & Immobilized Lactase ('factors')
  const facG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, facG);
  T(facG, 0, -186, 'TEMPERATURE, pH, SUBSTRATE [S] & IMMOBILIZATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Q1 Top-Left: Temp curve
  E('rect', { x: -332, y: -156, width: 318, height: 170, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#F87171', 'stroke-width': 2.5 }, facG);
  T(facG, -173, -130, 'TEMPERATURE (80 °C DENATURES)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -306, y1: -22, x2: -44, y2: -22, stroke: '#94A3B8', 'stroke-width': 2 }, facG);
  E('line', { x1: -306, y1: -22, x2: -306, y2: -112, stroke: '#94A3B8', 'stroke-width': 2 }, facG);
  E('path', { d: 'M -300,-28 C -250,-40 -205,-106 -165,-106 C -132,-106 -112,-34 -76,-22', fill: 'none', stroke: '#F87171', 'stroke-width': 4 }, facG);
  const tDot = E('circle', { cx: -165, cy: -106, r: 7, fill: '#FFE45C' }, facG);
  T(facG, -173, -2, 'Breaks tertiary bonds (NOT peptide!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Q2 Top-Right: pH curves
  E('rect', { x: 14, y: -156, width: 318, height: 170, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, facG);
  T(facG, 173, -130, 'pH OPTIMA (IONIZES R-GROUPS)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 40, y1: -22, x2: 306, y2: -22, stroke: '#94A3B8', 'stroke-width': 2 }, facG);
  E('path', { d: 'M 52,-22 Q 86,-106 120,-22', fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5 }, facG);
  E('path', { d: 'M 142,-22 Q 180,-106 218,-22', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5 }, facG);
  E('path', { d: 'M 218,-22 Q 254,-106 290,-22', fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5 }, facG);
  T(facG, 86, -108, 'Pepsin 2', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(facG, 180, -108, 'Amylase 7', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(facG, 258, -108, 'Trypsin 8', { size: 14, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(facG, 173, -2, 'Alters charge & ionic/H-bonds', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Q3 Bottom-Left: [S] Saturation
  E('rect', { x: -332, y: 28, width: 318, height: 178, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#34D399', 'stroke-width': 2.5 }, facG);
  T(facG, -173, 54, 'SUBSTRATE [S] → SATURATION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -306, y1: 160, x2: -44, y2: 160, stroke: '#94A3B8', 'stroke-width': 2 }, facG);
  E('line', { x1: -306, y1: 160, x2: -306, y2: 76, stroke: '#94A3B8', 'stroke-width': 2 }, facG);
  E('line', { x1: -306, y1: 86, x2: -48, y2: 86, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, facG);
  E('path', { d: 'M -306,160 C -285,108 -230,88 -50,87', fill: 'none', stroke: '#34D399', 'stroke-width': 4 }, facG);
  T(facG, -95, 80, 'Vmax', { size: 16, weight: 800, fill: '#FFE45C' });
  T(facG, -173, 188, 'All active sites occupied at Vmax', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Q4 Bottom-Right: Immobilized Lactase
  E('rect', { x: 14, y: 28, width: 318, height: 178, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, facG);
  T(facG, 173, 54, 'IMMOBILIZED LACTASE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let i = 0; i < 5; i++) E('circle', { cx: 78 + i * 48, cy: 102, r: 16, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, facG);
  T(facG, 173, 146, 'Calcium alginate beads', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(facG, 173, 172, 'Reusable · Stable · Lactose-free milk', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(facG, 173, 194, '(glucose + galactose)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Worked Example: Catalase Rate & % Inhibition ('ratemath')
  const rateSteps = ibbioSteps(d.fg, 'CATALASE RATE & % INHIBITION [SL/HL]', [
    ['1. TIME', 'Convert **45 s** → 45 ÷ 60 = **0.75 min**'],
    ['2. v₀ RATE', 'Uninhibited: 36.0 ÷ 0.75 = **48.0 cm³ min⁻¹**'],
    ['3. vᵢ RATE', 'Inhibited: 12.6 ÷ 0.75 = **16.8 cm³ min⁻¹**'],
    ['4. % INHIB', '((48.0 − 16.8) ÷ 48.0) × 100 = **65%**'],
  ], { w: 720, stroke: IBBIO.gold });

  // 5. [HL] Intracellular vs Extracellular & Linear vs Cyclic Pathways ('pathways')
  const pathG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, pathG);
  T(pathG, 0, -184, '[HL] COMPARTMENTS & METABOLIC PATHWAYS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top row: Intracellular vs Extracellular
  E('rect', { x: -328, y: -152, width: 314, height: 142, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, pathG);
  T(pathG, -171, -120, 'INTRACELLULAR ENZYMES', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pathG, -171, -88, 'Act inside specific compartments:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pathG, -171, -60, 'Glycolysis (cytosol) · Krebs (matrix)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(pathG, -171, -34, 'Catalase (peroxisomes)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: 14, y: -152, width: 314, height: 142, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, pathG);
  T(pathG, 171, -120, 'EXTRACELLULAR ENZYMES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pathG, 171, -88, 'Secreted by **exocytosis**:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(pathG, 171, -60, 'Digestive proteases & lipases (gut)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(pathG, 171, -34, 'Fungal cellulases (soil)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Bottom row: Linear vs Cyclic
  E('rect', { x: -328, y: 12, width: 314, height: 192, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pathG);
  T(pathG, -171, 44, 'LINEAR PATHWAY', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -286, y1: 102, x2: -56, y2: 102, stroke: '#38BDF8', 'stroke-width': 5 }, pathG);
  [-286, -210, -134, -58].forEach(x => E('circle', { cx: x, cy: 102, r: 12, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, pathG));
  const linDot = E('circle', { cx: -286, cy: 102, r: 8, fill: '#FFE45C' }, pathG);
  T(pathG, -171, 148, 'Product → next substrate', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pathG, -171, 176, 'e.g., Glycolysis: glucose → pyruvate', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('rect', { x: 14, y: 12, width: 314, height: 192, rx: 14, fill: 'rgba(167,139,250,0.08)', stroke: '#A78BFA', 'stroke-width': 2.5 }, pathG);
  T(pathG, 171, 44, 'CYCLIC PATHWAY', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const cycRing = G(pathG); tr(cycRing, 171, 106);
  E('circle', { r: 38, fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, 'stroke-dasharray': '50 10' }, cycRing);
  E('circle', { cx: 38, cy: 0, r: 9, fill: '#FFE45C' }, cycRing);
  T(pathG, 171, 168, 'Regenerates starting acceptor', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pathG, 171, 192, 'Krebs (oxaloacetate) · Calvin (RuBP)', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // 6. Showpiece: [HL] Michaelis-Menten Competitive vs Non-Competitive Kinetics ('inhibit')
  const inhG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, inhG);
  T(inhG, 0, -186, '[HL] COMPETITIVE vs NON-COMPETITIVE INHIBITION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -280, y1: 102, x2: 292, y2: 102, stroke: '#94A3B8', 'stroke-width': 3 }, inhG);
  E('line', { x1: -280, y1: 102, x2: -280, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, inhG);
  T(inhG, 6, 130, 'Substrate concentration [S]', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(inhG, -314, -22, 'Rate\n(v)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Asymptotes
  E('line', { x1: -280, y1: -116, x2: 290, y2: -116, stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, inhG);
  T(inhG, -268, -124, 'Vmax (SAME for competitive!)', { size: 16.5, weight: 800, fill: '#56D69B', font: FB });
  E('line', { x1: -280, y1: -12, x2: 290, y2: -12, stroke: '#F87171', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, inhG);
  T(inhG, 140, -20, 'Lower Vmax', { size: 16.5, weight: 800, fill: '#FCA5A5', font: FB });
  // 3 curves (pathLength=1 for progressive reveal)
  const cNo = E('path', { d: 'M -280,102 C -244,-26 -170,-104 -32,-112 C 74,-115 182,-115 282,-115', fill: 'none', stroke: '#34D399', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, inhG);
  const cComp = E('path', { d: 'M -280,102 C -204,28 -106,-54 44,-90 C 132,-108 206,-112 282,-113', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, inhG);
  const cNon = E('path', { d: 'M -280,102 C -238,34 -156,-4 -26,-9 C 80,-11 182,-11 282,-11', fill: 'none', stroke: '#F87171', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, inhG);
  T(inhG, -172, -84, 'No inhibitor', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  T(inhG, -26, -54, 'Competitive (active site · higher Km)', { size: 16.5, weight: 800, fill: '#7DD3FC', font: FB });
  T(inhG, -26, 26, 'Non-competitive (allosteric site · lower Vmax)', { size: 16.5, weight: 800, fill: '#FCA5A5', font: FB });
  const mPill = chip(inhG, 'Comp-Same-Top  ·  NonComp-Drop', { size: 20, fill: '#3B0764', stroke: '#FFE45C', sw: 3, color: '#FFE45C' }); tr(mPill, 0, 168);
  T(inhG, 0, 208, 'Example: **statins** competitively inhibit **HMG-CoA reductase** (lowers cholesterol)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 7. [HL] End-Product Feedback (Isoleucine) & Irreversible Penicillin ('feedback')
  const fbG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fbG);
  T(fbG, 0, -186, '[HL] END-PRODUCT FEEDBACK & PENICILLIN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top half: Threonine -> Isoleucine allosteric feedback
  E('rect', { x: -328, y: -156, width: 656, height: 184, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fbG);
  T(fbG, 0, -128, 'END-PRODUCT (FEEDBACK) ALLOSTERIC INHIBITION', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cThr = chip(fbG, 'Threonine', { size: 16.5, fill: '#1E3A8A', stroke: '#60A5FA', sw: 2 }); tr(cThr, -248, -74);
  const cE1 = chip(fbG, 'E1: Threonine deaminase', { size: 15.5, fill: '#0F766E', stroke: '#5EEAD4', sw: 2.5 }); tr(cE1, -26, -74);
  const cIso = chip(fbG, 'Isoleucine', { size: 16.5, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(cIso, 232, -74);
  arrow(fbG, -190, -74, -142, -74, { color: '#94A3B8', width: 3.5, head: 10 });
  arrow(fbG, 88, -74, 166, -74, { color: '#94A3B8', width: 3.5, head: 10 });
  const fbArc = E('path', { d: 'M 232,-52 C 232,-16 -26,-16 -26,-50', fill: 'none', stroke: '#F87171', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, fbG);
  T(fbG, 0, 12, 'Reversible allosteric inhibition halts excess output!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Bottom half: Penicillin irreversible covalent block
  E('rect', { x: -328, y: 42, width: 656, height: 166, rx: 16, fill: 'rgba(239,68,68,0.08)', stroke: '#F87171', 'stroke-width': 2.5 }, fbG);
  T(fbG, 0, 72, 'MECHANISM-BASED (IRREVERSIBLE) INHIBITION', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cPen = chip(fbG, 'PENICILLIN', { size: 18, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, color: '#FFE45C' }); tr(cPen, -210, 128);
  const cTrp = chip(fbG, 'Bacterial Transpeptidase', { size: 17, fill: '#1E293B', stroke: '#F87171', sw: 2.5 }); tr(cTrp, 125, 128);
  arrow(fbG, -130, 128, -22, 128, { color: '#F87171', width: 4, head: 12 });
  T(fbG, -76, 114, 'COVALENT', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fbG, 0, 186, 'Blocks peptidoglycan cross-linking → bacteria lyse osmotically · Human cells spared!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ea') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ratemath') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('pathways') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('inhibit') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('feedback') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(metG, at('metab') + 0.06, end('metab') + 0.2, 780, 385);
  d.pop(eaG, at('ea') + 0.06, end('ea') + 0.2, 780, 385);
  d.pop(facG, at('factors') + 0.06, end('factors') + 0.2, 780, 385);
  d.pop(rateSteps, at('ratemath') + 0.06, end('ratemath') + 0.2, 780, 385);
  d.pop(pathG, at('pathways') + 0.06, end('pathways') + 0.2, 780, 385);
  d.pop(inhG, at('inhibit') + 0.06, end('inhibit') + 0.2, 780, 385);
  d.pop(fbG, at('feedback') + 0.06, end('feedback') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('metab') && t <= end('metab') + 0.3) {
      const f = wave(t, 2.4);
      anaM.forEach((m, i) => {
        const sp = lerp(52, 26, f);
        attr(m, 'cx', -175 + (i - 1) * sp); attr(m, 'cy', -20);
      });
      catM.forEach((m, i) => {
        const sp = lerp(26, 56, f);
        attr(m, 'cx', 175 + (i - 1) * sp); attr(m, 'cy', -20);
      });
    }
    if (t >= at('ea') && t <= end('ea') + 0.3) {
      const ph = ((t - at('ea')) % 4.0) / 4.0;
      const clampAmt = ph < 0.25 ? 0 : ph < 0.65 ? Math.sin(((ph - 0.25) / 0.40) * Math.PI) : 0;
      const jaw = lerp(42, 24, clampAmt);
      attr(enzBody, 'd', `M -245,-50 C -265,-8 -245,84 -175,84 C -105,84 -85,-8 -105,-50 L ${(-175 + jaw).toFixed(1)},-50 L ${(-175 + jaw * 0.6).toFixed(1)},12 L ${(-175 - jaw * 0.6).toFixed(1)},12 L ${(-175 - jaw).toFixed(1)},-50 Z`);
      let sy, sep;
      if (ph < 0.30) { sy = lerp(-84, -18, ease(ph / 0.30)); sep = 21; setText(fitState, 'Sucrose binds active site'); }
      else if (ph < 0.62) { sy = -18; sep = lerp(21, 27, (ph - 0.30) / 0.32); setText(fitState, 'Induced fit strains glycosidic bond'); }
      else { const u = (ph - 0.62) / 0.38; sy = lerp(-18, -86, ease(u)); sep = lerp(28, 66, ease(u)); setText(fitState, 'Products (glucose + fructose) released!'); }
      attr(subG1, 'cx', -175 - sep); attr(subG1, 'cy', sy);
      attr(subG2, 'cx', -175 + sep); attr(subG2, 'cy', sy);
      op(subBond, ph < 0.62 ? 1 : 0);
      attr(subBond, 'x1', -175 - sep + 15); attr(subBond, 'y1', sy); attr(subBond, 'x2', -175 + sep - 15); attr(subBond, 'y2', sy);
    }
    if (t >= at('factors') && t <= end('factors') + 0.3) {
      const p = wave(t, 2.8);
      attr(tDot, 'cx', lerp(-285, -88, p));
      attr(tDot, 'cy', p < 0.65 ? lerp(-34, -106, ease(p / 0.65)) : lerp(-106, -28, ease((p - 0.65) / 0.35)));
    }
    if (t >= at('ratemath') && t <= end('ratemath') + 0.3) {
      const st = 1 + 3 * P(t, at('ratemath') + 0.4, end('ratemath') - at('ratemath') - 1.2, linear);
      rateSteps.step(st);
    }
    if (t >= at('pathways') && t <= end('pathways') + 0.3) {
      const p = ((t - at('pathways')) % 2.2) / 2.2;
      attr(linDot, 'cx', lerp(-286, -58, p));
      tr(cycRing, 171, 106, 1, (t * 60) % 360);
    }
    if (t >= at('inhibit') && t <= end('inhibit') + 0.3) {
      const p1 = P(t, at('inhibit') + 0.2, 1.4, easeOut);
      const p2 = P(t, mid('inhibit', 0.45), 1.4, easeOut);
      cNo.setAttribute('stroke-dashoffset', (1 - p1).toFixed(3));
      cComp.style.opacity = clamp(p1 * 1.4).toFixed(3);
      cNon.setAttribute('stroke-dashoffset', (1 - p2).toFixed(3));
    }
    if (t >= at('feedback') && t <= end('feedback') + 0.4) {
      fbArc.setAttribute('stroke-dashoffset', (-t * 28).toFixed(1));
    }
  };
});
