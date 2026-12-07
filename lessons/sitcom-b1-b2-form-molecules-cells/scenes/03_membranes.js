/* Scene 3: B2.1 Fluid mosaic & transport (SL + HL).
   Covers Singer-Nicolson fluid mosaic bilayer (integral, peripheral, glycoproteins/glycolipids),
   passive transport (simple diffusion, facilitated GLUT/channels with Vmax, osmosis + aquaporins),
   active transport (cyanide Solute X 2.0->14.0 diagnostic + endo/exocytosis), [HL] Goldilocks fluidity
   (cis icefish -1.8°C + bidirectional cholesterol buffer), [HL] gated ion channels & CAMs,
   and [HL] Na+/K+-ATPase (3-2-1 NOKIA, 40 ATP -> 120 Na+ / 80 K+ / +40) + SGLT1 ORT cotransport. */
scene('membranes', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('niche'); d.who('atp'); d.who('nina');

  // Helper: draw a neat phospholipid column at x inside bilayer yTop..yBot
  const drawLipid = (parent, x, yTop, yBot, kink) => {
    const g = G(parent); tr(g, x, 0);
    const midY = (yTop + yBot) / 2;
    E('path', { d: `M-4,${yTop + 10} L-4,${midY - 4} M4,${yTop + 10} ${kink ? `L4,${(yTop + midY) / 2} L10,${midY - 4}` : `L4,${midY - 4}`}`, fill: 'none', stroke: '#F5B731', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    E('circle', { cx: 0, cy: yTop, r: 10, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 1.5 }, g);
    E('path', { d: `M-4,${yBot - 10} L-4,${midY + 4} M4,${yBot - 10} ${kink ? `L4,${(yBot + midY) / 2} L10,${midY + 4}` : `L4,${midY + 4}`}`, fill: 'none', stroke: '#F5B731', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    E('circle', { cx: 0, cy: yBot, r: 10, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 1.5 }, g);
    return g;
  };

  // 1. Showpiece: Fluid Mosaic Model ('mosaic')
  const mosG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, mosG);
  T(mosG, 0, -184, 'SINGER–NICOLSON FLUID MOSAIC MODEL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -146, width: 652, height: 84, rx: 10, fill: 'rgba(56,189,248,0.10)' }, mosG);
  T(mosG, -308, -120, 'Extracellular Fluid (aqueous)', { size: 15.5, weight: 800, fill: '#7DD3FC', font: FB });
  E('rect', { x: -326, y: 62, width: 652, height: 84, rx: 10, fill: 'rgba(245,183,49,0.08)' }, mosG);
  T(mosG, -308, 134, 'Cytoplasm (aqueous)', { size: 15.5, weight: 800, fill: '#FDE68A', font: FB });
  E('rect', { x: -326, y: -62, width: 652, height: 124, fill: 'rgba(245,183,49,0.12)', stroke: '#B45309', 'stroke-width': 1.5 }, mosG);

  const mCols = [];
  [-296, -264, -232, -200, -168, -42, -10, 22, 54, 180, 212, 244, 276, 304].forEach((x, idx) => {
    mCols.push({ el: drawLipid(mosG, x, -48, 48, idx % 3 === 1), x, idx });
  });
  // Integral transmembrane protein channel
  E('rect', { x: -142, y: -74, width: 32, height: 148, rx: 12, fill: '#6366F1', stroke: '#A5B4FC', 'stroke-width': 2.5 }, mosG);
  E('rect', { x: -96, y: -74, width: 32, height: 148, rx: 12, fill: '#6366F1', stroke: '#A5B4FC', 'stroke-width': 2.5 }, mosG);
  T(mosG, -103, -92, 'Integral protein', { size: 16, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  // Glycoprotein (integral + green sugar chain)
  E('rect', { x: 86, y: -72, width: 68, height: 144, rx: 18, fill: '#0D9488', stroke: '#5EEAD4', 'stroke-width': 2.5 }, mosG);
  E('path', { d: 'M120,-72 L120,-96 L138,-110 L120,-124', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5 }, mosG);
  [[120, -96], [138, -110], [120, -124]].forEach(([gx, gy]) => E('circle', { cx: gx, cy: gy, r: 6.5, fill: '#34D399' }, mosG));
  T(mosG, 212, -106, 'Glycoprotein\n(cell recognition)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 19, font: FB });
  // Peripheral protein on cytosolic surface
  E('ellipse', { cx: 242, cy: 84, rx: 66, ry: 22, fill: '#9333EA', stroke: '#D8B4FE', 'stroke-width': 2.5 }, mosG);
  T(mosG, 242, 90, 'Peripheral', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mosG, 0, 186, '**Fluid:** lateral lipid drift  ·  **Mosaic:** integral, peripheral & carbohydrate tags', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Passive Transport Three-Lane Panel ('passive')
  const pasG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, pasG);
  T(pasG, 0, -184, 'PASSIVE TRANSPORT: DOWN GRADIENT · ZERO ATP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lanes = [
    [-218, 'SIMPLE DIFFUSION', '#38BDF8', 'O₂, CO₂, N₂, steroids', 'Direct via lipid core', 'Linear rate vs [S]'],
    [0, 'FACILITATED', '#A78BFA', 'Glucose (GLUT), K⁺, Cl⁻', 'Specific channel/carrier', 'Plateaus at Vmax (0 ATP)'],
    [218, 'OSMOSIS', '#34D399', 'Water (H₂O)', 'Down water potential', 'Accelerated by aquaporins'],
  ];
  const pDots = [];
  lanes.forEach(([cx, title, col, ex, how, note], i) => {
    E('rect', { x: cx - 102, y: -146, width: 204, height: 326, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, pasG);
    T(pasG, cx, -114, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    // mini membrane band
    E('rect', { x: cx - 86, y: -38, width: 172, height: 68, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, pasG);
    if (i > 0) {
      E('rect', { x: cx - 28, y: -46, width: 18, height: 84, rx: 6, fill: col }, pasG);
      E('rect', { x: cx + 10, y: -46, width: 18, height: 84, rx: 6, fill: col }, pasG);
    }
    arrow(pasG, cx, -82, cx, 64, { color: col, width: 4 });
    const dot = E('circle', { cx, cy: -74, r: 9, fill: '#FFFFFF', stroke: col, 'stroke-width': 3 }, pasG);
    pDots.push({ dot, cx, i });
    T(pasG, cx, 98, ex, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(pasG, cx, 126, how, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(pasG, cx, 154, note, { size: 13.5, weight: 800, anchor: 'middle', fill: col, font: FB });
  });

  // 3. Active Transport Cyanide Proof & Bulk Vesicles ('active')
  const actG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, actG);
  T(actG, 0, -184, 'ACTIVE TRANSPORT (ATP) & BULK VESICLE TRANSPORT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Cyanide worked example
  E('rect', { x: -328, y: -146, width: 356, height: 332, rx: 16, fill: 'rgba(239,68,68,0.08)', stroke: '#F87171', 'stroke-width': 2.5 }, actG);
  T(actG, -150, -112, 'WORKED DIAGNOSTIC: SOLUTE X', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(actG, -150, -70, 'Outside: **2.0**  →  Inside: **14.0 mmol dm⁻³**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(actG, -150, -40, 'Moves UPHILL (against gradient!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F87171', font: FB });
  // Mini rate graph dropping to zero on cyanide
  E('path', { d: 'M-292,84 L-292,-12 M-292,84 L-18,84', stroke: '#CBD5E1', 'stroke-width': 2.5 }, actG);
  const cCurve = E('path', { d: 'M-292,6 L-154,6 L-138,80 L-22,80', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, actG);
  E('line', { x1: -154, y1: -10, x2: -154, y2: 84, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, actG);
  T(actG, -146, 20, '+ Cyanide\n(stops ATP)', { size: 14, weight: 800, fill: '#FCA5A5', lh: 18, font: FB });
  T(actG, -150, 122, 'Uptake drops to ZERO → **ATP required**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(actG, -150, 154, 'Conclusion: **ACTIVE TRANSPORT**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Endo & Exocytosis
  E('rect', { x: 46, y: -146, width: 282, height: 332, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, actG);
  T(actG, 187, -112, 'BULK VESICLES (ATP)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Endocytosis pinch
  E('path', { d: 'M78,-42 L152,-42 C164,-42 164,8 188,8 C212,8 212,-42 224,-42 L296,-42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, actG);
  const endoV = E('circle', { cx: 188, cy: -14, r: 16, fill: 'rgba(56,189,248,0.35)', stroke: '#7DD3FC', 'stroke-width': 3 }, actG);
  T(actG, 187, 36, '**Endocytosis:** pinches IN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  // Exocytosis fuse
  E('path', { d: 'M78,96 L154,96 C168,96 168,68 188,68 C208,68 208,96 222,96 L296,96', fill: 'none', stroke: '#34D399', 'stroke-width': 5 }, actG);
  const exoV = E('circle', { cx: 188, cy: 118, r: 15, fill: 'rgba(52,211,153,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, actG);
  T(actG, 187, 158, '**Exocytosis:** fuses OUT (insulin)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. [HL] Membrane Fluidity & Cholesterol Buffer ('fluidity')
  const fluG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, fluG);
  T(fluG, 0, -184, '[HL] FLUIDITY: CIS-KINKS & CHOLESTEROL BUFFER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Cold-water icefish cis-kinks vs saturated
  E('rect', { x: -328, y: -146, width: 314, height: 332, rx: 16, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fluG);
  T(fluG, -171, -112, 'FATTY-ACID TAILS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fluG, -171, -72, '**Cis-unsaturated** (kinked)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fluG, -171, -44, 'Prevents tight packing → **MORE fluid**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  E('rect', { x: -304, y: -20, width: 266, height: 68, rx: 12, fill: 'rgba(14,165,233,0.18)', stroke: '#7DD3FC', 'stroke-width': 2 }, fluG);
  T(fluG, -171, 8, 'Antarctic icefish (−1.8 °C)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fluG, -171, 34, 'Rich in omega-3 cis tails!', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(fluG, -171, 92, '**Saturated** (straight tails)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(fluG, -171, 120, 'Tight hydrophobic packing → **LESS fluid**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  T(fluG, -171, 152, '(useful at high temperatures)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: Cholesterol bidirectional buffer
  E('rect', { x: 14, y: -146, width: 314, height: 332, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, fluG);
  T(fluG, 171, -112, 'CHOLESTEROL (ANIMALS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chHigh = G(fluG); tr(chHigh, 171, -34);
  E('rect', { x: -136, y: -48, width: 272, height: 96, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2 }, chHigh);
  T(chHigh, 0, -18, 'AT HIGH TEMPERATURE:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(chHigh, 0, 10, 'Rigid steroid rings restrict', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chHigh, 0, 32, 'lipid movement (**reduces** fluidity)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const chLow = G(fluG); tr(chLow, 171, 88);
  E('rect', { x: -136, y: -48, width: 272, height: 96, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, chLow);
  T(chLow, 0, -18, 'AT LOW TEMPERATURE:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(chLow, 0, 10, 'Wedges block tight packing', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(chLow, 0, 32, '(**maintains** fluidity, no freezing)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. [HL] Gated Ion Channels & CAMs ('gates')
  const gatG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, gatG);
  T(gatG, 0, -184, '[HL] GATED ION CHANNELS & CELL ADHESION (CAMs)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gRows = [
    ['VOLTAGE-GATED', 'Na⁺ & K⁺ channels open on membrane potential change (action potentials)', '#38BDF8'],
    ['LIGAND-GATED', 'Nicotinic acetylcholine receptor opens when neurotransmitter binds', '#A78BFA'],
    ['CAMs (TISSUES)', 'Cadherins & integrins anchor cells to neighbours/ECM (loss → metastasis)', '#34D399'],
  ];
  const gCards = gRows.map(([tag, desc, col], i) => {
    const r = G(gatG); tr(r, 0, -92 + i * 116);
    E('rect', { x: -326, y: -44, width: 652, height: 94, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -310, y: -26, width: 178, height: 52, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -221, 7, tag, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    const wrapL = ibbioWrap(desc, 18.5, 420, FB, 700);
    wrapL.forEach((ln, k) => T(r, -114, -8 + k * 26, ln, { size: 18.5, weight: 700, fill: '#F8FAFC', font: FB }));
    return r;
  });

  // 6. [HL] Na+/K+-ATPase (3-2-1 NOKIA) + SGLT1 Cotransport ('nakpump')
  const nakG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, nakG);
  T(nakG, 0, -184, '[HL] 3-2-1 NOKIA: Na⁺/K⁺-ATPase & SGLT1 COTRANSPORT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Na+/K+ pump
  E('rect', { x: -328, y: -146, width: 344, height: 332, rx: 16, fill: 'rgba(239,68,68,0.09)', stroke: '#F87171', 'stroke-width': 2.5 }, nakG);
  T(nakG, -156, -114, 'PRIMARY ACTIVE PUMP', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const aNa = arrow(nakG, -206, 56, -206, -90, { color: '#FF6B6B', width: 5.5 });
  const aK = arrow(nakG, -106, -90, -106, 56, { color: '#38BDF8', width: 5.5 });
  E('rect', { x: -244, y: -54, width: 176, height: 82, rx: 16, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, nakG);
  T(nakG, -156, -18, 'Na⁺/K⁺-ATPase', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nakG, -156, 10, '1 ATP → ADP + Pᵢ', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(nakG, -264, -74, '3 Na⁺\nOUT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 18 });
  T(nakG, -48, 38, '2 K⁺\nIN', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 18 });
  E('rect', { x: -312, y: 74, width: 312, height: 96, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#FFE45C', 'stroke-width': 2 }, nakG);
  T(nakG, -156, 100, 'Worked (40 ATP):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nakG, -156, 126, '**120 Na⁺ OUT** · **80 K⁺ IN**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(nakG, -156, 152, 'Net **+40** charge out (electrogenic)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FCA5A5', font: FB });

  // Right: SGLT1 + WHO ORT
  E('rect', { x: 32, y: -146, width: 296, height: 332, rx: 16, fill: 'rgba(52,211,153,0.09)', stroke: '#34D399', 'stroke-width': 2.5 }, nakG);
  T(nakG, 180, -114, 'SECONDARY ACTIVE: SGLT1', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(nakG, 150, -84, 150, 62, { color: '#FFE45C', width: 5 });
  arrow(nakG, 210, -84, 210, 62, { color: '#56D69B', width: 5 });
  E('rect', { x: 112, y: -44, width: 136, height: 76, rx: 16, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, nakG);
  T(nakG, 180, -8, 'SGLT1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nakG, 180, 18, 'Cotransporter', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(nakG, 82, -74, 'Na⁺\ndown', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 17 });
  T(nakG, 274, -74, 'Glucose\nUPHILL', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 17 });
  T(nakG, 180, 96, '**WHO Oral Rehydration:**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(nakG, 180, 124, 'NaCl + glucose drives SGLT1', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(nakG, 180, 150, '→ H₂O follows via **aquaporins**!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#38BDF8', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('passive') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('active') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('fluidity') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gates') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('nakpump') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(mosG, at('mosaic') + 0.06, end('mosaic') + 0.2, 780, 385);
  d.pop(pasG, at('passive') + 0.06, end('passive') + 0.2, 780, 385);
  d.pop(actG, at('active') + 0.06, end('active') + 0.2, 780, 385);
  d.pop(fluG, at('fluidity') + 0.06, end('fluidity') + 0.2, 780, 385);
  d.pop(gatG, at('gates') + 0.06, end('gates') + 0.2, 780, 385);
  d.pop(nakG, at('nakpump') + 0.06, end('nakpump') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mosaic') && t <= end('mosaic') + 0.3) {
      mCols.forEach(({ el, x, idx }) => tr(el, x, Math.sin(t * 2.4 + idx * 0.7) * 3.5));
    }
    if (t >= at('passive') && t <= end('passive') + 0.3) {
      pDots.forEach(({ dot, i }) => {
        const p = ((t * 0.55 + i * 0.33) % 1);
        attr(dot, 'cy', lerp(-76, 56, p));
      });
    }
    if (t >= at('active') && t <= end('active') + 0.3) {
      const p = (t * 0.6) % 1;
      attr(endoV, 'cy', lerp(-40, 8, p));
      attr(exoV, 'cy', lerp(128, 82, p));
    }
    if (t >= at('gates') && t <= end('gates') + 0.3) {
      gCards.forEach((el, i) => op(el, P(t, at('gates') + 0.15 + i * 0.8, 0.45, easeOut)));
    }
    if (t >= at('nakpump') && t <= end('nakpump') + 0.4) {
      aNa.set(0.3 + 0.7 * wave(t, 1.4));
      aK.set(0.3 + 0.7 * wave(t, 1.4, 0.5));
    }
  };
});
