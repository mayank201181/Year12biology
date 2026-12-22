import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1 — SL CORE (15 questions)
  // answerIndex distribution: [2,0,3,1,0, 2,1,3,2,0, 3,1,0,2,1] -> 0:4, 1:4, 2:4, 3:3
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m1",
    title: "MCQ Set 1 — Reproduction, Homeostasis & Inheritance (SL Core)",
    level: "SL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q01",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Around Day 13 of a 28-day human menstrual cycle, what hormonal change directly triggers ovulation on Day 14?",
        options: [
          "High progesterone from the corpus luteum inhibits anterior pituitary FSH release",
          "Falling oestrogen from the follicle triggers rapid uterine endometrium shedding",
          "Sustained high oestrogen exerts positive feedback causing a sharp pituitary LH surge",
          "Low FSH from the hypothalamus stimulates immediate rupture of the corpus luteum",
        ],
        answerIndex: 2,
        hints: [
          "Identify which hormone shows the tallest narrow spike right at Day 14.",
          "Recall how oestrogen's feedback effect switches once the dominant follicle peaks.",
        ],
        explanation:
          "Sustained high oestrogen secreted by the mature Graafian follicle flips hypothalamic–pituitary feedback from negative to **positive**, triggering a massive **LH surge** that causes ovulation. Progesterone only rises *after* ovulation once the corpus luteum forms.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q02",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "If fertilisation does not occur during a menstrual cycle, what directly causes the uterine endometrium to break down and shed during menstruation?",
        options: [
          "Degeneration of the corpus luteum causes progesterone and oestrogen concentrations to fall",
          "A surge in anterior pituitary FSH directly digests the thickened endometrial blood vessels",
          "Continuous secretion of progesterone by the ovary forces contraction of the uterine wall",
          "Rising luteinising hormone from the hypothalamus blocks capillary flow to the endometrium",
        ],
        answerIndex: 0,
        hints: [
          "Which ovarian structure maintains the endometrium during Days 15–26?",
          "What happens to its hormone output if no embryonic hCG signal arrives?",
        ],
        explanation:
          "Without fertilisation, the **corpus luteum** degenerates around Days 24–26, causing **progesterone** and oestrogen levels to drop sharply. Because progesterone is required to maintain the vascular endometrium, its withdrawal initiates menstruation (and lifts negative feedback on FSH).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q03",
        kind: "mcq",
        level: "SL",
        commandTerm: "Outline",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During the initial hormone-stimulation phase of in vitro fertilisation (IVF), why is the patient given daily injections of FSH after suppressing their natural pituitary cycle?",
        options: [
          "To trigger immediate shedding of the uterine lining before egg retrieval surgery",
          "To stimulate the corpus luteum to secrete progesterone before any eggs are collected",
          "To block fertilisation by more than one sperm inside the laboratory culture dish",
          "To induce superovulation so multiple ovarian follicles mature simultaneously for harvest",
        ],
        answerIndex: 3,
        hints: [
          "Normally only one dominant follicle matures per menstrual cycle.",
          "Think about the primary biological target of follicle-stimulating hormone (FSH).",
        ],
        explanation:
          "Injecting supraphysiological **FSH** stimulates **superovulation** — maturing many follicles simultaneously so several oocytes can be harvested, increasing the chance of obtaining viable embryos. Progesterone support is given later *after* embryo transfer.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q04",
        kind: "mcq",
        level: "SL",
        commandTerm: "Outline",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "When a cereal seed absorbs water at the start of germination, which biochemical sequence mobilises stored food reserves for the growing embryo?",
        options: [
          "Water activates auxin, which stimulates stomata to open and start leaf photosynthesis",
          "Water triggers gibberellin release, inducing amylase synthesis to hydrolyse starch to maltose",
          "Water inhibits amylase enzymes so insoluble cellulose can form cell walls immediately",
          "Water stimulates abscisic acid secretion, converting stored glucose directly into starch",
        ],
        answerIndex: 1,
        hints: [
          "Seeds lack green leaves at germination, so they must mobilise stored starch.",
          "Which plant hormone induces the aleurone layer to produce amylase?",
        ],
        explanation:
          "Imbibition of water activates the embryo to release **gibberellin**, which stimulates aleurone cells to transcribe and secrete **amylase**. Amylase hydrolyses insoluble starch reserves into soluble maltose and glucose for aerobic respiration. Photosynthesis cannot begin until shoots emerge into light.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q05",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Thirty minutes after a carbohydrate-rich meal, which pancreatic response restores elevated blood glucose concentration toward its homeostatic setpoint?",
        options: [
          "Beta cells secrete insulin, promoting cellular glucose uptake and liver glycogenesis",
          "Alpha cells secrete glucagon, promoting liver glycogenolysis and glucose release",
          "Beta cells secrete glucagon, accelerating breakdown of stored muscle glycogen",
          "Alpha cells secrete insulin, inhibiting glucose transport into skeletal muscle cells",
        ],
        answerIndex: 0,
        hints: [
          "Match β cells with lowering blood glucose and α cells with raising blood glucose.",
          "Check the suffix: *genesis* means synthesis (building glycogen from glucose).",
        ],
        explanation:
          "High blood glucose stimulates pancreatic **β cells** in the islets of Langerhans to secrete **insulin**, which triggers insertion of GLUT4 glucose transporters into muscle/adipose cell membranes and stimulates **glycogenesis** (converting glucose to stored glycogen) in the liver. Glucagon from α cells acts during fasting to *raise* blood glucose.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q06",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Which statement accurately contrasts the primary physiological cause of Type 1 diabetes with that of Type 2 diabetes?",
        options: [
          "Type 1 results from excess glucagon secretion, whereas Type 2 results from liver failure",
          "Type 1 results from insulin receptor resistance, whereas Type 2 is an autoimmune attack",
          "Type 1 results from autoimmune beta-cell loss, whereas Type 2 involves target-cell insulin resistance",
          "Type 1 results from excess glycogen storage, whereas Type 2 results from absent alpha cells",
        ],
        answerIndex: 2,
        hints: [
          "One type involves virtually zero endogenous insulin production.",
          "The other type often has normal or elevated blood insulin early on, yet cells fail to respond.",
        ],
        explanation:
          "**Type 1 diabetes** is caused by autoimmune destruction of pancreatic **β cells**, eliminating insulin synthesis. **Type 2 diabetes** involves **insulin resistance**, where liver, muscle, and adipose receptors respond poorly to insulin despite insulin still being secreted initially.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q07",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "A hiker is exposed to freezing alpine wind and core body temperature begins to fall below 37 °C. Which pair of hypothalamic effector responses helps conserve and generate heat?",
        options: [
          "Vasodilation of skin arterioles together with increased sweat gland secretion",
          "Vasoconstriction of skin arterioles together with involuntary skeletal muscle shivering",
          "Vasodilation of skin arterioles together with reduced cellular respiration in brown fat",
          "Vasoconstriction of pulmonary veins together with complete cessation of muscle tone",
        ],
        answerIndex: 1,
        hints: [
          "To conserve heat, should blood flow near the cold skin surface increase or decrease?",
          "Rapid involuntary skeletal muscle contractions release thermal energy from respiration.",
        ],
        explanation:
          "Cold detection by the hypothalamus triggers **vasoconstriction** of skin arterioles (shunting warm blood away from the surface to cut radiation loss) and **shivering** (rapid antagonistic skeletal muscle contractions releasing respiratory heat). Vasodilation and sweating cool the body when overheated.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q08",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "A mother with genotype `I^A i` (blood group A) and a father with genotype `I^B i` (blood group B) have children. What percentage of their children are expected to have blood group O?",
        options: [
          "0% because both parents carry dominant surface antigen alleles",
          "50% because each parent carries one recessive allele",
          "75% because `i` is expressed alongside `I^A` and `I^B`",
          "25% because only one of four equally likely combinations is `ii`",
        ],
        answerIndex: 3,
        hints: [
          "List the two gamete alleles produced by each parent.",
          "Draw the 2 × 2 Punnett grid for (`I^A`, `i`) × (`I^B`, `i`).",
        ],
        explanation:
          "Crossing `I^A i × I^B i` yields four equally probable genotypes: `I^A I^B` (AB), `I^A i` (A), `I^B i` (B), and `ii` (O). Exactly 1 in 4 (**25%**) has blood group O. A common trap is 50%, confusing the single-parent gamete probability with the joint probability of receiving `i` from *both* parents ({{1/2 * 1/2 = 1/4}}).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q09",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Haemophilia is an X-linked recessive condition (`X^h`). An affected father (`X^h Y`) and a homozygous unaffected mother (`X^H X^H`) have children. Which outcome is predicted?",
        options: [
          "All sons inherit haemophilia and all daughters are completely allele-free",
          "Half of the sons inherit haemophilia and half of the daughters are affected",
          "None of the sons inherit haemophilia and all daughters are unaffected carriers",
          "Half of the daughters inherit haemophilia and all sons are unaffected carriers",
        ],
        answerIndex: 2,
        hints: [
          "Which sex chromosome does a father pass to his sons, and which to his daughters?",
          "Determine the genotypes `X^H X^h` and `X^H Y` from the Punnett grid.",
        ],
        explanation:
          "A father passes his **Y chromosome** to every son (so sons inherit `X^H` from the mother → `X^H Y`, 0% affected) and passes his **`X^h` chromosome** to every daughter (so every daughter is `X^H X^h`, an obligate unaffected carrier). Males can never be carriers of an X-linked trait.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q10",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 170" role="img" aria-label="Two-generation pedigree chart showing two unaffected parents I-1 and I-2 with three children: an unaffected son II-1, an affected daughter II-2, and an unaffected daughter II-3">' +
          '<rect x="0" y="0" width="300" height="170" fill="#ffffff" rx="8"/>' +
          '<text x="150" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Family Pedigree (Shaded = Affected)</text>' +
          '<rect x="92" y="38" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
          '<line x1="116" y1="50" x2="176" y2="50" stroke="#0f172a" stroke-width="1.8"/>' +
          '<circle cx="188" cy="50" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
          '<text x="104" y="33" text-anchor="middle" font-size="9" fill="#334155">I-1</text>' +
          '<text x="188" y="33" text-anchor="middle" font-size="9" fill="#334155">I-2</text>' +
          '<line x1="146" y1="50" x2="146" y2="92" stroke="#0f172a" stroke-width="1.8"/>' +
          '<line x1="68" y1="92" x2="224" y2="92" stroke="#0f172a" stroke-width="1.8"/>' +
          '<line x1="68" y1="92" x2="68" y2="112" stroke="#0f172a" stroke-width="1.8"/>' +
          '<line x1="146" y1="92" x2="146" y2="112" stroke="#0f172a" stroke-width="1.8"/>' +
          '<line x1="224" y1="92" x2="224" y2="112" stroke="#0f172a" stroke-width="1.8"/>' +
          '<rect x="56" y="112" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
          '<circle cx="146" cy="124" r="12" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>' +
          '<circle cx="224" cy="124" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
          '<text x="68" y="152" text-anchor="middle" font-size="9" fill="#334155">II-1</text>' +
          '<text x="146" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">II-2</text>' +
          '<text x="224" y="152" text-anchor="middle" font-size="9" fill="#334155">II-3</text>' +
          '</svg>',
        question:
          "Based on the pedigree chart below (squares = males, circles = females, shaded = affected), what is the ONLY consistent mode of inheritance?",
        options: [
          "Autosomal recessive, because unaffected parents have an affected daughter",
          "X-linked recessive, because only female offspring can inherit two X chromosomes",
          "Autosomal dominant, because the trait skips generation I to appear in generation II",
          "X-linked dominant, because an unaffected father transmitted the allele to his daughter",
        ],
        answerIndex: 0,
        hints: [
          "First test dominance: can two unaffected parents pass a dominant allele?",
          "Next test X-linked recessive: if II-2 were `X^a X^a`, what would her father I-1 have to be?",
        ],
        explanation:
          "Two unaffected parents producing an affected child prove the trait is **recessive** (ruling out dominant modes). If it were X-linked recessive, an affected daughter (`X^a X^a`) would have to inherit `X^a` from her father I-1, making I-1 affected (`X^a Y`). Since I-1 is unaffected, the trait must be **autosomal recessive**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q11",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "inheritance-linked-chi",
        question:
          "Why does human skin pigmentation display continuous variation across a smooth bell-shaped distribution rather than a few discrete categories?",
        options: [
          "Skin pigmentation is controlled solely by one X-linked gene with complete dominance",
          "Skin pigmentation is determined purely by UV sunlight without any heritable alleles",
          "Skin pigmentation arises from random somatic mutations occurring only after birth",
          "Skin pigmentation is polygenic, with additive alleles at multiple loci modified by environment",
        ],
        answerIndex: 3,
        hints: [
          "Contrast single-gene traits (like ABO blood groups) with multi-gene traits.",
          "Does UV exposure also modify melanin production alongside genetics?",
        ],
        explanation:
          "Human skin colour is **polygenic**: multiple genes contribute additive amounts of melanin, generating many intermediate phenotypes that approach a normal curve, further smoothed by **environmental interaction** (UV radiation). Single-gene traits produce discontinuous categories.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q12",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Which statement correctly explains how a bacterial population evolves resistance to an antibiotic during prolonged clinical use?",
        options: [
          "The antibiotic induces specific beneficial mutations so bacteria can adapt to survive",
          "Pre-existing random resistant mutants survive antibiotic exposure and reproduce disproportionately",
          "Individual bacteria develop active immunity and pass acquired antibodies to daughter cells",
          "Susceptible bacteria intentionally transfer chromosomal genes to neutralise the antibiotic",
        ],
        answerIndex: 1,
        hints: [
          "Do mutations happen *before* or *because of* exposure to an antibiotic?",
          "Check for Lamarckian phrasing ('intentionally' or 'become immune').",
        ],
        explanation:
          "Resistance alleles arise through **random mutation** (or pre-existing plasmid transfer) *before* antibiotic exposure. The antibiotic acts as a **selection pressure** killing susceptible cells while resistant variants survive, divide, and increase the resistance allele frequency. They are *resistant*, not *immune*: immunity means lymphocytes and antibodies.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q13",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "warmup",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Male peacocks grow heavy, brightly coloured tail trains that increase predation risk yet persist across generations. Which evolutionary mechanism best accounts for this trait?",
        options: [
          "Sexual selection through female mate choice favouring elaborate plumage despite survival cost",
          "Stabilizing natural selection eliminating both very short and very long tail feathers",
          "Artificial selection imposed by predators selectively hunting drab-feathered males",
          "Ecological succession favouring larger bird body sizes in mature climax woodlands",
        ],
        answerIndex: 0,
        hints: [
          "Natural selection maximizes lifetime reproductive success, not just survival alone.",
          "Which type of selection operates through mate preference?",
        ],
        explanation:
          "**Intersexual selection** (female mate choice) favours males with elaborate trains because the mating advantage outweighs the increased predation cost, increasing net reproductive success and maintaining alleles for ornate plumage.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q14",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Following heavy nitrate and phosphate fertiliser runoff into a freshwater lake, what directly causes widespread fish mortality during eutrophication?",
        options: [
          "Fertiliser nitrates bind directly to fish haemoglobin preventing oxygen transport in blood",
          "Living phytoplankton consume all dissolved carbon dioxide so fish cannot excrete waste",
          "Aerobic saprotrophic bacteria decompose dead algae and plants, depleting dissolved oxygen",
          "Excess phosphate precipitates into solid rock crystals that physically block fish gill filaments",
        ],
        answerIndex: 2,
        hints: [
          "Algae release oxygen while photosynthesising in daylight — what happens when the bloom shades lower plants and dies?",
          "Connect decomposition by saprotrophs to biochemical oxygen demand (BOD).",
        ],
        explanation:
          "Nutrient enrichment triggers an algal bloom that blocks light to submerged macrophytes; as plants and short-lived algae die, **aerobic saprotrophic bacteria** multiply rapidly, creating high **BOD** that strips dissolved O₂ from the water (hypoxia/anoxia), suffocating fish.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q15",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Why does methylmercury reach much higher concentrations (ppm) in apex predators like tuna than in phytoplankton at the base of the marine food web?",
        options: [
          "Apex predators absorb mercury directly through their gills at faster rates than algae",
          "The persistent toxin is hardly excreted, so it concentrates as biomass falls at each trophic level",
          "Phytoplankton metabolise methylmercury into harmless carbon dioxide within minutes of uptake",
          "Energy transfer efficiency increases to 90% at top trophic levels, amplifying chemical synthesis",
        ],
        answerIndex: 1,
        hints: [
          "Recall the ~10% energy/biomass transfer rule between trophic levels.",
          "If a tuna eats 10 kg of small fish to build 1 kg of tuna, what happens to a toxin that is hardly excreted?",
        ],
        explanation:
          "Methylmercury is persistent and binds to muscle protein, so it stays in the tissues while ~90% of the biomass eaten is lost at each trophic step (respiration, egestion and excretion). Predators therefore concentrate the toxin from large masses of prey — **biomagnification**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q16",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Which statement accurately distinguishes pollination from fertilisation in flowering plants?",
        options: [
          "Pollination fuses male and female gamete nuclei; fertilisation carries pollen to the stigma",
          "Pollination occurs inside the ovule wall; fertilisation transfers seeds across new habitats",
          "Pollination forms the diploid fruit wall; fertilisation releases amylase inside the embryo",
          "Pollination transfers pollen from anther to stigma; fertilisation fuses gamete nuclei in the ovule",
        ],
        answerIndex: 3,
        hints: [
          "Identify which event happens externally between flowers and which happens internally inside the ovule.",
          "Think about what the pollen tube must grow down the style to deliver after a grain lands on the stigma.",
        ],
        explanation:
          "**Pollination** is the transfer of pollen grains from an anther to a stigma (via insects or wind), whereas **fertilisation** occurs afterward when a pollen tube delivers a male gamete nucleus to fuse with the egg nucleus inside the ovule. A common student trap is treating pollination and fertilisation as the same single event or swapping their sequence.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q17",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "How do combined oral contraceptive pills containing steady doses of synthetic oestrogen and progesterone prevent ovulation?",
        options: [
          "Sustained negative feedback suppresses pituitary FSH and LH so no follicle matures or ovulates",
          "Continuous positive feedback causes daily LH surges that exhaust all ovarian follicles rapidly",
          "Direct enzyme digestion destroys sperm plasma membranes inside the uterine endometrium",
          "Elevated FSH secretion forces the corpus luteum to shed the endometrium every morning",
        ],
        answerIndex: 0,
        hints: [
          "Recall how progesterone and moderate oestrogen regulate the hypothalamus and anterior pituitary.",
          "Without FSH to develop a dominant follicle and without an LH surge, can ovulation occur?",
        ],
        explanation:
          "Steady synthetic oestrogen and progesterone maintain constant **negative feedback** on the hypothalamus and anterior pituitary, suppressing **FSH** and **LH** release so no ovarian follicle matures and no Day-14 LH surge triggers ovulation. A frequent misconception is assuming oestrogen in the pill always causes positive feedback; positive feedback requires an unopposed follicular surge without progesterone.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q18",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In pea plants, purple flower (`P`) is completely dominant over white flower (`p`). A breeder crosses a purple-flowered plant of unknown genotype with a white-flowered plant (`pp`) and obtains 49 purple and 51 white offspring. What was the unknown parent's genotype?",
        options: [
          "Homozygous dominant (`PP`), because half of all gametes must carry a dominant allele",
          "Homozygous recessive (`pp`), because white offspring can only arise from two white parents",
          "Heterozygous (`Pp`), because a 1 : 1 test-cross ratio reveals a hidden recessive allele",
          "Hemizygous (`X^P Y`), because flower colour segregates strictly on plant sex chromosomes",
        ],
        answerIndex: 2,
        hints: [
          "What phenotypic ratio would `PP × pp` produce versus `Pp × pp`?",
          "Because white offspring (`pp`) appeared, the purple parent must have contributed a `p` allele.",
        ],
        explanation:
          "Crossing an individual of dominant phenotype with a homozygous recessive (`pp`) is a **test cross**. A `PP × pp` cross produces 100% purple (`Pp`) offspring, whereas `Pp × pp` yields a **1 : 1** ratio (50% purple `Pp` : 50% white `pp`). A common trap is confusing this 1 : 1 test-cross ratio with the 3 : 1 F₂ ratio from `Pp × Pp`.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q19",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Following mid-20th-century Clean Air legislation in Britain, pale lichens regrew on tree bark and the frequency of dark melanic peppered moths (*Biston betularia*) declined sharply. Which mechanism explains this reversal?",
        options: [
          "Individual dark moths gradually bleached their own wing scales to match cleaner bark",
          "Cleaner air caused directed reverse mutations that converted melanic alleles into pale alleles",
          "Dark moths migrated away because soot was required as an essential nutrient in larval diets",
          "Bird predation shifted onto conspicuous dark moths, favouring survival of pale-allele carriers",
        ],
        answerIndex: 3,
        hints: [
          "Which colour morph became better camouflaged once pale lichens covered clean tree trunks?",
          "Check for Lamarckian phrasing suggesting individual moths deliberately changed colour or directed mutations.",
        ],
        explanation:
          "When cleaner bark restored pale lichens, dark melanic moths became more visible to predatory birds while pale moths survived and reproduced more successfully, shifting **allele frequencies** back toward the pale allele. Students often fall into the Lamarckian trap of claiming moths changed colour during their own lives or mutated in response to cleaner air.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m1-q20",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "A sealed glass terrarium (mesocosm) containing green plants, damp soil, soil bacteria, and fungi survives for over a decade on a sunlit windowsill. Why can this closed container remain self-sustaining?",
        options: [
          "Plants recycle solar heat back into visible light while mineral nutrients enter through the glass",
          "Continuous external sunlight enters while saprotrophs internally recycle mineral nutrients",
          "Green plants fix atmospheric oxygen into nitrates so decomposers are completely unnecessary",
          "Photosynthesis stops once the jar is sealed, preserving all stored glucose indefinitely",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish what can cross a sealed transparent glass wall (energy) from what cannot (matter).",
          "Which organisms return dead organic matter back into inorganic ions usable by plant roots?",
        ],
        explanation:
          "A sustainable ecosystem (and sealed **mesocosm**) is **open to energy** — receiving continuous external sunlight to drive photosynthesis — and **closed to matter**, relying on **saprotrophic bacteria and fungi** to decompose dead organic matter and cycle nutrients indefinitely. A common trap is thinking decomposers are optional or that energy itself cycles without external input.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2 — MIXED SL & HL (15 questions)
  // answerIndex distribution: [1,3,0,2,3, 1,2,0,3,2, 0,1,3,0,2] -> 0:4, 1:3, 2:4, 3:4
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m2",
    title: "MCQ Set 2 — Natural Selection, Stability & Climate Change (SL & HL)",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q01",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "What is the primary ecological advantage of seed dispersal mechanisms (such as wind-borne wings or fleshy animal-eaten fruits) in flowering plants?",
        options: [
          "They ensure pollen grains reach the stigma of the exact same flower for self-pollination",
          "They reduce intraspecific competition with the parent plant and aid colonisation of new habitats",
          "They eliminate the need for water and oxygen during embryo germination in dry soils",
          "They prevent double fertilisation so every seed develops directly into a haploid clone",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens if all seeds fall directly beneath the shaded canopy of their parent tree.",
          "Remember that pollination occurs *before* seeds form.",
        ],
        explanation:
          "Dispersing seeds away from the parent plant reduces **intraspecific competition** for light, water, and mineral ions and allows offspring to colonise new suitable habitats. Pollination is a separate earlier process.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q02",
        kind: "mcq",
        level: "HL",
        commandTerm: "Compare and contrast",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Which statement accurately contrasts human oogenesis with spermatogenesis?",
        options: [
          "Oogenesis produces four equal functional ova per meiosis, whereas spermatogenesis produces one",
          "Oogenesis begins only after puberty, whereas spermatogenesis begins during early fetal development",
          "Oogenesis completes meiosis II prior to ovulation, whereas spermatogenesis pauses until fertilisation",
          "Oogenesis involves unequal cytokinesis yielding one large ovum, whereas spermatogenesis forms four sperm",
        ],
        answerIndex: 3,
        hints: [
          "Why does an egg cell need abundant cytoplasm and nutrient reserves compared to a motile sperm?",
          "Recall when meiosis arrests and resumes in females vs males.",
        ],
        explanation:
          "**Oogenesis** begins in the fetus, arrests in prophase I and metaphase II, and uses **unequal cytokinesis** to concentrate cytoplasm into **one functional ovum** plus degenerating polar bodies. **Spermatogenesis** starts at puberty and runs continuously, yielding **four equal haploid sperm** per primary spermatocyte.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q03",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "Cystic fibrosis is autosomal recessive (`cc`). Two heterozygous carrier parents (`Cc × Cc`) have a healthy, unaffected child. Given that the child is unaffected, what is the probability that this child is a heterozygous carrier (`Cc`)?",
        options: [
          "{{2/3}} (66.7%), because `cc` is ruled out leaving `CC`, `Cc`, and `Cc`",
          "{{1/2}} (50.0%), because half of all offspring from `Cc × Cc` are heterozygotes",
          "{{1/4}} (25.0%), because only one quadrant of the Punnett grid is unaffected",
          "{{3/4}} (75.0%), because three of the four Punnett outcomes show the dominant allele",
        ],
        answerIndex: 0,
        hints: [
          "Write all 4 equally likely genotypes from `Cc × Cc`: `CC`, `Cc`, `Cc`, `cc`.",
          "Now cross out `cc` because you ALREADY know the child is unaffected!",
        ],
        explanation:
          "From `Cc × Cc`, the four genotypes are `CC`, `Cc`, `Cc`, `cc`. Because the child is known to be **unaffected**, `cc` is excluded, leaving 3 equally likely genotypes (`CC`, `Cc`, `Cc`), of which **2 are carriers** → {{2/3}} (66.7%). The 50% distractor ignores the conditional information.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q04",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Red–green colour blindness is X-linked recessive (`X^b`). A carrier woman (`X^B X^b`) and a colour-blind man (`X^b Y`) have a daughter. What is the probability that their daughter is colour-blind?",
        options: [
          "0%, because females can never express an X-linked recessive allele",
          "25%, because only one of four total gametes carries the recessive allele",
          "50%, because the daughter gets `X^b` from her father and has a 1/2 chance of `X^b` from her mother",
          "100%, because an affected father transmits colour blindness to every daughter",
        ],
        answerIndex: 2,
        hints: [
          "Notice the question specifies *given the child is a daughter* (only consider female offspring genotypes!).",
          "The father MUST give `X^b` to a daughter; what can the carrier mother give?",
        ],
        explanation:
          "Daughters receive `X^b` from their affected father (`X^b Y`) and receive either `X^B` or `X^b` with equal probability from their carrier mother (`X^B X^b`). Thus daughters are 50% `X^B X^b` (unaffected carrier) and **50% `X^b X^b` (colour-blind)**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q05",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Selective breeding of *Brassica oleracea* over centuries produced cabbage, broccoli, kale, and cauliflower, yet intensive artificial selection in livestock and crops often creates a major biological risk. What is this risk?",
        options: [
          "Complete elimination of all point mutations across every chromosome in the genome",
          "Immediate reproductive isolation preventing domesticated animals from ever producing gametes",
          "Spontaneous transformation of recessive alleles into lethal dominant alleles during meiosis",
          "Reduced genetic diversity and inbreeding depression that increase vulnerability to disease",
        ],
        answerIndex: 3,
        hints: [
          "What happens to the gene pool when only a few elite individuals are allowed to breed each generation?",
          "Consider homozygosity for rare deleterious recessive alleles and resistance to new pathogens.",
        ],
        explanation:
          "Artificial selection breeds repeatedly from a narrow subset of individuals, stripping away alternative alleles (**reduced genetic diversity**). This raises homozygosity for harmful recessive alleles (**inbreeding depression**) and leaves monoculture crops or herds vulnerable to emerging pathogens.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q06",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 155" role="img" aria-label="Frequency distribution curve comparing an original broad bell curve in dashed grey with a narrower, taller curve centred on the same mean in solid green">' +
          '<rect x="0" y="0" width="320" height="155" fill="#ffffff" rx="8"/>' +
          '<line x1="34" y1="122" x2="294" y2="122" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="34" y1="22" x2="34" y2="122" stroke="#475569" stroke-width="1.5"/>' +
          '<path d="M46 121 Q164 25 282 121" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<path d="M98 121 Q164 8 230 121" fill="#dcfce7" fill-opacity="0.7" stroke="#15803d" stroke-width="2.5"/>' +
          '<line x1="164" y1="24" x2="164" y2="122" stroke="#15803d" stroke-width="1" stroke-dasharray="3 3"/>' +
          '<text x="164" y="140" text-anchor="middle" font-size="10" fill="#334155">Trait Value (Continuous Phenotype)</text>' +
          '<text x="72" y="42" font-size="9" fill="#64748b">--- Before</text>' +
          '<text x="234" y="42" font-size="9" font-weight="700" fill="#15803d">— After</text>' +
          '</svg>',
        question:
          "The graph below compares a trait distribution before (dashed) and after (solid) several generations of selection. Which mode of selection is shown?",
        options: [
          "Directional selection shifting the population mean toward one extreme",
          "Stabilizing selection removing both extremes and narrowing trait variance",
          "Disruptive selection favouring both extremes over intermediate phenotypes",
          "Artificial selection creating a bimodal distribution across two distinct niches",
        ],
        answerIndex: 1,
        hints: [
          "Check whether the peak (mean) moved left/right or stayed centred at the same value.",
          "Compare the width (variance) of the curve before and after selection.",
        ],
        explanation:
          "In **stabilizing selection**, both very low and very high extreme phenotypes suffer higher mortality (e.g., very low and very high human birth weights), leaving the population **mean unchanged** while **narrowing variance**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q07",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A storm blows 12 lizards from a large mainland population onto an uninhabited volcanic island. By chance, 4 of the 12 carry a rare neutral allele found in only 1% of the mainland population, so carriers make up 33% of the new island population. Which evolutionary mechanism occurred?",
        options: [
          "Directional natural selection favouring adaptive traits on volcanic rock",
          "Continuous gene flow equalising allele frequencies between island and mainland",
          "Founder effect (genetic drift) producing a random shift in allele frequency",
          "Stabilizing selection preserving the original mainland heterozygote frequency",
        ],
        answerIndex: 2,
        hints: [
          "Notice the allele is described as *neutral* (gives no survival or reproductive advantage).",
          "What do we call genetic drift when a tiny subgroup colonises a new isolated habitat?",
        ],
        explanation:
          "Because the allele is neutral and rose solely through random sampling of 12 colonists, this is the **founder effect** — a form of **genetic drift** that alters allele frequencies randomly without natural selection.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q08",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "stability-climate-change",
        question:
          "Along the North Pacific coast, local extinction of sea otters leads to explosive sea urchin population growth and collapse of giant kelp forests into urchin barrens. What ecological term best describes sea otters in this community?",
        options: [
          "Keystone species exerting disproportionately strong top-down control on community structure",
          "Pioneer species initiating primary succession on bare submerged volcanic bedrock",
          "Primary producer converting dissolved inorganic carbon into marine kelp biomass",
          "Saprotrophic decomposer recycling organic nutrients from dead kelp fronds",
        ],
        answerIndex: 0,
        hints: [
          "Removing this single predator triggers a dramatic trophic cascade across the entire ecosystem.",
          "Recall the architectural metaphor for a single stone holding up an entire arch.",
        ],
        explanation:
          "A **keystone species** has a disproportionately large impact on community biodiversity and stability relative to its abundance. Sea otters suppress grazing sea urchins, protecting kelp forest habitat for hundreds of marine species.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q09",
        kind: "mcq",
        level: "HL",
        commandTerm: "Compare and contrast",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Why does secondary ecological succession after a forest wildfire typically reach a mature woodland community much faster than primary succession on newly cooled volcanic lava?",
        options: [
          "Wildfires sterilise all saprotrophic decomposers so nutrients stay permanently locked in ash",
          "Primary succession has higher biodiversity from the outset, increasing competitive exclusion",
          "Woodland climax trees can germinate directly on bare unweathered basalt without lichens",
          "Soil, organic humus, microbial communities, and a dormant seed bank already remain intact",
        ],
        answerIndex: 3,
        hints: [
          "What critical resource takes centuries for pioneer lichens and mosses to build during primary succession?",
          "Think about what survives underground after a wildfire or farm abandonment.",
        ],
        explanation:
          "**Secondary succession** begins where disturbance removes vegetation while leaving **intact soil, organic nutrients, microorganisms, and dormant seeds/roots**. Primary succession starts on lifeless bare rock and must slowly build soil via weathering and pioneer decay.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q10",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Upland moorlands in Scotland are kept as open heather shrubland instead of developing into native birch and oak woodland through regular sheep grazing and controlled burning. What is this ecological state called?",
        options: [
          "Primary pioneer stage maintained by glacial retreat and rock weathering",
          "Natural climatic climax community determined solely by regional rainfall",
          "Arrested succession (plagioclimax) maintained by ongoing human management",
          "Eutrophic dead zone driven by excessive agricultural nitrate leaching",
        ],
        answerIndex: 2,
        hints: [
          "Would succession continue to woodland if grazing and burning stopped?",
          "Recall the IB term for succession deflected or halted by human activity.",
        ],
        explanation:
          "When human activities such as grazing, mowing, or controlled burning repeatedly remove tree seedlings and stop succession before the natural climatic climax, this is **arrested succession**. The stable community it leaves is called a **plagioclimax** (or arrested climax).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q11",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "stability-climate-change",
        question:
          "How do atmospheric greenhouse gases such as carbon dioxide (`CO₂`) and methane (`CH₄`) warm Earth's lower atmosphere?",
        options: [
          "They transmit incoming short-wave sunlight but absorb and re-emit outgoing long-wave infrared",
          "They reflect incoming short-wave ultraviolet rays back toward Earth's rocky surface",
          "They react exothermically with stratospheric ozone to release heat directly into oceans",
          "They block incoming visible sunlight from reaching photosynthetic plants on land",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish the wavelength of incoming solar radiation from the radiation emitted by warm Earth.",
          "Greenhouse gases vibrate and absorb energy specifically in the infrared band.",
        ],
        explanation:
          "Short-wave solar radiation passes largely unimpeded through the atmosphere to warm Earth's surface; Earth then radiates **long-wave infrared (IR)** energy, which greenhouse gases absorb and re-emit in all directions — including back downward.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q12",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Why does rapid melting of Arctic sea ice act as a positive feedback loop accelerating global warming?",
        options: [
          "Melting sea ice releases massive volumes of dissolved CFCs that destroy polar ozone",
          "Replacing high-albedo white ice with low-albedo dark seawater increases solar heat absorption",
          "Liquid seawater reflects a higher percentage of sunlight back to space than bright snow",
          "Freshwater melt from floating sea ice absorbs infrared radiation more strongly than CO₂",
        ],
        answerIndex: 1,
        hints: [
          "Compare the surface reflectivity (**albedo**) of bright white sea ice (~0.85) with dark open ocean (~0.06).",
          "Does lower albedo mean more reflection or more absorption of sunlight?",
        ],
        explanation:
          "Bright ice has a **high albedo (~0.85)**, reflecting most solar energy, whereas dark open seawater has a **low albedo (~0.06)** and absorbs ~94% of incident sunlight. Melting ice therefore boosts heat absorption, driving further warming and more melting (**positive feedback**).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q13",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "As Arctic temperatures rise, deep layers of frozen peat and permafrost thaw. Which microbial process turns thawing permafrost into a potent positive climate feedback?",
        options: [
          "Enhanced photosynthesis by frozen lichens locking atmospheric nitrogen into bedrock",
          "Rapid calcification by marine corals converting methane gas into solid limestone",
          "Increased nitrogen fixation converting soil methane directly into atmospheric oxygen",
          "Microbial decomposition of thawed organic matter releasing methane (CH₄) and carbon dioxide",
        ],
        answerIndex: 3,
        hints: [
          "Permafrost contains vast reserves of ancient undecayed organic matter.",
          "Which greenhouse gas do anaerobic methanogenic archaea produce in waterlogged thawed soils?",
        ],
        explanation:
          "Thawing permafrost wakes dormant saprotrophs and **anaerobic methanogens** that decompose ancient organic carbon, releasing **CH₄** (which has a much stronger per-molecule warming impact than CO₂) and **CO₂**, amplifying greenhouse warming further.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q14",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "In warming European springs, oak budburst and winter moth caterpillar peaks occur two weeks earlier than in 1980, yet migratory pied flycatchers still arrive on almost the same calendar dates, lowering chick survival. What causes this phenological mismatch?",
        options: [
          "Plants and insects respond to rising spring temperatures, whereas bird migration is cued by photoperiod",
          "Migratory birds respond faster to warming temperatures than oak trees can shift budburst",
          "Climate warming has shortened spring day length in northern Europe by roughly two weeks",
          "Winter moth caterpillars have evolved resistance to digestive enzymes in bird stomachs",
        ],
        answerIndex: 0,
        hints: [
          "Does global climate change alter the length of day (photoperiod) on a given calendar date?",
          "Compare the environmental cue used by insects/plants with the cue used by long-distance migrants.",
        ],
        explanation:
          "Oak trees and caterpillars time development using **temperature** (advancing earlier as springs warm), whereas migratory birds trigger departure using **photoperiod (day length)**, which is unaffected by climate warming — uncoupling predator breeding from peak prey abundance.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q15",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "challenge",
        guideRef: "stability-climate-change",
        question:
          "Which statement accurately explains BOTH how ocean warming causes coral bleaching AND how dissolved atmospheric CO₂ impairs coral skeleton growth?",
        options: [
          "Warming dissolves CaCO₃ skeletons directly, while higher ocean pH kills coral polyps",
          "Lower pH expels zooxanthellae algae, while ocean warming increases carbonate ion supply",
          "Warming triggers expulsion of mutualistic zooxanthellae, while carbonic acid lowers carbonate ions",
          "Warming increases dissolved oxygen toxicity, while CO₂ promotes excessive coral calcification",
        ],
        answerIndex: 2,
        hints: [
          "Identify what corals lose when they turn white ('bleach') during marine heatwaves.",
          "Write the ocean acidification equilibrium: `CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻`, and check what extra `H⁺` does to `CO₃²⁻`.",
        ],
        explanation:
          "Marine heat stress causes corals to expel photosynthetic ***Symbiodinium* zooxanthellae** (**coral bleaching**), depriving corals of organic nutrients. Separately, absorbed CO₂ forms **carbonic acid**, releasing `H⁺` ions that lower pH and bind carbonate ions (`CO₃²⁻`), hindering **CaCO₃** calcification.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q16",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "During a summer track race, an athlete's core body temperature rises above 37 °C. Which pair of hypothalamic negative-feedback responses accelerates heat loss?",
        options: [
          "Vasoconstriction of skin arterioles together with involuntary skeletal muscle shivering",
          "Vasodilation of skin arterioles together with increased sweat secretion for evaporative cooling",
          "Vasoconstriction of skin arterioles together with elevated thyroxin secretion from the thyroid",
          "Contraction of hair erector muscles together with increased brown adipose tissue respiration",
        ],
        answerIndex: 1,
        hints: [
          "To lose excess heat to the air, should warm blood flow closer to the skin surface or deeper inside?",
          "Recall how water evaporating from the skin surface removes latent heat energy.",
        ],
        explanation:
          "When hypothalamic thermoreceptors detect elevated core temperature, effectors trigger **vasodilation** of skin arterioles (routing warm blood near the skin surface to boost heat radiation) and **sweat gland secretion** (removing thermal energy via evaporative cooling). A common mistake is reversing vasodilation and vasoconstriction under heat stress.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q17",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In a human family pedigree, two parents who BOTH show a rare genetic condition have an unaffected son and an unaffected daughter. What does this trio definitively prove about the allele?",
        options: [
          "The allele must be autosomal recessive because unaffected children hide recessive alleles",
          "The allele must be X-linked recessive because both parents transmitted X chromosomes",
          "The allele must be codominant because two distinct phenotypes appear within one family",
          "The allele must be dominant because both affected parents are heterozygotes passing a recessive allele",
        ],
        answerIndex: 3,
        hints: [
          "Test the recessive hypothesis: if the trait were recessive (`aa × aa`), could an unaffected child ever be born?",
          "Now test the dominant hypothesis: can two heterozygous affected parents (`Aa × Aa`) produce an `aa` child?",
        ],
        explanation:
          "Two **affected** parents producing an **unaffected** child definitively prove the condition is **dominant**: both parents must be heterozygous (`Aa`) and each contributed a hidden recessive allele (`a`) to their unaffected (`aa`) children. Students often confuse this with the opposite rule (unaffected parents → affected child = recessive).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q18",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Commercial hunting in the 19th century reduced northern elephant seals to fewer than 30 individuals. Although numbers have since rebounded above 150,000, the species exhibits remarkably low genetic diversity. Which mechanism caused this loss of alleles?",
        options: [
          "Population bottleneck, where catastrophic decline left a small random sample of original alleles",
          "Founder effect, where a tiny subgroup migrated across an ocean to colonise a new island",
          "Disruptive selection, where hunting favoured both the smallest and largest adult body sizes",
          "Assortative mating, where surviving seals refused to breed with genetically similar relatives",
        ],
        answerIndex: 0,
        hints: [
          "Did the population shrink catastrophically in place, or did a small subset disperse to a brand-new isolated habitat?",
          "Recall the two named forms of genetic drift.",
        ],
        explanation:
          "A **population bottleneck** occurs when a catastrophic event (overhunting, disease, volcanic eruption) slashes population size so survivors retain only a tiny random sample of the original gene pool. A classic student trap is confusing a bottleneck (drastic decline in situ) with the **founder effect** (colonisation of a new isolated habitat).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q19",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "As global mean temperatures rise across mountain ranges, alpine wildflowers and pikas shift their distributions upward in elevation. Why does this range shift create a severe 'summit trap' extinction risk?",
        options: [
          "Higher mountain elevations receive less sunlight, preventing alpine plants from photosynthesising",
          "Upslope migration shrinks available cool habitat area until species run out of higher elevation",
          "Cooler mountain peaks accumulate toxic concentrations of atmospheric carbon dioxide and methane",
          "Upslope movement lowers soil albedo, freezing the roots of alpine plants during summer months",
        ],
        answerIndex: 1,
        hints: [
          "Think about the conical geometry of a mountain: does land area increase or decrease as you climb higher?",
          "Once a cold-adapted species reaches the very top of a peak and warming continues, where can it move?",
        ],
        explanation:
          "Climate warming pushes species **poleward** and **upslope** to track cooler temperatures. Because mountain surface area narrows toward the peak, montane species face a **summit trap**: suitable cool habitat progressively shrinks and vanishes once populations reach the summit. A common misconception is assuming higher altitudes become too dark for photosynthesis.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q20",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Conservationists restore drained northern peatlands by blocking drainage ditches to raise the water table. How does rewetting peat bogs mitigate anthropogenic climate change?",
        options: [
          "Flooding supplies abundant dissolved oxygen that converts peat directly into insoluble limestone",
          "Standing water increases surface albedo to match Arctic sea ice, reflecting 85% of sunlight",
          "Waterlogged, anaerobic, acidic conditions inhibit saprotrophic decomposers, keeping carbon stored",
          "Rewetted mosses immediately eliminate methane-producing archaea by raising bog pH above 9",
        ],
        answerIndex: 2,
        hints: [
          "What happens to millennia of accumulated peat organic matter when drainage exposes it to oxygen?",
          "How do waterlogged, low-oxygen, acidic bog conditions affect saprotrophic bacteria and fungi?",
        ],
        explanation:
          "Drained peat exposes ancient organic carbon to oxygen, enabling rapid aerobic decomposition and massive CO₂ release. Blocking ditches restores **waterlogged, anaerobic, acidic** conditions that strongly inhibit **saprotrophic decomposers**, preserving millennia of sequestered carbon. A common trap is confusing peatland carbon preservation with oxygen-rich breakdown or alkaline conditions.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q21",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "During the severe 1977 drought on Daphne Major in the Galápagos Islands, small soft seeds became scarce while large hard seeds remained abundant. Which sequence accurately explains how average beak depth increased in the *Geospiza fortis* finch population by 1978?",
        options: [
          "Pre-existing variation in beak depth allowed deeper-beaked finches to crack hard seeds, survive, and pass deeper-beak alleles to offspring",
          "Individual finches stretched and thickened their beaks by chewing hard seeds and inherited that acquired wear directly",
          "The drought triggered directed mutations in finch egg cells specifically encoding deeper, stronger beaks",
          "Shallow-beaked finches consciously migrated to mainland forests to avoid competing for tough seeds",
        ],
        answerIndex: 0,
        hints: [
          "Eliminate any Lamarckian phrasing claiming individuals change during their lifetime or mutate 'because they need to'.",
          "Trace pre-existing heritable variation → selection pressure → differential survival and reproduction.",
        ],
        explanation:
          "Natural selection operates strictly on **pre-existing heritable variation**: birds that already possessed alleles for deeper, stronger beaks survived the 1977 drought by cracking hard *Tribulus* seeds and produced more offspring, raising the frequency of deeper-beak alleles in the next generation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q22",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Male red deer grow heavy antlers to wrestle rival stags for access to mates, whereas peahens select peacocks with the most symmetrical, iridescent trains. Which row correctly classifies these two mechanisms of sexual selection?",
        options: [
          "Stag antlers = intersexual mate choice; peacock train = intrasexual competition",
          "Stag antlers = abiotic selection pressure; peacock train = asexual cloning",
          "Stag antlers = intrasexual competition; peacock train = intersexual mate choice",
          "Stag antlers = random mutation; peacock train = interspecific mutualism",
        ],
        answerIndex: 2,
        hints: [
          "Use Latin roots: 'intra-' means within one sex (male vs male), whereas 'inter-' means between the two sexes (female choosing male).",
        ],
        explanation:
          "Direct male–male combat using antlers is **intrasexual competition** (competition within one sex), whereas females evaluating elaborate ornamental plumage such as peacock trains is **intersexual mate choice** (selection between sexes). Both can evolve even when traits incur a survival cost.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q23",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In 19th-century industrial Britain, coal soot darkened birch tree bark and the dark (melanic) form of the peppered moth (*Biston betularia*) increased sharply in frequency. What was the primary **selection pressure** driving this evolutionary shift?",
        options: [
          "Coal soot chemically dyed light moth wings black and mutated their DNA directly",
          "Visual predation by insectivorous birds removed light moths more easily against soot-darkened bark",
          "Dark moths photosynthesized using coal soot particles while light moths starved",
          "Light moths voluntarily stopped reproducing until Clean Air legislation restored pale bark",
        ],
        answerIndex: 1,
        hints: [
          "Identify the biotic factor that caused differential survival between light and dark moths resting on tree trunks.",
          "Remember that camouflage alters vulnerability to visual predators.",
        ],
        explanation:
          "Soot-blackened bark destroyed the camouflage of pale peppered moths, making them far easier for visual bird predators to spot and eat. Pre-existing dark melanic moths survived better on blackened trees, reproduced more, and increased melanic allele frequency; Clean Air laws later reversed this selection pressure.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q24",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "During cultural eutrophication of a freshwater lake following heavy nitrate and phosphate fertilizer runoff, what **directly** causes mass mortality of fish and aquatic invertebrates?",
        options: [
          "Nitrate ions immediately react with dissolved oxygen to precipitate solid nitrogen gas",
          "Floating algae consume all dissolved carbon dioxide so fish cannot photosynthesize",
          "Excess phosphate turns lake water hypertonic, causing all freshwater fish to crenate instantly",
          "Aerobic saprotrophic bacteria decomposing dead algae and plants surge in respiration, depleting dissolved oxygen",
        ],
        answerIndex: 3,
        explanation:
          "Fertilizer runoff triggers an algal bloom that blocks light to submerged plants. When dense algae and plants die, **aerobic saprotrophic bacteria** multiply rapidly to decompose the organic detritus, causing biochemical oxygen demand (BOD) to spike and driving dissolved oxygen down to hypoxic/anoxic levels that suffocate fish and invertebrates.",
        hints: [
          "Follow the complete eutrophication cascade past the initial algal bloom.",
          "Which organisms consume massive amounts of dissolved O₂ when dense algae and submerged plants die?",
        ],
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q25",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Surface water in an agricultural watershed contains **0.004 ppm** of DDT. Lipid tissue sampled from a fish-eating bald eagle at the top of the local food web contains **14.0 ppm** of DDT. What is the overall biomagnification factor (BMF) from water to bald eagle?",
        options: [
          "350",
          "56",
          "3,500",
          "35,000",
        ],
        answerIndex: 2,
        explanation:
          "Apply the biomagnification factor formula BMF = C_predator ÷ C_prey (or water): 14.0 ppm ÷ 0.004 ppm = 14,000 ÷ 4 = 3,500. Shifting the decimal point by one place yields the common distractor traps 350 or 35,000.",
        hints: [
          "Divide the toxin concentration in the bald eagle (14.0 ppm) by the concentration in water (0.004 ppm).",
          "Multiply numerator and denominator by 1000 to simplify: 14,000 ÷ 4.",
        ],
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q26",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Ecologists warn that clearing roughly 20–25% of the Amazon rainforest could push the remaining intact forest across an irreversible **tipping point** into dry tropical savanna. What self-reinforcing mechanism drives this collapse?",
        options: [
          "Deforestation reduces tree transpiration and recycled rainfall, lengthening dry seasons and increasing fires that destroy more forest",
          "Clearing trees raises soil nitrogen so rapidly that savanna grasses outcompete mature rainforest canopy trees overnight",
          "Removing forest increases surface albedo so steeply that the Amazon basin freezes into Arctic tundra",
          "Lost tree roots halt atmospheric nitrogen fixation, eliminating all oxygen from the regional troposphere",
        ],
        answerIndex: 0,
        explanation:
          "Amazon rainforest trees recycle nearly half of regional precipitation through **transpiration**. Large-scale clearing weakens this moisture recycling, prolonging dry seasons, elevating tree mortality and wildfire frequency, and removing yet more canopy — a positive feedback loop flipping the biome into an alternative stable savanna state.",
        hints: [
          "Recall how dense rainforest canopies recycle regional rainfall back into the atmosphere.",
          "Trace how drier air and wildfires further reduce tree cover in a positive feedback loop.",
        ],
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q27",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "stability-climate-change",
        question:
          "Which statement accurately distinguishes **bioaccumulation** from **biomagnification** for a persistent pollutant such as methylmercury?",
        options: [
          "Bioaccumulation occurs only in terrestrial ecosystems, whereas biomagnification occurs only in marine food chains",
          "Bioaccumulation increases toxin concentration across higher trophic levels, whereas biomagnification occurs inside one organism",
          "Bioaccumulation applies strictly to biodegradable nutrients, whereas biomagnification applies strictly to dissolved nitrates",
          "Bioaccumulation is buildup inside a single organism over its lifetime, whereas biomagnification is increasing concentration up successive trophic levels",
        ],
        answerIndex: 3,
        explanation:
          "**Bioaccumulation** tracks the progressive concentration increase of a persistent substance within an **individual organism** over time when uptake outpaces excretion. **Biomagnification** describes the sharp multiplication of toxin concentration across **higher trophic levels** in a food chain because each consumer eats many times its own mass of food, most of which is lost through respiration and egestion while the persistent toxin is retained.",
        hints: [
          "Contrast 'within ONE individual over time' versus 'across MULTIPLE trophic levels up a food chain'.",
        ],
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m2-q28",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "stability-climate-change",
        question:
          "Summer sunlight delivers **320 W m⁻²** to a high-mountain valley. Bright glacier ice has an albedo of **0.80**, whereas exposed dark alpine rock underneath has an albedo of **0.15**. How much **more** solar power per m² is absorbed once glacier melt exposes the dark rock?",
        options: [
          "64 W m⁻²",
          "208 W m⁻²",
          "272 W m⁻²",
          "256 W m⁻²",
        ],
        answerIndex: 1,
        explanation:
          "Absorbed fraction = 1 − albedo. Glacier ice absorbs 320 × (1 − 0.80) = 320 × 0.20 = 64 W m⁻². Dark alpine rock absorbs 320 × (1 − 0.15) = 320 × 0.85 = 272 W m⁻². The additional solar power absorbed = 272 − 64 = 208 W m⁻². Reporting 272 W m⁻² forgets to subtract the 64 W m⁻² already absorbed by glacier ice.",
        hints: [
          "Compute absorbed power for each surface using Power_abs = 320 × (1 − albedo).",
          "Subtract glacier ice absorption (64 W m⁻²) from dark rock absorption (272 W m⁻²).",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3 — HL EXTENSIONS (15 questions)
  // answerIndex distribution: [3,1,2,0,1, 3,0,2,1,3, 2,0,3,1,2] -> 0:3, 1:4, 2:4, 3:4
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m3",
    title: "MCQ Set 3 — HL Mastery: Nephron, Linked Genes, χ² & Hardy–Weinberg",
    level: "HL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q01",
        kind: "mcq",
        level: "HL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During human fertilisation, what are the distinct roles of the acrosome reaction and the cortical reaction?",
        options: [
          "Acrosome prevents polyspermy by hardening the membrane; cortical digests follicle cells",
          "Acrosome triggers meiosis I in the egg; cortical releases progesterone into the oviduct",
          "Acrosome fuses sperm and egg nuclei directly; cortical propels the sperm flagellum forward",
          "Acrosome digests the zona pellucida for entry; cortical hardens it to prevent polyspermy",
        ],
        answerIndex: 3,
        hints: [
          "Order the two events: first one sperm must penetrate the glycoprotein coat; second, extra sperm must be locked out.",
          "Where are cortical granules located — in the sperm head or beneath the egg plasma membrane?",
        ],
        explanation:
          "Hydrolytic enzymes released during the sperm's **acrosome reaction** digest a path through the **zona pellucida**. Immediately upon sperm–egg membrane fusion, egg **cortical granules** release enzymes that cross-link glycoproteins, hardening the zona pellucida to block **polyspermy**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q02",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Why does an implanting human blastocyst secrete human chorionic gonadotropin (hCG) during the first eight weeks of pregnancy?",
        options: [
          "To trigger uterine myometrium contractions that move the embryo down the oviduct",
          "To prevent degeneration of the corpus luteum so progesterone maintains the endometrium",
          "To stimulate anterior pituitary FSH release so new follicles ovulate during pregnancy",
          "To replace placental oxygen transport across the umbilical artery before week eight",
        ],
        answerIndex: 1,
        hints: [
          "What normally happens to the corpus luteum around Day 25 if no pregnancy occurs?",
          "Which hormone is detected by home pregnancy test strips and keeps progesterone high early on?",
        ],
        explanation:
          "**hCG** mimics LH to rescue the **corpus luteum**, ensuring continuous **progesterone** and oestrogen secretion that preserves the uterine endometrium until the developing **placenta** takes over hormone synthesis around weeks 8–12.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q03",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Which hormonal sequence accurately represents the positive feedback loop driving human childbirth (parturition)?",
        options: [
          "High progesterone stimulates oxytocin secretion, which relaxes uterine smooth muscle",
          "Cervical stretch triggers FSH release, which softens the fetal skull during delivery",
          "Cervical stretch triggers oxytocin release, strengthening myometrium contractions and stretch",
          "Oxytocin stimulates corpus luteum growth, raising progesterone to halt labour contractions",
        ],
        answerIndex: 2,
        hints: [
          "Does progesterone inhibit or promote uterine contractions during pregnancy?",
          "Follow the loop: fetal head presses cervix → stretch receptors → posterior pituitary → hormone → uterine wall.",
        ],
        explanation:
          "At term, falling progesterone lifts uterine inhibition; pressure of the fetal head stretches the cervix, sending nerve impulses to the posterior pituitary to secrete **oxytocin**. Oxytocin drives stronger **myometrium** contractions, increasing cervical stretch and triggering even more oxytocin until birth completes.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q04",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Why are plasma proteins such as albumin normally absent from glomerular filtrate in Bowman's capsule despite high filtration pressure?",
        options: [
          "The negatively charged basement membrane and podocyte slits block large plasma proteins",
          "Plasma proteins are actively pumped back out of Bowman's capsule by ATP carrier pumps",
          "The afferent arteriole is narrower than the efferent arteriole, preventing protein entry",
          "Proteases inside capillary fenestrations hydrolyse plasma proteins before filtration",
        ],
        answerIndex: 0,
        hints: [
          "Identify the three physical layers of the glomerular filtration barrier.",
          "Which structural feature acts as the primary molecular size-and-charge filter?",
        ],
        explanation:
          "Although a wider afferent arteriole and narrower efferent arteriole generate high hydrostatic pressure, the negatively charged **basement membrane** and narrow filtration slits between **podocyte** foot processes retain large plasma proteins and blood cells inside the capillary.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q05",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "How are epithelial cells of the proximal convoluted tubule (PCT) structurally adapted to selectively reabsorb 100% of filtered glucose and amino acids?",
        options: [
          "Thick impermeable keratinised walls preventing any osmotic movement of water",
          "Dense apical microvilli for large surface area and abundant mitochondria for Na⁺-cotransport",
          "Wide fenestrated pores allowing bulk passive flow of blood cells back into capillaries",
          "ADH-sensitive aquaporin channels that actively pump glucose directly into the medulla",
        ],
        answerIndex: 1,
        hints: [
          "Selective reabsorption relies on active Na⁺ pumping to power secondary cotransport.",
          "Which organelle supplies ATP, and which membrane foldings maximise transport area?",
        ],
        explanation:
          "PCT epithelial cells possess a brush border of **microvilli** (maximising surface area for cotransporters) and abundant **mitochondria** supplying ATP for basolateral Na⁺/K⁺ pumps that drive Na⁺-linked **glucose and amino acid** reabsorption.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q06",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "challenge",
        guideRef: "reproduction-homeostasis",
        question:
          "How does the countercurrent multiplier of the Loop of Henle establish a hypertonic interstitial fluid in the kidney medulla?",
        options: [
          "The descending limb actively pumps Na⁺ out while remaining completely impermeable to water",
          "Both descending and ascending limbs actively transport water out into surrounding capillaries",
          "The ascending limb passively absorbs urea while releasing water by osmosis into the cortex",
          "The descending limb loses water by osmosis while the water-impermeable ascending limb pumps out Na⁺/Cl⁻",
        ],
        answerIndex: 3,
        hints: [
          "Match each limb (descending vs ascending) with its permeability to water and ions.",
          "Which limb builds the salty medulla without letting water dilute it?",
        ],
        explanation:
          "The **descending limb** is permeable to water (water exits by osmosis into the salty medulla, concentrating filtrate) while the **ascending limb** is **impermeable to water** and actively pumps **Na⁺ and Cl⁻** out into the medulla, multiplying the osmotic gradient up to ~1,200 mOsm kg⁻¹.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q07",
        kind: "mcq",
        level: "HL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "After sweating heavily during a marathon without drinking fluids, what homeostatic response occurs in a healthy runner's kidneys?",
        options: [
          "Posterior pituitary ADH rises, inserting collecting duct aquaporins to produce concentrated urine",
          "Anterior pituitary ADH falls, closing collecting duct aquaporins to produce dilute urine",
          "Posterior pituitary ADH falls, increasing water excretion to lower blood solute potential",
          "Adrenal ADH rises, stopping glomerular ultrafiltration completely until water is consumed",
        ],
        answerIndex: 0,
        hints: [
          "Sweating raises blood solute concentration (lowers blood water potential).",
          "Recall which gland releases ADH and what ADH does to collecting duct permeability.",
        ],
        explanation:
          "High blood osmolarity stimulates hypothalamic osmoreceptors → **posterior pituitary** secretes more **ADH** → collecting duct cells insert **aquaporins** → increased osmotic water reabsorption into the hypertonic medulla → small volume of **concentrated (hypertonic) urine**.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q08",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In pea plants, tall stem (`T`) is dominant to dwarf (`t`), and round seed (`R`) is dominant to wrinkled (`r`). The two genes assort independently. In the dihybrid cross `TtRr × TtRr`, what percentage of offspring are expected to be tall with wrinkled seeds (`T_rr`)?",
        options: [
          "6.25% ({{1/16}} of the offspring)",
          "56.25% ({{9/16}} of the offspring)",
          "18.75% ({{3/16}} of the offspring)",
          "25.0% ({{4/16}} of the offspring)",
        ],
        answerIndex: 2,
        hints: [
          "Multiply the two independent monohybrid probabilities: `P(T_)` × `P(rr)`.",
          "From `Tt × Tt`, `P(T_) = 3/4`; from `Rr × Rr`, `P(rr) = 1/4`.",
        ],
        explanation:
          "Under independent assortment (`9 : 3 : 3 : 1`), the probability of tall (`T_`) is {{3/4}} and wrinkled (`rr`) is {{1/4}}, giving {{(3/4) * (1/4) = 3/16 = 18.75%}}. Note that `9/16` (56.25%) is tall round, and `1/16` (6.25%) is dwarf wrinkled.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q09",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "A test cross of a dihybrid heterozygous fly (`AB / ab × ab / ab`) yields 1,000 offspring: 415 `AB`, 405 `ab`, 92 `Ab`, and 88 `aB`. What is the recombination frequency between loci A and B?",
        options: [
          "9.2% based solely on the single largest recombinant phenotype class",
          "18.0% based on combining both recombinant classes divided by 1,000",
          "41.5% based on the most abundant parental phenotype class in the cross",
          "82.0% based on summing the two parental classes divided by 1,000",
        ],
        answerIndex: 1,
        hints: [
          "Which two classes are the **recombinants** — the abundant pair or the rare pair?",
          "Add BOTH recombinant counts together before dividing by total offspring (1,000).",
        ],
        explanation:
          "The two rare classes (`92 Ab + 88 aB = 180`) are the **recombinants** formed by prophase I crossing over. Recombination frequency = {{(180 / 1000) * 100% = 18.0%}}. Using 82.0% mistakenly uses the parental types.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q10",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "A student conducts a χ² goodness-of-fit test on a dihybrid cross with 4 phenotypic categories (`p = 0.05` critical values: `df = 2 → 5.991`, `df = 3 → 7.815`, `df = 4 → 9.488`) and obtains {{χ^2 = 12.40}}. What is the correct statistical conclusion?",
        options: [
          "Use `df = 4`; fail to reject `H₀` because deviation is due to random sampling chance",
          "Use `df = 2`; accept `H₀` because the genes definitely assort independently",
          "Use `df = 3`; fail to reject `H₀` because `12.40` is larger than `7.815`",
          "Use `df = 3`; reject `H₀` because observed counts differ significantly from expected",
        ],
        answerIndex: 3,
        hints: [
          "Recall {{df = n - 1}}, where `n` is the number of phenotypic categories.",
          "When {{χ^2 > χ^2_crit}}, is the difference statistically significant (`p < 0.05`)?",
        ],
        explanation:
          "With 4 phenotypic categories, {{df = 4 - 1 = 3}}, giving critical value **7.815** at `p = 0.05`. Since {{12.40 > 7.815}}, `p < 0.05` and we **reject the null hypothesis (`H₀`)**: the observed ratio departs significantly from expected independent assortment.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q11",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "An unlinked dihybrid test cross (`AaBb × aabb`) produces 200 offspring distributed across the 4 phenotypes as: **58, 42, 54, and 46**. What is the calculated χ² value against a 1 : 1 : 1 : 1 hypothesis (critical value at `df = 3`, `p = 0.05` is `7.815`)?",
        options: [
          "{{χ^2 = 1.60}}, so reject the null hypothesis of independent assortment",
          "{{χ^2 = 16.0}}, so reject the null hypothesis and infer autosomal linkage",
          "{{χ^2 = 3.20}}, so fail to reject the null hypothesis of independent assortment",
          "{{χ^2 = 6.40}}, so reject the null hypothesis at the 5% significance level",
        ],
        answerIndex: 2,
        hints: [
          "Expected count per category is {{E = 200 / 4 = 50}}.",
          "Square the deviations `(O − E)`: `+8`, `−8`, `+4`, `−4`, sum their squares, and divide by `50`.",
        ],
        explanation:
          "Expected count `E = 50` for each class. Deviations are `+8, −8, +4, −4`. {{χ^2 = (64 + 64 + 16 + 16) / 50 = 160 / 50 = 3.20}}. Since {{3.20 <= 7.815}}, we **fail to reject `H₀`** — the variation is consistent with random chance under independent assortment.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q12",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In a large population in Hardy–Weinberg equilibrium, **16%** of individuals exhibit a recessive autosomal phenotype (`aa`). What percentage of the population are heterozygous carriers (`Aa`)?",
        options: [
          "48%, because `q = 0.4`, `p = 0.6`, and `2pq = 0.48`",
          "24%, because `q = 0.4`, `p = 0.6`, and `pq = 0.24`",
          "32%, because doubling the 16% recessive phenotype gives carriers",
          "36%, because `p = 0.6` and `p² = 0.36` represents heterozygotes",
        ],
        answerIndex: 0,
        hints: [
          "Start with {{q^2 = 0.16}} and take the square root to get `q`.",
          "Remember heterozygote frequency is **`2pq`**, not `pq` or `p²`!",
        ],
        explanation:
          "{{q^2 = 0.16}} → {{q = sqrt(0.16) = 0.4}} → {{p = 1 - 0.4 = 0.6}}. Heterozygote frequency is {{2pq = 2 * 0.6 * 0.4 = 0.48}} (**48%**). The 24% trap omits the factor of 2 in `2pq`, while 36% is `p²` (`AA`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q13",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A recessive genetic disorder occurs in **1 in 400** individuals ({{q^2 = 0.0025}}) in a city of 10,000 people assumed to be in Hardy–Weinberg equilibrium. How many heterozygous carriers (`Aa`) are expected in this city?",
        options: [
          "25 carriers, equal to the number of homozygous recessive individuals",
          "50 carriers, obtained by doubling the number of affected individuals",
          "475 carriers, calculated from `pq × 10,000` without the factor of 2",
          "950 carriers, calculated from `q = 0.05`, `p = 0.95`, and `2pq × 10,000`",
        ],
        answerIndex: 3,
        hints: [
          "Find {{q = sqrt(1 / 400) = sqrt(0.0025)}} first.",
          "Compute {{p = 1 - q}}, then multiply {{2pq}} by `10,000`.",
        ],
        explanation:
          "{{q^2 = 1/400 = 0.0025}} → {{q = 0.05}} and {{p = 0.95}}. Carrier frequency is {{2pq = 2 * 0.95 * 0.05 = 0.095}} (9.5%). Out of 10,000 people, expected carriers = {{0.095 * 10000 = 950}}.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q14",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Which condition directly violates one of the five Hardy–Weinberg equilibrium assumptions and shifts observed genotype proportions away from `p² : 2pq : q²`?",
        options: [
          "Random mating across an isolated population of one million diploid individuals",
          "Assortative mating in which organisms preferentially mate with similar phenotypes",
          "Equal survival and equal reproductive output across all three diploid genotypes",
          "Absence of immigration, emigration, and new point mutations over ten generations",
        ],
        answerIndex: 1,
        hints: [
          "Review the 5 HWE assumptions: large size, random mating, no mutation, no gene flow, no selection.",
          "Three choices actually *satisfy* HWE assumptions — pick the single violation!",
        ],
        explanation:
          "**Assortative mating** (preferential mating with similar phenotypes) violates the **random mating** assumption, increasing homozygosity (`AA` and `aa`) and depressing heterozygote frequency (`2pq`) relative to Hardy–Weinberg expectations.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q15",
        kind: "mcq",
        level: "HL",
        commandTerm: "Analyse",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In Cameroon, African black-bellied seedcracker finches feed on either very soft sedge seeds or very hard sedge seeds, with no intermediate seed hardness available. Birds with medium-sized beaks crack both poorly and starve more often. What evolutionary pattern results?",
        options: [
          "Stabilizing selection converging all finches onto a single intermediate beak width",
          "Genetic drift eliminating both small-beaked and large-beaked homozygotes randomly",
          "Disruptive selection generating a bimodal beak-size distribution with two distinct peaks",
          "Hardy–Weinberg equilibrium maintaining constant intermediate beak frequencies forever",
        ],
        answerIndex: 2,
        hints: [
          "Which phenotypes have the highest survival: small, medium, or large beaks?",
          "Selection against the intermediate phenotype splits the distribution into two peaks.",
        ],
        explanation:
          "When **both extremes** (very small and very large beaks) outperform the intermediate phenotype, **disruptive selection** increases variance and produces a **bimodal distribution**, potentially driving reproductive divergence.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q16",
        kind: "mcq",
        level: "HL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Within human testes, what are the distinct physiological roles of Sertoli cells and Leydig cells during spermatogenesis?",
        options: [
          "Sertoli cells nourish developing spermatozoa; Leydig cells secrete testosterone",
          "Sertoli cells secrete testosterone; Leydig cells digest the egg zona pellucida",
          "Sertoli cells divide by meiosis into sperm; Leydig cells secrete anterior pituitary FSH",
          "Sertoli cells form the acrosome cap; Leydig cells store mature sperm inside the epididymis",
        ],
        answerIndex: 0,
        hints: [
          "One cell type lines the seminiferous tubules supporting maturing germ cells, while the interstitial cell type is endocrine.",
          "Remember: **L**eydig cells respond to **L**H by secreting testosterone.",
        ],
        explanation:
          "**Sertoli cells** inside the seminiferous tubules nourish and protect developing spermatozoa throughout spermatogenesis, whereas interstitial **Leydig cells** secrete **testosterone**. A frequent exam trap is swapping the roles of Sertoli and Leydig cells or assuming Sertoli cells undergo meiosis themselves.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q17",
        kind: "mcq",
        level: "HL",
        commandTerm: "Predict",
        difficulty: "challenge",
        guideRef: "reproduction-homeostasis",
        question:
          "A resting student rapidly drinks 1.5 dm³ of pure water, lowering blood solute concentration (raising blood water potential). Which osmoregulatory response follows in the kidneys?",
        options: [
          "Posterior pituitary ADH rises, inserting aquaporins so a small volume of hypertonic urine forms",
          "Posterior pituitary ADH rises, pumping extra water into the collecting duct to make dilute urine",
          "Hypothalamic osmoreceptors halt glomerular ultrafiltration until all excess water is respired",
          "Posterior pituitary ADH falls, reducing collecting duct aquaporins so abundant dilute urine forms",
        ],
        answerIndex: 3,
        hints: [
          "When blood is already too dilute, should the kidneys reabsorb MORE water or LESS water?",
          "Recall that ADH is *anti*-diuretic — it promotes water retention, not water excretion.",
        ],
        explanation:
          "Low blood osmolarity inhibits hypothalamic osmoreceptors, lowering **posterior pituitary ADH** secretion. With fewer **aquaporins** in collecting duct apical membranes, less water leaves by osmosis into the medulla, yielding a large volume of **dilute (hypotonic) urine**. A classic misconception is thinking high ADH makes dilute urine.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q18",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "Two autosomal genes are linked in **repulsion (trans)** phase (`Ab / aB`). A test cross `Ab / aB × ab / ab` yields 1,000 offspring: **410 `Ab`, 390 `aB`, 105 `AB`, and 95 `ab`**. What is the recombination frequency between loci A and B?",
        options: [
          "10.5%, calculated using only the double-dominant recombinant class divided by 1,000",
          "20.0%, because `AB` and `ab` are the rare recombinants totalling 200 out of 1,000",
          "51.5%, because `Ab` and `AB` represent all offspring carrying the dominant `A` allele",
          "80.0%, because `Ab` and `aB` are always treated as recombinant classes in every cross",
        ],
        answerIndex: 1,
        hints: [
          "In a repulsion-phase heterozygote (`Ab / aB`), which allele pairs sit together on the parental chromosomes?",
          "Identify the two **least frequent** classes (`AB` and `ab`), add them together, and divide by 1,000.",
        ],
        explanation:
          "In **repulsion (`Ab / aB`)**, the abundant classes (`410 Ab` and `390 aB`) are the **parental** combinations, while the rare classes (`105 AB` and `95 ab`, total = 200) are the **recombinants** generated by prophase I crossing over. Thus {{RF = (200 / 1000) * 100% = 20.0%}}. A major HL trap is assuming `AB` and `ab` are always parental, which would wrongly give 80%.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q19",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In an isolated population of **1,000** beetles in Hardy–Weinberg equilibrium, **90** beetles have recessive matte wing covers (`mm`) while **910** have dominant shiny wing covers (`MM` or `Mm`). How many beetles are expected to be **homozygous dominant (`MM`)**?",
        options: [
          "490 beetles, because `q = 0.30`, `p = 0.70`, and `p² × 1,000 = 490`",
          "420 beetles, because `q = 0.30`, `p = 0.70`, and `2pq × 1,000 = 420`",
          "828 beetles, because `p = 0.91` and squaring `0.91` gives `0.828`",
          "910 beetles, because every shiny beetle must carry two dominant `M` alleles",
        ],
        answerIndex: 0,
        hints: [
          "Always start from the unambiguous homozygous recessive proportion: {{q^2 = 90 / 1000 = 0.09}}.",
          "Find `q = sqrt(0.09)`, then `p = 1 − q`, and multiply **`p²`** (not `2pq`) by 1,000.",
        ],
        explanation:
          "{{q^2 = 90 / 1000 = 0.09}} → {{q = sqrt(0.09) = 0.30}} → {{p = 1 - 0.30 = 0.70}}. Expected homozygous dominant (`MM`) count = {{p^2 * 1000 = 0.49 * 1000 = 490}} beetles (while `420` are heterozygous `Mm` and `90` are `mm`; `490 + 420 + 90 = 1,000`). A classic trap is treating `0.91` as `p` rather than `p² + 2pq`.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m3-q20",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In West African regions with endemic *Plasmodium falciparum* malaria, the sickle-cell allele (`Hb^S`) stays near 10–15% despite high mortality in `Hb^S Hb^S` homozygotes. Why does this allele stay so much more common than other harmful recessive alleles?",
        options: [
          "Malaria parasites induce directed mutations converting `Hb^A` into `Hb^S` inside human gametes",
          "Complete genetic drift in large urban populations fixes `Hb^S` independently of malaria survival",
          "Heterozygote advantage gives `Hb^A Hb^S` carriers malaria resistance while avoiding severe sickling",
          "Assortative mating ensures `Hb^S Hb^S` individuals reproduce faster than all other genotypes",
        ],
        answerIndex: 2,
        hints: [
          "Compare the survival fitness of all three genotypes (`Hb^A Hb^A`, `Hb^A Hb^S`, `Hb^S Hb^S`) where malaria is endemic.",
          "Which genotype gains protection against severe malaria without suffering full sickle-cell disease?",
        ],
        explanation:
          "Under **heterozygote advantage (balancing selection)**, `Hb^A Hb^S` heterozygotes resist severe *Plasmodium falciparum* malaria better than `Hb^A Hb^A` homozygotes while avoiding the severe anaemia of `Hb^S Hb^S`, preserving both alleles in the gene pool. A common trap is attributing this adaptive equilibrium to random genetic drift or pathogen-induced mutation.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4 — SL CORE MASTERY & APPLICATIONS (20 questions)
  // answerIndex distribution: [1,3,0,2,1, 0,3,2,1,0, 2,3,1,0,3, 2,0,1,3,2] -> 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m4",
    title: "MCQ Set 4 — Core Mastery & Applications (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q01",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "A commercial banana plantation is propagated entirely by asexual vegetative cuttings. Why is this clonal crop far more vulnerable to a newly emerged fungal blight than a sexually reproducing wild plant population?",
        options: [
          "Asexually propagated plants lack cell walls and cannot perform mitotic repair after injury",
          "Clonal offspring are genetically identical, leaving little heritable variation for selection",
          "Vegetative cuttings produce haploid tissues that cannot express dominant resistance genes",
          "Asexual reproduction doubles the mutation rate until every plant becomes sterile within a year",
        ],
        answerIndex: 1,
        hints: [
          "Compare the genetic similarity of offspring produced by mitosis versus meiosis and random fertilisation.",
          "If every individual shares the exact same genotype and is susceptible to one fungus, what happens to the population?",
        ],
        explanation:
          "**Asexual reproduction** (mitosis, budding, vegetative propagation) rapidly generates genetically identical clones suited to stable habitats, but eliminates the meiotic recombination and random fertilisation that provide **heritable variation** against new pathogens. A common trap is thinking asexual plants are haploid or incapable of mitosis.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q02",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During Days 6–11 (the mid-follicular phase) of a 28-day human menstrual cycle, moderate rising oestrogen from the developing follicle lowers anterior pituitary FSH secretion. What is the physiological significance of this negative feedback?",
        options: [
          "It immediately ruptures the uterine endometrium to begin a second period of menstruation",
          "It triggers premature breakdown of the corpus luteum before fertilisation can take place",
          "It stimulates high progesterone release from the anterior pituitary to block sperm motility",
          "It prevents additional ovarian follicles from maturing alongside the single dominant follicle",
        ],
        answerIndex: 3,
        hints: [
          "What does FSH stimulate inside the ovary during early follicular growth?",
          "Why do humans typically ovulate only one mature oocyte per cycle rather than dozens?",
        ],
        explanation:
          "During the mid-follicular phase, moderate **oestrogen** exerts **negative feedback** on anterior pituitary **FSH**, preventing recruitment of extra follicles so normally only one dominant follicle reaches ovulation. Students often assume oestrogen only causes positive feedback; the switch to positive feedback occurs only at peak sustained oestrogen on Days 12–13.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q03",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During in vitro fertilisation (IVF), after fertilised embryos are transferred into the patient's uterus, clinicians prescribe supplemental progesterone. What is the main purpose of this treatment?",
        options: [
          "To maintain a thick, vascular, secretory endometrium suitable for embryo implantation",
          "To trigger an immediate pituitary LH surge that induces superovulation of extra follicles",
          "To digest the zona pellucida around the transferred embryo so mitosis can begin",
          "To stimulate anterior pituitary FSH release so menstruation restarts within 48 hours",
        ],
        answerIndex: 0,
        hints: [
          "Which hormone preserves the thickened uterine lining during the luteal phase of a natural cycle?",
          "Notice this step happens *after* egg retrieval and laboratory fertilisation.",
        ],
        explanation:
          "Supplemental **progesterone** maintains a thick, vascular, secretory **endometrium** ready for embryo implantation and prevents premature shedding of the uterine lining. A common student mistake is confusing post-transfer progesterone support with earlier **FSH** injections (used for superovulation) or the hCG/LH trigger (used to mature oocytes).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q04",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "A botanist examines a grass flower with dull reduced petals, no nectar or scent, long exposed anthers hanging outside the flower, feathery stigmas, and vast quantities of lightweight dry pollen. How is this species pollinated?",
        options: [
          "Animal ingestion of fleshy sweet fruits followed by seed excretion in new soil",
          "Insect mutualism attracted by bright ultraviolet nectar guides and sticky pollen",
          "Wind pollination dispersing abundant light pollen onto large feathery stigmas",
          "Explosive seed pod dehiscence shooting pollen directly into the embryo sac",
        ],
        answerIndex: 2,
        hints: [
          "Why would a flower invest no energy in bright petals, scent, or nectar?",
          "What shape of stigma acts like a wide net to catch airborne pollen grains?",
        ],
        explanation:
          "**Wind-pollinated** plants such as grasses conserve energy by lacking bright petals, scent, and nectar while producing exposed anthers, feathery high-surface-area stigmas, and abundant light pollen. A common trap is confusing wind pollination adaptations with insect-pollinated flowers (bright petals, nectar, sticky pollen) or seed dispersal.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q05",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During prolonged fasting or endurance exercise, blood glucose concentration drops below ~4 mmol dm⁻³. How does pancreatic glucagon restore blood glucose toward its homeostatic setpoint?",
        options: [
          "By moving GLUT4 transporters into adipose cell membranes and converting blood glucose into stored glycogen",
          "By stimulating liver glycogenolysis and gluconeogenesis to release glucose into the bloodstream",
          "By inhibiting pancreatic alpha cells so liver cells permanently halt cellular respiration",
          "By stimulating skeletal muscles to excrete excess amino acids directly into glomerular filtrate",
        ],
        answerIndex: 1,
        hints: [
          "Look closely at the metabolic terms: *-lysis* means breakdown, and *neo-genesis* means building new glucose.",
          "Which organ stores glycogen and synthesises glucose from amino acids and glycerol to supply the blood?",
        ],
        explanation:
          "Low blood glucose stimulates pancreatic **α cells** to secrete **glucagon**, which triggers liver cells to hydrolyse stored glycogen (**glycogenolysis**) and synthesise glucose from amino acids and glycerol (**gluconeogenesis**), releasing glucose into the blood. A classic exam trap is mixing up **glycogenesis** (building glycogen, driven by insulin) with **glycogenolysis** (breaking down glycogen, driven by glucagon).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q06",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "inheritance-linked-chi",
        question:
          "In a monohybrid cross between two heterozygotes (`Aa × Aa`) exhibiting complete dominance, how does the F₂ genotypic ratio compare with the F₂ phenotypic ratio?",
        options: [
          "The genotypic ratio is `1 : 2 : 1` (`AA : Aa : aa`), whereas the phenotypic ratio is `3 : 1`",
          "The genotypic ratio is `3 : 1` (`AA : aa`), whereas the phenotypic ratio is `1 : 2 : 1`",
          "Both the genotypic ratio and the phenotypic ratio are identically `1 : 1` across offspring",
          "The genotypic ratio is `9 : 3 : 3 : 1`, whereas the phenotypic ratio is `1 : 1 : 1 : 1`",
        ],
        answerIndex: 0,
        hints: [
          "List the four squares of a Punnett grid for `Aa × Aa`: `AA`, `Aa`, `Aa`, `aa`.",
          "Under complete dominance, which two genotypes look phenotypically identical?",
        ],
        explanation:
          "Crossing `Aa × Aa` produces 1 `AA` : 2 `Aa` : 1 `aa` (**genotypic ratio 1 : 2 : 1**). Because `AA` and `Aa` both show the dominant phenotype under complete dominance, the **phenotypic ratio is 3 : 1**. Students commonly reverse genotypic and phenotypic ratios or confuse complete dominance with codominance (where phenotypic ratio is also 1 : 2 : 1).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q07",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Two parents both have blood group A, yet their newborn daughter has blood group O. What must the parents' genotypes be, and what is the probability that their next child will also have blood group O?",
        options: [
          "Both parents are `I^A I^A`, and the next child has a 0% probability of blood group O",
          "One parent is `I^A I^A` and the other is `I^A i`, giving a 50% probability of blood group O",
          "Both parents are `I^A i`, and the next child has a 50% probability of blood group O",
          "Both parents are `I^A i`, and the next child has a 25% probability of blood group O",
        ],
        answerIndex: 3,
        hints: [
          "A blood group O child has genotype `ii` — where must each `i` allele come from?",
          "Each pregnancy is an independent genetic event: draw the Punnett grid for `I^A i × I^A i`.",
        ],
        explanation:
          "A blood group O child (`ii`) must inherit one `i` allele from each parent, proving both blood group A parents are heterozygous (`I^A i`). Crossing `I^A i × I^A i` gives `I^A I^A`, `I^A i`, `I^A i`, `ii` — so every future child has an independent **25%** chance of blood group O. A frequent trap is assuming having one group O child alters the next child's probability or claiming two group A parents cannot have a group O child.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q08",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Two partners both express A and B surface antigens simultaneously on their red blood cells (`I^A I^B × I^A I^B`). What proportion of their offspring is predicted to express this same codominant AB phenotype?",
        options: [
          "100%, because both parents carry exclusively codominant alleles and no recessive allele",
          "25%, because only one quadrant of the Punnett grid combines `I^A` with `I^B`",
          "50%, because the cross yields 25% `I^A I^A`, 50% `I^A I^B`, and 25% `I^B I^B`",
          "75%, because `I^A` and `I^B` combine in three of the four Punnett grid squares",
        ],
        answerIndex: 2,
        hints: [
          "Set up a 2 × 2 Punnett grid for gametes (`I^A`, `I^B`) × (`I^A`, `I^B`).",
          "Count how many of the four equally likely squares contain BOTH `I^A` and `I^B`.",
        ],
        explanation:
          "Crossing `I^A I^B × I^A I^B` gives four equally likely outcomes: `I^A I^A` for blood group A, `I^A I^B` and `I^B I^A` for blood group AB, and `I^B I^B` for blood group B — a 1 : 2 : 1 ratio with **50% codominant AB** and 0% group O. A common student trap is assuming two AB parents must produce 100% AB offspring, overlooking homozygous `I^A I^A` and `I^B I^B` combinations.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q09",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Red–green colour blindness is X-linked recessive (`X^b`). A colour-blind woman (`X^b X^b`) and a man with normal colour vision (`X^B Y`) have children. Which outcome is predicted?",
        options: [
          "50% of their sons and 50% of their daughters will inherit red–green colour blindness",
          "100% of their sons will be colour-blind, and 100% of their daughters will be unaffected carriers",
          "None of their sons will be colour-blind, and 100% of their daughters will be colour-blind",
          "100% of their sons will be unaffected carriers, and 50% of their daughters will be affected",
        ],
        answerIndex: 1,
        hints: [
          "Which X chromosome MUST the mother (`X^b X^b`) pass to EVERY child, regardless of sex?",
          "Check what the father (`X^B Y`) passes to sons (`Y`) versus daughters (`X^B`).",
        ],
        explanation:
          "An affected mother (`X^b X^b`) passes `X^b` to every child. Sons inherit `Y` from their father, becoming `X^b Y` (**100% colour-blind**), whereas daughters inherit `X^B` from their father, becoming `X^B X^b` (**100% unaffected carriers**). A common trap is predicting 50% affected sons, forgetting the mother is homozygous `X^b X^b` rather than a carrier.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q10",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "A genetic counsellor confirms a rare disorder in a family is recessive, and observes an affected mother who has an unaffected son. Why does this single parent–child pair rule out X-linked recessive inheritance?",
        options: [
          "An `X^h X^h` mother can only pass `X^h` to her sons, so every son would have to be affected",
          "A son inherits his sole X chromosome from his father, who must therefore be a hidden carrier",
          "X-linked recessive conditions can never appear in female parents because females have two X chromosomes",
          "Unaffected sons always inherit two Y chromosomes that mask maternal X-linked recessive alleles",
        ],
        answerIndex: 0,
        hints: [
          "If the trait were X-linked recessive, what would the affected mother's genotype be?",
          "Where does a male (`XY`) inherit his single X chromosome from — his mother or his father?",
        ],
        explanation:
          "Under X-linked recessive inheritance, an affected mother must be homozygous (`X^h X^h`) and passes `X^h` to **100% of her sons**, making every son `X^h Y` (affected). Observing an **unaffected son** therefore falsifies X-linked recessive inheritance and confirms **autosomal recessive**. A frequent mistake is thinking a father can donate a protective `X^H` to his son (fathers donate `Y` to sons).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q11",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "warmup",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In natural selection, which pair correctly matches an **abiotic** selection pressure with a **biotic** selection pressure?",
        options: [
          "Predation by hawks (abiotic) and competition for mates (biotic)",
          "Fungal infection in roots (abiotic) and prolonged summer drought (biotic)",
          "Severe prolonged drought (abiotic) and predation by insectivorous birds (biotic)",
          "Antibiotic drug exposure (biotic) and freezing winter temperatures (biotic)",
        ],
        answerIndex: 2,
        hints: [
          "*Abiotic* refers to non-living physical or chemical factors; *biotic* refers to living organisms.",
          "Check every pair to ensure the non-living factor is listed first and the living-organism interaction second.",
        ],
        explanation:
          "**Abiotic** selection pressures are non-living environmental factors such as drought, temperature extremes, or antibiotics, whereas **biotic** selection pressures arise from living organisms such as predators, pathogens, and competitors. A common error is misclassifying antibiotics or temperature as biotic factors.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q12",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Male red deer stags expend huge metabolic energy growing heavy antlers every spring and summer to battle rival males for control of breeding harems in the autumn rut. Which specific mechanism of selection drives antler size?",
        options: [
          "Artificial selection imposed by human hunters selecting smaller stags for breeding",
          "Intersexual mate choice based solely on female preference for symmetrical fur patterns",
          "Stabilizing selection eliminating all stags with antlers above the population average",
          "Intrasexual competition in which males fight rivals of the same sex for mating access",
        ],
        answerIndex: 3,
        hints: [
          "Check the Latin prefixes: *intra-* means *within* the same sex; *inter-* means *between* opposite sexes.",
          "Are stags competing directly against other males, or displaying passively for female inspection?",
        ],
        explanation:
          "Male–male combat with antlers is classic **intrasexual competition** (competition *within* one sex for access to mates), a branch of **sexual selection**. Students often confuse **intrasexual** competition (rival males fighting, e.g. stag antlers) with **intersexual** mate choice (females selecting ornate males, e.g. peacock trains).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q13",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Which statement accurately explains the relationship between individual organisms and populations during evolution by natural selection?",
        options: [
          "Individual organisms alter their own alleles during life, and populations inherit acquired changes",
          "Natural selection acts on phenotypes of individuals, whereas populations evolve as allele frequencies shift",
          "Natural selection acts directly on isolated DNA bases without influencing individual survival or fertility",
          "Populations remain genetically static while individual animals evolve into new species during adulthood",
        ],
        answerIndex: 1,
        hints: [
          "Does a single organism's inherited genotype change because of natural selection during its lifetime?",
          "At what biological level are **allele frequencies** measured across generations?",
        ],
        explanation:
          "Natural selection acts on the **phenotypes of individual organisms** (determining who survives and reproduces), whereas **evolution** occurs at the **population** level as heritable allele frequencies change across generations. A classic exam mistake is Lamarckian phrasing claiming that individual animals evolve or alter their genes during life.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q14",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Why is **overproduction of offspring** a critical step in Darwin's mechanism of evolution by natural selection?",
        options: [
          "Producing more offspring than resources support drives competition and differential survival",
          "Producing extra offspring causes random mutations to become directed toward helpful traits",
          "Large litter sizes prevent meiosis from undergoing crossing over during gamete formation",
          "Overproduction eliminates all predators so every individual reproduces at identical rates",
        ],
        answerIndex: 0,
        hints: [
          "What would happen if food, space, and water were completely unlimited for every newborn organism?",
          "Link excess offspring to competition and survival of advantageous heritable variants.",
        ],
        explanation:
          "Because organisms produce more offspring than limited environmental resources can support, **competition** (a struggle for survival) arises so individuals carrying advantageous heritable alleles survive and leave disproportionately more fertile offspring. A common misconception is assuming overproduction generates targeted mutations rather than intensifying selection among existing variants.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q15",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "warmup",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Wild mustard (*Brassica oleracea*) was bred over centuries into broccoli, kale, cabbage, and Brussels sprouts by farmers repeatedly saving seeds from plants with enlarged flower buds, leaves, or stems. What process produced these distinct crops?",
        options: [
          "Ecological primary succession transforming coastal weeds into climax woodland trees",
          "Random genetic drift driven solely by accidental floods across European farmland",
          "Intrasexual competition among wild cabbage plants for insect pollinators",
          "Artificial selection (selective breeding) with humans intentionally choosing breeding parents",
        ],
        answerIndex: 3,
        hints: [
          "Who determined which plants reproduced and passed alleles to the next generation?",
          "Recall the classic IB crop example demonstrating rapid phenotypic divergence under human direction.",
        ],
        explanation:
          "**Artificial selection (selective breeding)** occurs when humans intentionally select parents expressing desired traits to breed across generations, rapidly shifting allele frequencies (as in *Brassica oleracea*, dairy cattle, and high-yield rice). Students sometimes confuse selective breeding with genetic drift, overlooking that human choice is non-random and directional.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q16",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "As an alpine glacier retreats, bare crushed bedrock is exposed with zero soil or organic matter. How do pioneer species such as lichens and mosses initiate primary ecological succession on this moraine?",
        options: [
          "They import deep woodland topsoil from nearby valleys via underground root networks",
          "They release high-albedo ice crystals that shade the rock until oak acorns germinate directly",
          "They tolerate harsh conditions, weather rock, trap dust, and add organic humus when they die",
          "They consume all mineral nutrients in bedrock so later herbaceous plants cannot compete",
        ],
        answerIndex: 2,
        hints: [
          "What is completely missing on bare volcanic lava or glacial moraine that shrubs and trees require?",
          "Trace how living and dying lichens physically and chemically modify barren rock surfaces.",
        ],
        explanation:
          "In **primary succession**, hardy **pioneer species** (lichens and mosses) tolerate extreme abiotic stress, chemically and physically weather bare rock, trap windblown dust, and contribute organic **humus** when they die — progressively building soil depth and water retention for later plants. A common trap is assuming trees can colonise unweathered rock without soil formation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q17",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "As a terrestrial community progresses from early pioneer stages toward a mature climax woodland during primary succession, which set of ecosystem properties increases?",
        options: [
          "Soil organic matter, gross primary productivity, total biomass, species richness, and food-web complexity",
          "Bare rock exposure, abiotic temperature extremes, soil erosion, and pioneer lichen dominance",
          "Dissolved biochemical oxygen demand, toxic pesticide biomagnification, and surface albedo",
          "Rate of soil loss, reliance on wind-blown spores, and single-species monoculture cover",
        ],
        answerIndex: 0,
        hints: [
          "Compare a barren lichen-covered lava field with a multi-layered mature forest.",
          "Think about soil depth, total living mass, productivity, and how many feeding interactions exist.",
        ],
        explanation:
          "Across **primary succession** from pioneer community to climax woodland, **soil organic matter, gross primary productivity (GPP), total biomass, species richness, and food-web complexity all increase**, stabilising microclimate and nutrient cycling. A common misconception is assuming pioneer species remain dominant or that total biomass declines at climax.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q18",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Ecologists warn that clearing roughly 20–25% of the Amazon rainforest could push the remaining forest past an irreversible tipping point into dry savanna. What positive feedback drives this shift?",
        options: [
          "Tree removal boosts cloud reflection, freezing the Amazon basin into permanent tundra",
          "Reduced forest transpiration lowers regional rainfall, increasing drought, fire, and further tree loss",
          "Cleared pastures pump excess oxygen into rivers, causing rapid freshwater eutrophication",
          "Deforestation immediately triples soil humus depth, encouraging giant kelp colonisation",
        ],
        answerIndex: 1,
        hints: [
          "How do Amazon trees actively recycle up to half of the basin's own rainfall ('flying rivers')?",
          "Trace what happens to humidity, dry-season length, and wildfires once substantial canopy is cleared.",
        ],
        explanation:
          "Amazon trees recycle huge volumes of moisture via **transpiration**. Past a critical deforestation threshold, reduced evapotranspiration lowers regional rainfall and humidity, driving droughts and fires that kill additional trees — a **positive feedback** locking the basin into a drier **savanna** alternative state. Students often miss that the forest actively sustains its own rainfall regime.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q19",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Which statement accurately distinguishes the **enhanced greenhouse effect** from **stratospheric ozone depletion**?",
        options: [
          "Greenhouse warming is caused by CFCs trapping UV rays; ozone depletion is caused by CO₂ cooling the poles",
          "Both processes describe identical holes in the ozone layer letting more long-wave infrared enter from space",
          "Ozone depletion traps outgoing infrared heat; the enhanced greenhouse effect blocks ultraviolet sunlight",
          "Enhanced greenhouse warming involves CO₂ and CH₄ trapping outgoing long-wave IR; ozone depletion involves CFCs increasing incoming UV",
        ],
        answerIndex: 3,
        hints: [
          "Match the exact atmospheric pollutants (`CO₂`/`CH₄` vs `CFCs`) with the exact radiation wavelengths (`long-wave IR` vs `UV`).",
          "Remember that ozone depletion does NOT cause global warming by letting extra heat 'through an ozone hole'.",
        ],
        explanation:
          "The **enhanced greenhouse effect** is driven by greenhouse gases (`CO₂`, `CH₄`, `H₂O`, `N₂O`) absorbing and re-emitting outgoing **long-wave infrared** radiation from Earth's surface, whereas **stratospheric ozone depletion** is caused by **CFCs** breaking down ozone and allowing more **UV radiation** to reach Earth. Confusing these two distinct phenomena is one of the most common IB exam errors.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q20",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "stability-climate-change",
        question:
          "Arctic summer sunlight delivers {{250}} W m⁻² to the ocean surface. Bright sea ice has an albedo of {{0.85}}, whereas dark open seawater has an albedo of {{0.06}}. How much **more** solar power per m² is absorbed by open seawater than by sea ice?",
        options: [
          "{{37.5}} W m⁻², because open seawater reflects 85% of incident sunlight",
          "{{150.0}} W m⁻², because open seawater absorbs exactly 60% more solar energy",
          "{{197.5}} W m⁻², because seawater absorbs {{235}} W m⁻² compared with {{37.5}} W m⁻² for sea ice",
          "{{235.0}} W m⁻², because bright sea ice reflects 100% of incoming solar radiation",
        ],
        answerIndex: 2,
        hints: [
          "Use {{I_abs = I_in * (1 - a)}} separately for sea ice (`a = 0.85`) and open seawater (`a = 0.06`).",
          "Subtract the sea ice absorbed power from the seawater absorbed power to find the extra heat absorbed.",
        ],
        explanation:
          "Sea ice absorbs {{250 * (1 - 0.85) = 250 * 0.15 = 37.5}} W m⁻², whereas open seawater absorbs {{250 * (1 - 0.06) = 250 * 0.94 = 235.0}} W m⁻². The increase in absorbed power is {{235.0 - 37.5 = 197.5}} W m⁻². A frequent calculation trap is reporting `235.0` W m⁻² (total seawater absorption) without subtracting the `37.5` W m⁻² already absorbed by sea ice.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q21",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Which comparison accurately distinguishes **Type 1 diabetes** from **Type 2 diabetes** in human blood glucose homeostasis?",
        options: [
          "Type 1 results from target cells ignoring glucagon, whereas Type 2 results from autoimmune destruction of pancreatic α cells",
          "Type 1 is managed strictly by carbohydrate restriction alone, whereas Type 2 always requires immediate pancreatic islet transplants",
          "Type 1 results from autoimmune destruction of pancreatic β cells preventing insulin secretion, whereas Type 2 results from target-cell insulin resistance",
          "Type 1 develops exclusively from high-sugar adult diets, whereas Type 2 is caused by viral destruction of liver glycogen stores",
        ],
        answerIndex: 2,
        explanation:
          "In **Type 1 diabetes** (typically early onset), autoimmune attack destroys insulin-secreting pancreatic **β cells**, requiring monitored insulin injections. In **Type 2 diabetes** (strongly linked to diet, obesity, and genetics), the pancreas initially produces insulin, but target liver, muscle, and adipose cells develop **insulin resistance** (downregulated or unresponsive insulin receptors).",
        hints: [
          "Recall which pancreatic cells secrete insulin (β cells) and which type of diabetes destroys them.",
          "Contrast absence of insulin production (Type 1) with unresponsive target-cell receptors (Type 2).",
        ],
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m4-q22",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Why does human adult height exhibit **continuous variation** forming a smooth bell-shaped distribution across a population, whereas ABO blood group exhibits **discontinuous variation**?",
        options: [
          "Adult height is governed by a single recessive allele on the X chromosome without environmental input",
          "ABO blood group is controlled by twenty additive polygenes interacting strongly with childhood nutrition",
          "Adult height changes randomly after puberty due to somatic mutations in bone cells",
          "Adult height is controlled by many additive genes (polygenic inheritance) modified by environmental factors such as nutrition",
        ],
        answerIndex: 3,
        explanation:
          "Traits governed by **multiple genes** acting additively (**polygenic inheritance**, e.g., adult height and human skin pigmentation) generate numerous intermediate phenotypes that environmental influences (diet, health, UV light) smooth into a continuous bell-shaped distribution. Single-locus traits such as ABO blood group produce distinct discrete categories.",
        hints: [
          "Distinguish single-gene inheritance (discrete categories) from multi-gene additive inheritance.",
          "Consider how environmental factors such as nutrition further smooth polygenic traits.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5 — MIXED SL & HL DATA ANALYSIS & MECHANISM (20 questions)
  // answerIndex distribution: [2,0,3,1,2, 3,0,1,2,3, 0,2,1,3,0, 1,3,2,0,1] -> 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m5",
    title: "MCQ Set 5 — Mixed SL & HL Data Analysis & Mechanism",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q01",
        kind: "mcq",
        level: "SL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Viable barley seeds are submerged completely beneath 15 cm of stagnant, boiled-and-cooled water at an optimal 22 °C, yet none germinate after ten days. Which abiotic factor is limiting germination?",
        options: [
          "Sunlight needed by seed coat chloroplasts to synthesise gibberellin immediately",
          "Water required to rehydrate the aleurone layer and activate stored starch reserves",
          "Oxygen needed for aerobic cellular respiration to supply ATP to the growing embryo",
          "Carbon dioxide required for amylase to hydrolyse cellulose into soluble sucrose",
        ],
        answerIndex: 2,
        hints: [
          "Recall the three abiotic conditions necessary for seed germination: water, suitable temperature, and one dissolved gas.",
          "Boiling water drives out dissolved gases; why does an active embryo need that gas before green leaves appear?",
        ],
        explanation:
          "Germination requires **water** (rehydration and gibberellin activation), suitable **temperature** (enzyme activity), and **oxygen** for **aerobic respiration** to generate ATP for rapid embryonic growth. Boiling removes dissolved O₂, blocking germination even at optimal moisture and warmth. A common trap is thinking seeds require sunlight or CO₂ before leaves emerge.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q02",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Following fertilisation of an egg cell inside the ovary of a flowering plant, which structures develop from the **ovule** and the **ovary**, respectively?",
        options: [
          "The ovule develops into the seed, and the surrounding ovary develops into the fruit",
          "The ovule develops into the fruit, and the surrounding ovary develops into the seed",
          "The ovule develops into the anther, and the surrounding ovary develops into the stigma",
          "The ovule develops into the pollen tube, and the surrounding ovary becomes the zygote",
        ],
        answerIndex: 0,
        hints: [
          "Picture slicing an apple or tomato open: the protective seeds sit *inside* the fleshy fruit wall.",
          "Match the inner structure (ovule) with the inner post-fertilisation structure, and outer (ovary) with outer.",
        ],
        explanation:
          "After fertilisation, the diploid zygote develops into the embryo, the **ovule** matures into the **seed**, and the surrounding **ovary** develops into the **fruit** (aiding seed dispersal). Students frequently swap ovule and ovary under exam pressure.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q03",
        kind: "mcq",
        level: "HL",
        commandTerm: "Outline",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During human oogenesis, at which two stages of meiosis does an oocyte normally arrest before completing meiotic division?",
        options: [
          "Arrests in anaphase I during childhood and arrests in telophase II prior to menstruation",
          "Arrests in metaphase I during puberty and arrests in prophase II during embryonic implantation",
          "Arrests in prophase II in fetal life and completes meiosis I only after the blastocyst implants",
          "Arrests in prophase I during fetal life and arrests in metaphase II until fertilisation occurs",
        ],
        answerIndex: 3,
        hints: [
          "When does oogenesis begin in human females, and which meiotic stage pauses until puberty?",
          "When is the secondary oocyte finally triggered to finish meiosis II?",
        ],
        explanation:
          "Human **oogenesis** begins during fetal development, arresting primary oocytes in **prophase I** until puberty; one follicle resumes per cycle and arrests again in **metaphase II**, completing meiosis II only when penetrated by a sperm at **fertilisation**. A frequent HL trap is assuming meiosis II finishes prior to ovulation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q04",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "How does the relative diameter of the blood vessels entering and leaving a kidney glomerulus generate the driving force for ultrafiltration in Bowman's capsule?",
        options: [
          "A narrower afferent arteriole and wider efferent arteriole create negative suction pressure",
          "A wider afferent arteriole and narrower efferent arteriole create high hydrostatic pressure",
          "Equal arteriole diameters allow active ATP pumps in blood cells to push urea outward",
          "A wider efferent arteriole slows blood flow so plasma proteins diffuse passively into filtrate",
        ],
        answerIndex: 1,
        hints: [
          "Compare the inflow vessel (**a**fferent = **a**rriving) and outflow vessel (**e**fferent = **e**xiting).",
          "What happens to fluid pressure inside a capillary knot when the exit pipe is narrower than the entry pipe?",
        ],
        explanation:
          "Because the incoming **afferent arteriole** has a wider lumen than the outgoing **efferent arteriole**, resistance to outflow builds **high glomerular hydrostatic pressure**, forcing water and small solutes across fenestrations, the basement membrane, and podocyte slits into Bowman's capsule. Swapping afferent and efferent diameters is a common HL error.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q05",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "reproduction-homeostasis",
        question:
          "An adult's kidneys have a constant glomerular filtration rate of {{100}} cm³ min⁻¹. When hydrated (low ADH), {{98.5%}} of filtrate is reabsorbed; when dehydrated (high ADH), {{99.7%}} is reabsorbed. By what factor does the urine production rate decrease from the hydrated state to the dehydrated state?",
        options: [
          "A 1.2-fold decrease, from {{1.5}} cm³ min⁻¹ down to {{1.25}} cm³ min⁻¹",
          "A 2-fold decrease, from {{0.6}} cm³ min⁻¹ down to {{0.3}} cm³ min⁻¹",
          "A 5-fold decrease, from {{1.5}} cm³ min⁻¹ down to {{0.3}} cm³ min⁻¹",
          "A 12-fold decrease, from {{3.6}} cm³ min⁻¹ down to {{0.3}} cm³ min⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the **unreabsorbed** percentage in each state: `100% − 98.5%` vs `100% − 99.7%`.",
          "Multiply each unreabsorbed fraction by `100 cm³ min⁻¹`, then divide the hydrated rate by the dehydrated rate.",
        ],
        explanation:
          "Hydrated urine rate = {{100 * (1 - 0.985) = 1.5}} cm³ min⁻¹; dehydrated urine rate = {{100 * (1 - 0.997) = 0.3}} cm³ min⁻¹. Comparing the two gives {{1.5 / 0.3 = 5}}, a **5-fold decrease** driven by ADH-induced aquaporin insertion. A frequent trap is subtracting percentages (`1.2%`) and mistaking that absolute change (`1.2` cm³ min⁻¹) for the fold-change factor.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q06",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Haemophilia is X-linked recessive (`X^h`). A heterozygous carrier woman (`X^H X^h`) and an unaffected man (`X^H Y`) are expecting a baby whose sex is not yet known. What is the probability that their baby will be a **son with haemophilia (`X^h Y`)**?",
        options: [
          "0%, because an unaffected father passes a dominant allele to every child",
          "50%, because half of all maternal gametes carry the recessive `X^h` allele",
          "75%, because three of four Punnett outcomes contain at least one `X^H` or `Y`",
          "25%, because only one of four equally likely offspring genotypes is `X^h Y`",
        ],
        answerIndex: 3,
        hints: [
          "Notice the baby's sex is NOT yet known — consider ALL four offspring possibilities in the Punnett square!",
          "List the four equally probable outcomes from `X^H X^h × X^H Y`: `X^H X^H`, `X^H X^h`, `X^H Y`, `X^h Y`.",
        ],
        explanation:
          "From `X^H X^h × X^H Y`, the four equally likely offspring outcomes are `X^H X^H` (unaffected girl), `X^H X^h` (carrier girl), `X^H Y` (unaffected boy), and `X^h Y` (affected boy) — so the probability of an affected son out of **all children** is {{1/4 = 25%}}. A classic exam trap is answering `50%`, which is the conditional probability *given* the child is already known to be a boy.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q07",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Why is human ABO blood group inheritance cited as a simultaneous example of BOTH **multiple alleles** and **codominance**?",
        options: [
          "Three alleles (`I^A`, `I^B`, `i`) exist at one locus, and `I^A` and `I^B` are both fully expressed in AB",
          "Two separate chromosomes carry blood genes, and `i` blends halfway with `I^A` to make intermediate antigens",
          "Every diploid person inherits all three alleles (`I^A`, `I^B`, `i`) simultaneously on homologous chromosomes",
          "Multiple environmental factors alter blood type continuously across a smooth bell-shaped curve",
        ],
        answerIndex: 0,
        hints: [
          "Check how many alleles exist in the *population* at this single gene locus (even though one diploid person only carries two).",
          "Look at the red blood cell surface antigens of an `I^A I^B` heterozygote.",
        ],
        explanation:
          "ABO blood group shows **multiple alleles** because three alleles (`I^A`, `I^B`, `i`) exist at one gene locus in the population, and **codominance** because `I^A` and `I^B` are both fully and equally expressed on red blood cells in genotype `I^A I^B`. A common misconception is claiming a single diploid person carries all three alleles simultaneously.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q08",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In maize, purple kernel (`A`) is dominant over yellow (`a`), and smooth kernel (`B`) is dominant over shrunken (`b`). The two loci assort independently. If `AaBb × AaBb` produces **480** kernels, how many are expected to be purple and smooth (`A_B_`)?",
        options: [
          "90 kernels, corresponding to {{3/16}} of the F₂ generation",
          "270 kernels, corresponding to {{9/16}} of the F₂ generation",
          "30 kernels, corresponding to {{1/16}} of the F₂ generation",
          "360 kernels, corresponding to {{3/4}} of the F₂ generation",
        ],
        answerIndex: 1,
        hints: [
          "Recall the unlinked dihybrid F₂ ratio (`9 : 3 : 3 : 1`) and note that `9 + 3 + 3 + 1 = 16`.",
          "Multiply {{9/16}} by `480` (first divide `480` by `16`, then multiply by `9`).",
        ],
        explanation:
          "Under independent assortment (`9 : 3 : 3 : 1`), the proportion showing both dominant traits (`A_B_`) is {{(3/4) * (3/4) = 9/16}}. Out of 480 kernels, expected purple smooth kernels = {{(9/16) * 480 = 9 * 30 = 270}}. A common trap is using {{3/4}} (`360`), which calculates the monohybrid expectation for only one dominant trait.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q09",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Three autosomal genes (`P`, `Q`, and `R`) lie on the same chromosome. Test crosses reveal a recombination frequency of **8%** between `P` and `Q`, but **29%** between `P` and `R`. Why is the recombination frequency much higher between `P` and `R`?",
        options: [
          "Loci `P` and `R` sit on completely separate non-homologous chromosomes during metaphase I",
          "Crossing over selectively mutates gene `R` into recessive alleles at nearly four times the normal rate",
          "Greater physical distance between `P` and `R` increases the probability of a chiasma forming between them",
          "Closer proximity between `P` and `R` forces sister chromatids to exchange segments during mitosis",
        ],
        answerIndex: 2,
        hints: [
          "Visualise a random physical break-and-rejoin (chiasma) landing anywhere along a chromosome arm during prophase I.",
          "Is a random break more likely to fall between two loci that are very close together or far apart?",
        ],
        explanation:
          "Because chiasmata form approximately randomly along a chromosome during prophase I, the **greater the physical distance** between two linked loci, the higher the probability of crossing over occurring between them and generating recombinant gametes (`1% RF ≈ 1 cM`). A common misconception is reversing the relationship and thinking closer loci recombine more often.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q10",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "A monohybrid cross `Aa × Aa` yields **200** seedlings: **135** show the dominant phenotype and **65** show the recessive phenotype. Testing against a 3 : 1 Mendelian hypothesis (`p = 0.05` critical value at `df = 1` is **3.841**), what is `χ²` and the correct statistical decision?",
        options: [
          "{{χ^2 = 2.00}}; fail to reject `H₀` because deviations fall within random sampling chance",
          "{{χ^2 = 3.00}}; fail to reject `H₀` because `3.00` is less than the critical value `3.841`",
          "{{χ^2 = 30.00}}; reject `H₀` by summing `|O − E|` without dividing by expected counts",
          "{{χ^2 = 6.00}}; reject `H₀` because `6.00 > 3.841` indicates significant deviation from 3 : 1",
        ],
        answerIndex: 3,
        hints: [
          "Find the expected 3 : 1 counts for 200 seedlings: `E_dom = 150` and `E_rec = 50`.",
          "Compute {{(135 - 150)^2 / 150 + (65 - 50)^2 / 50}} and compare the sum with `3.841`.",
        ],
        explanation:
          "Expected counts under 3 : 1 are `E = 150` and `E = 50`. Thus {{χ^2 = (-15)^2 / 150 + 15^2 / 50 = 225 / 150 + 225 / 50 = 1.50 + 4.50 = 6.00}}. With {{df = 2 - 1 = 1}}, {{6.00 > 3.841}} (`p < 0.05`), so we **reject `H₀`**: the observed ratio departs significantly from 3 : 1. A frequent trap is dividing both terms by `100` (assuming 1 : 1) or forgetting to square `(O − E)`.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q11",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Over 15 generations of progressively colder winters, mean fur thickness in a mountain mammal population shifts steadily upward from 18 mm to 27 mm as thin-furred animals suffer higher mortality. Which mode of selection is operating?",
        options: [
          "Directional selection favouring one phenotypic extreme and shifting the population mean",
          "Stabilizing selection favouring intermediate fur thickness and keeping the mean fixed at 18 mm",
          "Disruptive selection splitting the population into bimodal hairless and thick-furred morphs",
          "Genetic drift randomly eliminating intermediate fur alleles in a constant mild climate",
        ],
        answerIndex: 0,
        hints: [
          "Did the population mean stay centred, shift consistently in one direction, or split into two separate peaks?",
          "Match this shift with the three HL modes of natural selection.",
        ],
        explanation:
          "**Directional selection** favours one extreme phenotype over the original mean and opposite extreme, steadily **shifting the population mean** toward the favoured trait (like antibiotic resistance or *Geospiza* beak depth during drought). Students often confuse directional selection with stabilizing selection (mean unchanged, variance narrows).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q12",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Field geneticists directly genotype **250** island lizards at one locus and count **100 `AA`**, **100 `Aa`**, and **50 `aa`**. Without assuming Hardy–Weinberg equilibrium, what is the exact frequency of the recessive allele `a` (`q`)?",
        options: [
          "{{q = 0.20}}, calculated simply as the fraction of homozygous recessive `aa` lizards (`50 / 250`)",
          "{{q = 0.45}}, calculated by taking the square root of `50 / 250` under an HWE assumption",
          "{{q = 0.40}}, calculated by counting `100 + 2(50) = 200` `a` alleles out of `500` total alleles",
          "{{q = 0.60}}, calculated by counting all individuals carrying at least one recessive `a` allele",
        ],
        answerIndex: 2,
        hints: [
          "Because ALL THREE genotype counts are known, do NOT take `sqrt(q²)` — count alleles directly!",
          "250 diploid lizards carry `2 × 250 = 500` alleles total; each `Aa` has one `a` and each `aa` has two `a` alleles.",
        ],
        explanation:
          "Counting alleles directly in 250 diploid individuals (`500` total alleles): number of `a` alleles = `100` (from `Aa`) + `2 × 50` (from `aa`) = `200`, giving {{q = 200 / 500 = 0.40}} (and {{p = 0.60}}). A classic HL trap is blindly applying `q = sqrt(50 / 250) ≈ 0.45`, which is invalid when observed counts depart from HWE (`50 aa` vs `40` expected).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q13",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "An autosomal recessive metabolic disorder affects **1 in 10,000** newborns ({{q^2 = 0.0001}}) in a large population in Hardy–Weinberg equilibrium. What percentage of the population are heterozygous carriers (`Aa`)?",
        options: [
          "0.02%, obtained by doubling the affected newborn prevalence (`2 × 0.01%`)",
          "1.98%, obtained from `q = 0.01`, `p = 0.99`, and `2pq = 0.0198`",
          "0.99%, obtained from `q = 0.01`, `p = 0.99`, and multiplying `p × q`",
          "1.00%, obtained directly from the recessive allele frequency `q = 0.01`",
        ],
        answerIndex: 1,
        hints: [
          "Take the square root of `0.0001` carefully: {{sqrt(1 / 10000) = 1 / 100 = 0.01}}.",
          "Compute `p = 1 − q = 0.99`, then remember the factor of `2` in `2pq` before converting to a percentage.",
        ],
        explanation:
          "{{q^2 = 0.0001}} → {{q = sqrt(0.0001) = 0.01}} → {{p = 1 - 0.01 = 0.99}}. Heterozygote frequency = {{2pq = 2 * 0.99 * 0.01 = 0.0198 = 1.98%}} (nearly 200 healthy carriers for every 1 affected newborn!). Common traps are omitting the factor of `2` (`0.99%`) or doubling `q²` directly (`0.02%`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q14",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Ellis–van Creveld syndrome (a recessive form of polydactyly) occurs at a much higher prevalence in Old Order Amish communities in Pennsylvania than in the general European populations from which they emigrated in the 1700s. What evolutionary process best accounts for this difference?",
        options: [
          "Directional natural selection favouring extra digits as a survival advantage in North American farming",
          "High gene flow continuously importing rare recessive alleles from surrounding urban populations",
          "Elevated cosmic radiation in Pennsylvania inducing identical point mutations in every family",
          "Founder effect, where a small isolated founding group happened to carry the rare allele at higher frequency",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happened when a tiny group of colonists established a reproductively isolated community.",
          "Did this allele rise in frequency because it conferred a survival advantage, or by random sampling of founders?",
        ],
        explanation:
          "The high prevalence of Ellis–van Creveld polydactyly among the Old Order Amish is a textbook **founder effect**: a tiny subgroup of original colonists randomly carried the rare recessive allele at an unrepresentative frequency, and reproductive isolation preserved that elevated frequency via **genetic drift**. Students often mistakenly try to invent an adaptive selection story for a neutral or deleterious founder trait.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q15",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Historically, human newborns with very low birth weights suffered high mortality from hypothermia and infection, while very high birth weights caused severe birth trauma. How did this pattern shape human birth weight?",
        options: [
          "Stabilizing selection selected against both extremes, preserving the intermediate mean and narrowing variance",
          "Disruptive selection favoured both very light and very heavy newborns, creating two distinct weight peaks",
          "Directional selection steadily increased average newborn mass above 6 kg across successive centuries",
          "Genetic drift eliminated intermediate birth weights randomly across every continent independently of survival",
        ],
        answerIndex: 0,
        hints: [
          "Which newborns had the highest survival: very light, intermediate (~3.4 kg), or very heavy?",
          "When BOTH extremes suffer reduced fitness, what happens to the trait's mean and spread (variance)?",
        ],
        explanation:
          "Human birth weight is the classic IB example of **stabilizing selection**: mortality at both very low and very high extremes selects against extreme alleles, keeping the **mean unchanged** while **narrowing variance**. A common trap is calling any strong survival selection 'directional' even when the mean does not move.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q16",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "A species-rich native meadow contains seven different perennial grass species and ten wild bee species. When a host-specific fungal rust wipes out one grass species, total meadow primary productivity barely drops. Which ecological property explains this resilience?",
        options: [
          "Biomagnification concentrating fungal spores exclusively inside apex predatory birds",
          "Functional redundancy, where other species performing similar ecological roles buffer the loss",
          "Arrested climax management halting nutrient cycling until the extinct grass evolves back",
          "Ocean acidification raising soil carbonate levels to sterilise all meadow fungi",
        ],
        answerIndex: 1,
        hints: [
          "What term describes having multiple species occupying overlapping functional roles inside a biodiverse ecosystem?",
          "Consider why removing one species collapses a monoculture but leaves a diverse meadow stable.",
        ],
        explanation:
          "**Biodiversity and functional redundancy** stabilise ecosystems because when one species declines, other species performing similar ecological roles (such as competing native grasses) expand and maintain productivity and nutrient cycling. Students often mistake resilience for an absence of competition or confuse it with climax arrest.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q17",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "In northern Canada and Siberia, warmer summers and prolonged droughts cause widespread boreal forest browning, bark beetle outbreaks, and intense wildfires. Why does this create a positive climate feedback loop?",
        options: [
          "Charred black soot reflects 90% of solar radiation back to space, cooling high latitudes rapidly",
          "Wildfire smoke converts atmospheric carbon dioxide directly into stable deep-ocean limestone",
          "Dead conifer trunks immediately turn into waterlogged acidic peat that blocks all microbial decay",
          "Tree mortality and fires convert northern carbon sinks into net CO₂ sources, amplifying further warming",
        ],
        answerIndex: 3,
        hints: [
          "Healthy boreal conifer forests act as major terrestrial **carbon sinks** via photosynthesis.",
          "When drought-stressed trees burn or decay after insect outbreaks, what happens to their stored carbon?",
        ],
        explanation:
          "Heat and drought stress northern conifers, driving wildfires and insect outbreaks that release stored woody carbon back to the atmosphere and convert **carbon sinks into net CO₂ sources**, reinforcing greenhouse warming (**positive feedback**). A frequent student trap is thinking wildfire smoke or soot increases albedo — dark soot actually lowers albedo and absorbs more heat.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q18",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Lipid tissue in a fish-eating osprey contains {{24}} ppm of DDT. If the overall biomagnification factor (BMF) from coastal zooplankton to osprey is **400**, what is the DDT concentration in the zooplankton?",
        options: [
          "{{9600}} ppm, obtained by multiplying predator concentration by the biomagnification factor",
          "{{0.60}} ppm, obtained by dividing 24 by 40 rather than 400",
          "{{0.06}} ppm, obtained by rearranging `BMF = C_predator / C_prey` to `24 / 400`",
          "{{16.7}} ppm, obtained by dividing the biomagnification factor by predator concentration",
        ],
        answerIndex: 2,
        hints: [
          "Start from {{BMF = C_predator / C_prey}} and solve for {{C_prey}}.",
          "Should toxin concentration at a LOWER trophic level (zooplankton) be much smaller or larger than in the apex osprey?",
        ],
        explanation:
          "Rearranging {{BMF = C_predator / C_prey}} gives {{C_prey = C_predator / BMF = 24 / 400 = 0.06}} ppm. Checking biological sense confirms zooplankton at a lower trophic level must have a far lower concentration than an apex osprey. Multiplying (`9600 ppm`) or inverting the fraction (`400 / 24 = 16.7 ppm`) are classic formula-rearrangement traps.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q19",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "How does increased uptake of atmospheric `CO₂` by surface seawater chemically impair shell and skeleton formation in marine molluscs and reef-building corals?",
        options: [
          "Dissolved `CO₂` forms carbonic acid (`H₂CO₃`), releasing `H⁺` ions that lower pH and deplete `CO₃²⁻` needed for `CaCO₃`",
          "Dissolved `CO₂` reacts with `Ca²⁺` to precipitate solid chalk across coral polyps, suffocating zooxanthellae",
          "Dissolved `CO₂` removes `H⁺` ions from seawater, raising ocean pH above 10 and denaturing coral enzymes",
          "Dissolved `CO₂` lowers seawater temperature below 0 °C, freezing symbiotic algae inside mollusc shells",
        ],
        answerIndex: 0,
        hints: [
          "Follow the equilibrium: {{CO_2 + H_2O -> H_2CO_3 -> H^+ + HCO_3^-}}.",
          "What do excess `H⁺` ions do to ocean pH and to dissolved carbonate ions (`CO₃²⁻`)?",
        ],
        explanation:
          "Atmospheric CO₂ dissolves in seawater to form **carbonic acid** (`H₂CO₃`), dissociating into `H⁺` and `HCO₃⁻`. Excess `H⁺` lowers ocean pH and combines with carbonate ions (`CO₃²⁻`), reducing the `CO₃²⁻` available for marine calcifiers to deposit **CaCO₃** shells and skeletons. A common trap is confusing acidification with rising pH or blaming acidification directly for thermal coral bleaching.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q20",
        kind: "mcq",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "Why do synthetic compounds like DDT and PCBs biomagnify dramatically across marine food chains, whereas many water-soluble biodegradable compounds do not?",
        options: [
          "DDT and PCBs actively reproduce by mitosis inside predator livers, multiplying their total mass",
          "DDT and PCBs are non-biodegradable and lipophilic, so they persist in fat rather than being excreted",
          "Water-soluble biodegradable compounds are permanently locked inside skeletal bones at the producer level",
          "Apex predators absorb water-soluble molecules exclusively through skin osmosis rather than diet",
        ],
        answerIndex: 1,
        hints: [
          "Think about the two chemical properties a pollutant needs to accumulate inside tissues without being eliminated.",
          "What happens to a water-soluble biodegradable substance inside an animal's kidneys and liver?",
        ],
        explanation:
          "Compounds such as **DDT and PCBs** biomagnify because they are **persistent (non-biodegradable)** and **lipophilic (fat-soluble)**, storing in adipose tissue faster than organisms can metabolise or excrete them. (Methylmercury biomagnifies too, but it is held by muscle protein instead of fat.) Water-soluble biodegradable compounds are broken down or excreted in urine, preventing trophic amplification. Students sometimes wrongly assume toxins chemically multiply on their own.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q21",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "How do combined oral contraceptive pills containing steady daily doses of synthetic oestrogen and progesterone prevent ovulation?",
        options: [
          "They destroy ovarian oocytes directly inside primary follicles through autoimmune lysis",
          "They maintain continuous negative feedback on the hypothalamus and anterior pituitary, suppressing FSH and preventing the LH surge",
          "They stimulate massive daily surges of FSH and LH so all ovarian follicles rupture before puberty",
          "They block pancreatic insulin secretion so uterine muscle contracts continuously every 24 hours",
        ],
        answerIndex: 1,
        hints: [
          "Recall how elevated progesterone and steady oestrogen interact with the hypothalamus and anterior pituitary.",
          "Which two pituitary hormones must rise for follicle development and Day-14 ovulation?",
        ],
        explanation:
          "Steady synthetic oestrogen and progesterone lock **negative feedback** onto the hypothalamus and anterior pituitary. Suppressing **FSH** prevents ovarian follicles from maturing, and blocking the sustained natural oestrogen spike prevents the positive-feedback **LH surge** needed for ovulation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q22",
        kind: "mcq",
        level: "SL",
        commandTerm: "Outline",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "When a dry barley seed absorbs water under suitable temperature and oxygen availability, how are its stored food reserves mobilized to support growth of the embryo?",
        options: [
          "Insulin diffuses into the endosperm and triggers glycogen synthesis from atmospheric carbon dioxide",
          "Progesterone activates lipase inside the seed coat to build insoluble cellulose from maltose",
          "Chlorophyll absorbs sunlight underground to hydrolyse proteins directly into amino acids",
          "Enzymes such as amylase hydrolyse insoluble starch in the food store into soluble sugars, which are transported to the embryo for respiration and growth",
        ],
        answerIndex: 3,
        hints: [
          "Stored starch is insoluble, so it cannot be moved to the growing embryo until it has been digested.",
          "Identify the digestive enzyme that converts insoluble starch reserves into soluble sugars.",
        ],
        explanation:
          "Water uptake rehydrates the seed tissues and activates metabolism, including hydrolytic enzymes. **Amylase** hydrolyses insoluble **starch** in the endosperm into soluble **maltose**, which is transported to the embryo and used for aerobic respiration and growth until the seedling can photosynthesize.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q23",
        kind: "mcq",
        level: "SL",
        commandTerm: "Describe",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "After an overnight 12-hour fast, blood glucose concentration begins dipping below its homeostatic setpoint (~5 mmol dm⁻³). Which pancreatic response restores normal blood glucose?",
        options: [
          "Pancreatic α cells secrete glucagon, stimulating liver cells to hydrolyse glycogen into glucose (glycogenolysis)",
          "Pancreatic β cells secrete insulin, stimulating liver cells to convert blood glucose into insoluble glycogen",
          "Pancreatic α cells secrete insulin, accelerating glucose uptake into skeletal muscle through GLUT4 transporters",
          "Pancreatic β cells secrete glucagon, inhibiting hepatic glucose release so blood glucose falls further",
        ],
        answerIndex: 0,
        hints: [
          "Match low blood glucose to the correct pancreatic islet cell type (α vs β) and hormone (glucagon vs insulin).",
          "Does the liver need to BREAK DOWN glycogen (glycogenolysis) or BUILD glycogen (glycogenesis) during fasting?",
        ],
        explanation:
          "When blood glucose falls during fasting, **α cells** in the islets of Langerhans secrete **glucagon**. Glucagon binds receptors on hepatocytes (liver cells), activating **glycogenolysis** (hydrolysing stored glycogen into glucose) and gluconeogenesis so glucose enters the bloodstream and restores the setpoint.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q24",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "A man with blood group **AB** (`I^A I^B`) and a woman with blood group **B** whose father had blood group **O** (`ii`) have a child. What is the probability that their child will have blood group **B**?",
        options: [
          "25%",
          "0%",
          "50%",
          "75%",
        ],
        answerIndex: 2,
        hints: [
          "Deduce the woman's exact genotype first: her blood group O (`ii`) father could only pass allele `i`.",
          "Construct the 2 × 2 Punnett square for `I^A I^B` × `I^B i` and count all genotypes expressing blood group B.",
        ],
        explanation:
          "Because the woman's father is `ii`, she must be heterozygous `I^B i`. Crossing `I^A I^B × I^B i` produces four equally likely genotypes: `I^A I^B` (AB), `I^A i` (A), `I^B I^B` (B), and `I^B i` (B). Two of the four outcomes express blood group B, giving a **50%** probability.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q25",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "Haemophilia is an X-linked recessive condition (`X^h`). A carrier woman (`X^H X^h`) and a man with haemophilia (`X^h Y`) learn via ultrasound that they are expecting a **daughter**. Given that the child is female, what is the probability that she will have haemophilia?",
        options: [
          "50%",
          "25%",
          "0%",
          "100%",
        ],
        answerIndex: 0,
        hints: [
          "Notice the conditional wording: you already KNOW the child is a girl, so she received her father's only X chromosome (`X^h`).",
          "Look only at the two equally likely female outcomes (`X^H X^h` vs `X^h X^h`) rather than all four offspring boxes.",
        ],
        explanation:
          "Because the child is known to be female, she definitely inherited her father's `X^h` chromosome and receives either `X^H` or `X^h` with equal likelihood from her carrier mother (`X^H X^h`). Among daughters alone (`X^H X^h` carrier and `X^h X^h` affected), the probability of haemophilia is **50%** (whereas 25% is the probability of an affected daughter among *all* offspring before sex is known).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q26",
        kind: "mcq",
        level: "SL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In a human pedigree chart, two phenotypically **unaffected** parents have an **affected daughter**. Why does this single parent–offspring trio prove the condition is **autosomal recessive** rather than X-linked recessive?",
        options: [
          "An unaffected mother can never pass an X-linked recessive allele to any female child",
          "An affected daughter requires two recessive alleles, so an X-linked recessive trait would require her father to be affected (`X^h Y`)",
          "Fathers pass only Y chromosomes to daughters, preventing fathers from transmitting any X-linked traits to girls",
          "Two unaffected parents having an affected child proves the condition is caused by a dominant allele",
        ],
        answerIndex: 1,
        hints: [
          "First note that two unaffected parents producing an affected child confirms a **recessive** allele.",
          "If the trait were X-linked recessive, write the genotype of the affected daughter (`X^h X^h`) and trace where her paternal X chromosome came from.",
        ],
        explanation:
          "Two unaffected parents having an affected child proves the trait is **recessive**. If it were X-linked recessive, the affected daughter (`X^h X^h`) would have to inherit one `X^h` from her father — making him affected (`X^h Y`). Because her father is unaffected, X-linked recessive is ruled out and the condition must be **autosomal recessive** (`Aa × Aa → aa`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q27",
        kind: "mcq",
        level: "SL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "Natural selection can shift allele frequencies across generations only when heritable genetic variation already exists in a population. Which biological processes randomly generate this heritable variation in sexually reproducing eukaryotes?",
        options: [
          "Somatic tissue repair via mitosis, hormonal negative feedback, and acquired muscle strength",
          "Purposeful DNA editing by organisms in response to drought, predators, or cold winters",
          "Random germ-line mutations, meiotic crossing over and random orientation, and random fertilization",
          "Cloning via vegetative runners, binary fission, and identical mitotic divisions of body cells",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish random molecular and meiotic processes from non-heritable somatic changes or asexual cloning.",
          "Name the ultimate source of new alleles (mutation) plus sexual reshuffling during meiosis and fertilization.",
        ],
        explanation:
          "New alleles originate randomly via **germ-line DNA mutations**, while **crossing over** (Prophase I), **random orientation** of homologous pairs (Metaphase I), and **random fertilization** of gametes continually recombine alleles into diverse heritable phenotypes for natural selection to act upon.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q28",
        kind: "mcq",
        level: "SL",
        commandTerm: "Evaluate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A student writes: *'When hospitals prescribe methicillin, Staphylococcus aureus bacteria mutate in order to become immune to the drug.'* Which scientific correction fixes **both** biological errors in this statement?",
        options: [
          "Methicillin kills viruses rather than bacteria, and bacteria inherit immunity through memory B-cells",
          "Antibiotics induce mutations only in resistant bacteria, which then develop active antibody immunity",
          "Susceptible bacteria learn to thicken their cell walls during treatment and pass that learned habit to offspring",
          "Resistance mutations arise randomly before antibiotic exposure, and bacteria become resistant (not immune) through natural selection",
        ],
        answerIndex: 3,
        hints: [
          "Spot two classic IB exam errors in the student's sentence: Lamarckian purpose ('mutate in order to') and misusing the word 'immune' for prokaryotes.",
          "State when resistance mutations arise relative to drug exposure and what role the antibiotic plays.",
        ],
        explanation:
          "First, genetic mutations (or plasmid transfers) conferring resistance occur **randomly prior to** antibiotic exposure, never 'in order to adapt'. Second, immunity refers to the lymphocyte and antibody response of an animal to a pathogen, which bacteria do not have, so bacterial populations evolve antibiotic **resistance** (not immunity) as the drug selects against susceptible cells and resistant survivors reproduce.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q29",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "stability-climate-change",
        question:
          "Why do synthetic **microplastics** (< 5 mm plastic fragments) pose persistent threats across marine food webs when ingested by filter-feeding zooplankton and fish?",
        options: [
          "They do not biodegrade, can physically obstruct digestive tracts reducing nutrient uptake, and carry adsorbed lipophilic toxins into food chains",
          "They rapidly ferment into dissolved nitrates that immediately oxygenate deep anoxic ocean trenches",
          "They dissolve completely in seawater within hours, neutralizing ocean carbonic acid back to pH 9",
          "They serve as high-energy photosynthetic substrates replacing phytoplankton as marine primary producers",
        ],
        answerIndex: 0,
        hints: [
          "Think about both the physical indigestibility of synthetic plastics and their hydrophobic surface affinity for organic pollutants.",
        ],
        explanation:
          "Microplastics are synthetic, **non-biodegradable** polymers that accumulate inside marine organisms. Ingested fragments can cause gut blockage and false satiation (starvation) while also adsorbing persistent lipophilic chemicals (such as PCBs and DDT) on their surfaces, transferring toxins up marine trophic levels.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q30",
        kind: "mcq",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        question:
          "As global warming pushes temperature zones steadily upslope in mountain ranges, why do high-altitude alpine species face an elevated risk of local extinction known as the **'summit trap'**?",
        options: [
          "Higher altitudes receive zero sunlight, preventing alpine plants from photosynthesizing as they move up",
          "Atmospheric carbon dioxide vanishes completely above 2,000 m, halting plant carbon fixation",
          "Suitable cool habitat area narrows progressively toward mountain peaks until no higher elevation remains to colonize",
          "Upslope migration forces alpine mammals to switch from aerobic respiration to yeast fermentation",
        ],
        answerIndex: 2,
        hints: [
          "Visualize the conical geometry of a mountain as you climb closer to its peak.",
          "What happens to cool habitat space when warming reaches the very top of a mountain?",
        ],
        explanation:
          "Because mountains taper toward their summits, shifting upslope to track cooler temperatures progressively compresses a species' suitable habitat into smaller, fragmented patches while lowland competitors advance from below. Once warming reaches the peak, alpine species have nowhere higher to move and face local extinction.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m5-q31",
        kind: "mcq",
        level: "SL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "stability-climate-change",
        question:
          "Marine phytoplankton contain **0.015 ppm** of persistent methylmercury. Along a 4-level pelagic food chain (phytoplankton → krill → herring → ringed seal), methylmercury concentration multiplies by a factor of **8** at each trophic transfer. What methylmercury concentration is predicted in ringed seal tissue?",
        options: [
          "0.36 ppm",
          "7.68 ppm",
          "0.96 ppm",
          "61.4 ppm",
        ],
        answerIndex: 1,
        hints: [
          "Count the exact number of trophic transfers between Level 1 (phytoplankton) and Level 4 (ringed seal): 3 transfers, not 4!",
          "Multiply 0.015 ppm by 8³ (= 512): 0.015 × 8 → 0.12 (krill) → 0.96 (herring) → 7.68 (seal).",
        ],
        explanation:
          "There are **3** trophic transfers from phytoplankton to ringed seal: krill = 0.015 × 8 = 0.12 ppm; herring = 0.12 × 8 = 0.96 ppm; ringed seal = 0.96 × 8 = **7.68 ppm** (equivalently 0.015 × 8³ = 7.68 ppm). Multiplying by 8⁴ (61.4 ppm) counts four transfers instead of three, while multiplying linearly by 3 × 8 (0.36 ppm) ignores multiplicative biomagnification.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6 — HL MASTERY: NEPHRON, GAMETOGENESIS, LINKAGE, χ² & HWE (20 questions)
  // answerIndex distribution: [3,1,0,2,3, 1,2,0,3,1, 2,0,1,3,2, 0,1,3,2,0] -> 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-m6",
    title: "MCQ Set 6 — HL Mastery: Nephron, Linkage, χ² & Hardy–Weinberg",
    level: "HL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q01",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        question:
          "Why does human oogenesis involve unequal cytokinesis during meiosis I and meiosis II, producing tiny degenerating polar bodies alongside a single ovum?",
        options: [
          "To eliminate all maternal mitochondria so the zygote relies strictly on sperm organelles",
          "To keep the mature ovum diploid while discarding extra haploid nuclei into the oviduct",
          "To accelerate gamete production so millions of mature ova are released every day",
          "To halve chromosome number while concentrating cytoplasm and nutrients into one large ovum",
        ],
        answerIndex: 3,
        hints: [
          "Compare the cytoplasmic volume and nutrient needs of a newly fertilised zygote with those of a motile sperm.",
          "Does the ovum still need to become haploid (`n`), or does unequal cytokinesis only affect cytoplasm distribution?",
        ],
        explanation:
          "Unequal cytokinesis allows meiosis to discard excess chromosome sets in tiny **polar bodies** (producing a **haploid** nucleus) while concentrating cytoplasm, organelles, and nutrient reserves into **one large ovum** to sustain early embryonic divisions. A frequent HL misconception is thinking polar bodies are discarded to keep the egg diploid.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q02",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Near full term (around week 40 of human pregnancy), what hormonal shift prepares the uterine myometrium to enter the positive-feedback loop of labour?",
        options: [
          "Rising progesterone stimulates cervical stretch receptors while falling oestrogen stops contractions",
          "Falling progesterone removes uterine inhibition while rising oestrogen increases oxytocin receptors",
          "Rising hCG restores the corpus luteum so FSH directly contracts uterine smooth muscle fibres",
          "Falling oxytocin stimulates the placenta to secrete ADH and rupture the amniotic membrane",
        ],
        answerIndex: 1,
        hints: [
          "Throughout pregnancy, progesterone keeps the uterine wall quiet and relaxed — what must happen to progesterone at term?",
          "Which ovarian/placental steroid hormone upregulates **oxytocin receptors** on the myometrium?",
        ],
        explanation:
          "At term, **falling progesterone** removes inhibition of uterine smooth muscle while **rising oestrogen** upregulates **oxytocin receptors** on the myometrium, sensitising the uterus so cervical stretch triggers escalating posterior pituitary oxytocin release. Students often mistakenly think high progesterone *causes* labour contractions rather than inhibiting them.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q03",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Between weeks 8 and 12 of human pregnancy, blood hCG concentration declines and the maternal corpus luteum degenerates, yet pregnancy continues normally without menstruation. Why?",
        options: [
          "The developing placenta takes over progesterone and oestrogen secretion to maintain the endometrium",
          "The anterior pituitary begins secreting massive FSH surges to rebuild the corpus luteum each month",
          "The uterine myometrium no longer requires progesterone once fetal heartbeats have begun",
          "Maternal kidneys stop filtering progesterone so existing Day-14 hormone stays in blood for nine months",
        ],
        answerIndex: 0,
        hints: [
          "Which temporary organ connects maternal and fetal circulation and also acts as a major endocrine gland?",
          "Recall the two-stage source of pregnancy progesterone: first the corpus luteum, then which structure around weeks 8–12?",
        ],
        explanation:
          "Early in pregnancy, embryonic **hCG** rescues the corpus luteum; by **weeks 8–12**, the mature **placenta** takes over **progesterone** and **oestrogen** synthesis, maintaining the endometrium until birth even after the corpus luteum degenerates. A common misconception is assuming the corpus luteum remains the sole progesterone source for all nine months.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q04",
        kind: "mcq",
        level: "HL",
        commandTerm: "Deduce",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "Routine urinalysis of a patient with normal blood glucose reveals large amounts of plasma albumin (proteinuria) but zero glucose in the urine. Which part of the nephron is most likely damaged?",
        options: [
          "The collecting duct aquaporin vesicles controlled by posterior pituitary ADH",
          "The ascending limb of the Loop of Henle that actively pumps Na⁺ and Cl⁻ into the medulla",
          "The glomerular basement membrane and podocyte filtration slits inside Bowman's capsule",
          "The proximal convoluted tubule Na⁺-glucose cotransporters along the brush border microvilli",
        ],
        answerIndex: 2,
        hints: [
          "Should large plasma proteins like albumin ever enter glomerular filtrate in the first place?",
          "Identify the exact size-and-charge filtration barrier between glomerular capillaries and Bowman's capsule.",
        ],
        explanation:
          "In a healthy kidney, the negatively charged **basement membrane** and narrow **podocyte filtration slits** in Bowman's capsule exclude plasma proteins such as albumin from filtrate; proteinuria therefore points to glomerular filtration barrier damage. Absence of glucose confirms PCT Na⁺-glucose cotransporters are still working normally — a common trap is blaming the PCT for proteinuria.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q05",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "In addition to reabsorbing 100% of filtered glucose and amino acids, approximately **80%** of filtered water is reabsorbed in the proximal convoluted tubule (PCT). What drives this water movement in the PCT?",
        options: [
          "Active ATP-driven water pumps located on the apical brush border microvilli",
          "Posterior pituitary ADH binding to PCT receptors to insert temporary aquaporins",
          "High hydrostatic filtration pressure pushed directly from the narrow efferent arteriole",
          "Osmosis following active Na⁺ pumping and solute uptake out of the tubular filtrate",
        ],
        answerIndex: 3,
        hints: [
          "Can biological membranes ever pump water molecules *actively* with ATP?",
          "When Na⁺, glucose, and amino acids are actively transported out of the PCT lumen, which way does the water potential gradient point?",
        ],
        explanation:
          "Active basolateral **Na⁺ pumping** drives selective reabsorption of Na⁺, glucose, and amino acids out of PCT filtrate, raising filtrate water potential relative to interstitial fluid so ~80% of water follows passively by **osmosis**. Two major HL traps are claiming water is actively pumped or thinking ADH regulates PCT reabsorption (ADH acts on the **collecting duct**).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q06",
        kind: "mcq",
        level: "HL",
        commandTerm: "Analyse",
        difficulty: "challenge",
        guideRef: "reproduction-homeostasis",
        question:
          "As tubular fluid travels down the descending limb and up the ascending limb of the Loop of Henle, where does filtrate reach its **maximum** solute concentration (~1,200 mOsm kg⁻¹), and what happens to filtrate concentration as it climbs the ascending limb?",
        options: [
          "Maximum at the top of the descending limb; concentration rises further up the ascending limb",
          "Maximum at the deep medullary hairpin bend; concentration falls as the ascending limb pumps Na⁺/Cl⁻ out",
          "Maximum at the top of the ascending limb; concentration falls down the descending limb via salt uptake",
          "Constant at 300 mOsm kg⁻¹ throughout both limbs until ADH reaches the distal convoluted tubule",
        ],
        answerIndex: 1,
        hints: [
          "Water leaves the descending limb by osmosis as it plunges into deeper, saltier medulla — does filtrate get more or less concentrated?",
          "Next, the water-impermeable ascending limb actively pumps Na⁺ and Cl⁻ *out* while keeping water *in* — what happens to filtrate osmolarity?",
        ],
        explanation:
          "Water leaves the water-permeable **descending limb** by osmosis into the hypertonic medulla, concentrating filtrate to a maximum (~1,200 mOsm kg⁻¹) at the **deep medullary hairpin bend**. Climbing the water-impermeable **ascending limb**, active extrusion of **Na⁺ and Cl⁻** removes solute without losing water, diluting filtrate again. Students often wrongly assume filtrate gets saltier all the way to the top of the ascending limb.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q07",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        question:
          "During dehydration, high ADH causes water to leave the collecting duct by osmosis into the hypertonic kidney medulla. Where does this reabsorbed water enter the bloodstream?",
        options: [
          "Directly back into the afferent arteriole through glomerular podocyte slits",
          "Into the descending limb of the Loop of Henle via active ATP cotransport",
          "Into the surrounding vasa recta capillaries that return water to systemic circulation",
          "Into the hepatic portal vein to stimulate liver glycogenolysis immediately",
        ],
        answerIndex: 2,
        hints: [
          "Identify the specialised capillary network running alongside the Loop of Henle and collecting duct in the medulla.",
          "Remember that water reclaimed from urine must re-enter the blood to restore blood osmolarity.",
        ],
        explanation:
          "Water leaving the collecting duct through ADH-inserted **aquaporins** moves down the osmotic gradient into the medullary interstitial fluid and enters the **vasa recta** capillaries, returning to systemic blood to lower blood osmolarity toward normal. A common trap is thinking reabsorbed water stays trapped permanently in the medulla or re-enters Bowman's capsule.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q08",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "In a dihybrid heterozygote with linked autosomal genes (`AB / ab`), why do recombinant gametes (`Ab` and `aB`) form ONLY when a chiasma occurs between **non-sister chromatids** in prophase I?",
        options: [
          "Sister chromatids carry identical alleles, so only exchange between homologous non-sister chromatids creates new combinations",
          "Sister chromatids lie on different chromosomes and cannot physically touch inside a bivalent during meiosis I",
          "Non-sister chromatids replicate DNA independently during metaphase II to generate novel point mutations",
          "Crossing over between sister chromatids converts dominant alleles directly into recessive alleles",
        ],
        answerIndex: 0,
        hints: [
          "Compare the alleles on the two sister chromatids of the `AB` chromosome (`AB` and `AB`) versus the homologous `ab` chromosome.",
          "If you swap the bottom half of `AB` with the identical bottom half of its sister `AB`, do you get a new combination?",
        ],
        explanation:
          "Because sister chromatids are identical copies formed during S-phase (`AB` with `AB`), swapping segments between them produces zero new allele combinations; only **crossing over between non-sister chromatids** of homologous chromosomes (`AB` with `ab`) at a prophase I **chiasma** produces recombinant `Ab` and `aB` chromatids. Confusing sister and non-sister chromatids is a classic HL meiosis error.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q09",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Two unlinked autosomal genes assort independently during meiosis (`AaBb × AaBb`). If the F₂ generation consists of **640** offspring, how many individuals are expected to exhibit the double homozygous recessive phenotype (`aabb`)?",
        options: [
          "160 offspring, corresponding to {{1/4}} of the F₂ generation",
          "120 offspring, corresponding to {{3/16}} of the F₂ generation",
          "360 offspring, corresponding to {{9/16}} of the F₂ generation",
          "40 offspring, corresponding to {{1/16}} of the F₂ generation",
        ],
        answerIndex: 3,
        hints: [
          "Multiply the independent recessive probabilities from each monohybrid locus: `P(aa) × P(bb)` = {{(1/4) * (1/4)}}.",
          "Divide `640` by `16` to find the expected count of `aabb` offspring.",
        ],
        explanation:
          "In an unlinked dihybrid F₂ cross (`9 : 3 : 3 : 1`), the probability of double homozygous recessive (`aabb`) is {{(1/4) * (1/4) = 1/16}}. Out of 640 offspring, expected `aabb` = {{640 / 16 = 40}}. A common trap is taking {{1/4}} (`160`), which is the single-locus monohybrid recessive fraction rather than the joint probability of *both* recessive traits.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q10",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "In maize, a repulsion-phase linked test cross (`Cs / cS × cs / cs`) yields **500** kernels: **218 `Cs`**, **212 `cS`**, **36 `CS`**, and **34 `cs`**. What is the recombination frequency between loci C and S?",
        options: [
          "7.2%, obtained from only the single largest recombinant kernel class (`36 / 500`)",
          "14.0%, obtained by summing both rare recombinant classes (`36 + 34 = 70`) divided by `500`",
          "43.6%, obtained from the single largest parental phenotype class (`218 / 500`)",
          "86.0%, obtained by summing the two abundant parental classes (`218 + 212 = 430`) divided by `500`",
        ],
        answerIndex: 1,
        hints: [
          "Because the heterozygous parent is `Cs / cS` (repulsion), which two kernel types are the RARE **recombinants**?",
          "Add BOTH recombinant counts (`36 + 34`) before dividing by `500` and multiplying by `100%`.",
        ],
        explanation:
          "In repulsion (`Cs / cS`), `218 Cs` and `212 cS` are parental classes, while the rare `36 CS` and `34 cs` classes (`70` total) are **recombinants**. Thus {{RF = (70 / 500) * 100% = 14.0%}} (≈14 map units). Students often get trapped by summing the parental classes (`86%`) or forgetting to include both reciprocal recombinant classes (`7.2%`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q11",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "Why can the measured recombination frequency (`RF`) between two genes located at opposite ends of a very long chromosome never significantly exceed **50%**?",
        options: [
          "Chiasmata are physically restricted to the centromere and never form near chromosome tips",
          "Crossing over kills half of all diploid zygotes before phenotypic counts can be recorded",
          "Each single chiasma exchanges only two of the four chromatids in a bivalent, capping recombinants at 50%",
          "Independent assortment occurs exclusively on X chromosomes and cannot happen on autosomes",
        ],
        answerIndex: 2,
        hints: [
          "How many chromatids are present in a homologous pair (bivalent) during prophase I, and how many participate in one chiasma?",
          "Even if a crossover happened in **100%** of meioses, what fraction of the resulting 4 gametes would be recombinant?",
        ],
        explanation:
          "A single chiasma exchanges segments between only **2 of the 4 chromatids** in a bivalent, leaving 2 parental and 2 recombinant chromatids — so even if crossing over happens in 100% of meioses, `RF` is capped at **50%**, making very distant loci on the same chromosome statistically indistinguishable from unlinked genes. A common misconception is assuming 100% crossover frequency produces 100% recombinant gametes.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q12",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        question:
          "Crossing two heterozygous snapdragons showing incomplete dominance (`C^R C^W × C^R C^W`) produces **100** plants: **22 red, 54 pink, and 24 white**. Testing against a 1 : 2 : 1 expectation (`E = 25, 50, 25`; `p = 0.05` critical value for `df = 2` is **5.991**), what is `χ²` and the correct statistical conclusion?",
        options: [
          "{{χ^2 = 0.72}}; fail to reject `H₀` because observed counts fit the 1 : 2 : 1 expectation",
          "{{χ^2 = 0.72}}; reject `H₀` because `0.72` is smaller than the critical value `5.991`",
          "{{χ^2 = 5.20}}; reject `H₀` because `5.20` exceeds the `df = 1` critical value `3.841`",
          "{{χ^2 = 26.0}}; reject `H₀` by summing `(O − E)²` without dividing by expected counts",
        ],
        answerIndex: 0,
        hints: [
          "Calculate `(O − E)² / E` for each of the 3 classes: `(22−25)²/25`, `(54−50)²/50`, `(24−25)²/25`.",
          "With 3 phenotypic categories, {{df = 3 - 1 = 2}} (`crit = 5.991`); compare your `χ²` sum against `5.991`.",
        ],
        explanation:
          "{{χ^2 = (-3)^2 / 25 + 4^2 / 50 + (-1)^2 / 25 = 9/25 + 16/50 + 1/25 = 0.36 + 0.32 + 0.04 = 0.72}}. With {{df = 3 - 1 = 2}}, {{0.72 <= 5.991}} (`p >= 0.05`), so we **fail to reject `H₀`** — deviations are consistent with random chance under a 1 : 2 : 1 ratio. A frequent trap is reversing the decision rule and rejecting `H₀` when `χ²` is *smaller* than the critical value.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q13",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "A student tests a dihybrid cross (`df = 3`, critical value `7.815` at `p = 0.05`), calculates {{χ^2 = 34.6}}, and concludes: 'This proves mathematically that the two genes are linked.' Why do IB examiners deduct a mark for this wording?",
        options: [
          "A `χ²` value of `34.6` is actually too small to reject the null hypothesis at `p = 0.05`",
          "Statistical tests reject `H₀` showing significant deviation, rather than proving one specific cause",
          "Dihybrid crosses always have `df = 4`, so the `7.815` critical value cannot be used for linkage",
          "Chi-squared goodness-of-fit tests can only confirm independent assortment and never detect departures",
        ],
        answerIndex: 1,
        hints: [
          "Can a statistical significance test at `p = 0.05` ever offer 100% mathematical *proof* of a biological mechanism?",
          "Besides autosomal linkage, could differential survival (viability) also make a cross depart from 9 : 3 : 3 : 1?",
        ],
        explanation:
          "When {{χ^2 > χ^2_crit}} (`p < 0.05`), we **reject `H₀`** and conclude there is a statistically significant difference from expected independent assortment — supporting (not 'proving') hypotheses such as **gene linkage** or **differential viability**. Writing that `χ²` 'proves linkage' is a classic IB mark-losing phrasing error.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q14",
        kind: "mcq",
        level: "HL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        question:
          "Two autosomal genes sit extremely close together in coupling phase (`AB / ab`) such that **no crossing over** occurs between them during meiosis. What phenotypic ratio is expected from the test cross `AB / ab × ab / ab`?",
        options: [
          "9 `AB` : 3 `Ab` : 3 `aB` : 1 `ab`, matching Mendel's independent assortment F₂ ratio",
          "1 `AB` : 1 `Ab` : 1 `aB` : 1 `ab`, matching an unlinked dihybrid test cross",
          "3 `AB` : 1 `ab`, because dominant alleles mask recessive phenotypes in three quarters of offspring",
          "1 `AB` : 1 `ab`, with zero `Ab` or `aB` recombinant phenotypes produced",
        ],
        answerIndex: 3,
        hints: [
          "With zero crossing over, which gametes can an `AB / ab` chromosome pair produce?",
          "Combine those two parental gametes (`AB` and `ab`) with the single gamete type (`ab`) from the test-cross parent.",
        ],
        explanation:
          "Without crossing over, an `AB / ab` parent produces only two parental gamete types (`AB` and `ab` in a 1 : 1 ratio). Crossing with `ab / ab` therefore yields exclusively **1 `AB` : 1 `ab`** offspring and zero `Ab` or `aB` recombinants. Students often confuse this with an unlinked test cross (`1 : 1 : 1 : 1`) or monohybrid self-cross (`3 : 1`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q15",
        kind: "mcq",
        level: "HL",
        commandTerm: "Identify",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In a large diploid population in Hardy–Weinberg equilibrium (`p + q = 1`), what is the **maximum possible** proportion of heterozygous individuals (`2pq`), and at what allele frequencies does it occur?",
        options: [
          "1.00 (100%), occurring when `p = 0.5` and `q = 0.5` because all matings produce heterozygotes",
          "0.25 (25%), occurring when `p = 0.5` and `q = 0.5` because `p × q = 0.25`",
          "0.50 (50%), occurring when `p = 0.5` and `q = 0.5` because `2(0.5)(0.5) = 0.50`",
          "0.75 (75%), occurring when `p = 0.75` and `q = 0.25` because dominant alleles are more common",
        ],
        answerIndex: 2,
        hints: [
          "Test `2pq` at `p = 0.5, q = 0.5` versus `p = 0.8, q = 0.2` (`2 × 0.8 × 0.2 = 0.32`).",
          "Remember the parabolic curve of `2pq` against `q`: where does `2q(1 − q)` reach its peak?",
        ],
        explanation:
          "In Hardy–Weinberg equilibrium, heterozygote frequency `2pq = 2q(1 − q)` peaks at **0.50 (50%)** when {{p = q = 0.5}} (with `p² = 0.25` and `q² = 0.25`). Common traps are forgetting the factor of `2` (`0.25`) or assuming random mating can yield `100%` heterozygotes in HWE.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q16",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A population of **200** alpine wildflowers is in Hardy–Weinberg equilibrium with dominant allele frequency {{p = 0.60}} and recessive allele frequency {{q = 0.40}}. What are the expected counts of `AA`, `Aa`, and `aa` plants?",
        options: [
          "72 `AA`, 96 `Aa`, and 32 `aa`",
          "120 `AA`, 48 `Aa`, and 32 `aa`",
          "72 `AA`, 48 `Aa`, and 80 `aa`",
          "60 `AA`, 100 `Aa`, and 40 `aa`",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{p^2}}, {{2pq}}, and {{q^2}} from `p = 0.60` and `q = 0.40`, checking that they sum to `1.00`.",
          "Multiply each genotype proportion by `N = 200` and confirm all three counts add up to `200`.",
        ],
        explanation:
          "{{p^2 = 0.60^2 = 0.36}} → {{0.36 * 200 = 72}} `AA`; {{2pq = 2 * 0.60 * 0.40 = 0.48}} → {{0.48 * 200 = 96}} `Aa`; {{q^2 = 0.40^2 = 0.16}} → {{0.16 * 200 = 32}} `aa` (check: {{72 + 96 + 32 = 200}}). Common traps are omitting the `2` in `2pq` (`48 Aa`) or multiplying `p` and `q` directly by `200` (`120` and `80`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q17",
        kind: "mcq",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In a large mammalian population in Hardy–Weinberg equilibrium, **91%** of individuals express the dominant phenotype (`AA` or `Aa`). What is the frequency of the dominant allele `p`?",
        options: [
          "{{p = 0.95}}, calculated by taking the square root of the dominant phenotype proportion (`0.91`)",
          "{{p = 0.70}}, because `q² = 1 − 0.91 = 0.09`, giving `q = 0.30` and `p = 1 − 0.30 = 0.70`",
          "{{p = 0.91}}, because the dominant phenotype frequency equals the dominant allele frequency",
          "{{p = 0.49}}, calculated by squaring `0.70` instead of solving for the single allele frequency",
        ],
        answerIndex: 1,
        hints: [
          "NEVER take `sqrt(0.91)`! The 91% dominant phenotype combines BOTH `p²` and `2pq`.",
          "Subtract from 1 first to isolate the unambiguous recessive phenotype proportion: {{q^2 = 1 - 0.91 = 0.09}}.",
        ],
        explanation:
          "Because the dominant phenotype pools both `AA` (`p²`) and `Aa` (`2pq`), you MUST first find the recessive phenotype proportion: {{q^2 = 1 - 0.91 = 0.09}} → {{q = sqrt(0.09) = 0.30}} → {{p = 1 - 0.30 = 0.70}} (check: `p² + 2pq = 0.49 + 0.42 = 0.91`). Taking `sqrt(0.91) = 0.95` is one of the most notorious HL Hardy–Weinberg traps.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q18",
        kind: "mcq",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A rare new mutation conferring slightly improved drought resistance arises in a single bird within an isolated island population of only 24 birds, yet the allele disappears completely within three generations. What best explains its loss?",
        options: [
          "Hardy–Weinberg equilibrium automatically deletes any new allele whose frequency is below 0.50",
          "Directional natural selection actively eliminates beneficial mutations whenever populations are small",
          "Stabilizing selection converts beneficial dominant mutations back into recessive alleles during meiosis",
          "Genetic drift causes strong random sampling error in small populations, losing even beneficial alleles by chance",
        ],
        answerIndex: 3,
        hints: [
          "Notice the island population size is tiny (`N = 24`).",
          "Which non-adaptive evolutionary force dominates allele-frequency trajectories in very small finite populations?",
        ],
        explanation:
          "**Genetic drift** produces random, non-adaptive shifts in allele frequency due to sampling error in finite populations. When population size is very small (`N = 24`), random accidents (such as the sole carrier failing to mate or dying in a storm) can overpower weak selection and **eliminate even a beneficial allele by chance**. Students often mistakenly assume natural selection guarantees survival of every beneficial mutation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q19",
        kind: "mcq",
        level: "HL",
        commandTerm: "Predict",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "A coastal gull colony initially in Hardy–Weinberg equilibrium (`q = 0.20`) receives a massive wave of breeding immigrants from an inland colony where `q = 0.70`. Which HWE assumption is violated, and what happens to `q` in the coastal colony?",
        options: [
          "No natural selection is violated, and `q` remains strictly locked at `0.20` across generations",
          "Large population size is violated, causing `q` to drop immediately to `0.00` by bottleneck drift",
          "No migration (gene flow) is violated, shifting `q` upward toward the immigrant allele frequency",
          "No net mutation is violated, converting all coastal `A` alleles into `a` alleles during fertilisation",
        ],
        answerIndex: 2,
        hints: [
          "Review the five HWE assumptions: large size, random mating, no mutation, **no migration / gene flow**, no selection.",
          "Mixing an immigrant group with `q = 0.70` into a resident group with `q = 0.20` pulls the combined `q` in which direction?",
        ],
        explanation:
          "Immigration introduces external alleles (**gene flow**), violating the **no migration** assumption of Hardy–Weinberg equilibrium and shifting the coastal colony's recessive allele frequency `q` **upward** between `0.20` and `0.70`. A common error is thinking gene flow leaves allele frequencies unchanged or confuses migration with mutation.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-m6-q20",
        kind: "mcq",
        level: "HL",
        commandTerm: "Evaluate",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        question:
          "In a fenced deer reserve of **200** animals with allele frequencies {{p = 0.50}} and {{q = 0.50}}, genetic screening counts **78 `AA`**, **44 `Aa`**, and **78 `aa`** instead of the Hardy–Weinberg expectation of **50 `AA`, 100 `Aa`, and 50 `aa`**. Which HWE assumption is most directly violated?",
        options: [
          "Random mating, because inbreeding or positive assortative mating increases both homozygotes and depletes heterozygotes",
          "No net mutation, because forward and backward point mutations always eliminate heterozygotes symmetrically",
          "No natural selection against `aa`, because lethal selection against `aa` would raise `aa` above expected counts",
          "Large population size alone, because genetic drift always reduces both homozygotes while raising heterozygotes",
        ],
        answerIndex: 0,
        hints: [
          "Compare observed (`78, 44, 78`) with expected (`50, 100, 50`): notice BOTH homozygotes (`AA` and `aa`) rose symmetrically while `Aa` fell sharply!",
          "Which non-random mating pattern increases homozygosity without necessarily shifting overall `p` and `q`?",
        ],
        explanation:
          "A symmetric excess of **both homozygote classes** (`78 AA` and `78 aa` vs `50` expected) paired with a sharp **deficit of heterozygotes** (`44 Aa` vs `100` expected) is the hallmark signature of **inbreeding or positive assortative mating**, directly violating the **random mating** HWE assumption. Students often confuse this with selection against `aa`, which would lower `aa` rather than raising it.",
      },
    ],
  },
];
