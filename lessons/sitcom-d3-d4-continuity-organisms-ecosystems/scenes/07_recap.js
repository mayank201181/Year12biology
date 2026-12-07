/* Scene 7: Save yourself some marks (4 IB Theme D memory hooks + 6 confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme D (3–4) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**FO-LP:** FSH → Oestrogen → LH surge (Day 14) → Progesterone', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk2 = ibbioCard(d.fg, '**Glucagon** = Glucose GONE (α)  ·  **Insulin** = Glucose IN (β)', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });
  const hk3 = ibbioCard(d.fg, '**[HL] Nephron:** Filter (Bowman) · Pick-up (PCT) · Loop-salt · Duct-ADH', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  const hk4 = ibbioCard(d.fg, '**[HL] HWE 5 Rules:** Large · Random · No Mutation · No Migration · No Selection', { w: 720, size: 16.5, icon: 'tick', stroke: IBBIO.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Mixing up glucagon, glycogen & glucose, or calling +ve feedback "good"\n✓  **Glucagon** (hormone) · **Glycogen** (storage) · +ve = **amplifying**, −ve = **reversing**!'],
    ['t2', 'TRAP 2 · SL', '✗  Dropping X & Y in sex-linked crosses, or mixing "% of children" vs "% of sons"\n✓  Always write **XᴴXʰ × XʰY** · Check whether denominator is all children or sons!'],
    ['t3', 'TRAP 3 · HL', '✗  Setting q = recessive phenotype, dropping 2 in 2pq, or using df = n\n✓  Start from **q²**, take **√q²**, use **df = n − 1** (crit **7.815**), **reject H₀** (never "proves")!'],
    ['t4', 'TRAP 4 · HL', '✗  Claiming high ADH produces large volumes of dilute urine\n✓  **Anti-diuretic** inserts **aquaporins** in **collecting duct** → small **concentrated** urine!'],
    ['t5', 'TRAP 5 · SL', '✗  Writing Lamarckian "need / try / immune", or blaming living algae for dead fish\n✓  **Pre-existing random mutation** · **Aerobic saprotrophic bacteria** raise **BOD** → O₂ ↓!'],
    ['t6', 'TRAP 6 · SL', '✗  Confusing ozone loss (CFC/UV) with GHGs, or bleaching with acidification\n✓  GHGs trap **long-wave IR** · **Bleaching** = warming · **Acidification** = CO₂ cutting **CO₃²⁻**!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 715, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
