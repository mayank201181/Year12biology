/* Scene 6: Recap — Save yourself some marks (★).
   4 Theme A (3–4) memory hooks + 6 high-frequency IB examiner traps with red-to-green fixes. */
scene('recap', S => {
  const { at, end } = S;
  const d = ibbioDirector(S);

  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('nina'); d.who('atp'); d.who('codon'); d.who('niche');

  const introC = ibbioCard(d.fg,
    '**4 MEMORY HOOKS + 6 IB EXAMINER TRAPS**\nLock these in before Paper 1B and Paper 2!',
    { w: 690, size: 30, tab: 'SAVE YOUR MARKS', tabCol: '#B45309', stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hooksG = ibbioSteps(d.fg, 'FOUR THEME A (3–4) MEMORY HOOKS', [
    ['RANKS', 'Dear King Philip Came Over For Good Soup'],
    ['DOMAINS', 'Bacteria = Ester + Peptido · Archaea = Ether'],
    ['DRIVERS', 'HIPPO + Climate (Habitat #1 driver)'],
    ['EDGE', 'Unique Branch + High IUCN Threat'],
  ], { w: 720, stroke: IBBIO.gold });

  const trapCard = (tab, wrong, right) => ibbioCompare(d.fg,
    { title: '✕ EXAMINER TRAP', col: IBBIO.bad, body: wrong },
    { title: '✓ FULL-MARK FIX', col: IBBIO.good, body: right },
    { w: 720 });

  const t1 = trapCard('TRAP 1',
    'Writing **Homo Sapiens** (capital S) or adding 46 + 3 = **49** for trisomy 21.',
    'Write **Homo sapiens** (lowercase species!). Trisomy replaces 2 with 3 → **47 total**!');
  const t2 = trapCard('TRAP 2',
    'Saying larger genomes or more chromosomes mean **more evolved**.',
    'Quote counterexamples: **Ophioglossum** fern (**2n = 1,260**) & **Paris japonica** (**149 Gbp**).');
  const t3 = trapCard('TRAP 3 [HL]',
    'Calling a **paraphyletic** group a clade, or judging closeness by adjacent tip labels.',
    'Clades include **ALL descendants** (one-snip test). Always trace to the **highest shared node**!');
  const t4 = trapCard('TRAP 4 [HL]',
    'Dividing by a **per-lineage rate** without doubling, or pairing Bacteria with Archaea.',
    'Per-lineage rate → **t = d ÷ (2 r_L)**. rRNA puts **Archaea sister to Eukarya**!');
  const t5 = trapCard('TRAP 5',
    'Confusing **homologous** vs **analogous**, or skipping mechanism words in speciation.',
    'Homologous = divergent; analogous = convergent. State **halts gene flow** → **reproductive isolation**!');
  const t6 = trapCard('TRAP 6',
    'Inverting **Simpson\'s D < 1**, dropping **− 1**, or calling richness alone biodiversity.',
    'Check **D ≥ 1** always! Include **evenness**, **genetic**, and **ecosystem diversity**.');

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { niche: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'stage', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(introC, at('intro') + 0.06, end('intro') + 0.2, 780, 385);
  d.pop(hooksG, at('hooks') + 0.06, end('hooks') + 0.2, 780, 385);
  d.pop(t1, at('t1') + 0.06, end('t1') + 0.2, 780, 385);
  d.pop(t2, at('t2') + 0.06, end('t2') + 0.2, 780, 385);
  d.pop(t3, at('t3') + 0.06, end('t3') + 0.2, 780, 385);
  d.pop(t4, at('t4') + 0.06, end('t4') + 0.2, 780, 385);
  d.pop(t5, at('t5') + 0.06, end('t5') + 0.2, 780, 385);
  d.pop(t6, at('t6') + 0.06, end('t6') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hooks') && t <= end('hooks') + 0.3) {
      hooksG.step(1 + 3.4 * P(t, at('hooks') + 0.2, 3.8, linear));
    }
  };
});
