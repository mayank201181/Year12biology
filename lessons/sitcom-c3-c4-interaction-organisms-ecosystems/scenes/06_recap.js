/* Scene 6: Save yourself some marks (4 high-yield IB memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.who('nina'); d.who('dr_ho'); d.who('atp'); d.who('codon'); d.who('niche');

  const banner = ibbioCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB memory hooks + six Theme C (3–4) examiner traps',
    { w: 720, size: 30, stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const hk1 = ibbioCard(d.fg, '**SAME DAVE:** Sensory Afferent (Dorsal in) · Motor Efferent (Ventral out)', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.sky, boldFill: '#7DD3FC' });
  const hk2 = ibbioCard(d.fg, '**Please Call Professor To Fix Fractures:** Platelets → Clotting → Prothrombin → Thrombin → Fibrinogen → Fibrin', { w: 720, size: 16.5, icon: 'tick', stroke: IBBIO.bad, boldFill: '#FCA5A5' });
  const hk3 = ibbioCard(d.fg, '**F-H-L (Secondary Immunity):** Faster onset · Higher peak · Longer persistence', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.emerald, boldFill: '#56D69B' });
  const hk4 = ibbioCard(d.fg, '**E-T-P (Sigmoid Growth):** Exponential → Transitional → Plateau around K', { w: 720, size: 18, icon: 'tick', stroke: IBBIO.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SL', '✗  Blaming low O₂ for exercise breathing, or putting auxin on the sunlit side\n✓  **CO₂ / pH drop** drives medulla · **Auxin builds on the SHADED side**!'],
    ['t2', 'TRAP 2 · SL', '✗  Skipping thrombin / soluble / insoluble, or mixing antigen, antibody & antibiotic\n✓  **Thrombin**: **soluble** fibrinogen → **insoluble** fibrin · Keep all 3 terms distinct!'],
    ['t3', 'TRAP 3 · SL', '✗  Saying antibiotics cause resistance mutations or cure viral colds\n✓  Mutations arise **randomly BEFORE** exposure (natural selection) · **Zero effect on viruses**!'],
    ['t4', 'TRAP 4 · SL', '✗  Saying lost marks underestimate N, df = 3 in 2 × 2 χ², or χ² proves mutualism\n✓  Smaller **m OVERESTIMATES N** · **df = 1** (crit **3.841**) · χ² tests **association**!'],
    ['t5', 'TRAP 5 · SL', '✗  Pointing food-web arrows predator → prey, smooth triangle pyramids, or plain kJ\n✓  Arrows **prey → predator** · **Stepped bars** · Always write **kJ m⁻² yr⁻¹**!'],
    ['t6', 'TRAP 6 · SL', '✗  Saying decomposers recycle energy or Earth\'s orbit drives the Keeling sawtooth\n✓  **Matter cycles**, **energy flows one way** · **Northern Hemisphere** seasons drive CO₂!'],
  ].map(([id, tab, text]) => [id, ibbioCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBBIO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'codon', cast: { codon: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_ho', cast: { dr_ho: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'atp', cast: { atp: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'nina', cast: { nina: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 165);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 425);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 550);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
