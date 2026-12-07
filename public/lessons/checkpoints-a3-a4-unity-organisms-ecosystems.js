/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Branching Out — Four IB Reality Checks",
    "words": [
      [
        "Binomial nomenclature",
        "Two-part Latin name: capitalised Genus followed by lowercase species epithet."
      ],
      [
        "Diploid (2n)",
        "Somatic cells carrying paired homologous chromosomes, one set from each parent."
      ],
      [
        "Analogous structure",
        "Trait with similar function evolved independently under convergent selection."
      ],
      [
        "Simpson's reciprocal index (D)",
        "Diversity metric combining richness and evenness, always equal to or above 1."
      ]
    ],
    "qs": [
      {
        "q": "A student writes 'Homo Sapiens' and calculates Simpson's reciprocal index as D = 0.23. What are the two errors?",
        "o": [
          "Species epithet must be lowercase (Homo sapiens), and D < 1 means the fraction was inverted.",
          "Genus must be lowercase (homo Sapiens), and D must always stay between 0 and 1.",
          "Binomials need three Latin words, and Simpson's D can only be used for plants.",
          "Homo sapiens has 48 chromosomes, and D = 0.23 indicates maximum biodiversity."
        ],
        "a": 0,
        "e": "Linnaean binomials capitalise ONLY the genus (Homo sapiens), and Simpson's reciprocal index D can never be less than 1."
      },
      {
        "q": "Why does a larger chromosome number (like the adder's-tongue fern, 2n = 1,260) NOT prove an organism is 'more evolved'?",
        "o": [
          "Because ferns lack homologous chromosomes during mitosis.",
          "Because chromosome count and genome size do not correlate with organism complexity.",
          "Because humans actually carry more than 1,260 chromosomes in gametes.",
          "Because only prokaryotic organisms show variation in chromosome number."
        ],
        "a": 1,
        "e": "Chromosome number and genome size show no simple correlation with complexity: humans have 2n = 46 while Ophioglossum has 2n = 1,260."
      }
    ]
  },
  "diversity": {
    "title": "A3.1 Species, Karyograms & [HL] Barcodes",
    "words": [
      [
        "Continuous variation",
        "Smooth phenotype range controlled by many polygenic genes plus environment."
      ],
      [
        "Biological species concept",
        "Organisms able to interbreed in nature to produce fertile offspring."
      ],
      [
        "Karyogram",
        "Stained metaphase chromosomes ordered by size, centromere position, and G-banding."
      ],
      [
        "Non-disjunction",
        "Failure of chromosomes to separate in meiosis, causing trisomy aneuploidies."
      ],
      [
        "DNA barcoding [HL]",
        "Sequencing a short marker gene like COI or rbcL to identify species."
      ],
      [
        "Environmental DNA [HL]",
        "Trace shed DNA filtered from water, soil, or air for non-invasive detection."
      ]
    ],
    "qs": [
      {
        "q": "A prenatal karyogram shows 21 normal autosome pairs, three copies at pair 21, and two identical large sex chromosomes (XX). What is the diagnosis?",
        "o": [
          "49 chromosomes, female, Down syndrome",
          "47 chromosomes, female, trisomy 21 (Down syndrome)",
          "47 chromosomes, male, trisomy 21 (Down syndrome)",
          "46 chromosomes, female, normal karyotype"
        ],
        "a": 1,
        "e": "21 normal pairs (42) + 3 copies of chromosome 21 + XX (2) = 47 chromosomes total: a biological female with trisomy 21 caused by meiotic non-disjunction."
      },
      {
        "q": "[HL] Which combination of cytogenetic evidence confirms human chromosome 2 formed by end-to-end fusion of ancestral ape chromosomes 2A and 2B?",
        "o": [
          "Matching G-bands, internal TTAGGG telomere repeats at 2q13, and an inactivated second centromere",
          "Circular naked DNA, 70S ribosomes, and ester-linked membrane lipids",
          "Extra copies of pair 21, horizontal gene transfer plasmids, and 48 diploid chromosomes",
          "Chloroplast rbcL barcodes, identical COI genes, and 63 somatic chromosomes"
        ],
        "a": 0,
        "e": "Human chromosome 2 (2n = 46 vs ape 2n = 48) retains matching G-banding, vestigial head-to-head TTAGGG telomeres at 2q13, and a second inactive centromere."
      }
    ]
  },
  "cladistics": {
    "title": "A3.2 Cladistics, Domains & Clocks [HL]",
    "words": [
      [
        "Clade [HL]",
        "Monophyletic group containing one ancestral species and all of its descendants."
      ],
      [
        "Synapomorphy [HL]",
        "Shared derived characteristic inherited from a clade's most recent common ancestor."
      ],
      [
        "Three Domains [HL]",
        "Bacteria, Archaea, and Eukarya defined by Carl Woese's 16S/18S rRNA data."
      ],
      [
        "Rotation invariance [HL]",
        "Spinning branches around any cladogram node never alters evolutionary relationships."
      ],
      [
        "Molecular clock [HL]",
        "Fossil-calibrated neutral DNA substitution rate estimating divergence times."
      ]
    ],
    "qs": [
      {
        "q": "[HL] According to Carl Woese's 16S/18S rRNA sequencing, which domain shares the most recent common ancestor with Eukarya, and what membrane lipids does it use?",
        "o": [
          "Bacteria, which has ether-linked branched membrane lipids and no peptidoglycan",
          "Archaea, which has ether-linked branched membrane lipids and no peptidoglycan",
          "Bacteria, which has ester-linked unbranched lipids and peptidoglycan walls",
          "Archaea, which has peptidoglycan walls and 80S cytoplasmic ribosomes"
        ],
        "a": 1,
        "e": "rRNA sequences prove Archaea is sister to Eukarya; Archaea lacks peptidoglycan and uses ether-linked branched membrane lipids."
      },
      {
        "q": "[HL] Species A and B diverged 40 Ma ago and differ by 20 nucleotides. If Species C and D differ by 14 nucleotides in the same gene, when did C and D diverge?",
        "o": [
          "14 Ma ago",
          "20 Ma ago",
          "28 Ma ago",
          "56 Ma ago"
        ],
        "a": 2,
        "e": "Pairwise rate r = 20 / 40 = 0.50 substitutions per Ma, so t = d / r = 14 / 0.50 = 28 Ma ago."
      }
    ]
  },
  "evolution": {
    "title": "A4.1 Evolution, Homology & Speciation",
    "words": [
      [
        "Evolution",
        "Cumulative heritable change in a population's allele frequencies over generations."
      ],
      [
        "Homologous structure",
        "Shared anatomical plan from a common ancestor modified by divergent evolution."
      ],
      [
        "Allopatric speciation",
        "Speciation after a physical barrier halts gene flow until reproductive isolation."
      ],
      [
        "Sympatric speciation [HL]",
        "Speciation in the same habitat via temporal, behavioural, or polyploid barriers."
      ],
      [
        "Allopolyploidy [HL]",
        "Genome doubling in an interspecific hybrid restoring homologous chromosome pairs."
      ]
    ],
    "qs": [
      {
        "q": "Which pair correctly distinguishes homologous from analogous structures?",
        "o": [
          "Bat wing and whale flipper are homologous (pentadactyl limb); insect wing and bat wing are analogous.",
          "Insect wing and bird wing are homologous; dolphin flipper and human hand are analogous.",
          "Shark fin and dolphin dorsal fin are homologous; horse leg and bat wing are analogous.",
          "All structures used for swimming or flying are homologous regardless of ancestry."
        ],
        "a": 0,
        "e": "Bat wings and whale flippers share the tetrapod pentadactyl limb plan (homologous, divergent), whereas insect chitin wings and bat wings evolved independently (analogous, convergent)."
      },
      {
        "q": "[HL] Wild grass P (2n = 14) crosses with grass Q (2n = 16) to form a sterile F1 hybrid. After spontaneous allopolyploid genome doubling, how many chromosomes are in the fertile species?",
        "o": [
          "15 chromosomes",
          "22 chromosomes",
          "30 chromosomes",
          "60 chromosomes"
        ],
        "a": 2,
        "e": "Gametes carry n = 7 and n = 8, giving a sterile 15-chromosome F1 hybrid; spontaneous doubling gives 2 × 15 = 30 chromosomes (15 homologous pairs)."
      }
    ]
  },
  "biodiversity": {
    "title": "A4.2 Biodiversity Crisis & Simpson's Index",
    "words": [
      [
        "Species richness",
        "Total count of different species present in a sampled community."
      ],
      [
        "Species evenness",
        "How equitably individuals are distributed across the species present."
      ],
      [
        "HIPPO + Climate",
        "Habitat loss, Invasive species, Pollution, Population growth, Overexploitation, Climate change."
      ],
      [
        "Simpson's index (D)",
        "D = N(N − 1) / Σ n(n − 1), rising with richness and evenness."
      ]
    ],
    "qs": [
      {
        "q": "Plot A has 20 trees each of 5 species (N = 100, D = 5.21). Plot B has 80 trees of one invasive species and 5 each of four others (N = 100, D = 1.55). Why is Plot B's D far lower?",
        "o": [
          "Plot B has fewer total trees than Plot A.",
          "Plot B has lower species richness than Plot A.",
          "Plot B has much lower species evenness because one species dominates.",
          "Plot B used the inverted Simpson's formula."
        ],
        "a": 2,
        "e": "Both plots share identical species richness (S = 5) and sample size (N = 100), so Plot B's low D reflects poor species evenness."
      },
      {
        "q": "A rocky-shore tide pool holds 12 limpets, 10 barnacles, 8 periwinkles, and 10 sea anemones (N = 40). What is Simpson's reciprocal diversity index D?",
        "o": [
          "0.24",
          "3.00",
          "4.24",
          "5.21"
        ],
        "a": 2,
        "e": "N(N − 1) = 40 × 39 = 1,560; Σ n(n − 1) = 132 + 90 + 56 + 90 = 368; D = 1,560 / 368 = 4.24."
      }
    ]
  },
  "conservation": {
    "title": "A4.2 Conservation & EDGE Priority",
    "words": [
      [
        "In-situ conservation",
        "Protecting species inside natural habitats via reserves, corridors, and rewilding."
      ],
      [
        "Ex-situ conservation",
        "Protecting species outside natural habitats via seed banks, zoos, and cryopreservation."
      ],
      [
        "Rewilding",
        "Restoring natural ecosystem processes and trophic cascades so habitats self-sustain."
      ],
      [
        "EDGE species",
        "Organisms both Evolutionarily Distinct and Globally Endangered on the IUCN Red List."
      ]
    ],
    "qs": [
      {
        "q": "Why can ex-situ frozen seed banks like Svalbard NOT replace in-situ protection for tropical rainforests such as Bukit Timah?",
        "o": [
          "Svalbard cannot freeze temperate cereal crops below 0 °C.",
          "Recalcitrant tropical seeds like dipterocarps die when frozen, and ex-situ cannot preserve intact food webs.",
          "In-situ reserves are immune to climate change and poaching.",
          "Tropical rainforests have too few native tree species to catalogue."
        ],
        "a": 1,
        "e": "Recalcitrant tropical seeds (dipterocarps, mangoes) fail frozen storage, and only in-situ reserves maintain intact ecosystems, behaviours, and evolutionary interactions."
      },
      {
        "q": "Why does Singapore's Sunda pangolin (Manis javanica) receive top priority under the EDGE of Existence programme?",
        "o": [
          "It has the largest chromosome number of any Southeast Asian mammal.",
          "It is an invasive alien species requiring population control.",
          "It is both Evolutionarily Distinct (sole family in Pholidota) and Globally Endangered (Critically Endangered).",
          "It can easily survive without natural forest corridors or gene flow."
        ],
        "a": 2,
        "e": "EDGE prioritises species sitting on long, isolated phylogenetic branches (unique evolutionary history) that are also globally threatened on the IUCN Red List."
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
