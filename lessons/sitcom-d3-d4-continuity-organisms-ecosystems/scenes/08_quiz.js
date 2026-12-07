/* Scene 8: Quick-fire quiz + season finale callback stinger (outro card automatically hidden by
   ibbioQuizScene before sting1; ATP awards Nina a full-season sweep as she races to erase one last note!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'IB BIO LAB B1 · THEME D (3–4) SEASON FINALE', { size: 22, weight: 800, anchor: 'middle', fill: IBBIO.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'FULL SEASON SWEEP', { size: 48, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  THEMES A–D EXAMINER-PROOF', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Cut the cameras — that\'s a wrap on Cell Division!" — Nina', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
