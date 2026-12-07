/* Scene 6: Save yourself some marks (4 high-yield IB memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme C (1–2) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**Comp-Same-Top, NonComp-Drop:** Competitive = same Vmax · NonComp = lower Vmax', { w: 720, size: 17.5, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk2 = ibbioCard(d.fg, '**Mito-IMS, Chloro-Lumen:** H⁺ accumulates in IMS (mito) vs thylakoid lumen (chloro)', { w: 720, size: 17.5, icon: 'tick', stroke: IBBIO.sky, boldFill: '#38BDF8' });
  const hk3 = ibbioCard(d.fg, '**Salty Banana:** Na⁺ rushes **IN** (+30 mV spike) · K⁺ rushes **OUT** (−70 mV recover)', { w: 720, size: 17.5, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  const hk4 = ibbioCard(d.fg, '**Synapse:** AP → Ca²⁺ → Fuse → Diff → Bind → Na⁺ → AChE', { w: 720, size: 19, icon: 'tick', stroke: IBBIO.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Writing enzymes "give energy" or are "killed" by high heat\n✓  Enzymes **lower Ea** (ΔG unchanged) · Heat **denatures** tertiary bonds; cold only slows!'],
    ['t2', 'TRAP 2 · HL', '✗  Forgetting to double link/Krebs yields per glucose, or swapping proton sites\n✓  **2 pyruvates** enter per glucose · **Mito-IMS** vs **Chloro-Lumen**!'],
    ['t3', 'TRAP 3 · SL', '✗  Adding units to Rf, or calling the x-axis factor limiting on a flat plateau\n✓  **Rf is dimensionless** (0 < Rf < 1) · On a **plateau**, a different factor limits!'],
    ['t4', 'TRAP 4 · HL', '✗  Claiming lipid-soluble steroid hormones act faster than membrane GPCRs\n✓  Steroids change **transcription** (**hours**) · Epinephrine **cAMP** cascades act in **seconds**!'],
    ['t5', 'TRAP 5 · SL', '✗  Crediting Na⁺/K⁺ pump for repolarization, omitting Ca²⁺, or saying ACh enters cell\n✓  Repolarization = **K⁺ efflux** · Presynaptic **Ca²⁺ influx** · **Na⁺** enters postsynaptic cell!'],
    ['t6', 'TRAP 6 · SL/HL', '✗  Mixing spatial vs temporal summation, or skipping s → min / s → ms conversions\n✓  **Spatial** = multiple neurons · **Temporal** = one neuron rapidly · Always check units!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'codon', cast: { codon: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'niche', cast: { niche: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'atp', cast: { atp: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
