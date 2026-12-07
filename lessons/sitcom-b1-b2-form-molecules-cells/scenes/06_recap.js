/* Scene 6: Save yourself some marks (4 high-yield IB Theme B memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme B (1–2) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**ABBA:** α-glucose C1 −OH **Below**  ·  β-glucose C1 −OH **Above**', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk2 = ibbioCard(d.fg, '**3-2-1 NOKIA [HL]:** **3 Na⁺ OUT** · **2 K⁺ IN** · **1 ATP** per cycle', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });
  const hk3 = ibbioCard(d.fg, '**NMC:** Double-membrane **Nucleus**, **Mitochondria** & **Chloroplasts**', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  const hk4 = ibbioCard(d.fg, '**Type I** = thin gas sheet  |  **Type II** = **Two jobs** (surfactant + repair)', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Counting n waters instead of n − 1, or 1 H₂O per triglyceride\n✓  Linear chains release **n − 1** (or **n − c**) · Triglycerides release **3 H₂O** for **3 ester bonds**!'],
    ['t2', 'TRAP 2 · SL/HL', '✗  Saying denaturation snaps peptide bonds, or R-groups stabilize 2° helices\n✓  **Peptide bonds stay intact** · **2°** uses strictly **backbone** C=O···H–N H-bonds!'],
    ['t3', 'TRAP 3 · SL/HL', '✗  Calling facilitated diffusion active, or saying cholesterol only stiffens\n✓  Facilitated = **passive (0 ATP)** · Cholesterol buffers **BOTH high & low T**!'],
    ['t4', 'TRAP 4 · HL', '✗  Flipping Na⁺/K⁺ pump direction, or confusing cis vs trans fatty acids\n✓  **3 Na⁺ OUT · 2 K⁺ IN** per ATP · **Cis** = kinked/more fluid · **Trans** = straighter!'],
    ['t5', 'TRAP 5 · SL', '✗  Listing organelle structures without functions, or forgetting h² in BMI\n✓  Pair every feature (**cristae → ETC area**) · Convert cm → m & square in **BMI = m ÷ h²**!'],
    ['t6', 'TRAP 6 · SL', '✗  Saying bigger cells have bigger SA:V, or pluripotent cells form placenta\n✓  **SA:V = 6/L** drops as size rises · Only **totipotent** cells form the placenta!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
