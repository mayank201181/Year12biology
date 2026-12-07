/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    "cold": {
      "title": "Copy, Paste, Mutate",
      "words": [
        [
          "5′ → 3′ synthesis",
          "DNA polymerase adds nucleotides exclusively onto a free 3′-OH end"
        ],
        [
          "Stop codon",
          "UAA, UAG or UGA binds a release factor, adding zero amino acids"
        ],
        [
          "Crenation vs lysis",
          "wall-less animal cells shrivel in hypertonic or burst in hypotonic baths"
        ],
        [
          "Water potential (Ψ)",
          "water flows passively downhill from higher (less negative) to lower Ψ"
        ]
      ],
      "qs": [
        {
          "q": "In which direction does DNA polymerase synthesize BOTH the leading and lagging strands?",
          "o": [
            "5′ → 3′ on the leading strand and 3′ → 5′ on the lagging strand",
            "Strictly 5′ → 3′ on both strands by adding onto a free 3′-OH",
            "3′ → 5′ on both strands starting from a 5′-OH",
            "Bidirectionally in both 5′ → 3′ and 3′ → 5′ simultaneously"
          ],
          "a": 1,
          "e": "DNA polymerase can only attach nucleotides to a free 3′-OH group, so every new DNA strand grows strictly 5′ → 3′."
        },
        {
          "q": "Between two solutions at −200 kPa and −500 kPa, which direction does net osmosis occur?",
          "o": [
            "From −500 kPa to −200 kPa because 500 is larger than 200",
            "Equally in both directions with zero net water flow",
            "From −200 kPa to −500 kPa because −200 is the higher water potential",
            "Only if active transport pumps water with ATP"
          ],
          "a": 2,
          "e": "Water potentials are signed: −200 kPa > −500 kPa, so net water moves passively downhill from −200 kPa to −500 kPa."
        }
      ]
    },
    "replication": {
      "title": "D1.1 DNA replication & PCR",
      "words": [
        [
          "Semi-conservative",
          "each new DNA helix retains one parental strand and one new strand"
        ],
        [
          "Meselson–Stahl",
          "¹⁵N to ¹⁴N density bands: 100% hybrid Gen 1, 50:50 Gen 2"
        ],
        [
          "Helicase",
          "unwinds DNA double helix and breaks hydrogen bonds between base pairs"
        ],
        [
          "Okazaki fragments [HL]",
          "short 5′→3′ lagging-strand pieces started by primase and sealed by ligase"
        ],
        [
          "Taq polymerase",
          "heat-stable DNA polymerase extending primers at ~72 °C during PCR"
        ],
        [
          "Gel electrophoresis",
          "separates negative DNA fragments towards positive anode; shorter moves faster"
        ]
      ],
      "qs": [
        {
          "q": "In the Meselson–Stahl experiment, what banding result after Generation 2 in ¹⁴N ruled out dispersive replication?",
          "o": [
            "One single heavy band (100% ¹⁵N/¹⁵N)",
            "Two equal bands: 50% intermediate hybrid (¹⁵N/¹⁴N) and 50% light (¹⁴N/¹⁴N)",
            "One lighter intermediate band containing mixed strands",
            "Three bands: 25% heavy, 50% hybrid and 25% light"
          ],
          "a": 1,
          "e": "Gen 1 gave 100% hybrid (ruling out conservative), and Gen 2 split into 50% hybrid + 50% light (ruling out dispersive)."
        },
        {
          "q": "A forensic swab contains 4 target STR DNA copies. How many copies exist after 8 PCR cycles at 100% efficiency?",
          "o": [
            "32 copies",
            "256 copies",
            "512 copies",
            "1,024 copies"
          ],
          "a": 3,
          "e": "Using N = N₀ × 2ⁿ: 4 × 2⁸ = 4 × 256 = 1,024 identical target copies."
        }
      ]
    },
    "synthesis": {
      "title": "D1.2 Transcription & translation",
      "words": [
        [
          "Antisense strand",
          "3′→5′ DNA template transcribed by RNA polymerase into complementary 5′→3′ mRNA"
        ],
        [
          "Sense strand",
          "5′→3′ coding DNA matching mRNA sequence with T instead of U"
        ],
        [
          "Codon & anticodon",
          "three-base mRNA triplet pairing complementarily with tRNA inside ribosomal sites"
        ],
        [
          "Degenerate code",
          "61 sense codons specify 20 amino acids, cushioning silent mutations"
        ],
        [
          "Alternative splicing [HL]",
          "joining different exon subsets so one gene produces multiple protein isoforms"
        ],
        [
          "Ubiquitin–proteasome [HL]",
          "ubiquitin tags worn-out proteins for proteasome recycling into amino acids"
        ]
      ],
      "qs": [
        {
          "q": "An antisense (template) DNA strand reads 3′-TAC-CTC-GGA-TTT-ATT-5′ (UAA is STOP). How many amino acids form?",
          "o": [
            "4 amino acids",
            "5 amino acids",
            "15 amino acids",
            "3 amino acids"
          ],
          "a": 0,
          "e": "The mRNA is 5′-AUG-GAG-CCU-AAA-UAA-3′ (5 codons); UAA binds a release factor with no amino acid, leaving 5 − 1 = 4."
        },
        {
          "q": "How can roughly 20,000 human protein-coding genes generate over 100,000 distinct proteins [HL]?",
          "o": [
            "RNA polymerase translates introns directly into polypeptides",
            "Ribosomes read mRNA backwards from 3′ to 5′",
            "Spliceosomes excise introns and join alternative exon combinations from pre-mRNA",
            "DNA ligase joins random tRNA anticodons inside the nucleus"
          ],
          "a": 2,
          "e": "Alternative splicing combines different subsets of exons from the same pre-mRNA transcript into distinct protein isoforms."
        }
      ]
    },
    "mutations": {
      "title": "D1.3 Mutations & CRISPR editing",
      "words": [
        [
          "Base substitution",
          "single-base swap producing silent, missense or premature-stop nonsense mutations"
        ],
        [
          "Sickle-cell anaemia",
          "HBB missense GAG→GUG replacing hydrophilic Glu with hydrophobic Val"
        ],
        [
          "Frameshift indel",
          "non-multiple-of-3 insertion or deletion scrambling every downstream codon"
        ],
        [
          "Somatic vs germ-line",
          "only germ-line gamete mutations are inherited; somatic affect the individual"
        ],
        [
          "CRISPR–Cas9 [HL]",
          "guide RNA targets DNA beside a PAM motif for Cas9 double-strand cutting"
        ],
        [
          "Conserved sequences [HL]",
          "vital histone, rRNA and HOX genes preserved by purifying selection"
        ]
      ],
      "qs": [
        {
          "q": "Which molecular change in the HBB β-globin gene causes sickle-cell anaemia?",
          "o": [
            "A frameshift deletion removing the start codon AUG",
            "A missense substitution changing mRNA GAG → GUG (Glu → Val at position 6)",
            "A silent substitution changing CCU → CCC with no amino-acid change",
            "A nonsense mutation replacing an exon with an intron"
          ],
          "a": 1,
          "e": "Replacing hydrophilic glutamic acid with hydrophobic valine causes deoxygenated HbS to polymerize into rigid fibres."
        },
        {
          "q": "In CRISPR–Cas9 gene editing, what is the role of the custom guide RNA (gRNA) [HL]?",
          "o": [
            "It cuts both phosphodiester backbones directly without Cas9",
            "It converts RNA back into DNA inside bacterial plasmids",
            "It repairs double-strand breaks by synthesizing Okazaki fragments",
            "It base-pairs with the complementary target DNA locus adjacent to a PAM motif"
          ],
          "a": 3,
          "e": "The guide RNA directs the Cas9 endonuclease to a precise complementary DNA sequence beside a PAM motif."
        }
      ]
    },
    "division": {
      "title": "D2.1 Mitosis, meiosis & cancer",
      "words": [
        [
          "S phase (Interphase)",
          "DNA replicates semi-conservatively into sister chromatids before mitosis begins"
        ],
        [
          "Cytokinesis",
          "animal actin–myosin cleavage furrow versus plant Golgi-vesicle cell plate"
        ],
        [
          "Mitotic index [HL]",
          "dividing cells (P + M + A + T) divided by total cells observed"
        ],
        [
          "Crossing over",
          "Prophase I DNA swap between non-sister chromatids at chiasmata"
        ],
        [
          "Non-disjunction",
          "failed chromosome separation yielding n+1 or n−1 gametes (e.g. trisomy 21)"
        ],
        [
          "Cyclin–CDK [HL]",
          "cyclin waves activate CDKs to phosphorylate G₁/S, G₂/M and M checkpoints"
        ]
      ],
      "qs": [
        {
          "q": "An onion root tip shows 150 cells: 126 interphase, 11 prophase, 5 metaphase, 4 anaphase and 4 telophase. Find the mitotic index [HL].",
          "o": [
            "16% (0.16)",
            "19% (0.19)",
            "84% (0.84)",
            "24% (0.24)"
          ],
          "a": 0,
          "e": "Exclude interphase from the numerator: (11 + 5 + 4 + 4) ÷ 150 = 24 ÷ 150 = 0.16 = 16%."
        },
        {
          "q": "What separates during Anaphase I of meiosis, and how does crossing over generate new allele combinations?",
          "o": [
            "Sister chromatids separate; sister chromatids swap identical tips",
            "Centromeres divide immediately; DNA replicates during Metaphase I",
            "Homologous chromosomes separate; non-sister chromatids exchange segments at chiasmata",
            "Nucleoli separate; plant cell plates cleave homologous bivalents"
          ],
          "a": 2,
          "e": "Anaphase I pulls homologous chromosomes apart (centromeres intact), after Prophase I crossing over between non-sister chromatids."
        }
      ]
    },
    "epigenetics": {
      "title": "D2.2 Epigenetics & gene control [HL]",
      "words": [
        [
          "Differential expression",
          "specialized cells express distinct gene subsets from an identical genome"
        ],
        [
          "Enhancers & activators",
          "distant DNA sites where bound activators loop DNA to boost transcription"
        ],
        [
          "DNA methylation",
          "adding −CH₃ to promoter cytosines condenses heterochromatin and silences genes"
        ],
        [
          "Histone acetylation",
          "neutralizing positive lysines loosens DNA into active euchromatin"
        ],
        [
          "Genomic imprinting",
          "parent-of-origin epigenetic silencing escaping embryonic reprogramming (liger vs tigon)"
        ],
        [
          "Epigenetic drift",
          "environmental diet and stress causing identical twins' methylation patterns to diverge"
        ]
      ],
      "qs": [
        {
          "q": "How does applying a histone deacetylase (HDAC) inhibitor reactivate a silenced tumour suppressor gene like CDKN2A [HL]?",
          "o": [
            "It mutates methylated cytosine bases back into thymine",
            "It keeps histone lysines hyperacetylated, opening chromatin into accessible euchromatin",
            "It condenses euchromatin tightly into heterochromatin to block repressors",
            "It deletes all introns directly from nuclear chromosomes"
          ],
          "a": 1,
          "e": "Blocking HDAC preserves acetyl groups on lysines, neutralizing positive charges so DNA loosens into active euchromatin."
        },
        {
          "q": "Across 40 promoter CpG sites, Twin A has 8 methylated and Twin B has 26 methylated. Which twin transcribes more mRNA [HL]?",
          "o": [
            "Twin B (65% methylated) because methylation recruits RNA polymerase",
            "Both transcribe identical mRNA because monozygotic twins share identical DNA",
            "Neither twin transcribes mRNA whenever methylation exceeds 10%",
            "Twin A (20% methylated) because lower DNA methylation leaves the promoter active"
          ],
          "a": 3,
          "e": "Twin A is 20% methylated vs Twin B at 65%; because DNA methylation silences promoters, Twin A expresses more mRNA."
        }
      ]
    },
    "waterpot": {
      "title": "D2.3 Osmolarity & water potential",
      "words": [
        [
          "Osmosis",
          "passive net water diffusion from higher Ψ (lower solute) to lower Ψ"
        ],
        [
          "Isotonic equilibrium",
          "equal external osmolarity giving zero net water movement (0.9% IV saline)"
        ],
        [
          "Turgid vs plasmolysed",
          "plant cells swell with +Ψp in hypotonic or detach protoplast in hypertonic"
        ],
        [
          "Water potential [HL]",
          "Ψ = Ψs + Ψp relative to pure water at 0 kPa"
        ],
        [
          "Incipient plasmolysis [HL]",
          "flaccid point where membrane just detaches, so Ψp = 0 and Ψ = Ψs"
        ]
      ],
      "qs": [
        {
          "q": "A potato cylinder drops from 4.00 g initial mass to 3.64 g in sucrose. What is %Δm and the solution tonicity?",
          "o": [
            "−9.0%; hypertonic sucrose solution",
            "−9.9%; hypotonic sucrose solution",
            "+9.0%; isotonic sucrose solution",
            "−0.36%; hypertonic sucrose solution"
          ],
          "a": 0,
          "e": "Always divide by initial mass: ((3.64 − 4.00) ÷ 4.00) × 100 = −9.0%; net water exited into hypertonic sucrose."
        },
        {
          "q": "Cell A has Ψs = −720 kPa, Ψp = +320 kPa; Cell B has Ψs = −680 kPa, Ψp = +130 kPa. Which way does net water move [HL]?",
          "o": [
            "Cell B → Cell A because Cell B has higher solute potential",
            "Zero net movement because both cells have positive pressure potential",
            "Cell A → Cell B because ΨA (−400 kPa) > ΨB (−550 kPa)",
            "Water exits both cells into the cellulose wall"
          ],
          "a": 2,
          "e": "ΨA = −720 + 320 = −400 kPa and ΨB = −680 + 130 = −550 kPa; water flows from higher (−400) to lower (−550) Ψ."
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
