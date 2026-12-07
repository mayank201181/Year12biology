/* Scene 2: A1.2 Nucleic acids & DNA proof (SL + HL).
   Covers nucleotide monomer & phosphodiester condensation bond, DNA vs RNA, purine-pyrimidine 2.0 nm
   pairing (A=T 2 H-bonds, C≡G 3 H-bonds, 4^n, universal code), [HL] antiparallel 5'->3' worked example,
   [HL] Chargaff 400 bp / 22% A worked example (1,024 H-bonds), [HL] Hershey-Chase (1952) 35S vs 32P,
   and [HL] eukaryotic nucleosomes (146-147 bp, 8-histone octamer + H1 linker). */
scene('nucleic', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('codon'); d.who('nina'); d.who('dr_ho');

  // 1. Nucleotide Monomer + Phosphodiester Bond ('monomer')
  const monoG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, monoG);
  T(monoG, 0, -178, 'NUCLEOTIDE MONOMER & PHOSPHODIESTER BOND', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawNuc = (parent, yOff, baseTxt) => {
    const g = G(parent); tr(g, -40, yOff);
    // 5' Phosphate
    E('circle', { cx: -128, cy: -42, r: 24, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 2.5 }, g);
    T(g, -128, -35, 'P⁻', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, -178, -36, "5'", { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
    E('line', { x1: -104, y1: -36, x2: -62, y2: -22, stroke: '#F8FAFC', 'stroke-width': 4 }, g);
    // Pentose pentagon
    E('polygon', { points: '0,-46 56,-8 36,48 -36,48 -56,-8', fill: 'rgba(139,92,246,0.28)', stroke: '#A78BFA', 'stroke-width': 4 }, g);
    T(g, 0, 8, 'Pentose', { size: 17, weight: 800, anchor: 'middle', fill: '#EDE9FE' });
    T(g, -36, 38, "3'", { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 42, -8, "1'", { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    // Base rectangle
    E('line', { x1: 56, y1: -8, x2: 102, y2: -8, stroke: '#F8FAFC', 'stroke-width': 4 }, g);
    E('rect', { x: 102, y: -32, width: 138, height: 48, rx: 10, fill: 'rgba(52,211,153,0.22)', stroke: '#34D399', 'stroke-width': 3 }, g);
    T(g, 171, -1, baseTxt, { size: 19, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
    return g;
  };
  drawNuc(monoG, -86, 'Base (A/T/C/G)');
  const nuc2 = drawNuc(monoG, 88, 'Next Base');
  const pdBond = E('path', { d: 'M-76,-38 L-76,6 L-168,6 L-168,46', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, monoG);
  const pdTag = chip(monoG, 'PHOSPHODIESTER (3′-OH → 5′-P)', { size: 16, fill: '#451A03', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(pdTag, 118, 4);
  T(monoG, 0, 194, 'Condensation joins covalent sugar–phosphate backbone (releases H₂O)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. DNA vs RNA comparison ('dnarna')
  const cmpG = ibbioCompare(d.fg,
    { title: 'DNA (Long-term storage)', col: '#38BDF8',
      body: '• **Deoxyribose** (H on C2′ — stable)\n• Bases: **A, T, C, G**\n• **Double-stranded** antiparallel helix\n• Hereditary blueprint' },
    { title: 'RNA (Gene expression)', col: '#A78BFA',
      body: '• **Ribose** (reactive –OH on C2′)\n• Bases: **A, U (uracil), C, G**\n• Typically **single-stranded**\n• mRNA, tRNA, rRNA, **ribozymes**' },
    { w: 720 });

  // 3. Showpiece: Antiparallel Base Pairing ~2.0 nm ('pairing')
  const pairG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, pairG);
  T(pairG, 0, -184, 'PURINE + PYRIMIDINE = UNIFORM ~2.0 nm WIDTH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Backbones
  E('line', { x1: -230, y1: -125, x2: -230, y2: 105, stroke: '#818CF8', 'stroke-width': 9, 'stroke-linecap': 'round' }, pairG);
  E('line', { x1: 230, y1: -125, x2: 230, y2: 105, stroke: '#2DD4BF', 'stroke-width': 9, 'stroke-linecap': 'round' }, pairG);
  T(pairG, -264, -118, "5'", { size: 24, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(pairG, -264, 112, "3'", { size: 24, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(pairG, 264, -118, "3'", { size: 24, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(pairG, 264, 112, "5'", { size: 24, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Row 1: A (2 rings) = 2 H-bonds = T (1 ring)
  E('rect', { x: -214, y: -96, width: 158, height: 50, rx: 10, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, pairG);
  T(pairG, -135, -64, 'A · Purine (2)', { size: 20, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  const atH = G(pairG);
  [-78, -64].forEach(y => E('line', { x1: -48, y1: y, x2: 72, y2: y, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, atH));
  T(pairG, 12, -92, '2 H-bonds', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 80, y: -96, width: 134, height: 50, rx: 10, fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 3 }, pairG);
  T(pairG, 147, -64, 'T · Pyr (1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FECACA' });
  // Row 2: C (1 ring) ≡ 3 H-bonds ≡ G (2 rings)
  E('rect', { x: -214, y: 14, width: 134, height: 50, rx: 10, fill: '#78350F', stroke: '#FBBF24', 'stroke-width': 3 }, pairG);
  T(pairG, -147, 46, 'C · Pyr (1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  const cgH = G(pairG);
  [26, 39, 52].forEach(y => E('line', { x1: -72, y1: y, x2: 48, y2: y, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, cgH));
  T(pairG, -12, 10, '3 H-bonds', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 56, y: 14, width: 158, height: 50, rx: 10, fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, pairG);
  T(pairG, 135, 46, 'G · Purine (2)', { size: 20, weight: 800, anchor: 'middle', fill: '#DBEAFE' });
  // Width arrow + footer
  T(pairG, 0, -142, '◄───────────── ~2.0 nm constant diameter ─────────────►', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(pairG, 0, 152, '**PURE As Gold** (A, G = 2 rings)  ·  **CUT the PY** (C, U, T = 1 ring)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(pairG, 0, 188, '4ⁿ possible sequences + **universal genetic code** → common ancestry!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. [HL] Worked Example: Antiparallel 5'->3' Complement ('anti')
  const antiG = ibbioSteps(d.fg, "[HL] ANTIPARALLEL 5' → 3' WORKED EXAMPLE", [
    ['GIVEN', "Original strand: **5'-ATGCAAGT-3'**"],
    ['STEP 1', "Align antiparallel: **3'-TACGTTCA-5'**"],
    ['STEP 2', "Reverse 5' to 3': **5'-ACTTGCAT-3'**"],
    ['RULE', "Polymerases build strictly **5' → 3'**!"],
  ], { w: 720, stroke: IBBIO.gold });

  // 5. [HL] Worked Example: Chargaff + H-bond Counting ('chargaff')
  const charG = ibbioSteps(d.fg, '[HL] CHARGAFF & H-BOND COUNTING (400 bp = 800 nt)', [
    ['GIVEN', '**22% A** → by Chargaff, **%T = 22%** (44% A+T)'],
    ['C & G', '100% − 44% = **56%** → **%G = %C = 28%**'],
    ['PAIRS', '0.28×800 = **224 G–C** · 0.22×800 = **176 A–T**'],
    ['H-BONDS', '(176×2) + (224×3) = 352 + 672 = **1,024**'],
    ['NOS', 'Falsified equal-25% **tetranucleotide** model!'],
  ], { w: 720, stroke: IBBIO.sky });

  // 6. [HL] Hershey-Chase (1952) Centrifuge Tubes ('hershey')
  const hcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, hcG);
  T(hcG, 0, -184, '[HL] HERSHEY–CHASE EXPERIMENT (1952)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left Tube: 35S Protein (Supernatant glows)
  const tS = testTube(hcG, 74, 210, { level: 0.78, liquid: '#F59E0B', opacity: 0.65 }); tr(tS, -175, -18);
  const glowS = E('ellipse', { cx: -175, cy: -52, rx: 64, ry: 54, fill: glow('#F59E0B') }, hcG);
  E('ellipse', { cx: -175, cy: 76, rx: 24, ry: 10, fill: '#475569' }, hcG);
  T(hcG, -175, -142, '³⁵S → PROTEIN COAT', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(hcG, -175, 118, '³⁵S stays in SUPERNATANT', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F59E0B', font: FB });
  T(hcG, -175, 144, '(empty viral shells outside)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right Tube: 32P DNA (Pellet glows)
  const tP = testTube(hcG, 74, 210, { level: 0.78, liquid: '#334155', opacity: 0.5 }); tr(tP, 175, -18);
  const glowP = E('ellipse', { cx: 175, cy: 76, rx: 60, ry: 34, fill: glow('#34D399') }, hcG);
  E('ellipse', { cx: 175, cy: 76, rx: 26, ry: 11, fill: '#34D399' }, hcG);
  T(hcG, 175, -142, '³²P → PHAGE DNA', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hcG, 175, 118, '³²P enters E. coli PELLET', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hcG, 175, 144, '(& passed to progeny phage!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(hcG, 0, -24, 'Blend &\ncentrifuge', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', lh: 24 });
  T(hcG, 0, 192, 'PROVED: **DNA**, not protein, is the hereditary genetic material!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. [HL] Eukaryotic Nucleosome Spool ('nucleo')
  const nucG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, nucG);
  T(nucG, 0, -178, '[HL] EUKARYOTIC NUCLEOSOME PACKAGING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Linker DNA entering & leaving
  E('path', { d: 'M-300,-10 Q-200,-10 -120,-35 M120,35 Q200,10 300,10', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, nucG);
  // 8-histone octamer core (cylinder of beads)
  const coreG = G(nucG); tr(coreG, 0, 0);
  [[-46, -26], [0, -34], [46, -26], [-56, 12], [-18, 18], [22, 18], [56, 12], [0, -2]].forEach(([bx, by]) => {
    E('circle', { cx: bx, cy: by, r: 28, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 2 }, coreG);
  });
  // Two wraps of negative DNA around positive octamer
  E('path', { d: 'M-112,-32 C-70,-78 70,-78 112,-28 C142,8 -142,10 -112,26 C-70,74 70,74 114,34', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, coreG);
  // H1 linker histone clamp
  E('rect', { x: 84, y: -58, width: 32, height: 68, rx: 12, fill: ball('#A78BFA', '#6D28D9'), stroke: '#EDE9FE', 'stroke-width': 2.5 }, coreG);
  T(coreG, 100, -18, 'H1', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nucG, 0, -108, 'Positive **8-histone octamer** (2× H2A, H2B, H3, H4)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });
  T(nucG, -225, -36, 'Linker DNA', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(nucG, 210, -36, 'H1 Linker Histone', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(nucG, 0, 128, '**146–147 bp** of negative DNA wraps **~1.65 turns** ("beads on a string")', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(nucG, 0, 166, 'Compacts chromosomes & controls transcription · Prokaryotes = **naked DNA**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('dnarna') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pairing') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('anti') - 0.05, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('chargaff') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hershey') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('nucleo') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(monoG, at('monomer') + 0.06, end('monomer') + 0.2, 780, 385);
  d.pop(cmpG, at('dnarna') + 0.06, end('dnarna') + 0.2, 780, 385);
  d.pop(pairG, at('pairing') + 0.06, end('pairing') + 0.2, 780, 385);
  d.pop(antiG, at('anti') + 0.06, end('anti') + 0.2, 780, 385);
  d.pop(charG, at('chargaff') + 0.06, end('chargaff') + 0.2, 780, 385);
  d.pop(hcG, at('hershey') + 0.06, end('hershey') + 0.2, 780, 385);
  d.pop(nucG, at('nucleo') + 0.06, end('nucleo') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('monomer') && t <= end('monomer') + 0.3) {
      const p = P(t, mid('monomer', 0.32), 0.7, easeOut);
      tr(nuc2, -40, lerp(112, 88, p));
      op(pdBond, p); op(pdTag, p);
    }
    if (t >= at('pairing') && t <= end('pairing') + 0.3) {
      const p = 0.6 + 0.4 * wave(t, 1.3);
      op(atH, p); op(cgH, p);
    }
    if (t >= at('anti') && t <= end('anti') + 0.3) {
      antiG.step(1 + 3.5 * P(t, at('anti') + 0.15, Math.max(0.5, (end('anti') - at('anti')) * 0.65), linear));
    }
    if (t >= at('chargaff') && t <= end('chargaff') + 0.3) {
      charG.step(1 + 4.5 * P(t, at('chargaff') + 0.15, Math.max(0.5, (end('chargaff') - at('chargaff')) * 0.65), linear));
    }
    if (t >= at('hershey') && t <= end('hershey') + 0.3) {
      const w = 0.65 + 0.35 * wave(t, 1.2);
      op(glowS, w); op(glowP, w);
    }
    if (t >= at('nucleo') && t <= end('nucleo') + 0.4) {
      tr(coreG, 0, Math.sin(t * 2.2) * 4);
    }
  };
});
