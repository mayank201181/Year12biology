/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Tipping Point",
    "words": [
      [
        "ADH (antidiuretic hormone)",
        "inserts collecting-duct aquaporins to reabsorb water and concentrate urine"
      ],
      [
        "Hardy–Weinberg q² [HL]",
        "recessive phenotype proportion; take square root to find allele frequency q"
      ],
      [
        "Biochemical oxygen demand",
        "oxygen used by aerobic saprotrophic bacteria decomposing dead algae and plants"
      ],
      [
        "Enhanced greenhouse effect",
        "greenhouse gases absorbing and re-radiating long-wave infrared emitted by Earth"
      ]
    ],
    "qs": [
      {
        "q": "In a Hardy–Weinberg population, 9% of individuals show an autosomal recessive trait. What is the recessive allele frequency q?",
        "o": [
          "q = 0.09",
          "q = 0.30",
          "q = 0.70",
          "q = 0.42"
        ],
        "a": 1,
        "e": "The recessive phenotype frequency is q² = 0.09, so q = √0.09 = 0.30 (and p = 0.70)."
      },
      {
        "q": "What is the main direct effect of high ADH secretion on human urine production?",
        "o": [
          "Large volume of dilute urine",
          "Zero glucose reabsorption in the PCT",
          "Small volume of concentrated hypertonic urine",
          "Increased glomerular filtration of plasma proteins"
        ],
        "a": 2,
        "e": "ADH is anti-diuretic: it inserts aquaporins into the collecting duct so more water is reabsorbed into blood, yielding concentrated urine."
      }
    ]
  },
  "repro": {
    "title": "D3.1 Reproduction & menstrual hormones",
    "words": [
      [
        "FSH & Oestrogen",
        "pituitary FSH grows follicles secreting oestrogen to thicken the endometrium"
      ],
      [
        "LH surge (Day 14)",
        "positive-feedback spike from peak oestrogen triggering ovulation and corpus luteum formation"
      ],
      [
        "Progesterone",
        "corpus luteum hormone maintaining vascular endometrium and inhibiting FSH and LH"
      ],
      [
        "Gibberellin & Amylase",
        "water-triggered germination hormone inducing aleurone amylase to hydrolyse seed starch"
      ],
      [
        "Acrosome & Cortical [HL]",
        "sperm enzymes digest zona pellucida; cortical granules harden it blocking polyspermy"
      ],
      [
        "Oxytocin loop [HL]",
        "positive feedback where cervical stretch boosts pituitary oxytocin and uterine contractions"
      ]
    ],
    "qs": [
      {
        "q": "How does sustained high oestrogen around Days 12–13 trigger ovulation on Day 14 of the menstrual cycle?",
        "o": [
          "It locks negative feedback on to stop all pituitary secretion",
          "It flips hypothalamic–pituitary response to positive feedback, causing an LH surge",
          "It directly destroys the corpus luteum to start menstruation",
          "It prevents FSH receptors from binding inside ovarian follicles"
        ],
        "a": 1,
        "e": "Sustained peak oestrogen switches from negative to positive feedback, triggering the explosive anterior pituitary LH surge that ruptures the mature follicle."
      },
      {
        "q": "How do combined oral contraceptive pills prevent pregnancy?",
        "o": [
          "Steady synthetic oestrogen and progesterone keep negative feedback on, suppressing FSH and LH",
          "They trigger multiple LH surges each week to exhaust follicles",
          "They block gibberellin synthesis in uterine cells",
          "They stimulate continuous oxytocin secretion to prevent implantation"
        ],
        "a": 0,
        "e": "Steady synthetic oestrogen and progesterone maintain negative feedback on the pituitary, suppressing FSH and LH so no follicle matures or ovulates."
      }
    ]
  },
  "homeo": {
    "title": "D3.3 Homeostasis & kidney nephron",
    "words": [
      [
        "Negative feedback",
        "receptors and antagonistic effectors reverse deviations to restore an internal setpoint"
      ],
      [
        "Insulin vs Glucagon",
        "β-cell insulin drives GLUT4 uptake and glycogenesis; α-cell glucagon drives glycogenolysis"
      ],
      [
        "Type 1 vs Type 2 diabetes",
        "Type 1 destroys β cells; Type 2 causes target-cell insulin resistance"
      ],
      [
        "Ultrafiltration [HL]",
        "high glomerular pressure filters small solutes across basement membrane and podocyte slits"
      ],
      [
        "Loop of Henle [HL]",
        "countercurrent multiplier pumping Na⁺/Cl⁻ out of ascending limb creating salty medulla"
      ],
      [
        "Aquaporins [HL]",
        "ADH-inserted water channels in collecting duct allowing osmotic water recovery"
      ]
    ],
    "qs": [
      {
        "q": "Which response occurs when blood glucose drops too low during fasting or prolonged exercise?",
        "o": [
          "Pancreatic β cells secrete insulin to stimulate liver glycogenesis",
          "Pancreatic α cells secrete glucagon to trigger liver glycogenolysis and gluconeogenesis",
          "Collecting duct cells remove aquaporins to excrete excess glycogen",
          "Skin arterioles vasodilate to convert amino acids into insulin"
        ],
        "a": 1,
        "e": "Low blood glucose stimulates pancreatic α cells to release glucagon, prompting liver cells to hydrolyse glycogen (glycogenolysis) and synthesise glucose (gluconeogenesis)."
      },
      {
        "q": "Glomerular filtrate forms at 120 cm³ min⁻¹. Under high ADH, 99.6% is reabsorbed instead of 99.0%. What is the dehydrated urine rate [HL]?",
        "o": [
          "1.20 cm³ min⁻¹",
          "0.96 cm³ min⁻¹",
          "0.48 cm³ min⁻¹",
          "0.12 cm³ min⁻¹"
        ],
        "a": 2,
        "e": "Unreabsorbed fraction = 100% − 99.6% = 0.4% = 0.004; urine rate = 120 × 0.004 = 0.48 cm³ min⁻¹ (60% less than 1.2 cm³ min⁻¹)."
      }
    ]
  },
  "genetics": {
    "title": "D3.2 Inheritance, pedigrees & χ²",
    "words": [
      [
        "Codominance (ABO)",
        "both Iᴬ and Iᴮ alleles are fully expressed together in blood group AB"
      ],
      [
        "Hemizygous male",
        "XY male carrying a single X-linked allele such as haemophilia XʰY"
      ],
      [
        "Pedigree trio clue",
        "unaffected parents with an affected child prove recessive inheritance"
      ],
      [
        "Polygenic variation",
        "two or more additive genes plus environment produce continuous bell-shaped traits"
      ],
      [
        "Autosomal linkage [HL]",
        "two loci on one chromosome travel together unless separated by crossing over"
      ],
      [
        "Chi-squared test [HL]",
        "χ² = Σ(O−E)²/E with df = n−1; exceeding critical value rejects H₀"
      ]
    ],
    "qs": [
      {
        "q": "In a pedigree, two unaffected parents have an affected daughter. What mode of inheritance does this confirm?",
        "o": [
          "Autosomal dominant",
          "X-linked dominant",
          "X-linked recessive",
          "Autosomal recessive"
        ],
        "a": 3,
        "e": "Unaffected parents having an affected child proves recessive inheritance, and an affected daughter with an unaffected father rules out X-linked recessive."
      },
      {
        "q": "A Drosophila dihybrid test cross of 400 flies yields 168 and 172 parental plus 32 and 28 recombinant offspring. What is the recombination frequency [HL]?",
        "o": [
          "7.5%",
          "15%",
          "30%",
          "42%"
        ],
        "a": 1,
        "e": "Total recombinants = 32 + 28 = 60; RF = (60 ÷ 400) × 100% = 15%."
      }
    ]
  },
  "evolve": {
    "title": "D4.1 Natural selection & Hardy–Weinberg",
    "words": [
      [
        "Natural selection",
        "differential survival and reproduction on pre-existing random variation shifting allele frequencies"
      ],
      [
        "Sexual selection",
        "intrasexual competition or intersexual mate choice boosting mating success despite costs"
      ],
      [
        "Three selection modes [HL]",
        "stabilizing narrows variance, directional shifts mean, disruptive creates bimodal split"
      ],
      [
        "Hardy–Weinberg [HL]",
        "p+q=1 and p²+2pq+q²=1 under five strict no-evolution assumptions"
      ],
      [
        "Genetic drift [HL]",
        "random allele frequency shifts by chance in small populations, ignoring fitness"
      ],
      [
        "Bottleneck & Founder [HL]",
        "catastrophe or tiny colonising subgroup leaving an unrepresentative allele sample"
      ]
    ],
    "qs": [
      {
        "q": "How does a hospital population of Staphylococcus aureus evolve resistance to methicillin (MRSA)?",
        "o": [
          "Methicillin causes bacteria to mutate purposefully so they become immune",
          "Pre-existing randomly mutated resistant bacteria survive methicillin and pass resistance alleles on",
          "Bacteria learn to pump out antibiotics and inherit acquired behaviour",
          "Disruptive selection eliminates all plasmids before exposure"
        ],
        "a": 1,
        "e": "Random mutation or plasmid acquisition occurs before exposure; methicillin acts as a selection pressure killing susceptible cells so resistant ones reproduce."
      },
      {
        "q": "In 2,500 sheep in Hardy–Weinberg equilibrium, 100 have recessive black fleece (bb). How many heterozygous white carriers (Bb) are expected [HL]?",
        "o": [
          "100",
          "400",
          "800",
          "1,600"
        ],
        "a": 2,
        "e": "q² = 100 ÷ 2,500 = 0.04 → q = 0.20, p = 0.80, 2pq = 2 × 0.80 × 0.20 = 0.32 → 0.32 × 2,500 = 800 carriers."
      }
    ]
  },
  "stability": {
    "title": "D4.2 Stability, toxins & succession",
    "words": [
      [
        "Keystone species",
        "disproportionately controls community structure, like sea otters protecting giant kelp"
      ],
      [
        "Tipping point",
        "disturbance threshold where positive feedback locks an ecosystem into another state"
      ],
      [
        "Eutrophication",
        "nutrient runoff causes algal bloom, plant death, saprotrophic BOD surge, and hypoxia"
      ],
      [
        "Bioaccumulation vs Biomagnification",
        "buildup inside one organism versus multiplication across higher trophic levels"
      ],
      [
        "Primary succession [HL]",
        "colonisation of lifeless bare rock without soil by pioneer lichens toward climax"
      ],
      [
        "Arrested climax [HL]",
        "plagioclimax where grazing, mowing, or burning halts succession before woodland"
      ]
    ],
    "qs": [
      {
        "q": "Why do fish and aquatic invertebrates suffocate during eutrophication?",
        "o": [
          "Living algae immediately absorb all dissolved oxygen during daytime photosynthesis",
          "Aerobic saprotrophic bacteria decomposing dead algae and plants raise BOD and deplete dissolved O₂",
          "Nitrate ions physically block gill filaments from opening",
          "Sea urchins migrate into freshwater lakes and consume phytoplankton"
        ],
        "a": 1,
        "e": "Algal blooms block light, killing plants and algae; aerobic saprotrophic bacteria then surge, raising BOD and collapsing dissolved O₂ (hypoxia/anoxia)."
      },
      {
        "q": "Phytoplankton hold 0.02 ppm methylmercury and each of 3 trophic transfers multiplies concentration ×10 up to tuna (20 ppm). What is the overall BMF?",
        "o": [
          "30",
          "100",
          "1,000",
          "2,500"
        ],
        "a": 2,
        "e": "BMF = C_tuna ÷ C_phytoplankton = 20 ÷ 0.02 = 1,000 (10³ across three trophic transfers)."
      }
    ]
  },
  "climate": {
    "title": "D4.3 Climate change & feedbacks",
    "words": [
      [
        "Greenhouse gases",
        "CO₂, CH₄, H₂O vapour, and N₂O absorbing long-wave infrared emitted by Earth"
      ],
      [
        "Ice–albedo feedback",
        "melting reflective ice (0.85) exposes dark ocean (0.06), absorbing far more heat"
      ],
      [
        "Permafrost thaw",
        "warming wakes anaerobic methanogenic archaea releasing potent CH₄ and CO₂"
      ],
      [
        "Coral bleaching",
        "thermal stress expels mutualistic photosynthetic Symbiodinium zooxanthellae from corals"
      ],
      [
        "Ocean acidification",
        "dissolved CO₂ forms carbonic acid, lowering pH and depleting carbonate ions (CO₃²⁻)"
      ],
      [
        "Phenological mismatch [HL]",
        "temperature-cued prey shifts earlier while photoperiod-cued predators arrive on fixed dates"
      ]
    ],
    "qs": [
      {
        "q": "Under 300 W m⁻² Arctic sunlight, sea ice (albedo 0.85) melts into dark ocean (albedo 0.06). How much extra solar power per m² is absorbed?",
        "o": [
          "45 W m⁻²",
          "150 W m⁻²",
          "237 W m⁻²",
          "282 W m⁻²"
        ],
        "a": 2,
        "e": "Sea ice absorbs 300 × (1 − 0.85) = 45 W m⁻²; dark seawater absorbs 300 × (1 − 0.06) = 282 W m⁻²; extra absorbed = 282 − 45 = 237 W m⁻²."
      },
      {
        "q": "Why does climate warming cause phenological mismatch between winter moth caterpillars and great tit chicks [HL]?",
        "o": [
          "Caterpillars are cued by temperature (shifting earlier) while bird migration/timing is cued by unchanged photoperiod",
          "Increased UV radiation from ozone loss slows caterpillar growth",
          "Ocean acidification dissolves caterpillar eggs before spring",
          "Photoperiod lengthens faster than spring temperatures rise"
        ],
        "a": 0,
        "e": "Warming shifts temperature-cued budburst and caterpillars earlier, whereas photoperiod (day length) is unaffected by climate change, leaving chicks hatching after peak food."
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
