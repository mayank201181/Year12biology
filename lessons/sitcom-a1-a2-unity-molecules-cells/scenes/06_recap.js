/* Scene 6: Save yourself some marks (4 high-yield IB memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme A (1–2) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**PURE As Gold** (A, G = 2 rings) · **CUT the PY** (C, U, T = 1 ring)', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk2 = ibbioCard(d.fg, '**I = A × M:** Match units first (**1 mm = 1,000 µm**) · M unitless', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });
  const hk3 = ibbioCard(d.fg, '**³²P → Phage DNA → Pellet**  |  **³⁵S → Shell → Supernatant**', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  const hk4 = ibbioCard(d.fg, '**MAD-70B:** 2 Membranes · Autonomous fission · Circular DNA · 70S · Bact size', { w: 720, size: 16.5, icon: 'tick', stroke: IBBIO.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Calling O–H bonds inside one H₂O molecule hydrogen bonds\n✓  Inside = **polar covalent** · Between adjacent H₂O = **hydrogen bonds**!'],
    ['t2', 'TRAP 2 · SL', '✗  Skipping 1 mm = 1,000 µm, or writing "higher magnification" for EM\n✓  **× 1,000 first** · Cite **higher resolution** from **shorter wavelength**!'],
    ['t3', 'TRAP 3 · SL/HL', '✗  Saying 20% G = 20% G–C pairs, or forgetting to reverse 3′ → 5′\n✓  20% G + 20% C = **40% G–C pairs** · Always flip into **5′ → 3′**!'],
    ['t4', 'TRAP 4 · SL/HL', '✗  Writing prokaryotes do mitosis, or "mitochondria just have DNA"\n✓  Prokaryotes = **binary fission** · Specify **circular naked DNA**, **70S**, **2 membranes**!'],
    ['t5', 'TRAP 5 · HL', '✗  Calling LUCA the first cell, or stating only one RNA World property\n✓  Rival protocells went extinct · RNA = **template** + **catalytic ribozymes**!'],
    ['t6', 'TRAP 6 · HL', '✗  Mixing up drift vs shift, or calling HIV enzyme "RNA polymerase"\n✓  **Drift** = point mutations · **Shift** = 8-segment reassortment · HIV = **reverse transcriptase**!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 24, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
