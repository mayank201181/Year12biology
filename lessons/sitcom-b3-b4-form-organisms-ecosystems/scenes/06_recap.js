/* Scene 6: Save yourself some marks (4 high-yield IB memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme B (3–4) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**EXternal** pulls ribs EXternally (IN) · **INternal** pulls IN (forced EX)', { w: 720, size: 18.5, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk2 = ibbioCard(d.fg, '**CADET faces RIGHT [HL]:** ↑CO₂, Acid, 2,3-DPG, Exercise, Temp → Right', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.bad, boldFill: '#FCA5A5' });
  const hk3 = ibbioCard(d.fg, '**LUB = Lower (AV)** valves shut · **DUB = Departing (Semilunar)** shut', { w: 720, size: 18.5, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });
  const hk4 = ibbioCard(d.fg, '**A = Always same** · **I & H = Inwardly halving** (sarcomere contraction)', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Saying lungs "suck air in", omitting external/internal, or skipping ÷ 1,000\n✓  **Boyle\'s law** (V ↑ ⇒ P ↓) · Name **external/internal** · Convert **cm³ → dm³**!'],
    ['t2', 'TRAP 2 · SL', '✗  Swapping Type I/II pneumocytes, "arteries = O₂", or potometer = transpiration\n✓  **Type I** diffusion · **Type II** surfactant · Arteries = **away** · Potometer = **water uptake**!'],
    ['t3', 'TRAP 3 · HL', '✗  Saying Bohr right shift = higher affinity, or valves open actively with muscle\n✓  **Right = lower affinity = MORE O₂ unloaded** · Valves snap **passively** at crossovers!'],
    ['t4', 'TRAP 4 · HL', '✗  Calling xylem active, or phloem dead and downward-only\n✓  Xylem = **dead, passive tension** · Phloem = **living, ATP-loaded, bidirectional pressure**!'],
    ['t5', 'TRAP 5 · HL', '✗  Writing actin/myosin shrink, or Ca²⁺ binds tropomyosin directly\n✓  **A-band constant** · Ca²⁺ binds **troponin** · Fresh **ATP detaches & re-cocks** myosin!'],
    ['t6', 'TRAP 6 · SL', '✗  Equating niche with habitat, or assuming overlap always causes extinction\n✓  **Niche** = complete functional role · Overlap can drive **resource partitioning**!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 170);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 420);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 545);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
