/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    "cold": {
      "title": "Under Pressure",
      "words": [
        [
          "Boyle’s law",
          "increasing thoracic volume lowers alveolar pressure so air flows passively inward"
        ],
        [
          "Artery vs vein",
          "arteries carry blood away from the heart; veins return blood toward it"
        ],
        [
          "Bohr shift [HL]",
          "high CO₂ shifts haemoglobin right, lowering affinity to unload more oxygen"
        ],
        [
          "Ecological niche",
          "a species’ complete functional role, abiotic limits and biotic interactions"
        ]
      ],
      "qs": [
        {
          "q": "Why does air flow into mammalian lungs during inhalation?",
          "o": [
            "Alveolar skeletal muscles actively expand and suck air inward",
            "Thoracic volume rises so alveolar pressure drops below atmospheric pressure",
            "Arteries pump pressurized air directly into the bronchioles",
            "Actin filaments inside lung alveoli push the ribcage outward"
          ],
          "a": 1,
          "e": "Lungs contain no skeletal muscle; diaphragm and external intercostal contraction expands the thorax, lowering alveolar pressure below atmospheric pressure."
        },
        {
          "q": "Which blood vessel disproves the claim that arteries always carry oxygenated blood?",
          "o": [
            "The aorta leaving the left ventricle",
            "The coronary artery feeding the myocardium",
            "The pulmonary artery carrying blood from the right ventricle to the lungs",
            "The pulmonary vein returning blood from the lungs"
          ],
          "a": 2,
          "e": "Arteries are defined by carrying blood away from the heart; the pulmonary artery carries deoxygenated blood toward the lungs."
        }
      ]
    },
    "gas": {
      "title": "B3.1 Gas exchange, ventilation & Bohr",
      "words": [
        [
          "Type I & II pneumocytes",
          "thin type I cells aid diffusion; type II cells secrete pulmonary surfactant"
        ],
        [
          "Antagonistic intercostals",
          "external intercostals lift ribs in inspiration; internals pull ribs in during forced expiration"
        ],
        [
          "Vital capacity (VC)",
          "maximum air exhaled after maximum inhalation (VT + IRV + ERV), excluding RV"
        ],
        [
          "Guard cells & ABA",
          "K⁺ uptake opens turgid stomata; drought ABA drives K⁺ efflux to close them"
        ],
        [
          "Bohr shift [HL]",
          "CO₂-derived H⁺ lowers Hb affinity, shifting curve right to release more O₂"
        ],
        [
          "Fetal HbF [HL]",
          "left-shifted higher-affinity haemoglobin (α₂γ₂) pulling O₂ across the placenta"
        ]
      ],
      "qs": [
        {
          "q": "A resting spirometer trace shows 6 breaths in 30 seconds with a tidal volume of 0.50 dm³. What is the ventilation rate?",
          "o": [
            "3.0 dm³ min⁻¹",
            "6.0 dm³ min⁻¹",
            "12.0 dm³ min⁻¹",
            "15.0 dm³ min⁻¹"
          ],
          "a": 1,
          "e": "Six breaths in 30 s equals 12 breaths min⁻¹; multiplying 12 by 0.50 dm³ gives a ventilation rate of 6.0 dm³ min⁻¹."
        },
        {
          "q": "At 4.0 kPa tissue pO₂ (from 98% lung saturation), adult Hb drops to 74% at pH 7.4 but 52% at pH 7.2. How much extra O₂ does the Bohr shift unload [HL]?",
          "o": [
            "12 percentage points",
            "24 percentage points",
            "46 percentage points",
            "22 percentage points"
          ],
          "a": 3,
          "e": "Unloading rises from 24% (98 − 74) at pH 7.4 to 46% (98 − 52) at pH 7.2, an extra 22 percentage points."
        }
      ]
    },
    "circ": {
      "title": "B3.2 Circulation, heart & tissue fluid",
      "words": [
        [
          "Double circulation",
          "four-chambered heart separating low-pressure pulmonary and high-pressure systemic circuits"
        ],
        [
          "Coronary occlusion",
          "atherosclerotic plaque rupture forms a thrombus, starving myocardium of oxygen and glucose"
        ],
        [
          "Cardiac sounds S1 & S2 [HL]",
          "S1 lub is passive AV closure; S2 dub is semilunar closure"
        ],
        [
          "Cardiac output [HL]",
          "heart rate multiplied by stroke volume (CO = HR × SV)"
        ],
        [
          "Oncotic pressure [HL]",
          "osmotic pull of plasma proteins like albumin recovering ~90% of tissue fluid"
        ]
      ],
      "qs": [
        {
          "q": "A cardiac cycle lasts 0.75 s and the left ventricle ejects 72 cm³ per beat. What is the cardiac output in dm³ min⁻¹ [HL]?",
          "o": [
            "5.76 dm³ min⁻¹",
            "4.32 dm³ min⁻¹",
            "57.6 dm³ min⁻¹",
            "0.96 dm³ min⁻¹"
          ],
          "a": 0,
          "e": "HR = 60 ÷ 0.75 = 80 bpm; CO = 80 × 72 = 5,760 cm³ min⁻¹, which divides by 1,000 to give 5.76 dm³ min⁻¹."
        },
        {
          "q": "What drives ~90% of tissue fluid back into the blood at the venular end of a capillary bed [HL]?",
          "o": [
            "Active ATP pumping across fenestrated endothelial pores",
            "Blood hydrostatic pressure rising above 16 kPa at the venular end",
            "Hydrostatic pressure falling (~1.6 kPa) below plasma oncotic pressure (~3.3 kPa)",
            "Semilunar valves sucking lymph backward from the thoracic duct"
          ],
          "a": 2,
          "e": "At the venular end, hydrostatic pressure drops below albumin’s oncotic pull, returning ~90% of fluid by osmosis while ~10% enters lymphatics."
        }
      ]
    },
    "plants": {
      "title": "B3.2 Xylem tension & phloem flow",
      "words": [
        [
          "Xylem vessels",
          "dead, hollow, lignin-reinforced tubes resisting inward collapse under negative tension"
        ],
        [
          "Cohesion–tension",
          "passive, unidirectional water pull via leaf evaporation, H-bond cohesion and wall adhesion"
        ],
        [
          "Potometer",
          "measures rate of water uptake as an indirect proxy for transpiration"
        ],
        [
          "Sieve tubes & companions [HL]",
          "living enucleate sieve elements linked via plasmodesmata to ATP-rich companion cells"
        ],
        [
          "Münch pressure-flow [HL]",
          "active sucrose loading draws xylem water by osmosis, driving bidirectional sap flow"
        ]
      ],
      "qs": [
        {
          "q": "In a potometer (radius 0.50 mm, area 0.785 mm²), the air bubble moves 40 mm in 10 minutes. What is the rate of water uptake?",
          "o": [
            "0.785 mm³ min⁻¹",
            "3.14 mm³ min⁻¹",
            "31.4 mm³ min⁻¹",
            "4.00 mm³ min⁻¹"
          ],
          "a": 1,
          "e": "Volume = 0.785 mm² × 40 mm = 31.4 mm³; dividing by 10 minutes gives 3.14 mm³ min⁻¹."
        },
        {
          "q": "Which combination accurately distinguishes phloem translocation from xylem transport [HL]?",
          "o": [
            "Dead lignified cells, negative tension, unidirectional, passive",
            "Living sieve tubes, negative tension, downward-only, passive",
            "Dead sieve plates, positive pressure, unidirectional, ATP-loaded",
            "Living sieve tubes, positive hydrostatic pressure, bidirectional, ATP-dependent source loading"
          ],
          "a": 3,
          "e": "Phloem uses living sieve tube elements with ATP-driven sucrose loading at sources to generate positive hydrostatic pressure flowing bidirectionally toward sinks."
        }
      ]
    },
    "muscle": {
      "title": "B3.3 Sarcomeres & sliding filaments [HL]",
      "words": [
        [
          "Sarcomere & titin",
          "Z-line contractile unit of actin, myosin and elastic titin centering springs"
        ],
        [
          "A-band vs I & H bands",
          "A-band stays constant during contraction while I-band and H-zone shorten equally"
        ],
        [
          "Troponin & tropomyosin",
          "Ca²⁺ binds troponin, shifting tropomyosin off actin’s myosin-binding sites"
        ],
        [
          "Two ATP roles",
          "fresh ATP binding detaches myosin (preventing rigor mortis); ATP hydrolysis re-cocks heads"
        ],
        [
          "Ligaments vs tendons",
          "ligaments link bone to bone; inelastic tendons link muscle to bone"
        ]
      ],
      "qs": [
        {
          "q": "A relaxed 2.60 µm sarcomere (A-band 1.60 µm, H-zone 0.70 µm) contracts to 2.10 µm. What are the new A-band and H-zone widths [HL]?",
          "o": [
            "A-band = 1.60 µm; H-zone = 0.20 µm",
            "A-band = 1.10 µm; H-zone = 0.20 µm",
            "A-band = 1.60 µm; H-zone = 0.45 µm",
            "A-band = 1.35 µm; H-zone = 0.70 µm"
          ],
          "a": 0,
          "e": "Sarcomere shortening is 0.50 µm; A-band stays constant at 1.60 µm while the H-zone narrows by 0.50 µm to 0.20 µm."
        },
        {
          "q": "Why does rigor mortis stiffen skeletal muscles after death when cellular ATP runs out [HL]?",
          "o": [
            "Without ATP, troponin permanently detaches from tropomyosin",
            "Fresh ATP binding is required to detach actomyosin cross-bridges after a power stroke",
            "Titin springs dissolve without ATP and weld Z-lines together",
            "Actin filaments shrink permanently when ATP stops flowing down T-tubules"
          ],
          "a": 1,
          "e": "Binding a fresh ATP molecule breaks the myosin–actin cross-bridge; without ATP after death, heads remain locked onto actin."
        }
      ]
    },
    "eco": {
      "title": "B4.1–B4.2 Adaptations, biomes & niches",
      "words": [
        [
          "Xerophytes",
          "arid-adapted plants with rolled leaves, sunken stomata, trichomes, waxy cuticles and CAM"
        ],
        [
          "Halophytes & pneumatophores",
          "salt-tolerant mangroves using ultrafiltration, salt glands and snorkel roots in anoxic mud"
        ],
        [
          "Whittaker biome chart",
          "maps six global biomes by mean annual temperature and annual precipitation"
        ],
        [
          "Mixotrophs",
          "organisms combining autotrophy and heterotrophy, such as Euglena and pitcher plants"
        ],
        [
          "Fundamental vs realized niche",
          "full theoretical abiotic range versus narrower actual range after biotic competition"
        ],
        [
          "Resource partitioning",
          "niche differentiation enabling competing species to coexist under Gause’s principle"
        ]
      ],
      "qs": [
        {
          "q": "In Connell’s rocky-shore study, what limits Semibalanus on the upper shore versus Chthamalus on the lower shore?",
          "o": [
            "Competition limits Semibalanus high up; abiotic desiccation limits Chthamalus below",
            "Abiotic desiccation limits Semibalanus high up; interspecific competition limits Chthamalus below",
            "Low salinity limits both species identically across the intertidal zone",
            "Herbivore dentition removes Chthamalus only at low tide"
          ],
          "a": 1,
          "e": "Abiotic heat and drying kill Semibalanus on the upper shore, while faster-growing Semibalanus outcompetes Chthamalus on the lower shore."
        },
        {
          "q": "Sea-plant species A grows across 5‰–45‰ salinity alone, but only 29‰–45‰ with competitor B. What percentage of its fundamental niche is lost?",
          "o": [
            "16%",
            "40%",
            "60%",
            "24%"
          ],
          "a": 2,
          "e": "Fundamental width is 40‰ and realized width is 16‰; 24‰ is lost, so (24 ÷ 40) × 100 = 60% lost to competition."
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
