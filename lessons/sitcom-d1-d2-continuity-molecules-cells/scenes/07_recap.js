/* Scene 7: Save yourself some marks (4 high-yield Theme D memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme D (1–2) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**He-Pri-3-1-Lig:** Helicase → Primase → Pol III → Pol I → Ligase [HL]', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.violet, boldFill: '#C4B5FD' });
  const hk2 = ibbioCard(d.fg, '**IPMAT-C:** Interphase (S copies DNA) → P · M · A · T → Cytokinesis', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk3 = ibbioCard(d.fg, '**Acetyl = Access** (Euchromatin ON) · **Methyl = Mute** (Heterochromatin OFF)', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  const hk4 = ibbioCard(d.fg, '**HYPO = HIPPO:** cells swell in hypotonic baths (lysis / turgid)', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL/HL', '✗  Saying lagging DNA grows 3′→5′, or leaving T in an mRNA sequence\n✓  ALWAYS **5′→3′** (Okazaki) · Check **sense vs antisense** · Swap **T → U**!'],
    ['t2', 'TRAP 2 · SL', '✗  Counting **UAA, UAG, or UGA** as an extra amino acid\n✓  Stop codons bind a **release factor** (**0** amino acids) — subtract 1!'],
    ['t3', 'TRAP 3 · SL/HL', '✗  Placing DNA replication in Prophase, or interphase in MI numerator\n✓  DNA copies in **S phase** · **MI = (P + M + A + T) ÷ ALL cells**!'],
    ['t4', 'TRAP 4 · SL', '✗  Saying crossing over swaps sister chromatids, or vague "chromosomes"\n✓  Swap **non-sister chromatids** · Anaphase I = **homologues** · Mitosis/II = **sister chromatids**!'],
    ['t5', 'TRAP 5 · HL', '✗  Writing that epigenetic DNA methylation mutates cytosine\n✓  DNA **base sequence stays unchanged** · DNA methyl silences · Histone acetyl activates!'],
    ['t6', 'TRAP 6 · SL/HL', '✗  "Plasmolysed" animal cell, missing minus on Ψ, dividing %Δm by final mass\n✓  Animals **crenate/lyse** · Keep **−** on Ψ · Divide by **initial mass** · **Zero NET flow**!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 23, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
