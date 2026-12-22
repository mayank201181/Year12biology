import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — SL CORE STRUCTURED & EXTENDED RESPONSES (10 questions)
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-p3",
    title: "Written Set 3 — Core Structured & Extended Responses (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q01",
        kind: "written",
        level: "SL",
        commandTerm: "Compare and contrast",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        marks: 3,
        question:
          "Compare and contrast asexual reproduction and sexual reproduction with respect to the type of cell division, genetic diversity of offspring, and ecological advantages under stable versus changing environments.",
        hints: [
          "Identify the nuclear division process and whether offspring are clones in asexual reproduction.",
          "Explain how meiosis (crossing over + random orientation) and random fertilisation create heritable variation in sexual reproduction.",
          "Link clonal speed to stable habitats and heritable variation to survival against novel pathogens or climate shifts.",
        ],
        modelAnswer:
          "Asexual reproduction relies on mitosis, binary fission, budding, or vegetative propagation from a single parent to generate genetically identical clones rapidly, which is advantageous in stable habitats. Conversely, sexual reproduction combines haploid gametes formed by meiosis (crossing over in prophase I and random orientation in metaphase I) via random fertilisation, producing extensive heritable variation. While slower, this genetic diversity allows natural selection to operate when novel pathogens or environmental shifts threaten a population.",
        markScheme: [
          {
            point: "Asexual reproduction uses mitosis / binary fission / vegetative propagation to produce genetically identical clones rapidly from one parent.",
            keywords: ["mitosis", "binary fission", "clones"],
          },
          {
            point: "Sexual reproduction combines haploid gametes from meiosis (crossing over and random orientation) via random fertilisation to generate heritable variation.",
            keywords: ["meiosis", "crossing over", "random orientation"],
          },
          {
            point: "Asexual clones thrive in unchanging habitats, whereas sexual variation protects populations against novel pathogens or environmental shifts via natural selection.",
            keywords: ["pathogens", "natural selection"],
          },
        ],
        commonError:
          "Describing asexual reproduction as producing zero mutations forever, or omitting meiosis and random fertilisation when explaining why sexual offspring vary.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q02",
        kind: "written",
        level: "SL",
        commandTerm: "Outline",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "Outline the four sequential hormonal and clinical stages of in vitro fertilisation (IVF), starting from halting the patient's natural pituitary cycle through post-transfer uterine support.",
        hints: [
          "Stage 1: Which class of drugs suppresses the patient's own pituitary hormones first?",
          "Stages 2–3: Name the hormone injected for superovulation and the trigger given to mature oocytes before laboratory fertilisation.",
          "Stage 4: Which hormone supports the endometrium once embryos are placed into the uterus?",
        ],
        modelAnswer:
          "Clinicians first administer daily GnRH agonist or antagonist drugs to down-regulate the patient's natural cycle. Next, daily FSH injections (often alongside LH) stimulate superovulation so multiple ovarian follicles mature simultaneously. An hCG or LH trigger then matures oocytes prior to surgical retrieval and fertilisation with prepared sperm inside a culture dish. Finally, selected embryos are placed in the uterus alongside supplemental progesterone to maintain a thick vascular endometrium for implantation.",
        markScheme: [
          {
            point: "Drugs (e.g. a GnRH agonist or antagonist) are given first to stop the patient's own pituitary from secreting FSH and LH.",
            keywords: ["gnrh", "agonist", "antagonist"],
          },
          {
            point: "Injected FSH stimulates superovulation so multiple follicles mature simultaneously.",
            keywords: ["superovulation", "multiple ovarian follicles", "fsh"],
          },
          {
            point: "An hCG or LH trigger matures oocytes for surgical collection and fertilisation with prepared sperm in a dish.",
            keywords: ["hcg", "prepared sperm", "culture dish"],
          },
          {
            point: "Healthy embryos are transferred to the uterus with supplemental progesterone to maintain a vascular endometrium for implantation.",
            keywords: ["progesterone", "endometrium", "implantation"],
          },
        ],
        commonError:
          "Swapping the roles of FSH (superovulation before egg harvest) and progesterone (endometrial maintenance after embryo transfer), or omitting initial GnRH suppression.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q03",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "Explain the distinct biological roles of pollination, fertilisation, and cereal seed germination in flowering plant continuity, including the three abiotic conditions required for germination.",
        hints: [
          "Define pollination precisely (anther to stigma) and distinguish it from pollen-tube growth and nuclear fusion in the ovule.",
          "List the three abiotic requirements: water, oxygen, and suitable temperature (with a biological reason for each).",
          "Trace the gibberellin → aleurone cells → amylase → starch-to-maltose/glucose cascade.",
        ],
        modelAnswer:
          "Pollination transfers pollen grains from an anther to a stigma (via insects or wind), enabling cross-pollination and genetic diversity. Subsequently, a pollen tube grows down the style into the ovule, where a male gamete nucleus fuses with the egg nucleus to form a diploid zygote; the ovule becomes a seed and the ovary becomes a fruit. Germination requires water to rehydrate tissues, oxygen for aerobic respiration supplying ATP, and a suitable temperature for enzyme activity. Absorbed water induces the embryo to release gibberellin, stimulating aleurone cells to synthesise amylase that hydrolyses insoluble starch reserves into soluble maltose and glucose.",
        markScheme: [
          {
            point: "Pollination is transfer of pollen grains from anther to stigma (distinct from fertilisation).",
            keywords: ["anther", "stigma"],
          },
          {
            point: "A pollen tube delivers a male gamete nucleus to fuse with the egg nucleus in the ovule, forming a diploid zygote (ovule → seed; ovary → fruit).",
            keywords: ["pollen tube", "ovule", "zygote"],
          },
          {
            point: "Germination requires water (rehydration), oxygen (aerobic respiration for ATP), and suitable temperature (enzyme activity).",
            keywords: ["oxygen", "aerobic respiration", "temperature"],
          },
          {
            point: "In germination, stored food is mobilised for the growing embryo: amylase (made in response to gibberellin) hydrolyses insoluble starch into soluble sugar such as maltose.",
            keywords: ["gibberellin", "amylase", "maltose"],
          },
        ],
        commonError:
          "Equating pollination with fertilisation, stating that seeds require light for germination, or claiming auxin rather than gibberellin induces amylase synthesis.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q04",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "Explain how human thermoregulation maintains core body temperature near 37 °C via negative feedback during both heat stress and cold exposure.",
        hints: [
          "Name both the peripheral and core receptors that detect temperature deviations from the setpoint.",
          "Describe two distinct cooling mechanisms when core temperature rises above 37 °C.",
          "Describe vascular, muscular, and hormonal/metabolic warming responses when core temperature drops.",
        ],
        modelAnswer:
          "Peripheral skin thermoreceptors and central thermoreceptors in the hypothalamus monitor deviations from the ~37 °C setpoint and coordinate antagonistic effectors to reverse change. When overheated, vasodilation of skin arterioles increases blood flow near the surface to boost heat radiation, while sweat glands secrete water onto skin for evaporative cooling and metabolic rate drops. When chilled, vasoconstriction shunts warm blood away from skin, rapid antagonistic skeletal muscle contractions (shivering) generate heat, and hair erector muscles contract. Additionally, thyroxin secretion and brown adipose tissue increase cellular respiration to raise metabolic heat output.",
        markScheme: [
          {
            point: "Peripheral skin thermoreceptors and hypothalamic core thermoreceptors detect deviation from the ~37 °C setpoint.",
            keywords: ["thermoreceptors", "hypothalamus", "setpoint"],
          },
          {
            point: "Heat stress triggers vasodilation of skin arterioles (heat radiation) and sweat secretion for evaporative cooling.",
            keywords: ["vasodilation", "sweat", "evaporative"],
          },
          {
            point: "Cold triggers vasoconstriction of skin arterioles (reducing heat loss) and shivering (rapid antagonistic muscle contractions).",
            keywords: ["vasoconstriction", "shivering"],
          },
          {
            point: "Thyroxin and/or brown adipose tissue increases cellular respiration to elevate metabolic heat production.",
            keywords: ["thyroxin", "brown adipose"],
          },
        ],
        commonError:
          "Writing that blood vessels 'move closer to the skin' instead of stating that skin arterioles undergo vasodilation or vasoconstriction.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q05",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "warmup",
        guideRef: "inheritance-linked-chi",
        marks: 3,
        question:
          "Explain why human ABO blood groups provide a classic example of BOTH multiple alleles and codominance, and state the surface glycoprotein pattern on red blood cells in a blood group AB individual.",
        hints: [
          "State how many alleles exist in the human population at this single gene locus using proper superscript notation.",
          "Explain what happens phenotypically when `I^A` and `I^B` occur together in a heterozygote, contrasted with `i`.",
          "Specify exactly which surface antigens appear on the erythrocyte membrane of a group AB person.",
        ],
        modelAnswer:
          "ABO inheritance demonstrates multiple alleles because three alternative alleles (`I^A`, `I^B`, and `i`) exist at one gene locus across the population, even though each diploid individual carries only two. It demonstrates codominance because `I^A` and `I^B` are both fully and equally expressed when inherited together (while both are completely dominant over `i`). Consequently, a heterozygote with genotype `I^A I^B` carries both A and B surface antigens simultaneously on their red blood cell membranes.",
        markScheme: [
          {
            point: "Three alleles (`I^A`, `I^B`, `i`) exist at a single gene locus in the population (multiple alleles).",
            keywords: ["three", "one gene locus", "i^a"],
          },
          {
            point: "Both `I^A` and `I^B` are fully and equally expressed together in heterozygotes (while dominant over `i`).",
            keywords: ["equally expressed", "fully", "heterozygote"],
          },
          {
            point: "A blood group AB (`I^A I^B`) person expresses both A and B surface antigens on their red blood cells.",
            keywords: ["a and b", "antigens"],
          },
        ],
        commonError:
          "Omitting superscript notation (writing `AB` instead of `I^A I^B`) or claiming a single person carries all three alleles simultaneously.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q06",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        marks: 4,
        question:
          "Explain the diagnostic parent–offspring trio clues used to deduce whether a condition on a human pedigree chart is recessive or dominant, and explain two specific pedigree observations that falsify X-linked recessive inheritance.",
        hints: [
          "State the trio pattern that proves a recessive allele and the opposite trio pattern that proves a dominant allele.",
          "Recall how an affected daughter (`X^h X^h`) must inherit `X^h` from BOTH parents.",
          "Recall which X chromosome an affected mother (`X^h X^h`) MUST pass to every one of her sons.",
        ],
        modelAnswer:
          "If two unaffected parents have an affected child, the allele must be recessive because it was hidden in an unaffected carrier parent (in both parents if the gene is autosomal: `Aa × Aa → aa`). Conversely, if two affected parents have an unaffected child, the allele must be dominant because a recessive allele was hidden in an affected parent (if the gene is autosomal, both parents are `Aa`). Once recessive inheritance is established, an affected daughter (`X^h X^h`) with an unaffected father (`X^H Y`) rules out X-linked recessive inheritance because she had to receive `X^h` from her father. Similarly, an affected mother (`X^h X^h`) with an unaffected son (`X^H Y`) falsifies X-linked recessive inheritance because every son receives his sole X chromosome from his mother.",
        markScheme: [
          {
            point: "Two unaffected parents producing an affected child prove the trait is recessive (the allele was hidden in an unaffected carrier parent).",
            keywords: ["unaffected parents", "affected child"],
          },
          {
            point: "Two affected parents producing an unaffected child prove the trait is dominant (a recessive allele was hidden in an affected parent).",
            keywords: ["affected parents", "unaffected child"],
          },
          {
            point: "An affected daughter with an unaffected father falsifies X-linked recessive inheritance (father would have to be `X^h Y`).",
            keywords: ["affected daughter", "unaffected father"],
          },
          {
            point: "An affected mother with an unaffected son falsifies X-linked recessive inheritance (every son must inherit her `X^h`).",
            keywords: ["affected mother", "unaffected son"],
          },
        ],
        commonError:
          "Concluding a condition is X-linked merely because slightly more males are shaded in a small pedigree, instead of rigorously testing the father–daughter and mother–son exclusion rules.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q07",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 4,
        question:
          "Explain how industrial coal-soot pollution in 19th-century Britain and subsequent Clean Air legislation drove bidirectional evolutionary shifts in peppered moth (*Biston betularia*) populations.",
        hints: [
          "Establish pre-existing random genetic variation (pale vs dark melanic alleles) before bark colour changed.",
          "Identify the exact biotic selection pressure (bird predation) acting differently on soot-darkened vs clean lichen-covered bark.",
          "Link differential survival and reproduction to allele frequency changes during industrialisation AND after Clean Air laws.",
        ],
        modelAnswer:
          "Heritable variation between pale and dark melanic alleles already existed in peppered moth populations through random mutation prior to industrialisation. When coal soot darkened tree trunks and killed pale lichens, insectivorous birds exerted strong biotic predation pressure against conspicuous pale moths while camouflaged dark melanic moths survived better. Surviving melanic moths left more fertile offspring, raising the melanic allele frequency across generations. After Clean Air legislation allowed pale lichens to return, selection reversed: birds preyed more heavily on dark moths, favouring pale phenotypes and reducing melanic allele frequency again.",
        markScheme: [
          {
            point: "Pre-existing heritable variation (pale and melanic alleles) arose by random mutation prior to pollution.",
            keywords: ["random mutation", "heritable variation"],
          },
          {
            point: "On soot-darkened bark, bird predation acted as a selection pressure against conspicuous pale moths while dark melanic moths were camouflaged.",
            keywords: ["predation", "camouflaged", "selection pressure"],
          },
          {
            point: "Differential survival and reproduction of melanic moths increased the melanic allele frequency across generations.",
            keywords: ["allele frequency", "offspring"],
          },
          {
            point: "After Clean Air laws restored pale lichens, predation shifted onto dark moths, reversing the trend and lowering melanic allele frequency.",
            keywords: ["lichens", "reversed"],
          },
        ],
        commonError:
          "Using Lamarckian phrasing such as 'moths mutated into dark moths because they needed camouflage against soot' or 'individual moths changed colour to survive'.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q08",
        kind: "written",
        level: "SL",
        commandTerm: "Distinguish",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 3,
        question:
          "Distinguish between the two primary forms of sexual selection using a specific animal example for each, and explain how an energetically costly or conspicuous trait can still evolve despite increasing mortality risk.",
        hints: [
          "Define intrasexual competition (combat within one sex) and give the classic mammal example.",
          "Define intersexual mate choice (selection by the opposite sex) and give the classic bird example.",
          "Explain the evolutionary trade-off between survival cost and net reproductive success.",
        ],
        modelAnswer:
          "Intrasexual competition occurs when individuals of the same sex compete directly for mating access, such as male stags growing large antlers to fight rival males. Intersexual mate choice occurs when one sex selectively chooses partners displaying preferred traits, such as peahens choosing males with elaborate peacock trains as honest indicators of health. Such costly or predator-attracting traits persist because the boost in mating and lifetime reproductive success outweighs the survival trade-off, raising allele frequencies for the trait across generations.",
        markScheme: [
          {
            point: "Intrasexual competition involves same-sex rivalry for mates (e.g., male stag antlers fighting rivals).",
            keywords: ["intrasexual", "antlers", "rivals"],
          },
          {
            point: "Intersexual mate choice involves one sex choosing mates based on display traits (e.g., peahens choosing peacock trains as indicators of health).",
            keywords: ["intersexual", "peacock", "peahens"],
          },
          {
            point: "Conspicuous traits persist because higher mating / lifetime reproductive success outweighs the survival cost (trade-off).",
            keywords: ["reproductive success", "outweighs", "trade-off"],
          },
        ],
        commonError:
          "Swapping the prefixes *intra-* (within the same sex) and *inter-* (between opposite sexes), or claiming natural selection can only favour survival and never mating success.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q09",
        kind: "written",
        level: "HL",
        commandTerm: "Compare and contrast",
        difficulty: "core",
        guideRef: "stability-climate-change",
        marks: 4,
        question:
          "Compare and contrast primary ecological succession on bare volcanic substrate with secondary succession after severe disturbance, and describe how key ecosystem properties change as succession proceeds toward a climax community.",
        hints: [
          "Contrast starting substrate conditions (bare lifeless rock with no soil vs intact soil and seed bank) and relative speed.",
          "Give a similarity: what do both kinds of succession lead towards, and how does each community prepare the way for the next (e.g. pioneers building soil)?",
          "Name at least three ecological quantities that steadily increase from pioneer stage to climax woodland.",
        ],
        modelAnswer:
          "Both primary and secondary succession involve orderly directional replacement of communities over time toward a stable climax woodland. However, primary succession begins on lifeless mineral substrate with no soil (such as cooled volcanic lava or glacial moraine), whereas secondary succession starts where vegetation was cleared (by wildfire or abandoned farming) while intact soil, microbes, and a dormant seed bank survive — making recovery far faster. During primary succession, hardy pioneer lichens and mosses weather bare rock, trap dust, and add organic humus upon death to build soil depth and moisture retention. Across succession, soil organic matter, gross primary productivity (GPP), total biomass, species richness, and food-web complexity all increase.",
        markScheme: [
          {
            point: "Primary succession starts on lifeless bare rock with no soil and proceeds slowly.",
            keywords: ["no soil", "moraine", "lava"],
          },
          {
            point: "Secondary succession occurs on intact soil with a surviving seed bank, so recovery is much faster.",
            keywords: ["intact soil", "seed bank", "faster"],
          },
          {"point":"A similarity, e.g. in both, communities replace one another until a climax community forms / in both, each community changes the conditions for the next","keywords":["both","replace one another","sequence"]},
          {
            point: "As succession proceeds, ecosystem properties increase: any two of soil organic matter, primary productivity, total biomass, species richness, food-web complexity",
            keywords: ["gross primary productivity", "biomass", "species richness"],
          },
        ],
        commonError:
          "Forgetting to include a similarity in a 'Compare and contrast' answer, or claiming primary succession starts on soil left behind after a forest fire.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q10",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "challenge",
        guideRef: "stability-climate-change",
        marks: 5,
        question:
          "Explain the essential ecological requirements that allow a sealed mesocosm or natural ecosystem to remain stable over long timescales, and explain how afforestation and peatland restoration sequester atmospheric carbon.",
        hints: [
          "Detail the core stability pillars: continuous external solar energy, saprotrophic nutrient cycling, and one of genetic diversity, high biodiversity or a climate that stays within tolerance levels.",
          "Explain how planting trees captures atmospheric CO₂ into long-lived structural pools.",
          "Explain why blocking drainage ditches in peat bogs halts rapid aerobic decomposition of millennia-old peat.",
        ],
        modelAnswer:
          "Long-term ecosystem stability requires a continuous external supply of solar energy (sunlight) driving photosynthesis, because energy dissipates as heat and cannot cycle. Second, saprotrophic bacteria and fungi must perform closed nutrient cycling, decomposing dead organic matter back into inorganic mineral ions. Third, genetic diversity lets populations adapt, high biodiversity provides functional redundancy (multiple species performing similar roles buffer disturbances), and climatic variables must stay within tolerance levels. For climate mitigation, afforestation and reforestation lock atmospheric CO₂ into woody biomass and soil organic carbon through photosynthesis. Meanwhile, peatland restoration blocks drainage ditches to rewet bogs, restoring waterlogged, anaerobic, acidic conditions that inhibit saprotrophic decomposers and preserve millennia of accumulated carbon.",
        markScheme: [
          {
            point: "Requires continuous external solar energy input (sunlight) because energy cannot be recycled.",
            keywords: ["sunlight", "solar energy"],
          },
          {
            point: "Requires closed internal nutrient cycling by saprotrophic bacteria and fungi decomposing organic waste.",
            keywords: ["saprotrophic", "nutrient cycling"],
          },
          {
            point: "Requires genetic diversity (populations can adapt) or high biodiversity (other species can take over a lost role: functional redundancy), or climatic variables that stay within tolerance levels.",
            keywords: ["functional redundancy","biodiversity","genetic diversity","tolerance"],
          },
          {
            point: "Afforestation / reforestation captures atmospheric CO₂ into woody biomass and soil organic carbon via photosynthesis.",
            keywords: ["woody biomass", "soil organic carbon"],
          },
          {
            point: "Peatland restoration blocks drainage ditches to restore waterlogged, anaerobic, acidic conditions inhibiting decomposers.",
            keywords: ["waterlogged", "anaerobic", "acidic"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid requirements for stability or carbon sequestration mechanisms described." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies basic ecosystem needs (light or decomposers) OR gives a brief mention of tree planting without biochemical detail." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains external energy, saprotrophic nutrient cycling, and diversity or a stable climate, plus either afforestation or peatland rewetting clearly." },
          { band: "5", marks: [5, 5], descriptor: "Thoroughly links all sustainability pillars with both woody carbon storage (afforestation) and anaerobic, acidic inhibition of peat decay (rewetting)." },
        ],
        commonError:
          "Stating that energy recycles inside a sealed mesocosm alongside nutrients, or failing to specify that rewetted peatlands become waterlogged, anaerobic, and acidic to suppress saprotrophs.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p3-q11",
        kind: "written",
        level: "SL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "stability-climate-change",
        marks: 5,
        question:
          "Explain the ecological sequence by which agricultural nutrient runoff causes freshwater hypoxia and aquatic animal deaths, and distinguish between bioaccumulation and biomagnification of persistent pollutants.",
        hints: [
          "Trace all eutrophication steps clearly: nitrates/phosphates → algal bloom blocking sunlight → plant death → aerobic saprotrophic bacteria surge → high BOD depleting dissolved O₂.",
          "Explicitly state that bioaccumulation occurs within ONE individual over time whereas biomagnification occurs across HIGHER trophic levels because ~90% of biomass is lost at each step.",
        ],
        modelAnswer:
          "When excess nitrates and phosphates leach from farmland into lakes or estuaries, they stimulate an explosive algal bloom on the surface that blocks sunlight from reaching submerged aquatic plants. Deprived of light, submerged plants and dense surface algae die and sink as organic detritus. Aerobic saprotrophic bacteria multiply rapidly while decomposing this dead biomass, driving up biochemical oxygen demand (BOD) and depleting dissolved oxygen to hypoxic or anoxic levels that suffocate fish and invertebrates. Separately, bioaccumulation is the gradual buildup of a persistent, non-biodegradable chemical (such as DDT or methylmercury) inside a single organism over its lifetime when intake exceeds excretion. By contrast, biomagnification is the sharp increase in toxin concentration across successively higher trophic levels because each consumer eats many times its own body mass of contaminated food: roughly 90% of that ingested biomass is lost through respiration, egestion and excretion, while nearly all of the persistent toxin is retained in the consumer's tissues.",
        markScheme: [
          {
            point: "Excess nitrates and phosphates trigger a rapid surface algal bloom that blocks light to submerged plants.",
            keywords: ["nitrates", "phosphates", "algal bloom", "blocks sunlight"],
          },
          {
            point: "Submerged plants and algae die, providing dead organic matter decomposed by proliferating aerobic saprotrophic bacteria.",
            keywords: ["saprotrophic", "decomposing", "dead biomass"],
          },
          {
            point: "Bacterial respiration raises biochemical oxygen demand (BOD), depleting dissolved O₂ so fish and invertebrates suffocate.",
            keywords: ["biochemical oxygen demand", "bod", "dissolved oxygen", "suffocate"],
          },
          {
            point: "Bioaccumulation is buildup of a persistent toxin inside a single organism over its lifetime.",
            keywords: ["single organism", "lifetime", "exceeds excretion"],
          },
          {
            point: "Biomagnification is increasing toxin concentration across higher trophic levels as most ingested biomass is lost (respiration, egestion, excretion) while persistent toxin is retained.",
            keywords: ["higher trophic levels", "90%", "retained"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate eutrophication cascade or toxin distinction given." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions algal bloom or oxygen loss vaguely, or conflates bioaccumulation with biomagnification." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains bacterial BOD oxygen depletion accurately and defines either bioaccumulation or biomagnification with minor omissions." },
          { band: "5", marks: [5, 5], descriptor: "Complete eutrophication sequence (nutrients → bloom → light block → saprotrophs → BOD → hypoxia) plus crisp distinction between single-organism bioaccumulation and trophic biomagnification." },
        ],
        commonError:
          "Claiming that algae directly consume all the oxygen or directly poison all fish during eutrophication, instead of linking fish suffocation to aerobic saprotrophic bacterial decomposition raising BOD.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — HL EXTENSIONS & QUANTITATIVE SYNTHESIS (10 questions)
  // ===========================================================================
  {
    id: "d3-d4-continuity-organisms-ecosystems-p4",
    title: "Written Set 4 — HL Extensions & Quantitative Synthesis",
    level: "HL",
    questions: [
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q01",
        kind: "written",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "Explain the endocrine mechanisms that maintain early human pregnancy during the first trimester, and trace the hormonal shift and positive-feedback cascade that drive childbirth (parturition) at full term.",
        hints: [
          "Name the embryonic hormone secreted by the implanting blastocyst and explain how it rescues the corpus luteum.",
          "State which structure takes over progesterone and oestrogen synthesis around weeks 8–12.",
          "Describe what happens to progesterone and oestrogen at term to prime uterine oxytocin receptors.",
          "Trace fetal head stretch of the cervix → posterior pituitary → oxytocin → myometrium contractions.",
        ],
        modelAnswer:
          "An implanting blastocyst secretes human chorionic gonadotropin (hCG), which prevents degeneration of the corpus luteum so progesterone and oestrogen remain elevated to sustain the endometrium. Around weeks 8–12, the developing placenta takes over progesterone and oestrogen secretion for the remainder of gestation. Near term, falling progesterone lifts inhibition of uterine smooth muscle while rising oestrogen increases oxytocin receptors on the myometrium. Fetal head pressure stretches the cervix, sending nerve impulses to the posterior pituitary to release oxytocin; oxytocin intensifies myometrium contractions, increasing cervical stretch and driving further oxytocin release by positive feedback until birth completes.",
        markScheme: [
          {
            point: "Implanting blastocyst secretes hCG to prevent corpus luteum degeneration so progesterone stays high.",
            keywords: ["blastocyst", "hcg", "corpus luteum"],
          },
          {
            point: "Around weeks 8–12, the placenta takes over progesterone and oestrogen synthesis.",
            keywords: ["placenta", "weeks 8"],
          },
          {
            point: "At term, falling progesterone removes uterine inhibition while rising oestrogen upregulates myometrium oxytocin receptors.",
            keywords: ["oxytocin receptors", "inhibition", "myometrium"],
          },
          {
            point: "Cervical stretch sends nerve impulses to the posterior pituitary to secrete oxytocin, amplifying contractions and stretch until delivery (positive feedback).",
            keywords: ["cervical stretch", "posterior pituitary", "oxytocin"],
          },
        ],
        commonError:
          "Stating that the anterior pituitary secretes oxytocin (it is released from the posterior pituitary), or claiming rising progesterone initiates labour contractions.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q02",
        kind: "written",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "Explain how glomerular haemodynamics and the three-layer filtration barrier in Bowman's capsule form protein-free ultrafiltrate, and explain how proximal convoluted tubule (PCT) cells selectively reabsorb 100% of filtered glucose and amino acids.",
        hints: [
          "Contrast the lumen diameters of the afferent and efferent arterioles to explain high hydrostatic pressure.",
          "List the three filtration layers: capillary fenestrations, negatively charged basement membrane, and podocyte slits.",
          "Connect PCT microvilli and mitochondria to ATP-powered active Na⁺ pumping and Na⁺-cotransport.",
        ],
        modelAnswer:
          "Blood enters the glomerulus via a wider afferent arteriole and leaves through a narrower efferent arteriole, creating high hydrostatic pressure that forces water, glucose, amino acids, salts, and urea into Bowman's capsule. Filtrate passes across capillary fenestrations, a negatively charged basement membrane acting as the primary size-and-charge filter, and narrow podocyte filtration slits, retaining large plasma proteins and blood cells inside the capillary. In the PCT, epithelial cells carry dense apical microvilli maximising surface area and abundant mitochondria generating ATP. Active basolateral Na⁺ pumping establishes a gradient driving 100% reabsorption of glucose and amino acids via Na⁺-cotransport alongside ~80% of filtered water by osmosis.",
        markScheme: [
          {
            point: "Wider afferent arteriole and narrower efferent arteriole generate high glomerular hydrostatic pressure.",
            keywords: ["afferent", "efferent", "hydrostatic pressure"],
          },
          {
            point: "Fenestrations, negatively charged basement membrane, and podocyte filtration slits filter small solutes while retaining plasma proteins and blood cells.",
            keywords: ["fenestrations", "basement membrane", "podocyte"],
          },
          {
            point: "PCT epithelial cells have microvilli (large surface area) and abundant mitochondria (ATP supply).",
            keywords: ["microvilli", "mitochondria"],
          },
          {
            point: "Active Na⁺ pumping drives 100% reabsorption of glucose and amino acids by Na⁺-cotransport (plus ~80% of water by osmosis).",
            keywords: ["cotransport", "osmosis"],
          },
        ],
        commonError:
          "Reversing afferent and efferent arteriole widths, or stating that glucose is reabsorbed in the Loop of Henle or collecting duct rather than exclusively in the PCT.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q03",
        kind: "written",
        level: "HL",
        commandTerm: "Analyse",
        difficulty: "challenge",
        guideRef: "reproduction-homeostasis",
        marks: 4,
        question:
          "A marathon runner's kidneys produce glomerular filtrate at {{120}} cm³ min⁻¹. After pre-race hydration (low ADH), {{98.5%}} of filtrate volume is reabsorbed; after intense sweating during the race (high ADH), {{99.5%}} is reabsorbed. Calculate the urine production rate (`cm³ min⁻¹`) in each physiological state and explain the cellular mechanism controlling collecting duct water permeability.",
        hints: [
          "Find the unreabsorbed filtrate percentages (`100% − 98.5% = 1.5%` and `100% − 99.5% = 0.5%`) and multiply each by `120`.",
          "Trace the osmoregulatory pathway from hypothalamic osmoreceptors and posterior pituitary ADH to intracellular vesicles in collecting duct cells.",
          "Name the membrane channel proteins inserted into the apical membrane and the hypertonic medullary osmotic gradient.",
        ],
        modelAnswer:
          "Under hydrated conditions, {{100% - 98.5% = 1.5%}} (`0.015`) remains as urine, yielding {{120 * 0.015 = 1.8}} cm³ min⁻¹ of dilute urine. Under dehydrated conditions, {{100% - 99.5% = 0.5%}} (`0.005`) remains, yielding {{120 * 0.005 = 0.6}} cm³ min⁻¹ of concentrated urine (a three-fold reduction). When sweating raises blood osmolarity, hypothalamic osmoreceptors signal the posterior pituitary to secrete ADH, which binds receptors on collecting duct cells and stimulates vesicles to fuse with the apical membrane, inserting aquaporins. Water then exits down the steep osmotic gradient into the hypertonic medulla and vasa recta capillaries by osmosis.",
        markScheme: [
          {
            point: "Hydrated urine production rate calculated accurately: {{120 * 0.015 = 1.8}} cm³ min⁻¹.",
            keywords: ["1.8"],
          },
          {
            point: "Dehydrated urine production rate calculated accurately: {{120 * 0.005 = 0.6}} cm³ min⁻¹.",
            keywords: ["0.6"],
          },
          {
            point: "High blood osmolarity stimulates hypothalamic osmoreceptors → posterior pituitary secretes ADH → vesicles fuse to insert aquaporins into collecting duct apical membranes.",
            keywords: ["posterior pituitary", "vesicles", "aquaporins"],
          },
          {
            point: "Water moves out by osmosis down the osmotic gradient into the hypertonic medulla and vasa recta capillaries, restoring blood osmolarity.",
            keywords: ["hypertonic medulla", "vasa recta", "osmosis"],
          },
        ],
        commonError:
          "Multiplying `120` by `0.985` (which gives the reabsorbed volume rather than the urine rate), or claiming high ADH dilutes urine instead of concentrating it.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q04",
        kind: "written",
        level: "HL",
        commandTerm: "Outline",
        difficulty: "warmup",
        guideRef: "reproduction-homeostasis",
        marks: 3,
        question:
          "Outline the distinct functions of Sertoli cells and Leydig cells in human testes, and explain the adaptive purpose of unequal cytokinesis during human oogenesis.",
        hints: [
          "Identify which testicular cell type supports developing germ cells inside seminiferous tubules and which secretes a steroid hormone.",
          "Explain what happens to cytoplasm and chromosome sets when polar bodies form during female meiosis.",
        ],
        modelAnswer:
          "Inside the seminiferous tubules of the testes, Sertoli cells nourish and support developing spermatozoa throughout spermatogenesis. In the interstitial spaces between tubules, Leydig cells secrete testosterone to stimulate spermatogenesis and secondary sexual characteristics. During oogenesis, unequal cytokinesis discards excess haploid chromosome sets into tiny degenerating polar bodies while concentrating cytoplasm, organelles, and nutrient reserves into a single large ovum capable of supporting early embryonic development after fertilisation.",
        markScheme: [
          {
            point: "Sertoli cells inside seminiferous tubules nourish and support developing spermatozoa.",
            keywords: ["nourish", "seminiferous"],
          },
          {
            point: "Leydig cells secrete testosterone.",
            keywords: ["testosterone"],
          },
          {
            point: "Unequal cytokinesis forms tiny degenerating polar bodies to concentrate cytoplasm and nutrients into one large haploid ovum.",
            keywords: ["polar bodies", "cytoplasm", "nutrient"],
          },
        ],
        commonError:
          "Swapping the endocrine role of Leydig cells with the nourishing role of Sertoli cells, or forgetting that polar bodies are necessary to reduce chromosome number to haploid.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q05",
        kind: "written",
        level: "HL",
        commandTerm: "Explain",
        difficulty: "core",
        guideRef: "inheritance-linked-chi",
        marks: 4,
        question:
          "Distinguish coupling (cis) phase from repulsion (trans) phase in autosomal gene linkage using standard chromosome notation, and explain why recombination frequency increases with distance between two loci up to an upper limit of 50%.",
        hints: [
          "Write `AB / ab` vs `Ab / aB` and state which offspring phenotypes are parental versus recombinant in a test cross with `ab / ab`.",
          "Specify that crossing over occurs between non-sister chromatids at a chiasma during prophase I.",
          "Connect physical chromosome separation to chiasma probability and explain the 50% cap.",
        ],
        modelAnswer:
          "In coupling (cis) phase (`AB / ab`), both dominant alleles reside on the same homologous chromosome and both recessive alleles on its partner, so `AB` and `ab` are abundant parental phenotypes in an `ab / ab` test cross. In repulsion (trans) phase (`Ab / aB`), each chromosome carries one dominant and one recessive allele, making `Ab` and `aB` the parental classes while `AB` and `ab` are rare recombinants. Recombinant gametes arise only through crossing over between non-sister chromatids at a chiasma during prophase I. Greater physical separation between two loci increases the probability of a random chiasma forming between them, raising recombination frequency toward a 50% ceiling where loci behave like unlinked independently assorting genes.",
        markScheme: [
          {
            point: "Coupling (`AB / ab`) carries both dominant alleles on the same chromosome (`AB`, `ab` parental); repulsion (`Ab / aB`) carries one dominant and one recessive per chromosome (`Ab`, `aB` parental).",
            keywords: ["same homologous", "one dominant and one recessive", "parental classes"],
          },
          {
            point: "Recombinant gametes are generated by crossing over between non-sister chromatids at a chiasma in prophase I.",
            keywords: ["non-sister chromatids", "chiasma", "prophase i"],
          },
          {
            point: "Greater physical distance between loci raises the probability of a chiasma forming between them, increasing RF.",
            keywords: ["probability", "physical separation", "greater physical"],
          },
          {
            point: "Recombination frequency is capped at 50%, matching the expectation of unlinked independent assortment.",
            keywords: ["50%", "independent assortment"],
          },
        ],
        commonError:
          "Assuming double-dominant (`AB`) and double-recessive (`ab`) phenotypes are always the parental types even when the heterozygote is in repulsion (`Ab / aB`) phase.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q06",
        kind: "written",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "challenge",
        guideRef: "inheritance-linked-chi",
        marks: 5,
        question:
          "A repulsion-phase linked test cross in *Drosophila* (`Gl / gL × gl / gl`) yields **400** offspring: **170** grey vestigial (`Gl`), **166** black long (`gL`), **34** grey long (`GL`), and **30** black vestigial (`gl`). Calculate the recombination frequency (`%`), compute `χ²` against an unlinked 1 : 1 : 1 : 1 null hypothesis (`p = 0.05` critical value for `df = 3` is **7.815**), and evaluate the statistical conclusion.",
        hints: [
          "Identify the two least abundant classes (`GL` and `gl`) as the recombinants and compute `(recombinants / 400) × 100%`.",
          "Under 1 : 1 : 1 : 1 with `N = 400`, expected count is `E = 100` for every class.",
          "Compute `(O − E)² / E` for all four classes, sum them, compare with `7.815` (`df = 3`), and avoid writing that `χ²` 'proves' linkage.",
        ],
        modelAnswer:
          "The two rare classes (`34 GL + 30 gl = 64`) are recombinants, giving a recombination frequency of {{(64 / 400) * 100% = 16%}}. Under the 1 : 1 : 1 : 1 independent assortment null hypothesis (`H₀`), the expected count per class is {{E = 400 / 4 = 100}}. Calculating {{Σ((O - E)^2 / E)}} gives: {{(170 - 100)^2 / 100 = 49.00}}, {{(166 - 100)^2 / 100 = 43.56}}, {{(34 - 100)^2 / 100 = 43.56}}, and {{(30 - 100)^2 / 100 = 49.00}}, summing to {{χ^2 = 185.12}}. With {{df = 4 - 1 = 3}}, {{185.12 > 7.815}} (`p < 0.05`), so we reject `H₀`: observed counts deviate significantly from independent assortment, providing strong evidence (not mathematical proof) of autosomal linkage.",
        markScheme: [
          {
            point: "Identifies `34 GL` and `30 gl` (`64` total) as recombinants and calculates RF = 16%.",
            keywords: ["16%", "64"],
          },
          {
            point: "States expected count `E = 100` for each of the four phenotypic classes under 1 : 1 : 1 : 1.",
            keywords: ["100", "400 / 4"],
          },
          {
            point: "Correctly computes class terms (`49.00`, `43.56`, `43.56`, `49.00`) summing to `χ² = 185.12`.",
            keywords: ["185.12", "43.56"],
          },
          {
            point: "Compares `185.12 > 7.815` (`p < 0.05`) at `df = 3` and rejects the null hypothesis (`H₀`).",
            keywords: ["reject", "p < 0.05"],
          },
          {
            point: "Concludes significant departure from independent assortment, providing strong evidence (rather than proof) of autosomal linkage.",
            keywords: ["evidence", "autosomal linkage"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid RF or χ² calculation attempted." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly computes RF (16%) OR sets `E = 100`, with major arithmetic or statistical errors." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates both RF (16%) and `χ² = 185.12`, rejecting `H₀`, with minor phrasing imprecision (e.g. writing 'proves linkage')." },
          { band: "5", marks: [5, 5], descriptor: "Flawless RF (16%), exact `χ² = 185.12`, comparison against `7.815` (`df = 3`), rejection of `H₀`, and rigorous non-proof statistical wording." },
        ],
        commonError:
          "Treating `170 Gl` and `166 gL` as recombinants (giving 84%), using `df = 4` instead of `df = 3`, or writing that `χ² > 7.815` 'proves' gene linkage.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q07",
        kind: "written",
        level: "HL",
        commandTerm: "Calculate",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 4,
        question:
          "In an isolated coastal colony of **4,000** seabirds assumed to be in Hardy–Weinberg equilibrium, **360** birds have autosomal recessive pale plumage (`pp`) while the remaining **3,640** have dark plumage (`PP` or `Pp`). Calculate `q`, `p`, the expected number of homozygous dominant (`PP`) birds, and the expected number of heterozygous carrier (`Pp`) birds.",
        hints: [
          "Begin with the unambiguous recessive genotype proportion: {{q^2 = 360 / 4000}}.",
          "Take the square root to get `q`, then compute `p = 1 − q`.",
          "Compute `p² × 4,000` for `PP` and `2pq × 4,000` for `Pp`, verifying that `PP + Pp + pp = 4,000`.",
        ],
        modelAnswer:
          "The recessive phenotype proportion is {{q^2 = 360 / 4000 = 0.09}}, so the recessive allele frequency is {{q = sqrt(0.09) = 0.30}}. Using {{p + q = 1}}, the dominant allele frequency is {{p = 1 - 0.30 = 0.70}}. Expected homozygous dominant (`PP`) frequency is {{p^2 = 0.70^2 = 0.49}}, giving {{0.49 * 4000 = 1960}} birds. Expected heterozygous carrier (`Pp`) frequency is {{2pq = 2 * 0.70 * 0.30 = 0.42}}, giving {{0.42 * 4000 = 1680}} birds (verification: {{1960 + 1680 + 360 = 4000}}).",
        markScheme: [
          {
            point: "Computes `q² = 360 / 4,000 = 0.09` and takes the square root to obtain `q = 0.30`.",
            keywords: ["0.09", "0.30"],
          },
          {
            point: "Uses `p = 1 − q` to find `p = 0.70`.",
            keywords: ["0.70"],
          },
          {
            point: "Calculates homozygous dominant `PP` birds: `p² = 0.49`, giving `1960` birds.",
            keywords: ["1960", "0.49"],
          },
          {
            point: "Calculates heterozygous carrier `Pp` birds: `2pq = 0.42`, giving `1680` birds (summing with 1960 and 360 to 4,000).",
            keywords: ["1680", "0.42"],
          },
        ],
        commonError:
          "Setting `q = 0.09` without taking the square root, or omitting the factor of `2` in `2pq` (giving `840` carriers instead of `1,680`).",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q08",
        kind: "written",
        level: "HL",
        commandTerm: "Analyse",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 5,
        question:
          "Ecologists directly genotype **200** alpine wildflowers and count **70 `RR`**, **60 `Rr`**, and **70 `rr`**. Without assuming Hardy–Weinberg equilibrium, calculate exact allele frequencies `p` and `q`, determine expected HWE genotype counts, compute `χ²` against HWE expectations (critical value at `p = 0.05` for `df = 1` is **3.841**), and identify the biological mechanism most consistent with the observed pattern.",
        hints: [
          "Count alleles across all 400 gene copies (`2 × 200`): `R` = `2(70) + 60`, `r` = `60 + 2(70)`.",
          "Use your exact `p` and `q` to find HWE expected counts (`p² × 200`, `2pq × 200`, `q² × 200`).",
          "Compute `χ² = Σ((O − E)² / E)`, compare with `3.841`, and notice that BOTH homozygotes exceed expectation while heterozygotes are depleted!",
        ],
        modelAnswer:
          "Across 200 diploid plants (`400` alleles total), there are {{2 * 70 + 60 = 200}} `R` alleles and {{60 + 2 * 70 = 200}} `r` alleles, giving exact allele frequencies {{p = 200 / 400 = 0.50}} and {{q = 200 / 400 = 0.50}}. Expected HWE genotype counts are {{p^2 * 200 = 50}} `RR`, {{2pq * 200 = 100}} `Rr`, and {{q^2 * 200 = 50}} `rr`. Computing {{χ^2 = (70 - 50)^2 / 50 + (60 - 100)^2 / 100 + (70 - 50)^2 / 50 = 400 / 50 + 1600 / 100 + 400 / 50 = 8 + 16 + 8 = 32.0}}. Since {{32.0 > 3.841}} (`p < 0.05`), we reject the null hypothesis that the population is in HWE. The symmetric excess of both homozygotes and sharp deficit of heterozygotes indicate violation of random mating via inbreeding or positive assortative mating (or disruptive selection against heterozygotes).",
        markScheme: [
          {
            point: "Counts alleles directly (`200 R` and `200 r` out of `400`) to obtain exact frequencies `p = 0.50` and `q = 0.50`.",
            keywords: ["400", "0.50"],
          },
          {
            point: "Calculates HWE expected genotype counts: `50 RR`, `100 Rr`, and `50 rr`.",
            keywords: ["50", "100"],
          },
          {
            point: "Computes `χ² = 8 + 16 + 8 = 32.0` accurately.",
            keywords: ["32.0", "16"],
          },
          {
            point: "Compares `32.0 > 3.841` (`p < 0.05`) and rejects Hardy–Weinberg equilibrium.",
            keywords: ["reject", "3.841"],
          },
          {
            point: "Attributes the homozygote excess and heterozygote deficit to non-random mating (inbreeding / assortative mating) or disruptive selection.",
            keywords: ["inbreeding", "assortative", "random mating"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid allele count, expected genotype calculation, or statistical evaluation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds `p = q = 0.50` OR HWE expected counts (`50, 100, 50`) without valid `χ²` or biological interpretation." },
          { band: "3–4", marks: [3, 4], descriptor: "Computes `p`, `q`, expected counts, and `χ² = 32.0` accurately, rejecting HWE, with incomplete biological cause." },
          { band: "5", marks: [5, 5], descriptor: "Accurately performs direct allele counting, HWE expectations, `χ² = 32.0 > 3.841`, rejects HWE, and links heterozygote deficit to non-random mating (inbreeding/assortative mating)." },
        ],
        commonError:
          "Taking `sqrt(70 / 200) ≈ 0.59` instead of directly counting alleles when all three genotypes are given — which invalidates the test because HWE is what is being tested!",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q09",
        kind: "written",
        level: "HL",
        commandTerm: "Compare and contrast",
        difficulty: "core",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 4,
        question:
          "Compare and contrast population bottlenecks and the founder effect as mechanisms of genetic drift, citing one documented case study for each and explaining why drift acts most powerfully in small populations.",
        hints: [
          "State the shared mechanism (random, non-adaptive sampling error shifting allele frequencies independently of fitness).",
          "Contrast a sudden in-situ catastrophic decline (bottleneck) with a small subgroup colonising a new isolated habitat (founder effect).",
          "Name classic IB case studies: northern elephant seals / cheetahs, and Old Order Amish Ellis–van Creveld polydactyly.",
          "Explain why sampling error in small populations can lose even beneficial alleles purely by chance.",
        ],
        modelAnswer:
          "Both population bottlenecks and the founder effect are forms of genetic drift — random, non-adaptive changes in allele frequency caused by sampling error independently of survival fitness. A population bottleneck happens when a catastrophic event such as overhunting, disease, or volcanic eruption slashes an existing population's size, leaving survivors with a depleted random sample of original alleles (e.g., northern elephant seals or cheetahs). In contrast, the founder effect occurs when a tiny subgroup splits off to colonise an isolated island or community carrying unrepresentative allele frequencies (e.g., elevated Ellis–van Creveld polydactyly among Old Order Amish). Drift is far stronger in small populations because chance deaths or mating accidents cause large percentage swings in the gene pool, capable of eliminating even beneficial alleles by chance.",
        markScheme: [
          {
            point: "Similarity: both are forms of genetic drift causing random, non-adaptive allele-frequency changes via sampling error.",
            keywords: ["sampling error", "non-adaptive", "random"],
          },
          {
            point: "Bottleneck involves catastrophic decline slashing an existing population (e.g., northern elephant seals or cheetahs).",
            keywords: ["catastrophic", "elephant seals", "cheetahs"],
          },
          {
            point: "Founder effect involves a tiny subgroup colonising an isolated habitat/community with unrepresentative alleles (e.g., Old Order Amish polydactyly).",
            keywords: ["colonise", "amish", "polydactyly"],
          },
          {
            point: "In small populations, chance events cause huge random frequency fluctuations and can eliminate even beneficial alleles.",
            keywords: ["beneficial", "small populations"],
          },
        ],
        commonError:
          "Describing bottlenecks or founder effects as forms of natural selection where survivors had superior adaptive alleles, rather than random sampling error.",
      },
      {
        id: "d3-d4-continuity-organisms-ecosystems-p4-q10",
        kind: "written",
        level: "HL",
        commandTerm: "Discuss",
        difficulty: "challenge",
        guideRef: "natural-selection-hardy-weinberg",
        marks: 6,
        question:
          "Discuss why deleterious autosomal recessive alleles persist in large populations for millennia despite severe negative selection against homozygotes (illustrating with Hardy–Weinberg carrier math for a disorder affecting 1 in 2,500 births), and contrast this persistence with how disruptive selection reshapes continuous traits such as beak size in African black-bellied seedcracker finches.",
        hints: [
          "Work out `q`, `p`, and `2pq` from {{q^2 = 1 / 2500 = 0.0004}} and compare the number of healthy carriers per 2,500 people with affected homozygotes.",
          "Explain why natural selection acting on phenotypes cannot eliminate recessive alleles hidden inside healthy heterozygotes (`Aa`).",
          "Contrast this with disruptive selection where BOTH extremes outperform the intermediate phenotype, widening variance into a bimodal curve that can initiate sympatric speciation.",
        ],
        modelAnswer:
          "When an autosomal recessive disorder affects 1 in 2,500 births ({{q^2 = 0.0004}}), the recessive allele frequency is {{q = sqrt(0.0004) = 0.02}} and {{p = 0.98}}. The heterozygous carrier frequency is {{2pq = 2 * 0.98 * 0.02 = 0.0392}} (nearly 4%), meaning roughly 98 healthy carriers exist per 2,500 people — nearly 100 times more carriers than affected homozygotes. Because natural selection acts strictly on expressed phenotypes, recessive alleles are masked inside unaffected `Aa` heterozygotes, shielding the vast majority of copies from selection and preventing rapid eradication. By contrast, disruptive selection acts visibly against intermediate phenotypes while favouring both phenotypic extremes. In Cameroon's African black-bellied seedcracker finches, only very soft or very hard sedge seeds are available, so medium-beaked birds crack neither efficiently and starve. Over generations, variance widens into a bimodal distribution with small-beaked and large-beaked peaks, a divergence that can even initiate sympatric speciation.",
        markScheme: [
          {
            point: "Calculates `q = sqrt(0.0004) = 0.02` and `p = 0.98` from `q² = 1/2,500`.",
            keywords: ["0.02", "0.98"],
          },
          {
            point: "Calculates carrier frequency `2pq = 0.0392` (~98 carriers per 2,500 births — nearly 100× more carriers than affected `aa`).",
            keywords: ["0.0392", "98"],
          },
          {
            point: "Explains that selection acts on phenotypes, so deleterious recessive alleles remain masked inside unaffected `Aa` heterozygotes.",
            keywords: ["masked", "heterozygotes", "phenotypes"],
          },
          {
            point: "Explains disruptive selection favours both phenotypic extremes while selecting against the intermediate phenotype.",
            keywords: ["both phenotypic extremes", "intermediate"],
          },
          {
            point: "Applies Cameroon seedcracker finches: soft and hard sedge seeds favour small and large beaks while medium-beaked birds starve.",
            keywords: ["sedge", "medium-beaked", "starve"],
          },
          {
            point: "Notes disruptive selection widens variance into a bimodal distribution (which can, in time, lead to speciation).",
            keywords: ["bimodal", "sympatric speciation"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant Hardy–Weinberg calculation or selection explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions carriers hiding recessive alleles OR defines disruptive selection briefly without quantitative math or finch mechanism." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes `q = 0.02` and `2pq = 0.0392` and explains masking in heterozygotes, OR gives full disruptive selection analysis with bimodal outcome." },
          { band: "5–6", marks: [5, 6], descriptor: "Integrates accurate HWE math (`98` carriers vs `1` affected per `2,500`), phenotypic masking in `Aa`, and full disruptive selection dynamics (seedcrackers, bimodal curve)." },
        ],
        commonError:
          "Assuming carrier frequency equals affected prevalence (`1 in 2,500`), or confusing disruptive selection (bimodal split favouring both extremes) with stabilizing selection (favouring the intermediate).",
      },
    ],
  },
];
