/* Scene 3: D3.2 Inheritance, pedigrees & chi-squared (SL + HL).
   Covers monohybrid Aa x Aa (1:2:1 / 3:1) & test cross, ABO blood groups (multiple alleles + codominance,
   I^A i x I^B i -> 1 AB : 1 A : 1 B : 1 O), X-linked recessive haemophilia (hemizygous males, X/Y superscripts),
   animated 3-generation autosomal recessive pedigree solver, discontinuous vs polygenic continuous variation,
   [HL] prophase I chiasma crossing over & autosomal linkage, [HL] Drosophila chi-squared table (N=400, chi2=196.16 > 7.815),
   and [HL] recombination frequency (60/400 = 15%). */
scene('genetics', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('codon'); d.who('nina'); d.who('dr_ho'); d.who('niche');

  // Helper to build a crisp 2x2 Punnett grid centered around (ox, oy)
  const makePunnett = (parent, ox, oy, topL, sideL, cells, szOverride, fontSz) => {
    const g = G(parent); tr(g, ox, oy);
    const sz = szOverride || 68, fsz = fontSz || 18;
    topL.forEach((lbl, c) => T(g, (c - 0.5) * sz, -sz - 12, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' }));
    sideL.forEach((lbl, r) => T(g, -sz - 14, (r - 0.5) * sz + 7, lbl, { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' }));
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const [txt, fill, col] = cells[r * 2 + c];
      E('rect', { x: (c - 1) * sz, y: (r - 1) * sz, width: sz, height: sz, rx: 6, fill, stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
      T(g, (c - 0.5) * sz, (r - 0.5) * sz + (txt.includes('\n') ? -4 : 7), txt, { size: fsz, weight: 800, anchor: 'middle', fill: col || '#FFFFFF', lh: fsz * 1.25 });
    }
    return g;
  };

  // 1. Monohybrid Cross & Test Cross ('mendel')
  const menG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, menG);
  T(menG, 0, -184, 'MENDELIAN MONOHYBRID & TEST CROSS (SL)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -148, width: 314, height: 300, rx: 16, fill: 'rgba(167,139,250,0.09)', stroke: '#A78BFA', 'stroke-width': 2.5 }, menG);
  T(menG, -171, -118, 'MONOHYBRID: Aa × Aa', { size: 18.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  makePunnett(menG, -155, 6, ['A', 'a'], ['A', 'a'], [
    ['AA', 'rgba(52,211,153,0.3)', '#56D69B'],
    ['Aa', 'rgba(56,189,248,0.25)', '#7DD3FC'],
    ['Aa', 'rgba(56,189,248,0.25)', '#7DD3FC'],
    ['aa', 'rgba(245,158,11,0.3)', '#FDE68A'],
  ]);
  T(menG, -171, 108, 'Genotypic: **1 AA : 2 Aa : 1 aa**', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(menG, -171, 134, 'Phenotypic: **3 Dominant : 1 Recessive**', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -148, width: 314, height: 300, rx: 16, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, menG);
  T(menG, 171, -118, 'TEST CROSS: A_ × aa', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  makePunnett(menG, 187, 6, ['A', 'a'], ['a', 'a'], [
    ['Aa', 'rgba(56,189,248,0.25)', '#7DD3FC'],
    ['aa', 'rgba(245,158,11,0.3)', '#FDE68A'],
    ['Aa', 'rgba(56,189,248,0.25)', '#7DD3FC'],
    ['aa', 'rgba(245,158,11,0.3)', '#FDE68A'],
  ]);
  T(menG, 171, 108, 'Any **aa** offspring (**1 : 1** ratio)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDE68A', font: FB });
  T(menG, 171, 134, 'proves unknown parent is **Aa**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(menG, 0, 192, 'Gene sits at a **locus** · Alternative forms are **alleles** (homozygous vs heterozygous)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. ABO Blood Groups Worked Cross ('abo')
  const aboG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, aboG);
  T(aboG, 0, -184, 'ABO BLOOD GROUPS: CODOMINANCE & MULTIPLE ALLELES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Summary mini-table
  E('rect', { x: -328, y: -146, width: 318, height: 292, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, aboG);
  T(aboG, -169, -114, '3 ALLELES: Iᴬ, Iᴮ, i', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const aboRows = [
    ['Group A', 'IᴬIᴬ or Iᴬi', 'A antigen', '#34D399'],
    ['Group B', 'IᴮIᴮ or Iᴮi', 'B antigen', '#38BDF8'],
    ['Group AB', 'IᴬIᴮ (codom.)', 'Both A & B', '#FFE45C'],
    ['Group O', 'i i (recessive)', 'Neither', '#FCA5A5'],
  ];
  aboRows.forEach(([grp, gen, ant, col], i) => {
    const yy = -74 + i * 52;
    E('rect', { x: -312, y: yy - 20, width: 286, height: 42, rx: 8, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 1.5 }, aboG);
    T(aboG, -300, yy + 6, grp, { size: 15.5, weight: 800, fill: col });
    T(aboG, -206, yy + 6, gen, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    T(aboG, -36, yy + 6, ant, { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // Right: Worked Cross I^A i x I^B i
  E('rect', { x: 10, y: -146, width: 318, height: 292, rx: 16, fill: 'rgba(245,183,49,0.09)', stroke: '#F5B731', 'stroke-width': 2.5 }, aboG);
  T(aboG, 169, -114, 'WORKED: Iᴬi × Iᴮi', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  makePunnett(aboG, 188, 6, ['Iᴮ', 'i'], ['Iᴬ', 'i'], [
    ['IᴬIᴮ\n(AB)', 'rgba(245,183,49,0.32)', '#FFE45C'],
    ['Iᴬi\n(A)', 'rgba(52,211,153,0.28)', '#56D69B'],
    ['Iᴮi\n(B)', 'rgba(56,189,248,0.28)', '#7DD3FC'],
    ['ii\n(O)', 'rgba(239,68,68,0.28)', '#FCA5A5'],
  ], 72, 16);
  T(aboG, 169, 108, 'Ratio: **1 AB : 1 A : 1 B : 1 O**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(aboG, 169, 132, '(25% probability of each group)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(aboG, 0, 190, 'Codominance: BOTH **Iᴬ** and **Iᴮ** fully expressed together in AB!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Sex-Linked Recessive Haemophilia ('sexlink')
  const sxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, sxG);
  T(sxG, 0, -184, 'X-LINKED RECESSIVE: HAEMOPHILIA (Xᴴ / Xʰ)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  makePunnett(sxG, -162, -4, ['Xᴴ', 'Y'], ['Xᴴ', 'Xʰ'], [
    ['XᴴXᴴ', 'rgba(52,211,153,0.25)', '#56D69B'],
    ['XᴴY', 'rgba(52,211,153,0.25)', '#56D69B'],
    ['XᴴXʰ', 'rgba(245,183,49,0.28)', '#FFE45C'],
    ['XʰY', 'rgba(239,68,68,0.36)', '#FCA5A5'],
  ]);
  T(sxG, -178, -118, 'CARRIER (XᴴXʰ) × NORMAL (XᴴY)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(sxG, -178, 102, '**25%** of all children = XʰY son', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(sxG, -178, 128, '**50%** of sons are affected!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 18, y: -142, width: 310, height: 286, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#F06A8A', 'stroke-width': 2.5 }, sxG);
  T(sxG, 173, -108, 'DIAGNOSTIC RULES', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(sxG, 173, -64, '• Males (**XY**) are **hemizygous**\n  (1 Xʰ expresses disorder)\n• Affected father (**XʰY**):\n  **0%** of sons · **100%** daughters\n  are obligate carriers!\n• Affected mother (**XʰXʰ**):\n  **100%** of sons affected!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(sxG, 0, 190, 'IB EXAM RULE: Always write **X** and **Y** chromosomes with superscripts!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 1: Animated 3-Generation Pedigree Deduction ('pedigree')
  const pedG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, pedG);
  T(pedG, 0, -190, 'PEDIGREE CHART DEDUCTION: TRIO CLUES (SL)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left pedigree tree (matching guide.ts!)
  E('rect', { x: -328, y: -158, width: 358, height: 320, rx: 16, fill: 'rgba(15,23,42,0.86)', stroke: '#64748B', 'stroke-width': 2 }, pedG);
  T(pedG, -310, -108, 'I', { size: 16, weight: 800, fill: '#94A3B8' });
  T(pedG, -310, -14, 'II', { size: 16, weight: 800, fill: '#94A3B8' });
  T(pedG, -310, 82, 'III', { size: 16, weight: 800, fill: '#94A3B8' });

  // Gen I: I-1 male unaffected (Aa), I-2 female affected (aa)
  E('rect', { x: -245, y: -128, width: 28, height: 28, fill: '#0F172A', stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -217, y1: -114, x2: -156, y2: -114, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('circle', { cx: -142, cy: -114, r: 14, fill: '#F8FAFC', stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  T(pedG, -231, -135, 'I-1 (Aa)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(pedG, -142, -135, 'I-2 (aa)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });

  // Connector I -> II
  E('line', { x1: -186, y1: -114, x2: -186, y2: -62, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -240, y1: -62, x2: -124, y2: -62, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -240, y1: -62, x2: -240, y2: -36, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -124, y1: -62, x2: -124, y2: -36, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);

  // Gen II: II-1 female affected (aa), II-2 male unaffected (Aa), II-3 female unaffected (Aa)
  E('circle', { cx: -240, cy: -22, r: 14, fill: '#F8FAFC', stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  const pII2 = E('rect', { x: -138, y: -36, width: 28, height: 28, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3.5 }, pedG);
  E('line', { x1: -110, y1: -22, x2: -46, y2: -22, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  const pII3 = E('circle', { cx: -32, cy: -22, r: 14, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3.5 }, pedG);
  T(pedG, -240, 8, 'II-1 (aa)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(pedG, -124, -44, 'II-2 (Aa)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pedG, -32, -44, 'II-3 (Aa)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Connector II -> III
  E('line', { x1: -78, y1: -22, x2: -78, y2: 34, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -134, y1: 34, x2: -24, y2: 34, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -134, y1: 34, x2: -134, y2: 60, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  E('line', { x1: -24, y1: 34, x2: -24, y2: 60, stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);

  // Gen III: III-1 male unaffected (A_), III-2 female affected (aa)
  E('rect', { x: -148, y: 60, width: 28, height: 28, fill: '#0F172A', stroke: '#F8FAFC', 'stroke-width': 2.5 }, pedG);
  const pIII2 = E('circle', { cx: -24, cy: 74, r: 15, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 3.5 }, pedG);
  T(pedG, -134, 108, 'III-1 (A_)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(pedG, -24, 108, 'III-2 (aa)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const pedHalo = E('rect', { x: -162, y: -56, width: 170, height: 180, rx: 14, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, pedG);
  T(pedG, -150, 146, 'Square = Male · Circle = Female · Shaded = Affected', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: 3 deduction rules
  E('rect', { x: 42, y: -158, width: 288, height: 320, rx: 16, fill: 'rgba(52,211,153,0.09)', stroke: '#34D399', 'stroke-width': 2.5 }, pedG);
  T(pedG, 186, -124, '3 PEDIGREE RULES', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pedG, 186, -80, '1. Two **unaffected** parents\n   → affected child:\n   MUST be **RECESSIVE**!\n\n2. Two **affected** parents\n   → unaffected child:\n   MUST be **DOMINANT**!\n\n3. **Affected daughter** III-2\n   + **unaffected dad** II-2:\n   rules out X-linked →\n   **AUTOSOMAL RECESSIVE**!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(pedG, 0, 198, 'Also rules out X-linked recessive: affected mother with unaffected son!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. Discontinuous vs Polygenic Continuous Variation ('polygenic')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, polG);
  T(polG, 0, -184, 'SINGLE-GENE vs POLYGENIC INHERITANCE (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Discrete bars (ABO)
  E('rect', { x: -328, y: -144, width: 312, height: 288, rx: 16, fill: 'rgba(245,158,11,0.09)', stroke: '#F59E0B', 'stroke-width': 2.5 }, polG);
  T(polG, -172, -112, 'DISCONTINUOUS (1 GENE)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  [[45, 'A', 100], [105, 'B', 72], [165, 'AB', 44], [225, 'O', 118]].forEach(([dx, lbl, bh]) => {
    E('rect', { x: -312 + dx, y: 66 - bh, width: 38, height: bh, rx: 5, fill: '#F59E0B' }, polG);
    T(polG, -312 + dx + 19, 88, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('line', { x1: -292, y1: 66, x2: -48, y2: 66, stroke: '#94A3B8', 'stroke-width': 2.5 }, polG);
  T(polG, -172, 122, 'Discrete categories (e.g. ABO)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Bell curve (Polygenic)
  E('rect', { x: 16, y: -144, width: 312, height: 288, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, polG);
  T(polG, 172, -112, 'CONTINUOUS (POLYGENIC)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const bellP = E('path', { d: 'M48,66 Q106,62 134,-20 Q172,-104 210,-20 Q238,62 296,66 Z', fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 4 }, polG);
  E('line', { x1: 42, y1: 66, x2: 302, y2: 66, stroke: '#94A3B8', 'stroke-width': 2.5 }, polG);
  T(polG, 172, 92, 'Skin pigment · Height · Wheat kernel', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(polG, 172, 122, '≥2 **additive** genes + **environment**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(polG, 0, 188, 'Environmental factors (UV light, nutrition, soil pH) smooth bell curves!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. [HL] Autosomal Linkage & Prophase I Chiasma ('linked')
  const lnkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, lnkG);
  T(lnkG, 0, -184, '[HL] AUTOSOMAL LINKAGE & PROPHASE I CHIASMA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Crossing over chromatids
  E('rect', { x: -328, y: -146, width: 312, height: 294, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lnkG);
  T(lnkG, -172, -114, 'CHIASMA CROSSING OVER', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Outer blue, inner crossed blue/orange, outer orange
  E('line', { x1: -242, y1: -86, x2: -242, y2: 88, stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  E('line', { x1: -206, y1: -86, x2: -206, y2: 2, stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  E('line', { x1: -206, y1: 2, x2: -138, y2: 88, stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  E('line', { x1: -138, y1: -86, x2: -138, y2: 2, stroke: '#FB923C', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  E('line', { x1: -138, y1: 2, x2: -206, y2: 88, stroke: '#FB923C', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  E('line', { x1: -102, y1: -86, x2: -102, y2: 88, stroke: '#FB923C', 'stroke-width': 11, 'stroke-linecap': 'round' }, lnkG);
  const chiGlow = E('circle', { cx: -172, cy: 45, r: 22, fill: glow('#FFE45C') }, lnkG);
  // Allele labels
  [[-264, -66, 'A', '#7DD3FC'], [-192, -66, 'A', '#7DD3FC'], [-152, -66, 'a', '#FDBA74'], [-80, -66, 'a', '#FDBA74'],
   [-264, 72, 'B', '#7DD3FC'], [-222, 72, 'b', '#FDBA74'], [-120, 72, 'B', '#7DD3FC'], [-80, 72, 'b', '#FDBA74']].forEach(([ax, ay, t, col]) => {
    T(lnkG, ax, ay, t, { size: 18, weight: 800, anchor: 'middle', fill: col });
  });
  T(lnkG, -172, 128, 'Non-sister chromatids exchange!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Unlinked vs Linked outcomes
  E('rect', { x: 14, y: -146, width: 314, height: 294, rx: 16, fill: 'rgba(167,139,250,0.10)', stroke: '#A78BFA', 'stroke-width': 2.5 }, lnkG);
  T(lnkG, 171, -114, 'GAMETE & RATIO COMPARISON', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: 32, y: -90, width: 278, height: 68, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#94A3B8', 'stroke-width': 2 }, lnkG);
  T(lnkG, 171, -64, 'UNLINKED (different chromosomes)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(lnkG, 171, -38, 'AaBb × AaBb → **9 : 3 : 3 : 1** · Test **1:1:1:1**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 32, y: -8, width: 278, height: 64, rx: 10, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 2 }, lnkG);
  T(lnkG, 171, 18, 'LINKED PARENTAL (abundant)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lnkG, 171, 44, 'AB  and  ab  (cis notation: AB / ab)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 32, y: 70, width: 278, height: 64, rx: 10, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 2 }, lnkG);
  T(lnkG, 171, 96, 'RECOMBINANTS (rarer, crossover)', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(lnkG, 171, 122, 'Ab  and  aB  (only via prophase I chiasma)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lnkG, 0, 190, 'Linked test cross AB/ab × ab/ab deviates sharply from 1 : 1 : 1 : 1!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 7. SHOWPIECE 2: [HL] Drosophila Chi-Squared Table ('chimodel')
  const chiG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, chiG);
  T(chiG, 0, -190, '[HL] CHI-SQUARED TEST: DROSOPHILA (N = 400)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chiG, 0, -158, 'H₀: Unlinked 1 : 1 : 1 : 1 (E = 400 ÷ 4 = 100 each)   ·   χ² = Σ (O − E)² / E', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Table header
  E('rect', { x: -330, y: -136, width: 660, height: 34, rx: 8, fill: 'rgba(245,183,49,0.2)' }, chiG);
  [[-225, 'Phenotype'], [-70, 'O'], [15, 'E'], [115, '(O − E)²'], [245, '(O − E)² / E']].forEach(([cx, lbl]) => {
    T(chiG, cx, -113, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  const chiRows = [
    ['Grey long (P)', '168', '100', '4,624', '46.24', '#56D69B'],
    ['Black vestigial (P)', '172', '100', '5,184', '51.84', '#56D69B'],
    ['Grey vestigial (R)', '32', '100', '4,624', '46.24', '#FDBA74'],
    ['Black long (R)', '28', '100', '5,184', '51.84', '#FDBA74'],
  ].map((row, i) => {
    const rg = G(chiG), yy = -76 + i * 44;
    E('rect', { x: -330, y: yy - 20, width: 660, height: 38, rx: 6, fill: i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)' }, rg);
    T(rg, -318, yy + 6, row[0], { size: 15.5, weight: 800, fill: row[5], font: FB });
    T(rg, -70, yy + 6, row[1], { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, 15, yy + 6, row[2], { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(rg, 115, yy + 6, row[3], { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(rg, 245, yy + 6, row[4], { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return rg;
  });

  // Total & Decision Box
  const chiDec = G(chiG);
  E('rect', { x: -330, y: 94, width: 660, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, chiDec);
  T(chiDec, 0, 128, 'Σ χ² = **196.16**   |   df = n − 1 = **3**   |   χ²_crit (p = 0.05) = **7.815**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(chiDec, 0, 160, '196.16 > 7.815 (p < 0.05) → **REJECT H₀** (significant evidence of linkage)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#56D69B', font: FB });
  T(chiDec, 0, 188, 'IB RULE: NEVER say χ² "proves" linkage — state "reject H₀ at p = 0.05"!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 8. [HL] Recombination Frequency ('rfmath')
  const rfG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, rfG);
  T(rfG, 0, -172, '[HL] RECOMBINATION FREQUENCY (RF)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rfEq = chip(rfG, 'RF = (Recombinants ÷ Total Offspring) × 100%', { size: 20, fill: '#0F2922', stroke: '#34D399', sw: 3, color: '#56D69B' });
  tr(rfEq, 0, -108);
  T(rfG, 0, -40, 'Two rarest classes = **32 + 28 = 60** recombinants (out of 400)', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDBA74', font: FB });
  T(rfG, 0, 10, 'RF = (60 ÷ 400) × 100% = **15%**  (≈ 15 map units)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const mRF = meter(rfG, { w: 520, h: 32, color: '#FB923C', label: '0% (complete linkage) → 50% cap (independent assortment)', labelSize: 16 });
  tr(mRF, -260, 72);
  T(rfG, 0, 166, 'Greater distance between loci → higher chiasma chance → higher RF (max 50%)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  d.shot(0, { set: 'room', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('abo') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sexlink') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pedigree') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('polygenic') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('linked') - 0.05, { conf: 'codon', cast: { codon: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('chimodel') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rfmath') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(menG, at('mendel') + 0.06, end('mendel') + 0.2, 780, 385);
  d.pop(aboG, at('abo') + 0.06, end('abo') + 0.2, 780, 385);
  d.pop(sxG, at('sexlink') + 0.06, end('sexlink') + 0.2, 780, 385);
  d.pop(pedG, at('pedigree') + 0.06, end('pedigree') + 0.2, 780, 385);
  d.pop(polG, at('polygenic') + 0.06, end('polygenic') + 0.2, 780, 385);
  d.pop(lnkG, at('linked') + 0.06, end('linked') + 0.2, 780, 385);
  d.pop(chiG, at('chimodel') + 0.06, end('chimodel') + 0.2, 780, 385);
  d.pop(rfG, at('rfmath') + 0.06, end('rfmath') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pedigree') && t <= end('pedigree') + 0.3) {
      const pulse = 0.55 + 0.45 * wave(t, 1.2);
      pedHalo.style.opacity = pulse.toFixed(3);
      pII2.setAttribute('stroke-width', (3 + pulse * 2).toFixed(1));
      pII3.setAttribute('stroke-width', (3 + pulse * 2).toFixed(1));
      pIII2.setAttribute('stroke-width', (3 + pulse * 2).toFixed(1));
    }
    if (t >= at('linked') && t <= end('linked') + 0.3) {
      tr(chiGlow, -172, 45, 0.8 + 0.35 * wave(t, 1.0));
    }
    if (t >= at('chimodel') && t <= end('chimodel') + 0.3) {
      chiRows.forEach((rg, i) => op(rg, P(t, at('chimodel') + 0.2 + i * 0.45, 0.35, easeOut)));
      op(chiDec, P(t, mid('chimodel', 0.45), 0.4, pop));
    }
    if (t >= at('rfmath') && t <= end('rfmath') + 0.4) {
      mRF.set(0.30 * P(t, at('rfmath') + 0.25, 1.1, easeOut)); // 15% out of 50% cap = 30% bar width
    }
  };
});
