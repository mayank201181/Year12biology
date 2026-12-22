import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 — Species, Karyograms, Evolution & Biodiversity (SL)
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-p3",
    title: "Written Paper 3 — Species, Karyograms, Evolution & Biodiversity",
    level: "SL",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "diversity-genomes-karyograms",
        marks: 2,
        question:
          "Outline two formatting rules of Linnaeus's binomial system, and explain what can be inferred when *Pan troglodytes* and *Pan paniscus* share the same first word.",
        modelAnswer:
          "Under binomial nomenclature, the genus name is written first with a capitalised initial letter followed by the species epithet entirely in lowercase, and both words are italicised in print (or underlined when handwritten). Sharing the genus *Pan* indicates that chimpanzees and bonobos are more closely related to each other than to organisms classified in different genera.",
        markScheme: [
          {
            point: "Gives any two formatting rules: genus first, with a capital letter / species name all in lower case / both words in italics in print (underlined by hand).",
            keywords: ["capitalised", "lowercase", "italicised", "underlined"],
          },
          {
            point: "Infers closer evolutionary relatedness between organisms sharing the same genus name than between different genera.",
            keywords: ["closely related", "same genus", "different genera", "genus"],
          },
        ],
        commonError:
          "Capitalising both words (*Pan Troglodytes*), or giving only one rule when two are asked for; also claiming shared genus means identical species.",
        hints: [
          "Recall the exact capitalisation and styling (print vs handwriting) of Genus and species epithet.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        marks: 3,
        question:
          "Explain why neither diploid chromosome number nor total genome size predicts organismal complexity, supporting your answer with named eukaryotic species.",
        modelAnswer:
          "Diploid chromosome number is characteristic of each species yet varies wildly without reflecting anatomical complexity: humans (*Homo sapiens*) have {{2n = 46}}, whereas the adder's-tongue fern (*Ophioglossum reticulatum*) carries {{2n = 1260}} chromosomes. Similarly, haploid genome size displays the C-value paradox: *Homo sapiens* has roughly 3.1 Gbp of DNA while the Japanese woodland herb *Paris japonica* has about 149 Gbp—nearly fifty times larger—largely due to vast amounts of non-coding repetitive DNA and ancient polyploidy rather than more complex organ systems.",
        markScheme: [
          {
            point: "Provides named chromosome-count counterexample (e.g. adder's-tongue fern *Ophioglossum reticulatum* {{2n = 1260}} vs *Homo sapiens* {{2n = 46}}).",
            keywords: ["ophioglossum", "1260", "fern", "46"],
          },
          {
            point: "Provides named genome-size counterexample (e.g. *Paris japonica* ~149 Gbp vs *Homo sapiens* ~3.1 Gbp / C-value paradox).",
            keywords: ["paris japonica", "149", "3.1", "c-value"],
          },
          {
            point: "Explains that large genomes and high chromosome counts reflect abundant non-coding/repetitive DNA or polyploidy rather than greater biological complexity.",
            keywords: ["non-coding", "repetitive", "polyploidy", "does not reflect"],
          },
        ],
        commonError:
          "Giving vague claims like 'plants have more DNA' without quoting concrete named examples (*Ophioglossum reticulatum* or *Paris japonica*) or explaining non-coding DNA/polyploidy.",
        hints: [
          "Contrast human numbers ({{2n = 46}}, ~3.1 Gbp) with one named fern and one named Japanese plant from the guide.",
          "Explain why extra DNA mass does not automatically translate into more complex anatomy.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "diversity-genomes-karyograms",
        marks: 3,
        question:
          "Describe how dividing fetal cells are prepared to construct a clinical karyogram, and state the visual criteria used to pair and order the chromosomes.",
        modelAnswer:
          "Dividing somatic cells are treated with a spindle inhibitor such as colchicine to arrest mitosis in metaphase, when chromatin is maximally condensed into distinct visible chromosomes. The chromosomes are chemically stained to reveal characteristic bands, photographed through a light microscope, and digitally cut out. Homologous pairs are then matched and arranged from largest to smallest using decreasing chromosome length, centromere position, and matching G-banding patterns, with the sex chromosomes (XX or XY) placed last.",
        markScheme: [
          {
            point: "Arrests dividing cells in mitotic metaphase (e.g. with colchicine) so chromosomes are tightly condensed and visible.",
            keywords: ["metaphase", "colchicine", "condensed", "spindle"],
          },
          {
            point: "Stains and photographs chromosomes so homologous pairs can be cut out and arranged systematically.",
            keywords: ["stained", "photographed", "microscope", "cut out"],
          },
          {
            point: "Pairs and orders chromosomes by decreasing size/length, centromere position, and G-banding pattern.",
            keywords: ["centromere", "g-banding", "decreasing", "length"],
          },
        ],
        commonError:
          "Stating that karyograms are prepared during interphase (when chromatin is uncondensed and invisible as individual chromosomes) or omitting centromere position and G-banding.",
        hints: [
          "Explain WHY metaphase is chosen over interphase, naming the chemical arrest step.",
          "List all three physical sorting criteria used to match homologous pairs.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        marks: 3,
        question:
          "Explain the design principles that make a dichotomous key reliable for identifying unknown organisms, and outline one key limitation of purely morphological identification.",
        modelAnswer:
          "A reliable dichotomous key guides users through a numbered sequence of paired, mutually exclusive contrasting choices (couplets) where each step branches cleanly either to the next couplet or directly to a species name. To prevent misidentification, couplets should rely on objective, unambiguous, measurable anatomical features (such as leg count or leaf venation) rather than subjective colours or transient behaviours. A major limitation is that morphological keys fail when specimens are damaged fragments, immature larval stages, or lookalike cryptic species that require molecular DNA barcoding to separate.",
        markScheme: [
          {
            point: "Structured as a numbered sequence of paired contrasting choices (couplets) branching to the next couplet or species identity.",
            keywords: ["couplet", "paired", "contrasting", "branch"],
          },
          {
            point: "Uses objective, measurable, unambiguous morphological traits rather than vague colours or unobserved behaviours.",
            keywords: ["objective", "measurable", "unambiguous", "morphological"],
          },
          {
            point: "Identifies a valid limitation: fails for cryptic species, damaged tissue fragments, or larval/juvenile life stages.",
            keywords: ["cryptic", "damaged", "larval", "juvenile"],
          },
        ],
        commonError:
          "Writing 'keys use two questions' without explaining mutually exclusive objective measurable traits, or forgetting to link the limitation to cryptic species or incomplete/larval specimens.",
        hints: [
          "Focus on both the structure (numbered paired couplets) and the quality of traits chosen (objective vs vague).",
          "Consider when physical appearance alone cannot separate two species or identify a specimen.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-speciation",
        marks: 4,
        question:
          "Distinguish between homologous structures and analogous structures, using one named animal example of each to explain the evolutionary process that produced them.",
        modelAnswer:
          "Homologous structures share the same underlying anatomical plan inherited from a common ancestor even though they have been modified for different functions through divergent evolution. For example, the tetrapod pentadactyl forelimb (humerus, radius/ulna, carpals, metacarpals, and phalanges) is modified for grasping in humans, flight in bats, and swimming in dolphins. By contrast, analogous structures perform similar functions yet evolved independently in unrelated lineages without a shared ancestral version of that structure, driven by convergent evolution under similar environmental selection pressures. For example, sharks (cartilaginous fish) and bottlenose dolphins (mammals) independently evolved streamlined fusiform bodies and dorsal fins in open marine water (or insects and birds independently evolved wings).",
        markScheme: [
          {
            point: "Defines homologous structures: shared underlying anatomy inherited from a common ancestor, modified for differing functions via divergent evolution.",
            keywords: ["divergent", "common ancestor", "different function", "underlying"],
          },
          {
            point: "Gives accurate named animal example of homology (e.g. pentadactyl forelimbs of humans, bats, whales/dolphins, or horses).",
            keywords: ["pentadactyl", "bat", "dolphin", "whale", "humerus"],
          },
          {
            point: "Defines analogous structures: superficial functional similarity evolved independently in unrelated lineages via convergent evolution under similar selection pressures.",
            keywords: ["convergent", "independently", "selection pressure", "unrelated"],
          },
          {
            point: "Gives accurate named animal example of analogy (e.g. streamlined bodies/dorsal fins of sharks and dolphins/ichthyosaurs, or wings of insects and birds).",
            keywords: ["shark", "fusiform", "dorsal fin", "insect", "chitin"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate distinction between homology and analogy.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines one structure type accurately or gives examples without connecting them clearly to divergent vs convergent evolution.",
            indicators: ["Mentions 'same structure' or 'same function'", "Missing evolutionary process or valid example"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clear distinction pairing homologous/divergent evolution and analogous/convergent evolution with accurate named animal examples.",
            indicators: ["Contrasts common ancestry vs independent evolution", "Both named examples accurate"],
          },
        ],
        commonError:
          "Reversing divergent and convergent evolution, or calling insect wings and bird wings 'homologous' simply because both perform flight.",
        hints: [
          "Pair each term explicitly with its evolutionary mechanism: homologous ↔ divergent; analogous ↔ convergent.",
          "Include one concrete vertebrate/animal comparison for each mechanism.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        marks: 3,
        question:
          "Explain why evolution by natural selection operates on populations across generations rather than causing individual organisms to evolve adaptations during their own lifetime.",
        modelAnswer:
          "Evolution is defined as a cumulative change in the heritable characteristics—specifically allele frequencies—of a population over successive generations. An individual organism cannot deliberately alter its DNA sequence to meet an environmental need; instead, random mutations and meiosis generate pre-existing heritable variation among individuals before selection acts. Because more offspring are produced than can survive, individuals inheriting advantageous alleles survive and reproduce more successfully, passing those alleles to more offspring and shifting allele frequencies in the population across generations.",
        markScheme: [
          {
            point: "Defines evolution as cumulative change in heritable traits / allele frequencies of a population over generations.",
            keywords: ["allele frequenc", "heritable", "cumulative", "successive generations"],
          },
          {
            point: "Explains individuals cannot rewrite their own genome on demand; random mutations provide pre-existing variation.",
            keywords: ["random mutation", "pre-existing", "cannot", "need"],
          },
          {
            point: "Links overproduction and differential survival/reproduction of advantageous alleles to shifting population allele frequencies.",
            keywords: ["differential", "advantageous", "survive", "offspring"],
          },
        ],
        commonError:
          "Using teleological or Lamarckian phrasing such as 'organisms adapt because they need to survive' or claiming individual animals mutate on purpose to match a new habitat.",
        hints: [
          "Begin with the formal population-level definition of evolution (allele frequencies across generations).",
          "Contrast random pre-existing mutations with the misconception that organisms choose or 'need' to evolve.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        marks: 4,
        question:
          "Explain how the tectonic formation of the Isthmus of Panama caused ancestral marine snapping shrimp to diverge into separate Pacific and Caribbean species.",
        modelAnswer:
          "As the Isthmus of Panama rose to join North and South America, it formed an impassable physical land barrier dividing one ancestral marine snapping-shrimp population into isolated Pacific and Caribbean subpopulations, completely halting gene flow between them. Because alleles could no longer mix across the barrier, independent random mutations and genetic drift accumulated separately in each gene pool. At the same time, differing abiotic and biotic conditions (such as water temperature, salinity, nutrient levels, and predators) exerted distinct natural selection pressures on either side, shifting allele frequencies in different directions. Over millions of years, accumulated genetic and behavioural differences established complete reproductive isolation so reunited shrimp could no longer interbreed to produce fertile offspring—completing allopatric speciation.",
        markScheme: [
          {
            point: "Land bridge created a physical geographic barrier dividing the ancestral population and halting gene flow.",
            keywords: ["physical", "barrier", "gene flow", "halting"],
          },
          {
            point: "Independent random mutations and genetic drift accumulated separately in each isolated gene pool.",
            keywords: ["mutation", "genetic drift", "gene pool", "independently"],
          },
          {
            point: "Different environmental conditions on the Pacific vs Caribbean sides imposed differential natural selection shifting allele frequencies.",
            keywords: ["selection pressure", "allele frequenc", "differential", "natural selection"],
          },
          {
            point: "Divergence reached reproductive isolation (cannot interbreed to form fertile offspring), completing allopatric speciation.",
            keywords: ["reproductive isolation", "allopatric", "fertile offspring", "interbreed"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid evolutionary mechanism for snapping-shrimp speciation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Notes that land separated the oceans and shrimp changed over time, without detailing halted gene flow, mutation/selection, or reproductive isolation.",
            indicators: ["Mentions separation by land", "Omits gene flow or reproductive isolation"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete causal chain from physical barrier halting gene flow through independent mutation, drift, and differential selection to reproductive isolation (allopatric speciation).",
            indicators: ["Explicitly states gene flow stops", "Concludes with inability to interbreed for fertile offspring"],
          },
        ],
        commonError:
          "Describing geographic separation without explicitly stating that the barrier halts **gene flow** and that speciation is only complete once **reproductive isolation** prevents fertile interbreeding.",
        hints: [
          "Trace the four-link causal chain of allopatric speciation: barrier → no gene flow → separate mutation/drift/selection → reproductive isolation.",
          "End explicitly by applying the biological species test (interbreeding to produce fertile offspring).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "conservation-biodiversity",
        marks: 4,
        question:
          "Field surveys of two grassland plots yield Simpson's reciprocal diversity indices of {{D = 4.8}} in Plot A and {{D = 1.3}} in Plot B, while a student working on the same Plot A data reports {{D = 0.21}}. Interpret the ecological condition of Plot A versus Plot B, and diagnose the student's mathematical error.",
        modelAnswer:
          "Plot A's high value ({{D = 4.8}}) indicates high species diversity combining greater species richness and/or more even relative abundances across species, typically characteristic of an undisturbed, mature, and resilient ecosystem. Plot B's low value ({{D = 1.3}}, close to the minimum of 1) signals heavy dominance by one or a few tolerant species—often reflecting pollution, recent disturbance, abiotic stress, or near-monoculture conditions. The student's value of {{0.21}} is impossible for Simpson's reciprocal index because {{D}} must always be {{>= 1}}; the student inverted the formula, calculating {{(Σ n(n - 1)) / (N(N - 1)) = 1 / 4.8 ≈ 0.21}} (the same-species probability) instead of taking its reciprocal {{(N(N - 1)) / (Σ n(n - 1))}}.",
        markScheme: [
          {
            point: "Interprets high D (4.8) in Plot A as higher species richness and/or higher evenness indicating a mature, undisturbed, resilient community.",
            keywords: ["richness", "evenness", "undisturbed", "resilient", "mature"],
          },
          {
            point: "Interprets low D (1.3) in Plot B as dominance by one or few tolerant species indicating disturbance, pollution, abiotic stress, or monoculture.",
            keywords: ["dominance", "disturbance", "pollution", "stress", "monoculture"],
          },
          {
            point: "Identifies that Simpson's reciprocal index has a theoretical minimum of 1 (so 0.21 is mathematically invalid).",
            keywords: ["minimum", "cannot", "impossible", ">= 1", "greater than or equal"],
          },
          {
            point: "Diagnoses the exact error: inverted the fraction (computed {{(Σ n(n - 1)) / (N(N - 1))}} = {{1 / 4.8}} rather than {{(N(N - 1)) / (Σ n(n - 1))}}).",
            keywords: ["inverted", "reciprocal", "1 / 4.8", "flipped", "upside down"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid ecological interpretation or error diagnosis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States Plot A is more diverse than Plot B without linking richness/evenness/disturbance or diagnosing the fraction inversion.",
            indicators: ["Basic 'higher is more diverse'", "Misses inversion diagnosis"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Thorough ecological interpretation of both plots (richness, evenness, disturbance/dominance) plus exact mathematical diagnosis of inverting the reciprocal formula.",
            indicators: ["Explicitly links 0.21 = 1 / 4.8", "States minimum bound D = 1"],
          },
        ],
        commonError:
          "Stating only that Plot A has 'more species' (ignoring species evenness) or blaming the 0.21 error vaguely on 'rounding' instead of recognising that {{1 / 4.8 = 0.21}} from inverting the formula.",
        hints: [
          "Check the mathematical relationship between 4.8 and 0.21 on a calculator: what is {{1 / 4.8}}?",
          "Link high vs low {{D}} to both components of species diversity (richness and evenness) and ecosystem disturbance.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conservation-biodiversity",
        marks: 3,
        question:
          "Explain how the introduction of an invasive alien species can severely reduce native biodiversity, illustrating your explanation with one named documented example.",
        modelAnswer:
          "When human transport introduces a non-native species outside its natural range, it often arrives without its coevolved native predators, parasites, or diseases, allowing its population to expand rapidly. The invader then outcompetes indigenous species for food or habitat, preys heavily on evolutionarily naive native animals lacking defensive behaviours, or poisons native predators—disrupting food webs and driving local extinctions. For example, the accidental introduction of the brown tree snake (*Boiga irregularis*) to Guam wiped out most native forest birds (alternatively, toxic cane toads introduced to Australia decimated native lizard, quoll, and crocodile predators).",
        markScheme: [
          {
            point: "Explains rapid spread because the introduced alien species escapes its natural predators, parasites, or competitors.",
            keywords: ["natural predator", "parasite", "non-native", "expand", "rapid"],
          },
          {
            point: "Explains ecological harm: outcompetes native species, preys on evolutionarily naive prey, or poisons native predators, collapsing food webs.",
            keywords: ["outcompet", "naive", "food web", "poison", "predat"],
          },
          {
            point: "Provides an accurate documented example (e.g. brown tree snake in Guam eliminating native birds, or cane toad in Australia poisoning native predators).",
            keywords: ["brown tree snake", "guam", "cane toad", "australia"],
          },
        ],
        commonError:
          "Describing any native predator as 'invasive' or omitting the evolutionary reason why native island/isolated species are especially vulnerable (lack of evolved defences against the novel threat).",
        hints: [
          "Explain why an introduced species thrives unchecked in a new ecosystem and how it harms native organisms.",
          "Include a documented IB case study such as the brown tree snake in Guam or the cane toad in Australia.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Discuss",
        guideRef: "conservation-biodiversity",
        marks: 5,
        question:
          "Discuss the ecological benefits and practical limitations of combining rewilding with vegetated wildlife corridors as in-situ strategies for restoring fragmented terrestrial landscapes.",
        modelAnswer:
          "Rewilding restores natural ecological processes and trophic cascades—for example by removing artificial dams or drainage ditches and reintroducing keystone predators or herbivores—so degraded landscapes recover into self-sustaining ecosystems requiring minimal ongoing human management. Complementing rewilding with vegetated wildlife corridors (such as Singapore's Eco-Link@BKE connecting forest reserves) physically reconnects fragmented habitat patches, allowing animals, pollen, and seeds to disperse between reserves. Together, these in-situ measures preserve intact food webs and natural wild behaviours while restoring gene flow, increasing effective population size, and reducing inbreeding depression and genetic drift across isolated patches. However, both strategies carry real practical limitations: narrow corridors and small restored reserves remain exposed to edge effects, invasive edge species, and poaching; reintroducing large herbivores or predators can trigger human-wildlife conflict with nearby farms or urban communities; and long-term success depends on sustained funding, strong legal enforcement, and resilience against accelerating anthropogenic climate change.",
        markScheme: [
          {
            point: "Explains rewilding mechanism: reinstates natural processes/trophic cascades (removing dams/ditches, reintroducing keystone species) toward self-sustaining ecosystems.",
            keywords: ["trophic cascade", "keystone", "self-sustaining", "dams", "drainage"],
          },
          {
            point: "Explains corridor genetic benefit: reconnects fragments to restore dispersal and gene flow, lowering inbreeding depression and genetic drift.",
            keywords: ["gene flow", "dispersal", "inbreeding", "genetic drift", "eco-link"],
          },
          {
            point: "Highlights shared in-situ ecosystem strength: maintains intact food webs, co-evolved interactions, and natural wild behaviours.",
            keywords: ["food web", "natural", "intact", "behaviour"],
          },
          {
            point: "First practical limitation. Any one of: edge effects / invasive species / poaching / weak enforcement or short funding / conflict between wildlife and people / climate change.",
            keywords: ["edge effect", "poaching", "enforcement", "funding", "invasive"],
          },
          {
            point: "Second, different practical limitation from the same list.",
            keywords: ["conflict", "climate change", "human-wildlife", "urban", "farm"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant discussion of rewilding or wildlife corridors.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Gives a one-sided description of planting trees or building animal bridges without explaining trophic cascades, gene flow, or limitations.",
            indicators: ["General benefits only", "Missing genetic mechanism and limitations"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains both rewilding and corridor mechanisms accurately (including gene flow) and identifies at least one concrete practical limitation.",
            indicators: ["Links corridors to gene flow/inbreeding", "Includes at least one limitation"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Balanced IB discussion integrating self-sustaining trophic cascades, corridor gene flow, intact wild interactions, and two distinct practical/ecological limitations.",
            indicators: ["Covers keystone/self-sustaining rewilding plus Eco-Link/gene flow", "Weighs edge effects/enforcement and climate/human conflict"],
          },
        ],
        commonError:
          "Treating 'Discuss' as 'list benefits only'—IB 'Discuss' command terms always require a balanced review including limitations or counter-arguments to reach the top markband.",
        hints: [
          "Address BOTH strategies explicitly: rewilding (trophic cascades, self-sustaining processes) and corridors (dispersal, gene flow, lower inbreeding).",
          "Because the command term is 'Discuss', include at least two concrete ecological or socio-economic limitations.",
        ],
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 — Cladistics, Molecular Clocks, Polyploidy & Conservation
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-p4",
    title: "Written Paper 4 — Cladistics, Molecular Clocks, Polyploidy & Conservation",
    level: "HL",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        marks: 3,
        question:
          "Explain why the mitochondrial *COI* gene is selected for animal DNA barcoding, and identify the standardised chloroplast genes used when barcoding land plants.",
        modelAnswer:
          "Mitochondrial *COI* (cytochrome c oxidase I) works as an animal DNA barcode because its substitution rate hits an optimal balance: it mutates fast enough to create reliable sequence differences between closely related animal species yet slowly enough to stay nearly constant among individuals of the same species. Comparing a short *COI* sequence against curated reference databases allows rapid identification of damaged tissues, larvae, and morphologically identical cryptic species. Because plant mitochondrial DNA evolves too slowly, botanists instead barcode plants using standardised chloroplast genes such as *rbcL* and *matK*.",
        markScheme: [
          {
            point: "*COI* mutates fast enough for closely related species to have clearly different sequences.",
            keywords: ["fast enough","closely related"],
          },
          {
            point: "*COI* mutates slowly enough for members of one species to have almost the same sequence (so a sample can be matched to a reference database). Also accept another valid reason, e.g. every animal has it / there are many copies per cell.",
            keywords: ["slowly enough","same species","reference"],
          },
          {
            point: "Names the standardised plant chloroplast barcoding genes *rbcL* and *matK*.",
            keywords: ["rbcl", "matk"],
          },
        ],
        commonError:
          "Claiming *COI* never mutates (which would make all species identical) or forgetting to name both *rbcL* and *matK* for plant DNA barcoding.",
        hints: [
          "Explain BOTH halves of the mutation-rate balance required for a barcode (between species vs within a species).",
          "Recall the two chloroplast marker genes used instead of *COI* in flowering plants.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        marks: 3,
        question:
          "Explain how eukaryotic genomes exhibit both unity and diversity across individuals belonging to the same species.",
        modelAnswer:
          "A genome encompasses the complete set of genetic information (all DNA base sequences) of an organism. Within any species such as *Homo sapiens*, genomes show remarkable unity because every normal individual shares the exact same complement of genes located at the same loci in the same order along homologous chromosomes. Simultaneously, genomes show rich diversity because individuals carry different alleles at those gene loci as well as millions of single nucleotide polymorphisms (SNPs)—single-base sequence variations at specific DNA positions—which generate heritable variation across the population.",
        markScheme: [
          {
            point: "Defines genome as the entire set of genetic information / all DNA base sequences of an organism.",
            keywords: ["entire set", "all dna", "complete set", "genetic information"],
          },
          {
            point: "Explains unity: all members of a species share the same genes at identical chromosomal loci.",
            keywords: ["same genes", "loci", "locus", "homologous"],
          },
          {
            point: "Explains diversity: individuals differ in alleles and millions of single nucleotide polymorphisms (SNPs).",
            keywords: ["alleles", "snp", "single nucleotide polymorphism", "single-base"],
          },
        ],
        commonError:
          "Claiming different individuals of the same species carry completely different genes or different chromosome counts rather than different alleles and SNPs at shared loci.",
        hints: [
          "Start by defining 'genome', then contrast shared gene *loci* (unity) against sequence variants (diversity).",
          "Be sure to mention both alleles and single nucleotide polymorphisms (SNPs).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        marks: 3,
        question:
          "Explain how morphology-based Linnaean classification can accidentally create invalid paraphyletic and polyphyletic groups, illustrating each with one named example.",
        modelAnswer:
          "Unlike cladistics, which requires every valid clade to be strictly monophyletic (one ancestor plus all of its descendants), morphology-based classification can misgroup lineages in two ways. First, it creates a paraphyletic group when a shared ancestral trait causes taxonomists to omit a highly modified descendant—for example, traditional 'Reptilia' includes lizards, turtles, and crocodiles while excluding birds, even though crocodiles share a more recent common ancestor with birds than with lizards. Second, it creates a polyphyletic group when convergent evolution produces superficially similar analogous traits in unrelated lineages—for example, traditional *Scrophulariaceae* (figworts) lumped distantly related plants like foxgloves (*Digitalis*) and louseworts (*Pedicularis*) based on convergent flower shapes before chloroplast DNA forced their reclassification.",
        markScheme: [
          {
            point: "Contrasts against monophyly: a valid clade must contain one ancestral species and ALL of its descendants.",
            keywords: ["monophyletic", "all of its descendants", "all descendants", "clade"],
          },
          {
            point: "Explains paraphyletic error (excludes a descendant branch) with a named example such as traditional Reptilia excluding birds (or Prokaryota excluding Eukarya).",
            keywords: ["reptilia", "birds", "excludes", "excluding", "omit"],
          },
          {
            point: "Explains polyphyletic error (unites convergent unrelated lineages by analogous traits) with a named example such as traditional *Scrophulariaceae* / figworts.",
            keywords: ["convergent", "analogous", "scrophulariaceae", "figwort", "digitalis"],
          },
        ],
        commonError:
          "Mixing up the two terms: **paraphyletic** leaves out one or more descendants of a common ancestor (Reptilia minus birds), whereas **polyphyletic** combines distantly related convergent lineages without their shared ancestor (old figworts).",
        hints: [
          "Define a true monophyletic clade first as your benchmark.",
          "Pair paraphyletic with 'Reptilia excluding birds' and polyphyletic with 'convergent floral shape in figworts'.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        marks: 4,
        question:
          "Explain the meaning and cladistic function of four structural features of a rooted cladogram: internal nodes, an outgroup, branch-rotation invariance, and the principle of parsimony.",
        modelAnswer:
          "Each internal node marks a hypothetical speciation event and represents the most recent common ancestor (MRCA) of all descendant lineages branching above it (with {{k - 1}} internal nodes for {{k}} terminal taxa). An outgroup is a distantly related reference taxon branching from the deepest root node; it roots the tree and polarises ancestral versus shared derived traits (synapomorphies). Branch-rotation invariance means spinning the two daughter branches around any internal node never alters evolutionary relationships, so relatedness must always be read by tracing downward to shared nodes rather than comparing adjacent tip labels. Finally, when alternative cladograms fit the data, the principle of parsimony selects the tree requiring the fewest evolutionary changes (fewest mutations or independent gains and losses of traits).",
        markScheme: [
          {
            point: "Internal node: represents a speciation event and the most recent common ancestor (MRCA) of emerging lineages (k − 1 nodes for k tips).",
            keywords: ["speciation", "mrca", "most recent common ancestor", "k - 1"],
          },
          {
            point: "Outgroup: distantly related reference taxon used to root the cladogram and distinguish ancestral from derived traits (synapomorphies).",
            keywords: ["root", "ancestral", "derived", "synapomorph"],
          },
          {
            point: "Rotation invariance: rotating branches around a node does not change relationships; never judge relatedness by tip proximity along the top.",
            keywords: ["does not change", "never alters", "tip", "adjacent", "shared node"],
          },
          {
            point: "Principle of parsimony: chooses the evolutionary tree requiring the fewest evolutionary changes / mutations.",
            keywords: ["fewest", "simplest", "minimum", "changes", "mutations"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate cladogram concepts explained.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Accurately explains one or two of the four cladistic concepts with superficial definitions.",
            indicators: ["Covers nodes or parsimony only", "Misses outgroup polarisation or rotation rule"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate, concise HL explanations of three to all four cladistic features using correct terminology (MRCA, synapomorphy, tip adjacency trap, fewest changes).",
            indicators: ["Explains why tip adjacency is misleading", "Links outgroup to rooting and derived traits"],
          },
        ],
        commonError:
          "Saying an internal node is a living extant species (nodes represent hypothetical extinct MRCAs) or claiming rotating branches swaps which two taxa are sister species.",
        hints: [
          "Dedicate one sharp sentence to each of the four named concepts.",
          "For rotation invariance, explicitly state how to read relatedness correctly (trace downward to shared nodes, not across tips).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        marks: 4,
        question:
          "Explain why Carl Woese's ribosomal RNA phylogeny replaced the five-kingdom system with three domains and proved that 'prokaryotes' do not constitute a monophyletic clade.",
        modelAnswer:
          "Every cellular organism builds ribosomes, and 16S/18S rRNA genes mutate extremely slowly, preserving ancient evolutionary divergences across billions of years without becoming randomised by repeated back-mutations. When Woese compared rRNA sequences, he uncovered a deep genetic split among microscopic prokaryotes that physical appearance had concealed, dividing all cellular life into Bacteria, Archaea, and Eukarya—supported biochemically by Archaea lacking peptidoglycan and possessing unique ether-linked branched membrane lipids. Crucially, rRNA phylogenies together with shared histones, introns, and transcriptional machinery show that Archaea share a more recent common ancestor with Eukarya than with Bacteria. Because any common ancestor of Bacteria and Archaea is also the ancestor of Eukarya, grouping Bacteria and Archaea alone as 'prokaryotes' excludes Eukarya and forms an invalid paraphyletic grade rather than a true clade.",
        markScheme: [
          {
            point: "Explains suitability of 16S/18S rRNA: universally homologous across all cellular life and slow-evolving to preserve deep divergence signals.",
            keywords: ["16s", "18s", "ribosome", "slowly", "universal"],
          },
          {
            point: "Explains the three-domain split (Bacteria, Archaea, Eukarya) supported by unique archaeal chemistry (no peptidoglycan; ether-linked branched lipids).",
            keywords: ["bacteria", "archaea", "eukarya", "ether-linked", "peptidoglycan"],
          },
          {
            point: "States phylogenetic branching order: Archaea share a more recent common ancestor with Eukarya than with Bacteria (supported by histones/introns).",
            keywords: ["more recent common ancestor", "histones", "introns", "sister"],
          },
          {
            point: "Concludes 'prokaryotes' (Bacteria + Archaea without Eukarya) omits a descendant domain and is therefore paraphyletic rather than a valid clade.",
            keywords: ["paraphyletic", "excludes eukarya", "omits", "grade"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of Woese's three domains or paraphyly.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Names the three domains and mentions rRNA, without explaining why rRNA worked or why 'prokaryotes' is paraphyletic.",
            indicators: ["Lists Bacteria, Archaea, Eukarya", "Does not link Archaea closer to Eukarya"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Rigorous HL account connecting universal slow-evolving rRNA, archaeal biochemistry, the Archaea–Eukarya sister relationship, and paraphyly of 'prokaryotes'.",
            indicators: ["Explicitly explains why excluding Eukarya breaks monophyly", "Cites histones/introns or ether-linked lipids"],
          },
        ],
        commonError:
          "Stating that Bacteria and Archaea are sister domains because both lack nuclei and have 70S ribosomes—those are ancestral traits shared before Eukarya branched off from the archaeal lineage.",
        hints: [
          "Explain BOTH why 16S/18S rRNA worked across billions of years AND what branching order it revealed among the three domains.",
          "Apply the monophyly rule to the group {Bacteria + Archaea}: which descendant lineage is left out?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q06",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        marks: 4,
        question:
          "Radiometric fossil dating indicates that two marsupial genera diverged 30 million years ago (Ma). Across an aligned 1,000-base-pair neutral nuclear intron, the two living species differ at 36 nucleotide positions. Calculate (a) their percentage sequence identity, (b) the pairwise substitution rate, and (c) the per-lineage substitution rate, and explain why the per-lineage rate is half the pairwise rate.",
        modelAnswer:
          "(a) With 36 differing sites out of 1,000 aligned base pairs, there are {{1000 - 36 = 964}} identical bases, giving a percentage sequence identity of {{(964 / 1000) * 100 = 96.4%}}. (b) Dividing total observed differences by elapsed divergence time gives the pairwise substitution rate: {{r = 36 / 30 = 1.2}} substitutions per million years. (c) Halving the pairwise rate gives the per-lineage substitution rate: {{r_L = 1.2 / 2 = 0.6}} substitutions per lineage per million years. The per-lineage value is half the pairwise rate because after speciation, neutral mutations accumulate independently along both diverging branches simultaneously for 30 Ma—representing 60 Ma of combined evolutionary branch time ({{d = 2 r_L t}}).",
        markScheme: [
          {
            point: "Calculates percentage sequence identity accurately: {{((1000 - 36) / 1000) * 100 = 96.4%}}.",
            keywords: ["96.4", "964"],
          },
          {
            point: "Calculates pairwise substitution rate accurately: {{36 / 30 = 1.2}} substitutions per Ma.",
            keywords: ["1.2"],
          },
          {
            point: "Calculates per-lineage substitution rate accurately: {{1.2 / 2 = 0.6}} substitutions per lineage per Ma.",
            keywords: ["0.6"],
          },
          {
            point: "Explains the factor of 2: neutral substitutions accumulate independently along BOTH diverging branches simultaneously ({{d = 2 r_L t}} / 60 Ma combined branch time).",
            keywords: ["both", "branches", "independently", "simultaneously", "60 ma", "2 r_l t"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No correct calculations or explanation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Completes one or two arithmetic parts correctly without distinguishing pairwise vs per-lineage evolution.",
            indicators: ["Gets 96.4% or 1.2", "Misses halving to 0.6 or explanation"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate multi-step calculation (96.4%, 1.2, 0.6) backed by a clear biological explanation of simultaneous independent mutation along two diverging lineages.",
            indicators: ["All three values exact with units", "Explains two independent branches accumulating substitutions"],
          },
        ],
        commonError:
          "Reporting 3.6% (percentage difference) instead of 96.4% (percentage identity), or doubling 1.2 to 2.4 instead of halving it to 0.6 for the per-lineage rate.",
        hints: [
          "For (a), subtract 36 from 1,000 first before dividing by 1,000 and multiplying by 100.",
          "For (b) and (c), recall {{d = r t}} versus {{d = 2 r_L t}}: two lineages evolve simultaneously for 30 Ma each.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        marks: 4,
        question:
          "Explain how temporal isolation drove sympatric speciation between *Howea forsteriana* and *Howea belmoreana* palms on Lord Howe Island.",
        modelAnswer:
          "Both palm populations inhabit tiny Lord Howe Island well within wind-pollination distance of one another, meaning no physical geographical barrier ever separated them, so their divergence is sympatric rather than allopatric. Colonising two contrasting local substrates—alkaline calcareous soils versus acidic volcanic soils—altered plant physiology and shifted peak flowering times between the two palm subpopulations by roughly six weeks. Because pollen release in one species now hardly overlapped with receptive stigmas in the other, cross-pollination almost ceased and gene flow was halted by temporal reproductive isolation. Independent random mutations, genetic drift, and differential natural selection for each soil type subsequently diverged their gene pools until complete reproductive isolation established two distinct species.",
        markScheme: [
          {
            point: "Establishes sympatric setting: both populations coexist on the same small island within wind-pollination range without a physical barrier.",
            keywords: ["wind-pollination", "no physical", "same", "sympatric"],
          },
          {
            point: "Explains ecological trigger: contrasting soil types (calcareous vs volcanic soil pH) shifted flowering times roughly six weeks apart.",
            keywords: ["calcareous", "volcanic", "six weeks", "6 weeks", "soil"],
          },
          {
            point: "Links the different flowering times to little or no cross-pollination, so gene flow stops (temporal barrier).",
            keywords: ["cross-pollination", "gene flow", "non-overlapping", "halted"],
          },
          {
            point: "Concludes independent mutation, drift, and divergent soil selection established full reproductive isolation into two species.",
            keywords: ["mutation", "drift", "selection", "reproductive isolation"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of temporal sympatric speciation in *Howea* palms.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Notes that the palms flower at different times without explaining why they are sympatric, what shifted flowering, or how gene flow ceased.",
            indicators: ["Mentions different flowering times", "Omits soil pH shift or gene flow"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete HL account linking wind-pollination proximity (no barrier), calcareous vs volcanic soil pH shifting flowering by ~6 weeks, halted gene flow, and divergent selection to full speciation.",
            indicators: ["Explicitly names calcareous vs volcanic soils", "Connects halted cross-pollination to reproductive isolation"],
          },
        ],
        commonError:
          "Misclassifying the two soil patches as 'geographical isolation / allopatric speciation'—the palms grow side by side well within wind-dispersal range, so the actual barrier is temporal flowering mismatch.",
        hints: [
          "Explain FIRST why living on different soils on one tiny island is still sympatric (think about wind-blown pollen).",
          "Trace the full sequence: calcareous vs volcanic soil pH → 6-week flowering shift → no cross-pollination / no gene flow → separate mutation & selection.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        marks: 5,
        question:
          "Explain how hybridisation and allopolyploidy produced fertile hexaploid bread wheat (*Triticum aestivum*, {{6n = 42}}) from ancestral diploid wild grasses ({{2n = 14}}), and account for why polyploid speciation is common in flowering plants yet rare in mammals.",
        modelAnswer:
          "When two distinct diploid wild grass species ({{2n = 14}} each) hybridise, each contributes a haploid gamete ({{n = 7}}), forming a sterile F₁ hybrid with 14 unpaired non-homologous chromosomes that cannot synapse properly in meiosis I. Spontaneous non-disjunction doubles the entire chromosome complement to 28 chromosomes (allotetraploid pasta wheat, {{4n = 28}}), restoring a homologous partner for every chromosome and instantly establishing fertility. A second hybridisation with a third diploid grass ({{2n = 14}}, gamete {{n = 7}}) yields a sterile 21-chromosome hybrid ({{14 + 7 = 21}}), followed by another genome doubling that forms fertile allohexaploid bread wheat ({{6n = 42}}, forming 21 homologous bivalents in meiosis). Backcrosses with lower-ploidy parents yield sterile odd-ploidy offspring, locking in instant sympatric reproductive isolation. Polyploid speciation thrives in angiosperms (>30% of flowering plants) because a single newly doubled plant can often self-pollinate or reproduce vegetatively to found a population, whereas mammals require sexual mates and rely on precise X/Y sex-chromosome dosage balance that collapses when whole chromosome sets double.",
        markScheme: [
          {
            point: "Explains F₁ interspecific hybrid sterility: gametes from distinct diploid grasses ({{n = 7}}) combine into unpaired chromosomes failing synapsis in meiosis I.",
            keywords: ["synaps", "unpaired", "sterile", "meiosis i"],
          },
          {
            point: "Explains spontaneous non-disjunction / genome doubling restoring homologous pairs and fertility (forming tetraploid {{4n = 28}}).",
            keywords: ["non-disjunction", "homologous", "28", "tetraploid", "doubl"],
          },
          {
            point: "Traces second hybridisation + doubling to fertile allohexaploid bread wheat ({{14 + 7 = 21}} doubled to {{6n = 42}} with 21 pairs).",
            keywords: ["21", "42", "second", "bivalent", "allohexaploid"],
          },
          {
            point: "Explains angiosperm prevalence: flowering plants can self-pollinate or propagate vegetatively without needing a rare second polyploid mate.",
            keywords: ["self-pollinat", "vegetative", "mate", "angiosperm"],
          },
          {
            point: "Explains mammalian rarity: whole-genome doubling disrupts delicate X/Y sex-chromosome dosage balance.",
            keywords: ["x/y", "dosage", "sex-chromosome", "balance"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of wheat allopolyploidy or plant-mammal prevalence.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions chromosome doubling in wheat without explaining meiotic pairing failure/restoration or the angiosperm vs mammal contrast.",
            indicators: ["General mention of polyploidy", "Missing 14→28→21→42 steps or X/Y dosage"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately traces meiotic sterility and genome doubling to 42 chromosomes and explains at least one side of the plant vs mammal contrast.",
            indicators: ["Correct chromosome arithmetic", "Mentions self-pollination or X/Y dosage"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete HL synthesis detailing both sequential hybridisation/doubling steps ({{14 -> 28 -> 21 -> 42}}), homologous pairing restoration, self-pollination/vegetative spread in angiosperms, and X/Y dosage disruption in mammals.",
            indicators: ["Traces both doubling stages cleanly", "Explains both plant advantage and mammalian lethality"],
          },
        ],
        commonError:
          "Claiming three diploid grasses simply fused simultaneously into 42 chromosomes in one step, or explaining mammalian rarity vaguely as 'mammals are too complex' instead of citing X/Y dosage balance and inability to self-fertilise.",
        hints: [
          "Show BOTH sequential hybridisation + doubling steps numerically: {{7 + 7 = 14 -> 28}}, then {{14 + 7 = 21 -> 42}}.",
          "Contrast how a single newly doubled plant reproduces (self-pollination/vegetative) with why mammals fail (needing mates + X/Y sex-chromosome dosage).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conservation-biodiversity",
        marks: 4,
        question:
          "Explain the three nested levels of biological diversity and describe how clearing primary mixed dipterocarp rainforest for single-crop monoculture damages every level simultaneously.",
        modelAnswer:
          "Biodiversity operates across three nested biological levels: ecosystem diversity (variety of habitats, biotic communities, and abiotic environments), species diversity (combining species richness and species evenness), and genetic diversity (the variety of alleles and genotypes within populations). Replacing primary Southeast Asian mixed dipterocarp rainforest with a single-crop agricultural monoculture destroys ecosystem diversity by erasing multilayered forest canopies, soil microhabitats, and local hydrological cycles. It collapses species diversity because hundreds of native tree, epiphyte, insect, and vertebrate species are displaced by one dominant crop species, slashing both richness and evenness so Simpson's {{D}} approaches 1. Finally, fragmenting and shrinking surviving wild populations reduces genetic diversity through bottlenecks, inbreeding, and genetic drift, leaving remaining populations less resilient to novel pathogens and climate change.",
        markScheme: [
          {
            point: "Accurately defines all three nested levels: ecosystem diversity, species diversity (richness + evenness), and genetic diversity (alleles/genotypes).",
            keywords: ["ecosystem diversity", "richness", "evenness", "genetic diversity", "alleles"],
          },
          {
            point: "Links forest clearance to ecosystem-level loss (destroying forest canopies, microhabitats, and abiotic/hydrological processes).",
            keywords: ["canop", "microhabitat", "hydrological", "multilayered"],
          },
          {
            point: "Links monoculture replacement to species-level collapse (sharp drop in both richness and evenness; Simpson's D dropping toward 1).",
            keywords: ["dominant", "approaches 1", "collapse", "displaced"],
          },
          {
            point: "Links shrinking/fragmented surviving populations to genetic-level erosion (bottlenecks, drift/inbreeding, lower pathogen/climate resilience).",
            keywords: ["bottleneck", "inbreeding", "genetic drift", "resilient", "pathogen"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of biodiversity levels or deforestation impacts.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Lists the three levels of biodiversity or describes animal habitat loss broadly without explicitly mapping deforestation impacts onto all three levels.",
            indicators: ["Focuses mainly on species count", "Omits evenness or genetic bottlenecks"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly defines all three levels (including richness + evenness) and traces concrete biological mechanisms by which rainforest-to-monoculture conversion degrades each level.",
            indicators: ["Explicitly connects monoculture to Simpson's D → 1", "Links fragmentation to lost allele diversity and disease vulnerability"],
          },
        ],
        commonError:
          "Equating 'biodiversity' purely with 'number of species' while omitting species evenness, genetic allele erosion in surviving fragments, and structural ecosystem loss.",
        hints: [
          "Define all three levels explicitly first—do not forget both components of species diversity (richness AND evenness).",
          "Trace one concrete consequence of replacing dipterocarp rainforest with monoculture at each of the three levels.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        marks: 6,
        question:
          "Evaluate the strengths and limitations of global ex-situ seed banks (such as the Svalbard Global Seed Vault) and zoo captive-breeding programmes managed via international studbooks in conserving global biodiversity.",
        modelAnswer:
          "Global ex-situ seed banks like the Svalbard Global Seed Vault (−18 °C) provide a remarkably compact, low-cost off-site insurance vault storing over one million orthodox crop and wild-plant seed accessions, protecting immense plant genetic diversity from war, drought, habitat clearance, and climate disasters. Similarly, zoo captive-breeding programmes provide an indispensable emergency safety net for critically tiny animal populations facing imminent wild extinction; using international studbooks to exchange unrelated mates across zoos actively reduces inbreeding depression and preserves genetic diversity for future reintroduction. Despite these vital strengths, both ex-situ methods suffer severe biological and economic limitations. Conventional frozen seed banks cannot conserve many equatorial rainforest trees—such as Southeast Asian dipterocarps—because they produce recalcitrant seeds that die upon desiccation and deep freezing. Captive-breeding zoos are extremely expensive per species, hold only tiny founder populations still vulnerable to genetic bottlenecks, and frequently cause loss of natural wild foraging and predator-avoidance behaviours that undermine reintroduction success; moreover, neither zoos nor seed banks can preserve whole intact ecosystems, trophic webs, or ongoing co-evolution with pollinators and pathogens. Overall, while ex-situ seed banks and studbook breeding are invaluable last-resort backups, they cannot replace in-situ habitat protection and must function strictly as targeted complements to wild reserves.",
        markScheme: [
          {
            point: "Seed-bank strength: compact, cost-effective storage of massive orthodox plant genetic diversity (e.g. Svalbard at −18 °C) as insurance against catastrophes.",
            keywords: ["compact", "orthodox", "-18", "insurance", "genetic diversity"],
          },
          {
            point: "Captive-breeding strength: emergency rescue for critically tiny animal populations, with studbooks exchanging unrelated mates to limit inbreeding depression.",
            keywords: ["safety net", "unrelated", "inbreeding depression", "reintroduction"],
          },
          {
            point: "Seed-bank limitation: recalcitrant tropical seeds (e.g. dipterocarps) lose viability and die when desiccated and frozen.",
            keywords: ["recalcitrant", "dipterocarp", "desiccat", "die"],
          },
          {
            point: "First limitation of captive breeding. Any one of: high cost per species / few founders, so genetic bottleneck or inbreeding / loss of wild foraging or predator-avoidance behaviour / cannot conserve the ecosystem, food web or co-evolution.",
            keywords: ["expensive", "bottleneck", "founder"],
          },
          {
            point: "Second, different limitation of captive breeding from the same list.",
            keywords: ["foraging", "predator-avoidance", "intact ecosystem", "co-evolution", "food web"],
          },
          {
            point: "Balanced overall judgement: ex-situ measures are indispensable emergency backups/complements but cannot substitute for primary in-situ habitat conservation.",
            keywords: ["overall", "complement", "in-situ", "cannot replace", "backup"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant evaluation of seed banks or captive-breeding zoos.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes what seed banks or zoos do with brief pros or cons, lacking specific biological mechanisms (recalcitrant seeds, studbooks, wild behaviours).",
            indicators: ["General 'keeps animals safe' statements", "No concluding judgement"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Balanced evaluation covering genuine strengths and limitations of both seed banks and captive breeding, though missing one technical detail or synthesis judgement.",
            indicators: ["Mentions inbreeding/studbooks and cost or recalcitrant seeds", "Limited ecosystem-level critique"],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Comprehensive IB evaluation weighing orthodox seed storage and studbook genetics against recalcitrant tropical seed failure, cost, bottlenecks, lost wild survival behaviours, and ecosystem absence, ending with a clear in-situ vs ex-situ judgement.",
            indicators: ["Names recalcitrant dipterocarp limitation explicitly", "Integrates genetic, behavioural, and ecosystem dimensions into a clear conclusion"],
          },
        ],
        commonError:
          "Treating 'Evaluate' as a list of advantages only, claiming zoos/seed banks can fully replace wild reserves, or forgetting why recalcitrant tropical tree seeds fail in frozen seed vaults.",
        hints: [
          "Address BOTH ex-situ systems (seed banks AND studbook zoos), giving concrete strengths and biological limitations for each.",
          "Include recalcitrant tropical seeds, genetic bottlenecks, lost wild foraging/predator-avoidance behaviours, and a clear concluding judgement.",
        ],
      },
    ],
  },
];
