/* Scene 7: Quick-fire quiz (?) + 2-line sitcom callback stinger.
   Uses ibbioQuizScene (automatically hides outroC before sting1) and adds crisp stinger cards via o.extra. */
scene('quiz', S => {
  const { at, end } = S;
  const stLayer = G(S.root);
  const st1 = ibbioCard(stLayer,
    '**5 / 5  EXAMINER-PROOF!**\n• Lowercase **Homo sapiens**\n• **Archaea** sister to **Eukarya**\n• **Simpson\'s D ≥ 1** strictly!',
    { w: 690, size: 28, tab: 'POSTER REDEEMED', tabCol: '#047857', stroke: IBBIO.good, boldFill: '#56D69B' });
  const st2 = ibbioCard(stLayer,
    'Almost called a fern **more evolved** than Dr Ho!\nPrinting my fixed poster before **Theme B**!',
    { w: 690, size: 29, tab: 'NEXT EPISODE', tabCol: '#B45309', stroke: IBBIO.gold, boldFill: '#FFE45C' });
  op(st1, 0); op(st2, 0);

  const base = ibbioQuizScene(S, {
    title: 'QUICK-FIRE QUIZ',
    extra: t => {
      if (t >= at('sting1') - 0.05 && t < at('sting2') - 0.05) {
        ibbioPop(st1, t, at('sting1'), 760, 415);
      } else op(st1, 0);
      if (t >= at('sting2') - 0.05) {
        ibbioPop(st2, t, at('sting2'), 760, 415);
      } else op(st2, 0);
    },
  });
  // Keep stinger cards above ibbioQuizScene foreground
  S.root.appendChild(stLayer);
  return base;
});
