/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Polar Opposites',
      words: [
        ['Polar covalent bond', 'unequal electron sharing holding O and H within one water molecule'],
        ['Hydrogen bond', 'weak electrostatic attraction between adjacent polar water molecules'],
        ['Antiparallel DNA', 'two strands running in opposite directions, 5\u2032\u21923\u2032 opposite 3\u2032\u21905\u2032'],
        ['Resolution', 'minimum distance separating two points; light microscopy caps near 200 nm']
      ],
      qs: [
        { q: 'Which bond links the oxygen and hydrogen atoms INSIDE a single water molecule?', o: ['Intermolecular hydrogen bond', 'Polar covalent bond', 'Phosphodiester bond', 'Ionic bond'], a: 1, e: 'Within one H\u2082O molecule, O and H share electrons unequally in polar covalent bonds; hydrogen bonds form between neighbouring molecules.' },
        { q: 'Why do antibiotics fail to treat influenza or other viral infections?', o: ['Viruses rapidly pump antibiotics out through nuclear pores', 'Viral capsids are made of waterproof cellulose', 'Viruses lack peptidoglycan cell walls and 70S ribosomes targeted by antibiotics', 'Antibiotics only work above 200 nm resolution'], a: 2, e: 'Antibiotics disrupt bacterial peptidoglycan walls or 70S ribosomes, both of which viruses completely lack.' }
      ]
    },
    water: {
      title: 'A1.1 Water as the medium of life',
      words: [
        ['Cohesion', 'hydrogen bonding between water molecules pulling xylem columns and causing surface tension'],
        ['Adhesion', 'hydrogen bonding between water and polar surfaces driving capillary action'],
        ['Hydration shell', 'polar water molecules surrounding ions or polar solutes to dissolve them'],
        ['Specific heat capacity', 'high thermal energy needed to raise water temperature (4.18 J g\u207b\u00b9 \u00b0C\u207b\u00b9)'],
        ['Thermal conductivity', 'rate of heat transfer, roughly 25 times faster in water than air'],
        ['Goldilocks zone [HL]', 'orbital distance around a star permitting stable liquid surface water']
      ],
      qs: [
        { q: 'Water (18 g mol\u207b\u00b9) stays liquid up to 100 \u00b0C while methane (16 g mol\u207b\u00b9) boils at \u2212161.5 \u00b0C. What causes this difference?', o: ['Polar bent H\u2082O forms intermolecular hydrogen bonds; non-polar CH\u2084 does not', 'Water molecules have much stronger covalent bonds than methane', 'Methane has a higher density and buoyancy than water', 'Water molecules are linear and completely symmetrical'], a: 0, e: 'Electronegative oxygen makes bent H\u2082O polar, creating an extensive hydrogen-bond network requiring large heat energy to break.' },
        { q: 'Which adaptation counters water\u2019s high thermal conductivity (~25\u00d7 faster heat loss than air) in the ringed seal?', o: ['Hollow air-filled bones', 'Cellulose surface coat', 'Thick insulating blubber layer', 'Hydrophilic xylem vessels'], a: 2, e: 'Water conducts heat rapidly away from warm marine mammals, so ringed seals rely on thick insulating blubber.' }
      ]
    },
    nucleic: {
      title: 'A1.2 Nucleic acids & DNA proof',
      words: [
        ['Phosphodiester bond', 'covalent condensation bond linking 3\u2032-OH of one sugar to 5\u2032-phosphate'],
        ['Purines vs pyrimidines', 'two-ring A and G pair with one-ring C, T or U'],
        ['Chargaff\u2019s rules [HL]', 'double-stranded DNA obeys %A = %T and %C = %G'],
        ['Hershey\u2013Chase [HL]', '1952 phage experiment proving DNA (\u00b3\u00b2P in pellet) is genetic material'],
        ['Nucleosome [HL]', '146\u2013147 bp DNA wrapped around an 8-histone octamer plus H1 linker']
      ],
      qs: [
        { q: 'A DNA strand reads 5\u2032-ATGCAAGT-3\u2032. What is the complementary DNA strand written in the 5\u2032 \u2192 3\u2032 direction?', o: ['5\u2032-TACGTTCA-3\u2032', '5\u2032-ACTTGCAT-3\u2032', '5\u2032-ACUUGCAU-3\u2032', '5\u2032-ATGCAAGT-3\u2032'], a: 1, e: 'Align the antiparallel complement 3\u2032-TACGTTCA-5\u2032 first, then reverse it to read 5\u2032-ACTTGCAT-3\u2032.' },
        { q: 'In the 1952 Hershey\u2013Chase experiment, where did radioactive \u00b3\u00b2P concentrate after blending and centrifugation?', o: ['In the supernatant with empty protein coats', 'Equally split between supernatant and pellet', 'Destroyed by blender shearing', 'In the bacterial pellet inside infected E. coli cells'], a: 3, e: '\u00b3\u00b2P labelled phage DNA phosphate groups, which entered E. coli cells in the pellet and passed to progeny phages.' }
      ]
    },
    cells: {
      title: 'A2.2 Cells, microscopy & endosymbiosis',
      words: [
        ['Atypical eukaryotes', 'multinucleated muscle fibres, aseptate fungal hyphae and giant single-celled Acetabularia'],
        ['TEM vs SEM', 'TEM resolves ~0.1\u20131 nm 2D internal ultrastructure; SEM resolves 3D surfaces'],
        ['Magnification formula', 'M = I \u00f7 A after converting image and actual sizes to identical units'],
        ['Prokaryote', '0.5\u20135 \u00b5m cell with naked nucleoid DNA, 70S ribosomes and binary fission'],
        ['Endosymbiosis [HL]', 'mitochondria and chloroplasts evolved from engulfed bacteria (MAD-70B evidence)'],
        ['Differential gene expression [HL]', 'switching specific gene subsets on or off to differentiate cells']
      ],
      qs: [
        { q: 'A TEM scale bar labelled 0.5 \u00b5m measures 25 mm on a micrograph, and a mitochondrion measures 60 mm. What is the actual organelle length?', o: ['0.24 \u00b5m', '1.2 \u00b5m', '12 \u00b5m', '120 \u00b5m'], a: 1, e: 'M = 25,000 \u00b5m \u00f7 0.5 \u00b5m = \u00d750,000; then A = 60,000 \u00b5m \u00f7 50,000 = 1.2 \u00b5m (60 \u00f7 25 = 2.4 \u00d7 0.5 \u00b5m).' },
        { q: 'Which combination of traits best supports the endosymbiotic origin of mitochondria [HL]?', o: ['Cellulose wall, 80S ribosomes and mitosis', 'Single membrane, linear histone DNA and centrioles', 'Double membrane, circular naked DNA, 70S ribosomes and binary fission', 'Chitin wall, large central vacuole and starch granules'], a: 2, e: 'Mitochondria retain bacterial features: double membrane, circular naked DNA, 70S ribosomes, binary fission and prokaryotic rRNA homology.' }
      ]
    },
    origins: {
      title: 'A2.1 Origins of cells & LUCA [HL]',
      words: [
        ['Miller\u2013Urey (1953)', 'sparked CH\u2084, NH\u2083, H\u2082 and steam to produce amino acids abiotically'],
        ['Protocell vesicle', 'amphipathic fatty-acid bilayer enclosing distinct internal prebiotic chemistry'],
        ['Ribozyme', 'folded catalytic RNA molecule, preserved in modern ribosome rRNA'],
        ['LUCA', 'Last Universal Common Ancestor of surviving life (~3.8\u20134.2 Ga), not first cell'],
        ['Alkaline hydrothermal vents', 'deep-sea mineral pores generating natural transmembrane H\u207a gradients'],
        ['Stromatolites', 'fossilized layered microbial mats dating back ~3.5 billion years']
      ],
      qs: [
        { q: 'How does the RNA World hypothesis resolve the evolutionary chicken-and-egg paradox between DNA and proteins [HL]?', o: ['RNA both stores genetic sequence information and catalyses reactions as ribozymes', 'RNA contains 20 different amino acids for catalysis', 'RNA forms double-stranded histone nucleosomes without enzymes', 'RNA prevents atmospheric oxygen from oxidizing lipids'], a: 0, e: 'RNA acts simultaneously as a replicating template and a folded catalytic ribozyme (still seen in rRNA forming peptide bonds).' },
        { q: 'Why did Louis Pasteur\u2019s 1859 swan-neck flask experiment show spontaneous cell generation cannot occur today [HL]?', o: ['Boiling destroyed all water polarity inside the broth', 'Sterile broth stayed microbe-free; modern O\u2082 oxidizes polymers and microbes eat monomers', 'Glass flasks blocked ultraviolet radiation from reaching amino acids', 'Modern oceans lack iron-sulfur vents completely'], a: 1, e: 'Pasteur proved cells arise only from pre-existing cells; today oxidizing O\u2082 and hungry microbes prevent abiotic cell origin.' }
      ]
    },
    viruses: {
      title: 'A2.3 Viruses & rapid evolution [HL]',
      words: [
        ['Capsid', 'protective viral protein shell built from repeating capsomere subunits'],
        ['Reverse transcriptase', 'HIV enzyme synthesizing complementary DNA from an RNA template'],
        ['Prophage', 'dormant phage DNA integrated into a bacterial chromosome during lysogeny'],
        ['Convergent viral origins', 'no universal viral gene; progressive, regressive and virus-first hypotheses'],
        ['Antigenic drift vs shift', 'drift is gradual point mutations; shift is abrupt 8-segment reassortment'],
        ['HAART', 'combination multi-drug antiretroviral therapy preventing simultaneous HIV resistance']
      ],
      qs: [
        { q: 'What happens to bacteriophage lambda during the lysogenic cycle before host stress occurs [HL]?', o: ['Phage lysozyme immediately bursts the E. coli cell wall', 'Integrase inserts phage DNA as a repressed prophage copied by binary fission', 'Reverse transcriptase converts phage RNA into host lipids', 'Eight segmented RNA strands reassort inside the capsid'], a: 1, e: 'In lysogeny, a repressor protein silences lytic genes so the integrated prophage is copied passively as the bacterium divides.' },
        { q: 'Why do RNA viruses like HIV and influenza evolve orders of magnitude faster than DNA organisms [HL]?', o: ['They divide by eukaryotic mitosis every few minutes', 'Their cell walls block all host repair proteins', 'RNA polymerase and reverse transcriptase lack 3\u2032\u21925\u2032 exonuclease proofreading', 'They contain both DNA and RNA genomes inside every capsid'], a: 2, e: 'Without 3\u2032\u21925\u2032 proofreading, RdRp and reverse transcriptase introduce frequent mutations across rapid, huge viral generations.' }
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
