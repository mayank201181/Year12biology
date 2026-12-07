/* Scene 3: D1.3 Mutations & CRISPR gene editing (SL + HL).
   Covers spontaneous errors & mutagens, Silent/Missense/Nonsense substitutions,
   showpiece Sickle-Cell Anaemia cascade (HBB GAG->GTG / GUG, Glu->Val pos 6 -> rigid fibres -> sickled RBC),
   Frameshift Indel vs Silent comparison (100-codon gene), Somatic vs Germ-line compare,
   and [HL] showpiece animated CRISPR-Cas9 gene scissors (gRNA + PAM + Cas9 + Casgevy + conserved sequences). */
scene('mutations', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('codon'); d.who('nina'); d.who('atp'); d.who('niche');

  // 1. Mutagens & Random DNA Changes ('mutagens')
  const mutG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.rose, 'stroke-width': 4 }, mutG);
  T(mutG, 0, -172, 'MUTATIONS: RANDOM, PERMANENT DNA CHANGES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mCards = [
    [-168, -68, 'SPONTANEOUS', '#38BDF8', 'Random DNA polymerase\nreplication errors'],
    [168, -68, 'IONIZING RADIATION', '#EF4444', 'X-rays & gamma rays\nbreak DNA strands'],
    [-168, 86, 'UV LIGHT', '#F5B731', 'Fuses adjacent bases into\nthymine dimers'],
    [168, 86, 'CHEMICAL MUTAGENS', '#A78BFA', 'Tobacco tar, benzene\nalter base pairing'],
  ];
  const mEls = mCards.map(([cx, cy, title, col, desc]) => {
    const g = G(mutG); tr(g, cx, cy);
    E('rect', { x: -154, y: -60, width: 308, height: 120, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -22, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 14, desc, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 23, font: FB });
    return g;
  });

  // 2. Three Base Substitution Outcomes ('subs')
  const subG = ibbioSteps(d.fg, 'BASE SUBSTITUTION: THREE POSSIBLE OUTCOMES', [
    ['SILENT', '**CCU → CCC** · Same amino acid (**Pro**)'],
    ['MISSENSE', 'New codon encodes a **different amino acid**'],
    ['NONSENSE', 'Turns codon into premature **STOP** (**UAA/UAG/UGA**)'],
    ['EFFECT', 'Nonsense **truncates** polypeptide chain early'],
  ], { w: 720, stroke: IBBIO.gold });

  // 3. Showpiece: Sickle-Cell Anaemia Molecular Cascade ('sickle')
  const sickG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, sickG);
  T(sickG, 0, -184, 'MISSENSE CASE STUDY: SICKLE-CELL ANAEMIA (HBB)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Normal row (left)
  E('rect', { x: -328, y: -146, width: 306, height: 266, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#34D399', 'stroke-width': 3 }, sickG);
  T(sickG, -175, -112, 'NORMAL β-GLOBIN', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sickG, -175, -76, 'Sense DNA: **GAG**  (Antisense CTC)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(sickG, -175, -46, 'mRNA: **GAG** → Pos 6: **Glu**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sickG, -175, -18, '(hydrophilic, soluble)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const rbcNorm = G(sickG); tr(rbcNorm, -175, 52);
  E('ellipse', { rx: 52, ry: 40, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, rbcNorm);
  E('ellipse', { rx: 22, ry: 15, fill: '#7F1D1D', opacity: 0.7 }, rbcNorm);
  T(sickG, -175, 108, 'Flexible biconcave RBC', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Arrow between
  const sArr = arrow(sickG, -16, -24, 16, -24, { color: '#FFE45C', width: 6, head: 18 });

  // Sickle row (right)
  E('rect', { x: 22, y: -146, width: 306, height: 266, rx: 16, fill: 'rgba(127,29,29,0.52)', stroke: '#F87171', 'stroke-width': 3 }, sickG);
  T(sickG, 175, -112, 'SICKLE-CELL (HbS)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sickG, 175, -76, 'Sense DNA: **GTG**  (Antisense CAC)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#F87171', font: FB });
  T(sickG, 175, -46, 'mRNA: **GUG** → Pos 6: **Val**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F87171', font: FB });
  T(sickG, 175, -18, '(hydrophobic → sticky patch!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const rbcSick = G(sickG); tr(rbcSick, 175, 52);
  E('path', { d: 'M-44,-26 C-12,-50 48,-24 44,24 C22,0 -10,4 -40,28 C-56,10 -56,-14 -44,-26 Z', fill: ball('#DC2626', '#7F1D1D'), stroke: '#FCA5A5', 'stroke-width': 3 }, rbcSick);
  T(sickG, 175, 108, 'Rigid Hb fibres → sickle cell!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  T(sickG, 0, 158, 'Deoxygenated HbS polymerizes into **rigid fibres** that block capillaries!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });
  T(sickG, 0, 190, 'One single base swap (A → T on sense DNA) alters tertiary & quaternary structure.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Frameshift Indel vs Silent Substitution ('indel')
  const indG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.gold, 'stroke-width': 4 }, indG);
  T(indG, 0, -178, 'SILENT SUBSTITUTION vs FRAMESHIFT DELETION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Normal
  T(indG, -320, -112, 'Original:', { size: 17, weight: 800, fill: '#94A3B8' });
  T(indG, -190, -112, 'AUG  |  CCU  |  GAG  |  AAA  |  UUU', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(indG, 295, -112, 'Met-Pro-Glu-Lys-Phe', { size: 15, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
  // Mutation X (Silent)
  E('rect', { x: -328, y: -74, width: 656, height: 76, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#34D399', 'stroke-width': 2.5 }, indG);
  T(indG, -310, -44, 'Mut X (Silent):', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(indG, -138, -44, 'AUG  |  **CCC**  |  GAG  |  AAA  |  UUU', { size: 19.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(indG, 0, -12, 'Still **Pro** — downstream 98 codons completely untouched!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB });
  // Mutation Y (1-base deletion frameshift)
  const fsBox = G(indG);
  E('rect', { x: -328, y: 24, width: 656, height: 112, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#F87171', 'stroke-width': 3 }, fsBox);
  T(fsBox, -310, 56, 'Mut Y (Del 1):', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(fsBox, -138, 56, 'AUG  |  **CUG**  |  **AGA**  |  **AAU**  |  **UU...**', { size: 19.5, weight: 800, fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(fsBox, 0, 92, 'Deleting 1 base in codon 2 shifts the **reading frame**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });
  T(fsBox, 0, 120, 'Scrambles ALL **98 downstream codons** → often premature STOP!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FFFFFF', font: FB });
  T(indG, 0, 182, 'Any **indel** NOT in multiples of 3 triggers a catastrophic **frameshift**.', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Somatic vs Germ-line ('somatic')
  const somG = ibbioCompare(d.fg,
    { title: 'SOMATIC MUTATION', col: '#F59E0B',
      body: '• Occurs in **body (somatic)** cells\n• **NOT inherited** by offspring\n• Affects only that individual\n• Can trigger cell-cycle loss & **tumours**' },
    { title: 'GERM-LINE MUTATION', col: '#34D399',
      body: '• Occurs in **gametes** or gamete-forming cells\n• **HERITABLE** — passed to offspring\n• Present in every cell of the child\n• Ultimate source of **new alleles** for selection' },
    { w: 720 });

  // 6. [HL] Showpiece: Animated CRISPR-Cas9 Gene Editing ('crispr')
  const crG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, crG);
  T(crG, 0, -184, '[HL] CRISPR–Cas9 GENE EDITING & CONSERVED DNA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cas9 protein cloud
  const cas9 = G(crG);
  E('ellipse', { cx: 0, cy: -16, rx: 192, ry: 88, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cas9);
  T(cas9, -110, 44, 'Cas9 Endonuclease', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Double-stranded target DNA (left & right halves split at cut!)
  const dnaL = G(crG), dnaR = G(crG);
  E('line', { x1: -310, y1: -32, x2: 18, y2: -32, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-linecap': 'round' }, dnaL);
  E('line', { x1: -310, y1: 6, x2: 18, y2: 6, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-linecap': 'round' }, dnaL);
  E('line', { x1: 24, y1: -32, x2: 310, y2: -32, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-linecap': 'round' }, dnaR);
  E('line', { x1: 24, y1: 6, x2: 310, y2: 6, stroke: '#94A3B8', 'stroke-width': 7, 'stroke-linecap': 'round' }, dnaR);
  // PAM motif box
  E('rect', { x: 84, y: -48, width: 74, height: 68, rx: 10, fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, dnaR);
  T(dnaR, 121, -8, 'PAM', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Guide RNA docking onto target strand
  E('path', { d: 'M-150,-68 C-118,-108 -30,-108 -25,-54 L52,-54', fill: 'none', stroke: '#A78BFA', 'stroke-width': 6, 'stroke-linecap': 'round' }, cas9);
  T(cas9, 10, -124, 'Custom guide RNA (gRNA)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Glowing double-strand cut flash
  const cutFlash = G(crG); tr(cutFlash, 21, -13);
  E('circle', { r: 28, fill: glow('#EF4444') }, cutFlash);
  T(cutFlash, 0, 8, '✂', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Info footer
  T(crG, 0, 96, '**gRNA** base-pairs target next to **PAM** → **Cas9** makes double-strand break', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(crG, 0, 134, 'Used for **gene knockouts** & therapy (**Casgevy** reactivates fetal **HbF**!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(crG, 0, 174, '**Highly conserved** DNA (histones, rRNA, HOX) preserved by purifying selection', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('subs') - 0.05, { set: 'room', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('sickle') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('indel') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('somatic') - 0.05, { set: 'room', cast: { niche: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('crispr') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(mutG, at('mutagens') + 0.06, end('mutagens') + 0.2, 780, 385);
  d.pop(subG, at('subs') + 0.06, end('subs') + 0.2, 780, 385);
  d.pop(sickG, at('sickle') + 0.06, end('sickle') + 0.2, 780, 385);
  d.pop(indG, at('indel') + 0.06, end('indel') + 0.2, 780, 385);
  d.pop(somG, at('somatic') + 0.06, end('somatic') + 0.2, 780, 385);
  d.pop(crG, at('crispr') + 0.06, end('crispr') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mutagens') && t <= end('mutagens') + 0.3) {
      mEls.forEach((el, i) => op(el, P(t, mid('mutagens', i * 0.18), 0.35, pop)));
    }
    if (t >= at('subs') && t <= end('subs') + 0.3) {
      subG.step(1 + 3.5 * P(t, at('subs') + 0.12, Math.max(0.5, (end('subs') - at('subs')) * 0.65), linear));
    }
    if (t >= at('sickle') && t <= end('sickle') + 0.3) {
      sArr.set(P(t, mid('sickle', 0.2), 0.6, easeOut));
      tr(rbcSick, 175, 52 + Math.sin(t * 3) * 4, 1, Math.sin(t * 2.5) * 6);
    }
    if (t >= at('indel') && t <= end('indel') + 0.3) {
      op(fsBox, P(t, mid('indel', 0.28), 0.45, pop));
    }
    if (t >= at('crispr') && t <= end('crispr') + 0.4) {
      const cutP = P(t, mid('crispr', 0.35), 0.7, easeOut);
      tr(dnaL, -10 * cutP, 0);
      tr(dnaR, 10 * cutP, 0);
      op(cutFlash, cutP * (0.65 + 0.35 * wave(t, 0.8)));
    }
  };
});
