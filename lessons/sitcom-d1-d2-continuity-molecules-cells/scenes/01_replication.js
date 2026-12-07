/* Scene 1: D1.1 DNA replication & PCR (SL + HL).
   Covers Meselson-Stahl density-gradient tubes, animated DNA Replication Fork (Helicase, Leading 5'->3',
   Lagging Okazaki fragments), [HL] He-Pri-3-1-Lig assembly + pyrophosphate proofreading rationale,
   animated PCR thermal cycler (95/55/72 C + Taq), PCR N = N0*2^n worked example (4*2^8 = 1,024),
   and animated Gel Electrophoresis tank (- to + anode) with paternity STR profile. */
scene('replication', S => {
  const { at, end, mid } = S;
  const d = ibbioDirector(S);

  d.add('room', ibbioRoom(d.bg));
  d.add('stage', ibbioStageBg(d.bg));
  d.who('dr_ho'); d.who('codon'); d.who('nina'); d.who('atp'); d.who('niche');

  // 1. Meselson-Stahl Centrifuge Tubes ('meselson')
  const msG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.emerald, 'stroke-width': 4 }, msG);
  T(msG, 0, -184, 'MESELSON–STAHL: SEMI-CONSERVATIVE PROOF', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tubes = [
    { x: -205, label: 'Gen 0 (¹⁵N)', sub: '100% Heavy', bands: [{ y: 48, col: '#EF4444', txt: '¹⁵N/¹⁵N' }] },
    { x: 0, label: 'Gen 1 (in ¹⁴N)', sub: '100% Hybrid', bands: [{ y: 2, col: '#F5B731', txt: '¹⁵N/¹⁴N' }] },
    { x: 205, label: 'Gen 2 (in ¹⁴N)', sub: '50% Hyb · 50% Light', bands: [{ y: 2, col: '#F5B731', txt: '50%' }, { y: -44, col: '#38BDF8', txt: '50% ¹⁴N' }] },
  ];
  const msBands = [];
  tubes.forEach((tb, idx) => {
    const tt = testTube(msG, 76, 195, { level: 0.85, liquid: '#1E293B', opacity: 0.65 });
    tr(tt, tb.x, -10);
    T(msG, tb.x, -130, tb.label, { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    T(msG, tb.x, 114, tb.sub, { size: 17, weight: 800, anchor: 'middle', fill: idx === 0 ? '#FCA5A5' : idx === 1 ? '#FFE45C' : '#56D69B', font: FB });
    tb.bands.forEach(b => {
      const bg = G(msG);
      E('rect', { x: tb.x - 32, y: b.y - 8, width: 64, height: 16, rx: 5, fill: b.col }, bg);
      T(bg, tb.x + 42, b.y + 5, b.txt, { size: 14.5, weight: 800, fill: b.col, font: FB });
      msBands.push({ el: bg, idx });
    });
  });
  T(msG, 0, 152, 'Gen 1 rules out **conservative** (no heavy+light split)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(msG, 0, 186, 'Gen 2 rules out **dispersive** (splits 50% hybrid + 50% light)', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Animated DNA Replication Fork ('fork')
  const forkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.violet, 'stroke-width': 4 }, forkG);
  T(forkG, 0, -184, 'DNA REPLICATION FORK (SL + HL POLARITY)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Parental double helix unzipping left -> right
  E('path', { d: 'M-305,-14 L-175,-14 Q-130,-14 -92,-92 L290,-92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, forkG);
  E('path', { d: 'M-305,14 L-175,14 Q-130,14 -92,92 L290,92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, forkG);
  // Hydrogen-bond rungs ahead of helicase
  const hRungs = [];
  for (let i = 0; i < 6; i++) {
    const rx = -290 + i * 22;
    hRungs.push(E('line', { x1: rx, y1: -10, x2: rx, y2: 10, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '4 3' }, forkG));
  }
  T(forkG, -322, -14, "5'", { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(forkG, -322, 24, "3'", { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(forkG, 308, -86, "3'", { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(forkG, 308, 98, "5'", { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Helicase wedge (animated pulse)
  const heli = G(forkG);
  E('polygon', { points: '-24,-28 32,0 -24,28', fill: ball('#14B8A6', '#0F766E'), stroke: '#99F6E4', 'stroke-width': 3 }, heli);
  T(heli, -6, 6, 'H', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(forkG, -162, -62, 'Helicase', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(forkG, -242, 54, 'Breaks H-bonds', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Leading strand: continuous 5'->3' TOWARDS fork (right to left)
  const leadArr = arrow(forkG, 275, -66, -75, -66, { color: '#34D399', width: 7, head: 22 });
  T(forkG, 105, -118, "LEADING STRAND (5' → 3' continuous towards fork)", { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(forkG, 292, -60, "5'", { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Lagging strand: discontinuous Okazaki fragments 5'->3' AWAY from fork (left to right)
  const ok1 = G(forkG);
  E('line', { x1: -72, y1: 66, x2: -32, y2: 66, stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, ok1);
  const ok1a = arrow(ok1, -30, 66, 86, 66, { color: '#A78BFA', width: 7, head: 20 });
  const ok2 = G(forkG);
  E('line', { x1: 108, y1: 66, x2: 148, y2: 66, stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, ok2);
  const ok2a = arrow(ok2, 150, 66, 278, 66, { color: '#A78BFA', width: 7, head: 20 });
  T(forkG, 105, 36, "LAGGING STRAND: Okazaki fragments (5' → 3' away)", { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // Legend footer
  T(forkG, 0, 146, 'Orange = **RNA primer (Primase)**  ·  DNA Pol ONLY adds to free **3′-OH**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(forkG, 0, 182, 'dNTPs form covalent **phosphodiester bonds** by condensation', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B', font: FB });

  // 3. [HL] He-Pri-3-1-Lig Enzyme Assembly Line ('enzymes')
  const enzG = ibbioSteps(d.fg, '[HL] HE-PRI-3-1-LIG REPLICATION ASSEMBLY LINE', [
    ['HELICASE', 'Unwinds helix + breaks H-bonds (**gyrase** ahead)'],
    ['PRIMASE', 'Lays short **RNA primers** for free **3′-OH**'],
    ['POL III', 'Extends **5′→3′** + **3′→5′ proofreading**'],
    ['POL I', 'Removes RNA primers and replaces with **DNA**'],
    ['LIGASE', 'Seals nicks via **phosphodiester** bonds (PPᵢ!)'],
  ], { w: 720, stroke: IBBIO.gold });

  // 4. Animated PCR Thermal Cycler ('pcr')
  const pcrG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.sky, 'stroke-width': 4 }, pcrG);
  T(pcrG, 0, -184, 'PCR: THREE REPEATED THERMAL CYCLES (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const therm = thermometer(pcrG, 235, '#EF4444'); tr(therm, -265, 118);
  const tRead = T(pcrG, -265, -134, '95 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const pcrRows = [
    { y: -96, badge: '1. DENATURE', temp: '~95 °C', col: '#EF4444', desc: 'Heat breaks H-bonds → 2 single templates' },
    { y: 2, badge: '2. ANNEAL', temp: '~50–65 °C', col: '#38BDF8', desc: 'Synthetic DNA primers bind flanking target' },
    { y: 100, badge: '3. EXTEND', temp: '~72 °C', col: '#34D399', desc: 'Heat-stable Taq DNA Pol builds 5′ → 3′' },
  ];
  const pcrBoxes = pcrRows.map(r => {
    const g = G(pcrG);
    E('rect', { x: -190, y: r.y - 36, width: 515, height: 74, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 3.5 }, g);
    E('rect', { x: -178, y: r.y - 24, width: 148, height: 48, rx: 10, fill: r.col }, g);
    T(g, -104, r.y + 6, r.badge, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -14, r.y - 6, r.temp, { size: 20, weight: 800, fill: '#FFE45C' });
    T(g, -14, r.y + 22, r.desc, { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  T(pcrG, 40, 184, 'Taq from Thermus aquaticus resists 95 °C denaturation!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. PCR & Meselson-Stahl Math Worked Example ('pcrmath')
  const mathG = ibbioSteps(d.fg, 'PCR EXPONENTIAL DOUBLING & HYBRID FRACTION', [
    ['FORMULA', 'Total DNA copies: **N = N₀ × 2ⁿ**'],
    ['GIVEN', 'Swab starts with **N₀ = 4** copies · **n = 8** cycles'],
    ['POWER', '2⁸ = **256** → N = 4 × 256'],
    ['ANSWER', '**1,024** identical target STR copies!'],
    ['M–S RATIO', 'Hybrid ¹⁵N/¹⁴N fraction = **2 ÷ 2ⁿ = 1 ÷ 2ⁿ⁻¹**'],
  ], { w: 720, stroke: IBBIO.emerald });

  // 6. Animated Gel Electrophoresis & Paternity STR Profile ('gel')
  const gelG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(11,27,24,0.96)', stroke: IBBIO.teal, 'stroke-width': 4 }, gelG);
  T(gelG, 0, -184, 'GEL ELECTROPHORESIS & STR DNA PROFILING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Agarose slab
  E('rect', { x: -245, y: -135, width: 490, height: 270, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, gelG);
  T(gelG, -278, -112, '(−)', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gelG, -278, 128, '(+)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gelG, 282, -108, 'Long\n(slow)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', lh: 19, font: FB });
  T(gelG, 282, 108, 'Short\n(fast)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', lh: 19, font: FB });
  const lanes = [
    { x: -165, name: 'Mother', col: '#F472B6', ys: [-60, 28, 92] },
    { x: -55, name: 'Child', col: '#FFE45C', ys: [-60, -12, 66, 92] },
    { x: 55, name: 'Father 1', col: '#34D399', ys: [-12, 66] },
    { x: 165, name: 'Father 2', col: '#94A3B8', ys: [-42, 42] },
  ];
  const gelBands = [];
  lanes.forEach(ln => {
    E('rect', { x: ln.x - 32, y: -124, width: 64, height: 14, rx: 3, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, gelG);
    T(gelG, ln.x, -142, ln.name, { size: 17, weight: 800, anchor: 'middle', fill: ln.col });
    ln.ys.forEach(targetY => {
      const b = E('rect', { x: ln.x - 30, y: -116, width: 60, height: 11, rx: 4, fill: ln.col }, gelG);
      gelBands.push({ el: b, y: targetY });
    });
  });
  T(gelG, 0, 162, 'Negative DNA phosphates migrate toward **+ anode** (shorter = farther)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gelG, 0, 194, 'Every **Child STR band** matches Mother or **Father 1** (paternity match!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fork') - 0.05, { set: 'stage', cast: { codon: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('enzymes') - 0.05, { set: 'room', cast: { nina: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pcr') - 0.05, { set: 'stage', cast: { atp: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pcrmath') - 0.05, { set: 'room', cast: { dr_ho: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('gel') - 0.05, { conf: 'niche', cast: { niche: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(msG, at('meselson') + 0.06, end('meselson') + 0.2, 780, 385);
  d.pop(forkG, at('fork') + 0.06, end('fork') + 0.2, 780, 385);
  d.pop(enzG, at('enzymes') + 0.06, end('enzymes') + 0.2, 780, 385);
  d.pop(pcrG, at('pcr') + 0.06, end('pcr') + 0.2, 780, 385);
  d.pop(mathG, at('pcrmath') + 0.06, end('pcrmath') + 0.2, 780, 385);
  d.pop(gelG, at('gel') + 0.06, end('gel') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('meselson') && t <= end('meselson') + 0.3) {
      msBands.forEach(({ el, idx }) => {
        const tStart = idx === 0 ? at('meselson') + 0.2 : idx === 1 ? mid('meselson', 0.35) : mid('meselson', 0.65);
        op(el, P(t, tStart, 0.45, pop));
      });
    }
    if (t >= at('fork') && t <= end('fork') + 0.3) {
      const pLead = P(t, mid('fork', 0.12), 1.6, easeOut);
      leadArr.set(pLead);
      ok1a.set(P(t, mid('fork', 0.42), 0.9, easeOut));
      ok2a.set(P(t, mid('fork', 0.60), 0.9, easeOut));
      tr(heli, -148 + Math.sin(t * 4) * 5, 0);
      hRungs.forEach((r, i) => op(r, 0.45 + 0.55 * wave(t, 1.1, i * 0.12)));
    }
    if (t >= at('enzymes') && t <= end('enzymes') + 0.3) {
      enzG.step(1 + 4.5 * P(t, at('enzymes') + 0.12, Math.max(0.5, (end('enzymes') - at('enzymes')) * 0.68), linear));
    }
    if (t >= at('pcr') && t <= end('pcr') + 0.3) {
      const f = clamp((t - at('pcr')) / Math.max(0.1, end('pcr') - at('pcr')));
      const stage = f < 0.38 ? 0 : f < 0.68 ? 1 : 2;
      therm.set(stage === 0 ? 0.95 : stage === 1 ? 0.45 : 0.72);
      setText(tRead, stage === 0 ? '95 °C' : stage === 1 ? '55 °C' : '72 °C');
      pcrBoxes.forEach((b, i) => op(b, i === stage ? 1 : 0.45));
    }
    if (t >= at('pcrmath') && t <= end('pcrmath') + 0.3) {
      mathG.step(1 + 4.5 * P(t, at('pcrmath') + 0.12, Math.max(0.5, (end('pcrmath') - at('pcrmath')) * 0.65), linear));
    }
    if (t >= at('gel') && t <= end('gel') + 0.4) {
      const p = P(t, at('gel') + 0.25, 2.2, easeOut);
      gelBands.forEach(({ el, y }) => attr(el, 'y', lerp(-116, y, p)));
    }
  };
});
