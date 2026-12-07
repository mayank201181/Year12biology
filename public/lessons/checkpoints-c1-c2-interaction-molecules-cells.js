/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Chain Reaction',
      words: [
        ['Activation energy (Ea)', 'energy barrier molecules must cross to reach the reaction transition state'],
        ['Denaturation', 'loss of tertiary protein structure and active-site shape from excess heat'],
        ['All-or-nothing spike', 'identical +30 mV action potential fired once membrane voltage hits threshold'],
        ['Second messenger [HL]', 'intracellular relay molecule like cAMP amplifying signals from membrane receptors']
      ],
      qs: [
        { q: 'Why is it inaccurate in IB Biology to say boiling "kills" enzymes and freezing "denatures" them?', o: ['Enzymes are living organelles that hibernate in ice', 'Enzymes are non-living proteins: heat denatures tertiary structure while cold only slows collisions reversibly', 'Cold breaks peptide bonds permanently while heat speeds diffusion', 'Boiling raises ΔG while freezing destroys active-site DNA'], a: 1, e: 'Enzymes cannot be killed; high heat breaks weak tertiary bonds (denaturation), whereas cold merely lowers kinetic energy reversibly.' },
        { q: 'When do plant cells carry out cellular respiration?', o: ['Only at night when chloroplasts stop absorbing light', 'Only in roots lacking chlorophyll pigments', 'Continuously, 24 hours a day, to supply ATP for cell processes', 'Only when atmospheric CO₂ drops below 550 ppm'], a: 2, e: 'Plant cells respire continuously day and night; during bright daylight, photosynthesis simply outpaces respiration.' }
      ]
    },
    enzymes: {
      title: 'C1.1 Enzymes & inhibition kinetics',
      words: [
        ['Induced-fit model', 'substrate binding induces active-site conformational change straining target bonds'],
        ['Competitive inhibitor [HL]', 'mimics substrate at active site; Vmax stays unchanged while Km rises'],
        ['Non-competitive inhibitor [HL]', 'binds allosteric site, distorting active site and permanently lowering Vmax'],
        ['End-product inhibition [HL]', 'pathway product allosterically inhibits Enzyme 1, e.g., isoleucine on threonine deaminase'],
        ['Mechanism-based inhibitor [HL]', 'forms permanent covalent active-site bond, e.g., penicillin blocking bacterial transpeptidase']
      ],
      qs: [
        { q: 'Catalase releases 36.0 cm³ of O₂ in 45 s alone and 12.6 cm³ in 45 s with an inhibitor. What is the percentage inhibition?', o: ['35%', '48%', '65%', '75%'], a: 2, e: '45 s = 0.75 min, so v₀ = 48.0 cm³ min⁻¹ and vᵢ = 16.8 cm³ min⁻¹; ((48.0 − 16.8) ÷ 48.0) × 100 = 65%.' },
        { q: 'At high saturating substrate concentration [S], Inhibitor X still lets an enzyme approach its original Vmax. How does Inhibitor X act [HL]?', o: ['Competitively at the active site, because excess substrate outcompetes it', 'Non-competitively at an allosteric site, because Vmax drops permanently', 'Irreversibly by forming covalent peptide bonds with transpeptidase', 'By raising ΔG so products reverse back into reactants'], a: 0, e: 'Remember Comp-Same-Top, NonComp-Drop: restoring Vmax at high [S] proves reversible competitive binding at the active site.' }
      ]
    },
    respiration: {
      title: 'C1.2 Cell respiration & chemiosmosis',
      words: [
        ['ATP hydrolysis', 'cleaving terminal phosphate releases ~30.5 kJ mol⁻¹ for pumps, anabolism and myosin'],
        ['Respirometer', 'uses KOH or soda lime to absorb CO₂ so volume drop equals O₂ uptake'],
        ['Link reaction [HL]', 'matrix oxidative decarboxylation turning 2 pyruvate into 2 acetyl-CoA, 2 CO₂, 2 NADH'],
        ['Krebs cycle [HL]', 'matrix cycle yielding 4 CO₂, 6 NADH, 2 FADH₂ and 2 ATP per glucose'],
        ['Chemiosmosis [HL]', 'H⁺ pumped into mitochondrial intermembrane space flows through ATP synthase to make ATP'],
        ['β-oxidation [HL]', 'aerobic breakdown of fatty acids into 2C acetyl-CoA yielding ~2× energy per gram']
      ],
      qs: [
        { q: 'How do anaerobic respiration products per glucose differ between mammalian muscle and yeast?', o: ['Mammals produce 2 ethanol + 2 CO₂; yeast produces 2 lactate with no CO₂', 'Both yield 2 net ATP in cytosol: mammals make 2 lactate (0 CO₂) while yeast makes 2 ethanol + 2 CO₂', 'Mammals yield 32 ATP anaerobically; yeast yields 2 ATP in mitochondria', 'Both release 6 CO₂ and use oxygen as terminal electron acceptor'], a: 1, e: 'Anaerobic glycolysis yields 2 net ATP and restores NAD⁺ in cytosol, producing 2 lactate (0 CO₂) in mammals vs 2 ethanol + 2 CO₂ in yeast.' },
        { q: 'In mitochondrial oxidative phosphorylation, where do H⁺ ions accumulate and what acts as the terminal electron acceptor [HL]?', o: ['Matrix; NAD⁺ accepts electrons to form pyruvate', 'Thylakoid lumen; NADP⁺ accepts electrons to form NADPH', 'Cytosol; glucose accepts electrons to form lactate', 'Intermembrane space (Mito-IMS); O₂ accepts electrons and protons to form H₂O'], a: 3, e: 'ETC complexes pump H⁺ from matrix into the intermembrane space, while ½ O₂ + 2e⁻ + 2H⁺ → H₂O at the end of the chain.' }
      ]
    },
    photosynthesis: {
      title: 'C1.3 Photosynthesis & Calvin cycle',
      words: [
        ['Action spectrum', 'rate of photosynthesis plotted against wavelength, matching pigment light absorption'],
        ['Retention factor (Rf)', 'dimensionless ratio of pigment distance divided by solvent-front distance'],
        ['FACE experiment', 'open-air forest rings elevating CO₂ to ~550 ppm to test carbon fixation'],
        ['Photolysis [HL]', 'light-driven water splitting at PSII releasing 4 H⁺, 4 e⁻ and O₂'],
        ['RuBisCO [HL]', 'stroma enzyme fixing CO₂ onto 5C RuBP to produce two 3C GP'],
        ['Calvin cycle [HL]', 'stroma cycle consuming 18 ATP and 12 NADPH per glucose synthesized']
      ],
      qs: [
        { q: 'On a TLC plate with solvent front 8.0 cm, chlorophyll b travels 3.6 cm and β-carotene travels 7.6 cm. What is the Rf of chlorophyll b?', o: ['0.45 (unitless)', '0.45 cm', '0.95 (unitless)', '2.22 (unitless)'], a: 0, e: 'Rf = d_pigment ÷ d_solvent = 3.6 ÷ 8.0 = 0.45, and Rf is always a dimensionless ratio between 0 and 1.' },
        { q: 'How many molecules of ATP and NADPH does the Calvin cycle consume to synthesize 2 molecules of glucose [HL]?', o: ['9 ATP and 6 NADPH', '18 ATP and 12 NADPH', '36 ATP and 24 NADPH', '72 ATP and 12 NADPH'], a: 2, e: '1 net TP costs 9 ATP + 6 NADPH; 1 glucose (2 TP) costs 18 ATP + 12 NADPH; therefore 2 glucose consume 36 ATP and 24 NADPH.' }
      ]
    },
    signaling: {
      title: 'C2.1 Chemical signaling [HL]',
      words: [
        ['Quorum sensing [HL]', 'density-dependent autoinducer signaling switching on Vibrio fischeri luciferase bioluminescence'],
        ['GPCR [HL]', '7-transmembrane receptor activating G-protein and adenylyl cyclase to generate cAMP'],
        ['Receptor tyrosine kinase [HL]', 'insulin receptor using autophosphorylation to fuse GLUT4 glucose transporter vesicles'],
        ['Intracellular receptor [HL]', 'cytoplasmic or nuclear receptor bound by non-polar steroids acting as transcription factor'],
        ['Signal amplification [HL]', 'phosphorylation cascade multiplying one hormone binding event into thousands of active enzymes']
      ],
      qs: [
        { q: 'Why does epinephrine trigger liver glycogenolysis within seconds whereas oestradiol reshapes target cells over hours [HL]?', o: ['Epinephrine diffuses through membranes faster because it is a lipid', 'Epinephrine uses a membrane GPCR and cAMP kinase cascade on existing enzymes; oestradiol alters gene transcription and new protein synthesis', 'Oestradiol blocks adenylyl cyclase until cAMP accumulates in the nucleus', 'Epinephrine requires GLUT4 exocytosis while oestradiol opens Na⁺ pores'], a: 1, e: 'Polar epinephrine activates pre-existing glycogen phosphorylase rapidly via cAMP, whereas non-polar oestradiol acts as a nuclear transcription factor.' },
        { q: 'If 1 epinephrine activates 10 G-proteins, each makes 100 cAMP, and each activates 50 enzymes, how many enzymes do 3 epinephrine ligands activate [HL]?', o: ['50,000 enzymes', '15,000 enzymes', '150,000 enzymes', '300,000 enzymes'], a: 2, e: 'Per ligand: 10 × 100 × 50 = 50,000 enzymes; multiplied by 3 epinephrine molecules gives 150,000 active enzymes.' }
      ]
    },
    neural: {
      title: 'C2.2 Action potentials & synapses',
      words: [
        ['Resting potential', '−70 mV maintained by Na⁺/K⁺ pump (3 out, 2 in) and K⁺ leak'],
        ['Depolarization & repolarization', 'voltage-gated Na⁺ influx (+30 mV) followed by voltage-gated K⁺ efflux'],
        ['Saltatory conduction', 'fast 50–120 m s⁻¹ impulse leaping between myelinated nodes of Ranvier'],
        ['Cholinergic synapse', 'Ca²⁺ influx triggers ACh exocytosis, opening postsynaptic Na⁺ channels until AChE clears it'],
        ['Spatial vs temporal summation [HL]', 'integrating EPSPs and IPSPs from multiple neurons or rapid repeats from one'],
        ['Local anaesthetic [HL]', 'lidocaine blocks voltage-gated Na⁺ channels in nociceptors to halt pain impulses']
      ],
      qs: [
        { q: 'A 1.2 m motor axon conducts at 80 m s⁻¹ when myelinated versus 1.5 m s⁻¹ when unmyelinated. What are the two travel times?', o: ['15 ms myelinated vs 800 ms unmyelinated', '0.15 ms myelinated vs 8.0 ms unmyelinated', '96 ms myelinated vs 1.8 ms unmyelinated', '150 ms myelinated vs 80 ms unmyelinated'], a: 0, e: 't = d ÷ v: myelinated = 1.2 ÷ 80 = 0.015 s = 15 ms; unmyelinated = 1.2 ÷ 1.5 = 0.80 s = 800 ms (over 53× faster).' },
        { q: 'A resting neuron (−70 mV, threshold −55 mV) receives two +9 mV EPSPs and one −6 mV IPSP simultaneously. What happens [HL]?', o: ['Membrane hits −46 mV and fires a taller +45 mV spike', 'Membrane stays at −70 mV because ACh cannot cross the cleft', 'Membrane reaches −58 mV, still below −55 mV threshold, so no action potential fires', 'Membrane reaches −52 mV and triggers an all-or-nothing spike'], a: 2, e: 'Spatial summation gives ΔV = (+9) + (+9) + (−6) = +12 mV → Vm = −70 + 12 = −58 mV, which is still more negative than −55 mV.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
