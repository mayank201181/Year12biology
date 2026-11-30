import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "c3-c4-interaction-organisms-ecosystems-m1",
    title: "Paper 1A · Set 1: Core Coordination, Immunity & Ecology",
    level: "SL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "integration-body-systems",
        strategy: "Trace the spinal reflex arc in anatomical order",
        question:
          "Which sequence accurately traces the pathway of nerve impulses during an involuntary spinal pain-withdrawal reflex?",
        options: [
          "Receptor → motor neuron → spinal relay neuron → sensory neuron → effector muscle",
          "Receptor → cerebral cortex → sensory neuron → motor neuron → effector muscle",
          "Receptor → sensory neuron → spinal relay neuron → motor neuron → effector muscle",
          "Receptor → sensory neuron → cerebellum → ventral root ganglion → effector muscle",
        ],
        answerIndex: 2,
        hints: [
          "Sensory (afferent) neurons always carry impulses from a receptor toward the central nervous system.",
          "A spinal reflex arc uses an interneuron inside spinal cord grey matter before signalling the motor neuron.",
        ],
        explanation:
          "Pain withdrawal begins at skin nociceptors, travels along a sensory neuron via the dorsal root to a relay (inter)neuron in spinal cord grey matter, and exits along a motor neuron via the ventral root to contract the effector muscle. Routing through the cerebral cortex or cerebellum first would add critical delay and describes voluntary or postural processing rather than a spinal reflex.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Link blood CO₂ chemistry to chemoreceptor feedback",
        question:
          "During vigorous running, what primary chemical stimulus is detected by chemoreceptors to instruct the medulla oblongata to increase ventilation rate?",
        options: [
          "A fall in blood plasma pH caused by dissolved CO₂ forming carbonic acid",
          "A sharp fall in arterial haemoglobin oxygen saturation below 50 percent",
          "A rise in plasma glucose concentration released from skeletal muscle fibres",
          "A drop in venous blood pressure detected inside the right ventricular wall",
        ],
        answerIndex: 0,
        hints: [
          "Think about what waste gas increases rapidly in venous and arterial blood during intense aerobic respiration.",
          "Dissolved CO₂ reacts with water to produce H₂CO₃, which dissociates into H⁺ and HCO₃⁻ ions.",
        ],
        explanation:
          "Increased cellular respiration adds CO₂ to blood plasma, forming carbonic acid and H⁺ ions that lower blood pH; carotid, aortic, and medullary chemoreceptors detect this acidity and stimulate the medulla to accelerate breathing and heart rate. Arterial oxygen saturation remains near 98% during normal exercise, so low O₂ is not the primary ventilation trigger.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "integration-body-systems",
        strategy: "Match each endocrine hormone to its gland and target role",
        question:
          "Which statement correctly describes the origin and physiological regulation of melatonin in humans?",
        options: [
          "Secreted by the adrenal medulla in bright sunlight to raise metabolic heart rate",
          "Secreted by the anterior pituitary gland during exercise to dilate bronchioles",
          "Secreted by the hypothalamus during meals to trigger hepatic glycogen storage",
          "Secreted by the pineal gland in darkness to coordinate circadian sleep rhythms",
        ],
        answerIndex: 3,
        hints: [
          "Melatonin is commonly associated with sleep timing and jet lag recovery.",
          "Light detected by the retina signals the suprachiasmatic nucleus to suppress this hormone.",
        ],
        explanation:
          "The pineal gland secretes melatonin in response to darkness (inhibited by blue light detected by retinal ganglion cells signalling the suprachiasmatic nucleus), entraining circadian sleep–wake rhythms. Adrenal medulla secretes epinephrine for fight-or-flight, not melatonin.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Locate the shaded flank of a unilaterally lit shoot",
        question:
          "A young oat coleoptile is illuminated from the right side only. Why does the shoot curve toward the right over the next several hours?",
        options: [
          "Auxin accumulates on the illuminated right flank and stimulates faster cell division there",
          "Auxin accumulates on the shaded left flank and stimulates faster cell elongation there",
          "Auxin is destroyed completely by sunlight so shaded cells shrink by osmotic plasmolysis",
          "Auxin moves upward from roots exclusively along the right side to stiffen xylem vessels",
        ],
        answerIndex: 1,
        hints: [
          "To bend toward the right, which side of the cylindrical stem must become longer?",
          "In shoots, higher auxin (IAA) concentration promotes cell elongation rather than inhibiting it.",
        ],
        explanation:
          "Unilateral light from the right redistributes auxin (IAA) laterally to the shaded left side of the coleoptile, where elevated auxin promotes faster cell elongation; the longer left flank forces the shoot to bend toward the right light source. Auxin is not destroyed on the lit side, nor does bending depend on faster elongation on the lit side.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "defense-against-disease",
        strategy: "Recall the enzyme cascade from platelets to insoluble fibrin",
        question:
          "In the mammalian blood clotting cascade, what is the immediate catalytic role of active thrombin?",
        options: [
          "Converting soluble plasma fibrinogen into insoluble fibrous fibrin strands",
          "Triggering damaged endothelial cells to release circulating platelets into plasma",
          "Hydrolysing bacterial peptidoglycan cell walls trapped inside open skin wounds",
          "Stimulating hepatic cells to synthesize prothrombin from dietary vitamin K",
        ],
        answerIndex: 0,
        hints: [
          "Clotting factors activate prothrombin into thrombin first; what happens in the very next step?",
          "Look for the soluble plasma precursor that polymerizes into an insoluble fibrous mesh.",
        ],
        explanation:
          "Platelet clotting factors trigger conversion of inactive prothrombin into active thrombin, and thrombin directly catalyses the conversion of soluble fibrinogen into insoluble fibrin strands that trap red blood cells. Lysozyme—not thrombin—digests bacterial cell walls.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "defense-against-disease",
        strategy: "Contrast non-specific innate phagocytes with specific adaptive lymphocytes",
        question:
          "Which cellular interaction directly bridges innate pathogen ingestion and adaptive antibody production?",
        options: [
          "Neutrophils secreting polyclonal antibodies directly into infected tissue fluid",
          "Erythrocytes binding free bacterial toxins and transferring them to red bone marrow",
          "Macrophages presenting digested pathogen antigens to complementary helper T-cells",
          "Platelets releasing histamine to activate resting memory B-cells inside capillaries",
        ],
        answerIndex: 2,
        hints: [
          "Which phagocytic white blood cell acts as an antigen-presenting cell (APC)?",
          "Helper T-cells must recognize presented antigens before secreting cytokines to activate B-cells.",
        ],
        explanation:
          "After phagocytosing and digesting a pathogen, macrophages display antigenic peptide fragments on surface MHC proteins to helper T-cells carrying complementary receptors; those T-helper cells then secrete cytokines activating matching B-lymphocytes. Neutrophils do not secrete antibodies, and erythrocytes lack nuclei and antigen-presentation machinery.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Apply Lincoln capture–mark–recapture formula N = (M × n) / m",
        question:
          "Ecologists capture, mark, and release 45 marsh frogs in a wetland reserve. Five days later they capture 60 marsh frogs, of which 9 carry marks. What is the Lincoln index estimate of the frog population?",
        options: [
          "240 marsh frogs",
          "300 marsh frogs",
          "360 marsh frogs",
          "540 marsh frogs",
        ],
        answerIndex: 1,
        hints: [
          "Identify M = 45, n = 60, and m = 9 in the Lincoln index equation.",
          "Compute {{N = (M * n) / m = (45 * 60) / 9}}.",
        ],
        explanation:
          "Using the Lincoln index {{N = (45 * 60) / 9 = 2700 / 9 = 300}} marsh frogs. A common slip is multiplying 45 by 9 or dividing in the wrong order, which violates the proportion {{M / N = m / n}}.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Check biological targets of antibiotics vs viral structure",
        question:
          "Why are antibiotics such as penicillin completely ineffective for treating influenza or HIV infections?",
        options: [
          "Human blood plasma rapidly breaks down antibiotics whenever viral proteins appear",
          "Viruses possess thickened peptidoglycan walls that block antibiotic diffusion entirely",
          "Antibiotics stimulate viral reverse transcriptase and accelerate host cell lysis",
          "Viruses lack prokaryotic cell walls, 70S ribosomes, and independent metabolic pathways",
        ],
        answerIndex: 3,
        hints: [
          "What cellular structures do penicillin and streptomycin specifically inhibit?",
          "Are viruses cellular prokaryotes or acellular parasites using host eukaryotic machinery?",
        ],
        explanation:
          "Antibiotics disrupt prokaryotic-specific structures such as peptidoglycan cell-wall cross-linking or bacterial 70S ribosomes. Viruses are acellular, lack cell walls and ribosomes, and replicate using host eukaryotic enzymes, leaving antibiotics with no viral target. Viruses never possess peptidoglycan walls.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "populations-communities-chi",
        strategy: "Trace how violating a Lincoln assumption changes denominator m",
        question:
          "In a capture–mark–recapture study of meadow voles, the paint marks used on the first sample flake off half of the marked voles before recapture. How does this error affect the Lincoln index estimate?",
        options: [
          "It causes an underestimate because the numerator M is halved during calculation",
          "It leaves the estimate unchanged because unmarked voles mix at identical rates",
          "It causes an overestimate because fewer marked voles m are recorded in recapture",
          "It causes an underestimate because recaptured sample size n becomes artificially large",
        ],
        answerIndex: 2,
        hints: [
          "Look at {{N = (M * n) / m}}: which variable actually drops when marks rub off before the second capture?",
          "When the denominator m decreases while M and n stay similar, what happens to the quotient N?",
        ],
        explanation:
          "Flaking marks reduce the number of visibly marked recaptures (m) in the denominator of {{N = (M * n) / m}}, inflating the calculated ratio and causing a substantial overestimate of the true population. The initial count M was already recorded during the first capture.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Match sigmoid growth phase to birth/death balance",
        question:
          "Which statement accurately characterizes the plateau phase of a sigmoid population growth curve?",
        options: [
          "Natality plus immigration approximately equals mortality plus emigration around K",
          "Density-independent storms permanently push natality to zero across all habitats",
          "Abundant unlimited resources keep population doubling time constant each generation",
          "Interspecific mutualism eliminates predation so population size rises exponentially",
        ],
        answerIndex: 0,
        hints: [
          "In the plateau phase, the population graph levels off horizontally with small fluctuations.",
          "Net population change ΔN = (b + i) − (d + e) is approximately zero at carrying capacity K.",
        ],
        explanation:
          "During the plateau phase, density-dependent limiting factors balance inputs and outputs so (natality + immigration) ≈ (mortality + emigration) around carrying capacity K. Constant doubling time describes the earlier exponential phase, not the plateau.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Verify mutual benefit (+/+) in classic IB symbiosis pairs",
        question:
          "Which ecological partnership exemplifies mutualism in which a bacterium fixes atmospheric nitrogen inside specialized plant root nodules?",
        options: [
          "Mycorrhizal fungi exchanging soil nitrate for xylem sap with coniferous trees",
          "Zooxanthellae dinoflagellates fixing gaseous nitrogen inside reef-building corals",
          "Saprotrophic soil bacteria decomposing dead cellulose around orchid root hairs",
          "Rhizobium bacteria supplying fixed ammonium to legumes in return for sugars",
        ],
        answerIndex: 3,
        hints: [
          "Which plant family forms root nodules containing leghaemoglobin to keep oxygen low for nitrogenase?",
          "Distinguish Rhizobium (nitrogen-fixing bacteria) from mycorrhizal fungi (water and phosphate uptake).",
        ],
        explanation:
          "Rhizobium bacteria live inside legume root nodules, fixing atmospheric N₂ into ammonium usable by the plant while receiving photosynthetic carbohydrates and an anaerobic environment. Mycorrhizal fungi assist primarily with water and phosphate uptake rather than N₂ fixation, and zooxanthellae perform photosynthesis in corals.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Apply NPP = GPP − R",
        question:
          "A temperate grassland has a gross primary productivity (GPP) of 18,500 kJ m⁻² yr⁻¹ and loses 11,200 kJ m⁻² yr⁻¹ via producer cellular respiration. What is its net primary productivity (NPP)?",
        options: [
          "29,700 kJ m⁻² yr⁻¹",
          "7,300 kJ m⁻² yr⁻¹",
          "1,850 kJ m⁻² yr⁻¹",
          "6,050 kJ m⁻² yr⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Net primary productivity is the chemical energy left over after plants use some for their own respiration.",
          "Subtract producer respiration R from gross primary productivity GPP.",
        ],
        explanation:
          "Using {{NPP = GPP - R = 18500 - 11200 = 7300}} kJ m⁻² yr⁻¹. Adding GPP and R (29,700) double-counts respiratory loss, while taking 10% of GPP confuses trophic transfer efficiency with producer respiration.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Apply thermodynamic energy flow vs nutrient recycling",
        question:
          "Why is an ecological pyramid of energy always upright even in pelagic ocean ecosystems where standing zooplankton biomass briefly exceeds phytoplankton biomass?",
        options: [
          "Energy is continuously lost as respiratory heat at every trophic transfer over time",
          "Top marine predators recycle thermal energy back to photosynthetic algae at night",
          "Phytoplankton absorb solar energy at 90 percent efficiency across all ocean depths",
          "Zooplankton gain extra chemical energy directly from dissolved oceanic carbonate",
        ],
        answerIndex: 0,
        hints: [
          "Think about the units of a pyramid of energy: kJ m⁻² yr⁻¹ integrates energy flow over an entire year.",
          "Can living organisms reconvert dissipated respiratory heat back into usable chemical energy?",
        ],
        explanation:
          "Pyramids of energy measure total energy flow per unit area per year (kJ m⁻² yr⁻¹); because cellular respiration dissipates most chemical energy as unrecyclable heat at every trophic step, each higher trophic level inevitably receives far less annual energy than the level below. Phytoplankton reproduce so rapidly that their annual energy output still dwarfs zooplankton even if standing biomass looks briefly inverted.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "defense-against-disease",
        strategy: "Apply herd-immunity threshold formula p_c = 1 − 1/R₀",
        question:
          "A newly emerging respiratory virus has a basic reproduction number {{R_0 = 4}}. What minimum percentage of the population must be immune to achieve herd immunity?",
        options: [
          "25 percent of the population",
          "50 percent of the population",
          "75 percent of the population",
          "80 percent of the population",
        ],
        answerIndex: 2,
        hints: [
          "Recall the herd-immunity threshold equation {{p_c = 1 - 1/R_0}}.",
          "Substitute {{R_0 = 4}} to find {{1 - 1/4}}, then convert the decimal to a percentage.",
        ],
        explanation:
          "Substituting {{R_0 = 4}} gives {{p_c = 1 - 1/4 = 0.75 = 75}}% immune required so each infected host transmits on average to fewer than 1 susceptible individual. Choosing 25% gives {{1/R_0}}, which is the maximum susceptible fraction rather than the required immune fraction.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Connect PIN3 efflux carriers to H⁺-ATPase wall acidification [HL]",
        question:
          "[HL] Which intracellular mechanism directly links elevated auxin (IAA) concentration on the shaded side of a shoot to irreversible cell elongation?",
        options: [
          "Auxin inhibits plasma-membrane aquaporins, preventing water exit during daylight",
          "Auxin triggers rapid mitotic spindle assembly inside shaded cortical vacuoles",
          "Auxin activates lignin synthase enzymes that thicken secondary xylem walls",
          "Auxin activates H⁺-ATPase pumps that acidify cell walls so expansins loosen cellulose",
        ],
        answerIndex: 3,
        hints: [
          "Recall the acid-growth hypothesis for shoot phototropism at HL.",
          "Lower pH inside the cell wall activates wall-loosening proteins that break hydrogen bonds between cellulose microfibrils.",
        ],
        explanation:
          "In shaded shoot cells receiving laterally pumped IAA from PIN3 carriers, auxin activates plasma-membrane H⁺-ATPase proton pumps, lowering apoplastic cell-wall pH so expansins break hydrogen bonds between cellulose microfibrils and hemicelluloses; osmotic turgor then stretches the loosened wall. Bending arises from cell elongation rather than mitosis or lignification.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "integration-body-systems",
        strategy: "Distinguish dorsal sensory entry from ventral motor exit in spinal anatomy",
        question:
          "In a mammalian spinal pain-withdrawal reflex arc, where is the cell body of the sensory (afferent) neuron located?",
        options: [
          "Inside the ventral root horn of spinal cord grey matter",
          "Inside the dorsal root ganglion just outside the spinal cord",
          "Inside the primary motor cortex of the cerebral hemisphere",
          "Inside the skeletal muscle spindle adjacent to the effector",
        ],
        answerIndex: 1,
        hints: [
          "Recall SAME DAVE: sensory afferent fibres enter the spinal cord through the dorsal side.",
          "Look for the distinct cluster of sensory neuron cell bodies along the incoming spinal root.",
        ],
        explanation:
          "Sensory (afferent) neurons enter the spinal cord through the dorsal root and house their cell bodies in a swelling called the dorsal root ganglion just outside the cord. A common mistake is placing sensory cell bodies in the ventral horn of grey matter, which instead contains motor neuron cell bodies.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "defense-against-disease",
        strategy: "Separate chemical primary secretions from physical barriers and leukocytes",
        question:
          "Which group lists strictly chemical primary surface barriers that inhibit pathogens before they enter internal tissues?",
        options: [
          "Lysozyme in tears, acidic sebum on skin, and gastric HCl at pH 2",
          "Ciliated tracheal epithelium, keratinized epidermis, and fibrin clots",
          "Phagocytic macrophages, helper T-lymphocytes, and circulating plasma cells",
          "Sticky airway mucus, tightly packed epidermal layers, and memory B-cells",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish enzymes and acids (chemical barriers) from structural or cellular layers.",
          "Check which set excludes mechanical structures like cilia and keratinized cells as well as white blood cells.",
        ],
        explanation:
          "Lysozyme (which hydrolyses bacterial cell walls in tears and saliva), acidic skin sebum, and stomach HCl (pH ~2) all neutralize microbes chemically at external or mucosal surfaces. Students often fall for keratinized epidermis, sticky mucus, or ciliated epithelium, which act primarily as physical or mechanical barriers rather than chemical ones.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Match chemical inhibition of competitors to the correct ecological term",
        question:
          "Black walnut roots release juglone into surrounding soil to suppress germination of nearby plant competitors, just as *Penicillium* fungi secrete penicillin to inhibit nearby bacteria. What is this interaction called?",
        options: [
          "Obligate trophic mutualism",
          "Bottom-up nutrient limitation",
          "Interspecific allelopathy",
          "Temporal resource partitioning",
        ],
        answerIndex: 2,
        hints: [
          "Both organisms release bioactive chemical compounds that harm competing species in the same habitat.",
          "Distinguish direct chemical warfare against competitors from cooperative resource sharing.",
        ],
        explanation:
          "Allelopathy occurs when an organism secretes chemical inhibitors (such as juglone from black walnut) into its environment to suppress competing plants; secretion of antibiotics such as penicillin by *Penicillium* is the closely related microbial form of chemical inhibition. A common misconception is confusing allelopathy with resource partitioning, which reduces competition by dividing niches rather than chemically inhibiting rivals.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "transfers-energy-matter",
        strategy: "Contrast internal ingestion of detritus with extracellular enzyme secretion",
        question:
          "How do detritivores such as earthworms and dung beetles differ fundamentally from saprotrophs such as woodland fungi in ecosystem nutrient cycling?",
        options: [
          "Detritivores fix inorganic CO₂ using sunlight while saprotrophs oxidize sulfide",
          "Detritivores ingest dead organic matter internally while saprotrophs digest it extracellularly",
          "Detritivores recycle dissipated thermal heat while saprotrophs recycle mineral ions",
          "Detritivores consume living herbivores while saprotrophs consume living plant shoots",
        ],
        answerIndex: 1,
        hints: [
          "Both detritivores and saprotrophs are heterotrophs feeding on non-living organic matter.",
          "Compare *where* digestion happens: inside a digestive tract versus outside the cells via secreted enzymes.",
        ],
        explanation:
          "Detritivores (like earthworms and dung beetles) ingest dead organic matter and digest it internally, whereas saprotrophs (fungi and bacteria) secrete extracellular hydrolytic enzymes onto dead material and absorb the digested products. Students frequently lump both together or claim that decomposers recycle thermal energy, even though energy flows strictly one way.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Trace the parallel ascending white-matter collateral alongside the spinal arc",
        question:
          "Why does a person consciously feel sharp pain in their fingertips a split-second *after* an involuntary reflex has already snatched their hand away from a hot pan?",
        options: [
          "Motor neurons conduct retrograde pain impulses from the biceps back to the cortex",
          "Adrenal epinephrine must reach cutaneous nociceptors before pain can be felt",
          "Dorsal root ganglia delay sensory firing until skeletal muscle relaxation finishes",
          "A collateral spinal relay branch ascends white-matter tracts to the brain separately",
        ],
        answerIndex: 3,
        hints: [
          "The local spinal loop activates the motor neuron immediately without waiting for cerebral processing.",
          "Think about how sensory information still reaches conscious awareness in the brain after the spinal synapse.",
        ],
        explanation:
          "While the spinal relay neuron immediately excites the motor neuron to withdraw the limb in milliseconds, a separate collateral branch ascends spinal white-matter tracts to the brain so conscious pain is perceived moments later. A common trap is assuming motor neurons transmit pain backward or that conscious perception triggers the withdrawal.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m1-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Trace dissolved CO₂ → carbonic acid → H⁺ ions → depleted carbonate ions (CO₃²⁻)",
        question:
          "As rising atmospheric {{CO_2}} dissolves into surface oceans, why does ocean acidification impair skeletal growth in reef-building corals and shelled molluscs?",
        options: [
          "Dissolved CO₂ displaces all dissolved oxygen so coral polyps suffocate immediately",
          "Carbonic acid releases excess H⁺ ions that lower pH and bind carbonate ions needed for CaCO₃ skeletons",
          "Elevated CO₂ raises ocean pH sharply, preventing calcium ions from entering marine water",
          "Dissolved CO₂ directly inhibits zooxanthellae photosynthesis by blocking sunlight penetration",
        ],
        answerIndex: 1,
        hints: [
          "Write the reaction of CO₂ with water to form carbonic acid (H₂CO₃), which dissociates into H⁺ and HCO₃⁻.",
          "Recall how extra H⁺ ions interact with free carbonate ions (CO₃²⁻) required to build calcium carbonate shells.",
        ],
        explanation:
          "Atmospheric CO₂ dissolves in seawater to form carbonic acid (H₂CO₃), which dissociates into H⁺ and bicarbonate ions (HCO₃⁻). The excess H⁺ lowers ocean pH and combines with carbonate ions (H⁺ + CO₃²⁻ → HCO₃⁻), depleting the CO₃²⁻ pool that corals and molluscs need to precipitate calcium carbonate (CaCO₃) skeletons.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-m2",
    title: "Paper 1A · Set 2: Applied Data, Sampling & Carbon Fluxes",
    level: "SL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "integration-body-systems",
        strategy: "Compare sympathetic epinephrine action vs parasympathetic vagus action",
        question:
          "Which physiological combination occurs immediately when epinephrine (adrenaline) is secreted from the adrenal medulla during acute stress?",
        options: [
          "Heart rate decreases, bronchioles constrict, and blood flow shifts toward the small intestine",
          "Heart rate increases, bronchioles dilate, and hepatic glycogenolysis raises blood glucose",
          "Heart rate increases, bronchioles constrict, and insulin secretion surges from beta cells",
          "Heart rate decreases, bronchioles dilate, and pineal melatonin secretion rises sharply",
        ],
        answerIndex: 1,
        hints: [
          "Epinephrine prepares skeletal muscles for rapid aerobic ATP production ('fight or flight').",
          "To fuel muscles quickly, the body needs more oxygen delivery and more circulating glucose.",
        ],
        explanation:
          "Epinephrine accelerates sinoatrial node firing (increasing cardiac output), dilates bronchioles to maximize O₂ ventilation, diverts blood from the gut to skeletal muscles, and stimulates liver glycogen breakdown into glucose. Bronchoconstriction and gut vasodilation correspond to parasympathetic rest-and-digest control.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "integration-body-systems",
        strategy: "Multiply heart rate by stroke volume and convert cm³ to dm³",
        question:
          "During a rowing time trial, an athlete's heart rate reaches 150 beats min⁻¹ with an average stroke volume of 120 cm³. What is the athlete's cardiac output in dm³ min⁻¹?",
        options: [
          "1.8 dm³ min⁻¹",
          "12.5 dm³ min⁻¹",
          "15.0 dm³ min⁻¹",
          "18.0 dm³ min⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Cardiac output equals heart rate multiplied by stroke volume ({{CO = HR * SV}}).",
          "Divide the result in cm³ min⁻¹ by 1,000 because {{1 dm^3 = 1000 cm^3}}.",
        ],
        explanation:
          "Multiplying {{150 * 120 = 18000}} cm³ min⁻¹ and dividing by 1,000 converts to 18.0 dm³ min⁻¹. Choosing 1.8 dm³ min⁻¹ comes from dividing by 10,000 instead of 1,000.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "defense-against-disease",
        strategy: "Apply F-H-L (Faster, Higher, Longer) for secondary immune responses",
        question:
          "A vaccinated adult is exposed to the same viral antigen six months after an initial vaccine dose. How does the secondary antibody response compare with the primary response?",
        options: [
          "Shorter lag phase, dramatically higher peak antibody concentration, and slower decline",
          "Longer lag phase, identical peak antibody concentration, and faster plasma clearance",
          "Zero lag phase, lower peak antibody concentration, and reliance solely on phagocytes",
          "Shorter lag phase, lower peak antibody concentration, and exclusively IgM secretion",
        ],
        answerIndex: 0,
        hints: [
          "Which specialized lymphocytes persist after the primary response to recognize the antigen immediately?",
          "Memory B-cells proliferate rapidly into huge numbers of antibody-secreting plasma cells.",
        ],
        explanation:
          "Long-lived memory B-cells bypass slow naïve clonal selection, rapidly differentiating into plasma cells so the secondary response shows a much shorter lag phase (1–2 days), a vastly higher peak antibody titre (mostly IgG), and prolonged persistence. Relying solely on phagocytes describes non-specific innate defence.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Explain AMR via pre-existing variation and Darwinian selection",
        question:
          "Which statement accurately explains how methicillin-resistant *Staphylococcus aureus* (MRSA) becomes dominant inside a hospital ward?",
        options: [
          "Methicillin chemically mutates bacterial ribosomes so every cell adapts intentionally",
          "Hospital patients produce fewer antibodies after taking repeated courses of penicillin",
          "Pre-existing resistant mutants survive antibiotic exposure and reproduce disproportionately",
          "Resistant bacteria convert viral capsids into impermeable peptidoglycan cell walls",
        ],
        answerIndex: 2,
        hints: [
          "Does the antibiotic create the resistance mutation, or does it act as a selective pressure?",
          "Apply natural selection: random heritable variation exists before selective elimination of susceptible cells.",
        ],
        explanation:
          "Random mutations (or resistance plasmids transferred via conjugation) arise independently before antibiotic exposure; methicillin kills susceptible bacteria while resistant variants survive and pass resistance alleles to offspring. Antibiotics do not intentionally induce resistance mutations.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Identify HIV's exact lymphocyte target and downstream cascade",
        question:
          "Why does untreated HIV infection eventually leave patients vulnerable to rare opportunistic fungal and bacterial infections?",
        options: [
          "HIV destroys platelet precursors in bone marrow, preventing all wound clotting",
          "HIV binds to circulating antibodies in plasma and permanently neutralizes lysozyme",
          "HIV infects mature red blood cells, blocking oxygen transport to lymph nodes",
          "HIV destroys CD4⁺ helper T-cells, impairing cytokine activation of B- and T-cells",
        ],
        answerIndex: 3,
        hints: [
          "Which specific white blood cell carries the CD4 receptor targeted by HIV?",
          "Without helper T-cells secreting cytokines, what happens to adaptive B-cell and cytotoxic T-cell responses?",
        ],
        explanation:
          "HIV specifically infects and progressively depletes CD4⁺ helper T-lymphocytes; when counts fall critically low, B-cells and cytotoxic T-cells lack cytokine activation, collapsing adaptive immunity (AIDS) and allowing opportunistic infections to thrive. HIV does not target erythrocytes or megakaryocytes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Scale mean quadrat count by (habitat area / quadrat area)",
        question:
          "Students survey a 20 m × 15 m meadow using ten randomly placed 0.5 m × 0.5 m quadrats and find a mean of 6.5 clover plants per quadrat. What is the estimated total clover population in the meadow?",
        options: [
          "1,950 clover plants",
          "7,800 clover plants",
          "3,900 clover plants",
          "975 clover plants",
        ],
        answerIndex: 1,
        hints: [
          "First find both areas in m²: meadow = {{20 * 15 = 300}} m², and one quadrat = {{0.5 * 0.5 = 0.25}} m².",
          "How many 0.25 m² quadrats fit inside 300 m²? Multiply that factor by 6.5.",
        ],
        explanation:
          "Total meadow area is 300 m² and each quadrat has area {{0.5 * 0.5 = 0.25}} m², so {{300 / 0.25 = 1200}} quadrats fit in the meadow; multiplying {{6.5 * 1200 = 7800}} clover plants. Taking quadrat area as 0.5 m² instead of 0.25 m² yields the tempting distractor 3,900.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Distinguish density-dependent vs density-independent limiting factors",
        question:
          "Which limiting factor acts in a density-independent manner on a coastal seabird colony?",
        options: [
          "A severe category-4 typhoon flooding every coastal nesting cliff simultaneously",
          "Rapid transmission of avian mites spreading across crowded nesting burrows",
          "Intraspecific competition among chicks for limited shoreline fish deliveries",
          "Increased predation by coastal foxes drawn to dense fledgling aggregations",
        ],
        answerIndex: 0,
        hints: [
          "A density-independent factor kills a similar fraction of organisms regardless of whether the population is sparse or crowded.",
          "Weather catastrophes are abiotic events unaffected by population size.",
        ],
        explanation:
          "An extreme typhoon destroys nests regardless of seabird population density, making it density-independent. Parasitism, intraspecific food competition, and predator attraction all intensify as population density rises (density-dependent).",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Compute contingency-table expected count E = (row × col) / grand total",
        question:
          "Across 100 random rocky-shore quadrats, limpets occur in 50 quadrats and green algae occur in 40 quadrats. Under the null hypothesis of independence, what is the expected number of quadrats containing *both* species?",
        options: [
          "10 quadrats",
          "25 quadrats",
          "20 quadrats",
          "45 quadrats",
        ],
        answerIndex: 2,
        hints: [
          "Use {{E = (" + '"row total"' + " * " + '"column total"' + ") / " + '"grand total"' + "}}.",
          "Multiply the number of limpet-present quadrats (50) by algae-present quadrats (40) and divide by 100.",
        ],
        explanation:
          "Under independence, {{E = (50 * 40) / 100 = 2000 / 100 = 20}} quadrats expected to contain both species. Averaging 50 and 40 (45) or taking a quarter of 100 (25) ignores the actual marginal species frequencies.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "populations-communities-chi",
        strategy: "Identify top-down predator cascades vs bottom-up nutrient limits",
        question:
          "When sea otters were hunted out of a Pacific kelp reef, sea urchin numbers exploded and stripped the kelp forest down to bare rock. Which ecological control mechanism does this collapse illustrate?",
        options: [
          "Loss of top-down control triggering a trophic cascade through herbivores",
          "Loss of bottom-up control caused by depleted coastal sunlight intensity",
          "Interspecific mutualism between sea otters and photosynthetic kelp blades",
          "Competitive exclusion of sea urchins by invasive planktonic algae",
        ],
        answerIndex: 0,
        hints: [
          "Does the disturbance begin at a high trophic level (predator) or at abiotic nutrients/producers?",
          "Removing a keystone predator releases herbivores from predation, cascading downward to producers.",
        ],
        explanation:
          "Sea otters exert top-down control by preying on sea urchins; removing the predator released urchins to overgraze kelp producers in a classic trophic cascade. Bottom-up control would involve changes in nutrients, light, or primary productivity driving higher levels.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "populations-communities-chi",
        strategy: "Check predator–prey phase lag on population time-series",
        question:
          "In a 40-year trapping record of snowshoe hares and Canadian lynx, how do the two oscillating population curves relate in time?",
        options: [
          "Lynx peaks occur strictly ahead of hare peaks because predators stimulate prey births",
          "Lynx peaks consistently lag behind hare peaks due to delayed reproductive feedback",
          "Hare and lynx populations peak identically on the exact same month every decade",
          "Lynx numbers remain flat at carrying capacity while only hares oscillate annually",
        ],
        answerIndex: 1,
        hints: [
          "Can predator numbers boom *before* abundant food is available, or *after* prey multiply?",
          "Predator reproduction takes time after prey abundance peaks, creating a phase lag.",
        ],
        explanation:
          "Predator populations expand only after high prey abundance boosts survival and reproduction, then crash after over-consuming prey—producing coupled cycles in which lynx peaks lag behind hare peaks. Synchronous or predator-leading peaks contradict consumer resource dependence.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Compute (energy at trophic level 2 / energy at level 1) × 100",
        question:
          "In a woodland ecosystem, producer net primary productivity is 12,500 kJ m⁻² yr⁻¹ and primary consumers convert 1,500 kJ m⁻² yr⁻¹ into new biomass. What is the trophic energy-transfer efficiency?",
        options: [
          "8.3 percent",
          "10.0 percent",
          "15.0 percent",
          "12.0 percent",
        ],
        answerIndex: 3,
        hints: [
          "Divide the energy at the higher trophic level (1,500) by the energy at the lower trophic level (12,500).",
          "Multiply the resulting decimal by 100 to obtain the percentage.",
        ],
        explanation:
          "Trophic efficiency = {{(1500 / 12500) * 100 = 0.12 * 100 = 12.0}}%. Choosing 8.3% comes from inverting the ratio ({{12500 / 1500 = 8.33}}), a classic calculation slip.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Connect anaerobic acidic waterlogged bog chemistry to saprotroph inhibition",
        question:
          "Why do waterlogged peat bogs act as major long-term terrestrial carbon sinks?",
        options: [
          "Peat mosses perform chemoautotrophy using dissolved granite rather than sunlight",
          "High water temperatures rapidly crystallize plant starch directly into limestone",
          "Anaerobic and acidic conditions inhibit saprotrophs, leaving organic matter undecayed",
          "Peatland herbivores digest cellulose completely without releasing any respiratory CO₂",
        ],
        answerIndex: 2,
        hints: [
          "What organisms normally decompose dead plant litter and release CO₂ back to the atmosphere?",
          "Why can aerobic saprotrophic fungi and bacteria barely function in acidic, oxygen-starved waterlogged soil?",
        ],
        explanation:
          "Waterlogged peatlands are anaerobic and acidic, suppressing aerobic saprotrophic bacteria and fungi so dead *Sphagnum* moss and plant tissues accumulate only partially decomposed, sequestering organic carbon for millennia. Limestone forms from marine CaCO₃ shells, not plant starch.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Separate annual Northern Hemisphere seasonality from multi-decade fossil trend",
        question:
          "What primarily causes the regular annual drop in atmospheric CO₂ between May and September visible on the Mauna Loa Keeling curve?",
        options: [
          "Complete global shutdown of industrial fossil-fuel combustion during summer holidays",
          "Peak terrestrial photosynthesis across extensive Northern Hemisphere forests drawing down CO₂",
          "Increased solubility of CO₂ gas in warmer tropical surface ocean waters in July",
          "Enhanced volcanic absorption of atmospheric carbon dioxide during summer solstices",
        ],
        answerIndex: 1,
        hints: [
          "Which hemisphere holds roughly two-thirds of Earth's landmass and huge boreal/temperate forests?",
          "During May–September, is it summer or winter in the Northern Hemisphere, and does photosynthesis exceed respiration?",
        ],
        explanation:
          "Because the Northern Hemisphere contains most of Earth's terrestrial forest biomass, spring and summer leaf-out (May–September) drives net photosynthetic CO₂ uptake exceeding global respiration, producing the annual dip. Warmer oceans actually hold *less* dissolved CO₂ gas, not more.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "transfers-energy-matter",
        strategy: "Sum carbon outputs and compare against photosynthetic carbon uptake",
        question:
          "A regional forest absorbs 12.4 Gt C yr⁻¹ via photosynthesis while losing 6.1 Gt C yr⁻¹ to plant respiration, 5.8 Gt C yr⁻¹ to soil decomposition, and 1.2 Gt C yr⁻¹ to wildfires. What is the region's net carbon status?",
        options: [
          "Net carbon source releasing 0.7 Gt C yr⁻¹ to the atmosphere",
          "Net carbon sink absorbing 0.7 Gt C yr⁻¹ from the atmosphere",
          "Net carbon sink absorbing 0.5 Gt C yr⁻¹ from the atmosphere",
          "Net carbon source releasing 1.2 Gt C yr⁻¹ to the atmosphere",
        ],
        answerIndex: 0,
        hints: [
          "Add all three carbon-release fluxes: autotrophic respiration + soil decomposition + wildfires.",
          "Subtract total carbon release from photosynthetic uptake (12.4); a negative value means net release (source).",
        ],
        explanation:
          "Total carbon release is {{6.1 + 5.8 + 1.2 = 13.1}} Gt C yr⁻¹, exceeding photosynthetic uptake of 12.4 Gt C yr⁻¹ by 0.7 Gt C yr⁻¹, so the region acts as a net carbon source of 0.7 Gt C yr⁻¹. Ignoring wildfires gives the tempting +0.5 Gt C yr⁻¹ sink figure.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Identify positive feedback amplification in climacteric ethylene signalling [HL]",
        question:
          "[HL] Placing one ripe banana inside a sealed paper bag with green bananas accelerates ripening of every banana inside. Which regulatory mechanism explains this observation?",
        options: [
          "Negative feedback in which starch breakdown inhibits gaseous auxin diffusion",
          "Antagonistic competition between root cytokinins and shaded-side PIN3 pumps",
          "Positive feedback in which gaseous ethylene triggers further ethylene synthesis",
          "Autonomic reflex signalling carried along vascular phloem companion cells",
        ],
        answerIndex: 2,
        hints: [
          "Which gaseous plant hormone diffuses through air from ripe climacteric fruits?",
          "When a hormone stimulates its own increased production, is that negative or positive feedback?",
        ],
        explanation:
          "Ripe climacteric fruits emit gaseous ethylene (C₂H₄), which diffuses to adjacent green fruits, activates ripening enzymes (cell-wall softening and starch-to-sugar hydrolysis), and stimulates even more ethylene production in a self-amplifying positive feedback loop. Negative feedback would suppress rather than amplify ethylene release.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "integration-body-systems",
        strategy: "Compare hypothalamic portal capillaries (anterior) vs direct axons (posterior)",
        question:
          "How does hypothalamic regulation of the anterior pituitary gland differ structurally from regulation of the posterior pituitary gland?",
        options: [
          "Anterior pituitary receives vagus axons whereas posterior pituitary relies on spinal arcs",
          "Anterior pituitary secretes ADH and oxytocin whereas posterior pituitary secretes TSH",
          "Anterior pituitary detects blood pH directly whereas posterior pituitary detects daylight",
          "Anterior pituitary receives hormones via portal vessels while hypothalamic axons enter posterior pituitary",
        ],
        answerIndex: 3,
        hints: [
          "Recall which lobe is connected to the hypothalamus by a tiny specialized capillary bed.",
          "Recall which lobe stores and secretes ADH and oxytocin directly from hypothalamic axon terminals.",
        ],
        explanation:
          "Neurosecretory cells in the hypothalamus release regulatory hormones into a tiny portal capillary bed controlling the anterior pituitary (which secretes TSH, FSH, and LH), whereas hypothalamic axons extend directly into the posterior pituitary to secrete ADH and oxytocin. A common mistake is swapping the hormones or structural links of the two pituitary lobes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Link ruptured arterial plaque and fibrin clotting to myocardial starvation",
        question:
          "Which pathological sequence explains how coronary thrombosis triggers a myocardial infarction (heart attack)?",
        options: [
          "A fibrin clot blocks a coronary artery over a ruptured plaque, starving myocardium of O₂ and glucose",
          "Circulating memory B-cells agglutinate red blood cells inside the right atrial chamber",
          "Deficiency of blood Ca²⁺ ions prevents platelet plugs from sealing leaky ventricular valves",
          "Excess salivary lysozyme enters plasma and hydrolyses smooth muscle lining the aorta",
        ],
        answerIndex: 0,
        hints: [
          "What happens when the normal clotting cascade is triggered *inside* an unbroken artery supplying heart muscle?",
          "Think about what essential aerobic respiration substrates downstream cardiac cells lose when blood flow stops.",
        ],
        explanation:
          "When a fatty plaque ruptures inside a coronary artery, exposed sub-endothelial collagen activates platelets and the thrombin–fibrin clotting cascade, blocking blood flow and starving downstream cardiac muscle (myocardium) of oxygen and glucose. Students sometimes confuse thrombosis (inappropriate vessel clotting) with clotting failure caused by low Ca²⁺ or haemophilia.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "populations-communities-chi",
        strategy: "Compare χ² to 3.841 AND check whether 'Both present' O is above or below E",
        question:
          "In 100 random moorland quadrats, observed counts for gorse (A) and heather (B) are: Both present = 15, Gorse only = 45, Heather only = 35, Neither = 5. Given {{χ^2 = 37.5}} ({{df = 1}}, critical value = 3.841 at {{p = 0.05}}), which conclusion is valid?",
        options: [
          "Reject H₀ and conclude a significant positive association because χ² exceeds 3.841",
          "Reject H₀ and conclude a significant negative association because observed co-occurrence is below expected",
          "Fail to reject H₀ because both gorse and heather occur in at least half the quadrats",
          "Accept H₀ because expected frequencies are unequal across the four contingency-table cells",
        ],
        answerIndex: 1,
        hints: [
          "First find the expected count for 'Both present': gorse total is 60 and heather total is 50 out of 100.",
          "Compare observed 'Both present' (15) with expected 'Both present' ({{(60 * 50) / 100 = 30}}).",
        ],
        explanation:
          "Because {{χ^2 = 37.5 > 3.841}}, we reject H₀; expected co-occurrence under independence is {{(60 * 50) / 100 = 30}}, so observed co-occurrence (15) is far lower than expected, indicating a statistically significant **negative** association. A frequent exam trap is calling every significant χ² result a positive association without comparing O against E in the 'Both present' cell.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Differentiate producer-driven bottom-up nutrient control from predator-driven top-down control",
        question:
          "Agricultural runoff doubles dissolved nitrate concentrations in a coastal bay, triggering a dense phytoplankton bloom followed by rapid increases in zooplankton and anchovy populations. Which ecological control mechanism does this illustrate?",
        options: [
          "Top-down trophic cascade driven by removal of apex predatory seabirds",
          "Competitive exclusion of native benthic decomposers by invasive shellfish",
          "Density-independent storm disturbance reducing primary carrying capacity",
          "Bottom-up control initiated by increased abiotic nutrient availability",
        ],
        answerIndex: 3,
        hints: [
          "Ask where the disturbance enters the food web: at the top predator level or at abiotic nutrients feeding primary producers?",
          "Notice that phytoplankton increase first and the effect propagates upward to higher consumers.",
        ],
        explanation:
          "Bottom-up control occurs when changes in abiotic resources (such as dissolved nitrates, phosphates, or sunlight) alter primary producer productivity and cascade upward to herbivores and carnivores. Students often mislabel any multi-level food-web shift as a top-down cascade, which instead starts with changes in predator or herbivore abundance.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transfers-energy-matter",
        strategy: "Check mandatory units, bar geometry, and orientation of energy pyramids",
        question:
          "Which drawing convention is mandatory when constructing a scientifically valid ecological pyramid of energy?",
        options: [
          "Plot instantaneous dry mass in g m⁻² inside smooth sloping triangular boundaries",
          "Omit the primary producer tier because autotrophs capture renewable solar heat",
          "Draw proportional stepped horizontal bars labelled in flux units of kJ m⁻² yr⁻¹",
          "Invert the bottom bar whenever marine algae reproduce faster than grazing zooplankton",
        ],
        answerIndex: 2,
        hints: [
          "Check both the required physical units (energy per area per time) and the geometric shape of each trophic tier.",
          "Remember that energy pyramids measure annual energy flow, not instantaneous standing biomass.",
        ],
        explanation:
          "Pyramids of energy must be drawn as upright stepped horizontal bars whose widths are proportional to energy flow expressed in kJ m⁻² yr⁻¹. Two classic IB exam mistakes are writing plain kJ (or biomass units g m⁻²) and sketching smooth sloping triangles instead of stepped rectangular bars.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m2-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "defense-against-disease",
        strategy: "Match B-lymphocyte daughter cell specialization (secretion vs long-term memory)",
        question:
          "Following antigen-specific clonal expansion of activated B-lymphocytes during an infection, how do plasma cells differ structurally and functionally from memory B-cells?",
        options: [
          "Plasma cells contain abundant rough ER to secrete vast quantities of antibodies, whereas memory B-cells persist dormant for rapid secondary responses",
          "Plasma cells phagocytose whole bacteria using lysosomes, whereas memory B-cells secrete clotting factors into blood plasma",
          "Plasma cells persist unchanged for decades without secreting protein, whereas memory B-cells immediately die after one day",
          "Plasma cells destroy virus-infected host cells directly by lysis, whereas memory B-cells produce antibiotics against viruses",
        ],
        answerIndex: 0,
        hints: [
          "Recall which organelle builds secreted globular proteins such as immunoglobulins (antibodies).",
          "Contrast immediate pathogen clearance during a primary infection with long-term immunological readiness.",
        ],
        explanation:
          "Activated B-cells divide by mitosis and differentiate into short-lived plasma cells — packed with rough endoplasmic reticulum and Golgi apparatus to synthesize and export massive amounts of specific antibodies — and long-lived memory B-cells that patrol lymph nodes and blood for years to mount a swift secondary response upon re-exposure.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-m3",
    title: "Paper 1A · Set 3: HL Extensions & Synoptic Synthesis",
    level: "HL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Apply PIN3 lateral efflux and basipetal IAA transport to barrier tests [HL]",
        question:
          "[HL] A botanist inserts an impermeable mica blade horizontally halfway into the *shaded* side of a coleoptile below the tip, then illuminates the shoot unilaterally from the left. What growth pattern results?",
        options: [
          "Strong bending toward the left light because PIN3 pumps bypass the mica completely",
          "Immediate death of the apical meristem due to blocked phloem sucrose translocation",
          "Rapid downward positive gravitropism because light converts auxin into ethylene",
          "Failure to bend toward the left light because shaded-side downward IAA flow is blocked",
        ],
        answerIndex: 3,
        hints: [
          "Light shines from the left, so auxin is pumped laterally by PIN3 proteins toward the shaded right side.",
          "If an impermeable mica barrier sits on the shaded right side below the tip, can IAA reach the elongation zone below?",
        ],
        explanation:
          "Unilateral light from the left directs IAA via PIN3 efflux carriers onto the shaded right side, but the impermeable mica barrier blocks basipetal IAA movement down that shaded flank, preventing acid-growth cell elongation below and stopping positive phototropic bending. Porous agar—unlike mica—would still permit IAA diffusion.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Contrast roles of cerebellum, medulla oblongata, and hypothalamus",
        question:
          "A patient suffers localized damage to the cerebellum while the medulla oblongata and spinal reflex arcs remain intact. Which deficit is most likely to appear?",
        options: [
          "Complete inability to withdraw a hand reflexively from a painfully hot surface",
          "Loss of smooth balance, posture, and coordinated voluntary motor precision",
          "Immediate cessation of resting diaphragmatic ventilation and cardiac pacemaker input",
          "Total absence of melatonin secretion from the pineal gland during nighttime darkness",
        ],
        answerIndex: 1,
        hints: [
          "Match each brain region to its distinct specialization: medulla (autonomic HR/breathing), cerebellum (balance/coordination), spinal cord (reflexes).",
          "Which function specifically relies on integrating proprioception with fine-motor output?",
        ],
        explanation:
          "The cerebellum coordinates posture, balance, and smooth voluntary movement; localized cerebellar injury causes ataxia (uncoordinated movement) without halting medulla-controlled breathing/heart rate or spinal pain-withdrawal reflexes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "integration-body-systems",
        strategy: "Contrast shoot vs root auxin sensitivity in tropisms [HL]",
        question:
          "[HL] A germinating bean seedling is laid horizontally in complete darkness so gravity concentrates auxin along the lower side of both shoot and root. Why does the shoot curve upward while the root curves downward?",
        options: [
          "High auxin promotes cell elongation in shoots but inhibits cell elongation in roots",
          "Auxin accumulates on the lower side of roots but exclusively on the upper side of shoots",
          "Shoot cells lack plasma-membrane H⁺-ATPase pumps whereas root cells rely on expansins",
          "Gravity destroys PIN3 proteins in roots so only illuminated shoots can transport auxin",
        ],
        answerIndex: 0,
        hints: [
          "Auxin moves to the *lower* side of both horizontal organs due to statolith-guided PIN3 redistribution.",
          "Think about how high auxin concentration has opposite effects on elongation in shoot tissue vs root tissue.",
        ],
        explanation:
          "Gravity directs auxin to the lower side of both organs, but shoots and roots have different auxin sensitivity optima: high lower-side auxin stimulates elongation in shoots (bending upward, negative gravitropism) while inhibiting elongation in roots so the upper side grows faster (bending downward, positive gravitropism).",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Trace arterial baroreceptor negative feedback through the medulla",
        question:
          "When arterial blood pressure rises suddenly above normal resting levels, how do baroreceptors and the medulla oblongata restore homeostasis?",
        options: [
          "Sympathetic cardiac accelerator firing increases to raise sinoatrial node frequency",
          "Adrenal medulla secretes additional epinephrine to strengthen ventricular systole",
          "Parasympathetic vagus nerve impulses increase, releasing acetylcholine to slow heart rate",
          "Pineal melatonin secretion surges to constrict systemic skeletal-muscle arterioles",
        ],
        answerIndex: 2,
        hints: [
          "Restoring high blood pressure back down to normal requires *negative* feedback.",
          "Which autonomic cranial nerve slows the sinoatrial (SA) node using acetylcholine?",
        ],
        explanation:
          "Stretched carotid sinus and aortic arch baroreceptors signal the medulla oblongata to increase parasympathetic vagus nerve output (releasing acetylcholine at the SA node) and reduce sympathetic tone, slowing heart rate and lowering blood pressure back to its set point.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "defense-against-disease",
        strategy: "Evaluate zoonotic spillover mechanisms and pathogen transmission",
        question:
          "Which statement accurately characterizes a zoonotic infectious disease such as rabies or Ebola?",
        options: [
          "A genetic disorder inherited strictly through autosomal recessive human alleles",
          "A pathogen transmitted naturally from vertebrate animal hosts to human populations",
          "A bacterial infection that occurs exclusively inside sterile hospital intensive care units",
          "An autoimmune attack in which human plasma cells destroy host pancreatic beta cells",
        ],
        answerIndex: 1,
        hints: [
          "Notice the root 'zoo-' (animal) in the term zoonotic.",
          "Habitat loss and close wildlife–livestock–human interfaces heighten spillover risk.",
        ],
        explanation:
          "Zoonotic diseases (zoonoses) are infectious diseases transmitted naturally from non-human vertebrate animals to humans—such as rabies from dogs/bats, Ebola from fruit bats/primates, and avian influenza. Autoimmune and genetic conditions are non-infectious.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "defense-against-disease",
        strategy: "Link plasma cell ultrastructure to rapid immunoglobulin export",
        question:
          "An electron micrograph of a newly differentiated plasma cell shows vastly expanded rough endoplasmic reticulum and numerous Golgi stacks compared with a resting B-lymphocyte. What functional advantage does this ultrastructure provide?",
        options: [
          "Rapid anaerobic ATP generation during prolonged phagocytic engulfment of bacteria",
          "Intracellular storage of fibrin monomers ready for immediate arterial clot formation",
          "High-rate mitochondrial β-oxidation to power amoeboid migration across tight junctions",
          "Massive synthesis, folding, glycosylation, and exocytic secretion of specific antibodies",
        ],
        answerIndex: 3,
        hints: [
          "What macromolecule class are antibodies (immunoglobulins)?",
          "Which organelles synthesize, fold, package, and export secreted glycoproteins?",
        ],
        explanation:
          "Antibodies are large secreted glycoproteins; activated plasma cells expand their rough ER (ribosome-bound polypeptide synthesis and folding) and Golgi apparatus (modification and secretory vesicle packaging) to export thousands of identical antibody molecules per second. Plasma cells do not perform phagocytosis or store fibrin.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Chain two consecutive trophic transfer efficiencies sequentially",
        question:
          "In a freshwater lake, phytoplankton NPP is 25,000 kJ m⁻² yr⁻¹. Energy transfer efficiency is 12% from phytoplankton to zooplankton, and 8% from zooplankton to small predatory fish. How much energy reaches the predatory fish?",
        options: [
          "2,000 kJ m⁻² yr⁻¹",
          "250 kJ m⁻² yr⁻¹",
          "240 kJ m⁻² yr⁻¹",
          "500 kJ m⁻² yr⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "First find zooplankton energy: 12% of 25,000 kJ m⁻² yr⁻¹.",
          "Next take 8% of that zooplankton value (do NOT average 12% and 8%!).",
        ],
        explanation:
          "Zooplankton receive {{25000 * 0.12 = 3000}} kJ m⁻² yr⁻¹, and predatory fish receive {{3000 * 0.08 = 240}} kJ m⁻² yr⁻¹. Using the generic 10% rule twice gives the close distractor 250 kJ m⁻² yr⁻¹ instead of the data-specific value 240.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Trace dissolved CO₂ carbonate equilibrium in ocean acidification",
        question:
          "Why does rising atmospheric CO₂ impair calcification in reef-building corals and shelled marine molluscs?",
        options: [
          "Dissolved CO₂ forms carbonic acid, releasing H⁺ that depletes carbonate ions (CO₃²⁻)",
          "Dissolved CO₂ raises seawater pH above 9.5, precipitating excess calcium hydroxide",
          "Dissolved CO₂ blocks zooxanthellae chlorophyll from absorbing blue underwater light",
          "Dissolved CO₂ converts insoluble limestone reefs directly into methane gas bubbles",
        ],
        answerIndex: 0,
        hints: [
          "Write the seawater reaction: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.",
          "Extra H⁺ ions react with CO₃²⁻ to form HCO₃⁻, reducing the ion needed to make CaCO₃ shells.",
        ],
        explanation:
          "Absorbed atmospheric CO₂ reacts with seawater to form carbonic acid, releasing H⁺ ions that lower pH and bind carbonate ions (H⁺ + CO₃²⁻ → HCO₃⁻); with fewer free CO₃²⁻ ions available, corals and molluscs struggle to deposit calcium carbonate (CaCO₃) skeletons.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "transfers-energy-matter",
        strategy: "Contrast photoautotrophs, chemoautotrophs, detritivores, and saprotrophs",
        question:
          "Deep-sea hydrothermal vent ecosystems thrive at 2,500 m depth in complete darkness. Which primary producer group fixes inorganic CO₂ into organic biomass there?",
        options: [
          "Saprotrophic fungi digesting sunken whale bones via extracellular proteases",
          "Detritivorous polychaete worms ingesting dead pelagic plankton sediment",
          "Photoautotrophic red algae harvesting faint infrared geothermal glow",
          "Chemoautotrophic bacteria oxidizing hydrogen sulfide (H₂S) for chemical energy",
        ],
        answerIndex: 3,
        hints: [
          "No sunlight reaches 2,500 m depth, so photosynthesis cannot drive primary production.",
          "Which autotrophs oxidize inorganic chemical compounds like H₂S or Fe²⁺ to drive carbon fixation?",
        ],
        explanation:
          "At hydrothermal vents, chemoautotrophic bacteria (often living symbiotically inside giant tube worms) oxidize reduced inorganic molecules such as H₂S to generate ATP and fix CO₂ into organic molecules without sunlight. Saprotrophs and detritivores are heterotrophs, not primary producers.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Diagnose direction of bias from trap-happy recapture behaviour",
        question:
          "Small forest mice quickly learn that capture traps contain tasty peanut butter, so previously marked mice re-enter traps far more readily than unmarked mice. How does this behaviour bias the Lincoln index estimate?",
        options: [
          "It causes an overestimate because fewer total mice are caught in the second sample",
          "It has no mathematical bias because marked and unmarked probabilities cancel out",
          "It causes an underestimate because recaptured marked mice m is artificially inflated",
          "It causes an overestimate because initial sample size M increases retroactively",
        ],
        answerIndex: 2,
        hints: [
          "If marked mice love the baited traps ('trap-happy'), does the recaptured marked count m become larger or smaller than expected by chance?",
          "Check {{N = (M * n) / m}} when denominator m is artificially high.",
        ],
        explanation:
          "Trap-happy marked mice enter traps disproportionately often, inflating the denominator m in {{N = (M * n) / m}} and therefore causing an **underestimate** of the true mouse population. Trap-shyness (avoiding traps after first capture) has the opposite effect, causing an overestimate.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Compute full 2×2 χ² statistic and compare to critical value 3.841",
        question:
          "In 80 random woodland quadrats, observed counts for moss (A) and fern (B) are: Both present = 30, Moss only = 10, Fern only = 10, Neither = 30. What is the calculated χ² value and conclusion at p = 0.05 (critical value = 3.841)?",
        options: [
          "χ² = 10.0; fail to reject H₀ because both species have identical row totals",
          "χ² = 20.0; reject H₀ and conclude a significant positive species association",
          "χ² = 20.0; reject H₀ and conclude a significant negative species association",
          "χ² = 5.0; accept H₀ because degrees of freedom equal three in a 4-cell table",
        ],
        answerIndex: 1,
        hints: [
          "Each row total and column total is 40 out of 80, so every cell has expected frequency {{E = (40 * 40) / 80 = 20}}.",
          "Compute {{(O - E)^2 / E = 10^2 / 20 = 5}} for each of the four cells and sum them; check whether 'Both present' O (30) > E (20).",
        ],
        explanation:
          "All four cells have {{E = 20}} and {{|O - E| = 10}}, so each contributes {{100 / 20 = 5}}, giving {{χ^2 = 4 * 5 = 20.0}} with {{df = (2 - 1)(2 - 1) = 1}}. Since {{20.0 > 3.841}}, we reject H₀; because observed 'Both present' (30) exceeds expected (20), the association is significantly **positive**.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "populations-communities-chi",
        strategy: "Link enemy-release and rapid reproduction to invasive alien impact",
        question:
          "Why do invasive alien species such as cane toads or Indo-Pacific lionfish often outcompete endemic native species after introduction to a new region?",
        options: [
          "They escape co-evolved natural predators, parasites, and pathogens from their home range",
          "They immediately undergo polyploidy upon arrival, doubling photosynthetic productivity",
          "They always form obligate mutualisms with native apex predators upon first contact",
          "They convert all density-independent weather disasters into stable resource buffers",
        ],
        answerIndex: 0,
        hints: [
          "What normally keeps a species' population in check inside its native ecosystem?",
          "Without native predators or diseases, an introduced species can grow exponentially and monopolize resources.",
        ],
        explanation:
          "Introduced alien species typically arrive without the specialized predators, herbivores, parasites, and diseases that regulated them natively ('enemy release'), enabling rapid population growth that outcompetes or preys heavily upon naïve endemic species.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "defense-against-disease",
        strategy: "Compare herd-immunity percentages across two different R₀ values",
        question:
          "[HL] Pathogen X has {{R_0 = 10}} and Pathogen Y has {{R_0 = 2.5}}. How many percentage points higher is the herd-immunity threshold for Pathogen X than for Pathogen Y?",
        options: [
          "15 percentage points higher",
          "25 percentage points higher",
          "30 percentage points higher",
          "50 percentage points higher",
        ],
        answerIndex: 2,
        hints: [
          "Compute {{p_c = 1 - 1/R_0}} separately for Pathogen X ({{R_0 = 10}}) and Pathogen Y ({{R_0 = 2.5}}).",
          "For X: {{1 - 0.1 = 0.90}} (90%). For Y: {{1 - 1/2.5 = 1 - 0.4 = 0.60}} (60%). Find the difference.",
        ],
        explanation:
          "Pathogen X requires {{(1 - 1/10) * 100 = 90}}% immunity while Pathogen Y requires {{(1 - 1/2.5) * 100 = 60}}% immunity, a difference of {{90 - 60 = 30}} percentage points. Note that herd-immunity thresholds rise nonlinearly as {{R_0}} increases.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "integration-body-systems",
        strategy: "Trace circadian light signalling from retina to SCN to pineal gland [HL]",
        question:
          "[HL] Why does prolonged exposure to bright blue-wavelength phone screens at midnight delay sleep onset?",
        options: [
          "Blue light stimulates spinal reflex arcs that contract skeletal muscles involuntarily",
          "Blue light directly oxidizes circulating melatonin molecules inside retinal capillaries",
          "Blue light activates adrenal cortisol release through carotid chemoreceptor pH drops",
          "Blue light stimulates retinal ganglion cells signalling the SCN to inhibit pineal melatonin",
        ],
        answerIndex: 3,
        hints: [
          "Which brain structure acts as the master circadian pacemaker inside the hypothalamus?",
          "Light signals from specialized retinal ganglion cells suppress melatonin output from the pineal gland.",
        ],
        explanation:
          "Blue light activates melanopsin-containing retinal ganglion cells, which signal the hypothalamic suprachiasmatic nucleus (SCN) to inhibit pineal gland melatonin secretion, delaying the circadian sleep drive. Light does not chemically oxidize melatonin in blood.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Separate statistical association from causal mutualism in χ² interpretation",
        question:
          "[HL] A field survey of 120 coastal quadrats finds a statistically significant positive χ² association ({{χ^2 = 16.4, p < 0.001}}) between glasswort (*Salicornia*) and sea purslane (*Halimione*). Which conclusion is scientifically valid?",
        options: [
          "The two plant species definitively share an obligate nutrient-exchange mutualism",
          "The two species co-occur more often than chance, possibly due to shared saline niche",
          "Glasswort actively attracts sea purslane seeds through positive ethylene feedback",
          "The null hypothesis of independence should be accepted because χ² exceeds 3.841",
        ],
        answerIndex: 1,
        hints: [
          "Remember that statistical correlation or association does not automatically prove direct biological mutualism.",
          "Could two halophyte plants co-occur simply because both tolerate salty tidal mud?",
        ],
        explanation:
          "Because {{χ^2 = 16.4 > 3.841}}, we reject H₀ and conclude the two species co-occur significantly more often than random chance; however, χ² alone cannot distinguish direct mutualism from shared abiotic tolerance (both are salt-marsh halophytes requiring saline mud). Experimental removal trials would be needed to test mutualism.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Combine acid-growth wall loosening with osmotic turgor requirement [HL]",
        question:
          "[HL] An agar block containing auxin (IAA) is placed asymmetrically on the left cut surface of a decapitated oat coleoptile in darkness, while the shoot is submerged in a hypertonic sucrose solution that eliminates cell turgor pressure. What growth outcome occurs?",
        options: [
          "Little or no bending occurs because loosened walls still require turgor pressure to stretch",
          "Rapid bending to the right occurs because H⁺-ATPase pumps directly lengthen cellulose",
          "Rapid bending to the left occurs because sucrose converts auxin into gaseous ethylene",
          "Normal phototropic curvature occurs because PIN3 carriers generate internal water uptake",
        ],
        answerIndex: 0,
        hints: [
          "Auxin acidifies the apoplast so expansins loosen hydrogen bonds between cellulose microfibrils and hemicelluloses.",
          "Once the cell wall is loosened, what physical internal force actually pushes the wall outward to elongate the cell?",
        ],
        explanation:
          "Under the acid-growth mechanism, auxin activates H⁺-ATPase pumps and expansins to loosen cell walls, but irreversible cell elongation still requires internal osmotic turgor pressure to physically stretch the loosened wall. In hypertonic sucrose, cells lose turgor so bending fails—a key trap for students who think H⁺ pumps or expansins actively stretch cellulose by themselves.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "defense-against-disease",
        strategy: "Apply antigen specificity of memory B-cells to dual-pathogen exposure",
        question:
          "[HL] An adult previously vaccinated against Pathogen A—but never exposed to Pathogen B—is exposed simultaneously to both Pathogen A and Pathogen B on Day 0. Which plasma antibody profile is observed over the following three weeks?",
        options: [
          "Rapid high-titre secondary responses against both Pathogen A and Pathogen B by Day 2",
          "Slow low-titre primary responses against both pathogens because concurrent antigens block memory",
          "A rapid high-titre secondary response to Pathogen A alongside a delayed primary response to Pathogen B",
          "Complete absence of anti-A antibodies until innate macrophages finish clearing Pathogen B",
        ],
        answerIndex: 2,
        hints: [
          "Are memory B-cells antigen-specific, or do they respond identically to any foreign pathogen?",
          "Trace each antigen independently: one is a second encounter and the other is a first encounter.",
        ],
        explanation:
          "Adaptive immunity and immunological memory are strictly antigen-specific: pre-existing anti-A memory B-cells mount a rapid, high-titre secondary response to Pathogen A, while naïve B-cells specific to Pathogen B must undergo slower clonal selection to generate a delayed, smaller primary response. A common misconception is assuming prior vaccination boosts responses against unrelated pathogens equally.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Check statistical validity condition E ≥ 5 for chi-squared contingency tables",
        question:
          "[HL] In a small alpine-meadow study of 20 quadrats, one cell of a 2 × 2 species contingency table has an expected frequency of {{E = 2.4}}. Why do ecologists advise against relying on a standard χ² test for these data?",
        options: [
          "Degrees of freedom drop to zero whenever total quadrat sample size falls below fifty",
          "Expected frequencies become negative whenever one plant species is rarer than the other",
          "Observed cell frequencies automatically exceed expected frequencies in small quadrat grids",
          "Discrete counts deviate from the continuous χ² distribution when E < 5, inflating false positives",
        ],
        answerIndex: 3,
        hints: [
          "Recall the minimum expected cell frequency rule for approximating discrete counts with a continuous χ² curve.",
          "Think about how dividing {{(O - E)^2}} by a very small denominator E exaggerates the calculated statistic.",
        ],
        explanation:
          "The χ² test approximates discrete frequency data using a continuous probability distribution; when any cell has expected frequency {{E < 5}}, the approximation breaks down and inflates Type I error (false-positive rejections of H₀), requiring Fisher's exact test instead. Students often confuse this requirement with degrees of freedom, which remain {{df = 1}} regardless of sample size.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "transfers-energy-matter",
        strategy: "Trace how oxygen entry reverses anaerobic saprotroph inhibition in peatlands",
        question:
          "[HL] Draining tropical peat swamp forests for agricultural plantations lowers the water table and exposes deep layers of organic peat to atmospheric oxygen. How does this land-use change alter the carbon cycle?",
        options: [
          "Oxygen enables aerobic saprotrophs to decompose peat rapidly, flipping a carbon sink into a carbon source",
          "Oxygen halts fungal extracellular enzymes, locking organic carbon permanently into carbonate limestone",
          "Lower water tables raise bog acidity further, doubling photoautotrophic sequestration by mosses",
          "Exposure to air converts undecayed cellulose directly into inert lithospheric coal deposits",
        ],
        answerIndex: 0,
        hints: [
          "Why did undecayed organic plant matter accumulate in waterlogged peat bogs in the first place?",
          "What happens to saprotrophic respiration rates when oxygen floods previously anaerobic peat?",
        ],
        explanation:
          "Waterlogged peat bogs act as huge carbon sinks because anaerobic, acidic conditions inhibit saprotrophic decomposers; draining them introduces oxygen, allowing aerobic fungi and bacteria to oxidize millennia of stored organic carbon into atmospheric CO₂ and converting the sink into a major carbon source. A common trap is assuming dry soil halts decay or promotes coal formation.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Contrast rapid influenza antigenic drift/shift against stable measles antigens",
        question:
          "[HL] Why must seasonal influenza vaccines be reformulated almost every year, whereas two childhood doses of the MMR vaccine typically confer lifelong protection against measles?",
        options: [
          "Measles viruses possess peptidoglycan walls that stimulate permanent macrophage phagocytosis",
          "Influenza's error-prone RNA polymerase and segmented genome drive rapid antigenic drift and shift",
          "Influenza vaccines contain only pre-formed plasma antibodies that break down within one year",
          "Measles vaccines prevent human helper T-cells from clearing memory B-cells inside lymph nodes",
        ],
        answerIndex: 1,
        hints: [
          "Consider why memory B-cell antibodies generated against last winter's flu strain may fail to recognize this winter's strain.",
          "Compare surface antigen stability in measles virus versus high mutation and reassortment rates in influenza.",
        ],
        explanation:
          "Influenza possesses an error-prone RNA polymerase and segmented genome that rapidly alter surface haemagglutinin and neuraminidase epitopes (antigenic drift and shift), escaping existing memory antibodies, whereas measles surface antigens remain highly conserved. A frequent misconception is believing influenza vaccines deliver passive antibodies instead of active antigens.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "integration-body-systems",
        strategy: "Compare speed, transport route, and duration of nervous vs endocrine signals",
        question:
          "Which comparison accurately contrasts mammalian nervous coordination with endocrine (hormonal) coordination?",
        options: [
          "Nervous signals travel through blood plasma slowly while hormones fire along myelinated axons",
          "Nervous signals travel rapidly along axons for localized effects while hormones travel in blood for widespread effects",
          "Nervous signals permanently alter target cell gene expression while hormones last only milliseconds",
          "Nervous signals act only on involuntary glands while hormones act exclusively on skeletal muscles",
        ],
        answerIndex: 1,
        hints: [
          "Compare how quickly a pain reflex occurs versus how long adrenaline or melatonin persists in circulation.",
          "Contrast axonal electrical impulses targeting specific effectors with blood-borne chemicals binding distant receptors.",
        ],
        explanation:
          "The nervous system conducts fast, millisecond electrical impulses along specific axons to generate short-lived, localized responses, whereas the endocrine system secretes chemical hormones into the bloodstream to coordinate slower, longer-lasting, widespread effects in cells bearing complementary receptors. Students sometimes reverse the transport routes or assume hormones act faster than reflexes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Apply SAME DAVE (dorsal sensory in, ventral motor out) to root injury",
        question:
          "A localized spinal injury cleanly severs only the ventral root of a spinal nerve serving the right leg while leaving the dorsal root completely intact. Which clinical outcome results in that leg?",
        options: [
          "Total loss of skin pain sensation while voluntary leg muscle contraction stays intact",
          "Uncontrolled involuntary withdrawal reflexes triggered without any skin stimulus",
          "Complete loss of both cutaneous pain perception and skeletal muscle contraction",
          "Skin pain sensation stays intact, but voluntary and reflex muscle contraction are lost",
        ],
        answerIndex: 3,
        hints: [
          "Determine which neuron type passes through the dorsal root and which passes through the ventral root.",
          "Remember: dorsal = sensory (afferent) input to CNS; ventral = motor (efferent) output to effector muscles.",
        ],
        explanation:
          "Because the dorsal root remains intact, sensory neurons still carry pain impulses into the spinal cord and up to the brain; however, severing the ventral root cuts the motor neuron pathway to skeletal muscles, eliminating both voluntary movement and reflex withdrawal. A common trap is confusing dorsal and ventral root functions and predicting numbness instead of paralysis.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Link epinephrine vasodilation and vasoconstriction to exercise blood redistribution",
        question:
          "During a sudden sprint, epinephrine causes arterioles supplying skeletal muscles to dilate while arterioles supplying the digestive tract constrict. What adaptive physiological benefit does this provide?",
        options: [
          "It diverts cardiac output away from digestion to maximize O₂ and glucose delivery to active muscles",
          "It stops blood from entering the pulmonary arteries so alveolar oxygen pressure stays higher",
          "It lowers arterial blood pressure inside leg capillaries so erythrocytes move more slowly",
          "It forces hepatic glycogenolysis to occur directly inside intestinal villus epithelial cells",
        ],
        answerIndex: 0,
        hints: [
          "During acute physical threat or sprinting, which tissues have the highest immediate ATP demand?",
          "Consider how narrowing one vascular bed while widening another redirects limited blood volume.",
        ],
        explanation:
          "Epinephrine dilates skeletal-muscle arterioles and constricts gut arterioles to redistribute blood flow toward working skeletal muscles, maximizing oxygen and glucose delivery for aerobic respiration while temporarily deferring digestion. A common misconception is assuming epinephrine dilates *every* arteriole in the body equally.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "integration-body-systems",
        strategy: "Rearrange cardiac output equation CO = HR × SV after converting dm³ to cm³",
        question:
          "A trained distance cyclist has a resting cardiac output of 4.8 dm³ min⁻¹ and a resting heart rate of 48 beats min⁻¹. What is the cyclist's resting stroke volume?",
        options: [
          "60 cm³ per beat",
          "80 cm³ per beat",
          "100 cm³ per beat",
          "120 cm³ per beat",
        ],
        answerIndex: 2,
        hints: [
          "Convert resting cardiac output from dm³ min⁻¹ into cm³ min⁻¹ by multiplying by 1,000.",
          "Rearrange {{CO = HR * SV}} to solve {{SV = CO / HR}}.",
        ],
        explanation:
          "Converting {{4.8 dm^3 = 4800 cm^3}} min⁻¹ and dividing by heart rate gives {{SV = 4800 / 48 = 100}} cm³ per beat. A typical slip is forgetting the factor of 1,000 conversion or guessing an untrained resting stroke volume like 60–80 cm³ instead of solving the exact formula.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Connect SCN light entrainment and pineal melatonin timing to jet lag",
        question:
          "After flying eastward across nine time zones, a passenger feels wide awake at local midnight and drowsy at noon for several days. What physiological mismatch causes this jet lag?",
        options: [
          "Cabin air pressure permanently destroys retinal ganglion cells during long flights",
          "The hypothalamic SCN has not yet re-entrained pineal melatonin secretion to the new light–dark cycle",
          "Adrenal epinephrine secretion stops completely whenever ambient daylight duration changes",
          "Chemoreceptors in the carotid bodies reset circadian sleep timing using atmospheric CO₂ levels",
        ],
        answerIndex: 1,
        hints: [
          "Which hypothalamic nucleus synchronizes the ~24-hour circadian clock using retinal light cues?",
          "Why does pineal melatonin secretion still follow the traveller's home-zone schedule right after landing?",
        ],
        explanation:
          "Rapid travel across time zones desynchronizes external daylight cues from the internal circadian pacemaker in the hypothalamic suprachiasmatic nucleus (SCN), so the pineal gland continues secreting melatonin on the departure time zone's schedule until light exposure re-entrains the SCN. Jet lag involves circadian endocrine desynchronization, not retinal damage or carotid chemoreceptor shifts.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "defense-against-disease",
        strategy: "Identify the antibacterial mucosal enzyme in tears and saliva",
        question:
          "Which hydrolytic enzyme found in human tears and saliva destroys invading bacteria by digesting their peptidoglycan cell walls?",
        options: [
          "Lysozyme",
          "Thrombin",
          "Amylase",
          "Expansin",
        ],
        answerIndex: 0,
        hints: [
          "Recall the chemical primary barriers associated with mucous membranes and external secretions.",
          "Avoid enzymes involved in blood clotting, starch digestion, or plant cell-wall loosening.",
        ],
        explanation:
          "Lysozyme is an antibacterial enzyme in tears, saliva, and mucus that cleaves bonds in bacterial peptidoglycan cell walls, lysing microbes before they breach mucosal tissues. Students frequently confuse lysozyme with salivary amylase (which digests dietary starch, not bacterial walls) or thrombin (blood clotting).",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Connect Ca²⁺ cofactor requirement to clotting-factor activation of thrombin",
        question:
          "Clinical blood-collection tubes frequently contain sodium citrate, which binds and removes free dissolved Ca²⁺ ions from plasma. Why does removing Ca²⁺ stop the blood sample from clotting?",
        options: [
          "Red blood cells burst osmotically without Ca²⁺ and cannot be trapped inside fibrin",
          "Plasma antibodies require Ca²⁺ bridges to agglutinate damaged vessel collagen fibres",
          "Citrate dissolves insoluble fibrin strands directly into soluble dietary amino acids",
          "Clotting factors require Ca²⁺ to drive the cascade converting prothrombin to thrombin",
        ],
        answerIndex: 3,
        hints: [
          "Review the exact cofactor listed alongside platelet clotting factors in the clotting cascade.",
          "Without active thrombin, can soluble fibrinogen polymerize into an insoluble fibrin mesh?",
        ],
        explanation:
          "Platelet clotting factors depend on Ca²⁺ ions to catalyse the enzyme cascade that activates inactive prothrombin into active thrombin; chelating Ca²⁺ halts thrombin generation so fibrinogen remains soluble and no fibrin clot forms. A common misconception is thinking Ca²⁺ binds antibodies or directly holds fibrin threads together.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "defense-against-disease",
        strategy: "Order the cellular stages of non-specific innate phagocytosis",
        question:
          "Which sequence accurately orders the stages of non-specific innate phagocytosis by a macrophage encountering a bacterium in infected tissue?",
        options: [
          "Antibody secretion → bacterial agglutination → capillary entry → lysosome exocytosis",
          "Phagosome lysis → mitosis into plasma cells → cytokine binding → amoeboid movement",
          "Amoeboid movement to pathogen → endocytosis forming phagosome → fusion with lysosome → hydrolysis",
          "Clotting-factor release → fibrin polymerization → complement activation → memory differentiation",
        ],
        answerIndex: 2,
        hints: [
          "Phagocytes squeeze out of capillaries by amoeboid movement before engulfing microbes into a membrane vesicle.",
          "Which acidic organelle fuses with the phagosome to supply hydrolytic enzymes?",
        ],
        explanation:
          "Innate macrophages exit capillaries by amoeboid movement, engulf pathogens by endocytosis into a phagosome, fuse the phagosome with lysosomes, and digest the pathogen using hydrolytic enzymes before displaying fragments on MHC proteins. Mixing antibody secretion or plasma-cell mitosis into phagocytosis confuses innate engulfment with adaptive humoral immunity.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "defense-against-disease",
        strategy: "Recall the specific protective roles of immunoglobulins secreted by plasma cells",
        question:
          "Which combination accurately summarizes how specific antibodies (immunoglobulins) secreted by plasma cells combat extracellular pathogens?",
        options: [
          "Agglutinating pathogens, neutralizing microbial toxins, and opsonizing microbes for phagocytes",
          "Digesting bacterial cell walls with HCl, forming fibrin meshes, and sweeping tracheal cilia",
          "Replicating inside host nuclei, inhibiting 70S bacterial ribosomes, and releasing histamine",
          "Presenting viral peptides on MHC receptors, dividing by mitosis, and secreting clotting factors",
        ],
        answerIndex: 0,
        hints: [
          "Antibodies are soluble Y-shaped glycoproteins that bind specific foreign antigens without directly phagocytosing cells.",
          "Recall how binding multiple microbes together, blocking toxin active sites, and tagging pathogens aid clearance.",
        ],
        explanation:
          "Plasma-cell antibodies bind complementary foreign antigens to agglutinate (clump) pathogens, neutralize soluble toxins, and opsonize (tag) microbes so macrophages engulf them more efficiently. Students often misattribute direct phagocytosis or enzymatic cell-wall digestion to antibodies instead of phagocytes and lysozyme.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "defense-against-disease",
        strategy: "Rearrange the herd-immunity threshold formula p_c = 1 − 1/R₀ to find R₀",
        question:
          "Epidemiological modelling shows that at least 80% of a population must be immune to stop sustained transmission of a newly discovered respiratory virus. What is the virus's basic reproduction number ({{R_0}})?",
        options: [
          "{{R_0 = 1.25}}",
          "{{R_0 = 2.0}}",
          "{{R_0 = 4.0}}",
          "{{R_0 = 5.0}}",
        ],
        answerIndex: 3,
        hints: [
          "Convert 80% to a decimal ({{p_c = 0.80}}) and substitute into {{p_c = 1 - 1/R_0}}.",
          "Solve {{1/R_0 = 1 - 0.80 = 0.20}}, then take the reciprocal to obtain {{R_0}}.",
        ],
        explanation:
          "Setting {{0.80 = 1 - 1/R_0}} yields {{1/R_0 = 0.20}}, so {{R_0 = 1 / 0.20 = 5.0}}. A very common mistake is dividing 1 by 0.80 to get 1.25 or confusing 80% with {{R_0 = 4}} (which actually corresponds to 75% immunity).",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Match sessile organisms to coordinate-grid random quadrat sampling",
        question:
          "Which field sampling method is most appropriate for estimating the population size of sessile acorn barnacles cemented across a flat rocky intertidal platform?",
        options: [
          "Capture–mark–recapture using waterproof paint and the Lincoln index",
          "Coordinate-grid frame quadrats placed using a random number generator",
          "Baited live pitfall traps checked at dawn and dusk over two weeks",
          "Mist-netting and leg-ringing followed by release and aerial counts",
        ],
        answerIndex: 1,
        hints: [
          "Are adult barnacles motile animals that mix freely across a habitat, or sessile organisms fixed to rock?",
          "Select the standard unbiased method for stationary organisms.",
        ],
        explanation:
          "Because barnacles are sessile and cannot move or mix randomly after marking, ecologists lay perpendicular tape measures and place frame quadrats at random (x, y) coordinates to eliminate observer bias. Using the Lincoln index on sessile species violates the essential assumption of random mixing between samples.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Apply population balance ΔN = (b + i) − (d + e) to starting size",
        question:
          "A pine woodland initially holds 500 red squirrels. Over one year, ecologists record 140 births, 25 immigrants, 95 deaths, and 40 emigrants. What is the red squirrel population at the end of the year?",
        options: [
          "470 red squirrels",
          "500 red squirrels",
          "530 red squirrels",
          "570 red squirrels",
        ],
        answerIndex: 2,
        hints: [
          "Group additions (natality + immigration) and subtractions (mortality + emigration) separately.",
          "Compute {{ΔN = (140 + 25) - (95 + 40)}} and add that net change to the initial 500 squirrels.",
        ],
        explanation:
          "Using {{ΔN = (b + i) - (d + e) = (140 + 25) - (95 + 40) = 165 - 135 = +30}}, the ending population is {{500 + 30 = 530}} red squirrels. Subtracting in reverse gives 470, while forgetting emigration (40) yields the tempting distractor 570.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "populations-communities-chi",
        strategy: "Link identical ecological niches to fiercer intraspecific competition",
        question:
          "Why is intraspecific competition for nesting holes and caterpillars among blue tits typically more intense than interspecific competition between blue tits and nuthatches?",
        options: [
          "Blue tits secrete allelopathic toxins that exclusively harm other blue tits",
          "Density-independent storms selectively eliminate only interspecific competitors",
          "Different bird species never share the same woodland habitat or food sources",
          "Individuals of the same species occupy identical niches and require identical resources",
        ],
        answerIndex: 3,
        hints: [
          "Compare how much niche overlap exists between two members of the exact same species versus two different species.",
          "Consider food size, nesting timing, territory, and mates.",
        ],
        explanation:
          "Intraspecific competition occurs among individuals of the same species, which share identical ecological niches—competing directly for the exact same food, nesting cavities, and mates—whereas different species usually exhibit partial niche separation or resource partitioning. Students often mistakenly assume interspecific rivalry is always fiercer than intraspecific competition.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "populations-communities-chi",
        strategy: "Recall exact reciprocal benefits of mycorrhizal fungi and orchids/forest trees",
        question:
          "In the mutualistic symbiosis between forest trees (or orchids) and mycorrhizal fungi, which reciprocal exchange benefits both partners?",
        options: [
          "Fungal hyphae increase water and phosphate uptake while the plant supplies carbohydrates",
          "Fungal hyphae fix atmospheric nitrogen gas while the plant supplies mineral limestone",
          "Fungal hyphae perform oxygenic photosynthesis while the plant provides shaded protection",
          "Fungal hyphae secrete allelopathic penicillin while the plant provides root-nodule oxygen",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish mycorrhizal fungi from *Rhizobium* bacteria inside legume root nodules.",
          "Think about what extensive fine fungal hyphae absorb from soil and what autotrophic plants synthesize in leaves.",
        ],
        explanation:
          "Mycorrhizal fungal hyphae vastly expand absorptive surface area to deliver soil water and inorganic phosphate ions to host orchids or forest trees, receiving photosynthetic carbohydrates in return. A common exam trap is attributing atmospheric N₂ fixation to mycorrhizae instead of *Rhizobium* bacteria in legumes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "populations-communities-chi",
        strategy: "Trace how immigration of unmarked individuals lowers m in Lincoln index",
        question:
          "Between initial capture and recapture of marked meadow grasshoppers, a large wave of unmarked grasshoppers immigrates into the survey plot from adjacent hills. How does this immigration bias the Lincoln index estimate?",
        options: [
          "It underestimates population size because total second sample n grows smaller",
          "It overestimates population size because unmarked immigrants dilute marked recaptures m",
          "It leaves the estimate completely accurate because marked grasshoppers stay in the plot",
          "It underestimates population size because immigrants carry identical natural pigment marks",
        ],
        answerIndex: 1,
        hints: [
          "The Lincoln index assumes a closed population with no immigration, emigration, births, or deaths.",
          "If unmarked individuals flood the plot before sample 2, does the recaptured marked count m increase or decrease?",
        ],
        explanation:
          "Immigration of unmarked individuals dilutes the proportion of marked animals in the habitat, reducing the recaptured marked count m in the denominator of {{N = (M * n) / m}} and causing an **overestimate** of the original population. Students frequently guess that adding immigrants shrinks the estimate instead of checking how smaller m inflates the quotient.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "transfers-energy-matter",
        strategy: "Verify food-web arrow convention (organism eaten → consumer)",
        question:
          "In a woodland food web containing blackberry shrubs, field mice, barn owls, and red foxes, what does an arrow pointing from field mouse to barn owl represent?",
        options: [
          "The direction in which predators actively chase prey across the habitat",
          "The recycling of thermal respiratory heat from owls back down to mice",
          "The direction of chemical energy and biomass transfer from prey to consumer",
          "The hierarchical ranking of population numbers from largest to smallest",
        ],
        answerIndex: 2,
        hints: [
          "Food-web arrows always point from the organism being eaten toward the organism eating it.",
          "Ask what flows from food into the body of a consumer.",
        ],
        explanation:
          "Arrows in food chains and food webs indicate the direction of chemical energy and carbon-biomass transfer from the organism consumed to the consumer. A classic IB exam error is drawing arrows backwards from predator to prey ('who eats whom') or claiming arrows show heat recycling.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Find R = GPP − NPP and express R as a percentage of GPP",
        question:
          "A deciduous woodland fixes 32,000 kJ m⁻² yr⁻¹ as gross primary productivity (GPP) and accumulates 11,200 kJ m⁻² yr⁻¹ as net primary productivity (NPP). What percentage of GPP is lost via autotrophic cellular respiration?",
        options: [
          "65% of gross primary productivity",
          "35% of gross primary productivity",
          "54% of gross primary productivity",
          "28% of gross primary productivity",
        ],
        answerIndex: 0,
        hints: [
          "First find autotrophic respiration using {{R = GPP - NPP = 32000 - 11200}}.",
          "Divide R by GPP (32,000) and multiply by 100 to obtain the percentage.",
        ],
        explanation:
          "Autotrophic respiration is {{R = 32000 - 11200 = 20800}} kJ m⁻² yr⁻¹, which represents {{(20800 / 32000) * 100 = 65}}% of GPP. Selecting 35% gives the fraction stored as NPP ({{11200 / 32000 = 35}}%) rather than the fraction lost to respiration.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Connect ~90% stepwise energy loss to maximum food-chain length",
        question:
          "Why do terrestrial food chains rarely extend beyond four or five trophic levels even in productive tropical ecosystems?",
        options: [
          "Saprotrophic fungi consume all atmospheric oxygen above the fourth trophic tier",
          "Around 90% of chemical energy is lost at each step, leaving too little flux for higher predators",
          "Carbon atoms are progressively destroyed by cellular respiration in higher carnivores",
          "Top predators cannot digest amino acids derived from secondary consumer muscle tissue",
        ],
        answerIndex: 1,
        hints: [
          "Calculate how much of 10,000 kJ m⁻² yr⁻¹ remains after four consecutive 10% transfers.",
          "Remember that energy dissipates irreversibly as heat, whereas matter atoms are conserved.",
        ],
        explanation:
          "Because roughly 90% of energy is lost at each trophic transfer (mainly as respiratory heat plus uneaten and egested material), available energy declines exponentially so that beyond 4–5 levels too little energy remains to sustain a viable apex predator population. Carbon atoms are conserved and recycled rather than destroyed.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transfers-energy-matter",
        strategy: "Match biological precipitation of CaCO₃ shells to lithospheric limestone carbon sink",
        question:
          "Which marine biological process removes dissolved inorganic carbon from seawater and sequesters it inside the lithosphere for millions of years?",
        options: [
          "Aerobic bacterial decomposition of sunken zooplankton releasing CO₂ bubbles",
          "Zooplankton cellular respiration converting dissolved glucose into carbonic acid",
          "Direct evaporation of bicarbonate ions from warm surface ocean currents into clouds",
          "Marine organisms precipitating calcium carbonate (CaCO₃) shells that form limestone rock",
        ],
        answerIndex: 3,
        hints: [
          "Look for the geological rock reservoir formed from calcifying organisms such as corals, molluscs, and foraminifera.",
          "Check which process moves carbon *out* of the hydrosphere into solid lithospheric rock.",
        ],
        explanation:
          "Corals, shelled molluscs, and marine plankton incorporate dissolved calcium and carbonate ions into calcium carbonate (CaCO₃) skeletons that accumulate on the seafloor and lithify into limestone, forming a huge long-term lithospheric carbon sink. Aerobic decomposition and respiration return CO₂ back into seawater and air rather than sequestering it.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Link October–April Keeling curve rise to Northern Hemisphere autumn/winter biology",
        question:
          "On the Mauna Loa Keeling curve, atmospheric CO₂ concentration climbs consistently every year between October and April. What biological shift primarily drives this seasonal rise?",
        options: [
          "Southern Hemisphere coral reefs dissolve completely each austral spring",
          "Solar radiation ceases to reach tropical equatorial rainforests during those months",
          "Leaf-fall decomposition and respiration exceed reduced winter photosynthesis in the Northern Hemisphere",
          "Earth moves closer to the Sun during northern winter, boiling dissolved CO₂ out of all oceans",
        ],
        answerIndex: 2,
        hints: [
          "Recall that ~68% of Earth's landmass and vast temperate/boreal forests lie in the Northern Hemisphere.",
          "Compare global rates of photosynthesis versus respiration and decomposition during northern autumn and winter.",
        ],
        explanation:
          "From October to April (Northern Hemisphere autumn and winter), deciduous leaf-fall decomposition by saprotrophs and ecosystem respiration release more CO₂ than reduced northern photosynthesis absorbs, causing atmospheric CO₂ to climb ~5–7 ppm before falling again in May–September. Explaining this sawtooth via Earth's orbit or summer heating is a well-known IB exam mistake.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-m5",
    title: "MCQ Paper 5",
    level: "SL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Apply negative-feedback blood CO₂/pH control in reverse after hyperventilation",
        question:
          "A resting volunteer deliberately hyperventilates rapidly for 30 seconds, exhaling abnormally large amounts of CO₂. How do arterial chemoreceptors and the medulla oblongata respond immediately afterward?",
        options: [
          "Falling blood pH increases chemoreceptor firing, accelerating breathing rate further",
          "Rising arterial O₂ stimulates baroreceptors to contract skeletal-muscle arterioles",
          "Rising blood pH lowers chemoreceptor firing, temporarily slowing ventilation rate",
          "Falling blood glucose activates the cerebellum to halt voluntary diaphragmatic contraction",
        ],
        answerIndex: 2,
        hints: [
          "If excess CO₂ is exhaled, does carbonic acid (H₂CO₃) concentration in blood rise or fall?",
          "When plasma H⁺ concentration drops, blood pH rises—how does negative feedback adjust breathing?",
        ],
        explanation:
          "Blowing off excess CO₂ shifts {{CO_2 + H_2O}} equilibrium away from carbonic acid, lowering plasma H⁺ and raising blood pH; carotid, aortic, and medullary chemoreceptors fire less frequently, so the medulla temporarily reduces ventilation drive until CO₂ rebuilds. Students often forget that hyperventilation raises blood pH rather than lowering it.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "integration-body-systems",
        strategy: "Distinguish arterial pressure sensors (baroreceptors) from pH sensors (chemoreceptors)",
        question:
          "Which specialized sensory receptors monitor arterial blood pressure via vessel-wall stretch rather than detecting blood CO₂ and pH changes?",
        options: [
          "Baroreceptors located in the walls of the carotid sinus and aortic arch",
          "Chemoreceptors located inside the carotid bodies and aortic bodies",
          "Cutaneous pain nociceptors entering the spinal dorsal root ganglion",
          "Photoreceptive ganglion cells projecting to the suprachiasmatic nucleus",
        ],
        answerIndex: 0,
        hints: [
          "Look at the Greek prefix 'baro-' (pressure, as in barometer).",
          "Distinguish the carotid sinus and aortic arch from the carotid and aortic bodies.",
        ],
        explanation:
          "Baroreceptors in the carotid sinus and aortic arch detect mechanical stretching caused by changes in arterial blood pressure and signal the medulla oblongata to adjust heart rate via negative feedback. A common mix-up is confusing baroreceptors with carotid/aortic body chemoreceptors, which monitor blood pH and CO₂.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "integration-body-systems",
        strategy: "Identify the exact hormones released by hypothalamic axons in the posterior pituitary",
        question:
          "Which pair of hormones is released directly from hypothalamic neurosecretory axon terminals located inside the posterior pituitary gland?",
        options: [
          "Thyroid-stimulating hormone (TSH) and follicle-stimulating hormone (FSH)",
          "Pineal melatonin and adrenal medullary epinephrine",
          "Sympathetic noradrenaline and parasympathetic acetylcholine",
          "Antidiuretic hormone (ADH) and oxytocin",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish hormones synthesized and secreted by anterior pituitary endocrine cells from those released directly by hypothalamic axons.",
          "Recall which two hormones govern kidney water reabsorption and uterine/milk-ejection contractions.",
        ],
        explanation:
          "Hypothalamic neurosecretory neurons extend axons directly into the posterior pituitary to secrete ADH and oxytocin into circulation, whereas TSH, FSH, and LH are secreted by the anterior pituitary under hypothalamic portal-vessel control. Swapping anterior and posterior pituitary hormones is a frequent exam error.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Check which side carries elevated IAA when mica is placed on the illuminated flank",
        question:
          "An oat coleoptile receives unilateral blue light from the left while an impermeable mica blade is inserted halfway into its *illuminated left side* just below the tip. What growth response occurs?",
        options: [
          "The shoot stops growing completely because no auxin can leave the apical meristem",
          "The shoot still curves toward the left light because auxin moves down the unblocked shaded right side",
          "The shoot curves away toward the right because mica doubles auxin concentration on the left side",
          "The shoot bends downward into the soil because mica reverses positive shoot phototropism",
        ],
        answerIndex: 1,
        hints: [
          "Light shines from the left, so auxin (IAA) accumulates on which side of the coleoptile?",
          "Is the mica barrier blocking the shaded right side or only the illuminated left side?",
        ],
        explanation:
          "Unilateral light from the left redirects auxin laterally to the shaded right side; because the impermeable mica sheet sits only on the illuminated left flank, elevated IAA still diffuses basipetally down the unblocked shaded right side, elongating right-side cells so the shoot bends normally toward the left light. Many students assume any mica insertion stops bending, confusing lit-side placement with shaded-side placement.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Identify resting parasympathetic vagus braking via acetylcholine at the SA node",
        question:
          "A research drug temporarily blocks acetylcholine receptors on the sinoatrial (SA) node of a quietly resting volunteer. What immediate change occurs in resting heart rate?",
        options: [
          "Resting heart rate drops to zero because acetylcholine initiates every heartbeat",
          "Resting heart rate falls sharply because sympathetic noradrenaline cannot bind",
          "Resting heart rate increases because parasympathetic vagus braking on the SA node is blocked",
          "Resting heart rate stays unchanged because only epinephrine controls resting SA pacing",
        ],
        answerIndex: 2,
        hints: [
          "Which autonomic nerve releases acetylcholine at the sinoatrial node: sympathetic or parasympathetic?",
          "If the 'brake pedal' slowing the resting heart is blocked, will heart rate rise or fall?",
        ],
        explanation:
          "At rest, parasympathetic vagus nerve impulses release acetylcholine at the SA node to slow heart rate below the pacemaker's intrinsic firing frequency; blocking acetylcholine receptors removes this braking tone, causing resting heart rate to increase. A frequent trap is thinking acetylcholine accelerates the heart or is required for the myogenic SA node to beat at all.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Trace mRNA vaccine antigen translation → active clonal selection → memory cells",
        question:
          "How does an mRNA vaccine establish long-term active immunity against a viral disease without injecting live infectious virus particles?",
        options: [
          "The mRNA binds circulating virions directly in blood plasma and digests their envelopes",
          "The mRNA inserts permanently into human germline chromosomes to disable host ribosomes",
          "The mRNA supplies pre-made donor antibodies that circulate unchanged for decades",
          "Host cells translate the mRNA into a harmless viral antigen, provoking clonal selection and memory cells",
        ],
        answerIndex: 3,
        hints: [
          "What macromolecule does a ribosome synthesize when it reads an mRNA strand?",
          "Remember that active vaccination triggers your own lymphocytes to produce memory B- and T-cells.",
        ],
        explanation:
          "Host cells translate vaccine mRNA into a harmless viral antigenic protein, which antigen-presenting cells display to activate helper T-cells and B-cells, generating specific plasma cells and long-lived memory cells without causing infection. A common misconception is claiming vaccines inject permanent pre-made antibodies or rewrite human chromosomal DNA.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Contrast prokaryotic 70S ribosomes with eukaryotic cytosolic 80S ribosomes",
        question:
          "Antibiotics such as tetracycline and streptomycin selectively inhibit bacterial protein synthesis without halting translation on human cytoplasmic ribosomes. Which structural difference explains this selectivity?",
        options: [
          "Bacteria use prokaryotic 70S ribosomes targeted by these drugs, whereas human cytosol uses 80S ribosomes",
          "Human cells lack messenger RNA during interphase, preventing antibiotic binding to codons",
          "Bacteria translate proteins inside membrane-bound nuclei that concentrate antibiotic solutes",
          "Human cytoplasmic ribosomes are shielded by an impermeable peptidoglycan outer wall",
        ],
        answerIndex: 0,
        hints: [
          "Compare the sedimentation size of bacterial ribosomes versus eukaryotic cytoplasmic ribosomes.",
          "Recall that selective toxicity relies on targeting structures unique to prokaryotes.",
        ],
        explanation:
          "Tetracyclines and streptomycin bind specifically to prokaryotic 70S ribosomes, blocking bacterial translation while leaving human cytosolic 80S ribosomes functional. Animal cells never possess peptidoglycan walls, and bacteria lack membrane-bound nuclei—two classic distractors that mix up cell domains.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Connect incomplete antibiotic courses to survival of partially resistant mutants",
        question:
          "Why does stopping a prescribed 10-day course of oral antibiotics on Day 4—as soon as clinical symptoms disappear—promote the evolution of antimicrobial resistance?",
        options: [
          "Early cessation stimulates human B-cells to destroy remaining beneficial antibiotics in blood",
          "Partially resistant bacteria still surviving on Day 4 multiply and dominate the recovering population",
          "Stopping early forces surviving bacteria to exchange peptidoglycan for viral protein coats",
          "Remaining susceptible bacteria deliberately mutate their plasmids to anticipate future doses",
        ],
        answerIndex: 1,
        hints: [
          "Which bacterial cells die first during Days 1–4, and which cells linger longest inside the patient?",
          "Apply natural selection: never imply that bacteria mutate deliberately in response to a drug.",
        ],
        explanation:
          "The first several days of therapy eliminate the most susceptible bacteria so symptoms ease, but cells carrying pre-existing partial resistance mutations often survive; halting the course early lets those resistant survivors multiply unchecked. Claiming bacteria 'deliberately mutate' to adapt is a major Lamarckian misconception penalized by IB examiners.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "defense-against-disease",
        strategy: "Identify plasmid conjugation as horizontal spread of bacterial resistance genes",
        question:
          "Besides arising from fresh random chromosomal mutations, how can a previously susceptible bacterial strain rapidly acquire resistance genes from an already resistant bacterium?",
        options: [
          "By engulfing human plasma cells via amoeboid phagocytosis inside lymph nodes",
          "By absorbing host immunoglobulins and folding them into peptidoglycan cross-links",
          "By undergoing meiotic crossing over inside a membrane-bound bacterial nucleus",
          "By horizontal transfer of resistance-bearing plasmids through bacterial conjugation",
        ],
        answerIndex: 3,
        hints: [
          "Recall the small circular extrachromosomal DNA rings found in prokaryotes.",
          "Name the horizontal transfer process in which bacteria pass plasmids directly between cells.",
        ],
        explanation:
          "Bacteria frequently carry antibiotic-resistance genes on small circular plasmids that can pass horizontally between cells—even across different bacterial species—via conjugation, accelerating multi-drug resistance (such as MRSA and MDR-TB). Prokaryotes lack nuclei and never undergo meiosis.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Link habitat disruption and intensive livestock farming to zoonotic spillover",
        question:
          "Why do widespread deforestation and intensive high-density livestock farming increase the rate at which novel zoonotic diseases emerge in human populations?",
        options: [
          "Deforestation eliminates atmospheric oxygen, forcing soil fungi to infect human red blood cells",
          "Intensive farming destroys skin keratin directly, removing primary physical barriers in farmers",
          "Closer overlap between wildlife reservoirs, dense livestock, and humans heightens pathogen spillover",
          "Clearing forests raises ambient sunlight, causing human antibodies to denature permanently",
        ],
        answerIndex: 2,
        hints: [
          "Think ecologically about how clearing wild forest edges changes contact frequency between wild vertebrates, domestic animals, and people.",
          "Recall named zoonoses such as Ebola, rabies, influenza, SARS-CoV-2, and bovine tuberculosis.",
        ],
        explanation:
          "Deforestation pushes wild vertebrate reservoirs into closer proximity with human settlements and dense livestock operations, increasing transmission interfaces where animal pathogens can spill over and adapt to humans. A common distractor is attributing spillover to lowered human physical immunity rather than altered ecological contact rates.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Diagnose observer bias in informal quadrat tossing vs coordinate randomization",
        question:
          "Why do field ecologists reject casually tossing a quadrat frame over one's shoulder in favour of generating random (x, y) coordinates along perpendicular tape measures?",
        options: [
          "Human tossing introduces unconscious observer bias toward accessible or conspicuous patches",
          "Tossing a quadrat damages soil mycorrhizae so all sessile plants die before counting",
          "Random number tables ensure quadrats land exclusively on patches containing both species",
          "Perpendicular tape measures automatically convert quadrat counts into Lincoln indices",
        ],
        answerIndex: 0,
        hints: [
          "Think about where a student standing in a muddy or thorny meadow tends to walk and aim when throwing a frame.",
          "What does true mathematical randomization eliminate from a population estimate?",
        ],
        explanation:
          "Informal throwing introduces unconscious observer bias—students avoid thorny, wet, or sparse patches and cluster throws near paths—skewing mean counts; coordinate grids paired with a random number generator ensure every point in the habitat has an equal chance of selection. Truly random sampling does not guarantee every quadrat contains plants.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Compute expected frequency for 'Species A ONLY' using marginal absence total",
        question:
          "Across 120 random grassland quadrats, white clover (Species A) occurs in 80 quadrats and ribwort plantain (Species B) occurs in 45 quadrats. Under the null hypothesis of independence, what is the expected number of quadrats containing *white clover only*?",
        options: [
          "30 quadrats",
          "50 quadrats",
          "25 quadrats",
          "15 quadrats",
        ],
        answerIndex: 1,
        hints: [
          "'White clover only' means Species A is PRESENT (row total = 80) and Species B is ABSENT.",
          "Find the column total for Species B absent ({{120 - 45 = 75}}), then compute {{(80 * 75) / 120}}.",
        ],
        explanation:
          "Species A is present in 80 quadrats and Species B is absent in {{120 - 45 = 75}} quadrats, so {{E = (80 * 75) / 120 = 6000 / 120 = 50}} quadrats expected to hold clover only. Computing {{(80 * 45) / 120 = 30}} is the classic trap—30 is the expected count for *Both present*, not *clover only*.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "populations-communities-chi",
        strategy: "Compare calculated χ² against critical value 3.841 when χ² is smaller",
        question:
          "Students test for spatial association between wild thyme and common rockrose across 100 random chalk-downland quadrats and obtain {{χ^2 = 2.18}} ({{df = 1}}; critical value at {{p = 0.05}} is 3.841). What is the valid statistical decision?",
        options: [
          "Fail to reject H₀; the two plant species show no statistically significant association",
          "Reject H₀; the two plant species show a significant negative competitive association",
          "Reject H₀; the two plant species show a significant positive mutualistic association",
          "Recalculate using df = 3 so the smaller critical value allows rejection of H₀",
        ],
        answerIndex: 0,
        hints: [
          "Compare {{χ^2 = 2.18}} directly with the critical threshold {{3.841}}.",
          "Remember: you only reject the null hypothesis of independence when calculated {{χ^2 > 3.841}}.",
        ],
        explanation:
          "Because {{χ^2 = 2.18 < 3.841}}, the observed deviations from expected frequencies can reasonably arise by random chance alone, so we fail to reject H₀ and conclude there is no statistically significant association. Students sometimes invert the inequality and reject H₀ whenever χ² is smaller than the critical value.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "populations-communities-chi",
        strategy: "Connect coral–zooxanthellae mutualism to starvation during bleaching",
        question:
          "During prolonged marine heatwaves, reef-building corals expel their symbiotic zooxanthellae (*Symbiodinium*) and turn stark white (coral bleaching). Why does prolonged bleaching frequently kill the coral polyps?",
        options: [
          "Loss of zooxanthellae eliminates the bacteria that fix atmospheric nitrogen inside coral roots",
          "Loss of zooxanthellae stops coral polyps from secreting extracellular fungal digestive enzymes",
          "Loss of photosynthetic dinoflagellates deprives coral polyps of essential organic carbon and O₂",
          "Loss of zooxanthellae reverses ocean acidification by converting CaCO₃ into dissolved methane",
        ],
        answerIndex: 2,
        hints: [
          "Recall what specific metabolic products zooxanthellae supply to coral polyps in this IB mutualism.",
          "Without photosynthetic symbionts inside their tissues, what essential energy supply collapses for the coral?",
        ],
        explanation:
          "Photosynthetic zooxanthellae supply reef-building coral polyps with most of their organic carbon compounds (glucose/amino acids) and oxygen; expelling them during heat stress leaves polyps starved of energy and vulnerable to death if symbionts do not return. Confusing dinoflagellate photosynthesis with nitrogen fixation mixes up the coral and legume mutualisms.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Diagnose incomplete random mixing bias in capture–mark–recapture",
        question:
          "Biologists capture, mark, and release 60 shore crabs at a single rock pool, then return only 20 minutes later—before the crabs disperse across the beach—and collect 40 crabs at that exact pool, finding 24 marked. How does this incomplete mixing bias the Lincoln index?",
        options: [
          "It overestimates population size because releasing crabs lowers initial sample M",
          "It overestimates population size because marked crabs avoid traps permanently",
          "It gives an unbiased estimate of 100 crabs across the entire coastal shoreline",
          "It underestimates population size because clumped marked crabs inflate recaptured m",
        ],
        answerIndex: 3,
        hints: [
          "If marked crabs have not dispersed randomly before recapture right at the release pool, will m be artificially high or artificially low?",
          "Substitute an artificially high denominator m into {{N = (M * n) / m}} to see the direction of bias.",
        ],
        explanation:
          "Sampling before marked crabs mix randomly across the habitat causes marked animals to remain concentrated at the release pool, artificially inflating recaptured marks (m = 24) in the denominator of {{N = (M * n) / m}} and severely **underestimating** the true beach population. Students often mistakenly lump all assumption violations together as causing overestimates.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Apply consumer energy budget: New Biomass = Ingested − Egested − Respiration",
        question:
          "A meadow rabbit population ingests 4,500 kJ m⁻² yr⁻¹ of grass, egests 1,800 kJ m⁻² yr⁻¹ in faeces, and loses 2,250 kJ m⁻² yr⁻¹ via cellular respiration. What is the rabbit population's net secondary productivity?",
        options: [
          "2,700 kJ m⁻² yr⁻¹",
          "450 kJ m⁻² yr⁻¹",
          "900 kJ m⁻² yr⁻¹",
          "2,250 kJ m⁻² yr⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "First subtract egested faecal energy from ingested energy to find assimilated energy.",
          "Next subtract cellular respiration loss from assimilated energy to find new biomass (net secondary productivity).",
        ],
        explanation:
          "Assimilated energy is {{4500 - 1800 = 2700}} kJ m⁻² yr⁻¹; subtracting respiratory heat loss gives net secondary productivity = {{2700 - 2250 = 450}} kJ m⁻² yr⁻¹. Stopping after the first subtraction gives the tempting distractor 2,700 kJ m⁻² yr⁻¹, which ignores consumer cellular respiration.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "transfers-energy-matter",
        strategy: "Contrast an inverted-base pyramid of numbers with an always-upright pyramid of energy",
        question:
          "A single large oak tree supports 4,000 leaf-eating caterpillars, which feed 40 blue tits, which in turn feed 2 sparrowhawks. How do the pyramid of numbers and pyramid of energy for this food chain compare?",
        options: [
          "Both pyramids are strictly inverted because caterpillars outnumber oak trees dramatically",
          "Both pyramids have wide bases because one oak tree contains fewer joules than forty birds",
          "The pyramid of numbers has a narrow producer base while the pyramid of energy stays upright",
          "The pyramid of energy has a narrow producer base while the pyramid of numbers stays upright",
        ],
        answerIndex: 2,
        hints: [
          "Count individual organisms at each level (1 oak vs 4,000 caterpillars) for the pyramid of numbers.",
          "Now consider annual chemical energy flow (kJ m⁻² yr⁻¹): can consumer energy ever exceed producer energy?",
        ],
        explanation:
          "Because one massive oak tree supports thousands of tiny caterpillars, the pyramid of numbers has a narrow base (1 producer beneath 4,000 primary consumers); however, the single oak captures far more annual solar energy than all caterpillars combined, keeping the pyramid of energy strictly upright. Confusing individual counts with energy flux is a frequent misconception.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transfers-energy-matter",
        strategy: "Assign multiple trophic levels to an omnivore in a real food web",
        question:
          "In a temperate woodland food web, a red fox eats both blackberries (primary producers) and herbivorous wood mice (primary consumers). Which statement accurately describes the red fox's trophic position?",
        options: [
          "It acts simultaneously as a primary consumer (trophic level 2) and secondary consumer (trophic level 3)",
          "It acts simultaneously as a photoautotroph (trophic level 1) and detritivore (trophic level 2)",
          "It occupies strictly trophic level 4 because mammals always sit at the top of food webs",
          "It acts exclusively as a saprotroph because eating fruit recycles inorganic minerals directly",
        ],
        answerIndex: 0,
        hints: [
          "Trace each feeding pathway separately: blackberries → fox (how many steps?) and plants → mouse → fox.",
          "Remember that real ecosystems form food webs rather than single linear chains precisely because omnivores feed across levels.",
        ],
        explanation:
          "When eating blackberries directly, the fox feeds at trophic level 2 (primary consumer); when eating herbivorous wood mice, it feeds at trophic level 3 (secondary consumer). Students often mistakenly force every species into one rigid trophic level instead of recognizing omnivorous multi-level feeding.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Work backwards through two sequential trophic efficiencies by dividing",
        question:
          "In a grassland food chain, secondary consumers (lions) accumulate 144 kJ m⁻² yr⁻¹ of biomass energy. Trophic transfer efficiency is 12% from grasses (NPP) to zebras, and 8% from zebras to lions. What is the grasses' net primary productivity (NPP)?",
        options: [
          "14,400 kJ m⁻² yr⁻¹",
          "15,000 kJ m⁻² yr⁻¹",
          "12,000 kJ m⁻² yr⁻¹",
          "18,000 kJ m⁻² yr⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Work backward step by step: first divide lion energy (144) by 0.08 to find zebra energy.",
          "Then divide zebra energy (1,800) by 0.12 to find producer NPP.",
        ],
        explanation:
          "Working backwards: zebra energy = {{144 / 0.08 = 1800}} kJ m⁻² yr⁻¹, and grass NPP = {{1800 / 0.12 = 15000}} kJ m⁻² yr⁻¹. Applying the generic 10% rule twice instead of the given efficiencies produces the classic trap 14,400 kJ m⁻² yr⁻¹.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Compute multi-decade CO₂ growth rate from Keeling data and name anthropogenic driver",
        question:
          "Between 1958 and 2023 (65 years), mean annual atmospheric CO₂ at Mauna Loa Observatory climbed from 315 ppm to 422 ppm. What was the approximate mean rate of increase, and what primarily drove this multi-decade trend?",
        options: [
          "0.61 ppm yr⁻¹ driven by natural Northern Hemisphere spring and autumn oscillations",
          "1.65 ppm yr⁻¹ driven by accelerated marine limestone precipitation in warm oceans",
          "3.15 ppm yr⁻¹ driven by declining Earth–Sun distance during northern winter months",
          "1.65 ppm yr⁻¹ driven by fossil-fuel combustion, cement production, and deforestation",
        ],
        answerIndex: 3,
        hints: [
          "Calculate the net change ({{422 - 315 = 107}} ppm) and divide by 65 years.",
          "Identify the human carbon sources transferring ancient lithospheric and biospheric carbon into the atmosphere.",
        ],
        explanation:
          "The mean rise is {{(422 - 315) / 65 = 107 / 65 ≈ 1.65}} ppm yr⁻¹, driven primarily by anthropogenic fossil-fuel combustion, cement production, and deforestation releasing carbon faster than natural sinks absorb it. Note that marine limestone precipitation removes CO₂ rather than adding it, and seasonal oscillations cancel out over full years.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "integration-body-systems",
        strategy: "Link phototropin blue-light perception to lateral PIN3 efflux localization [HL]",
        question:
          "[HL] During unilateral blue-light illumination of a dicot shoot apex, which molecular sequence establishes the lateral auxin concentration gradient across the stem?",
        options: [
          "Chlorophyll molecules pump IAA actively across xylem vessels toward the sunlit epidermis",
          "Ethylene receptors hydrolyse sunlit-side cellulose so auxin passively drains downward",
          "Expansin enzymes destroy auxin on the lit side while blocking root-to-shoot translocation",
          "Phototropin receptors detect blue light and trigger PIN3 efflux carriers to relocalize to shaded-side membranes",
        ],
        answerIndex: 3,
        hints: [
          "Name the specific blue-light photoreceptor pigment located in shoot tips.",
          "Name the plasma-membrane auxin efflux protein that relocates laterally to pump IAA toward the shaded side.",
        ],
        explanation:
          "Shoot-tip phototropin receptors detect unilateral blue light and trigger lateral relocalization of PIN3 auxin efflux proteins onto the shaded-side plasma membranes of shoot cells, actively pumping IAA laterally toward the shaded flank. A common misconception is claiming sunlight destroys IAA or that chlorophyll acts as the phototropic receptor.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Test the acid-growth hypothesis under neutral pH 7.5 apoplastic buffering [HL]",
        question:
          "[HL] A plant physiologist places auxin-treated grass coleoptile sections into a strongly buffered pH 7.5 solution that prevents any drop in apoplastic cell-wall pH. What effect does this buffer have on cell elongation?",
        options: [
          "Elongation doubles because neutral pH accelerates mitotic spindle formation in vacuoles",
          "Elongation is strongly inhibited because expansins stay inactive without low wall pH (~4.5–5.0)",
          "Elongation proceeds normally because auxin breaks cellulose hydrogen bonds without proton pumps",
          "Elongation reverses into rapid root gravitropism because pH 7.5 transforms IAA into ethylene",
        ],
        answerIndex: 1,
        hints: [
          "What optimal apoplastic pH is required to activate expansin wall-loosening proteins?",
          "If a strong neutral buffer neutralizes every H⁺ pumped by H⁺-ATPase, can expansins loosen the wall?",
        ],
        explanation:
          "Under the acid-growth mechanism, auxin stimulates plasma-membrane H⁺-ATPase pumps to lower cell-wall pH to ~4.5–5.0, activating expansins that break hydrogen bonds between cellulose microfibrils and hemicelluloses; buffering the apoplast at pH 7.5 prevents expansin activation and blocks elongation. Students sometimes think auxin directly loosens cellulose without proton pumping.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "integration-body-systems",
        strategy: "Match ethylene-activated ripening genes to softening, sweetening, and colour change [HL]",
        question:
          "[HL] Which coordinated set of biochemical changes is directly activated by ethylene (C₂H₄) gene transcription during the ripening of climacteric fruits such as bananas and mangoes?",
        options: [
          "Pectinase softens cell walls, amylase converts starch to sugars, and chlorophyll breaks down",
          "Lignin synthase hardens cell walls, amylase polymerizes glucose into starch, and chlorophyll doubles",
          "PIN3 pumps acidify vacuolar sap, lysozyme digests cellulose, and ethylene synthesis shuts off",
          "Thrombin converts soluble starch into insoluble fibrin while phototropins darken fruit skins",
        ],
        answerIndex: 0,
        hints: [
          "Think about the three visible sensory changes as a hard green banana becomes soft, sweet, and yellow.",
          "Connect wall softening to pectinase, sweetening to starch hydrolysis by amylase, and yellowing to chlorophyll loss.",
        ],
        explanation:
          "Ethylene activates ripening genes encoding pectinase (softening cell walls), amylase (hydrolysing stored starch into sweet sugars), and chlorophyll-degrading enzymes (revealing yellow/red pigments) while also stimulating additional ethylene synthesis. A common trap is confusing starch breakdown with starch synthesis or assuming ethylene shuts itself off via negative feedback.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Connect ethylene scrubbing in fruit logistics to breaking positive feedback [HL]",
        question:
          "[HL] Commercial exporters ship unripe climacteric apples and bananas in refrigerated cargo holds fitted with chemical scrubbers that continuously remove trace ethylene gas from the air. Why is this intervention so effective?",
        options: [
          "Removing ethylene increases apoplastic wall pH so roots continue growing inside crates",
          "Removing ethylene stimulates negative feedback loops that convert fruit sugars back to starch",
          "Removing ethylene breaks the self-amplifying positive feedback loop before spoilage cascades",
          "Removing ethylene blocks saprotrophic bacteria from fixing nitrogen inside fruit skins",
        ],
        answerIndex: 2,
        hints: [
          "Remember that ethylene is a *gaseous* hormone able to diffuse from one prematurely ripening fruit to all nearby crates.",
          "What happens to an entire shipment if one ripening fruit's ethylene release is allowed to accumulate?",
        ],
        explanation:
          "Because ethylene is a gas driving a self-amplifying positive feedback loop, even a single ripening or bruised fruit releases ethylene that synchronizes rapid ripening and over-softening across the whole container; scrubbing ethylene interrupts amplification until fruits reach retail ripening rooms. Removing ethylene delays ripening rather than reversing sugar back into starch.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Distinguish anticipatory feed-forward central command from negative feedback [HL]",
        question:
          "[HL] While crouched on the starting blocks before a 100 m sprint, an athlete's heart rate and breathing frequency jump sharply *before* muscle respiration has raised arterial CO₂. What mechanism drives this pre-exercise jump?",
        options: [
          "Carotid baroreceptors detect an acute drop in plasma haemoglobin oxygen saturation",
          "Spinal pain nociceptors trigger a dorsal-root withdrawal reflex across the diaphragm",
          "Pineal melatonin secretion surges abruptly in response to bright stadium floodlights",
          "Feed-forward central command and epinephrine prime the medulla ahead of rising blood CO₂",
        ],
        answerIndex: 3,
        hints: [
          "Can arterial CO₂ have already risen substantially before the runner's muscles even start sprinting?",
          "Think about anticipatory signals from higher brain centres and the adrenal medulla complementing negative feedback.",
        ],
        explanation:
          "Before muscle respiration elevates blood CO₂, anticipatory motor-cortex signals ('central command') and sympathetic epinephrine release prime the medulla oblongata and SA node in a feed-forward response, preparing oxygen delivery ahead of metabolic demand. Students who rely solely on negative feedback overlook anticipatory feed-forward control.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "defense-against-disease",
        strategy: "Adjust herd-immunity threshold p_c = 1 − 1/R₀ for imperfect vaccine efficacy",
        question:
          "[HL] A respiratory pathogen has {{R_0 = 2.5}}, and a vaccine against it has 75% efficacy (meaning 75% of vaccinated people develop protective immunity). What minimum percentage of the total population must be vaccinated to reach herd immunity?",
        options: [
          "45% of the population",
          "80% of the population",
          "60% of the population",
          "75% of the population",
        ],
        answerIndex: 1,
        hints: [
          "First find the immune fraction required using {{p_c = 1 - 1/R_0 = 1 - 1/2.5}}.",
          "Since only 75% (0.75) of vaccinated people gain immunity, divide {{p_c}} by {{0.75}}.",
        ],
        explanation:
          "The required immune proportion is {{p_c = 1 - 1/2.5 = 1 - 0.4 = 0.60}} (60%); because vaccine efficacy is 0.75, the required vaccinated coverage is {{0.60 / 0.75 = 0.80 = 80}}%. Multiplying instead of dividing gives the trap 45%, while stopping before adjusting for efficacy yields 60%.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "defense-against-disease",
        strategy: "Compare actual vaccine coverage against the critical threshold p_c for high-R₀ measles",
        question:
          "[HL] Measles has a basic reproduction number of {{R_0 = 16}}. Why can a drop in community MMR vaccination from 95% to 85% rapidly ignite a major school outbreak even though 85% of children remain immune?",
        options: [
          "Because vaccines lose all biological efficacy once community coverage falls below 90%",
          "Because 85% still exceeds the 62.5% threshold, causing measles virus to mutate into bacteria",
          "Because 85% falls below the 93.8% threshold, leaving enough susceptibles for effective spread above 1",
          "Because non-vaccinated children neutralize antibodies circulating inside vaccinated classmates",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the exact herd-immunity threshold for {{R_0 = 16}} using {{p_c = 1 - 1/16}}.",
          "At 85% immunity, 15% of the population is susceptible—multiply {{16 * 0.15}} to estimate average secondary cases per infection.",
        ],
        explanation:
          "For {{R_0 = 16}}, herd immunity requires {{1 - 1/16 = 93.75}}% (93.8%) immunity; at 85% immunity, 15% remain susceptible so each case infects on average {{16 * 0.15 = 2.4}} people (>1), sustaining epidemic growth. Students often mistakenly believe anything above 50% or 80% guarantees herd immunity regardless of {{R_0}}.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "defense-against-disease",
        strategy: "Trace downstream failure when CD4⁺ helper T-cells are absent despite intact APCs",
        question:
          "[HL] A clinical immunology panel shows a patient has normal neutrophil counts, normal macrophage MHC antigen presentation, and normal resting B-cell numbers, yet severely depleted CD4⁺ helper T-cells. Which adaptive step fails directly?",
        options: [
          "B-cells lack helper T-cell cytokine activation required for clonal expansion into plasma cells",
          "Macrophages lose the ability to engulf bacteria by endocytosis into phagosomes",
          "Platelets can no longer convert inactive prothrombin into active plasma thrombin",
          "Bone marrow stops producing keratinized epidermal cells across mucosal surfaces",
        ],
        answerIndex: 0,
        hints: [
          "Which essential chemical messengers do activated CD4⁺ helper T-lymphocytes secrete?",
          "Identify which downstream lymphocytes depend on those messengers to proliferate and differentiate.",
        ],
        explanation:
          "Activated CD4⁺ helper T-cells secrete cytokines that stimulate antigen-bound B-lymphocytes to undergo clonal expansion into antibody-secreting plasma cells and memory B-cells (and also activate cytotoxic T-cells); depleting CD4⁺ cells stalls this adaptive amplification while leaving innate phagocytosis and clotting intact.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "defense-against-disease",
        strategy: "Balance immunogenicity vs safety risk of live-attenuated vaccines",
        question:
          "[HL] Why do live-attenuated vaccines often generate stronger, longer-lasting immunity than inactivated subunit vaccines, yet remain medically contraindicated for severely immunocompromised patients?",
        options: [
          "Weakened pathogens supply lifelong passive antibodies that react with immunosuppressant drugs",
          "Weakened pathogens replicate briefly to drive robust antigen presentation but may cause disease without intact lymphocytes",
          "Weakened pathogens permanently replace defective host helper T-cells inside bone marrow",
          "Weakened pathogens carry antibiotic-resistance plasmids that disable host 80S ribosomes",
        ],
        answerIndex: 1,
        hints: [
          "What can an attenuated (weakened) live pathogen still do inside host tissues that a killed/subunit vaccine cannot?",
          "Consider the safety consequence if a patient lacks functional T- and B-lymphocytes to clear even a weakened microbe.",
        ],
        explanation:
          "Live-attenuated pathogens replicate briefly in immunocompetent hosts, mimicking natural infection to elicit strong T- and B-cell memory; however, in severely immunocompromised patients who lack functional lymphocytes, even a weakened strain can replicate uncontrolled and cause active disease—highlighting why herd immunity protects these individuals.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Apply metabolic cost-benefit reasoning to adaptive clonal selection",
        question:
          "[HL] From an evolutionary and bioenergetic perspective, why does the mammalian adaptive immune system rely on clonal selection from rare naïve lymphocytes rather than constantly secreting high concentrations of antibodies against every possible antigen?",
        options: [
          "Constitutive antibody production would immediately dissolve all plasma fibrinogen monomers",
          "Human genomes contain only one single gene locus capable of coding for immunoglobulins",
          "Constantly high antibody levels would prevent macrophages from forming phagosomes",
          "Expanding only the matching clone on demand saves vast amino-acid and ATP budgets while storing memory cells",
        ],
        answerIndex: 3,
        hints: [
          "Think about the metabolic cost of synthesizing millions of different glycoproteins continuously in plasma.",
          "How do clonal expansion and dormant memory cells combine metabolic economy with rapid protection?",
        ],
        explanation:
          "Synthesizing massive quantities of every possible antibody continuously would consume unsustainable amino-acid and ATP reserves; clonal selection keeps only tiny populations of naïve lymphocytes per antigen, rapidly expanding solely the exact clone needed during infection and storing metabolically inexpensive memory cells for decades.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Compute full 2 × 2 χ² statistic and distinguish negative vs positive association",
        question:
          "[HL] Across 160 random meadow quadrats, observed presence–absence counts for creeping buttercup (A) and common sorrel (B) are: Both present = 20, Buttercup only = 60, Sorrel only = 60, Neither = 20. What are the calculated {{χ^2}} value and valid conclusion at {{p = 0.05}} (critical value = 3.841)?",
        options: [
          "{{χ^2 = 10.0}}; reject H₀ and conclude a significant negative association",
          "{{χ^2 = 40.0}}; reject H₀ and conclude a significant positive association",
          "{{χ^2 = 40.0}}; reject H₀ and conclude a significant negative association",
          "{{χ^2 = 20.0}}; fail to reject H₀ because row and column totals are identical",
        ],
        answerIndex: 2,
        hints: [
          "All four marginal totals equal 80 out of 160, so every cell has expected count {{E = (80 * 80) / 160 = 40}}.",
          "Compute {{(O - E)^2 / E = 20^2 / 40 = 10}} per cell, sum all four cells, and compare 'Both present' O (20) with E (40).",
        ],
        explanation:
          "Each cell has {{E = 40}} and {{|O - E| = 20}}, contributing {{400 / 40 = 10}} per cell for a total {{χ^2 = 4 * 10 = 40.0}} ({{df = 1}}). Because {{40.0 > 3.841}}, we reject H₀; since observed 'Both present' (20) is well below expected (40), the association is significantly **negative**—forgetting to sum all four cells yields 10.0, while ignoring O < E mislabels it positive.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "populations-communities-chi",
        strategy: "Quantify exact underestimation bias produced by trap-happy recapture behaviour",
        question:
          "[HL] A fenced meadow actually contains exactly 500 voles. Ecologists trap, mark, and release 100 voles, then later trap 80 voles. With equal catchability they would expect 16 marked voles, but trap-happy behaviour causes 25 marked voles to be recaptured. What biased Lincoln estimate results?",
        options: [
          "320 voles, underestimating the true population by 180 voles",
          "320 voles, overestimating the true population by 180 voles",
          "680 voles, overestimating the true population by 180 voles",
          "400 voles, underestimating the true population by 100 voles",
        ],
        answerIndex: 0,
        hints: [
          "Substitute {{M = 100}}, {{n = 80}}, and the inflated recapture count {{m = 25}} into {{N = (M * n) / m}}.",
          "Compare your calculated estimate directly with the true population of 500 voles.",
        ],
        explanation:
          "Substituting into the Lincoln index gives {{N = (100 * 80) / 25 = 8000 / 25 = 320}} voles, which underestimates the true population of 500 by {{500 - 320 = 180}} voles because trap-happiness inflated the denominator m. Students who equate higher recapture counts with bigger populations incorrectly predict an overestimate.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "populations-communities-chi",
        strategy: "Read phase relationships across a lagged predator–prey population graph",
        question:
          "[HL] On a 30-year ecological time-series graph of Arctic lemmings (prey) and Arctic foxes (predators), what is typically happening to the Arctic fox curve during the exact interval when lemming numbers are plunging most steeply?",
        options: [
          "The fox population sits at its absolute minimum trough waiting for winter snowfall",
          "The fox population is reaching its peak or just beginning its lagged downward turn",
          "The fox population remains completely constant at carrying capacity K throughout the crash",
          "The fox population plunges to zero several years ahead of the lemming peak",
        ],
        answerIndex: 1,
        hints: [
          "Remember that high predation pressure from an abundant predator population is what drives the prey curve sharply downward.",
          "Predator numbers peak *after* the prey peak and crash only once prey become scarce.",
        ],
        explanation:
          "Because predator reproduction lags behind prey abundance, fox numbers reach their peak just as intense predation and food depletion drive the lemming population into its steepest decline; only after lemmings crash do foxes starve and plunge in turn. Assuming both curves crash simultaneously ignores predator–prey phase lag.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "populations-communities-chi",
        strategy: "Connect legume root-nodule leghaemoglobin to oxygen-sensitive N₂ fixation",
        question:
          "[HL] Inside legume root nodules, symbiotic *Rhizobium* bacteria fix atmospheric N₂ into NH₃ using nitrogenase, an enzyme inactivated by high free oxygen. What specialized physiological role does plant-derived leghaemoglobin perform?",
        options: [
          "It digests cellulose cell walls so bacterial filaments can enter xylem vessels",
          "It supplies atmospheric N₂ directly by splitting soil nitrate ions anaerobically",
          "It transports photosynthetic starch molecules upward from nodules into leaf stomata",
          "It binds free oxygen to maintain a low-O₂ environment protecting nitrogenase during respiration",
        ],
        answerIndex: 3,
        hints: [
          "Look at the word '-haemoglobin' inside leghaemoglobin—which gas does haemoglobin reversibly bind?",
          "Why must the nodule stay low in *free* O₂ even while *Rhizobium* still needs ATP from respiration?",
        ],
        explanation:
          "Leghaemoglobin reversibly binds free O₂ inside legume root nodules, keeping free oxygen concentration low enough to protect oxygen-sensitive bacterial nitrogenase while still delivering controlled O₂ for bacterial aerobic ATP production. A common trap is confusing leghaemoglobin with a carbohydrate transporter or nitrogen-splitting enzyme.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "populations-communities-chi",
        strategy: "Distinguish maximum population growth rate (inflection point) from maximum size (K)",
        question:
          "[HL] A laboratory population of yeast follows an idealized logistic (sigmoid) growth curve toward carrying capacity {{K}} in a finite broth flask. At which stage is the instantaneous rate of population increase (slope of the curve) greatest?",
        options: [
          "At the inflection point between exponential and transitional phases near half of K",
          "Throughout the flat plateau phase once population size stabilizes at K",
          "During the initial lag moment when only two founding yeast cells are present",
          "Immediately after density-independent heating eliminates ninety percent of cells",
        ],
        answerIndex: 0,
        hints: [
          "Look visually at an S-shaped sigmoid graph: where is the tangent slope steepest?",
          "Distinguish maximum *number of individuals* (at plateau K, where slope ≈ 0) from maximum *rate of addition*.",
        ],
        explanation:
          "On a logistic (sigmoid) curve, the growth rate accelerates through the exponential phase and decelerates through the transitional phase, reaching its steepest slope (maximum individuals added per unit time) at the inflection point around {{K / 2}}. A classic misconception is selecting the plateau K, where population size is highest but net growth rate is near zero.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Resolve inverted pelagic biomass pyramid vs upright annual energy pyramid",
        question:
          "[HL] In open-ocean pelagic food webs, an instantaneous snapshot often shows greater standing dry biomass of zooplankton (g m⁻²) than phytoplankton (g m⁻²), yet the pyramid of energy (kJ m⁻² yr⁻¹) remains strictly upright. Why?",
        options: [
          "Zooplankton perform deep-water chemoautotrophy using dissolved hydrogen sulfide at night",
          "Phytoplankton store solar energy as inorganic limestone rather than organic biomass",
          "Phytoplankton reproduce and turn over so rapidly that annual energy output vastly exceeds zooplankton",
          "Oceanic water currents recycle respiratory heat back into phytoplankton chlorophyll daily",
        ],
        answerIndex: 2,
        hints: [
          "Contrast an instantaneous snapshot (g m⁻²) with an annual flux integrated across 365 days (kJ m⁻² yr⁻¹).",
          "Microscopic algae divide every few days and are grazed immediately, whereas zooplankton live far longer.",
        ],
        explanation:
          "Standing biomass captures only one instant in time: tiny phytoplankton reproduce and are grazed so rapidly that their instantaneous mass can look smaller than longer-lived zooplankton, yet summed across an entire year (`yr⁻¹`), phytoplankton synthesize vastly more chemical energy than the zooplankton feeding on them. Energy is never recycled from heat.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Solve backwards for GPP when NPP and percentage respiratory loss are given",
        question:
          "[HL] A temperate estuary's producers lose 55% of their gross primary productivity (GPP) to autotrophic cellular respiration and record a net primary productivity (NPP) of 13,500 kJ m⁻² yr⁻¹. What is the estuary's GPP?",
        options: [
          "24,545 kJ m⁻² yr⁻¹",
          "30,000 kJ m⁻² yr⁻¹",
          "20,925 kJ m⁻² yr⁻¹",
          "7,425 kJ m⁻² yr⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "If 55% of GPP is lost to respiration, what percentage of GPP remains as NPP?",
          "Set {{0.45 * GPP = 13500}} and divide 13,500 by 0.45.",
        ],
        explanation:
          "Because 55% of GPP is respired, NPP represents the remaining {{100% - 55% = 45%}} ({{0.45}}) of GPP; solving {{GPP = 13500 / 0.45 = 30000}} kJ m⁻² yr⁻¹ (with {{R = 16500}}). Dividing 13,500 by 0.55 instead of 0.45 produces the classic trap 24,545 kJ m⁻² yr⁻¹.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "transfers-energy-matter",
        strategy: "Identify ocean-warming reduced CO₂ solubility as a positive climate feedback",
        question:
          "[HL] As global surface ocean temperatures rise due to anthropogenic greenhouse emissions, the physical solubility of CO₂ gas in seawater declines. What type of carbon-cycle feedback loop does this create?",
        options: [
          "Positive feedback because lower oceanic CO₂ uptake leaves more CO₂ in air, amplifying warming",
          "Negative feedback because warmer oceans trap more CO₂ as solid carbonate limestone rock",
          "Negative feedback because reduced dissolved CO₂ immediately stops global fossil-fuel combustion",
          "Neutral feedback because atmospheric CO₂ concentration is independent of hydrosphere pools",
        ],
        answerIndex: 0,
        hints: [
          "If warmer seawater absorbs *less* atmospheric CO₂, does atmospheric CO₂ rise faster or slower?",
          "When an initial warming trend triggers a process that amplifies warming even further, is that positive or negative feedback?",
        ],
        explanation:
          "Warmer seawater holds less dissolved CO₂, weakening the oceanic carbon sink so a greater fraction of emitted CO₂ stays in the atmosphere, enhancing greenhouse warming and further warming the oceans—a destabilizing positive feedback loop. Students often assume warm water dissolves more gas (as with solid sugar), when gas solubility actually falls with rising temperature.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "transfers-energy-matter",
        strategy: "Contrast respiratory heat budgets of endothermic vs ectothermic primary consumers",
        question:
          "[HL] Two meadow herbivores ingest identical annual amounts of grass energy: an ectothermic grasshopper and an endothermic field vole. Why does the grasshopper typically convert a significantly higher percentage of assimilated energy into new biomass than the vole?",
        options: [
          "Grasshoppers absorb sunlight directly through their cuticle via photoautotrophy",
          "Field voles excrete completely unoxidized glucose rather than carrying out respiration",
          "Field voles expend a far larger share of assimilated energy as respiratory heat for thermoregulation",
          "Grasshoppers recycle thermal heat back into ATP inside skeletal muscle mitochondria",
        ],
        answerIndex: 2,
        hints: [
          "Compare how an endothermic mammal maintains a constant ~37 °C body temperature versus an ectothermic insect.",
          "Remember that higher cellular respiration leaves a smaller fraction of assimilated energy for growth and reproduction.",
        ],
        explanation:
          "Endothermic mammals like voles burn a large proportion of assimilated chemical energy in cellular respiration to generate metabolic heat and maintain constant body temperature, leaving far less energy for net secondary productivity than ectothermic insects. Neither animal can recycle dissipated heat back into ATP.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transfers-energy-matter",
        strategy: "Recalculate ecosystem carbon budget before and after a 60% jump in soil respiration",
        question:
          "[HL] A boreal forest watershed absorbs 9.2 t C ha⁻¹ yr⁻¹ via photosynthesis, releases 4.8 t C ha⁻¹ yr⁻¹ via plant respiration, and releases 3.5 t C ha⁻¹ yr⁻¹ via soil saprotroph respiration. If permafrost thaw increases soil saprotroph respiration by 60% while other fluxes stay unchanged, how does the net carbon budget shift?",
        options: [
          "It stays a net carbon sink, falling from +0.9 to +0.3 t C ha⁻¹ yr⁻¹",
          "It shifts from a net carbon source (−0.9) to a stronger source (−2.1 t C ha⁻¹ yr⁻¹)",
          "It shifts from a net carbon sink (+0.9) to a net source releasing 2.1 t C ha⁻¹ yr⁻¹",
          "It shifts from a net carbon sink (+0.9) to a net source releasing 1.2 t C ha⁻¹ yr⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Initial net flux = {{9.2 - (4.8 + 3.5) = +0.9}} t C ha⁻¹ yr⁻¹ (a net sink).",
          "Increase soil respiration by 60%: {{3.5 * 1.6 = 5.6}} t C ha⁻¹ yr⁻¹, then recompute {{9.2 - (4.8 + 5.6)}}.",
        ],
        explanation:
          "Initially, uptake (9.2) exceeds total respiration ({{4.8 + 3.5 = 8.3}}), giving a net sink of +0.9 t C ha⁻¹ yr⁻¹. Raising soil respiration by 60% adds {{3.5 * 0.6 = 2.1}} t C ha⁻¹ yr⁻¹ (to 5.6), lifting total release to 10.4 and flipping the watershed to a net carbon source of {{9.2 - 10.4 = -1.2}} t C ha⁻¹ yr⁻¹. Reporting the change itself (2.1) instead of the new net flux (−1.2) is the key calculation trap.",
      },
    ],
  },
];
