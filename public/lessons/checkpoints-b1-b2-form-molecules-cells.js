/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Shape Shifters',
      words: [
        ['α- vs β-glucose', 'C1 −OH points below the ring in alpha, above in beta'],
        ['Denaturation', 'loss of 3D protein shape while covalent peptide bonds stay intact'],
        ['Cholesterol buffer [HL]', 'temperature-dependent fluidity regulator in animal phospholipid bilayers'],
        ['SA:V ratio', 'surface area divided by volume; equals 6/L for a cube']
      ],
      qs: [
        { q: 'Why are starch and cellulose so different in digestibility and strength despite sharing formula C₆H₁₂O₆?', o: ['Cellulose contains nitrogen atoms that starch lacks', 'They differ in the C1 −OH orientation of α-glucose versus β-glucose', 'Starch is made of ribose while cellulose is made of glucose', 'Cellulose is held together by covalent peptide bonds'], a: 1, e: 'Flipping the C1 −OH group from below (α-glucose) to above (β-glucose) changes helical starch into straight, H-bonded cellulose microfibrils.' },
        { q: 'What happens to a protein’s covalent peptide bonds during heat denaturation?', o: ['They snap immediately into free amino acids', 'They convert into ester bonds', 'They remain completely intact while weak 3D bonds break', 'They merge with phospholipid phosphate heads'], a: 2, e: 'Denaturation breaks weak hydrogen, ionic, and hydrophobic interactions altering 3D shape; only hydrolysis breaks covalent peptide bonds.' }
      ]
    },
    carbs: {
      title: 'B1.1 Carbohydrates & lipids',
      words: [
        ['Condensation', 'anabolic reaction joining monomers into polymers while releasing one H₂O per bond'],
        ['Hydrolysis', 'catabolic reaction adding H₂O to break covalent polymer bonds'],
        ['Glycogen', 'highly branched α-glucose polymer storing rapid energy in liver and muscle'],
        ['Cellulose', 'straight β-1,4 glucose chains with 180° flips cross-linked by hydrogen bonds'],
        ['Triglyceride', 'one glycerol condensed with three fatty acids via three ester bonds'],
        ['Amphipathic', 'molecule with both a hydrophilic polar head and hydrophobic non-polar tails']
      ],
      qs: [
        { q: 'How many ester bonds form and how many water molecules are released when one triglyceride is synthesized?', o: ['1 ester bond and 1 H₂O', '2 ester bonds and 2 H₂O', '3 ester bonds and 3 H₂O', '4 ester bonds and 4 H₂O'], a: 2, e: 'Condensing 1 glycerol with 3 fatty acids forms 3 covalent ester bonds and eliminates 3 molecules of H₂O.' },
        { q: 'A migrating bird stores 12.0 g of lipid (38 kJ g⁻¹). What mass of carbohydrate (17 kJ g⁻¹) holds the same energy?', o: ['26.8 g', '12.0 g', '5.4 g', '45.6 g'], a: 0, e: 'Total energy = 12.0 × 38 = 456 kJ; equivalent carbohydrate mass = 456 ÷ 17 ≈ 26.8 g (3 s.f.), and carbs also bind water.' }
      ]
    },
    proteins: {
      title: 'B1.2 Amino acids & protein folding',
      words: [
        ['Peptide bond', 'covalent −CO−NH− bond formed by condensation between two amino acids'],
        ['Proteome', 'entire complement of proteins expressed by a cell, tissue, or organism'],
        ['Secondary structure [HL]', 'local α-helices and β-pleated sheets stabilized strictly by backbone hydrogen bonds'],
        ['Tertiary structure [HL]', '3D polypeptide fold stabilized by R-group H-bonds, ionic, disulfide, hydrophobic bonds'],
        ['Quaternary structure [HL]', 'assembly of two or more polypeptide subunits such as haemoglobin'],
        ['Globular vs fibrous [HL]', 'compact water-soluble enzymes/hormones versus elongated insoluble tensile structural ropes']
      ],
      qs: [
        { q: 'Mature human insulin has Chain A (21 amino acids) and Chain B (30 amino acids) linked by disulfide bridges. How many peptide bonds are present?', o: ['51 peptide bonds', '50 peptide bonds', '49 peptide bonds', '47 peptide bonds'], a: 2, e: 'Each separate linear chain has n − 1 peptide bonds: (21 − 1) + (30 − 1) = 20 + 29 = 49 peptide bonds (disulfide bridges are R-group links).' },
        { q: 'Which bonds stabilize secondary protein structure (α-helices and β-pleated sheets) [HL]?', o: ['Hydrogen bonds strictly between repeating backbone C=O and N–H groups', 'Covalent disulfide bridges between variable R-groups', 'Ionic bonds between charged side chains', 'Ester bonds linking glycerol and amino acids'], a: 0, e: 'Secondary structure relies solely on hydrogen bonds along the repeating peptide backbone; R-group interactions stabilize tertiary structure.' }
      ]
    },
    membranes: {
      title: 'B2.1 Fluid mosaic & transport',
      words: [
        ['Fluid mosaic model', 'flexible 2D phospholipid bilayer studded with integral, peripheral, and glycoprotein mosaics'],
        ['Facilitated diffusion', 'passive down-gradient transport via specific channel or carrier proteins without ATP'],
        ['Aquaporin', 'hydrophilic channel protein accelerating passive osmotic water movement across membranes'],
        ['Active transport', 'ATP-driven protein pump moving solutes uphill against a concentration gradient'],
        ['Na⁺/K⁺-ATPase [HL]', 'electrogenic pump exporting 3 Na⁺ and importing 2 K⁺ per ATP'],
        ['SGLT1 cotransporter [HL]', 'secondary active carrier using inward Na⁺ gradient to pull glucose uphill']
      ],
      qs: [
        { q: 'Cells absorb Solute X from 2.0 mmol dm⁻³ outside to 14.0 mmol dm⁻³ inside until cyanide stops ATP synthesis and uptake hits zero. What mechanism is this?', o: ['Simple diffusion', 'Facilitated diffusion', 'Osmosis through aquaporins', 'Active transport'], a: 3, e: 'Moving uphill against a concentration gradient and stopping completely when ATP synthesis is poisoned proves active transport.' },
        { q: 'How does cholesterol regulate fluidity in animal cell membranes [HL]?', o: ['It permanently freezes fatty-acid tails at all temperatures', 'It restricts movement at high temperature and prevents crystallization at low temperature', 'It replaces phospholipids during endocytosis', 'It pumps sodium ions out using ATP'], a: 1, e: 'Cholesterol is a bidirectional fluidity buffer: rigid rings curb excessive motion when hot and disrupt tight packing when cold.' }
      ]
    },
    organelles: {
      title: 'B2.2 Organelles & compartments',
      words: [
        ['Cristae', 'folded inner mitochondrial membrane expanding surface area for ETC and ATP synthase'],
        ['Golgi apparatus', 'curved cisternae modifying, sorting, and packaging rER proteins from cis to trans'],
        ['Lysosome', 'single-membrane acidic vesicle (pH ~5) holding digestive acid hydrolases'],
        ['Compartmentalization [HL]', 'separating reactions into organelles for concentrated enzymes and distinct pH gradients'],
        ['mRNA splicing [HL]', 'nuclear intron removal and alternative exon joining before cytoplasmic translation'],
        ['Clathrin [HL]', 'cytosolic triskelion lattice bending plasma membrane into receptor-mediated endocytic vesicles']
      ],
      qs: [
        { q: 'A lysosome maintains internal pH 5.0 inside pH 7.0 cytosol. How many times higher is lysosomal [H⁺] [HL]?', o: ['2 times higher', '20 times higher', '100 times higher', '1,000 times higher'], a: 2, e: 'pH is logarithmic base-10: a 2.0-unit drop (7.0 − 5.0) equals 10² = 100× higher [H⁺], maintained by V-type H⁺ proton pumps.' },
        { q: 'Why is separating nuclear transcription from cytoplasmic translation advantageous in eukaryotes [HL]?', o: ['It allows post-transcriptional intron removal and alternative exon splicing before translation', 'It eliminates the need for 80S ribosomes', 'It lets lysosomes digest DNA directly inside the nucleus', 'It forces prokaryotic 70S ribosomes to copy chromosomes'], a: 0, e: 'The nuclear envelope creates a window to cap, poly-A tail, and alternatively splice pre-mRNA into multiple protein isoforms.' }
      ]
    },
    specialization: {
      title: 'B2.3 Stem cells, SA:V & tissues',
      words: [
        ['SA:V cube & sphere', 'equals 6/L for cubes and 3/r for spheres; falls as size rises'],
        ['Totipotent stem cell', 'zygote or early morula cell able to form body and placenta'],
        ['Pluripotent stem cell', 'blastocyst inner cell mass or iPSC forming any body tissue, not placenta'],
        ['Multipotent niche', 'adult bone marrow or hair follicle reservoir renewing limited cell lineages'],
        ['Type I vs II pneumocytes', 'thin gas-exchange sheets versus cuboidal surfactant-secreting repair cells'],
        ['Intercalated discs', 'gap-junction and desmosome junctions synchronizing branched cardiac muscle contractions']
      ],
      qs: [
        { q: 'Model a bacterium as a sphere of radius 1.0 µm and an ovum as radius 50.0 µm. How many times larger is the bacterium’s SA:V ratio?', o: ['5 times larger', '50 times larger', '250 times larger', '2,500 times larger'], a: 1, e: 'For spheres SA:V = 3/r: bacterium = 3/1.0 = 3.0 µm⁻¹, ovum = 3/50.0 = 0.06 µm⁻¹, so 3.0 ÷ 0.06 = 50× larger.' },
        { q: 'Which specialized alveolar cell is immature in preterm Neonatal Respiratory Distress Syndrome (NRDS)?', o: ['Type I pneumocyte', 'Type II pneumocyte', 'Biconcave erythrocyte', 'Striated skeletal muscle fibre'], a: 1, e: 'Type II pneumocytes secrete amphipathic pulmonary surfactant from lamellar bodies to lower alveolar surface tension and prevent lung collapse.' }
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
