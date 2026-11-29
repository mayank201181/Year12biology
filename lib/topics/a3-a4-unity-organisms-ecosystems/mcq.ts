import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 — Core Foundations (SL & HL Mix)
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m1",
    title: "MCQ Paper 1 — Species, Karyograms, Speciation & Diversity",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "diversity-genomes-karyograms",
        question: "Which entry shows the scientific name of the Asian elephant written according to Linnaeus's binomial rules?",
        options: [
          "*elephas maximus* — both genus and species lowercase, italicised",
          "*Elephas Maximus* — both genus and species capitalised, italicised",
          "*Elephas maximus* — capitalised genus, lowercase species, italicised",
          "*Maximus elephas* — species epithet written before genus, italicised",
        ],
        answerIndex: 2,
        explanation:
          "Binomial nomenclature places the genus first with an initial capital letter, followed by the species epithet entirely in lower case, with both words italicised in print (or underlined by hand): *Elephas maximus*. Capitalising the species epithet or lowercasing the genus breaks the universal taxonomic convention.",
        hints: [
          "Recall the exact order: Genus first, species epithet second.",
          "Only the very first letter of the genus name is capitalised; the species epithet is entirely lowercase.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diversity-genomes-karyograms",
        question: "Which row correctly contrasts continuous variation with discontinuous variation in a natural population?",
        options: [
          "Continuous: polygenic with environmental influence; Discontinuous: one or few genes with discrete categories",
          "Continuous: controlled by one gene locus only; Discontinuous: controlled by many additive genes and diet",
          "Continuous: produces distinct non-overlapping bars; Discontinuous: produces a smooth bell-shaped distribution",
          "Continuous: unaffected by abiotic conditions; Discontinuous: strongly reshaped by local temperature and light",
        ],
        answerIndex: 0,
        explanation:
          "Continuous variation (such as height or leaf length) arises from the combined action of many genes (polygenic inheritance) plus environmental factors, creating an unbroken normal curve. Discontinuous variation (such as ABO blood group) is governed by one or a few genes with discrete, non-overlapping phenotypes.",
        hints: [
          "Think of human height (continuous) versus human ABO blood groups (discontinuous).",
          "Polygenic traits plus environmental effects produce a smooth unbroken range rather than fixed categories.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A fetal karyogram prepared from amniocentesis displays 21 normal homologous autosome pairs, three chromosomes at pair 21, and one large X chromosome paired with one small Y chromosome. What can be deduced?",
        options: [
          "The fetus is a biological female with 46 chromosomes and normal autosomal pairs.",
          "The fetus is a biological male with 46 chromosomes resulting from mitotic error.",
          "The fetus is a biological female with 47 chromosomes caused by chromosome deletion.",
          "The fetus is a biological male with 47 chromosomes caused by meiotic non-disjunction.",
        ],
        answerIndex: 3,
        explanation:
          "Counting gives 21 pairs (42) + 3 copies of chromosome 21 + 2 sex chromosomes (XY) = 47 chromosomes in total. XY denotes a biological male, and trisomy 21 (Down syndrome) results from meiotic non-disjunction producing an {{n + 1}} gamete.",
        hints: [
          "Count carefully: 21 normal pairs = 42, plus three copies at position 21, plus XY (2).",
          "XY indicates a biological male, and an extra whole chromosome arises from non-disjunction during meiosis.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        question: "Why is the biological species concept difficult to apply to prokaryotic bacteria such as *Escherichia coli*?",
        options: [
          "Bacteria lack DNA mutations and therefore remain genetically identical across habitats.",
          "Bacteria reproduce asexually by binary fission and exchange DNA via horizontal gene transfer.",
          "Bacterial cells contain diploid homologous pairs that fail to synapse during mitosis.",
          "Bacterial populations never experience natural selection or ecological niche divergence.",
        ],
        answerIndex: 1,
        explanation:
          "The biological species concept defines a species by sexual interbreeding to produce fertile offspring. Because bacteria reproduce asexually via binary fission and transfer plasmids horizontally even between distant lineages, interbreeding criteria cannot be applied.",
        hints: [
          "Recall how the biological species concept tests whether two organisms belong to the same species.",
          "Bacteria do not undergo sexual reproduction with meiosis and fertilisation, and they swap genes via plasmids.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A plains zebra (*Equus quagga*, {{2n = 44}}) mates with a domestic horse (*Equus ferus caballus*, {{2n = 64}}) to produce a hybrid zorse. How many chromosomes are present in a somatic cell of the zorse?",
        options: [
          "44 chromosomes",
          "64 chromosomes",
          "54 chromosomes",
          "108 chromosomes",
        ],
        answerIndex: 2,
        explanation:
          "Meiosis halves each parent's diploid count: the zebra gamete carries {{n = 44 / 2 = 22}} chromosomes and the horse gamete carries {{n = 64 / 2 = 32}} chromosomes. Fertilisation combines these haploid sets to give {{22 + 32 = 54}} chromosomes in each zorse somatic cell. Summing the diploid numbers (108) forgets that gametes are haploid.",
        hints: [
          "Gametes are haploid (n), carrying half of each parent's diploid (2n) chromosome count.",
          "Calculate {{n_zebra = 44 / 2}} and {{n_horse = 64 / 2}}, then add the two haploid counts.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Human arms, bat wings, and dolphin flippers all share the pentadactyl bone pattern (humerus, radius/ulna, carpals, metacarpals, and phalanges). What does this anatomical pattern exemplify?",
        options: [
          "Analogous structures formed by convergent evolution in unrelated aquatic ancestors.",
          "Vestigial organs that have completely lost all mechanical function in modern mammals.",
          "Acquired characteristics passed directly from parents to offspring after repeated exercise.",
          "Homologous structures formed by divergent evolution from a shared tetrapod ancestor.",
        ],
        answerIndex: 3,
        explanation:
          "Pentadactyl limbs share the same underlying skeletal blueprint inherited from a common tetrapod ancestor, modified by divergent evolution (adaptive radiation) for grasping, flight, or swimming — the classic textbook example of homology. Analogous traits instead arise independently without a shared structural ancestor.",
        hints: [
          "Ask whether the shared bone arrangement comes from a common ancestor or independent evolution.",
          "Shared ancestry + different modified functions = homologous structures via divergent evolution.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-speciation",
        question:
          "Bottlenose dolphins (mammals) and great white sharks (cartilaginous fish) both possess streamlined fusiform bodies and dorsal fins. Which evolutionary explanation accounts for this resemblance?",
        options: [
          "Convergent evolution under similar marine drag pressures produced analogous traits.",
          "Divergent evolution from a streamlined mammalian ancestor retained homologous fins.",
          "Horizontal gene transfer between marine fish and cetaceans transferred dorsal-fin alleles.",
          "Artificial selection by coastal fisheries bred identical body silhouettes in both groups.",
        ],
        answerIndex: 0,
        explanation:
          "Dolphins evolved from terrestrial four-legged mammals whereas sharks belong to ancient cartilaginous fish. Similar hydrodynamic selection pressures in open water independently shaped streamlined bodies and stabilising dorsal fins — **convergent evolution** creating **analogous structures**.",
        hints: [
          "Did the most recent common ancestor of sharks and terrestrial-derived dolphins have a dolphin-like dorsal fin?",
          "Independent evolution of similar adaptations in unrelated lineages is convergent evolution.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "Common chimpanzees (*Pan troglodytes*) live north of the Congo River, while bonobos (*Pan paniscus*) live south of it. Which sequence best explains how these two species diverged?",
        options: [
          "Individuals chose new diets on opposite banks, then passed learned habits directly into gametes.",
          "A river barrier halted gene flow, allowing separate mutations and selection to cause reproductive isolation.",
          "Spontaneous chromosome doubling occurred in bonobos, preventing them from crossing shallow rivers.",
          "Identical selection pressures on both banks forced rapid interbreeding until two genera emerged.",
        ],
        answerIndex: 1,
        explanation:
          "Because neither ape swims across the wide Congo River, geographical isolation stopped gene flow between northern and southern populations. Independent mutations, genetic drift, and differing local selection pressures diverged their gene pools until reproductive isolation completed **allopatric speciation**.",
        hints: [
          "A physical barrier like a river drives allopatric speciation.",
          "Trace the chain: physical barrier → halted gene flow → independent mutation/selection/drift → reproductive isolation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "conservation-biodiversity",
        question: "Which combination lists the three biological levels at which biodiversity is measured?",
        options: [
          "Cellular diversity, organ diversity, and atmospheric diversity",
          "Biome diversity, trophic diversity, and fossil diversity",
          "Population density, carrying capacity, and biomass diversity",
          "Ecosystem diversity, species diversity, and genetic diversity",
        ],
        answerIndex: 3,
        explanation:
          "Biodiversity spans three nested biological levels: **ecosystem diversity** (variety of habitats and ecological processes), **species diversity** (species richness and evenness), and **genetic diversity** (variety of alleles within populations).",
        hints: [
          "Think from the largest ecological scale down to the DNA inside a single population.",
          "The three levels are ecosystem, species, and genetic diversity.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "A quadrat in a botanical meadow records three plant species with counts of 5, 5, and 5 individuals. Using {{D = (N(N - 1)) / (Σ n(n - 1))}}, what is Simpson's reciprocal diversity index?",
        options: [
          "0.29",
          "3.00",
          "3.50",
          "4.20",
        ],
        answerIndex: 2,
        explanation:
          "Total individuals {{N = 5 + 5 + 5 = 15}}, so {{N(N - 1) = 15 * 14 = 210}}. For each species, {{n(n - 1) = 5 * 4 = 20}}, giving {{Σ n(n - 1) = 3 * 20 = 60}}. Therefore {{D = 210 / 60 = 3.50}}. Getting 0.29 inverts the fraction, while 3.00 forgets to subtract 1 from N and n.",
        hints: [
          "First find {{N = 5 + 5 + 5 = 15}} and compute {{N(N - 1) = 15 * 14}}.",
          "Compute {{n(n - 1) = 5 * 4}} for each of the three species, sum them, and divide {{210}} by that sum.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "conservation-biodiversity",
        question:
          "Woodland X contains four tree species with counts 25, 25, 25, and 25. Woodland Y contains the same four species with counts 91, 3, 3, and 3. How do the two woodlands compare?",
        options: [
          "Both have identical species richness, but Woodland X has higher evenness and a higher Simpson's D.",
          "Woodland Y has higher species richness and therefore achieves a higher Simpson's D than Woodland X.",
          "Both woodlands have identical Simpson's D because both contain 100 trees across four species.",
          "Woodland X has lower genetic stability because no single dominant species controls the canopy.",
        ],
        answerIndex: 0,
        explanation:
          "Both woodlands have species richness {{S = 4}} and sample size {{N = 100}}, but Woodland X distributes individuals equally across all four species (high evenness, {{D = 9900 / 2400 = 4.13}}), whereas Woodland Y is heavily dominated by one species (low evenness, {{D = 9900 / 8208 = 1.21}}).",
        hints: [
          "Check both components of species diversity: species richness (number of species) and evenness (balance of counts).",
          "Simpson's reciprocal index D rewards higher evenness as well as higher richness.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "The Svalbard Global Seed Vault stores duplicate seeds from over one million crop varieties inside frozen Arctic vaults at −18 °C. Which conservation strategy does this represent?",
        options: [
          "In-situ conservation through natural ecosystem rewilding",
          "Ex-situ conservation preserving plant genetic diversity off-site",
          "In-situ conservation via marine and terrestrial habitat corridors",
          "Active habitat restoration eliminating invasive weed species",
        ],
        answerIndex: 1,
        explanation:
          "Storing seeds in cold vaults outside their native ecosystems is **ex-situ conservation**, safeguarding plant genetic diversity as an off-site insurance backup against habitat destruction, conflict, or climate disasters.",
        hints: [
          "Recall the Latin roots: *in-situ* = in its natural place; *ex-situ* = outside its natural place.",
          "Seeds stored inside an Arctic freezer vault are removed from their natural habitats.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "State",
        guideRef: "classification-cladistics-hl",
        question:
          "Which molecular evidence did Carl Woese primarily analyse to replace the five-kingdom system with the three domains Bacteria, Archaea, and Eukarya?",
        options: [
          "Base sequences of ribosomal RNA (16S and 18S rRNA) conserved across all cellular life",
          "Amino acid sequences of mammalian haemoglobin and collagen across vertebrate classes",
          "Total haploid genome sizes measured in gigabase pairs across multicellular plants",
          "Stained metaphase karyogram banding patterns prepared from bacterial cell cultures",
        ],
        answerIndex: 0,
        explanation:
          "Every cellular organism produces ribosomes, and rRNA genes mutate very slowly, preserving ancient evolutionary divergences. Comparing 16S/18S rRNA sequences revealed that Archaea form a distinct domain separate from Bacteria and closer to Eukarya.",
        hints: [
          "The molecule must exist in ALL cellular life — both prokaryotes and eukaryotes — and evolve slowly.",
          "Think of the nucleic acid inside ribosomes (16S / 18S).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question: "In cladistics, which criterion strictly defines a valid clade (monophyletic group)?",
        options: [
          "Any group of organisms sharing an identical trophic level within the same biome",
          "A collection of species possessing similar analogous adaptations for locomotion",
          "An ancestral species together with its most morphologically similar living descendants only",
          "A single common ancestral species together with all of its evolutionary descendants",
        ],
        answerIndex: 3,
        explanation:
          "A clade must be strictly **monophyletic**: one ancestral species plus **every** descendant lineage (passing the 'one-snip test' on a cladogram). Omitting any descendant creates an invalid paraphyletic group, and grouping by analogous traits creates a polyphyletic group.",
        hints: [
          "Apply the 'one-snip rule' on a branching cladogram.",
          "A true clade can never leave out one of the ancestor's descendant branches.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Chimpanzees have {{2n = 48}} chromosomes whereas humans have {{2n = 46}}. Which cytogenetic evidence confirms that human chromosome 2 formed by end-to-end fusion of two ancestral ape chromosomes?",
        options: [
          "Human chromosome 2 lacks telomeres at both ends and carries no protein-coding genes.",
          "Human chromosome 2 replicates twice per cell cycle using prokaryotic circular origins.",
          "Human chromosome 2 contains vestigial internal telomere repeats and a second inactive centromere.",
          "Human chromosome 2 is identical in length to chimpanzee chromosome 21 and lacks G-bands.",
        ],
        answerIndex: 2,
        explanation:
          "Head-to-head telomeric fusion of ancestral ape chromosomes 2A and 2B left unmistakable molecular scars inside human chromosome 2: internal telomere repeats (TTAGGG) at band 2q13, a second vestigial inactivated centromere, and matching G-banding patterns along both arms.",
        hints: [
          "Picture gluing two linear chromosomes together end-to-end: what normally sits at the ends and middle of each chromosome?",
          "Joining two chromosomes puts telomere DNA in the interior and creates two centromere regions (one inactivated).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Three wild cats carry the scientific names *Panthera tigris*, *Panthera pardus*, and *Acinonyx jubatus*. What can be deduced solely from their binomial names?",
        options: [
          "*Panthera pardus* and *Acinonyx jubatus* share the same genus and interbreed freely in the wild.",
          "*Panthera tigris* and *Panthera pardus* share the same genus and are more closely related to each other.",
          "*Panthera tigris* and *Panthera pardus* belong to identical species that differ only in coat colour.",
          "*Acinonyx jubatus* evolved earlier because its genus name starts with an earlier letter of the alphabet.",
        ],
        answerIndex: 1,
        explanation:
          "In Linnaeus's binomial system, the first word identifies the **genus**. Sharing the genus *Panthera* indicates closer shared ancestry between *Panthera tigris* and *Panthera pardus* than with *Acinonyx jubatus*. A common student trap is assuming shared genus means identical species—different species epithets (*tigris* vs *pardus*) denote separate species.",
        hints: [
          "Look at the first word (genus) of each two-part Latin scientific name.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diversity-genomes-karyograms",
        question:
          "What defines a pair of homologous chromosomes in a diploid eukaryotic somatic cell compared with two non-homologous chromosomes?",
        options: [
          "Homologous chromosomes carry the same genes at identical loci in the same order, though alleles may differ.",
          "Homologous chromosomes always contain 100% identical DNA base sequences inherited from the same parent.",
          "Homologous chromosomes differ markedly in length and centromere position to prevent pairing in meiosis.",
          "Homologous chromosomes exist exclusively in haploid gametes and separate permanently after fertilisation.",
        ],
        answerIndex: 0,
        explanation:
          "Each homologous pair comprises one maternal and one paternal chromosome carrying the **same gene loci in the same order**, while potentially carrying different **alleles** at those loci. A common trap is confusing homologous chromosomes with identical sister chromatids—homologues are not 100% identical in sequence because they come from two different parents.",
        hints: [
          "Recall where each chromosome in a homologous pair originates: one from the mother, one from the father.",
          "Distinguish matching gene *loci* from identical *alleles* (sequence variants).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "After a dark volcanic rock flow covers a pale sandy valley, a resident beetle population shifts over 40 generations from mostly pale shells to mostly dark shells. How did this evolutionary change occur?",
        options: [
          "Pale beetles deliberately darkened their shells during adulthood and passed those acquired pigments to eggs.",
          "Dark rock radiation directed specific shell-darkening mutations only in beetles needing better camouflage.",
          "Every individual beetle gradually evolved darker DNA across its lifespan until the whole valley matched.",
          "Beetles already carrying dark-shell alleles survived predation better and left more offspring across generations.",
        ],
        answerIndex: 3,
        explanation:
          "Natural selection acts on **pre-existing heritable variation**: beetles carrying alleles for darker shells suffered less predation on dark lava, survived more often, and passed those alleles on, raising dark-allele frequency in the **population** across generations. The classic student trap is Lamarckian 'need-based' evolution—individuals cannot alter their own genome to match an environment.",
        hints: [
          "Apply the golden rule of evolution: individuals do not evolve during their lifetime; populations evolve across generations.",
          "Ask whether mutations arise randomly before selection or on demand because an animal needs camouflage.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "Which documented anthropogenic extinction resulted primarily from human overhunting of a giant flightless bird on an island ecosystem?",
        options: [
          "The Caribbean monk seal (*Neomonachus tropicalis*) across shallow Caribbean coral reefs",
          "The North Island giant moa (*Dinornis novaezealandiae*) across New Zealand forests",
          "The Sunda pangolin (*Manis javanica*) across Southeast Asian lowland dipterocarp reserves",
          "The Japanese woodland herb (*Paris japonica*) across subalpine forest floors",
        ],
        answerIndex: 1,
        explanation:
          "The **North Island giant moa (*Dinornis novaezealandiae*)** was a massive flightless New Zealand bird driven rapidly to extinction by human overhunting after Polynesian settlement. Students often confuse it with the Caribbean monk seal (an extinct marine mammal) or the Sunda pangolin (still extant, though Critically Endangered).",
        hints: [
          "Match the biological group carefully: look for an extinct flightless island bird from New Zealand.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "classification-cladistics-hl",
        question:
          "When constructing a cladogram of five flowering plant species, taxonomists include a distantly related moss as the outgroup. What is the main purpose of this outgroup?",
        options: [
          "To prove that all five flowering plant species evolved independently from separate abiotic origins",
          "To increase the total terminal tip count so molecular clocks double their substitution rates",
          "To root the cladogram and distinguish ancestral traits from shared derived traits (synapomorphies)",
          "To replace DNA sequence comparisons with arbitrary Linnaean kingdom and phylum ranks",
        ],
        answerIndex: 2,
        explanation:
          "An **outgroup** is a distantly related reference taxon branching from the deepest root node; comparing the ingroup against it establishes which character states are ancestral versus **shared derived traits (synapomorphies)** that define nested clades. A common trap is thinking an outgroup is unrelated to the clade—it still shares a deeper common ancestor at the root.",
        hints: [
          "Think about how a cladist decides whether a trait present in two species is newly derived or simply ancestral.",
          "An outgroup anchors the base (root) of a cladogram to polarise ancestral versus derived traits.",
        ],
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 — Data, Cladograms & Speciation (SL & HL)
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m2",
    title: "MCQ Paper 2 — Keys, Cladograms, Molecular Clocks & Polyploidy",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Use the dichotomous key to identify a plant specimen with parallel leaf veins, floral parts in multiples of three, and a bulb underground:\n\n1a. Net-like branching leaf veins → go to 2\n1b. Parallel leaf veins → go to 3\n2a. Woody stem → *Quercus*\n2b. Herbaceous stem → *Ranunculus*\n3a. Underground bulb present → *Lilium*\n3b. Underground fibrous rhizome, no bulb → *Zingiber*",
        options: [
          "*Quercus*",
          "*Lilium*",
          "*Ranunculus*",
          "*Zingiber*",
        ],
        answerIndex: 1,
        explanation:
          "Parallel leaf veins lead from 1b directly to couplet 3. The presence of an underground bulb matches 3a, identifying the genus as *Lilium*. Checking couplet 2 is an error because net-like leaf veins were absent.",
        hints: [
          "Start at couplet 1: does the specimen have net-like veins or parallel veins?",
          "Follow 1b to couplet 3, then check whether an underground bulb is present.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Approximate haploid genome sizes are: *E. coli* 0.0046 Gbp, rice (*Oryza sativa*) 0.43 Gbp, humans (*Homo sapiens*) 3.1 Gbp, and the Japanese plant *Paris japonica* 149 Gbp. Which conclusion is supported by these data?",
        options: [
          "Multicellular animals always possess larger genomes than all flowering plant species.",
          "Humans carry nearly 50 times more genes than *Paris japonica* despite smaller DNA mass.",
          "Prokaryotes and eukaryotes maintain nearly identical genome sizes per chromosome.",
          "Total eukaryotic genome size does not correlate directly with organismal complexity.",
        ],
        answerIndex: 3,
        explanation:
          "The flowering plant *Paris japonica* has a genome almost 50 times larger than the human genome, demonstrating that total DNA content (much of which is repetitive non-coding DNA and polyploid copies) does not scale linearly with organismal complexity.",
        hints: [
          "Compare *Homo sapiens* (3.1 Gbp) with *Paris japonica* (149 Gbp).",
          "Does having almost 50 times more DNA make a woodland herb 50 times more complex than a human?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Conservation ecologists filter two litres of stream water in a rainforest reserve, extract shed trace DNA, and sequence a short mitochondrial marker to confirm whether an elusive nocturnal salamander lives upstream. Which technique are they using?",
        options: [
          "Environmental DNA (eDNA) sampling combined with DNA barcoding",
          "Metaphase karyogram staining combined with gel chromosomal fusion",
          "Morphological dichotomous keying combined with captive breeding",
          "Artificial selection combined with whole-organism radiography",
        ],
        answerIndex: 0,
        explanation:
          "Collecting shed trace DNA directly from water, soil, or air without capturing organisms is **environmental DNA (eDNA)** sampling; matching its short conserved mitochondrial marker (such as *COI* or 12S rRNA) against a reference library is **DNA barcoding**.",
        hints: [
          "Notice that no animal was captured — DNA was filtered straight from stream water.",
          "Shed DNA in water/soil is eDNA, and short marker-gene matching is DNA barcoding.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "classification-cladistics-hl",
        question: "Which pair of biochemical features accurately distinguishes domain Archaea from domain Bacteria?",
        options: [
          "Archaea possess 80S cytoplasmic ribosomes and double-membrane nuclei; Bacteria possess 70S ribosomes.",
          "Archaea build cell walls from peptidoglycan and ester-linked lipids; Bacteria lack peptidoglycan.",
          "Archaea lack peptidoglycan in cell walls and have ether-linked branched membrane lipids.",
          "Archaea lack ribosomes entirely and replicate genomes solely inside eukaryotic host cells.",
        ],
        answerIndex: 2,
        explanation:
          "Both Bacteria and Archaea are prokaryotes with 70S ribosomes and no nucleus, but Archaea **lack peptidoglycan** in their cell walls and have **ether-linked branched membrane lipids** (helping many extremophiles survive extreme heat or acidity), whereas Bacteria have peptidoglycan and ester-linked unbranched lipids.",
        hints: [
          "Remember both Bacteria and Archaea are prokaryotes (no nucleus, 70S ribosomes).",
          "Check cell wall peptidoglycan and ester vs ether membrane lipid linkages.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        diagram: `<svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rooted cladogram with four taxa W, X, Y, and Z showing nodes 1, 2, and 3">
  <rect x="0" y="0" width="360" height="175" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <line x1="62" y1="158" x2="62" y2="138" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="62" y1="138" x2="48" y2="42" stroke="#475569" stroke-width="2"/>
  <line x1="62" y1="138" x2="152" y2="108" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="152" y1="108" x2="138" y2="42" stroke="#0f172a" stroke-width="2"/>
  <line x1="152" y1="108" x2="244" y2="78" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="244" y1="78" x2="220" y2="42" stroke="#0f172a" stroke-width="2"/>
  <line x1="244" y1="78" x2="296" y2="42" stroke="#0f172a" stroke-width="2"/>
  <circle cx="62" cy="138" r="4.5" fill="#2563eb"/>
  <circle cx="152" cy="108" r="4.5" fill="#2563eb"/>
  <circle cx="244" cy="78" r="4.5" fill="#059669"/>
  <text x="80" y="144" font-size="10.5" font-weight="700" fill="#1e3a8a">Node 1</text>
  <text x="172" y="114" font-size="10.5" font-weight="700" fill="#1e3a8a">Node 2</text>
  <text x="264" y="84" font-size="10.5" font-weight="700" fill="#047857">Node 3</text>
  <text x="48" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Taxon W</text>
  <text x="138" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Taxon X</text>
  <text x="220" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Taxon Y</text>
  <text x="296" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Taxon Z</text>
</svg>`,
        question: "Which statement accurately interprets the rooted cladogram shown?",
        options: [
          "Taxon X is more closely related to Taxon Y than to Taxon Z because X and Y sit adjacent.",
          "Taxon X is equally closely related to Taxon Y and Taxon Z via their shared ancestor at Node 2.",
          "Rotating branches Y and Z around Node 3 changes Taxon Y into the outgroup of the tree.",
          "Grouping Taxon W and Taxon X without Y and Z forms a valid monophyletic clade.",
        ],
        answerIndex: 1,
        explanation:
          "Tracing down from X and Y reaches Node 2, and tracing down from X and Z ALSO reaches Node 2 — so X shares the exact same most recent common ancestor with both Y and Z! Tip proximity along the top edge never determines relatedness because branches rotate freely around Node 3.",
        hints: [
          "Never measure relatedness by horizontal spacing along the top — trace down to the most recent shared node.",
          "Find the shared node for Taxon X and Taxon Y, then compare it with the shared node for Taxon X and Taxon Z.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "Fossil dating shows that Species P and Species Q diverged 30 million years ago (Ma) and differ at 18 nucleotide sites in a conserved gene. Species R and Species S differ at 27 nucleotide sites in the same gene. Assuming a constant molecular clock, when did R and S diverge?",
        options: [
          "45 Ma ago",
          "20 Ma ago",
          "39 Ma ago",
          "54 Ma ago",
        ],
        answerIndex: 0,
        explanation:
          "First compute the pairwise substitution rate: {{r = 18 / 30 = 0.60}} substitutions per Ma. Next divide the 27 differences between R and S by this rate: {{t = 27 / 0.60 = 45}} Ma. Notice that 27 is {{1.5 * 18}}, so the divergence time is {{1.5 * 30 = 45}} Ma.",
        hints: [
          "Calculate the pairwise clock rate from the calibration pair: {{r = 18 / 30}} differences per Ma.",
          "Divide 27 differences by {{0.60}} differences per Ma (or scale {{30 * (27 / 18)}}).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        question: "Why did taxonomists reclassify over 80% of genera originally placed in the figwort family (*Scrophulariaceae*)?",
        options: [
          "Fossil pollen showed that all former figwort species evolved simultaneously from one hybrid plant.",
          "Karyogram staining proved that foxgloves and snapdragons lacked homologous chromosome pairs.",
          "Field pollination surveys showed that figworts reproduced exclusively by asexual vegetative runners.",
          "Chloroplast DNA sequences revealed that shared flower shapes were analogous rather than homologous.",
        ],
        answerIndex: 3,
        explanation:
          "Sequencing conserved chloroplast genes revealed that traditional *Scrophulariaceae* was polyphyletic: similar tubular flowers had evolved convergently under shared pollinator pressures (analogous traits). Reassigning genera such as *Digitalis* and *Antirrhinum* restored true monophyletic families.",
        hints: [
          "Traditional classification grouped figworts by flower shape; what molecular data tested that grouping?",
          "Convergent evolution produces analogous structures that mislead morphology-only classification.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "Wild mustard (*Brassica oleracea*) has been selectively bred by farmers into broccoli, cabbage, kale, cauliflower, and Brussels sprouts. How does this provide evidence for evolution?",
        options: [
          "It proves that environmental nutrients directly rewrite plant DNA to match farmer preferences.",
          "It demonstrates that selection on heritable variation can cause major phenotypic change over generations.",
          "It confirms that each vegetable arose from an independent prokaryotic endosymbiosis event.",
          "It shows that reproductive isolation is impossible unless two continents drift apart geographically.",
        ],
        answerIndex: 1,
        explanation:
          "Artificial selection (selective breeding) chooses individuals with desirable heritable traits to breed across successive generations, proving that selection acting on heritable genetic variation can reshape anatomy dramatically within relatively short timescales.",
        hints: [
          "Compare what farmers do in artificial selection with what nature does in natural selection.",
          "Both act on existing heritable variation across generations to shift allele frequencies and phenotypes.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Two palm species on tiny Lord Howe Island (*Howea forsteriana* and *Howea belmoreana*) grow within wind-pollination distance of each other, yet diverged because differing soil pH shifted their flowering seasons six weeks apart. Which isolating mechanism drove this sympatric speciation?",
        options: [
          "Geographical isolation by a physical ocean barrier",
          "Mechanical incompatibility of insect pollinators",
          "Temporal isolation preventing overlapping reproduction",
          "Hybrid inviability caused by viral gene transfer",
        ],
        answerIndex: 2,
        explanation:
          "Because the palms share the same island within pollen-dispersal range (sympatric) yet release pollen and flower in non-overlapping seasons, **temporal reproductive isolation** halted gene flow between the two populations.",
        hints: [
          "Notice the key cue: 'flowering seasons six weeks apart'.",
          "Differences in the timing of mating or flowering constitute temporal isolation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "evolution-speciation",
        question:
          "Two diploid wild grass species (both {{2n = 14}}) cross-pollinate to form a sterile F₁ hybrid. Spontaneous genome doubling (allopolyploidy) then restores fertility. What is the somatic chromosome number of the new fertile allopolyploid species?",
        options: [
          "28 chromosomes",
          "14 chromosomes",
          "21 chromosomes",
          "42 chromosomes",
        ],
        answerIndex: 0,
        explanation:
          "Each diploid parent contributes a haploid gamete of {{n = 7}} chromosomes, giving a sterile F₁ hybrid with {{7 + 7 = 14}} unpaired chromosomes. Spontaneous genome doubling multiplies this by 2 to produce a fertile allotetraploid with {{2 * 14 = 28}} chromosomes (14 homologous pairs).",
        hints: [
          "Find the haploid gamete count from each {{2n = 14}} parent and add them to get the F₁ hybrid count.",
          "Genome doubling multiplies the F₁ hybrid chromosome count by 2.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "evolution-speciation",
        question: "Which statement best defines adaptive radiation, as illustrated by Darwin's finches on the Galápagos Islands?",
        options: [
          "Unrelated bird families independently evolving identical webbed feet on distant continents",
          "Gradual reduction of genetic diversity within a single uniform island habitat over time",
          "Exchange of beak-shape genes between mainland sparrows and finches via retroviruses",
          "Rapid diversification of one ancestral lineage into multiple species occupying distinct ecological niches",
        ],
        answerIndex: 3,
        explanation:
          "**Adaptive radiation** occurs when a single ancestral species rapidly diversifies into many descendant species adapted to exploit different unoccupied niches — such as Galápagos finches evolving crushing, probing, and insect-catching beaks.",
        hints: [
          "Think of one ancestral finch arriving on volcanic islands with many empty feeding niches.",
          "Adaptive radiation is divergent evolution multiplied rapidly across diverse niches.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "A mangrove mudflat quadrat yields 8 fiddler crabs, 6 mudskippers, 4 mangrove snails, and 2 hermit crabs. Calculate Simpson's reciprocal diversity index {{D}}.",
        options: [
          "0.26",
          "3.33",
          "3.80",
          "4.00",
        ],
        answerIndex: 2,
        explanation:
          "First find {{N = 8 + 6 + 4 + 2 = 20}}, so {{N(N - 1) = 20 * 19 = 380}}. Next compute {{Σ n(n - 1) = (8 * 7) + (6 * 5) + (4 * 3) + (2 * 1) = 56 + 30 + 12 + 2 = 100}}. Dividing gives {{D = 380 / 100 = 3.80}}. Getting 3.33 omits the {{− 1}} terms, while 0.26 inverts the ratio.",
        hints: [
          "Sum all counts to find {{N = 20}}, then calculate {{N(N - 1) = 20 * 19 = 380}}.",
          "Compute {{n(n - 1)}} for 8, 6, 4, and 2 separately, add those four products, and divide 380 by the sum.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "According to global IPBES and IUCN Red List assessments, what is currently the single largest direct anthropogenic driver of terrestrial biodiversity loss worldwide?",
        options: [
          "Natural asteroid impacts and volcanic winter episodes",
          "Habitat destruction and fragmentation from land-use change",
          "Over-collection of plant specimens for botanical seed banks",
          "Natural seasonal migration of temperate bird populations",
        ],
        answerIndex: 1,
        explanation:
          "While invasive species, overexploitation, pollution, and climate change all severely threaten ecosystems, **habitat loss and fragmentation** (driven primarily by agricultural expansion, logging, and urbanisation) remains the #1 direct cause of terrestrial biodiversity decline.",
        hints: [
          "Recall the first letter of the HIPPO biodiversity-threats mnemonic.",
          "Deforestation, agricultural conversion, and urban sprawl directly remove living space for species.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conservation-biodiversity",
        question: "Why does the EDGE conservation framework assign unusually high priority to the Sunda pangolin (*Manis javanica*)?",
        options: [
          "It sits on an isolated evolutionary branch with few close relatives and faces critical extinction risk.",
          "It reproduces faster than any other mammal and serves as an indicator of polluted urban streams.",
          "It is closely related to dozens of common rodents and thrives in cleared monoculture plantations.",
          "It is already extinct in the wild and exists solely as cryopreserved embryos in Arctic seed banks.",
        ],
        answerIndex: 0,
        explanation:
          "**EDGE** stands for **E**volutionarily **D**istinct and **G**lobally **E**ndangered. Pangolins represent the sole living family in order Pholidota (very few close relatives) and *Manis javanica* is Critically Endangered — losing it would erase millions of years of unique evolutionary history.",
        hints: [
          "Unpack the acronym E-D-G-E: Evolutionarily Distinct and Globally Endangered.",
          "Both phylogenetic uniqueness (isolated branch) and high IUCN threat status are required.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        question:
          "How does building a vegetated wildlife corridor (such as Singapore's Eco-Link@BKE) between two isolated forest reserves strengthen in-situ conservation?",
        options: [
          "It halts all random mutation so endangered species maintain fixed unchanging allele frequencies.",
          "It excludes native predators completely so herbivore populations can grow without density limits.",
          "It restores dispersal and gene flow between fragments, lowering inbreeding and maintaining genetic diversity.",
          "It converts both tropical forest fragments into controlled ex-situ enclosures managed by zookeepers.",
        ],
        answerIndex: 2,
        explanation:
          "Small fragmented reserves trap small isolated populations prone to genetic drift and inbreeding depression. Wildlife corridors allow animals and pollen/seeds to disperse between reserves, restoring **gene flow** and boosting effective population size and **genetic diversity**.",
        hints: [
          "Think about the genetic consequence of splitting one continuous forest into two disconnected islands.",
          "Reconnecting fragments allows individuals to move and interbreed across both patches.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A biology student is constructing a dichotomous key to classify four preserved beetle species. Which paired couplet follows best scientific practice?",
        options: [
          "1a. Attractive bright metallic shine → go to 2; 1b. Dull unattractive shell → go to 3",
          "1a. Prefers hunting insects at night → go to 2; 1b. Actively flies during warm mornings → go to 3",
          "1a. Relatively large heavy body → go to 2; 1b. Fairly small lightweight body → go to 3",
          "1a. Wing cases smooth without ridges → go to 2; 1b. Wing cases with six or more raised ridges → go to 3",
        ],
        answerIndex: 3,
        explanation:
          "Effective dichotomous keys rely on **objective, unambiguous, measurable morphological traits** visible on any preserved specimen (such as presence and count of wing-case ridges). A frequent student trap is using subjective adjectives ('large', 'attractive') or transient behaviours ('hunts at night') that cannot be observed reliably on a specimen.",
        hints: [
          "Check which trait pair could be scored identically by two independent biologists examining a dead museum beetle.",
          "Avoid vague size words, aesthetic judgements, or unobserved behaviours.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Botanists collect unidentified fallen leaves in a tropical forest and want to confirm their species using standardised plant DNA barcoding. Which marker genes are typically sequenced?",
        options: [
          "Chloroplast genes *rbcL* and *matK*",
          "Mitochondrial *COI* and mammalian haemoglobin beta",
          "Bacterial 16S rRNA and plasmid antibiotic-resistance genes",
          "Nuclear histone H4 and human telomeric TTAGGG repeats",
        ],
        answerIndex: 0,
        explanation:
          "Whereas animal DNA barcoding relies on mitochondrial ***COI*** (cytochrome c oxidase I), plant mitochondrial DNA mutates too slowly for reliable species separation, so botanists sequence standardised **chloroplast genes (*rbcL* and *matK*)**. The classic exam trap is naming *COI* for plants as well as animals.",
        hints: [
          "Distinguish the standard animal DNA barcode (*COI*) from the standard plant DNA barcodes.",
          "Think of conserved marker genes located inside plant chloroplasts.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "classification-cladistics-hl",
        question:
          "Two alternative cladograms explain the presence of four derived anatomical traits across six frog species: Tree 1 requires 5 evolutionary changes, whereas Tree 2 requires 8 evolutionary changes. Which cladistic rule supports choosing Tree 1?",
        options: [
          "Node-rotation invariance, which aligns adjacent tip labels alphabetically along the top",
          "The C-value paradox, which selects lineages possessing the smallest haploid genome size",
          "The principle of parsimony, which selects the tree requiring the fewest evolutionary changes",
          "The biological species concept, which pairs species showing identical morphological diets",
        ],
        answerIndex: 2,
        explanation:
          "The **principle of parsimony** directs cladists to prefer the phylogenetic hypothesis requiring the **fewest independent evolutionary steps** (mutations, gains, or reversals). Students sometimes confuse parsimony with node-rotation invariance, which merely states that spinning branches around a node leaves relationships unchanged.",
        hints: [
          "Look for the cladistic principle favouring the simplest evolutionary explanation with the fewest trait gains or losses.",
          "Compare 5 evolutionary changes against 8 changes—which principle minimises extra assumptions?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "When the Isthmus of Panama rose above sea level about three million years ago, a continuous marine population of snapping shrimp was split into Pacific and Caribbean subpopulations that now fail to interbreed. Which speciation mechanism occurred?",
        options: [
          "Sympatric speciation caused by behavioural mate-colour preferences in one lagoon",
          "Sympatric speciation triggered by instantaneous whole-genome polyploid doubling",
          "Convergent evolution uniting two unrelated crustacean phyla in similar reef waters",
          "Allopatric speciation driven by a physical geographic barrier halting gene flow",
        ],
        answerIndex: 3,
        explanation:
          "The emerging land bridge formed an impassable **physical geographic barrier** dividing Pacific and Caribbean shrimp, halting **gene flow** and allowing independent mutations, drift, and selection to establish reproductive isolation (**allopatric speciation**). A common trap is confusing geographic isolation with sympatric speciation, which occurs without a physical wall.",
        hints: [
          "Identify whether a physical land barrier separated the two marine populations.",
          "Physical geographic barrier + halted gene flow = allopatric speciation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "Conservationists remove old concrete dams and drainage ditches from a degraded river valley and reintroduce native keystone herbivores so natural hydrology and food webs recover on their own. Which conservation strategy does this exemplify?",
        options: [
          "Ex-situ cryopreservation storing frozen embryos outside their natural range",
          "Rewilding, an in-situ approach restoring self-sustaining ecosystem processes",
          "Artificial selection breeding fast-growing monoculture timber plantations",
          "EDGE prioritisation replacing entire native communities with one flagship mammal",
        ],
        answerIndex: 1,
        explanation:
          "**Rewilding** is an **in-situ** strategy that reinstates natural ecological processes and trophic cascades—such as removing artificial barriers and reintroducing keystone predators or herbivores—so ecosystems become **self-sustaining** with minimal continuous human intervention. Students sometimes misclassify habitat restoration as ex-situ if species are reintroduced, forgetting that recovery happens inside the natural habitat.",
        hints: [
          "Notice the goal: reinstating natural hydrology, trophic cascades, and self-sustaining ecological processes inside the valley.",
          "Recall the specific in-situ term for restoring self-regulating natural processes.",
        ],
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 — IB Paper 1A Mastery & HL Synthesis
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m3",
    title: "MCQ Set 3 — IB Paper 1A Mastery & HL Synthesis",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question: "Which statement accurately captures both the unity and the diversity of genomes across the human species?",
        options: [
          "Every human inherits unique genes at different loci, while non-coding DNA stays 100% identical.",
          "Humans share identical single nucleotide polymorphisms (SNPs), but carry different numbers of autosome pairs.",
          "Each human ethnic group possesses a distinct set of protein-coding genes absent from other populations.",
          "All humans share the same genes at identical chromosomal loci, while differing in alleles and SNPs.",
        ],
        answerIndex: 3,
        explanation:
          "Genomic **unity** within a species means all individuals share the same complement of genes positioned at the same loci on homologous chromosomes. Genomic **diversity** arises from different **alleles** and millions of **single nucleotide polymorphisms (SNPs)**.",
        hints: [
          "Separate gene *loci* (which genes are where) from *alleles/SNPs* (sequence variants at those sites).",
          "Unity = same genes at same loci; diversity = different alleles and SNPs.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Why do cytogeneticists treat dividing fetal cells with a spindle inhibitor to arrest them in **metaphase** rather than interphase before preparing a karyogram?",
        options: [
          "Homologous chromosomes only replicate their DNA during metaphase, making diploid counts accurate.",
          "Chromosomes are maximally condensed in metaphase, allowing clear pairing by size, centromere, and G-bands.",
          "Nuclear membranes thicken during metaphase, protecting fragile sex chromosomes from staining enzymes.",
          "Crossing over between homologous pairs occurs in mitotic metaphase, revealing trisomy 21 clearly.",
        ],
        answerIndex: 1,
        explanation:
          "During interphase, DNA is decondensed chromatin invisible as discrete rods under a light microscope. Arresting cells in **metaphase** captures chromosomes at peak supercoiling so each chromosome's length, centromere position, and G-banding pattern can be matched accurately.",
        hints: [
          "Recall what chromatin looks like during interphase versus metaphase of mitosis.",
          "You can only measure chromosome length and G-banding when chromosomes are tightly condensed.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "diversity-genomes-karyograms",
        question:
          "What is a major scientific advantage of sequencing the mitochondrial *COI* DNA barcode over relying solely on a morphological dichotomous key?",
        options: [
          "It requires no laboratory equipment and works purely from low-resolution field photographs.",
          "It sequences the entire 3 Gbp nuclear genome of every animal specimen in under five minutes.",
          "It reliably distinguishes cryptic species and identifies damaged tissues or larval life stages.",
          "It eliminates the need for reference sequence databases because species names are encoded directly in *COI*.",
        ],
        answerIndex: 2,
        explanation:
          "Dichotomous keys fail when specimens are damaged, juvenile larvae, or **cryptic species** (genetically distinct yet morphologically indistinguishable). Matching a short standardised *COI* barcode against curated reference libraries resolves all three cases reliably.",
        hints: [
          "Consider what happens when a field ecologist finds only a fish fin clip, a caterpillar, or two lookalike mosquito species.",
          "A short standardised DNA marker identifies any life stage or tissue fragment against reference libraries.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question:
          "On a vertebrate cladogram, crocodiles share a more recent common ancestor with birds than with lizards or turtles. Why does the traditional class 'Reptilia' (lizards, turtles, and crocodiles, excluding birds) fail to qualify as a clade?",
        options: [
          "It is paraphyletic because it excludes birds, which descended from the same common ancestor.",
          "It is monophyletic because all cold-blooded scaly vertebrates share an identical metabolic rate.",
          "It is polyphyletic because crocodiles and lizards evolved amniotic eggs independently without ancestry.",
          "It violates parsimony because birds lost four-chambered hearts after diverging from amphibians.",
        ],
        answerIndex: 0,
        explanation:
          "Any single ancestor of lizards, turtles, and crocodiles is also an ancestor of birds. Excluding birds leaves a **paraphyletic** group rather than a complete monophyletic clade — which is why modern cladistics places birds inside Dinosauria/Sauropsida.",
        hints: [
          "Apply the clade definition: one ancestral species + ALL of its descendants.",
          "If birds descend from the crocodile–lizard common ancestor, what is missing when birds are excluded?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question:
          "Which statement accurately represents the evolutionary branching order of the Three Domains inferred from rRNA and core genetic machinery?",
        options: [
          "Bacteria and Archaea form a monophyletic prokaryote clade sister to domain Eukarya.",
          "Bacteria and Eukarya diverged last after Archaea split away as the earliest outgroup.",
          "All three domains arose independently from separate abiotic origins without a common ancestor.",
          "Archaea and Eukarya share a more recent common ancestor with each other than with Bacteria.",
        ],
        answerIndex: 3,
        explanation:
          "Woese's rRNA phylogeny and shared transcriptional machinery (RNA polymerase structure, histones, introns) demonstrate that **Bacteria** branched off first from LUCA, and **Archaea + Eukarya** form sister lineages sharing a more recent common ancestor.",
        hints: [
          "Check whether 'prokaryotes' (Bacteria + Archaea) is a true clade on the three-domain tree.",
          "Archaea share histones and transcription similarities with Eukarya, placing Archaea closer to Eukarya than to Bacteria.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "A conserved vertebrate protein accumulates neutral amino-acid substitutions at a constant rate of **0.25 substitutions per lineage per million years**. Two mammal species differ at 15 amino-acid positions in this protein. Estimate how long ago they diverged.",
        options: [
          "15 million years ago",
          "30 million years ago",
          "60 million years ago",
          "7.5 million years ago",
        ],
        answerIndex: 1,
        explanation:
          "Because mutations accumulate independently along **both** diverging lineages after the split, the pairwise divergence rate is {{2 * 0.25 = 0.50}} substitutions per Ma. Therefore {{t = 15 / 0.50 = 30}} Ma. Dividing directly by 0.25 (60 Ma) forgets that both lineages mutate simultaneously.",
        hints: [
          "Read the wording carefully: the rate is given **per lineage** per million years.",
          "Two diverging species evolve along two separate branches simultaneously, so pairwise divergence rate = {{2 * 0.25 = 0.50}} per Ma.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "classification-cladistics-hl",
        question: "Why must molecular-clock divergence estimates be treated as approximations and calibrated using dated fossils?",
        options: [
          "Neutral DNA mutations stop occurring completely whenever two populations become isolated.",
          "Radiometric fossil dates are identical across all rock strata and never require stratigraphic testing.",
          "Mutation rates vary across genes, generation times, and lineages experiencing different selection.",
          "Ribosomal RNA sequences undergo rapid horizontal shuffling between animals during every generation.",
        ],
        answerIndex: 2,
        explanation:
          "Molecular clocks are not perfectly metronomic: substitution rates differ between fast-evolving non-coding regions and conserved genes, and vary with generation time, metabolic rate, DNA repair fidelity, and natural selection — so fossil calibration points anchor the timescale.",
        hints: [
          "Ask whether every gene in every organism mutates at the exact same fixed rate forever.",
          "Think about differences in generation time (mice vs elephants) and selective constraints on different genes.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-speciation",
        question:
          "How should an evolutionary biologist classify (i) insect wings vs bird wings, and (ii) the forelimb skeleton of a bird vs the forelimb skeleton of a bat?",
        options: [
          "(i) Analogous structures from convergent evolution; (ii) homologous forelimbs from a tetrapod ancestor",
          "(i) Homologous structures from a winged ancestor; (ii) analogous bones from convergent evolution",
          "(i) Both pairs are purely homologous because all three animals evolved powered flight together",
          "(i) Both pairs are purely analogous because birds, bats, and insects share no vertebrate ancestry",
        ],
        answerIndex: 0,
        explanation:
          "Insect wings (chitinous cuticle outgrowths) and bird wings share no winged common ancestor and are strictly **analogous**. In contrast, bird and bat forelimb skeletons both derive from the ancestral tetrapod **pentadactyl limb** (homologous as forelimbs, even though powered flight evolved convergently).",
        hints: [
          "Compare insect chitin wings with vertebrate bony forelimbs first.",
          "Both birds and bats are tetrapod vertebrates sharing the ancestral pentadactyl forelimb skeleton.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "In an African crater lake with no physical barriers, two colour morphs of cichlid fish occupy the same shallow rocky zone, but females of each morph only mate with males displaying their own colour and courtship display. What process is occurring?",
        options: [
          "Allopatric speciation driven by tectonic uplift separating two isolated watersheds",
          "Sympatric speciation driven by behavioural isolation restricting gene flow within one habitat",
          "Convergent evolution fusing two previously separate fish families into a single gene pool",
          "Artificial selection eliminating sexual dimorphism across both cichlid subpopulations",
        ],
        answerIndex: 1,
        explanation:
          "Because both morphs inhabit the same lake without any geographical barrier, speciation is **sympatric**. Divergent mate choice based on courtship display and colouration creates **behavioural reproductive isolation**, halting gene flow between the morphs.",
        hints: [
          "Check the setting first: same crater lake with no physical barriers → sympatric, not allopatric.",
          "Mate preference for specific displays/colouration is behavioural isolation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "Modern bread wheat (*Triticum aestivum*) is a fertile allohexaploid ({{6n = 42}}) formed by sequential hybridisation and genome doubling of three diploid wild grass species ({{2n = 14}} each). How many chromosomes are in a bread-wheat pollen grain, and why is it fertile?",
        options: [
          "7 chromosomes; each chromosome pairs simultaneously with five identical homologues during meiosis.",
          "14 chromosomes; non-disjunction discards one full ancestral genome during every pollen mitosis.",
          "42 chromosomes; wheat reproduces solely by asexual cloning and completely bypasses meiosis.",
          "21 chromosomes; each of the three ancestral genomes is doubled, providing 21 homologous pairs.",
        ],
        answerIndex: 3,
        explanation:
          "Meiosis halves the somatic count of {{6n = 42}} to produce gametes (pollen grains and ovules) with {{3n = 21}} chromosomes. Because each ancestral grass genome ({{A, B, D}} of 7 chromosomes each) is present in duplicate ({{AABBDD}}), chromosomes form 21 matching homologous bivalents in meiosis I, ensuring full fertility.",
        hints: [
          "Meiosis always halves the somatic chromosome count: what is half of 42?",
          "Fertility requires every chromosome to have a homologous partner (21 matching pairs from AABBDD).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question: "Why does polyploidy generate new species far more commonly in flowering plants than in mammals?",
        options: [
          "Flowering plants lack spindle fibres during meiosis and double chromosomes every season.",
          "Mammalian gametes carry no homologous chromosomes and cannot undergo non-disjunction.",
          "Plants can self-fertilise or propagate vegetatively and tolerate whole-genome doubling.",
          "Mammals inhabit aquatic ecosystems where extra chromosomes dissolve rapidly in water.",
        ],
        answerIndex: 2,
        explanation:
          "A newly formed tetraploid plant can often **self-pollinate** or spread vegetatively to establish a fertile breeding population without finding a second rare polyploid mate. Mammals, by contrast, require sexual mates and rely on delicate X/Y sex-chromosome dosage regulation that breaks down under polyploidy.",
        hints: [
          "Imagine a single newly doubled 4n organism appearing in a 2n population: how does it reproduce?",
          "Plants frequently self-pollinate or clone vegetatively and lack strict mammalian X/Y dosage lethality.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "Students sample macroinvertebrates upstream and downstream of a farm discharge pipe ({{N = 24}} at each site). Upstream counts are 6, 6, 6, and 6 across four species; downstream counts are 21, 1, 1, and 1. What are Simpson's reciprocal diversity index values ({{D}}) upstream and downstream to 2 d.p.?",
        options: [
          "Upstream 4.00; Downstream 1.00",
          "Upstream 4.60; Downstream 1.31",
          "Upstream 0.22; Downstream 0.76",
          "Upstream 3.80; Downstream 2.15",
        ],
        answerIndex: 1,
        explanation:
          "At both sites, {{N = 24}}, so {{N(N - 1) = 24 * 23 = 552}}. Upstream: {{Σ n(n - 1) = 4 * (6 * 5) = 120}}, giving {{D = 552 / 120 = 4.60}}. Downstream: {{Σ n(n - 1) = (21 * 20) + 0 + 0 + 0 = 420}}, giving {{D = 552 / 420 = 1.314... ≈ 1.31}}. Notice how organic pollution lets one tolerant species dominate, collapsing {{D}}.",
        hints: [
          "Compute {{N(N - 1) = 24 * 23 = 552}} first — it is the numerator for BOTH sites.",
          "For species with {{n = 1}}, notice {{1 * (1 - 1) = 0}}! So downstream {{Σ n(n - 1) = 21 * 20 = 420}}.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        question:
          "Why can ex-situ seed banks like Svalbard not completely replace in-situ rainforest reserves for conserving Southeast Asian dipterocarp trees?",
        options: [
          "Many tropical rainforest trees produce recalcitrant seeds that die when dried and frozen.",
          "Dipterocarp trees reproduce solely via haploid fungal spores that cannot be stored in vaults.",
          "Frozen storage increases chromosome fusion rates and transforms dipterocarps into invasive weeds.",
          "Seed banks cannot legally store plant species that have diploid numbers above 24.",
        ],
        answerIndex: 0,
        explanation:
          "Unlike dry-tolerant 'orthodox' crop seeds (wheat, rice, beans), many equatorial rainforest trees — including dipterocarps, rubber, and mangoes — produce **recalcitrant seeds** that lose viability rapidly if desiccated or frozen at −18 °C, making **in-situ primary forest conservation** irreplaceable.",
        hints: [
          "Think about how seed banks store seeds: severe drying followed by freezing at −18 °C.",
          "Can wet tropical rainforest tree seeds survive desiccation and deep freezing?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "conservation-biodiversity",
        question:
          "Why do zoo captive-breeding programmes carefully exchange individuals between zoos using international studbooks rather than breeding only a few local animals repeatedly?",
        options: [
          "To trigger spontaneous polyploidy so offspring double their body mass within one generation",
          "To prevent natural selection from acting once animals are released into wild protected reserves",
          "To force convergent evolution between unrelated endangered mammal families kept in captivity",
          "To minimise inbreeding depression and retain high genetic diversity for future disease resilience",
        ],
        answerIndex: 3,
        explanation:
          "Repeated mating among closely related individuals in small captive groups increases homozygosity for harmful recessive alleles (**inbreeding depression**) and erodes **genetic diversity**, leaving reintroduced populations vulnerable to pathogens and environmental shifts.",
        hints: [
          "What happens genetically when a tiny founder population breeds only with close relatives?",
          "Studbooks pair unrelated mates to keep allele diversity high and reduce inbreeding depression.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "conservation-biodiversity",
        question:
          "How does the present-day anthropogenic biodiversity crisis compare with long-term patterns observed in the geological fossil record?",
        options: [
          "Current extinction rates are 100–1,000× background rates, far outpacing natural speciation recovery.",
          "Background biodiversity has declined steadily since the Cambrian, so modern extinctions are average.",
          "Previous mass extinctions were all caused by human overexploitation before flowering plants evolved.",
          "Natural speciation now replaces extinct vertebrate species within two to five human generations.",
        ],
        answerIndex: 0,
        explanation:
          "Over ~540 Ma, global biodiversity generally rose despite five natural mass extinctions, whose recoveries took millions of years. Today's human-driven extinction rate is estimated at **100–1,000 times** natural background rates — vastly faster than evolution can replace lost species.",
        hints: [
          "Compare today's extinction pace (centuries) with the geological timescale of speciation (hundreds of thousands to millions of years).",
          "Widely cited estimates put modern extinction rates at 100–1,000× background levels.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Why does the mitochondrial *COI* gene serve so effectively as a standardised DNA barcode for identifying animal species?",
        options: [
          "It never undergoes base-substitution mutations, staying identical across all animal phyla.",
          "It mutates so rapidly that every sibling within one litter carries a completely unique sequence.",
          "It mutates fast enough to distinguish closely related species yet stays nearly constant within one species.",
          "It is located inside plant chloroplasts and animal nuclei, allowing one universal barcode for all eukaryotes.",
        ],
        answerIndex: 2,
        explanation:
          "An ideal DNA barcode hits an evolutionary sweet spot: mitochondrial ***COI*** accumulates substitutions fast enough to create clear genetic gaps between closely related animal species, yet slowly enough that individuals of the same species share nearly identical sequences. Students often fall into the trap of assuming useful molecular markers never mutate—an invariant gene could never tell sister species apart.",
        hints: [
          "Consider what happens if a barcode gene mutates too slowly (identical across species) versus too fast (chaotic within one species).",
          "A working barcode needs low intraspecific variation paired with reliable interspecific divergence.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "Two whale species share **95.0% amino-acid sequence identity** across an aligned 120-amino-acid cytochrome *c* polypeptide. At how many amino-acid positions do their sequences differ?",
        options: [
          "114 positions",
          "5 positions",
          "12 positions",
          "6 positions",
        ],
        answerIndex: 3,
        explanation:
          "Since 95.0% of the 120 aligned amino acids match, {{100% - 95.0% = 5.0%}} differ. Computing {{0.05 * 120 = 6}} differing amino-acid positions (leaving {{120 - 6 = 114}} identical sites). Choosing 114 reports identical positions rather than differences, while choosing 5 mistakenly assumes a 100-residue chain instead of scaling to 120 residues.",
        hints: [
          "Find the percentage of positions that DIFFER first: {{100% - 95.0% = 5.0%}}.",
          "Calculate 5.0% of 120 amino acids ({{0.05 * 120}}).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "A newly arisen fertile autotetraploid wildflower ({{4n = 32}}) grows beside its original diploid parent population ({{2n = 16}}). Why does cross-pollination between them fail to re-establish gene flow?",
        options: [
          "The tetraploid pollen cannot germinate on stigmas of any species in the same genus.",
          "Crossing a {{2n = 16}} gamete with an {{n = 8}} gamete yields a sterile triploid ({{3n = 24}}) that fails meiosis.",
          "Fertilisation immediately doubles chromosomes again to {{6n = 48}}, which kills the developing embryo.",
          "Diploid parents produce gametes with 16 chromosomes that match the tetraploid gametes identically.",
        ],
        answerIndex: 1,
        explanation:
          "Meiosis in the tetraploid produces diploid gametes ({{2n = 16}}) while meiosis in the diploid parent produces haploid gametes ({{n = 8}}). Their fusion forms a **triploid ({{3n = 24}})** offspring whose odd chromosome sets cannot pair into balanced bivalents during meiosis I, rendering the backcross **sterile** and locking in instant sympatric reproductive isolation. A common trap is assuming diploid gametes simply restore a fertile diploid zygote.",
        hints: [
          "Determine the chromosome count of a gamete from the {{4n = 32}} plant and from the {{2n = 16}} parent.",
          "Add those two gamete counts: what happens during meiosis when an organism has three chromosome sets (3n)?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        question:
          "An ecologist calculates Simpson's reciprocal diversity index {{D = 5.1}} for insects in a 100 m² summer meadow survey and {{D = 2.4}} for woody trees in a 10 m² winter woodland quadrat, concluding the meadow has higher biodiversity health. Which methodological error invalidates this comparison?",
        options: [
          "Simpson's reciprocal index cannot be calculated whenever total organism counts exceed 50 individuals.",
          "Simpson's reciprocal index measures genetic heterozygosity rather than species richness and evenness.",
          "Simpson's {{D}} can only be compared validly across similar habitats using standardised quadrat area, season, and taxonomic scope.",
          "Tree plots always produce a value of {{D = 1}} because woody plants lack continuous variation.",
        ],
        answerIndex: 2,
        explanation:
          "Valid ecological comparisons using Simpson's {{D}} require **matching habitat types and standardised sampling effort**—the same quadrat dimensions, sampling season, and taxonomic group. Comparing summer insects in 100 m² against winter trees in 10 m² confounds area, season, and taxon. A common trap is treating any higher {{D}} value as automatically healthier regardless of how the data were collected.",
        hints: [
          "Check every experimental variable that differs between the two surveys: habitat, area, season, and organism group.",
          "Ask what must be controlled before comparing two Simpson's {{D}} values meaningfully.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "conservation-biodiversity",
        question:
          "In Simpson's reciprocal diversity formula {{D = (N(N - 1)) / (Σ n(n - 1))}}, what biological probability is represented directly by the inverted fraction {{(Σ n(n - 1)) / (N(N - 1))}}?",
        options: [
          "The probability that two individuals selected at random without replacement belong to the same species",
          "The probability that two individuals selected at random without replacement belong to different species",
          "The fraction of total species richness that has gone locally extinct due to anthropogenic habitat loss",
          "The proportion of individuals within a quadrat that are heterozygous for at least one neutral SNP",
        ],
        answerIndex: 0,
        explanation:
          "For any species with count {{n}}, the number of ordered pairs of two distinct individuals from that species is {{n(n - 1)}}, out of {{N(N - 1)}} total ordered pairs in the sample. Therefore {{(Σ n(n - 1)) / (N(N - 1))}} equals the exact **probability that two randomly sampled individuals (without replacement) belong to the same species**; taking its reciprocal ensures higher diversity gives a larger index. A common trap is confusing it with the probability of picking two *different* species.",
        hints: [
          "Test the inverted fraction on a single-species monoculture ({{n = N}}): what probability equals 1?",
          "In a monoculture, two randomly picked organisms are guaranteed (probability 1) to belong to the same species.",
        ],
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 — Genomes, Species Limits & Evolutionary Evidence (SL & HL)
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m4",
    title: "MCQ Paper 4 — Genomes, Species Limits & Evolutionary Evidence",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Which human phenotypic trait exhibits discontinuous variation governed by a single gene locus with minimal environmental modification?",
        options: [
          "Adult standing height measured across a national population",
          "Resting systolic blood pressure recorded across age groups",
          "ABO blood group classified strictly as A, B, AB, or O",
          "Mature forearm length measured from elbow to wrist joint",
        ],
        answerIndex: 2,
        explanation:
          "Human **ABO blood groups** fall into four discrete, non-overlapping phenotypic categories controlled by alleles at a single gene locus with virtually no environmental modification—a classic example of **discontinuous variation**. Height, blood pressure, and limb length are polygenic traits strongly influenced by nutrition and lifestyle, producing continuous bell-shaped curves rather than discrete bars.",
        hints: [
          "Look for a trait that falls into strict, non-overlapping categories unaffected by diet or exercise.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Palaeontologists classifying fossilised trilobites preserved in 450-million-year-old marine rock strata cannot apply Ernst Mayr's biological species concept. What alternative basis do they primarily use?",
        options: [
          "Diagnostic shared morphological features preserved in fossilised skeletal anatomy",
          "Controlled breeding experiments testing whether fossil lineages produce fertile offspring",
          "Metaphase karyogram G-banding patterns stained directly from mineralised exoskeletons",
          "Environmental DNA barcoding of mitochondrial *COI* filtered from ancient sedimentary rock",
        ],
        answerIndex: 0,
        explanation:
          "Because extinct fossil organisms cannot be tested for natural interbreeding and lack intact living cells or ancient DNA from 450 Ma ago, palaeontologists rely on **morphological species criteria**—comparing diagnostic anatomical traits preserved in fossils. A common trap is assuming DNA barcoding or karyograms can be extracted from hundreds-of-millions-of-years-old mineralised fossils.",
        hints: [
          "Ask what physical evidence actually survives inside 450-million-year-old mineralised rock fossils.",
          "Neither interbreeding tests nor intact chromosomes/DNA exist for extinct Palaeozoic fossils.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Fruit flies (*Drosophila melanogaster*) have {{2n = 8}}, rice (*Oryza sativa*) has {{2n = 24}}, humans (*Homo sapiens*) have {{2n = 46}}, and the adder's-tongue fern (*Ophioglossum reticulatum*) has {{2n = 1260}}. What conclusion do these counts support?",
        options: [
          "Ferns possess far more specialised organ systems than vertebrates because of higher diploid counts.",
          "All multicellular animal species necessarily maintain higher diploid counts than flowering plants.",
          "Every eukaryotic species doubles its diploid chromosome number every 100 million years of evolution.",
          "Diploid chromosome number is species-specific and does not correlate with organismal complexity.",
        ],
        answerIndex: 3,
        explanation:
          "Each species maintains a characteristic diploid chromosome count, yet a simple fern (*Ophioglossum reticulatum*, {{2n = 1260}}) carries over 27 times more chromosomes than a human ({{2n = 46}}), proving that **chromosome number does not reflect organismal complexity**. The widespread student misconception is equating larger chromosome counts with 'more advanced' or 'more evolved' organisms.",
        hints: [
          "Compare the diploid chromosome count of the adder's-tongue fern (1260) with that of humans (46).",
          "Does having 27 times as many chromosomes make a fern more complex than a human?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A flowering plant species has a diploid chromosome number of {{2n = 36}}. How many chromosomes are present in (i) a somatic root-tip cell during mitotic metaphase and (ii) a normal haploid pollen grain?",
        options: [
          "(i) 18 chromosomes; (ii) 36 chromosomes",
          "(i) 36 chromosomes; (ii) 18 chromosomes",
          "(i) 72 chromosomes; (ii) 36 chromosomes",
          "(i) 36 chromosomes; (ii) 36 chromosomes",
        ],
        answerIndex: 1,
        explanation:
          "Somatic root-tip cells are **diploid ({{2n = 36}})**—in mitotic metaphase each chromosome consists of two sister chromatids joined at one centromere, which still counts as **36 chromosomes**. Pollen grains are produced by meiosis and are **haploid ({{n = 36 / 2 = 18}})**. A common student trap is doubling the count to 72 in metaphase by confusing chromatids with separate chromosomes.",
        hints: [
          "Distinguish diploid somatic cells (root tips) from haploid gametes (pollen grains).",
          "Remember that sister chromatids joined at a centromere in metaphase still count as one chromosome, so mitotic metaphase retains {{2n}} chromosomes.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A cytogeneticist compares a normal karyogram of a female chimpanzee (*Pan troglodytes*, {{2n = 48}}) with that of a normal female human (*Homo sapiens*, {{2n = 46}}). How do their autosomal pair counts compare?",
        options: [
          "Chimpanzees have 23 homologous pairs of autosomes plus XX; humans have 22 pairs of autosomes plus XX.",
          "Chimpanzees have 24 homologous pairs of autosomes plus XX; humans have 23 pairs of autosomes plus XX.",
          "Chimpanzees have 46 pairs of autosomes plus XX; humans have 44 pairs of autosomes plus XX.",
          "Chimpanzees and humans both have 22 pairs of autosomes, differing only in extra X sex chromosomes.",
        ],
        answerIndex: 0,
        explanation:
          "Subtracting the single pair of sex chromosomes (XX) leaves 46 autosomes (**23 homologous pairs**) in chimpanzees ({{2n = 48}}) versus 44 autosomes (**22 homologous pairs**) in humans ({{2n = 46}}), reflecting the ancestral end-to-end fusion of ape chromosomes 2A and 2B into human chromosome 2. A frequent exam trap is giving total chromosome pairs (24 and 23) without subtracting the sex-chromosome pair.",
        hints: [
          "First find total homologous pairs ({{2n / 2}}) for each species: 24 pairs in chimps and 23 pairs in humans.",
          "Now subtract the 1 pair of sex chromosomes (XX) to find **autosome pairs** only.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "classification-cladistics-hl",
        question:
          "Which statement identifies a core structural weakness of traditional Linnaean taxonomic ranks such as 'Class' or 'Family' compared with cladistics?",
        options: [
          "Linnaean taxonomy forbids assigning Latin binomial genus and species names to flowering plants.",
          "Linnaean taxonomy relies solely on ribosomal RNA base sequences and ignores fossil anatomy.",
          "Taxonomic ranks are arbitrary and do not reflect equal evolutionary age or genetic divergence across groups.",
          "Every Linnaean family is forced by rule to contain exactly two sister genera and one outgroup.",
        ],
        answerIndex: 2,
        explanation:
          "A fundamental flaw of traditional Linnaean ranks is their **arbitrariness**: a 'family' of birds and a 'family' of beetles do not represent comparable evolutionary ages or degrees of genetic divergence, whereas cladistics classifies organisms strictly into **monophyletic clades** defined by shared ancestry. Students sometimes wrongly think cladistics abolishes binomial names—species names remain in universal use.",
        hints: [
          "Compare what the rank 'Family' represents in birds versus in beetles in terms of divergence time.",
          "Think about the two traditional taxonomy flaws: arbitrary ranks and convergent misgrouping.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "classification-cladistics-hl",
        question:
          "Which biochemical feature is shared by domain Bacteria and domain Eukarya, yet distinguishes both from domain Archaea?",
        options: [
          "Presence of 70S cytoplasmic ribosomes without a nuclear membrane",
          "Plasma membrane phospholipids composed of ester-linked unbranched fatty acid chains",
          "Thick rigid outer cell walls cross-linked exclusively from peptidoglycan",
          "Absence of histone DNA-packaging proteins and nuclear introns across all lineages",
        ],
        answerIndex: 1,
        explanation:
          "Both **Bacteria** and **Eukarya** build plasma membranes from **ester-linked unbranched lipids**, whereas **Archaea** uniquely possess **ether-linked branched membrane lipids** (stabilising membranes in extreme heat or acidity). A classic HL trap is assuming Archaea and Eukarya must share *every* molecular trait just because they are sister domains—membrane lipid chemistry is an exception where Archaea are uniquely derived.",
        hints: [
          "Recall the Three Domains comparison table row for membrane lipid linkage.",
          "Archaea use ether-linked branched lipids; what linkage do both Bacteria and Eukarya use?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question:
          "A conserved 400 bp DNA locus is aligned across four bird species. Pairwise base differences are: Robin–Thrush = 4 bp; Robin–Finch = 11 bp; Thrush–Finch = 11 bp; and Ostrich differs from all three by 28–30 bp. Which deduction is best supported?",
        options: [
          "Ostrich and Finch form the closest sister clade because Finch sits farthest from Robin.",
          "Robin, Finch, and Ostrich form a valid monophyletic clade excluding Thrush.",
          "Thrush is the earliest outgroup because it differs equally from Finch and Ostrich.",
          "Robin and Thrush are sister taxa sharing the most recent common ancestor, while Ostrich is the outgroup.",
        ],
        answerIndex: 3,
        explanation:
          "The smallest pairwise sequence divergence (**4 bp**) unites **Robin and Thrush** as **sister taxa** sharing the most recent common ancestor. Finch diverges equally from both (11 bp) at the next deeper node, and **Ostrich** (28–30 bp from all three) branches deepest as the **outgroup**. Grouping Robin, Finch, and Ostrich without Thrush violates monophyly by omitting a descendant of their common ancestor.",
        hints: [
          "Identify which pair of birds has the fewest nucleotide differences—that pair diverged most recently.",
          "Identify which bird shows the largest sequence divergence from every other bird to locate the outgroup.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "classification-cladistics-hl",
        question:
          "Which category of biological feature provides valid evidence for defining a nested monophyletic clade in cladistics?",
        options: [
          "Analogous adaptations evolved independently under matching abiotic climates",
          "Learned foraging behaviours copied socially across unrelated predator species",
          "Shared derived characteristics (synapomorphies) inherited from the clade's most recent common ancestor",
          "Ancestral characteristics retained unchanged only by the outgroup and excluded from descendants",
        ],
        answerIndex: 2,
        explanation:
          "Clades are defined strictly by **shared derived traits (synapomorphies)**—homologous anatomical or molecular traits that arose in the clade's most recent common ancestor and were inherited by its descendants. Relying on analogous convergent traits (such as succulent spines or insect vs bird wings) is the classic trap that produces artificial polyphyletic groups.",
        hints: [
          "Recall the technical cladistic term for traits shared because they evolved in a clade's most recent common ancestor.",
          "Ask whether convergent analogous features or shared derived homologous features reveal true ancestry.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "Fossil dating shows that two turtle genera diverged 50 million years ago (Ma) and differ at 25 nucleotide sites in a conserved nuclear gene. Assuming a constant molecular clock, how many nucleotide differences are expected between two related turtle species that diverged 18 Ma ago?",
        options: [
          "9 nucleotide differences",
          "18 nucleotide differences",
          "36 nucleotide differences",
          "4.5 nucleotide differences",
        ],
        answerIndex: 0,
        explanation:
          "Calibrating from the fossil pair gives a pairwise substitution rate of {{r = 25 / 50 = 0.50}} differences per Ma. Applying {{d = r * t}} to the second pair gives {{0.50 * 18 = 9}} nucleotide differences. Answering 4.5 mistakenly halves an already pairwise rate, while 36 inverts the ratio by dividing 18 by 0.50 instead of multiplying.",
        hints: [
          "Calculate the calibrated pairwise substitution rate first: {{r = 25 / 50}} differences per Ma.",
          "Multiply the pairwise rate by 18 Ma—no extra factor of 2 is needed because both values are pairwise differences.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Which anatomical pair represents homologous modifications of the ancestral tetrapod pentadactyl forelimb?",
        options: [
          "The chitinous forewing of a dragonfly and the feathered wing of a falcon",
          "The cartilaginous pectoral fin of a shark and the muscular tentacle of a squid",
          "The sharp spines of an American desert cactus and the spines of an African euphorbia",
          "The elongated wing digits of a fruit bat and the running forelimb of a horse",
        ],
        answerIndex: 3,
        explanation:
          "Both bats and horses are tetrapod mammals that inherited the **pentadactyl forelimb skeleton** (humerus, radius/ulna, carpals, metacarpals, phalanges) from a common ancestor and modified it by divergent evolution for powered flight versus fast running. Dragonfly vs falcon wings and cactus vs euphorbia spines are classic traps illustrating **analogous** structures from convergent evolution.",
        hints: [
          "Look for two tetrapod vertebrates whose forelimbs share the same ancestral five-digit skeletal plan.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "Extinct marine reptiles called ichthyosaurs possessed streamlined fusiform bodies and dorsal fins remarkably similar to modern dolphins, even though ichthyosaurs and mammals descended separately from four-legged land ancestors. What evolutionary process explains this resemblance?",
        options: [
          "Divergent evolution modifying an ancestral aquatic mammalian dorsal fin into reptilian scales",
          "Convergent evolution shaping analogous hydrodynamic features under similar marine selection pressures",
          "Allopolyploid hybridisation combining reptile and mammal chromosome sets in ancient oceans",
          "Selective breeding by coastal predators eliminating all genetic variation in marine vertebrates",
        ],
        answerIndex: 1,
        explanation:
          "Ichthyosaurs (reptiles) and dolphins (mammals) entered the ocean independently from terrestrial ancestors lacking dorsal fins. Identical hydrodynamic drag pressures in open water selected for streamlined fusiform bodies and stabilising fins in both lineages—**convergent evolution** yielding **analogous structures**. A common student trap is assuming any similar vertebrate body shape must be homologous.",
        hints: [
          "Check whether the last common ancestor of reptiles and mammals was a streamlined marine swimmer.",
          "Independent evolution of similar adaptations in separate lineages under matching environmental pressures is convergence.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "evolution-speciation",
        question:
          "For one ancestral sexually reproducing species to split into two distinct biological species, which genetic process between its subpopulations must be interrupted first?",
        options: [
          "Gene flow between the diverging subpopulations via reproductive isolation",
          "Random base-substitution mutations occurring inside somatic body tissues",
          "Mitotic cell division maintaining diploid chromosome numbers in embryos",
          "Expression of conserved ribosomal RNA genes during protein translation",
        ],
        answerIndex: 0,
        explanation:
          "As long as subpopulations interbreed freely, **gene flow** mixes alleles between them and keeps them a single cohesive gene pool. Speciation requires **reproductive isolation** to halt gene flow first so independent mutations, genetic drift, and differential natural selection can drive the gene pools apart. Students sometimes wrongly pick stopping mutations—mutations actually provide the raw heritable variation needed for divergence.",
        hints: [
          "Ask what keeps two subpopulations genetically blended together as one species.",
          "Halting the exchange of alleles between populations is the necessary trigger for speciation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Two populations of Hawaiian *Drosophila* fruit flies inhabit the exact same rainforest valley with no physical barrier between them, yet males of each group perform distinct wing-vibration courtship dances that females of the other group refuse. Which isolating mechanism is operating?",
        options: [
          "Allopatric isolation caused by tectonic mountain uplift splitting the valley",
          "Temporal isolation caused by breeding in completely different calendar seasons",
          "Mechanical allopolyploidy caused by sudden doubling of fruit-fly chromosomes",
          "Behavioural isolation restricting mate recognition and driving sympatric divergence",
        ],
        answerIndex: 3,
        explanation:
          "Because the two fruit-fly populations coexist within the same geographic valley (sympatric) yet fail to interbreed due to incompatible courtship dances, **behavioural reproductive isolation** blocks gene flow. A frequent trap is confusing behavioural isolation (courtship songs, dances, plumage, pheromones) with temporal isolation (mating at different times of day or year).",
        hints: [
          "Notice two cues: same valley with no physical barrier (sympatric) and incompatible courtship dances.",
          "Match courtship displays and mate-choice rejection to the correct prezygotic barrier.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "evolution-speciation",
        question:
          "How does autopolyploidy differ from allopolyploidy as a mechanism of sympatric plant speciation?",
        options: [
          "Autopolyploidy produces only sterile odd-ploidy plants, whereas allopolyploidy produces only haploid spores.",
          "Autopolyploidy occurs strictly in mammals, whereas allopolyploidy occurs strictly in prokaryotic bacteria.",
          "Autopolyploidy doubles chromosomes within a single species, whereas allopolyploidy doubles the combined sets of an interspecific hybrid.",
          "Autopolyploidy requires a geographical river barrier first, whereas allopolyploidy requires temporal flowering shifts.",
        ],
        answerIndex: 2,
        explanation:
          "In **autopolyploidy**, non-disjunction doubles the chromosome complement within a **single species** ({{2n -> 4n}}). In **allopolyploidy**, two **different species** hybridise first to form an {{n_A + n_B}} hybrid whose chromosome set then doubles to {{2(n_A + n_B)}}, restoring homologous pairing. Students often confuse the prefixes: *auto-* means 'self' (one species) and *allo-* means 'other' (two different species hybridising).",
        hints: [
          "Use the Greek prefixes: *auto-* = self (one parent species) versus *allo-* = other (two distinct parent species).",
          "Compare {{2n -> 4n}} within one lineage against {{n_A + n_B -> 2(n_A + n_B)}} after hybridisation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "Which field observation best exemplifies ecosystem diversity rather than species diversity or genetic diversity?",
        options: [
          "Twelve distinct alleles for coat colour circulating within a single population of forest squirrels",
          "A coastal region encompassing coral reefs, tidal mangroves, peat swamps, and lowland dipterocarp forest",
          "Forty-five different butterfly species recorded in roughly equal numbers along one woodland transect",
          "Single nucleotide polymorphisms distinguishing northern and southern colonies of the same seabird",
        ],
        answerIndex: 1,
        explanation:
          "**Ecosystem diversity** refers to the variety of distinct habitats, biotic communities, and abiotic environments across a landscape or region (such as reefs, mangroves, peat swamps, and forests). Counting butterfly species measures **species diversity**, while allele and SNP variety within one species measures **genetic diversity**—a classic level-confusion trap.",
        hints: [
          "Recall the three nested biodiversity levels: ecosystem (habitats), species (richness/evenness), and genetic (alleles).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "After the brown tree snake (*Boiga irregularis*) was accidentally transported to the Pacific island of Guam in cargo shipments, it wiped out most native forest bird species. Which anthropogenic biodiversity driver does this case exemplify?",
        options: [
          "Marine eutrophication caused by agricultural fertiliser runoff",
          "Commercial overexploitation driven by international timber logging",
          "Ocean acidification driven by rising atmospheric carbon dioxide",
          "Invasive alien species preying on evolutionarily naive native fauna",
        ],
        answerIndex: 3,
        explanation:
          "Introduced outside its native range by human transport, the brown tree snake became a devastating **invasive alien species** on Guam, preying heavily on native island birds that lacked evolved anti-snake defences. Students sometimes mislabel any human-caused extinction as habitat loss or overexploitation, overlooking the distinct biological threat of invasive predators.",
        hints: [
          "Notice that the snake arrived accidentally via human cargo onto an island where it did not evolve.",
          "Match this to the 'I' in the HIPPO biodiversity-drivers framework.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "A rocky-shore quadrat contains 4 limpets, 4 barnacles, and 2 sea anemones ({{N = 10}}). Using {{D = (N(N - 1)) / (Σ n(n - 1))}}, what is Simpson's reciprocal diversity index to 2 decimal places?",
        options: [
          "3.46",
          "0.29",
          "2.78",
          "3.00",
        ],
        answerIndex: 0,
        explanation:
          "Total individuals {{N = 4 + 4 + 2 = 10}}, so {{N(N - 1) = 10 * 9 = 90}}. Computing {{n(n - 1)}} for each species gives {{(4 * 3) + (4 * 3) + (2 * 1) = 12 + 12 + 2 = 26}}. Dividing gives {{D = 90 / 26 = 3.4615... ≈ 3.46}}. Answering 0.29 inverts the fraction (yielding a value below 1), and 2.78 omits the {{− 1}} terms ({{100 / 36}}).",
        hints: [
          "Compute the numerator {{N(N - 1) = 10 * 9 = 90}} first.",
          "Calculate {{4 * 3}}, {{4 * 3}}, and {{2 * 1}}, sum them to get 26, and divide 90 by 26.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conservation-biodiversity",
        question:
          "Why does maintaining high genetic diversity within a wild population improve its long-term survival prospects?",
        options: [
          "It guarantees that every offspring inherits identical genotypes matched to stable past climates.",
          "It preserves a wider pool of alleles, raising the chance that some individuals resist novel pathogens or climate shifts.",
          "It prevents natural selection from acting by keeping all allele frequencies constant across generations.",
          "It converts continuous polygenic traits into discontinuous traits immune to environmental stress.",
        ],
        answerIndex: 1,
        explanation:
          "**Genetic diversity**—the variety of alleles and genotypes in a population—provides the raw heritable variation needed for **evolutionary resilience**: if a new disease emerges or temperatures rise, populations with rich allele pools are far more likely to contain resistant individuals that survive and reproduce. A common trap is thinking genetic uniformity is beneficial once a species looks well adapted to current conditions.",
        hints: [
          "Imagine a novel lethal fungus striking two forests: one clonal plantation and one genetically diverse wild population.",
          "Connect a broad allele pool to evolutionary resilience against pathogens and environmental change.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m4-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "Which group of threatened vertebrates are all classic conservation priorities under the EDGE of Existence programme because they combine deep evolutionary isolation with severe extinction risk?",
        options: [
          "Domestic horse, grey wolf, wild mustard, and cultivated rice",
          "Cane toad, brown tree snake, Japanese knotweed, and fruit fly",
          "Sunda pangolin, Chinese giant salamander, pygmy hippopotamus, and kakapo",
          "Common chimpanzee, domestic cat, bottlenose dolphin, and honeybee",
        ],
        answerIndex: 2,
        explanation:
          "The **Sunda pangolin (*Manis javanica*)**, **Chinese giant salamander**, **pygmy hippopotamus**, and **kakapo** are all flagship **EDGE** species—sitting on isolated evolutionary branches with very few close living relatives while facing high IUCN Red List extinction threat. Students sometimes confuse EDGE targets with domesticated species or invasive pests.",
        hints: [
          "Look for rare, evolutionarily unique threatened species rather than domesticated animals or invasive pests.",
        ],
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 — Cladistics, Molecular Clocks, Polyploidy & Field Diversity
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m5",
    title: "MCQ Paper 5 — Cladistics, Molecular Clocks, Polyploidy & Field Diversity",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Use the dichotomous key to identify a freshwater vertebrate with smooth moist skin, no scales, four legs, and a long tail retained throughout adulthood:\n\n1a. Scales covering body → go to 2\n1b. Smooth moist skin without scales → go to 3\n2a. Fins present; gills throughout life → *Danio*\n2b. Four clawed legs; lungs → *Lacerta*\n3a. Tail absent in adults; long hind legs for jumping → *Rana*\n3b. Tail retained in adults; elongated slender body → *Triturus*",
        options: [
          "*Lacerta*",
          "*Triturus*",
          "*Rana*",
          "*Danio*",
        ],
        answerIndex: 1,
        explanation:
          "Smooth moist skin without scales directs you from **1b to couplet 3**; retaining a long tail throughout adulthood matches **3b**, identifying the genus ***Triturus*** (newt). Selecting *Lacerta* is a common trap from looking at 'four legs' without first checking couplet 1 for scales versus moist skin.",
        hints: [
          "Always start strictly at couplet 1: does this specimen have scales or smooth moist skin?",
          "Follow 1b directly to couplet 3, then check whether adults retain a tail.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "diversity-genomes-karyograms",
        question:
          "When cytogeneticists arrange stained metaphase chromosomes into homologous pairs from Pair 1 to Pair 22 on a human karyogram, which three visual criteria do they use?",
        options: [
          "Total SNP count, ribosomal RNA sequence, and cytoplasmic ribosome mass",
          "Age of the parent, gamete motility speed, and allele dominance rank",
          "Nuclear envelope thickness, spindle fibre count, and mitochondrial copy number",
          "Decreasing chromosome size, centromere position, and stained G-banding pattern",
        ],
        answerIndex: 3,
        explanation:
          "Karyograms match and order condensed metaphase chromosomes strictly by **decreasing length (size)**, **centromere position**, and **G-banding pattern** produced by cytological staining. A common trap is confusing light-microscope karyogram features with DNA sequencing data such as SNP counts or rRNA sequences, which cannot be seen visually on a stained metaphase photograph.",
        hints: [
          "Think about physical features visible on a stained light-microscope photograph of metaphase chromosomes.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Closely related oak species (*Quercus*) occasionally cross-pollinate to produce viable, partially fertile acorns, and wild grizzly bears and polar bears have produced fertile 'grolar' bears in the Arctic. What limitation do these cases illustrate?",
        options: [
          "Ernst Mayr's biological species concept shows blurry boundaries when distinct species occasionally form fertile hybrids.",
          "Binomial nomenclature fails whenever two mammals inhabit overlapping Arctic ecosystems.",
          "Polyploidy prevents closely related bears from undergoing normal mitotic cytokinesis in winter.",
          "Horizontal gene transfer via bacterial plasmids regularly fuses separate mammalian chromosomes.",
        ],
        answerIndex: 0,
        explanation:
          "The biological species concept draws a sharp boundary around interbreeding and offspring fertility, yet nature contains real edge cases where morphologically and ecologically distinct species (like *Quercus* oaks or grizzly/polar bears) occasionally produce viable or partially fertile hybrids. Students sometimes wrongly assume *every* interspecific hybrid is automatically 100% sterile like a mule.",
        hints: [
          "Recall the four textbook limitations of the biological species concept.",
          "Ask what happens to the 'cannot interbreed to produce fertile offspring' rule when grolar bears prove fertile.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Why is environmental DNA (eDNA) sampling especially valuable when conservation biologists survey a muddy rainforest river for a critically endangered nocturnal amphibian?",
        options: [
          "It replaces the need for reference sequence databases by reconstructing complete metaphase karyograms from mud.",
          "It boosts the amphibian's reproductive rate by adding dissolved DNA nucleotides into river food webs.",
          "It detects shed skin cells, mucus, or faeces non-invasively without capturing or disturbing rare individuals.",
          "It isolates living gametes from filtered river water for immediate ex-situ captive breeding in zoos.",
        ],
        answerIndex: 2,
        explanation:
          "Organisms continuously shed trace DNA via skin cells, mucus, scales, faeces, and pollen into water, soil, or air; filtering and sequencing **eDNA** allows ecologists to detect elusive, nocturnal, or invasive species **non-invasively** without trapping a single animal. A common trap is assuming eDNA yields living cells or intact karyograms—it recovers only degraded trace DNA fragments matched against reference libraries.",
        hints: [
          "Think about how organisms leave genetic traces in stream water without ever being netted or handled.",
          "Focus on non-invasive detection of rare or nocturnal organisms.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Human chromosome 2 carries a vestigial inactivated second centromere alongside its single functional centromere. Why was silencing one centromere essential after ancestral ape chromosomes 2A and 2B fused end-to-end?",
        options: [
          "Having two active centromeres prevents DNA polymerase from replicating telomeric TTAGGG repeats.",
          "Inactivating one centromere doubles the diploid chromosome count back from 46 to 48 in somatic cells.",
          "Silencing the second centromere converts linear eukaryotic DNA into a circular prokaryotic plasmid.",
          "Two active centromeres on one chromosome risk being pulled to opposite spindle poles and snapping during division.",
        ],
        answerIndex: 3,
        explanation:
          "During mitosis and meiosis, spindle microtubules attach to active centromeres to pull sister chromatids or homologues to opposite poles. A dicentric chromosome with **two active centromeres** can be tugged in opposite directions simultaneously and break; **inactivating one centromere** stabilised chromosome 2 for faithful segregation. Students often overlook the mechanical spindle-attachment role of centromeres when recalling the chromosome 2 fusion evidence.",
        hints: [
          "Recall what cellular structure attaches to a centromere during metaphase and anaphase.",
          "Picture spindle fibres from left and right poles pulling simultaneously on two active centromeres along the same chromosome.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question:
          "Microbiologists isolate a single-celled extremophile from a deep-sea hydrothermal vent. It lacks a nuclear membrane, has 70S ribosomes, packages DNA with histones, lacks peptidoglycan in its cell wall, and has ether-linked branched membrane lipids. To which domain does it belong?",
        options: [
          "Bacteria",
          "Archaea",
          "Eukarya",
          "Protista",
        ],
        answerIndex: 1,
        explanation:
          "Absence of a nucleus and presence of **70S ribosomes** show it is prokaryotic (ruling out Eukarya), while **lack of peptidoglycan**, **ether-linked branched membrane lipids**, and presence of **histones** are diagnostic of domain **Archaea**. A classic student trap is assigning any non-nucleated single-celled microbe automatically to Bacteria without checking wall and membrane chemistry.",
        hints: [
          "Check prokaryotic vs eukaryotic traits first (no nucleus, 70S ribosomes).",
          "Next separate Bacteria from Archaea using peptidoglycan, histones, and ether-linked branched lipids.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "classification-cladistics-hl",
        question:
          "A fully resolved, bifurcating cladogram displays 7 internal branching nodes between its root and tips. How many terminal taxa sit at its tips, and what does each internal node represent?",
        options: [
          "6 terminal taxa; each internal node represents a living intermediate species still found today",
          "7 terminal taxa; each internal node represents an arbitrary Linnaean taxonomic family rank",
          "8 terminal taxa; each internal node represents a speciation event and most recent common ancestor",
          "14 terminal taxa; each internal node represents two unrelated species converging on one trait",
        ],
        answerIndex: 2,
        explanation:
          "Rearranging {{nodes = k - 1}} gives {{k = 7 + 1 = 8}} terminal taxa at the tips, and each internal branching node represents a **speciation event** and the **hypothetical most recent common ancestor (MRCA)** of all lineages emerging above it. Students often subtract 1 in the wrong direction (getting 6) or mistake internal nodes for extant living species.",
        hints: [
          "Invert the bifurcating cladogram relation {{nodes = k - 1}} to solve for terminal taxa {{k}} when {{nodes = 7}}.",
          "Recall what biological event and ancestor each branching point on a cladogram depicts.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        diagram: `<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rooted vertebrate cladogram with five taxa: Lamprey, Trout, Salamander, Crocodile, and Eagle showing derived traits Jaws, Four limbs, Amniotic egg, and Feathers">
  <rect x="0" y="0" width="380" height="185" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <line x1="52" y1="170" x2="52" y2="148" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="52" y1="148" x2="40" y2="42" stroke="#475569" stroke-width="2"/>
  <line x1="52" y1="148" x2="124" y2="122" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="124" y1="122" x2="112" y2="42" stroke="#0f172a" stroke-width="2"/>
  <line x1="124" y1="122" x2="198" y2="96" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="198" y1="96" x2="190" y2="42" stroke="#0f172a" stroke-width="2"/>
  <line x1="198" y1="96" x2="286" y2="70" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="286" y1="70" x2="266" y2="42" stroke="#0f172a" stroke-width="2"/>
  <line x1="286" y1="70" x2="338" y2="42" stroke="#0f172a" stroke-width="2"/>
  <circle cx="52" cy="148" r="4" fill="#2563eb"/>
  <circle cx="124" cy="122" r="4" fill="#2563eb"/>
  <circle cx="198" cy="96" r="4" fill="#2563eb"/>
  <circle cx="286" cy="70" r="4" fill="#059669"/>
  <line x1="84" y1="130" x2="92" y2="140" stroke="#dc2626" stroke-width="2.4"/>
  <text x="95" y="148" font-size="9.5" font-weight="700" fill="#b91c1c">Jaws</text>
  <line x1="157" y1="104" x2="165" y2="114" stroke="#dc2626" stroke-width="2.4"/>
  <text x="167" y="122" font-size="9.5" font-weight="700" fill="#b91c1c">Four limbs</text>
  <line x1="238" y1="78" x2="246" y2="88" stroke="#dc2626" stroke-width="2.4"/>
  <text x="249" y="96" font-size="9.5" font-weight="700" fill="#b91c1c">Amniotic egg</text>
  <line x1="308" y1="53" x2="318" y2="60" stroke="#dc2626" stroke-width="2.4"/>
  <text x="319" y="69" font-size="9.5" font-weight="700" fill="#b91c1c">Feathers</text>
  <text x="40" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Lamprey</text>
  <text x="112" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Trout</text>
  <text x="190" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Salamander</text>
  <text x="266" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Crocodile</text>
  <text x="338" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Eagle</text>
</svg>`,
        question:
          "Using the one-snip test on the rooted vertebrate cladogram shown, which subset of taxa forms a valid monophyletic clade?",
        options: [
          "Crocodile and Eagle together",
          "Salamander and Crocodile without Eagle",
          "Lamprey and Trout without tetrapods",
          "Trout, Salamander, and Crocodile without Eagle",
        ],
        answerIndex: 0,
        explanation:
          "Cutting the single branch directly beneath the green node (after the amniotic egg synapomorphy) removes **Crocodile and Eagle** and leaves zero descendants behind, passing the **one-snip test** for a true monophyletic clade. Every other grouping omits at least one descendant (such as Eagle or tetrapods), making them invalid **paraphyletic** groupings—the #1 cladogram exam trap.",
        hints: [
          "Apply the 'one-snip test': make a single cut on one branch and take EVERY taxon above that cut.",
          "Check whether excluding Eagle leaves a descendant behind whenever Crocodile is included.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "In a seabird clade, cytochrome *c* accumulates neutral substitutions at **0.15 substitutions per lineage per million years**. Radiometrically dated fossils place the split between two penguin lineages at 20 million years ago. How many pairwise amino-acid differences are expected between the two living penguin species?",
        options: [
          "3 amino-acid differences",
          "6 amino-acid differences",
          "12 amino-acid differences",
          "1.5 amino-acid differences",
        ],
        answerIndex: 1,
        explanation:
          "Because neutral substitutions accumulate independently along **both** diverging penguin lineages simultaneously for 20 Ma, apply {{d = 2 r_L t = 2 * 0.15 * 20 = 6}} pairwise amino-acid differences. Answering 3 is the classic molecular-clock trap of multiplying {{0.15 * 20}} for only a single branch while forgetting the second diverging lineage.",
        hints: [
          "Read the rate carefully: 0.15 substitutions **per lineage** per million years.",
          "Use {{d = 2 r_L t}} because each of the two penguin lineages evolves independently for 20 Ma.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        question:
          "Why were 16S and 18S ribosomal RNA (rRNA) genes uniquely suitable for Carl Woese's reconstruction of the universal three-domain tree of life?",
        options: [
          "rRNA genes exist only in extremophile prokaryotes and never occur in eukaryotic cytoplasm.",
          "rRNA genes mutate faster than any non-coding intron, magnifying differences between siblings.",
          "rRNA genes transfer freely on plasmids between unrelated kingdoms every cell cycle.",
          "Every cellular organism produces ribosomes, and rRNA mutates very slowly, preserving deep evolutionary signals.",
        ],
        answerIndex: 3,
        explanation:
          "To compare Bacteria, Archaea, and Eukarya across billions of years, a molecular marker must be **universally homologous** (every cellular organism builds ribosomes) and **extremely slow-evolving** so ancient divergences are not erased by repeated back-mutations. Students often assume fast-mutating genes work better for ancient trees, but fast genes saturate rapidly over billion-year timescales.",
        hints: [
          "Ask two questions: which cellular machine is shared by EVERY bacterium, archaeon, and eukaryote, and how fast should its gene mutate over billions of years?",
          "Slow mutation rates prevent ancient phylogenetic signals from becoming randomised by repeated mutations at the same site.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "How does the domestication of grey wolves into hundreds of starkly different dog breeds (from Chihuahuas to Great Danes) serve as evidence for evolution?",
        options: [
          "It proves that deliberate selection on heritable variation can drive rapid, large-scale phenotypic change across generations.",
          "It proves that acquired muscle injuries during a dog's lifetime are copied directly into gametes.",
          "It shows that every dog breed arose from a separate wild mammal family via convergent evolution.",
          "It demonstrates that natural selection cannot act on populations unless humans isolate breeding pairs.",
        ],
        answerIndex: 0,
        explanation:
          "Domesticated dogs are a classic demonstration of **selective breeding (artificial selection)**: choosing parents with desired heritable traits over successive generations reshapes body size, skull shape, and coat traits dramatically from one ancestral grey-wolf gene pool, proving how powerfully selection modifies populations. A common trap is misinterpreting artificial selection as showing acquired traits are inherited.",
        hints: [
          "Link human-directed selective breeding to Darwin's mechanism of selection acting on heritable variation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "A volcanic eruption lays down a broad, impassable basalt lava field splitting a forest squirrel population in two. After 500,000 years of independent divergence, squirrels from opposite sides rarely mate when reunited and any hybrids are sterile. What has occurred?",
        options: [
          "Sympatric speciation driven by temporal shifts in seasonal forest flowering",
          "Convergent evolution fusing two unrelated rodent genera into one gene pool",
          "Allopatric speciation following geographical isolation, halted gene flow, and reproductive isolation",
          "Autopolyploid speciation doubling diploid chromosome counts within a single winter generation",
        ],
        answerIndex: 2,
        explanation:
          "The impassable lava field created **geographical isolation** that stopped **gene flow**; independent mutations, genetic drift, and differential selection diverged both gene pools until **reproductive isolation** was established—completing **allopatric speciation**. Confusing physical-barrier speciation with sympatric speciation (which occurs without a physical wall) is a frequent exam mistake.",
        hints: [
          "Identify the initial trigger: an impassable physical lava plain separating the two subpopulations.",
          "Physical barrier + halted gene flow + sterile hybrids upon reunion = allopatric speciation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "evolution-speciation",
        question:
          "Two diploid knotweed species (*Fallopia*) hybridised and underwent spontaneous genome doubling to produce a fertile allotetraploid with somatic chromosome count {{4n = 44}}. If one ancestral diploid parent had {{2n = 20}}, what was the diploid somatic count ({{2n}}) of the second ancestral parent species?",
        options: [
          "12 chromosomes",
          "24 chromosomes",
          "34 chromosomes",
          "64 chromosomes",
        ],
        answerIndex: 1,
        explanation:
          "For a fertile allotetraploid, somatic count equals {{2(n_A + n_B) = 44}}, so the pre-doubling sterile F₁ hybrid had {{n_A + n_B = 22}} chromosomes. Since Parent A ({{2n = 20}}) contributed a haploid gamete of {{n_A = 10}}, Parent B contributed {{n_B = 22 - 10 = 12}}, giving Parent B a diploid count of {{2n_B = 2 * 12 = 24}} chromosomes. Choosing 12 is the common trap of stopping at Parent B's haploid gamete count instead of doubling back to {{2n}}.",
        hints: [
          "Halve the allotetraploid count ({{44 / 2 = 22}}) to find the sterile F₁ hybrid count {{n_A + n_B}}.",
          "Subtract Parent A's haploid gamete ({{20 / 2 = 10}}) to get {{n_B}}, then double {{n_B}} to find Parent B's diploid count.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Which evolutionary scenario provides the clearest illustration of adaptive radiation?",
        options: [
          "One ancestral mainland finch colonising the Galápagos archipelago and diversifying rapidly into over 14 species with specialised beaks",
          "Sharks, extinct ichthyosaurs, and modern dolphins independently evolving streamlined bodies in open oceans",
          "Domestic farmers breeding wild mustard (*Brassica oleracea*) into kale, broccoli, and cauliflower",
          "North American cacti and African euphorbias independently evolving succulent stems and spines in deserts",
        ],
        answerIndex: 0,
        explanation:
          "**Adaptive radiation** is the rapid divergent evolution of **one common ancestral lineage** into many specialised descendant species exploiting vacant ecological niches—classically exemplified by **Darwin's finches** on the Galápagos Islands. Students frequently confuse adaptive radiation (one ancestor radiating into many niches) with convergent evolution (unrelated ancestors like sharks/dolphins or cacti/euphorbias evolving similar forms).",
        hints: [
          "Look for ONE single ancestral species splitting rapidly into MANY ecologically specialised descendant species.",
          "Eliminate examples of unrelated lineages evolving similar traits (convergent evolution) or human-directed selective breeding.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "Why is an interspecific F₁ plant hybrid carrying {{n_A + n_B}} chromosomes normally sterile before spontaneous genome doubling occurs?",
        options: [
          "Its cells cannot perform mitotic cell division, preventing roots and flowers from ever growing.",
          "Its chloroplast DNA destroys all nuclear histones during pollen-tube germination.",
          "It produces exclusively diploid gametes that fertilise only prokaryotic soil bacteria.",
          "Its chromosomes from species A and species B lack homologous partners needed to synapse properly in meiosis I.",
        ],
        answerIndex: 3,
        explanation:
          "Because the F₁ hybrid inherits one non-matching haploid set from Species A and one from Species B, its chromosomes **lack homologous partners** for pairing (synapsis) in prophase I of meiosis, leading to chaotic segregation and non-viable gametes. Spontaneous genome doubling supplies an exact homologue for every chromosome, restoring fertility. A common trap is thinking sterile hybrids cannot perform *mitosis*—mitosis works normally, which is why hybrids like mules or F₁ plants grow into healthy adults.",
        hints: [
          "Distinguish somatic growth (mitosis, which succeeds) from gamete production (meiosis I, which requires homologous pairing).",
          "What must every chromosome find during prophase I of meiosis to segregate evenly?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "Which geological event represents one of the five natural mass extinctions recorded in Earth's fossil record prior to the current anthropogenic biodiversity crisis?",
        options: [
          "The twentieth-century clearance of Southeast Asian dipterocarp forests for oil palm",
          "The nineteenth-century overexploitation of the Caribbean monk seal across coastal reefs",
          "The End-Cretaceous asteroid impact approximately 66 million years ago",
          "The twentieth-century accidental transport of brown tree snakes to Guam",
        ],
        answerIndex: 2,
        explanation:
          "The **End-Cretaceous asteroid impact (~66 Ma ago)** is the most recent of Earth's **five natural mass extinctions**, after which biodiversity took millions of years to recover. Forest clearance, monk seal hunting, and Guam's snake invasion are all recent **anthropogenic** biodiversity losses contributing to the modern sixth crisis rather than ancient natural mass extinctions.",
        hints: [
          "Distinguish ancient natural mass extinctions (millions of years before humans) from recent human-driven losses.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conservation-biodiversity",
        question:
          "The Caribbean monk seal (*Neomonachus tropicalis*) was driven to complete extinction after centuries of intense unregulated hunting for oil and repeated disturbance of its coastal breeding colonies. Which primary HIPPO driver caused this loss?",
        options: [
          "Overexploitation compounded by human disturbance of breeding habitats",
          "Invasive marine alien plants displacing open-ocean fish stocks",
          "Ex-situ captive breeding studbooks causing chromosomal non-disjunction",
          "Anthropogenic eutrophication turning Caribbean reefs into freshwater lakes",
        ],
        answerIndex: 0,
        explanation:
          "Harvesting wild seals far faster than populations could reproduce—combined with repeated human disturbance at breeding beaches—represents **overexploitation** (the 'O' in HIPPO). Students sometimes lump every extinct species into climate change or invasive species without matching the documented historical cause of *Neomonachus tropicalis*'s demise.",
        hints: [
          "Notice the primary direct cause stated: centuries of intense unregulated hunting for oil.",
          "Match unsustainable harvesting/hunting to its category in the HIPPO biodiversity-threats framework.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "During a kelp-forest transect, marine biologists tally 5 sea urchins, 4 sea stars, 2 abalone, and 1 kelp crab ({{N = 12}}). What is Simpson's reciprocal diversity index {{D}} for this benthic sample to 2 decimal places?",
        options: [
          "0.26",
          "3.13",
          "4.00",
          "3.88",
        ],
        answerIndex: 3,
        explanation:
          "Total individuals {{N = 5 + 4 + 2 + 1 = 12}}, giving {{N(N - 1) = 12 * 11 = 132}}. Summing {{n(n - 1)}} gives {{(5 * 4) + (4 * 3) + (2 * 1) + (1 * 0) = 20 + 12 + 2 + 0 = 34}}. Therefore {{D = 132 / 34 = 3.882... ≈ 3.88}}. Getting 0.26 inverts the fraction ({{34 / 132}}), while 3.13 omits the {{− 1}} terms ({{144 / 46}}).",
        hints: [
          "Calculate the numerator {{N(N - 1) = 12 * 11 = 132}} first.",
          "Remember that for the single kelp crab ({{n = 1}}), {{1 * (1 - 1) = 0}}; sum {{20 + 12 + 2 + 0 = 34}} and divide 132 by 34.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "conservation-biodiversity",
        question:
          "Severe marine heatwaves driven by climate change bleach a diverse coral reef, killing most heat-sensitive coral species while leaving a single heat-tolerant species dominating the surviving cover. How will Simpson's reciprocal diversity index {{D}} change?",
        options: [
          "{{D}} will increase sharply because surviving corals experience less interspecific competition.",
          "{{D}} will drop below 0 because coral species richness has declined significantly.",
          "{{D}} will drop sharply toward 1 as both species richness and species evenness collapse.",
          "{{D}} will remain completely unchanged as long as the same quadrat frame area is surveyed.",
        ],
        answerIndex: 2,
        explanation:
          "Losing heat-sensitive species lowers **species richness**, and dominance by one tolerant survivor lowers **species evenness**—both effects inflate {{Σ n(n - 1)}} relative to {{N(N - 1)}}, driving Simpson's reciprocal index **down toward its minimum value of 1**. A frequent exam error is predicting that {{D}} falls to 0 or negative values; the reciprocal index can never fall below 1.",
        hints: [
          "Recall how {{D}} responds when species richness falls and one tolerant species dominates.",
          "Remember the mathematical minimum value of Simpson's reciprocal index ({{D = 1}} for a monoculture).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        question:
          "Which major limitation frequently reduces the survival of endangered mammals raised for multiple generations in ex-situ zoo enclosures when conservationists attempt to reintroduce them into wild reserves?",
        options: [
          "Zoo animals spontaneously undergo polyploid genome doubling that blocks wild mating.",
          "Captive-bred animals often lose natural foraging and predator-avoidance behaviours and suffer reduced genetic diversity.",
          "Animals raised inside zoos can no longer digest natural plant or prey proteins once outdoors.",
          "Ex-situ zoo enclosures always contain higher predator densities than intact tropical national parks.",
        ],
        answerIndex: 1,
        explanation:
          "While ex-situ captive breeding provides a vital emergency buffer against extinction, multi-generation zoo animals frequently experience **genetic bottlenecks/inbreeding** and **loss of learned wild foraging and predator-avoidance behaviours**, lowering survival after release. Students sometimes overestimate zoos as a perfect substitute for wild reserves without accounting for behavioural and genetic erosion in captivity.",
        hints: [
          "Think about essential wild survival skills that animals never practise when fed safely inside zoo enclosures.",
          "Also consider the genetic consequence of breeding from small captive founder groups.",
        ],
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 — IB Paper 1A Challenge & Cross-Topic Synthesis (SL & HL)
  // =========================================================================
  {
    id: "a3-a4-unity-organisms-ecosystems-m6",
    title: "MCQ Paper 6 — IB Paper 1A Challenge & Cross-Topic Synthesis",
    questions: [
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "A prenatal karyogram prepared from chorionic villus sampling displays 22 normal homologous pairs of autosomes alongside two identical large sex chromosomes. Which clinical deduction is accurate?",
        options: [
          "The fetus has 47 chromosomes with trisomy 21 and is biologically male (XY).",
          "The fetus has 46 chromosomes with chromosomal fusion and is biologically male (XY).",
          "The fetus has 45 chromosomes lacking one autosome and is biologically female (XX).",
          "The fetus has a normal diploid karyotype of 46 chromosomes and is biologically female (XX).",
        ],
        answerIndex: 3,
        explanation:
          "Counting gives 22 normal autosomal pairs (44 chromosomes) plus two identical large X chromosomes (**XX**) = **46 chromosomes**, representing a **normal diploid female karyotype**. A common exam trap is reflexively diagnosing trisomy 21 whenever a karyogram question appears without actually counting the 22 autosomal pairs and checking for a third chromosome at pair 21.",
        hints: [
          "Count carefully: 22 normal autosomal pairs (44) + 2 sex chromosomes = total chromosome count.",
          "Two matching large sex chromosomes represent XX (female), whereas one large and one small represent XY (male).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Two unrelated humans share the exact same gene loci across all 23 chromosome pairs yet differ in blood-group antigens, hair curliness, and enzyme variants. What molecular differences explain this intraspecific diversity?",
        options: [
          "Different numbers of homologous chromosome pairs inherited from distinct ancestral domains",
          "Different alleles and millions of single nucleotide polymorphisms (SNPs) at matching DNA positions",
          "Spontaneous whole-genome allopolyploidy occurring inside human somatic cells after birth",
          "Complete replacement of nuclear chromosomes with circular prokaryotic bacterial plasmids",
        ],
        answerIndex: 1,
        explanation:
          "Within any eukaryotic species, individuals show genomic unity (same genes at the same chromosomal loci) alongside genomic diversity driven by **different alleles** and millions of **single nucleotide polymorphisms (SNPs)**—single-base differences at specific positions in the genome. A common student misconception is thinking different people carry completely different sets of genes rather than sequence variants at shared loci.",
        hints: [
          "Recall the two molecular sources of genomic diversity across individuals who share the same gene loci.",
          "Think of variant versions of genes plus single-base DNA differences spread throughout the genome.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "During spermatogenesis in a healthy human male, homologous chromosome pair 21 undergoes non-disjunction in meiosis I, and one resulting {{n + 1}} sperm fertilises a normal haploid ovum. What is the chromosome complement of the resulting zygote?",
        options: [
          "46 chromosomes total, because the ovum automatically discards its own copy of chromosome 21",
          "49 chromosomes total, because three extra copies of chromosome 21 are added onto 46 chromosomes",
          "47 chromosomes total ({{2n + 1}}), with three copies of chromosome 21 plus 21 normal autosomal pairs and sex chromosomes",
          "48 chromosomes total, because non-disjunction in meiosis I doubles both chromosome 21 and the sex chromosomes",
        ],
        answerIndex: 2,
        explanation:
          "The abnormal sperm carries {{n + 1 = 24}} chromosomes (including two copies of chromosome 21), and the normal ovum carries {{n = 23}} chromosomes (including one copy of chromosome 21). Fertilisation yields {{24 + 23 = 47}} chromosomes (**trisomy 21**). A classic IB exam mistake is adding 3 to 46 to get 49 chromosomes, forgetting that trisomy replaces a *pair* of 2 with a *triplet* of 3.",
        hints: [
          "Add the chromosome count of an {{n + 1}} sperm (24) and a normal {{n}} ovum (23).",
          "Check the formula for trisomy: {{2n + 1}}, NOT {{2n + 3}}!",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Two populations of Southeast Asian rainforest tree frogs appear virtually identical in body dimensions, colour pattern, and skeletal anatomy, yet sequencing their mitochondrial *COI* barcode shows 11% divergence between populations compared with <0.5% variation within each population. What have taxonomists uncovered?",
        options: [
          "Two genetically distinct cryptic species that morphological dichotomous keys failed to distinguish",
          "Two age stages of a single biological species undergoing continuous polygenic growth",
          "Horizontal gene transfer moving amphibian *COI* genes into tropical canopy trees",
          "Evidence that mitochondrial *COI* cannot be used for DNA barcoding in terrestrial vertebrates",
        ],
        answerIndex: 0,
        explanation:
          "Organisms that look morphologically indistinguishable yet show deep genetic divergence in a standardised DNA barcode like ***COI*** are **cryptic species**—a major discovery enabled by DNA barcoding where traditional morphological keys fall short. Students sometimes mistake large inter-population *COI* divergence for normal intraspecific SNP variation, overlooking the >20-fold gap between 11% divergence and <0.5% within-group variation.",
        hints: [
          "Compare the huge genetic gap between populations (11%) with tiny variation within either population (<0.5%).",
          "Recall the exact HL term for genetically separate species that look physically identical.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "diversity-genomes-karyograms",
        question:
          "Which combined set of cytogenetic markers on human chromosome 2 confirms its origin from the end-to-end fusion of ancestral great-ape chromosomes 2A and 2B?",
        options: [
          "Absence of all terminal telomeres, presence of circular bacterial origins, and ester-linked lipids",
          "Matching G-banding along arms 2p/2q, internal head-to-head TTAGGG telomere repeats at 2q13, and an inactivated second centromere",
          "Three identical copies of chromosome 2 in every somatic cell paired with loss of the Y chromosome",
          "Complete absence of protein-coding loci along arm 2q paired with 70S mitochondrial ribosome genes",
        ],
        answerIndex: 1,
        explanation:
          "Three independent cytogenetic signatures confirm the fusion of ancestral ape chromosomes 2A and 2B into **human chromosome 2**: (1) corresponding **G-banding patterns** along arms 2p and 2q, (2) **vestigial internal telomere repeats** (head-to-head TTAGGG) at band **2q13**, and (3) a **second inactivated centromere**. A common trap is confusing human chromosome 2 fusion (2n = 46 vs 48) with trisomy 21 (three copies of chromosome 21).",
        hints: [
          "Recall all three lines of molecular cytogenetic evidence for the 2A + 2B fusion.",
          "Think of G-banding alignment, internal TTAGGG repeats at 2q13, and what happened to the extra centromere.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "classification-cladistics-hl",
        question:
          "Why do cladists reject the informal term 'Prokaryota' (grouping Bacteria and Archaea together while excluding Eukarya) as a valid clade?",
        options: [
          "Bacteria and Archaea are multicellular eukaryotes whose nuclei dissolve only during staining.",
          "Bacteria and Archaea both contain 80S ribosomes and chitin cell walls identical to fungi.",
          "Prokaryotes never undergo mutation, so molecular phylogenies cannot map them onto cladograms.",
          "Archaea share a more recent common ancestor with Eukarya than with Bacteria, making 'Prokaryota' paraphyletic.",
        ],
        answerIndex: 3,
        explanation:
          "On Carl Woese's rRNA tree of life, Bacteria diverged first while **Archaea and Eukarya** form sister domains sharing a more recent common ancestor. Therefore any ancestral lineage of both Bacteria and Archaea is *also* the ancestor of Eukarya; excluding Eukarya leaves 'Prokaryota' as a **paraphyletic grade**, not a monophyletic clade. The widespread misconception is assuming shared lack of a nucleus makes Bacteria and Archaea closest relatives.",
        hints: [
          "Trace the common ancestor of Bacteria and Archaea on the three-domain cladogram: which third domain also descends from it?",
          "A group containing a common ancestor plus only SOME of its descendants is paraphyletic, not a clade.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "classification-cladistics-hl",
        question:
          "Chloroplast DNA sequencing (*rbcL*, *ndhF*, *rps2*) showed that foxgloves (*Digitalis*) and snapdragons (*Antirrhinum*) did not share a single exclusive common ancestor with other genera placed in the traditional figwort family (*Scrophulariaceae*), leading taxonomists to move them into Plantaginaceae. What type of invalid taxonomic group was the old *Scrophulariaceae*?",
        options: [
          "A polyphyletic group uniting distantly related lineages that evolved similar analogous flowers convergently",
          "A monophyletic clade defined accurately by homologous chloroplast sequences and one shared ancestor",
          "An outgroup placed deliberately at the root of the angiosperm tree to calibrate molecular clocks",
          "A single biological species split temporarily into two continents by Pleistocene glaciation",
        ],
        answerIndex: 0,
        explanation:
          "When unrelated lineages evolve superficially similar structures independently (convergent evolution of tubular flowers suited to bee pollinators) and are mistakenly lumped into one family, the resulting artificial assemblage is **polyphyletic**. Students often confuse **polyphyletic** (combining convergent unrelated lineages without their deeper shared ancestor, like old *Scrophulariaceae*) with **paraphyletic** (omitting a descendant branch, like traditional *Reptilia* excluding birds).",
        hints: [
          "Distinguish carefully between monophyletic (valid clade), paraphyletic (leaves out a descendant), and polyphyletic (lumps convergent unrelated groups).",
          "Shared pollinator pressures shaped similar analogous flower shapes in distantly related plant lineages.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "classification-cladistics-hl",
        question:
          "Radiometrically dated fossils show that two primate genera diverged 16 million years ago (Ma). Across an aligned 2,000-base-pair neutral intron, the two living species now differ at 32 base positions. Calculate the **per-lineage** substitution rate for this intron.",
        options: [
          "2.0 substitutions per lineage per million years",
          "4.0 substitutions per lineage per million years",
          "1.0 substitution per lineage per million years",
          "0.5 substitutions per lineage per million years",
        ],
        answerIndex: 2,
        explanation:
          "First compute the pairwise divergence rate: {{r = 32 / 16 = 2.0}} substitutions per Ma. Because both diverging branches evolved simultaneously for 16 Ma (32 Ma of combined branch time), halve the pairwise rate to obtain the **per-lineage** rate: {{r_L = 2.0 / 2 = 1.0}} substitution per lineage per Ma. Reporting 2.0 forgets to divide by 2 for the two independent lineages, while 4.0 multiplies by 2 in the wrong direction.",
        hints: [
          "First find the pairwise divergence rate by dividing 32 differences by 16 Ma.",
          "Remember {{d = 2 r_L t}}: rearrange to {{r_L = d / (2t)}} because mutations accumulate along two separate lineages simultaneously.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "classification-cladistics-hl",
        question:
          "Why can a molecular clock built from a fast-mutating non-coding DNA region seriously underestimate divergence times between lineages that split more than one billion years ago?",
        options: [
          "Non-coding DNA never undergoes random base substitutions once two lineages become reproductively isolated.",
          "Radiometric dating of ancient rocks automatically doubles every estimated genetic distance.",
          "Fast-mutating regions switch from ester-linked to ether-linked sugar-phosphate backbones over deep time.",
          "Repeated mutations and back-mutations at the same nucleotide sites ('saturation') mask earlier differences.",
        ],
        answerIndex: 3,
        explanation:
          "Over very deep evolutionary timescales, a fast-evolving locus suffers **mutational saturation**: the same nucleotide position mutates repeatedly (or reverts back to its ancestral base), so observed sequence differences plateau and **underestimate** the true number of substitutions and divergence time—which is why slow-evolving 16S/18S rRNA is required for deep domain trees. A common trap is thinking fast-mutating genes always give higher precision regardless of timescale.",
        hints: [
          "Think about what happens when one nucleotide position (only 4 possible bases: A, T, C, G) mutates multiple times over a billion years.",
          "If a site changes from A → G → A, how many differences appear in the modern alignment?",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "classification-cladistics-hl",
        question:
          "Which complete combination of cellular characteristics accurately describes organisms belonging to domain Eukarya?",
        options: [
          "No nuclear membrane, 70S cytoplasmic ribosomes, peptidoglycan cell wall, and ester-linked lipids",
          "Nuclear membrane and organelles, 80S cytoplasmic ribosomes, ester-linked unbranched lipids, and histones",
          "Nuclear membrane and organelles, 70S cytoplasmic ribosomes, ether-linked branched lipids, and no introns",
          "No nuclear membrane, 80S cytoplasmic ribosomes, cellulose cell wall, and ether-linked branched lipids",
        ],
        answerIndex: 1,
        explanation:
          "Domain **Eukarya** is characterised by a **nuclear membrane and membrane-bound organelles**, **80S cytoplasmic ribosomes**, **ester-linked unbranched membrane lipids**, **histones and introns**, and absence of peptidoglycan (cell walls use cellulose or chitin when present). Mixing up eukaryotic 80S ribosomes with prokaryotic 70S ribosomes or assigning archaeal ether-linked lipids to Eukarya are frequent exam traps.",
        hints: [
          "Check each row of the Three Domains table for Eukarya: nucleus, ribosome size (70S vs 80S), membrane linkage, and histones.",
          "Remember that Eukarya share ester-linked unbranched membrane lipids with Bacteria, not ether-linked lipids with Archaea.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-speciation",
        question:
          "Which distinction accurately separates natural selection from selective breeding (artificial selection)?",
        options: [
          "Natural selection changes allele frequencies in populations, whereas selective breeding never alters DNA alleles.",
          "Natural selection acts only on continuous plant traits, whereas selective breeding acts only on animal behaviour.",
          "In natural selection, environmental survival and reproduction choose advantageous alleles, whereas in selective breeding humans choose breeding parents.",
          "In natural selection, speciation always happens in one generation, whereas selective breeding takes millions of years.",
        ],
        answerIndex: 2,
        explanation:
          "Both natural selection and selective breeding act on **heritable variation** and shift **allele frequencies** across generations; the fundamental difference is the **selective agent**—abiotic and biotic environmental survival/reproductive pressures in natural selection versus deliberate **human choice of parent organisms** in selective breeding. Students sometimes wrongly claim selective breeding does not change allele frequencies.",
        hints: [
          "Identify what the two processes share (heritable variation + shifting allele frequencies) versus who/what picks the parents.",
          "Contrast environmental fitness pressures with deliberate human breeding choices.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-speciation",
        question:
          "Even though the streamlined bodies and dorsal fins of sharks, extinct ichthyosaurs, and dolphins are analogous rather than homologous, why do they still provide strong evidence for evolution by natural selection?",
        options: [
          "Independent emergence of similar hydrodynamic adaptations shows that similar environmental selection pressures predictably favour advantageous heritable traits.",
          "Matching body shapes prove that sharks, reptiles, and marine mammals belong to one single monophyletic cladistic family.",
          "Identical aquatic habitats directly rewrite somatic muscle proteins and copy those acquired proteins into eggs and sperm.",
          "Marine vertebrates exchange dorsal-fin chromosomes horizontally whenever they hunt in the same ocean currents.",
        ],
        answerIndex: 0,
        explanation:
          "Convergent evolution demonstrates the predictive power of **natural selection**: when distantly related lineages independently invade fast-swimming open-water niches, identical hydrodynamic drag forces select repeatedly for streamlined fusiform bodies and stabilising fins. A common trap is assuming convergent evolution proves close shared ancestry—in fact it proves shared *selection pressures*, NOT close evolutionary relatedness.",
        hints: [
          "Ask what convergent evolution reveals about how environmental selection pressures shape adaptations across unrelated lineages.",
          "Avoid confusing evidence for natural selection with evidence for close shared ancestry.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "evolution-speciation",
        question:
          "Which genus of flowering plants—including onions, leeks, and chives—is a classic IB Biology example of sympatric speciation via polyploidy?",
        options: [
          "*Pan*",
          "*Howea*",
          "*Manis*",
          "*Allium*",
        ],
        answerIndex: 3,
        explanation:
          "Alongside hexaploid bread wheat (*Triticum aestivum*) and knotweeds (genus *Persicaria*, the current IB example), species within genus ***Allium*** (onions, leeks, chives) exemplify **polyploid speciation** in angiosperms. A frequent exam trap is confusing *Allium* (polyploidy) with *Howea* (Lord Howe Island palms—temporal isolation), *Pan* (chimpanzees/bonobos—allopatric speciation), or *Manis* (Sunda pangolin—EDGE conservation).",
        hints: [
          "Match each named genus to its exact Theme A case study: apes, island palms, pangolins, or onions/leeks.",
          "Look for the bulbous plant genus famous for multiple chromosome sets (polyploidy).",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "evolution-speciation",
        question:
          "On Lord Howe Island, *Howea forsteriana* grows on calcareous soils while *Howea belmoreana* grows nearby on volcanic soils, causing their peak flowering times to differ by about six weeks. Why is their divergence classified as **sympatric** rather than allopatric speciation?",
        options: [
          "Because both palms reproduce purely by asexual vegetative runners and never exchange pollen.",
          "Because soil chemistry spontaneously doubled the chromosome count of *Howea forsteriana* to hexaploidy.",
          "Because both populations inhabit the same tiny island well within wind-pollination range without a physical barrier separating them.",
          "Because an ancient ocean strait physically divided Lord Howe Island into two separate continents for five million years.",
        ],
        answerIndex: 2,
        explanation:
          "Even though the two palms prefer contrasting soil pH types, they grow side by side across the same small island **well within wind-pollination distance** with no physical barrier blocking pollen dispersal. Reproductive isolation arose from **temporal divergence** (six-week flowering shift), qualifying as **sympatric speciation**. A classic student misconception is calling any habitat/soil difference 'allopatric'—allopatry specifically requires a physical geographical barrier preventing dispersal.",
        hints: [
          "Ask whether wind-blown pollen could physically reach the other palm population on the small island.",
          "No physical dispersal barrier + non-overlapping flowering seasons = sympatric speciation via temporal isolation.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "evolution-speciation",
        question:
          "Pollen from a fertile allotetraploid *Allium* species ({{4n = 32}}) fertilises an ovule of a related diploid *Allium* species ({{2n = 16}}). What is the somatic chromosome number and expected fertility of the resulting offspring?",
        options: [
          "24 chromosomes; sterile because the odd triploid chromosome set fails to synapse evenly in meiosis I",
          "24 chromosomes; fully fertile because 24 is an even number forming 12 identical homologous pairs",
          "48 chromosomes; fully fertile because combining diploid and tetraploid sets creates an instant allohexaploid",
          "16 chromosomes; sterile because haploid pollen discards half of the allotetraploid chromosomes at fertilisation",
        ],
        answerIndex: 0,
        explanation:
          "Meiosis halves each parent's somatic count: the {{4n = 32}} plant produces {{2n = 16}} pollen, and the {{2n = 16}} plant produces {{n = 8}} ovules. Fertilisation yields a **triploid ({{3n = 24}})** offspring. Crucially, even though 24 is an *even* integer, its chromosomes exist in **three sets (triploid)** rather than matching homologous pairs, disrupting synapsis in meiosis I and causing **sterility**—trapping students who assume any even chromosome number automatically guarantees fertility!",
        hints: [
          "Halve both parents' somatic counts ({{32 -> 16}} and {{16 -> 8}}) and sum them to find the offspring's chromosome count.",
          "Careful! Check the *ploidy* ({{2n + n = 3n}}, triploid) rather than just whether 24 is an even integer.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "conservation-biodiversity",
        question:
          "Two meadow quadrats each contain {{N = 20}} plants. Plot P has 4 species with counts 5, 5, 5, and 5; Plot Q has 6 species with counts 15, 1, 1, 1, 1, and 1. Which plot has the higher Simpson's reciprocal diversity index {{D}}, and what are their values to 2 decimal places?",
        options: [
          "Plot Q is higher ({{D = 6.00}}) than Plot P ({{D = 4.00}}) because Plot Q has greater species richness.",
          "Plot P is higher ({{D = 4.75}}) than Plot Q ({{D = 1.81}}) despite Plot Q having greater species richness.",
          "Both plots share the exact same index ({{D = 3.80}}) because both contain {{N = 20}} individuals.",
          "Plot Q is higher ({{D = 4.75}}) than Plot P ({{D = 1.81}}) because five rare species add zero to the denominator.",
        ],
        answerIndex: 1,
        explanation:
          "Both plots share numerator {{N(N - 1) = 20 * 19 = 380}}. For Plot P (4 even species): {{Σ n(n - 1) = 4 * (5 * 4) = 80}}, so {{D_P = 380 / 80 = 4.75}}. For Plot Q (6 uneven species): {{Σ n(n - 1) = (15 * 14) + 5 * (1 * 0) = 210}}, so {{D_Q = 380 / 210 = 1.81}}. Thus Plot P achieves far higher diversity thanks to high **evenness**, disproving the common misconception that higher species richness automatically yields a higher Simpson's {{D}}.",
        hints: [
          "Compute {{N(N - 1) = 20 * 19 = 380}} for both plots, then find {{Σ n(n - 1)}} for Plot P and Plot Q separately.",
          "Remember that {{1 * (1 - 1) = 0}}, so Plot Q's denominator comes entirely from {{15 * 14 = 210}}.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "conservation-biodiversity",
        question:
          "In a very large ecological sample ({{N}} very large) containing {{S = 8}} species with strictly equal abundances, what limiting value does Simpson's reciprocal diversity index {{D}} approach?",
        options: [
          "0.125, because the probability of picking the same species twice is {{1 / 8}}",
          "1.00, because equal species proportions cancel out inside the denominator",
          "8.00, because {{D}} represents the effective number of equally abundant species",
          "64.0, because {{D}} scales as the square of species richness ({{S^2}})",
        ],
        answerIndex: 2,
        explanation:
          "When {{S}} species are equally abundant and {{N}} is large, the probability that two random individuals belong to the same species approaches {{1 / S = 1 / 8}}. Taking the reciprocal gives {{D_max ≈ S = 8}}—the **effective number of equally abundant species**. Answering 0.125 is the classic inversion trap ({{1 / D}} instead of {{D}}).",
        hints: [
          "Recall the sanity bound from the formula table: for large {{N}} with {{S}} equally abundant species, {{D_max ≈ S}}.",
          "Remember Simpson's reciprocal index is ALWAYS {{>= 1}}, ruling out decimals below 1.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conservation-biodiversity",
        question:
          "Which pairing correctly matches an **in-situ** conservation intervention with an **ex-situ** conservation intervention?",
        options: [
          "In-situ: establishing a marine protected area (MPA) over coral reefs; Ex-situ: cryopreserving endangered amphibian gametes",
          "In-situ: storing crop varieties inside frozen Arctic seed vaults; Ex-situ: linking forest reserves with vegetated wildlife corridors",
          "In-situ: managing captive tiger matings with international zoo studbooks; Ex-situ: removing invasive predators inside a national park",
          "In-situ: cultivating rare orchids inside climate-controlled botanical glasshouses; Ex-situ: rewilding a floodplain by removing dams",
        ],
        answerIndex: 0,
        explanation:
          "**In-situ** conservation protects species *inside* their natural ecosystems (such as marine protected areas, national parks, corridors, invasive-species control, and rewilding), whereas **ex-situ** conservation safeguards genetic material or individuals *outside* natural habitats (such as cryopreservation, seed banks, botanical gardens, and zoos). Reversing the Latin prefixes *in-* ('within') and *ex-* ('outside') is a frequent exam slip.",
        hints: [
          "Check where each conservation action happens: *in-situ* = inside the natural ecosystem; *ex-situ* = off-site facility.",
          "Match MPA (natural reef habitat) with in-situ and liquid-nitrogen cryopreservation (laboratory freezer) with ex-situ.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conservation-biodiversity",
        question:
          "Why has the spread of the invasive cane toad (*Rhinella marina*) across northern Australia severely reduced populations of native lizards, quolls, and freshwater crocodiles?",
        options: [
          "Cane toads hybridise with native crocodiles via polyploidy, creating sterile triploid eggs.",
          "Cane toads secrete powerful toxins that kill native predators lacking evolved physiological resistance.",
          "Cane toads consume all tropical dipterocarp tree seeds, preventing rainforest canopy regeneration.",
          "Cane toads raise river temperatures directly, causing widespread marine coral bleaching.",
        ],
        answerIndex: 1,
        explanation:
          "Introduced outside its native range, the **cane toad** acts as a destructive **invasive alien species** in Australia: its skin glands carry potent cardiac toxins to which native Australian predators (such as quolls, goannas, and crocodiles) have no evolved resistance, causing massive predator mortality and trophic disruption. Students sometimes assume invasive species harm natives only by eating them or competing for space, forgetting toxic poisoning of naive native predators.",
        hints: [
          "Consider why native Australian predators die shortly after attempting to eat this newly introduced amphibian.",
          "Native predators have had no evolutionary history with the cane toad's defensive skin toxins.",
        ],
      },
      {
        id: "a3-a4-unity-organisms-ecosystems-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conservation-biodiversity",
        question:
          "When highways and clear-cut plantations carve a large primary rainforest park into narrow, disconnected strips with a much higher perimeter-to-area ratio, which specific in-situ conservation limitation worsens most sharply?",
        options: [
          "Orthodox grass seeds inside the reserve become recalcitrant and lose viability in warm rain.",
          "Natural selection halts completely because narrow strips eliminate random genetic mutation.",
          "Species evenness automatically rises to its maximum because forest-interior specialists expand onto roadsides.",
          "Edge effects—including drier microclimates, invasive weeds, and easier poaching access—penetrate deep into core habitat.",
        ],
        answerIndex: 3,
        explanation:
          "Fragmenting a reserve into narrow strips exposes far more forest interior to boundaries, magnifying **edge effects**: sunlight, wind, drier microclimates, invasive edge weeds, and poachers penetrate deeper into core habitat, degrading interior specialist populations alongside reduced gene flow. A common misconception is assuming total conserved area alone matters while ignoring reserve shape, fragmentation, and perimeter-to-area edge effects.",
        hints: [
          "Picture what happens along the exposed boundary where cool, humid rainforest interior meets hot, open roads and farmland.",
          "Think of the specific in-situ limitation linked directly to a higher perimeter-to-area ratio.",
        ],
      },
    ],
  },
];
