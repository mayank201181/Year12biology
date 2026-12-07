/* Scene 8: Quick-fire quiz + callback stinger (outro card automatically hidden by ibbioQuizScene
   before sting1; Codon certifies Nina's Theme D mastery as she jokes about keeping transcription
   and translation straight before Theme D3!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB BIO LAB B1 · THEME D (1–2) DIAGNOSTIC', { size: 23, weight: 800, anchor: 'middle', fill: IBBIO.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'EXAMINER-PROOF SHEET', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  STRICT 5′→3′ & SIGNED Ψ INTACT', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '"Didn\'t mix up transcription & translation once — see you in D3!"', { size: 19.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibbioQuizScene(S, {
    accent: IBBIO.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibbioPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
