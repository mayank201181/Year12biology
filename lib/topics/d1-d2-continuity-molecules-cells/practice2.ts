import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // PAPER P3: Written Paper 3 · SL Core Structured & Extended Responses (10 Qs)
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-p3",
    title: "Written Set 3 · SL Core Structured & Extended Responses",
    level: "SL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Charge-and-size mobility + biparental band matching",
        marks: 2,
        question:
          "Outline how **agarose gel electrophoresis** separates amplified STR DNA fragments by length and explain how a child's banding profile is used to confirm biological paternity. [2]",
        hints: [
          "State the net electrical charge on DNA phosphate groups, which electrode attracts DNA, and whether shorter or longer pieces migrate farther.",
          "Recall which two individuals together account for every STR band present in a child's profile.",
        ],
        modelAnswer:
          "Phosphate groups give DNA a net negative charge, pulling fragments through agarose pores toward the positive anode where shorter fragments encounter less friction and travel farther. Because offspring inherit one homologous chromosome from each parent, every band in the child's STR profile must match either the mother or the biological father.",
        markScheme: [
          {
            point: "Negatively charged DNA (from phosphate groups) migrates through agarose pores toward the positive anode, with shorter fragments moving faster and farther.",
            keywords: ["positive anode", "negative charge", "shorter"],
          },
          {
            point: "Every band in the child's profile must match either the mother or the biological father.",
            keywords: ["mother", "must match"],
          },
        ],
        commonError:
          "Writing that DNA migrates toward the negative cathode or claiming that heavier, longer fragments move farther down the gel.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Antisense pairing vs sense T→U correspondence",
        marks: 3,
        question:
          "Distinguish between the **antisense (template)** and **sense (coding)** DNA strands during transcription, and deduce both the **mRNA** (`5'→3'`) and **sense DNA** (`5'→3'`) sequences derived from the antisense template `3'-TAC-GGA-CTT-ATC-5'`. [3]",
        hints: [
          "State which strand RNA polymerase reads by complementary pairing versus which strand matches mRNA with T instead of U.",
          "Apply RNA pairing (A→U, T→A, C→G, G→C) triplet by triplet to `3'-TAC-GGA-CTT-ATC-5'`, then convert U back to T for the sense DNA strand.",
        ],
        modelAnswer:
          "RNA polymerase reads the 3'→5' antisense strand by complementary base pairing to synthesize mRNA, whereas the 5'→3' sense strand shares the identical base order as mRNA except with thymine instead of uracil. Complementary RNA transcription produces `5'-AUG-CCU-GAA-UAG-3'`. Replacing uracil with thymine gives the corresponding sense DNA sequence `5'-ATG-CCT-GAA-TAG-3'`.",
        markScheme: [
          {
            point: "RNA polymerase reads the 3'→5' antisense strand via complementary pairing; the 5'→3' sense strand matches mRNA with T instead of U.",
            keywords: ["rna polymerase", "thymine instead of uracil", "complementary base pairing"],
          },
          {
            point: "Correctly deduces mRNA sequence: 5'-AUG-CCU-GAA-UAG-3'.",
            keywords: ["aug-ccu-gaa-uag", "augccugaauag"],
          },
          {
            point: "Correctly deduces sense DNA sequence: 5'-ATG-CCT-GAA-TAG-3'.",
            keywords: ["atg-cct-gaa-tag", "atgcctgaatag"],
          },
        ],
        commonError:
          "Leaving thymine (`T`) inside the transcribed mRNA answer or mistakenly complementary-pairing the sense strand instead of the antisense template.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Connecting code properties to biological outcomes",
        marks: 3,
        question:
          "Explain how the **universality**, **degeneracy**, and **non-overlapping triplet** properties of the genetic code respectively enable transgenic biotechnology, cushion point substitutions, and magnify single-base deletions. [3]",
        hints: [
          "Link universality to expressing a human gene such as insulin inside bacterial ribosomes.",
          "Link degeneracy (61 codons for 20 amino acids) to silent mutations, and non-overlapping triplets to reading-frame shifts.",
        ],
        modelAnswer:
          "Because virtually all prokaryotes and eukaryotes assign identical amino acids to the same codons, a human insulin coding sequence can be transferred into transgenic bacteria and translated accurately into human polypeptides. Because 61 sense codons encode only 20 amino acids, synonymous codons allow many third-base substitutions to remain silent without altering primary structure. Because nucleotides are read consecutively in non-overlapping groups of three, removing one base creates a frameshift that scrambles every downstream codon.",
        markScheme: [
          {
            point: "Universality means nearly all species share identical codon assignments, enabling transgenic synthesis such as human insulin in bacteria.",
            keywords: ["insulin", "bacteria", "identical amino acids"],
          },
          {
            point: "Degeneracy means multiple synonymous codons code for the same amino acid, buffering many substitutions as silent mutations.",
            keywords: ["synonymous", "silent", "61"],
          },
          {
            point: "Non-overlapping triplets mean deleting one base causes a frameshift altering every downstream codon.",
            keywords: ["frameshift", "downstream"],
          },
        ],
        commonError:
          "Confusing universality (shared across organisms) with degeneracy (multiple codons specifying one amino acid), or wrongly claiming one codon can specify multiple different amino acids.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "mutations-division-cancer",
        strategy: "Mutagen examples + nonsense vs indel distinction",
        marks: 4,
        question:
          "Outline **two** causes of random DNA base changes (naming at least one physical or chemical mutagen), and contrast the translational impact of a **nonsense substitution** with a **single-base insertion**. [4]",
        hints: [
          "For example, give replication errors plus a named mutagen such as UV light (thymine dimers), X-rays/gamma rays, tobacco tar, or benzene.",
          "Contrast introducing an early stop codon (`UAA`/`UAG`/`UGA`) with shifting the entire downstream reading frame.",
        ],
        modelAnswer:
          "Permanent sequence errors arise spontaneously during DNA replication or from external mutagens such as ultraviolet light forming thymine dimers, ionizing X-rays, or mutagenic chemicals like benzene and tobacco tar. A nonsense change converts an amino-acid triplet into a premature stop codon (UAA, UAG, or UGA), causing early termination and a truncated polypeptide. In contrast, adding one extra nucleotide shifts every downstream reading frame (frameshift), altering subsequent amino acids along the chain and often generating a premature stop further along.",
        markScheme: [{"point":"One valid cause: a named physical or chemical mutagen (e.g. UV light, X-rays/gamma rays, benzene, tobacco tar).","keywords":["uv","ultraviolet","thymine dimer","x-ray","gamma","benzene","tobacco","cigarette","mustard gas","ionizing radiation","ionising radiation"]},{"point":"A second valid cause: errors in DNA replication or repair, or another named mutagen.","keywords":["replication error","errors in replication","errors in dna replication","during replication","during dna replication","replication mistake","mistakes in replication","mistakes in dna replication","repair error","benzene","tobacco","cigarette","mustard gas"]},{"point":"Nonsense substitution converts a coding triplet into a stop codon (UAA, UAG, or UGA), yielding a truncated polypeptide.","keywords":["stop codon","truncated","uaa"]},{"point":"Single-base insertion causes a frameshift that alters downstream codons and amino acids.","keywords":["frameshift","subsequent amino acids"]}],
        commonError:
          "Stating that a nonsense substitution shifts the reading frame (substitutions never shift reading frames—only non-multiple-of-3 insertions or deletions do).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "mutations-division-cancer",
        strategy: "Chronological PMAT stage tracking",
        marks: 4,
        question:
          "Describe the coordinated behaviour of **chromatin/chromosomes**, **spindle microtubules**, and the **nuclear envelope** across the four mitotic stages (prophase, metaphase, anaphase, and telophase) after S phase. [4]",
        hints: [
          "Address each phase cleanly in IPMAT order, naming centromeres and sister chromatids explicitly.",
          "Check where the nuclear envelope breaks down (prophase) versus reforms (telophase).",
        ],
        modelAnswer:
          "In prophase, chromatin supercoils tightly around histones into visible double-chromatid chromosomes while microtubules assemble into a spindle and the nuclear envelope disintegrates. In metaphase, replicated chromosomes line up singly across the cell equator with microtubules attached to their centromeres. In anaphase, centromeres split and shortening microtubules pull separated sister chromatids (now independent daughter chromosomes) to opposite poles. In telophase, fresh nuclear envelopes enclose both polar clusters and chromosomes uncoil back into extended chromatin.",
        markScheme: [
          {
            point: "Prophase: chromatin condenses/supercoils into visible chromosomes (with histones), spindle forms, and nuclear envelope breaks down.",
            keywords: ["supercoils", "histones", "disintegrates"],
          },
          {
            point: "Metaphase: chromosomes align singly along the equator with spindle attachments at centromeres.",
            keywords: ["equator", "centromeres", "singly"],
          },
          {
            point: "Anaphase: centromeres split/divide and shortening microtubules pull sister chromatids to opposite poles.",
            keywords: ["sister chromatids", "opposite poles", "centromeres split"],
          },
          {
            point: "Telophase: nuclear envelopes reform around polar sets and chromosomes uncoil/decondense.",
            keywords: ["uncoil", "enclose", "reform"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate description of mitotic stages." },
          { band: "1–2", marks: [1, 2], descriptor: "Describes two stages accurately or omits centromere/sister chromatid specificity." },
          { band: "3–4", marks: [3, 4], descriptor: "Clear chronological account across all four stages integrating chromosomes, spindle fibres, and nuclear envelope." },
        ],
        commonError:
          "Claiming DNA replication takes place during prophase instead of S phase of interphase, or saying 'homologous chromosomes' separate during mitotic anaphase.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Animal vs plant cytoplasmic division + unequal cleavage",
        marks: 3,
        question:
          "Distinguish between **cytokinesis** in animal cells and plant cells, and outline **one** biological context where **unequal cytoplasmic division** is functionally adaptive. [3]",
        hints: [
          "Contrast the actin–myosin contractile ring in flexible animal membranes with Golgi-vesicle assembly behind rigid cellulose walls.",
          "Recall mammalian oogenesis (oocyte + polar bodies) or yeast budding.",
        ],
        modelAnswer:
          "Animal cells lack rigid cell walls and constrict an actin–myosin contractile ring around the equator, pinching the plasma membrane inward as a cleavage furrow until two cells separate. Plant cells are encased in rigid cellulose walls that cannot pinch inward, so Golgi vesicles coalesce along the midline to build a cell plate that matures into a new wall. Unequal division is adaptive during mammalian oogenesis, retaining nutrient-rich cytoplasm and organelles inside one large oocyte to fuel embryonic growth while discarding excess chromosomes in tiny polar bodies.",
        markScheme: [
          {
            point: "Animal cells form an inward-pinching cleavage furrow via an actin–myosin contractile ring.",
            keywords: ["cleavage furrow", "actin", "myosin"],
          },
          {
            point: "Plant cells fuse Golgi vesicles at the equator to construct a cell plate (new cellulose wall).",
            keywords: ["cell plate", "golgi vesicles", "cellulose"],
          },
          {
            point: "Valid adaptive example of unequal cytokinesis: mammalian oogenesis (large nutrient-rich oocyte + tiny polar bodies) or yeast budding.",
            keywords: ["oogenesis", "polar bodies", "budding"],
          },
        ],
        commonError:
          "Stating that plant cells divide their cytoplasm with a cleavage furrow or confusing cytokinesis (cytoplasmic division) with mitosis (nuclear division).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Non-disjunction pathways & trisomy 21 karyotype",
        marks: 4,
        question:
          "Explain how **non-disjunction** during meiosis can result in an offspring with **Down syndrome (trisomy 21)**, contrast the gamete karyotypes produced when failure occurs in **Meiosis I** versus **Meiosis II**, and state the trend associated with maternal age. [4]",
        hints: [
          "Identify which chromosomes fail to separate in Anaphase I versus Anaphase II.",
          "Count how many of the four gametes end up normal (n), (n + 1), or (n − 1) in each case, then trace fertilization (24 + 23 = 47).",
        ],
        modelAnswer:
          "Non-disjunction happens when homologous pair 21 fails to separate in Anaphase I or sister chromatids fail to split in Anaphase II. Failure in Meiosis I produces entirely abnormal gametes—two (n + 1) and two (n − 1)—whereas failure in Meiosis II leaves one unaffected division, yielding two normal haploid (n) gametes alongside one (n + 1) and one (n − 1) gamete. When an (n + 1) gamete carrying 24 chromosomes (two copies of chromosome 21) fuses with a normal 23-chromosome gamete, the zygote carries 47 chromosomes with three copies of chromosome 21. The probability of this error increases markedly with advancing maternal age.",
        markScheme: [
          {
            point: "Defines non-disjunction as failure of homologous chromosomes (Anaphase I) or sister chromatids (Anaphase II) to separate.",
            keywords: ["anaphase i", "anaphase ii", "sister chromatids"],
          },
          {
            point: "Meiosis I failure yields two (n+1) and two (n−1) gametes; Meiosis II failure yields two normal (n), one (n+1), and one (n−1) gamete.",
            keywords: ["two normal", "n + 1", "n+1"],
          },
          {
            point: "Fertilization of an (n+1) gamete (24 chromosomes) by a normal (n) gamete (23) yields a 47-chromosome zygote with three copies of chromosome 21.",
            keywords: ["47", "three copies", "24"],
          },
          {
            point: "Incidence of trisomy 21 increases with advancing maternal age.",
            keywords: ["increases", "advancing", "rises"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate explanation of meiotic non-disjunction." },
          { band: "1–2", marks: [1, 2], descriptor: "Links failed separation to an extra chromosome 21 without contrasting Meiosis I vs II or stating karyotype numbers." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately distinguishes Meiosis I vs II gamete outcomes, traces 24 + 23 = 47 fertilization, and notes the maternal-age correlation." },
        ],
        commonError:
          "Putting the error in the parent's body cells (somatic mitosis) instead of in meiosis, or stating that both Meiosis I and Meiosis II failures produce zero normal haploid gametes.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Hypertonic wall vs wall-less contrast + dynamic equilibrium",
        marks: 3,
        question:
          "Explain the structural effects of transferring both a human red blood cell and an onion epidermal cell into a **hypertonic `1.0 mol dm⁻³` sucrose solution**, and explain what happens to individual water molecules once a cell reaches **isotonic equilibrium**. [3]",
        hints: [
          "State the net direction of passive osmosis down the water potential gradient.",
          "Use exact structural terms for animal versus plant dehydration, and distinguish net flow from individual molecular diffusion.",
        ],
        modelAnswer:
          "Because the external bath has a higher solute concentration and lower water potential than cytoplasm, water exits both cells passively across their membranes. Lacking a rigid wall, the red blood cell shrinks and shrivels in a process called crenation, whereas the onion cell loses vacuolar water until its protoplast pulls away from the cellulose wall (plasmolysis). Once isotonicity is reached, water molecules do not halt; instead they cross the membrane in both directions at equal rates, producing zero net movement (dynamic equilibrium).",
        markScheme: [
          {
            point: "Net water leaves both cells passively by osmosis from higher to lower water potential (lower to higher solute concentration).",
            keywords: ["water exits", "lower water potential", "higher solute"],
          },
          {
            point: "Red blood cell shrinks/shrivels (crenation), whereas the onion cell protoplast pulls away from its cellulose wall (plasmolysis).",
            keywords: ["crenation", "plasmolysis", "protoplast"],
          },
          {
            point: "At isotonicity, water molecules keep crossing in both directions at equal rates giving zero net movement (dynamic equilibrium).",
            keywords: ["equal rates", "dynamic equilibrium", "zero net"],
          },
        ],
        commonError:
          "Describing shrivelled animal cells as 'plasmolysed' (only walled cells undergo plasmolysis) or asserting that water molecules stop crossing membranes at isotonic equilibrium.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "mutations-division-cancer",
        strategy: "Root-tip mitotic index calculation & meristem physiology",
        marks: 4,
        question:
          "Students score two sections from an onion root tip: **Zone A** (1 mm behind the root cap) contains **164** interphase cells and **36** cells in P, M, A, or T; **Zone B** (8 mm behind the root cap) contains **192** interphase cells and **8** cells in P, M, A, or T. Calculate the **mitotic index (%)** for both regions and explain the biological reason for this difference. [4]",
        hints: [
          "Compute total cells observed for each region by adding interphase PLUS mitotic cells ({{164 + 36}} and {{192 + 8}}).",
          "Connect a high mitotic index near the root tip to actively dividing apical meristem tissue versus older differentiating tissue farther back.",
        ],
        modelAnswer:
          "Total cells observed must include both interphase and dividing cells, giving 200 cells in each sample (164 + 36 = 200; 192 + 8 = 200). For the 1 mm tip region, the mitotic index is (36 ÷ 200) × 100 = 18%. For the 8 mm region, the mitotic index is (8 ÷ 200) × 100 = 4%. The tip shows a four-and-a-half-fold higher proliferation rate because it lies within the actively dividing apical meristem driving primary root growth, whereas cells 8 mm farther back have entered elongation and specialization and mostly remain in interphase.",
        markScheme: [
          {
            point: "Correctly sums interphase + mitotic cells to get total denominator = 200 cells.",
            keywords: ["200"],
          },
          {
            point: "Calculates Zone A mitotic index = 18% (or 0.18).",
            keywords: ["18%", "0.18"],
          },
          {
            point: "Calculates Zone B mitotic index = 4% (or 0.04).",
            keywords: ["4%", "0.04"],
          },
          {
            point: "Explains Zone A is actively dividing apical meristem driving root growth, whereas Zone B consists of elongating/differentiating cells mostly in interphase.",
            keywords: ["meristem", "elongation", "root growth"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect arithmetic and no valid biological explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Divides by interphase alone or omits meristem growth rationale." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate 18% and 4% indices using total 200 cells, linked clearly to apical meristem division versus tissue elongation/differentiation." },
        ],
        commonError:
          "Dividing dividing cells by interphase cells alone (36 ÷ 164 = 22.0%) rather than total cells observed (36 ÷ 200 = 18%).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "End-to-end molecular continuity & heritable change",
        marks: 5,
        question:
          "Explain how **semi-conservative DNA replication**, **mitosis**, **transcription**, and **translation** work sequentially to guarantee that daughter somatic cells synthesize identical enzymes, and explain why **germ-line mutations** remain essential for long-term evolutionary change. [5]",
        hints: [
          "Trace the information flow step-by-step: Helicase + DNA polymerase (semi-conservative) → identical sister chromatids separated in mitosis → RNA polymerase on antisense DNA → ribosome/tRNA polypeptide assembly.",
          "Finish by linking heritable germ-line base changes to novel alleles and natural selection.",
        ],
        modelAnswer:
          "Before somatic cell division, helicase unzips double-stranded DNA by breaking hydrogen bonds and DNA polymerase aligns complementary deoxyribonucleotides via phosphodiester bonds, ensuring semi-conservative copying where each daughter helix retains one original template paired with one new strand. Mitosis then splits identical sister chromatids to opposite poles, supplying both daughter nuclei with the exact same nucleotide sequence. Inside each daughter nucleus, RNA polymerase transcribes the antisense template into identical single-stranded mRNA transcripts (substituting uracil for thymine). In the cytoplasm, ribosomes decode mRNA triplets sequentially through complementary tRNA anticodons, joining amino acids by peptide bonds until a stop codon releases identical functional enzymes. While somatic fidelity maintains body tissues, random base changes arising in gametes or gamete-forming cells pass to offspring as new heritable alleles, providing the raw genetic variation on which natural selection acts.",
        markScheme: [
          {
            point: "Semi-conservative copying uses helicase (breaking H-bonds) and DNA polymerase (phosphodiester bonds) so each duplex retains one parental strand and one new strand.",
            keywords: ["helicase", "phosphodiester", "one original template"],
          },
          {
            point: "Mitosis separates identical sister chromatids so both daughter nuclei inherit the exact same DNA sequence.",
            keywords: ["sister chromatids", "exact same"],
          },
          {
            point: "RNA polymerase reads the antisense DNA strand to synthesize identical complementary mRNA (using U instead of T).",
            keywords: ["rna polymerase", "antisense", "uracil"],
          },
          {
            point: "Ribosomes pair mRNA codons with complementary tRNA anticodons, forming peptide bonds until a stop codon releases identical enzymes.",
            keywords: ["anticodons", "peptide bonds", "stop codon"],
          },
          {
            point: "Gametic/germ-line sequence changes are passed to offspring, creating novel heritable alleles for natural selection.",
            keywords: ["natural selection", "heritable alleles", "gametes"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No coherent account of genetic continuity or evolutionary change." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions replication or protein synthesis superficially without enzyme/bond specificity or mitotic continuity." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately links replication, mitosis, transcription, and translation, with brief or incomplete evolutionary link." },
          { band: "5", marks: [5, 5], descriptor: "Seamless SL synthesis connecting semi-conservative enzymology, sister-chromatid segregation, antisense transcription, tRNA translation, and germ-line alleles for natural selection." },
        ],
        commonError:
          "Stating that helicase breaks covalent phosphodiester bonds or claiming that somatic mutations in adult organs are inherited by offspring for natural selection.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p3-q11",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Trace Meselson–Stahl ¹⁵N/¹⁴N density bands across Generation 1 and Generation 2",
        marks: 4,
        question:
          "Explain how the Meselson–Stahl nitrogen-isotope centrifugation experiment supported the semi-conservative model of DNA copying while ruling out both the conservative and dispersive models. [4]",
        hints: [
          "Describe the starting heavy (¹⁵N) culture shifted to light (¹⁴N) medium.",
          "Contrast the single intermediate band after Generation 1 (falsifying conservative) with the 50% intermediate : 50% light bands after Generation 2 (falsifying dispersive).",
        ],
        modelAnswer:
          "Meselson and Stahl grew E. coli for many generations in heavy nitrogen (¹⁵N) medium so every parental DNA strand was dense, then transferred the bacteria to light nitrogen (¹⁴N) medium and separated extracted DNA by density-gradient centrifugation. After one generation in ¹⁴N, 100% of the DNA formed a single intermediate hybrid band (¹⁵N/¹⁴N), which immediately falsified the conservative model (which predicted two separate bands: 50% heavy and 50% light). After two generations in ¹⁴N, centrifugation revealed two equal bands — 50% intermediate hybrid (¹⁵N/¹⁴N) and 50% purely light (¹⁴N/¹⁴N). This Generation 2 split falsified the dispersive model (which predicted only one lighter uniform band) and confirmed that each original strand acts intact as a template paired with a newly built strand.",
        markScheme: [
          {
            point: "Bacteria grown first in heavy ¹⁵N medium are shifted into light ¹⁴N medium and separated by density-gradient centrifugation.",
            keywords: ["15n", "14n", "density-gradient"],
          },
          {
            point: "Generation 1 yields a single intermediate hybrid band (100% ¹⁵N/¹⁴N), ruling out the conservative model (which predicted separate heavy and light bands).",
            keywords: ["intermediate", "hybrid", "falsified the conservative"],
          },
          {
            point: "Generation 2 yields two equal bands: 50% intermediate hybrid (¹⁵N/¹⁴N) and 50% light (¹⁴N/¹⁴N).",
            keywords: ["50%", "two equal bands", "purely light"],
          },
          {
            point: "Generation 2 pattern rules out the dispersive model (which predicted a single uniform band), confirming each parental strand serves as a template for one new strand.",
            keywords: ["falsified the dispersive", "template", "newly built strand"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate account of the Meselson–Stahl experiment." },
          { band: "1–2", marks: [1, 2], descriptor: "Describes ¹⁵N to ¹⁴N transfer or Generation 1 band without clearly falsifying both alternative models." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately traces ¹⁵N→¹⁴N shift, Gen 1 single hybrid band (ruling out conservative), and Gen 2 50:50 hybrid:light bands (ruling out dispersive)." },
        ],
        commonError:
          "Claiming that Generation 1 alone disproves the dispersive model — both semi-conservative and dispersive models predict a single intermediate band after Generation 1; Generation 2 is required to distinguish them.",
      },
    ],
  },

  // ===========================================================================
  // PAPER P4: Written Paper 4 · HL Extension Mechanisms, Epigenetics & Water Potential (10 Qs)
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-p4",
    title: "Written Set 4 · HL Extension Mechanisms, Epigenetics & Water Potential",
    level: "HL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "5'-triphosphate energetics & proofreading necessity",
        marks: 3,
        question:
          "Explain how the chemical structure of incoming **deoxyribonucleoside triphosphates (dNTPs)** enforces **5'→3'** polymerization, and explain why **3'→5' exonuclease proofreading** by DNA polymerase III would permanently stall replication if new chains grew 3'→5' instead. [3]",
        hints: [
          "Identify which carbon carries the high-energy triphosphate tail and which carbon on the growing chain accepts the new bond.",
          "Trace what chemical end remains after removing a mismatched base under 5'→3' growth versus hypothetical 3'→5' growth.",
        ],
        modelAnswer:
          "Every incoming nucleotide carries its high-energy triphosphate group on the 5' carbon; cleaving off pyrophosphate (PPᵢ) releases the free energy needed to form a covalent phosphodiester bond onto the growing strand's exposed 3'-OH terminus. Because each new monomer supplies its own polymerization energy, excising a mismatched terminal base during 5'→3' growth still leaves an intact, reactive 3'-OH end ready to accept a replacement monomer. If chains instead elongated 3'→5', the high-energy triphosphate would sit on the growing strand's 5' end, so proofreading removal of an incorrect base would leave a dead 5'-monophosphate stump incapable of further condensation.",
        markScheme: [
          {
            point: "Incoming dNTPs carry a high-energy 5' triphosphate; releasing pyrophosphate (PPᵢ) powers phosphodiester addition onto a free 3'-OH end.",
            keywords: ["pyrophosphate", "3'-oh", "phosphodiester"],
          },
          {
            point: "In 5'→3' synthesis, excising a mismatch preserves a reactive 3'-OH end extendable by a fresh energetic dNTP.",
            keywords: ["reactive", "replacement", "intact"],
          },
          {
            point: "In hypothetical 3'→5' synthesis, excising a mismatch leaves a dead 5'-monophosphate end with no high-energy triphosphate to add the next base.",
            keywords: ["monophosphate", "stump", "incapable"],
          },
        ],
        commonError:
          "Claiming the lagging strand is synthesized in the 3'→5' direction—BOTH strands grow strictly 5'→3', while only backward proofreading excision operates 3'→5'.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "tRNA charging, polysome speed & proteasome turnover",
        marks: 4,
        question:
          "Outline the distinct molecular roles of **tRNA-activating enzymes**, **polysomes**, and the **ubiquitin–proteasome pathway** in coordinating translation accuracy, polypeptide output, and protein turnover in eukaryotes. [4]",
        hints: [
          "Specify ATP usage and the 3'-CCA acceptor stem for tRNA charging.",
          "Describe multiple ribosomes on one mRNA for polysomes, and covalent ubiquitin tagging + amino-acid recycling for proteasomes.",
        ],
        modelAnswer:
          "ATP-dependent activating enzymes covalently load each specific amino acid onto the 3'-CCA acceptor end of its matching tRNA molecule. By pairing the exact amino acid to the proper anticodon, these enzymes safeguard fidelity before charged tRNAs enter ribosomal A sites. Simultaneously, polysomes assemble multiple ribosomes along a single mature mRNA transcript so many identical polypeptide copies are translated rapidly at once. Once proteins become misfolded or obsolete, cells attach ubiquitin tags that route them to barrel-shaped proteasomes for hydrolysis back into reusable amino acids.",
        markScheme: [
          {
            point: "ATP-dependent tRNA-activating enzymes covalently attach specific amino acids to the 3'-CCA end of matching tRNAs.",
            keywords: ["atp", "3'-cca", "matching trna"],
          },
          {
            point: "Accurate charging guarantees that each tRNA anticodon delivers the correct amino acid at the ribosome.",
            keywords: ["anticodon", "fidelity"],
          },
          {
            point: "Polysomes consist of multiple ribosomes translating one mRNA simultaneously to amplify identical polypeptide yield quickly.",
            keywords: ["multiple ribosomes", "simultaneously", "identical"],
          },
          {
            point: "Worn or misfolded polypeptides are tagged with ubiquitin and degraded by proteasomes into reusable amino acids.",
            keywords: ["ubiquitin", "proteasomes", "reusable amino acids"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid outline of tRNA activation, polysomes, or proteasome recycling." },
          { band: "1–2", marks: [1, 2], descriptor: "Outlines one or two components without ATP/3'-CCA specificity or amino-acid recycling." },
          { band: "3–4", marks: [3, 4], descriptor: "Precise HL outline covering ATP-dependent 3'-CCA tRNA charging, simultaneous polysome translation, and ubiquitin–proteasome recycling." },
        ],
        commonError:
          "Confusing proteasomes (which degrade polypeptides) with spliceosomes (which excise pre-mRNA introns), or forgetting that tRNA charging consumes ATP.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Purifying selection on conserved loci + knockout reverse genetics",
        marks: 3,
        question:
          "Explain why eukaryotic sequences encoding **histones**, **rRNA**, and developmental ***HOX* proteins** remain **highly conserved** over hundreds of millions of years, and explain how **gene knockouts** allow researchers to determine the role of a conserved gene. [3]",
        hints: [
          "Clarify whether mutations stop occurring in these genes OR whether natural selection removes organisms carrying those mutations.",
          "Explain what a targeted knockout (e.g., via CRISPR–Cas9) does to a locus and what researchers observe afterward.",
        ],
        modelAnswer:
          "Random replication errors and mutagen hits still occur across these loci, yet histones, rRNA, and embryonic patterning factors execute indispensable structural and developmental functions such as nucleosome packaging and ribosome catalysis. Consequently, nearly every non-silent base change severely impairs survival or fertility and is rapidly eliminated by purifying selection. A second hypothesis is that these sequences mutate at a slower rate. To confirm a conserved gene's exact function, scientists engineer a targeted knockout—often using CRISPR–Cas9—to inactivate the locus and identify its physiological role from the specific trait or pathway lost.",
        markScheme: [
          {
            point: "Mutations still occur randomly, but histones, rRNA, and HOX products perform essential cellular or developmental functions.",
            keywords: ["nucleosome", "indispensable", "essential"],
          },
          {
            point: "Nearly any change impairs fitness/survival and is removed by purifying (stabilizing) selection (also accept the second hypothesis: these sequences mutate at a slower rate).",
            keywords: ["purifying selection","stabilizing selection","stabilising selection","eliminated","selected against","removed by","slower rate","slower mutation","mutate more slowly","mutate slower","lower mutation rate"],
          },
          {
            point: "A knockout (e.g. via CRISPR–Cas9) selectively inactivates the target locus so researchers deduce its normal role from lost traits.",
            keywords: ["inactivate", "crispr", "lost"],
          },
        ],
        commonError:
          "Writing that highly conserved genes never mutate. A slower mutation rate is a hypothesis you may use, but mutations still happen, and harmful ones are removed by purifying selection.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Cyclin D/E/A/B checkpoint cascade + malignancy pathology",
        marks: 4,
        question:
          "Explain how sequential waves of **Cyclins D, E, A, and B** regulate progression through the **G₁/S**, **G₂/M**, and **M (spindle)** checkpoints, and explain why **malignant** tumours present a far greater systemic threat than **benign** tumours. [4]",
        hints: [
          "Explain cyclin–CDK activation and target phosphorylation, matching specific cyclins to G₁/S versus G₂/M.",
          "Include what the M (spindle) checkpoint verifies before anaphase, and contrast encapsulated benign growth with malignant metastasis.",
        ],
        modelAnswer:
          "Each cyclin rises past a threshold concentration and binds a cyclin-dependent kinase (CDK), forming an active enzyme complex that phosphorylates regulatory proteins before the cyclin is swiftly degraded. Cyclins D and E authorize passage past G₁/S to initiate DNA replication, Cyclin A coordinates S through G₂, and a sharp Cyclin B peak triggers the G₂/M transition into mitosis. During metaphase, the spindle checkpoint confirms proper microtubule attachment to centromeres before authorizing sister chromatid separation. While benign masses stay localized inside fibrous capsules, malignant cells invade adjacent organs and disperse through blood or lymph vessels to establish secondary tumours (metastasis) across vital sites.",
        markScheme: [
          {
            point: "Cyclins accumulate past thresholds, bind CDKs to phosphorylate target proteins, and then degrade rhythmically.",
            keywords: ["cdk", "phosphorylates", "degraded"],
          },
          {
            point: "Cyclins D/E drive the G₁/S checkpoint (S-phase entry) while Cyclin B peaks sharply to trigger G₂/M entry into mitosis.",
            keywords: ["cyclin b", "cyclins d and e", "mitosis"],
          },
          {
            point: "The M (spindle) checkpoint checks proper microtubule–centromere attachment before sister chromatid separation.",
            keywords: ["microtubule", "centromeres", "sister chromatid"],
          },
          {
            point: "Benign tumours stay localized/encapsulated, whereas malignant cells invade tissues and travel via blood or lymph to form secondary tumours (metastasis).",
            keywords: ["metastasis", "secondary tumours", "capsules"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of cyclin–CDK checkpoints or tumour pathology." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions cyclins or metastasis broadly without CDK phosphorylation or specific checkpoint functions." },
          { band: "3–4", marks: [3, 4], descriptor: "Rigorous HL integration of cyclin–CDK phosphorylation, D/E vs B timing, spindle attachment checks, and benign encapsulation vs malignant metastasis." },
        ],
        commonError:
          "Stating that CDK concentrations fluctuate wildly across the cell cycle (CDK levels stay steady while cyclin concentrations oscillate) or claiming benign tumours metastasize.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Cis-regulatory DNA elements & steroid hormone transcription factors",
        marks: 4,
        question:
          "Explain how **promoters**, distant **enhancers**, **silencers**, and **steroid hormone receptors** coordinate cell-type-specific transcription on identical nuclear genomes. [4]",
        hints: [
          "Describe general transcription factors at upstream promoters, DNA looping connecting distal activators to promoters, and repressors at silencers.",
          "Explain how lipid-soluble hormones like oestradiol or testosterone cross plasma membranes to regulate genes directly.",
        ],
        modelAnswer:
          "Upstream of every structural gene lies a promoter where general transcription factors assemble to recruit RNA polymerase to the start site. Thousands of base pairs away, activator proteins bind enhancer motifs and bend intervening DNA into a loop so activators contact the promoter complex and sharply accelerate mRNA initiation. Conversely, repressor proteins dock onto silencer regions to block RNA polymerase assembly and inhibit expression. In addition, lipid-soluble steroids such as oestradiol or testosterone diffuse across plasma membranes and bind intracellular receptors, creating ligand-activated transcription factors that enter the nucleus and switch target genes on or off.",
        markScheme: [
          {
            point: "General transcription factors bind upstream promoters directly to recruit RNA polymerase.",
            keywords: ["general transcription factors", "rna polymerase", "upstream"],
          },
          {
            point: "Activator proteins bind distant enhancers and DNA bends into a loop contacting the promoter complex to boost transcription.",
            keywords: ["activator", "loop", "boost"],
          },
          {
            point: "Repressor proteins bind silencers to block or inhibit transcription.",
            keywords: ["repressor", "inhibit", "block"],
          },
          {
            point: "Lipid-soluble steroid hormones (e.g., oestradiol, testosterone) diffuse into cells and bind intracellular receptors acting directly as nuclear transcription factors.",
            keywords: ["oestradiol", "intracellular", "ligand-activated"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate account of eukaryotic transcriptional regulation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies promoters or enhancers superficially without looping, repressors, or intracellular hormone mechanisms." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains promoter recruitment, distal enhancer DNA looping, silencer repression, and ligand-activated intracellular steroid receptors." },
        ],
        commonError:
          "Stating that enhancers must sit right next to a promoter or claiming that steroid hormones bind surface receptors because they cannot cross phospholipid bilayers.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Mitotic maintenance vs reprogramming vs parent-of-origin imprinting",
        marks: 4,
        question:
          "Explain how differentiated adult liver cells retain their epigenetic state across **mitotic divisions**, why genome-wide **epigenetic reprogramming** occurs in early embryos, and how **genomic imprinting** accounts for the size difference between a **liger** and a **tigon**. [4]",
        hints: [
          "Name the maintenance enzyme copying cytosine methyl tags onto newly synthesized daughter strands during mitosis.",
          "Link embryonic erasure to restoring zygote totipotency, and trace paternal growth-promoting versus maternal growth-limiting lion imprints.",
        ],
        modelAnswer:
          "After semi-conservative DNA replication in dividing liver cells, DNA methyltransferases copy parental cytosine methyl tags onto newly synthesized daughter strands, preserving hepatocyte identity across somatic mitosis. By contrast, during gametogenesis and early embryogenesis, most chemical tags are erased so the fertilized zygote regains totipotency capable of differentiating into every body tissue. A small subset of imprinted genes escapes this erasure, keeping either the maternal or paternal allele silenced depending on parent of origin. Crossing a male lion with a female tiger yields a giant liger because it inherits strong paternal lion growth-promoting alleles without lion maternal growth-limiting imprints, whereas a male tiger crossed with a female lion produces a much smaller tigon.",
        markScheme: [
          {
            point: "DNA methyltransferases copy cytosine methylation tags onto newly synthesized daughter strands after replication, preserving somatic cell identity.",
            keywords: ["methyltransferases", "daughter strands", "hepatocyte"],
          },
          {
            point: "Most epigenetic tags are erased during gametogenesis/early embryogenesis to restore zygote totipotency.",
            keywords: ["erased", "totipotency"],
          },
          {
            point: "Imprinted loci escape erasure, maintaining parent-of-origin silencing of either the maternal or paternal allele.",
            keywords: ["escape", "parent of origin", "silenced"],
          },
          {
            point: "Liger (male lion × female tiger) inherits lion paternal growth-promoting imprints without lion maternal growth-limiting imprints, outgrowing the tigon.",
            keywords: ["male lion", "growth-promoting", "growth-limiting"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate explanation of epigenetic inheritance or imprinting." },
          { band: "1–2", marks: [1, 2], descriptor: "States that marks are copied or erased without naming methyltransferases, totipotency, or reciprocal parent-of-origin imprints." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates mitotic methyltransferase maintenance, totipotency erasure, reprogramming escape, and reciprocal lion/tiger growth imprints." },
        ],
        commonError:
          "Claiming ligers and tigons differ in chromosome number or DNA species composition—both carry identical 50% lion and 50% tiger nuclear sets, so the size difference comes from parent-of-origin imprinting.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Quantitative CpG analysis & epigenetic drug mechanism",
        marks: 4,
        question:
          "In a melanoma cell culture, the tumour suppressor gene *RB1* carries zero DNA sequence mutations, yet **39 out of 50** promoter CpG cytosines are methylated and surrounding histone tails are hypoacetylated. Calculate the **percentage CpG methylation**, explain why *RB1* is transcriptionally silent, and predict the mechanism by which an **HDAC inhibitor** used together with a **DNMT inhibitor** could restore *RB1* expression. [4]",
        hints: [
          "Convert 39 out of 50 into a percentage: {{(39 / 50) * 100}}.",
          "Connect methylated cytosines + positive unacetylated lysines to heterochromatin, then explain how blocking deacetylases (HDAC) or methyltransferases (DNMT) opens euchromatin.",
        ],
        modelAnswer:
          "The promoter is (39 ÷ 50) × 100 = 78% methylated. Heavy cytosine methylation recruits chromatin-condensing complexes while unacetylated, positively charged lysine tails bind tightly to the negatively charged DNA phosphate backbone, compacting the locus into dense heterochromatin that blocks transcription factors and RNA polymerase. Treating dividing cells with a histone deacetylase (HDAC) inhibitor preserves neutral acetyl groups on histone lysines, weakening electrostatic attraction to DNA and opening accessible euchromatin; at the same time, a DNA methyltransferase (DNMT) inhibitor stops methyl tags from being copied onto daughter strands, so promoter methylation falls. Together these changes relieve silencing and restore functional tumour suppressor transcription to re-establish cell-cycle braking.",
        markScheme: [
          {
            point: "Correctly calculates percentage CpG methylation = 78%.",
            keywords: ["78%"],
          },
          {
            point: "Heavy cytosine methylation and positive unacetylated lysine tails compact DNA into dense heterochromatin, blocking RNA polymerase.",
            keywords: ["heterochromatin", "positively charged", "rna polymerase"],
          },
          {
            point: "HDAC inhibitor keeps lysines acetylated/neutralized (weakening histone–DNA attraction) OR DNMT inhibitor prevents copying methyl tags onto daughter strands.",
            keywords: ["acetyl", "neutral", "weakening"],
          },
          {
            point: "Chromatin relaxes into accessible euchromatin, restoring transcription and cell-cycle braking.",
            keywords: ["euchromatin", "braking"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect percentage and flawed chromatin mechanism." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes 78% or states chromatin opens without linking charge neutralization or methyltransferase copying." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate 78% calculation paired with heterochromatin silencing, electrostatic/copying drug mechanism, and restored euchromatin braking." },
        ],
        commonError:
          "Confusing an HDAC inhibitor (which blocks acetyl removal and thereby INCREASES acetylation) with an enzyme that strips acetyl groups, or claiming methylation mutates C bases.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Hydration shells + incipient plasmolysis vs full turgor equations",
        marks: 4,
        question:
          "Explain at the molecular level why adding dissolved solutes makes **solute potential ({{Ψ_s}})** negative, and compare the water-potential relationships ({{Ψ = Ψ_s + Ψ_p}}) of a plant mesophyll cell at **incipient plasmolysis** versus **full turgor** in pure water. [4]",
        hints: [
          "Reference pure water's 0 kPa baseline and how solute hydration shells restrict free water motion.",
          "Set {{Ψ_p = 0}} at incipient plasmolysis and {{Ψ = 0}} at full turgor equilibrium in pure water.",
        ],
        modelAnswer:
          "Pure water at standard atmospheric pressure is defined as 0 kPa. Dissolving ions or polar molecules traps water molecules in ordered hydration shells, lowering the proportion of free, mobile water molecules and reducing water's chemical free energy below zero so solute potential is always negative. At incipient plasmolysis, the plasma membrane just detaches from the cellulose wall and exerts zero outward push, giving {{Ψ_p = 0}} kPa so total water potential equals solute potential ({{Ψ = Ψ_s}}). When placed in pure water (0 kPa), net water enters until rigid wall resistance builds positive turgor pressure matching the negative solute potential; at full turgor equilibrium, total water potential reaches 0 kPa and {{Ψ_p = -Ψ_s}}.",
        markScheme: [
          {
            point: "Dissolved solutes bind water into hydration shells, reducing free mobile water molecules and lowering free energy below pure water (0 kPa).",
            keywords: ["hydration shells", "free energy", "0 kpa"],
          },
          {
            point: "At incipient plasmolysis, the membrane just stops pressing on the wall so Ψ_p = 0 and total Ψ = Ψ_s.",
            keywords: ["detaches", "zero outward", "equals solute potential"],
          },
          {
            point: "In pure water, net influx builds positive wall pressure potential (Ψ_p > 0) against the rigid cellulose wall.",
            keywords: ["wall resistance", "positive turgor"],
          },
          {
            point: "At full turgor equilibrium in pure water, total Ψ = 0 kPa so Ψ_p = −Ψ_s.",
            keywords: ["reaches 0", "psi_p = -psi_s", "-ψ_s"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid molecular or quantitative explanation of water potential." },
          { band: "1–2", marks: [1, 2], descriptor: "States Ψ_s is negative or gives one boundary condition without hydration shells or full turgor balance." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates hydration shells, 0 kPa baseline, incipient plasmolysis (Ψ_p = 0, Ψ = Ψ_s), and full turgor (Ψ = 0, Ψ_p = −Ψ_s)." },
        ],
        commonError:
          "Claiming that pressure potential equals zero at full turgor (it equals zero at incipient plasmolysis; at full turgor in pure water, total Ψ equals zero while Ψ_p = −Ψ_s is strongly positive).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "MPa→kPa conversion, signed gradient & equilibrium turgor",
        marks: 5,
        question:
          "Two adjacent plant parenchyma cells are in contact: **Cell P** has {{Ψ_s = -0.92}} MPa and {{Ψ_p = +0.47}} MPa, whereas **Cell Q** has {{Ψ_s = -780}} kPa and {{Ψ_p = +130}} kPa. Convert Cell P's components into **kPa**, calculate the total water potential (**Ψ**) of both cells, predict the direction of **net water movement**, and calculate Cell Q's final equilibrium **pressure potential ({{Ψ_p}})** if Cell Q alone is transferred into an open sucrose bath at **−520 kPa** (assuming negligible change in {{Ψ_s}}). [5]",
        hints: [
          "Multiply MPa values by 1000 to convert to kPa before summing {{Ψ = Ψ_s + Ψ_p}}.",
          "Compare the signed totals for Cell P and Cell Q to find flow direction, then solve {{-520 = -780 + Ψ_p}} for the open bath equilibrium.",
        ],
        modelAnswer:
          "Using 1 MPa = 1000 kPa, Cell P has {{Ψ_s = -920}} kPa and {{Ψ_p = +470}} kPa, yielding a total water potential of {{Ψ_P = -920 + 470 = -450}} kPa. For Cell Q, total water potential is {{Ψ_Q = -780 + 130 = -650}} kPa. Because −450 kPa is higher (less negative) than −650 kPa, net water diffuses passively by osmosis from Cell P into Cell Q. When Cell Q is later immersed in the −520 kPa sucrose bath, −520 kPa is less negative than −650 kPa, so net water enters Cell Q until internal total potential rises to −520 kPa. Solving {{-520 = -780 + Ψ_p}} gives a final equilibrium turgor pressure potential of +260 kPa.",
        markScheme: [
          {
            point: "Converts Cell P via 1 MPa = 1000 kPa (−920 kPa and +470 kPa) and calculates Ψ_P = −450 kPa.",
            keywords: ["-920", "-450"],
          },
          {
            point: "Calculates Ψ_Q = −780 + 130 = −650 kPa.",
            keywords: ["-650"],
          },
          {
            point: "Predicts net water flow from Cell P into Cell Q because −450 kPa is higher (less negative) than −650 kPa.",
            keywords: ["from cell p into cell q", "less negative"],
          },
          {
            point: "Recognizes net water enters Cell Q in the −520 kPa bath (−520 > −650) until equilibrium at Ψ_Q = −520 kPa.",
            keywords: ["enters cell q", "rises to -520"],
          },
          {
            point: "Solves −520 = −780 + Ψ_p to obtain final equilibrium Ψ_p = +260 kPa.",
            keywords: ["+260", "260 kpa"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect unit conversion, water potential sums, and equilibrium algebra." },
          { band: "1–2", marks: [1, 2], descriptor: "Converts units or computes one Ψ correctly but reverses signed flow direction." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct −450 kPa, −650 kPa, and P→Q flow, with minor algebraic or sign slip in the final bath equilibrium." },
          { band: "5", marks: [5, 5], descriptor: "Complete quantitative precision across MPa→kPa conversion, signed P→Q gradient, and +260 kPa equilibrium turgor." },
        ],
        commonError:
          "Comparing numerical magnitudes without signs (wrongly claiming water moves from −650 kPa to −450 kPa because 650 > 450) or omitting the 1000× conversion from MPa to kPa.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Triangulating environmental epigenetics vs germ-line mutation",
        marks: 6,
        question:
          "Discuss how **environmental exposures** alter mammalian phenotypes through **epigenetic modification** without mutating DNA—citing evidence from **agouti mice**, the **Dutch Hunger Winter**, and ageing **monozygotic twins**—and evaluate two fundamental ways epigenetic changes differ from **germ-line DNA mutations**. [6]",
        hints: [
          "Anchor each named case study in specific triggers and outcomes: methyl-donor diet (folate/vitamin B₁₂), prenatal famine (*IGF2*), and twin epigenetic drift.",
          "Contrast chemical reversibility AND transgenerational stability (embryonic reprogramming erasure vs stable germ-line inheritance for natural selection).",
        ],
        modelAnswer:
          "Epigenetic control generates heritable shifts in transcription and phenotype without changing the nucleotide sequence, using reversible cytosine methylation (silencing via heterochromatin) and histone lysine acetylation (activating via euchromatin). In agouti mice, supplementing pregnant females with methyl-donor nutrients such as folate and vitamin B₁₂ increases promoter methylation at the agouti allele, silencing it so genetically identical offspring develop brown coats and reduced obesity risk. In humans, individuals conceived during the 1944–1945 Dutch Hunger Winter famine displayed persistently altered methylation at the IGF2 growth locus and higher adult metabolic disease rates six decades later. Likewise, ageing monozygotic twins retain 100% identical genomes yet accumulate divergent epigenetic drift across differing diets, chronic stresses, smoking, and air pollution, explaining discordant adult illnesses. Crucially, epigenetic marks differ from germ-line base mutations in two ways: first, chemical chromatin tags are reversible through environmental shifts or drugs whereas DNA mutations permanently alter nucleotide letters; second, while germ-line mutations transmit stably across all future generations to fuel natural selection, most epigenetic tags are erased during gametic and embryonic reprogramming so only rare escaping or imprinted loci persist across generations.",
        markScheme: [
          {
            point: "Defines epigenetics as altered gene expression/phenotype without changing DNA sequence via reversible cytosine methylation and histone acetylation.",
            keywords: ["without changing the nucleotide", "heterochromatin", "euchromatin"],
          },
          {
            point: "Agouti mice: maternal methyl-donor diet (folate, vitamin B₁₂) increases promoter methylation, silencing agouti to produce brown, leaner offspring.",
            keywords: ["folate", "brown coats", "methyl-donor"],
          },
          {
            point: "Dutch Hunger Winter: prenatal famine altered methylation at IGF2 / metabolic loci with adult disease effects decades later.",
            keywords: ["igf2", "famine", "six decades"],
          },
          {
            point: "Monozygotic twins: identical DNA sequences accumulate divergent epigenetic drift under different diets, stress, smoking, or pollution.",
            keywords: ["epigenetic drift", "discordant", "pollution"],
          },
          {
            point: "Reversibility contrast: epigenetic chemical tags are reversible, whereas DNA mutations permanently change base sequence.",
            keywords: ["reversible", "permanently alter"],
          },
          {
            point: "Inheritance contrast: germ-line mutations pass stably across all generations for natural selection, whereas most epigenetic tags are erased during reprogramming.",
            keywords: ["erased", "reprogramming", "natural selection"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid discussion of environmental epigenetics or contrast with DNA mutations." },
          { band: "1–2", marks: [1, 2], descriptor: "Names one case study or states epigenetics does not change DNA sequence without mechanistic or evaluative depth." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately discusses two or three case studies and gives one valid contrast with germ-line mutations." },
          { band: "5–6", marks: [5, 6], descriptor: "Comprehensive HL discussion integrating agouti methyl donors, Dutch Hunger Winter IGF2 data, twin drift, reversibility, and reprogramming vs germ-line inheritance." },
        ],
        commonError:
          "Treating environmentally triggered methylation shifts as permanent base mutations or claiming that all adult lifestyle epigenetic marks pass unaltered to grandchildren.",
      },
    ],
  },
];
