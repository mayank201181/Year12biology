/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    "cold": {
      "title": "Chain Reaction",
      "words": [
        [
          "Blood CO₂ & pH",
          "rising exercise CO₂ lowers blood pH, stimulating the medulla to speed breathing"
        ],
        [
          "Vaccines",
          "deliver harmless antigens or mRNA so your immune system builds memory cells"
        ],
        [
          "Auxin (IAA)",
          "accumulates on a shoot's shaded side, elongating shaded cells toward light"
        ],
        [
          "Energy vs matter",
          "energy flows one way and escapes as heat; matter cycles continuously"
        ]
      ],
      "qs": [
        {
          "q": "What is the primary chemical trigger that makes you breathe faster during exercise?",
          "o": [
            "Plummeting oxygen concentration directly inside lung alveoli",
            "Rising blood CO₂ lowering blood pH, detected by chemoreceptors",
            "Lactic acid activating voluntary motor neurons in the cerebral cortex",
            "Antibodies stimulating diaphragm contraction in the bloodstream"
          ],
          "a": 1,
          "e": "Exercise CO₂ forms carbonic acid, dropping blood pH; chemoreceptors signal the medulla oblongata to raise heart and ventilation rates."
        },
        {
          "q": "How do decomposers interact with energy and matter in an ecosystem?",
          "o": [
            "They recycle both chemical energy and carbon atoms back to plants",
            "They recycle mineral matter and carbon, while energy flows one way as heat",
            "They convert respiratory heat back into sunlight for producers",
            "They stop matter from cycling so trophic chains can reach ten levels"
          ],
          "a": 1,
          "e": "Ecosystems are closed for matter (recycled by saprotrophic decomposers) but open for energy, which dissipates one way as heat."
        }
      ]
    },
    "nerves": {
      "title": "C3.1 Reflexes, medulla & hormones",
      "words": [
        [
          "Spinal reflex arc",
          "fast involuntary receptor-sensory-relay-motor-effector loop bypassing conscious cerebral cortex"
        ],
        [
          "SAME DAVE",
          "Sensory Afferent enters Dorsal root; Motor Efferent exits Ventral root"
        ],
        [
          "Medulla oblongata",
          "autonomic control centre regulating heart and ventilation rates via negative feedback"
        ],
        [
          "Cardiac output (CO)",
          "blood pumped per minute: heart rate times stroke volume, divided by 1,000 for dm³"
        ],
        [
          "Hypothalamus–pituitary",
          "neurosecretory bridge regulating anterior pituitary via portal blood and posterior via axons"
        ],
        [
          "Pineal melatonin",
          "darkness-secreted hormone controlled via the SCN to synchronize circadian sleep rhythms"
        ]
      ],
      "qs": [
        {
          "q": "In a spinal pain-withdrawal reflex arc, through which roots do sensory and motor neurons pass?",
          "o": [
            "Sensory enters via the ventral root; motor exits via the dorsal root",
            "Both sensory and motor neurons enter and exit only through the ventral root",
            "Sensory enters via the dorsal root; motor exits via the ventral root",
            "Sensory bypasses the spinal cord directly to the cerebellum"
          ],
          "a": 2,
          "e": "Remember SAME DAVE: Sensory (Afferent) neurons enter via the Dorsal root, synapse with a grey-matter relay neuron, and Motor (Efferent) neurons exit via the Ventral root."
        },
        {
          "q": "During a 400 m sprint, an athlete's heart rate reaches 160 beats min⁻¹ and stroke volume is 115 cm³. What is the cardiac output in dm³ min⁻¹?",
          "o": [
            "4.5 dm³ min⁻¹",
            "14.7 dm³ min⁻¹",
            "18.4 dm³ min⁻¹",
            "184.0 dm³ min⁻¹"
          ],
          "a": 2,
          "e": "CO = HR × SV = 160 × 115 = 18,400 cm³ min⁻¹; dividing by 1,000 converts to 18.4 dm³ min⁻¹."
        }
      ]
    },
    "tropisms": {
      "title": "C3.1 Plant tropisms & feedback [SL/HL]",
      "words": [
        [
          "Positive phototropism",
          "shoots bend toward unilateral blue light as shaded-side auxin speeds elongation"
        ],
        [
          "PIN3 efflux carriers [HL]",
          "membrane proteins relocalizing to shaded cell flanks to pump IAA laterally"
        ],
        [
          "Acid-growth [HL]",
          "auxin-driven H⁺-ATPase pumps acidify cell walls to pH 4.5–5.0"
        ],
        [
          "Expansins [HL]",
          "acid-activated proteins breaking cellulose hydrogen bonds so turgor stretches cells"
        ],
        [
          "Ethylene (C₂H₄) [HL]",
          "gaseous hormone driving climacteric fruit ripening via self-amplifying positive feedback"
        ]
      ],
      "qs": [
        {
          "q": "[HL] Unilateral blue light shines from the left on a coleoptile with an impermeable mica sheet inserted halfway into its shaded right side. What happens?",
          "o": [
            "The shoot bends sharply toward the left light because auxin stays on the lit side",
            "The shoot fails to bend toward the light because mica blocks downward IAA transport",
            "PIN3 pumps reverse direction and curve the shoot away from light",
            "Ethylene immediately softens the mica sheet so normal bending occurs"
          ],
          "a": 1,
          "e": "PIN3 pumps IAA laterally to the shaded right side, but impermeable mica blocks downward transport to the elongation zone, preventing differential elongation."
        },
        {
          "q": "[HL] Why is climacteric fruit ripening driven by ethylene classified as positive feedback?",
          "o": [
            "Ethylene shuts down amylase and halts sugar production once fruit turns yellow",
            "Ethylene activates ripening enzymes and stimulates even more ethylene synthesis",
            "Ethylene acts only in roots to inhibit cell elongation downward",
            "Ethylene maintains constant fruit firmness by neutralizing pectinase"
          ],
          "a": 1,
          "e": "Ethylene triggers pectinase, amylase, and chlorophyll breakdown while amplifying its own synthesis, rapidly synchronizing ripening across fruits."
        }
      ]
    },
    "immunity": {
      "title": "C3.2 Clotting, immunity, vaccines & AMR",
      "words": [
        [
          "Blood clotting cascade",
          "platelets release clotting factors converting prothrombin to thrombin, turning soluble fibrinogen into insoluble fibrin"
        ],
        [
          "Antigen-presenting cell",
          "macrophage displaying digested pathogen fragments on surface MHC proteins"
        ],
        [
          "Clonal expansion",
          "mitosis of cytokine-activated B-cells into antibody-secreting plasma cells and memory cells"
        ],
        [
          "Secondary response (F-H-L)",
          "memory cells produce faster onset, higher peak antibodies, and longer persistence"
        ],
        [
          "Herd immunity (p_c)",
          "minimum immune fraction (1 − 1/R₀) halting population transmission chains"
        ],
        [
          "Antimicrobial resistance",
          "Darwinian natural selection of pre-existing mutated or plasmid-carrying resistant bacteria"
        ]
      ],
      "qs": [
        {
          "q": "Measles has a basic reproduction number R₀ = 16. Using p_c = 1 − 1/R₀, what minimum percentage of the population must be immune for herd immunity?",
          "o": [
            "37.5%",
            "80.0%",
            "93.8%",
            "98.4%"
          ],
          "a": 2,
          "e": "p_c = 1 − 1/16 = 15/16 = 0.9375, which rounds to 93.8% immune coverage."
        },
        {
          "q": "Why do antibiotics fail against viral infections such as influenza or HIV?",
          "o": [
            "Viruses rapidly learn to digest antibiotics inside their lysosomes",
            "Antibiotics target prokaryotic features like peptidoglycan walls and 70S ribosomes that viruses lack",
            "Antibiotics bind exclusively to human memory B-cells instead of pathogens",
            "Viruses live inside fibrin clots where antibiotics cannot dissolve"
          ],
          "a": 1,
          "e": "Antibiotics disrupt prokaryotic peptidoglycan cell walls or 70S ribosomes; viruses are acellular and possess neither structure."
        }
      ]
    },
    "ecology": {
      "title": "C4.1 Sampling, chi-squared & communities",
      "words": [
        [
          "Lincoln index",
          "capture-mark-recapture estimate N = (M × n) / m for motile populations"
        ],
        [
          "Carrying capacity (K)",
          "maximum sustainable population where natality plus immigration equals mortality plus emigration"
        ],
        [
          "Chi-squared test (2 × 2)",
          "tests species association with df = 1 and critical value 3.841 at p = 0.05"
        ],
        [
          "Mutualism (+/+)",
          "both species benefit, as in legume-Rhizobium, mycorrhizae, and coral-zooxanthellae"
        ],
        [
          "Predator–prey lag",
          "coupled oscillations where predator population peaks always trail prey peaks"
        ],
        [
          "Top-down vs bottom-up",
          "predators limiting lower levels versus abiotic nutrients limiting primary producers"
        ]
      ],
      "qs": [
        {
          "q": "Field ecologists mark 75 woodlice and later catch 80 with 15 marked (N = 400). How would the estimate be biased if rain washed off half the marks?",
          "o": [
            "N would be underestimated because M gets larger",
            "N would be overestimated because recaptured marked m shrinks in the denominator",
            "N would remain unchanged because total sample n stays 80",
            "The Lincoln index would equal zero"
          ],
          "a": 1,
          "e": "In N = (M × n) / m, lost marks reduce denominator m, making the calculated population size N an overestimate."
        },
        {
          "q": "In a 2 × 2 rocky-shore chi-squared test (df = 1, critical value 3.841), χ² = 14.06 and observed 'Both present' (45) exceeds expected (36). What is the valid conclusion?",
          "o": [
            "Accept H₀; barnacles and dogwhelks are distributed independently",
            "Reject H₀; there is a statistically significant negative association",
            "Reject H₀; there is a statistically significant positive association",
            "Reject H₀; this proves barnacles and dogwhelks have a mutualistic relationship"
          ],
          "a": 2,
          "e": "Since 14.06 > 3.841, reject H₀; O (45) > E (36) indicates a significant positive association, though χ² alone never proves mutualism."
        }
      ]
    },
    "energy": {
      "title": "C4.2 Energy pyramids, NPP & carbon",
      "words": [
        [
          "Pyramid of energy",
          "always upright stepped horizontal bars in kJ m⁻² yr⁻¹ showing ~10% trophic transfer"
        ],
        [
          "Net Primary Productivity",
          "chemical biomass energy remaining after plant respiration (NPP = GPP − R)"
        ],
        [
          "Peat bog carbon sink",
          "waterlogged acidic anaerobic conditions inhibiting saprotrophic decomposers so carbon accumulates"
        ],
        [
          "Ocean acidification",
          "dissolved CO₂ releases H⁺ that consumes carbonate ions, starving coral CaCO₃"
        ],
        [
          "Keeling curve sawtooth",
          "annual ~5–7 ppm CO₂ wave driven by Northern Hemisphere summer photosynthesis versus winter respiration"
        ]
      ],
      "qs": [
        {
          "q": "Meadow grasses have GPP = 24,000 kJ m⁻² yr⁻¹ and respire 14,400 kJ m⁻² yr⁻¹. Primary consumers build 1,152 kJ m⁻² yr⁻¹. What is the NPP and transfer efficiency?",
          "o": [
            "NPP = 9,600 kJ m⁻² yr⁻¹; efficiency = 12%",
            "NPP = 14,400 kJ m⁻² yr⁻¹; efficiency = 8%",
            "NPP = 9,600 kJ m⁻² yr⁻¹; efficiency = 4.8%",
            "NPP = 38,400 kJ m⁻² yr⁻¹; efficiency = 3%"
          ],
          "a": 0,
          "e": "NPP = 24,000 − 14,400 = 9,600 kJ m⁻² yr⁻¹; trophic transfer efficiency = (1,152 ÷ 9,600) × 100 = 12%."
        },
        {
          "q": "What causes the yearly ~5–7 ppm zig-zag oscillation superimposed on the rising Mauna Loa Keeling curve?",
          "o": [
            "Earth moving closer to and farther from the Sun along its elliptical orbit",
            "Volcanic eruptions on Hawaii releasing CO₂ strictly every November",
            "Northern Hemisphere seasonal shifts between summer photosynthesis drawdown and winter respiration",
            "Seasonal inversions of marine energy pyramids during winter storms"
          ],
          "a": 2,
          "e": "Northern Hemisphere forests draw CO₂ down from May to September via photosynthesis and release CO₂ from October to April via respiration and decay."
        }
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
