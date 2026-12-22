import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "c3-c4-interaction-organisms-ecosystems-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "integration-body-systems",
        strategy: "Contrast unconscious motor coordination (cerebellum) with autonomic vital control (medulla)",
        marks: 2,
        question:
          "Distinguish between the physiological roles of the cerebellum and the medulla oblongata in coordinating mammalian body function.",
        hints: [
          "Link the cerebellum to balance, posture, and fine-motor precision using sensory feedback.",
          "Link the medulla oblongata to involuntary homeostatic regulation of heart and breathing rates.",
        ],
        modelAnswer:
          "The cerebellum coordinates unconscious balance, posture, and smooth fine-motor execution by comparing intended movements with proprioceptive feedback. In contrast, the medulla oblongata acts as an autonomic control centre that integrates chemoreceptor and baroreceptor signals to regulate involuntary heart rate and ventilation rate via negative feedback.",
        markScheme: [
          {
            point: "Cerebellum coordinates skeletal muscle movement, balance and posture (use of proprioceptive feedback may be added but is not required)",
            keywords: ["balance", "posture", "proprioceptive", "fine-motor"],
          },
          {
            point: "Medulla oblongata acts as an autonomic control centre regulating involuntary heart rate and ventilation rate",
            keywords: ["autonomic", "heart rate", "ventilation rate"],
          },
        ],
        commonError:
          "Swapping the two hindbrain regions or attributing conscious thought and memory to either the cerebellum or the medulla oblongata.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "integration-body-systems",
        strategy: "Connect retinal light sensing → SCN → pineal melatonin secretion → time-zone desynchrony",
        marks: 3,
        question:
          "Explain how melatonin coordinates human circadian sleep–wake rhythms and why rapid air travel across multiple time zones produces jet lag.",
        hints: [
          "Name the endocrine gland that secretes melatonin and the hypothalamic nucleus that controls it using retinal light cues.",
          "Explain why bright blue light suppresses secretion and why the internal clock lags behind a sudden new light–dark schedule.",
        ],
        modelAnswer:
          "In darkness, the pineal gland secretes melatonin into the bloodstream to induce drowsiness and synchronize the ~24-hour circadian cycle. Specialized light-sensitive retinal ganglion cells signal the suprachiasmatic nucleus (SCN) in the hypothalamus to inhibit melatonin output during daylight or blue-light exposure. After rapid flights across several time zones, the SCN remains entrained to the departure schedule, releasing melatonin at inappropriate local hours until new daylight cues re-entrain the pacemaker.",
        markScheme: [
          {
            point: "Pineal gland secretes melatonin in darkness to induce drowsiness and synchronize the ~24-hour cycle",
            keywords: ["pineal", "darkness", "drowsiness", "24-hour"],
          },
          {
            point: "Light suppresses melatonin secretion, so levels are low by day (detected by the retina, which signals the SCN in the hypothalamus; these names are not required)",
            keywords: ["suppress","inhibit","less melatonin","reduces melatonin","stops melatonin","lowers melatonin","low by day","low during the day","lower during the day"],
          },
          {
            point: "Time-zone shifts desynchronize internal SCN timing from local daylight until the pacemaker re-entrains",
            keywords: ["re-entrain", "departure", "desynchroniz", "inappropriate local"],
          },
        ],
        commonError:
          "Confusing melatonin with melanin (skin pigment) or claiming that light chemically destroys melatonin directly inside blood vessels rather than inhibiting secretion via the SCN.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "integration-body-systems",
        strategy: "Separate hypothalamic portal capillary signalling (anterior) from direct axon secretion (posterior)",
        marks: 4,
        question:
          "Outline how the hypothalamus links nervous and endocrine coordination via the anterior and posterior pituitary lobes, naming two hormones associated with each lobe.",
        hints: [
          "Describe the vascular portal capillary bed serving the anterior pituitary and list hormones such as TSH, FSH, or LH.",
          "Describe direct hypothalamic neurosecretory axons extending into the posterior pituitary and name ADH and oxytocin.",
        ],
        modelAnswer:
          "The hypothalamus serves as the master interface converting neural input into hormonal output through two distinct anatomical pathways. Neurosecretory cells release regulatory hormones into a tiny portal capillary bed that controls endocrine cells of the anterior pituitary, regulating secretions such as TSH, FSH, and LH. By contrast, separate hypothalamic neurons extend long axons directly into the posterior pituitary lobe, where their terminals secrete ADH and oxytocin straight into general circulation.",
        markScheme: [
          {
            point: "Hypothalamic neurosecretory cells release regulatory hormones into a portal capillary bed controlling the anterior pituitary",
            keywords: ["portal capillary", "portal vessel", "neurosecretory"],
          },
          {
            point: "Names at least two anterior pituitary hormones (e.g. TSH, FSH, LH, ACTH, growth hormone or prolactin)",
            keywords: ["tsh","fsh","lh","acth","growth hormone","prolactin","thyroid-stimulating","thyroid stimulating","follicle-stimulating","follicle stimulating","luteinizing","luteinising"],
          },
          {
            point: "Hypothalamic axons extend directly into the posterior pituitary to release hormones",
            keywords: ["axons extend directly", "direct axons", "axon terminals", "long axons"],
          },
          {
            point: "Names both posterior pituitary hormones (ADH and oxytocin)",
            keywords: ["adh", "oxytocin"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate hypothalamic–pituitary structure or hormones identified.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Names some pituitary hormones or notes hypothalamic control, but omits the structural distinction between portal vessels and direct axons.",
            indicators: ["Lists hormones without distinguishing anterior vs posterior pathways"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly contrasts portal capillary regulation of the anterior lobe (TSH/FSH/LH) with direct neurosecretory axon release from the posterior lobe (ADH/oxytocin).",
            indicators: ["Accurate vascular vs neural linkage plus correct hormone pairs for both lobes"],
          },
        ],
        commonError:
          "Swapping the hormones of the two lobes (for example, placing ADH in the anterior pituitary) or stating that both lobes are controlled solely by nerve impulses.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q04",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "defense-against-disease",
        strategy: "Group intact skin defences separately from mucous-membrane physical and chemical barriers",
        marks: 3,
        question:
          "Describe how intact skin and mucous membranes prevent pathogens from entering internal human tissues before white blood cells are mobilized.",
        hints: [
          "Include keratinized epidermis, acidic sebum, and commensal skin microbiome for external skin protection.",
          "Include sticky mucus, ciliated respiratory epithelium, antibacterial lysozyme in tears/saliva, and stomach HCl for mucosal tracts.",
        ],
        modelAnswer:
          "Intact skin provides a tough, dry keratinized epidermal barrier coated with acidic sebum and a protective commensal microbiome that outcompetes invaders. Internal passageways lined by mucous membranes trap inhaled or ingested microbes in sticky mucus, which ciliated respiratory epithelium sweeps away from the lungs. Chemical secretions reinforce these surfaces: lysozyme in tears and saliva digests bacterial cell walls, while stomach hydrochloric acid (pH ~2) kills swallowed microbes.",
        markScheme: [
          {
            point: "Intact skin: its tough, dry keratinized outer layer is a physical barrier (acidic sebum or the skin's own microbes are also creditworthy)",
            keywords: ["keratin","physical barrier","tough","sebum","microbiome"],
          },
          {
            point: "Mucous membranes: sticky mucus traps microbes (and in the airways cilia sweep it away)",
            keywords: ["mucus","cilia","sweep"],
          },
          {
            point: "Chemical defences: lysozyme in tears/saliva digests bacterial walls and/or stomach HCl (pH ~2) destroys swallowed microbes",
            keywords: ["lysozyme", "hydrochloric acid", "ph ~2", "ph 2"],
          },
        ],
        commonError:
          "Writing only 'skin blocks germs' without mentioning keratinized layers, acidic sebum, ciliated mucus clearance, lysozyme, or gastric acid.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Link ruptured arterial fatty plaque → clotting cascade inside coronary lumen → myocardial O₂/glucose starvation",
        marks: 4,
        question:
          "Explain how coronary thrombosis arises from the normal blood clotting mechanism and why it triggers a myocardial infarction.",
        hints: [
          "Identify what happens when a fatty plaque ruptures inside a coronary artery supplying the heart wall.",
          "Trace platelets, thrombin, and insoluble fibrin occluding the artery, then link vessel blockage to cardiac muscle respiration.",
        ],
        modelAnswer:
          "Coronary thrombosis occurs when a fatty plaque ruptures inside an unbroken coronary artery, exposing damaged wall surfaces that trigger platelets to adhere and release clotting factors. This initiates the enzyme cascade converting inactive prothrombin into active thrombin, which catalyses soluble fibrinogen into an insoluble fibrin mesh trapping blood cells. The resulting solid thrombus blocks blood flow through the coronary lumen. Downstream cardiac muscle (myocardium) is starved of oxygen and glucose needed for aerobic ATP production, causing tissue death (myocardial infarction).",
        markScheme: [
          {
            point: "Rupture of a fatty plaque inside an unbroken coronary artery triggers platelet adhesion and clotting-factor release",
            keywords: ["fatty plaque", "ruptures", "platelets", "clotting factors"],
          },
          {
            point: "Prothrombin is converted to active thrombin, converting soluble fibrinogen into insoluble fibrin mesh",
            keywords: ["prothrombin", "thrombin", "soluble fibrinogen", "insoluble fibrin"],
          },
          {
            point: "Solid clot/thrombus blocks blood flow through the coronary artery",
            keywords: ["thrombus", "blocks blood flow", "coronary lumen"],
          },
          {
            point: "Downstream myocardium is starved of oxygen and glucose for aerobic respiration, causing cardiac muscle death",
            keywords: ["myocardium", "starved", "oxygen and glucose", "aerobic"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid link between coronary vessel blockage, clotting cascade, and heart attack.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that a blood clot blocks an artery to the heart and stops oxygen reaching it, without detailing the plaque trigger or thrombin–fibrin cascade.",
            indicators: ["General description of blockage without enzymatic cascade"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Links ruptured fatty plaque, platelet clotting factors, thrombin conversion of soluble fibrinogen to insoluble fibrin, arterial occlusion, and myocardial starvation of O₂ and glucose.",
            indicators: ["Complete enzymatic cascade integrated with myocardial infarction pathology"],
          },
        ],
        commonError:
          "Stating that coronary arteries supply blood *to the chambers* of the heart rather than to the cardiac muscle wall (myocardium), or omitting the thrombin/fibrinogen-to-fibrin step.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "defense-against-disease",
        strategy: "Trace extravasation → endocytosis (phagosome) → lysosome fusion → MHC antigen display",
        marks: 3,
        question:
          "Outline the cellular steps of innate phagocytosis by a macrophage and explain how this non-specific process activates specific adaptive immunity.",
        hints: [
          "Describe how macrophages exit capillaries, engulf pathogens into an internal vesicle, and digest them.",
          "Identify the surface proteins on which digested pathogen fragments are displayed to helper T-cells.",
        ],
        modelAnswer:
          "Macrophages squeeze out of capillaries by amoeboid movement and engulf invading microbes via endocytosis, enclosing them inside a membrane-bound vesicle called a phagosome. Lysosomes fuse with the phagosome, releasing hydrolytic enzymes that break down the pathogen. The macrophage then displays digested foreign peptide fragments on surface MHC proteins—acting as an antigen-presenting cell (APC)—to bind complementary helper T-lymphocytes and initiate adaptive immunity.",
        markScheme: [
          {
            point: "The macrophage engulfs the pathogen by endocytosis, enclosing it in a phagosome (moving out of the capillary to the infected tissue first may be added)",
            keywords: ["engulf","endocytosis","phagosome"],
          },
          {
            point: "Lysosomes fuse with the phagosome and digest the pathogen using hydrolytic enzymes",
            keywords: ["lysosomes", "hydrolytic enzymes", "fuse"],
          },
          {
            point: "The macrophage displays pieces of the pathogen (antigens) on its surface to helper T-cells with matching receptors, which activates them (naming MHC is not required)",
            keywords: ["mhc","antigen-presenting","antigen presenting","presents antigen","presents the antigen","presents its antigen","presenting antigen","displays antigen","displays the antigen","displaying antigen","helper t","t-helper"],
          },
        ],
        commonError:
          "Saying macrophages 'eat pathogens and produce antibodies'—macrophages never secrete antibodies; they present antigens to helper T-cells so B-cells differentiate into plasma cells.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q07",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "populations-communities-chi",
        strategy: "Contrast density-scaling negative feedback (biotic) vs density-neutral abiotic catastrophes + 2 examples each",
        marks: 3,
        question:
          "Distinguish between density-dependent and density-independent limiting factors in population ecology, giving two named examples of each.",
        hints: [
          "Explain how the effect of a density-dependent factor grows with crowding, which keeps numbers near carrying capacity K.",
          "Contrast this with abiotic events that strike regardless of population size, and provide two concrete examples per type.",
        ],
        modelAnswer:
          "Density-dependent limiting factors exert stronger mortality or lower natality as population crowding rises, regulating populations around carrying capacity K via negative feedback; examples include intraspecific competition for food and rapid spread of infectious disease (or predation and parasitism). Density-independent limiting factors kill a similar proportion of individuals regardless of crowding; examples include severe wildfires and flash floods (or hurricanes, volcanic eruptions, and sudden frosts).",
        markScheme: [
          {
            point: "Density-dependent factors have a stronger effect as population density rises (negative feedback that keeps numbers near carrying capacity K)",
            keywords: ["carrying capacity","negative feedback","density increases","density rises","higher density","high density","denser","more crowded","crowding rises","crowding increases","population grows","population increases"],
          },
          {
            point: "Gives two valid density-dependent examples (e.g., intraspecific competition, infectious disease, predation, parasitism)",
            keywords: ["competition", "disease", "predation", "parasitism"],
          },
          {
            point: "Density-independent factors act regardless of crowding, with two valid abiotic examples (e.g., wildfires, flash floods, hurricanes, volcanic eruptions, frosts)",
            keywords: ["wildfires", "flash floods", "hurricanes", "frosts"],
          },
        ],
        commonError:
          "Classifying infectious disease or predation as density-independent, or giving only one example when the prompt explicitly asks for two of each.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "populations-communities-chi",
        strategy: "Define intraspecific vs interspecific competition (exclusion/partitioning) and chemical allelopathy with named example",
        marks: 4,
        question:
          "Explain how intraspecific competition, interspecific competition, and allelopathy influence organism distribution in ecological communities, including one named example of allelopathy.",
        hints: [
          "Compare competition within a single species (identical niches) against competition between different species (resource partitioning or competitive exclusion).",
          "Define chemical inhibition via allelopathy and name an example, such as black walnut releasing juglone.",
        ],
        modelAnswer:
          "Intraspecific competition occurs among members of the same species sharing identical niches, limiting population density around carrying capacity and spacing individuals across territories. Interspecific competition occurs between different species utilizing overlapping resources, driving either competitive exclusion of the weaker competitor or resource partitioning so both coexist in narrower realized niches. Allelopathy is chemical suppression in which an organism secretes inhibitory compounds into its surroundings to exclude rivals—for example, black walnut trees releasing juglone from roots to suppress nearby plant germination (a closely related microbial strategy is *Penicillium* secreting the antibiotic penicillin against competing bacteria).",
        markScheme: [
          {
            point: "Intraspecific competition occurs within one species sharing identical niches, regulating density/spacing",
            keywords: ["same species", "identical niches", "within one species"],
          },
          {
            point: "Interspecific competition occurs between different species, leading to competitive exclusion or resource partitioning",
            keywords: ["competitive exclusion", "resource partitioning", "different species"],
          },
          {
            point: "Allelopathy involves secreting chemical inhibitors into the environment to suppress competing organisms",
            keywords: ["chemical inhibitors", "inhibitory compounds", "suppress"],
          },
          {
            point: "Names a valid example of allelopathy, e.g. black walnut releasing juglone (*Penicillium* releasing penicillin, the related case of antibiotic secretion, also scores)",
            keywords: ["juglone","walnut","penicillium","penicillin","garlic mustard","eucalyptus","sorghum","tree of heaven","ailanthus"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate competition or allelopathy concepts presented.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Distinguishes within-species vs between-species competition briefly but omits niche outcomes or allelopathy.",
            indicators: ["Basic definitions without competitive exclusion, resource partitioning, or named allelopathy"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains identical-niche intraspecific regulation, interspecific exclusion/partitioning, and chemical inhibition via a named allelopathic example.",
            indicators: ["All three interaction types clearly linked to distribution with valid named example"],
          },
        ],
        commonError:
          "Confusing the prefixes *intra-* (within one species) and *inter-* (between different species), or giving a predator–prey toxin instead of a competitor-inhibiting allelopathic chemical.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "transfers-energy-matter",
        strategy: "Separate carbon/energy sources of photo- vs chemoautotrophs, then contrast internal detritivores vs extracellular saprotrophs",
        marks: 3,
        question:
          "Distinguish between photoautotrophs, chemoautotrophs, detritivores, and saprotrophs in how they acquire organic carbon and energy.",
        hints: [
          "Group the two autotroph types first: both synthesize organic molecules from inorganic CO₂, but differ in energy source.",
          "Contrast the two detritus-feeding heterotrophs by where digestion occurs (internal gut vs external secreted enzymes).",
        ],
        modelAnswer:
          "Both photoautotrophs and chemoautotrophs fix inorganic CO₂ into organic compounds, but photoautotrophs (plants, algae, cyanobacteria) harness sunlight whereas chemoautotrophs (such as deep-sea hydrothermal vent bacteria) obtain energy by oxidizing inorganic chemicals like H₂S. By contrast, detritivores and saprotrophs are heterotrophs feeding on dead organic matter: detritivores (such as earthworms and dung beetles) ingest dead matter internally, whereas saprotrophs (fungi and bacteria) secrete extracellular enzymes onto dead tissues and absorb the digested nutrients.",
        markScheme: [
          {
            point: "Photoautotrophs use sunlight while chemoautotrophs oxidize inorganic chemicals (e.g., H₂S) to synthesize organic carbon from CO₂",
            keywords: ["sunlight", "oxidizing inorganic", "h₂s", "h2s"],
          },
          {
            point: "Detritivores are heterotrophs that ingest dead organic matter internally (e.g., earthworms, dung beetles)",
            keywords: ["ingest", "internally", "earthworms", "dung beetles"],
          },
          {
            point: "Saprotrophs secrete extracellular enzymes onto dead matter and absorb digested products (e.g., fungi, bacteria)",
            keywords: ["extracellular enzymes", "absorb", "fungi"],
          },
        ],
        commonError:
          "Describing earthworms as saprotrophs or claiming saprotrophic fungi ingest dead leaves internally instead of secreting extracellular enzymes.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p3-q10",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Cover stepped bars + exact units (kJ m⁻² yr⁻¹) + Second Law thermodynamic heat loss vs inverted numbers/biomass",
        marks: 4,
        question:
          "Explain the mandatory conventions for constructing a pyramid of energy and justify why it can never be inverted even when a pyramid of numbers or standing biomass is inverted.",
        hints: [
          "State the exact flux units, bar geometry (not sloping triangles), and proportionality rule.",
          "Invoke thermodynamic respiratory heat losses (~90% per step) and explain why annual energy flux overcomes rapid producer turnover or single large trees.",
        ],
        modelAnswer:
          "A valid pyramid of energy must be drawn as stepped horizontal rectangular bars—never smooth sloping triangles—with bar widths drawn proportional to energy values and expressed in flux units of kJ m⁻² yr⁻¹. Because the Second Law of Thermodynamics ensures ~90% of chemical energy is lost at every trophic transfer (chiefly as unrecyclable respiratory heat alongside uneaten and egested matter), each higher tier inevitably receives far less annual energy than the tier below, keeping the pyramid strictly upright. By contrast, pyramids of numbers invert when one huge producer (such as an oak tree) feeds thousands of insects, and biomass pyramids invert when rapidly reproducing ocean phytoplankton hold low instantaneous standing mass despite huge annual energy output.",
        markScheme: [
          {
            point: "Drawn as stepped horizontal bars (never smooth triangles) with lengths proportional to values",
            keywords: ["stepped horizontal", "proportional", "triangles"],
          },
          {
            point: "Uses exact energy-flux units of kJ m⁻² yr⁻¹ (energy per unit area per unit time)",
            keywords: ["kj m⁻² yr⁻¹", "kj m-2 yr-1", "unit area per unit time", "flux units"],
          },
          {
            point: "Always upright because ~90% of chemical energy is lost per trophic step mainly as unrecyclable respiratory heat (Second Law of Thermodynamics)",
            keywords: ["respiratory heat", "thermodynamics", "unrecyclable", "90%"],
          },
          {
            point: "Contrasts with inverted pyramids of numbers (e.g., one large oak tree) or standing biomass (rapidly reproducing phytoplankton measured instantaneously)",
            keywords: ["oak tree", "instantaneous", "rapidly reproducing", "turnover"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid pyramid conventions or thermodynamic explanation provided.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Notes that energy decreases up food chains or mentions bars/kJ, but omits full units (kJ m⁻² yr⁻¹) or contrast with numbers/biomass pyramids.",
            indicators: ["Incomplete units or vague 'energy goes down' statement"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Specifies proportional stepped bars and kJ m⁻² yr⁻¹ units, links upright shape to thermodynamic heat loss, and contrasts with instantaneous biomass or individual count inversions.",
            indicators: ["Complete IB drawing standards plus rigorous thermodynamic justification"],
          },
        ],
        commonError:
          "Writing plain 'kJ' instead of 'kJ m⁻² yr⁻¹', or claiming energy pyramids cannot invert simply because 'there are always more plants than herbivores'.",
      },
    ],
  },

  {
    id: "c3-c4-interaction-organisms-ecosystems-p4",
    title: "Written Set 4",
    level: "HL",
    questions: [
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q01",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "integration-body-systems",
        strategy: "Compare identical gravity-driven lower-side IAA accumulation against opposite elongation sensitivity in shoots vs roots [HL]",
        marks: 4,
        question:
          "[HL] Compare and contrast the cellular responses of horizontal bean shoots and roots to gravity-induced auxin (IAA) redistribution, and explain how these opposite tropisms enhance seedling survival.",
        hints: [
          "First state the similarity: in *both* horizontal organs, gravity directs auxin to accumulate along the lower flank via PIN3 redistribution.",
          "Contrast how high auxin concentration *promotes* cell elongation in shoots (negative gravitropism) yet *inhibits* elongation in roots (positive gravitropism), then link each growth direction to survival.",
        ],
        modelAnswer:
          "In both horizontal shoots and roots, gravity induces PIN3 efflux carriers to redistribute auxin (IAA) laterally so that higher auxin concentrations accumulate along the lower flank of each organ. However, the two organs exhibit opposite sensitivity to elevated auxin: in shoots, high lower-side auxin stimulates H⁺-ATPase wall loosening and faster cell elongation, curving the stem upward (negative gravitropism), whereas in roots, high lower-side auxin inhibits cell elongation so the upper flank grows faster, curving the root downward (positive gravitropism). Upward shoot growth raises leaves into sunlight for photosynthesis, while downward root growth anchors the seedling and reaches soil water and mineral ions.",
        markScheme: [
          {
            point: "Similarity: gravity makes auxin (IAA) build up on the lower side of BOTH horizontal shoots and roots (the carriers that move it there, such as PIN3, need not be named)",
            keywords: ["lower flank", "lower side", "pin3", "both"],
          },
          {
            point: "In shoots, high lower-side auxin promotes cell elongation (acid-growth), curving the shoot upward (negative gravitropism)",
            keywords: ["negative gravitropism", "upward", "stimulates", "promotes"],
          },
          {
            point: "In roots, high lower-side auxin inhibits cell elongation so the upper side grows faster, curving the root downward (positive gravitropism)",
            keywords: ["inhibits", "positive gravitropism", "upper flank", "downward"],
          },
          {
            point: "Survival value: shoots reach sunlight for photosynthesis while roots anchor the plant and absorb soil water/minerals",
            keywords: ["photosynthesis", "anchors", "water and mineral", "sunlight"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate comparison of shoot and root gravitropism.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States shoots grow up and roots grow down without explaining opposite auxin concentration effects on lower-flank elongation.",
            indicators: ["Incorrectly claims auxin moves to opposite sides in shoots vs roots"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Identifies shared lower-side IAA accumulation, contrasts promotion in shoots vs inhibition in roots, and links both tropisms to seedling survival.",
            indicators: ["Explicit similarity + differential sensitivity contrast + adaptive significance"],
          },
        ],
        commonError:
          "Claiming auxin moves to the *upper* side of shoots and the *lower* side of roots—auxin accumulates on the lower side of BOTH organs, but triggers opposite elongation responses.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q02",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "integration-body-systems",
        strategy: "Apply acid-growth pH requirement (~4.5–5.0) to Treatment A and unblocked shaded-side IAA transport to Treatment B [HL]",
        marks: 4,
        question:
          "[HL] Predict and explain the phototropic growth outcome under unilateral left illumination when: (a) an intact oat coleoptile is immersed in a strong neutral pH 7.5 buffer, or (b) an impermeable mica sheet is inserted halfway into the *illuminated left* side just below the tip.",
        hints: [
          "For (a), consider whether expansin wall-loosening proteins can activate when a neutral buffer blocks apoplastic acidification.",
          "For (b), trace which side carries the elevated IAA under left illumination—is the shaded right flank blocked or open?",
        ],
        modelAnswer:
          "In treatment (a), phototropic bending and cell elongation are strongly inhibited: although auxin activates plasma-membrane H⁺-ATPase pumps on the shaded flank, the strong pH 7.5 buffer neutralizes extruded protons, preventing the apoplastic drop to pH ~4.5–5.0 needed to activate expansins and break cellulose–hemicellulose hydrogen bonds. In treatment (b), the coleoptile still bends normally toward the left light: unilateral left illumination causes PIN3 carriers to move IAA onto the shaded right side, so a mica sheet placed only on the illuminated left side leaves downward basipetal IAA transport along the shaded right flank completely unobstructed, enabling normal differential elongation.",
        markScheme: [
          {
            point: "Treatment (a) prediction: phototropic bending/elongation is inhibited despite auxin presence",
            keywords: ["strongly inhibited", "bending and cell elongation are strongly inhibited", "inhibited"],
          },
          {
            point: "Treatment (a) mechanism: pH 7.5 buffer prevents apoplastic acidification (~pH 4.5–5.0) required to activate expansins and loosen cellulose hydrogen bonds",
            keywords: ["expansins", "4.5", "apoplastic", "hydrogen bonds"],
          },
          {
            point: "Treatment (b) prediction: coleoptile still curves normally toward the left light source",
            keywords: ["still bends", "curves normally", "toward the left"],
          },
          {
            point: "Treatment (b) mechanism: PIN3 shifts IAA to the shaded right side, so basipetal auxin transport down that unblocked shaded flank proceeds normally",
            keywords: ["shaded right", "unobstructed", "basipetal", "pin3"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Neither experimental prediction or mechanism is biologically valid.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Gives one valid prediction with partial reasoning, or predicts both outcomes without molecular mechanisms (expansins/PIN3).",
            indicators: ["Misses apoplastic pH link or confuses lit-side vs shaded-side mica placement"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately predicts inhibition under pH 7.5 buffering (blocked expansin activation) and normal left bending under lit-side mica (unobstructed shaded-right basipetal IAA transport).",
            indicators: ["Both predictions correct with precise HL molecular mechanisms"],
          },
        ],
        commonError:
          "Assuming *any* impermeable mica blade prevents bending—only a barrier on the *shaded* side blocks the high-auxin elongation stream; a barrier on the illuminated side allows normal positive phototropism.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q03",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "integration-body-systems",
        strategy: "Contrast stabilizing negative feedback (baroreceptors/chemoreceptors) with self-amplifying positive feedback (ethylene ripening) [HL]",
        marks: 5,
        question:
          "[HL] Compare and contrast negative feedback in mammalian cardiovascular/respiratory control with positive feedback in ethylene-driven climacteric fruit ripening, explaining why each feedback architecture matches its biological purpose.",
        hints: [
          "State one shared feature (both are signal-regulated biological feedback loops responding to changing internal/external states).",
          "Detail how chemoreceptors/baroreceptors counteract deviations back toward a set point, whereas ethylene amplifies its own synthesis toward rapid completion.",
        ],
        modelAnswer:
          "Both negative and positive feedback are regulatory loops in which a biological output feeds back to alter the upstream control process. In mammalian negative feedback, deviations away from a homeostatic set point trigger opposing corrective responses: rising blood CO₂/H⁺ activates chemoreceptors and the medulla to increase ventilation and sympathetic heart rate until pH normalizes, while elevated blood pressure stretches carotid/aortic baroreceptors to trigger parasympathetic vagus slowing of the SA node. Conversely, in climacteric fruits such as bananas and tomatoes, gaseous ethylene triggers ripening genes (pectinase, amylase, chlorophyll breakdown) and simultaneously stimulates *more* ethylene synthesis—a positive feedback loop that amplifies deviations rather than reversing them. Negative feedback maintains stable physiological conditions required for continuous cell survival, whereas positive feedback rapidly drives a one-way developmental milestone to synchronize ripening and seed dispersal.",
        markScheme: [
          {
            point: "Comparison: both involve an output feeding back to modify an upstream biological regulatory pathway",
            keywords: ["upstream", "regulatory loops", "feeds back"],
          },
          {
            point: "Negative feedback opposes deviations to restore a set point, illustrated via chemoreceptor CO₂/pH ventilation/HR control OR baroreceptor vagus slowing",
            keywords: ["set point", "opposing", "chemoreceptors", "baroreceptors"],
          },
          {
            point: "Positive feedback amplifies deviations away from baseline: gaseous ethylene activates ripening enzymes (pectinase/amylase) AND stimulates further ethylene synthesis",
            keywords: ["amplifies", "pectinase", "further ethylene", "more ethylene"],
          },
          {
            point: "Functional fit of negative feedback: preserves stable internal homeostasis necessary for ongoing cellular survival",
            keywords: ["homeostasis", "stable", "survival"],
          },
          {
            point: "Functional fit of positive feedback: drives rapid, synchronized completion of a one-way event (fruit ripening / seed dispersal)",
            keywords: ["synchronize", "one-way", "seed dispersal", "milestone"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid distinction between negative and positive feedback.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines negative feedback as returning to normal and positive feedback as increasing, with minimal biological detail.",
            indicators: ["Generic definitions lacking medulla/vagus/baroreceptor or ethylene enzyme specifics"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately details both named biological pathways and contrasts stabilizing vs amplifying dynamics, with partial discussion of functional purpose.",
            indicators: ["Strong mechanistic contrast; misses either shared feature or adaptive purpose"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Provides a balanced similarity, full physiological and biochemical pathways for both loops, and clear evolutionary justification for each feedback design.",
            indicators: ["All five comparison, mechanism, and adaptive-fit criteria clearly met"],
          },
        ],
        commonError:
          "Describing positive feedback as 'good/beneficial' and negative feedback as 'harmful'—in biology, 'negative' means counteracting change to maintain stability, while 'positive' means amplifying change.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "defense-against-disease",
        strategy: "Detail three immunoglobulin actions (agglutination, neutralization, opsonization) + link plasma-cell rER/Golgi to protein export",
        marks: 5,
        question:
          "Explain three distinct mechanisms by which specific antibodies help eliminate extracellular pathogens, and justify why mature plasma cells display vastly expanded rough endoplasmic reticulum and Golgi stacks.",
        hints: [
          "Recall how antibodies clump pathogens together, block microbial toxins, and tag microbes for phagocytes.",
          "Connect antibody macromolecular structure (secreted glycoproteins) directly to ribosome-studded rough ER and Golgi secretory vesicles.",
        ],
        modelAnswer:
          "Specific antibodies (immunoglobulins) bind complementary surface antigens on extracellular threats to aid clearance through three major actions: they agglutinate pathogens into large immobile clumps, neutralize soluble bacterial toxins by blocking active binding sites, and opsonize microbes by coating their surfaces so phagocytes engulf them far more rapidly. Because antibodies are large secreted glycoproteins exported at rates of thousands of molecules per second, mature plasma cells require vastly expanded rough endoplasmic reticulum for high-rate polypeptide translation and folding, alongside extensive Golgi stacks for carbohydrate modification and packaging into exocytic secretory vesicles.",
        markScheme: [{"point":"One mechanism explained, e.g. agglutination: antibodies clump pathogens together (which helps phagocytes to remove them)","keywords":["agglutinat","clump","activates complement","activate complement","complement activation","complement system"]},{"point":"A second mechanism explained, e.g. neutralization: antibodies block toxins, or stop viruses entering cells","keywords":["neutrali","toxin"]},{"point":"A third mechanism explained, e.g. opsonization (antibodies coat pathogens so that phagocytes recognise them) or complement activation","keywords":["opsoni","activates complement","activate complement","complement activation","complement system"]},{"point":"Expanded rough ER provides abundant bound ribosomes for rapid polypeptide translation and folding of secreted glycoproteins","keywords":["glycoproteins","translation","folding","ribosomes"]},{"point":"Extensive Golgi stacks modify antibodies and package them into secretory vesicles for exocytosis","keywords":["package","secretory vesicles","exocytosis","exocytic"]}],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid antibody effector actions or plasma-cell organelle functions described.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that antibodies attach to pathogens and rER makes proteins, without naming agglutination/neutralization/opsonization or Golgi exocytosis.",
            indicators: ["Vague statements such as 'antibodies kill germs'"],
          },
          {
            band: "3–5",
            marks: [3,5],
            descriptor: "Accurately explains three mechanisms (e.g. agglutination, neutralization, opsonization), and links secreted glycoprotein synthesis/export directly to expanded rER and Golgi stacks.",
            indicators: ["Precise immunological terminology paired with cell-biology secretory pathway"],
          },
        ],
        commonError:
          "Claiming that antibodies directly phagocytose or digest pathogens themselves—antibodies mark, clump, and neutralize extracellular targets so phagocytes can destroy them.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "defense-against-disease",
        strategy: "Connect wildlife–livestock–human spillover interfaces to zoonoses, then link plasmid conjugation + incomplete courses/agriculture to AMR",
        marks: 6,
        question:
          "State what a zoonotic disease is, giving two named examples, and analyse the ecological factors that make new ones more likely to emerge. Then explain how horizontal plasmid conjugation, incomplete treatment courses, and agricultural antibiotic overuse accelerate antimicrobial resistance.",
        hints: [
          "Define zoonoses using named examples (e.g., rabies, Ebola, influenza, COVID-19, bovine TB) and link spillover to deforestation and intensive farming.",
          "Explain why horizontal conjugation spreads resistance rapidly across strains, and how partial courses and routine livestock antibiotics impose intense Darwinian selection.",
        ],
        modelAnswer:
          "Zoonotic diseases are infectious diseases that pass naturally from vertebrate animals to humans—including rabies, Ebola, influenza, COVID-19, and bovine tuberculosis. Ecological disruptions such as deforestation and intensive high-density livestock farming increase contact at the human–wildlife–livestock interface, creating frequent spillover opportunities. Separately, antimicrobial resistance (AMR) in bacterial pathogens such as *E. coli* and *Klebsiella* escalates when resistance genes on circular plasmids spread rapidly across bacteria via horizontal conjugation without waiting for new mutations. Incomplete patient antibiotic courses leave partially resistant survivors alive to multiply once susceptible competitors are cleared, while routine agricultural antibiotic use in livestock creates continuous selective pressure across vast bacterial populations.",
        markScheme: [{"point":"Defines a zoonotic disease (zoonosis) as an infectious disease that passes from other animals to humans","keywords":["animals to humans","animal to human","animals to people","animal to a human","from animals","vertebrate"]},{"point":"Gives two valid named examples (e.g. rabies, Ebola, influenza, COVID-19, bovine tuberculosis, Japanese encephalitis)","keywords":["rabies","ebola","influenza","covid","tuberculosis","bird flu","swine flu","japanese encephalitis"]},{"point":"Links deforestation and/or intensive livestock farming to heightened human–wildlife contact and spillover","keywords":["deforestation","livestock","spillover"]},{"point":"Horizontal transfer of resistance-bearing plasmids via conjugation spreads resistance rapidly between bacteria","keywords":["plasmids","conjugation","horizontal"]},{"point":"Incomplete treatment courses eliminate susceptible cells but leave partially resistant variants alive to reproduce","keywords":["partially resistant","survivors","susceptible"]},{"point":"Routine agricultural overuse applies constant selective pressure, so resistant strains become common (e.g. livestock-associated MRSA; a named strain is not required)","keywords":["selective pressure","selection pressure","continuous","constant exposure","constantly exposed"]}],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid ecological spillover or AMR evolutionary mechanism explained.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies animal-to-human diseases or notes antibiotic overuse loosely without ecological drivers or plasmid conjugation.",
            indicators: ["Lamarckian phrasing ('bacteria learn to resist') or vague examples"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains zoonotic spillover from habitat/livestock interfaces and details natural selection under incomplete courses or plasmid transfer, missing one required component.",
            indicators: ["Clear Darwinian selection; omits either named zoonoses or agricultural selective pressure"],
          },
          {
            band: "5–6",
            marks: [5,6],
            descriptor: "Synthesizes zoonotic definitions, named examples, habitat/farming spillover drivers, plasmid conjugation, incomplete courses, and agricultural selective pressure accurately.",
            indicators: ["All the epidemiological and evolutionary points fully explained"],
          },
        ],
        commonError:
          "Writing that antibiotics *cause* resistance mutations or that viruses become antibiotic-resistant—AMR evolves by Darwinian selection of pre-existing or plasmid-transferred bacterial variants.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q06",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "populations-communities-chi",
        strategy: "Compute asymmetric marginals, expected frequencies (20, 20, 30, 30), full χ² = 24.0, reject H₀, and state negative association + correlation caveat",
        marks: 4,
        question:
          "Across 100 random woodland quadrats, observed counts for wood sorrel (A) and bracken (B) are: Both present = 8, Wood sorrel only = 32, Bracken only = 42, Neither = 18. Calculate the expected frequency for 'Both present' and the full {{χ^2}} statistic, then state the statistical and ecological conclusions ({{df = 1}}, critical value = 3.841 at {{p = 0.05}}).",
        hints: [
          "Find marginal totals first: A present = 40, A absent = 60; B present = 50, B absent = 50; grand total = 100.",
          "Compute all four expected counts {{E = (" + '"row"' + " * " + '"col"' + ") / 100}}, then sum {{(O - E)^2 / E}} across all four cells.",
          "Compare {{χ^2}} with 3.841, check whether 'Both present' O (8) is above or below E (20), and note why statistical association does not prove direct competition alone.",
        ],
        modelAnswer:
          "Marginal totals are: A present = 40, A absent = 60, B present = 50, B absent = 50 (grand total = 100). Expected frequencies under independence are: Both present = {{(40 * 50)/100 = 20}}, A only = {{(40 * 50)/100 = 20}}, B only = {{(60 * 50)/100 = 30}}, and Neither = {{(60 * 50)/100 = 30}}. Each cell has {{|O - E| = 12}}, contributing {{144/20 = 7.2}} (Both), {{144/20 = 7.2}} (A only), {{144/30 = 4.8}} (B only), and {{144/30 = 4.8}} (Neither), yielding {{χ^2 = 7.2 + 7.2 + 4.8 + 4.8 = 24.0}}. Because {{24.0 > 3.841}} at {{df = 1}}, we reject the null hypothesis H₀; since observed co-occurrence (8) is far lower than expected (20), there is a statistically significant negative association, which may reflect competitive exclusion or opposing abiotic tolerances (such as shade or soil moisture) rather than proving direct competition alone.",
        markScheme: [
          {
            point: "Correct marginal totals (40, 60; 50, 50) and expected frequencies: Both = 20, A only = 20, B only = 30, Neither = 30",
            keywords: ["20", "30", "marginal"],
          },
          {
            point: "Correct total chi-squared calculation: 7.2 + 7.2 + 4.8 + 4.8 = 24.0",
            keywords: ["24.0", "24", "7.2", "4.8"],
          },
          {
            point: "Statistical decision: 24.0 > 3.841 so reject H₀ (significant association)",
            keywords: ["reject", "null hypothesis", "h₀", "h0"],
          },
          {
            point: "Identifies negative association (O = 8 < E = 20) and notes possible competitive exclusion or opposing abiotic tolerances (statistical association does not prove single cause)",
            keywords: ["negative association", "competitive exclusion", "abiotic"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid expected frequency, χ² calculation, or statistical decision.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes expected count (20) or partially sums χ² correctly, but miscalculates total or misstates positive vs negative association.",
            indicators: ["Arithmetic error in asymmetric denominator cells or omits negative direction"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately computes expected counts (20, 20, 30, 30) and χ² = 24.0, rejects H₀ (> 3.841), identifies negative association (O < E), and notes ecological interpretation limits.",
            indicators: ["Exact math + complete decision + negative direction + abiotic/competition caveat"],
          },
        ],
        commonError:
          "Assuming all four cells share E = 25 (ignoring unequal marginal totals 40/60), or forgetting to compare O (8) vs E (20) and mislabelling a large χ² as a positive association.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q07",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "populations-communities-chi",
        strategy: "Define invasive alien species, explain enemy release, detail predation/competition impacts on endemics, and give two named examples",
        marks: 4,
        question:
          "Evaluate how invasive alien species establish rapidly after human introduction and explain why they severely threaten endemic biodiversity, illustrating your answer with two named examples.",
        hints: [
          "Explain the 'enemy release' advantage: lacking co-evolved natural predators, parasites, and pathogens in the new habitat.",
          "Give two named examples, such as cane toads in Australia and Indo-Pacific lionfish in the Caribbean, and say how each outcompetes or preys on native species.",
        ],
        modelAnswer:
          "Invasive alien species are non-native organisms transported by humans outside their natural range that establish and spread aggressively. Because they arrive without the co-evolved natural predators, parasites, and diseases that regulated their numbers natively (enemy release), mortality stays low and populations expand rapidly. Once abundant, invaders outcompete endemic species for shared food and shelter, or exert devastating predation on naïve native prey lacking evolved defences. Classic examples include cane toads introduced into Australia—whose skin toxins poison native predators while they monopolize insect prey—and Indo-Pacific lionfish in the Caribbean, whose venomous spines deter native reef predators while they decimate juvenile reef fish, sharply lowering endemic biodiversity.",
        markScheme: [
          {
            point: "Defines invasive alien species as human-introduced non-native organisms that spread aggressively",
            keywords: ["non-native", "aggressively", "natural range"],
          },
          {
            point: "Explains enemy release: absence of co-evolved predators, parasites, or pathogens permits rapid unchecked population growth",
            keywords: ["enemy release", "co-evolved", "natural predators", "parasites"],
          },
          {
            point: "Details community damage via competitive exclusion of native species and/or heavy predation on naïve endemic prey",
            keywords: ["outcompete", "naïve", "naive", "predation"],
          },
          {
            point: "Illustrates with two correct named examples (e.g. cane toads in Australia, lionfish in the Caribbean; any two real invasive species score)",
            keywords: ["cane toad","lionfish","grey squirrel","gray squirrel","zebra mussel","brown tree snake","rabbit","water hyacinth","knotweed","kudzu","rhododendron","python","possum","stoat","mink","crayfish","nile perch","terrapin","slider","myna","house crow","apple snail","african snail"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid invasive-species mechanism or ecological impact explained.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Notes that introduced species harm native animals or gives one example without explaining enemy release or competitive/predatory mechanisms.",
            indicators: ["General description lacking enemy-release principle or second named example"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly connects human introduction, lack of co-evolved natural enemies, competitive/predatory impacts on naïve endemics, and two named examples.",
            indicators: ["Enemy release + ecological mechanisms + two correct named species"],
          },
        ],
        commonError:
          "Claiming invasive species succeed because they are intrinsically 'genetically superior' everywhere, rather than recognizing that escaping native predators, parasites, and competitors drives their explosive growth.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "transfers-energy-matter",
        strategy: "Resolve instantaneous standing biomass vs annual energy flux in oceans, then compare photoautotrophic vs hydrothermal chemoautotrophic production",
        marks: 4,
        question:
          "Explain why a pelagic ocean pyramid of standing biomass can appear inverted while the pyramid of energy for the same water column remains upright, and contrast sunlit ocean primary production with deep-sea hydrothermal vent primary production.",
        hints: [
          "Compare instantaneous snapshot mass (g m⁻²) against annual cumulative energy flow (kJ m⁻² yr⁻¹) for fast-dividing phytoplankton.",
          "Contrast photoautotrophs using sunlight (phytoplankton/algae) with deep-sea vent chemoautotrophic bacteria oxidizing H₂S in total darkness.",
        ],
        modelAnswer:
          "In pelagic oceans, microscopic phytoplankton divide rapidly and are grazed almost immediately by longer-lived zooplankton, so an instantaneous snapshot of standing biomass (g m⁻²) often shows less phytoplankton mass than zooplankton mass (an inverted pyramid). However, a pyramid of energy integrates energy flow over a full year (kJ m⁻² yr⁻¹): rapid phytoplankton turnover generates vastly more cumulative annual chemical energy than zooplankton assimilate, and ~90% thermodynamic heat loss guarantees an upright pyramid. While sunlit surface ocean webs rely on photoautotrophs (phytoplankton and cyanobacteria) fixing CO₂ using solar radiation, deep-sea hydrothermal vent ecosystems operate in total darkness using chemoautotrophic bacteria that oxidize inorganic chemical substrates such as hydrogen sulfide (H₂S) to drive carbon fixation.",
        markScheme: [
          {
            point: "Standing biomass is an instantaneous snapshot (g m⁻²) where rapid phytoplankton reproduction and grazing leave low instantaneous algal mass",
            keywords: ["instantaneous", "g m⁻²", "g m-2", "grazed"],
          },
          {
            point: "Energy pyramid integrates annual flux (kJ m⁻² yr⁻¹); rapid algal turnover plus ~90% respiratory heat loss per transfer guarantees an upright shape",
            keywords: ["turnover", "kj m⁻² yr⁻¹", "kj m-2 yr-1", "cumulative"],
          },
          {
            point: "Sunlit pelagic producers are photoautotrophs (phytoplankton/algae/cyanobacteria) fixing CO₂ using sunlight",
            keywords: ["photoautotrophs", "solar radiation", "cyanobacteria"],
          },
          {
            point: "Deep-sea hydrothermal vent producers are chemoautotrophic bacteria oxidizing inorganic chemicals (e.g., H₂S) in total darkness",
            keywords: ["chemoautotrophic", "hydrogen sulfide", "h₂s", "h2s", "total darkness"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid resolution of inverted biomass or contrast with chemoautotrophy.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Addresses either pelagic biomass inversion or deep-sea vents superficially without units, turnover time, or H₂S oxidation.",
            indicators: ["Omits rapid phytoplankton reproductive turnover or chemical energy source at vents"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Resolves instantaneous standing mass vs annual cumulative flux via rapid algal turnover and accurately contrasts photoautotrophy with H₂S-driven chemoautotrophy.",
            indicators: ["Clear snapshot-vs-rate distinction plus exact autotroph energy sources"],
          },
        ],
        commonError:
          "Claiming zooplankton produce more energy than phytoplankton in the open ocean, or calling deep-sea hydrothermal vent bacteria 'saprotrophs' instead of chemoautotrophic primary producers.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "transfers-energy-matter",
        strategy: "Calculate NPP (11,200), vole net secondary productivity (336), transfer efficiency (3.0%), and explain high endothermic + unconsumed/faecal losses",
        marks: 5,
        question:
          "A temperate grassland records a gross primary productivity (GPP) of 28,000 kJ m⁻² yr⁻¹ and autotrophic respiration of 16,800 kJ m⁻² yr⁻¹. Herbivorous meadow voles ingest 2,800 kJ m⁻² yr⁻¹ of plant tissue, egest 1,120 kJ m⁻² yr⁻¹ in faeces, and lose 1,344 kJ m⁻² yr⁻¹ via cellular respiration. Calculate (a) grassland NPP, (b) vole net secondary productivity, and (c) percentage energy-transfer efficiency from producers (NPP) to voles, then explain why vole secondary productivity is far lower than grassland NPP.",
        hints: [
          "Compute {{NPP = GPP - R}}, then compute vole new biomass = {{Ingested - Egested - Respiration}}.",
          "Divide vole net secondary productivity by grassland NPP and multiply by 100.",
          "Account for unconsumed plant parts (8,400 kJ m⁻² yr⁻¹ left uneaten), indigestible cellulose in faeces, and high endothermic respiratory heat loss.",
        ],
        modelAnswer:
          "(a) Grassland NPP = {{GPP - R = 28000 - 16800 = 11200}} kJ m⁻² yr⁻¹. (b) Vole assimilated energy is {{2800 - 1120 = 1680}} kJ m⁻² yr⁻¹, giving net secondary productivity = {{1680 - 1344 = 336}} kJ m⁻² yr⁻¹. (c) Percentage trophic transfer efficiency = {{(336 / 11200) * 100 = 3.0}}%. Vole secondary productivity is dramatically lower than NPP for three reasons: first, three-quarters of plant NPP (8,400 kJ m⁻² yr⁻¹, including roots and tough stems) goes unconsumed and enters detritus; second, indigestible plant cellulose (1,120 kJ m⁻² yr⁻¹) is egested in faeces without assimilation; third, as small endothermic mammals, voles dissipate most assimilated energy (1,344 kJ m⁻² yr⁻¹) as respiratory heat to maintain constant body temperature.",
        markScheme: [
          {
            point: "Correct NPP calculation: 28,000 − 16,800 = 11,200 kJ m⁻² yr⁻¹",
            keywords: ["11200", "11,200"],
          },
          {
            point: "Correct vole net secondary productivity: 2,800 − 1,120 − 1,344 = 336 kJ m⁻² yr⁻¹",
            keywords: ["336"],
          },
          {
            point: "Correct trophic transfer efficiency: (336 / 11,200) × 100 = 3.0%",
            keywords: ["3.0%", "3%"],
          },
          {
            point: "Explains that much of the plant material is never eaten (e.g. roots, stems) and/or is egested undigested in faeces",
            keywords: ["unconsumed","uneaten","not eaten","never eaten","not consumed","undigested","indigestible","cellulose","detritus"],
          },
          {
            point: "Explains that most of the energy voles absorb is released as heat in cell respiration (more so because they are endotherms), so it cannot become new biomass",
            keywords: ["endothermic","endotherm","respiratory heat","as heat","heat loss","heat energy","body temperature"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid calculations or energy-loss explanations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes one or two numerical values correctly but omits trophic efficiency or biological reasons for low mammalian secondary productivity.",
            indicators: ["Stops at assimilated energy (1,680) or divides by GPP instead of NPP"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Completes all three calculations accurately with partial explanation, OR makes one minor arithmetic slip alongside both explanations of energy loss.",
            indicators: ["Accurate numerical working; omits respiratory heat loss or uneaten/egested plant tissue"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Accurately computes NPP (11,200), NSP (336), and efficiency (3.0%), and explains the losses (uneaten or egested plant material, and heat from respiration).",
            indicators: ["All three values exact plus complete physiological and ecological energy-loss accounting"],
          },
        ],
        commonError:
          "Calculating transfer efficiency by dividing by GPP (28,000) instead of NPP (11,200), or reporting assimilated energy (1,680) before subtracting cellular respiration.",
      },
      {
        id: "c3-c4-interaction-organisms-ecosystems-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transfers-energy-matter",
        strategy: "Write seawater carbonic acid + carbonate depletion equilibria, link to CaCO₃ coral calcification, and explain peatland drainage oxygen flip",
        marks: 5,
        question:
          "Explain the seawater carbonate chemical reactions driving ocean acidification and their impact on marine calcifiers, then explain how draining waterlogged peatlands converts a long-term terrestrial carbon sink into a carbon source.",
        hints: [
          "Trace {{CO_2 + H_2O}} forming carbonic acid, releasing H⁺ ions, and reacting with carbonate ions ({{CO_3^(2-)}}) to form bicarbonate.",
          "Explain why depleted carbonate ions impair CaCO₃ skeleton deposition in corals and molluscs.",
          "Contrast anaerobic acidic peat formation (saprotrophs inhibited) against drained aerobic peat (oxygen restores saprotrophic respiration).",
        ],
        modelAnswer:
          "Roughly a quarter of anthropogenic CO₂ dissolves in surface seawater, reacting with water to form carbonic acid (CO₂ + H₂O ⇌ H₂CO₃), which dissociates into H⁺ and bicarbonate ions (HCO₃⁻) and lowers ocean pH. Excess H⁺ ions react with free dissolved carbonate ions (H⁺ + CO₃²⁻ → HCO₃⁻), depleting the pool of CO₃²⁻ available in seawater. Because reef-building corals and shelled molluscs require free carbonate ions to precipitate calcium carbonate (CaCO₃) skeletons, acidification slows calcification and weakens reef structures. On land, intact waterlogged peat bogs act as huge carbon sinks because anaerobic, acidic conditions inhibit saprotrophic fungi and bacteria, allowing dead plant biomass to accumulate partially undecayed. When peatlands are drained for agriculture, atmospheric oxygen penetrates the peat, enabling aerobic saprotrophs to oxidize stored organic carbon rapidly and release massive fluxes of CO₂, flipping the sink into a carbon source.",
        markScheme: [
          {
            point: "Dissolved CO₂ reacts with seawater to form carbonic acid (H₂CO₃), dissociating into H⁺ and HCO₃⁻ and lowering pH",
            keywords: ["carbonic acid", "h₂co₃", "h2co3", "lowers ocean ph", "hco₃⁻"],
          },
          {
            point: "Excess H⁺ reacts with carbonate ions (H⁺ + CO₃²⁻ → HCO₃⁻), depleting free CO₃²⁻ in seawater",
            keywords: ["carbonate ions", "co₃²⁻", "depleting"],
          },
          {
            point: "Lower carbonate availability impairs calcium carbonate (CaCO₃) skeleton/shell deposition in corals and molluscs",
            keywords: ["calcium carbonate", "caco₃", "calcification", "molluscs"],
          },
          {
            point: "Intact peat bogs are carbon sinks because waterlogged, anaerobic, acidic conditions inhibit saprotrophic decomposers",
            keywords: ["anaerobic", "acidic", "inhibit saprotrophic", "partially undecayed"],
          },
          {
            point: "Draining peatlands introduces oxygen, enabling aerobic saprotrophs to decompose peat and emit CO₂ (converting sink to source)",
            keywords: ["aerobic saprotrophs", "oxygen", "oxidize", "flipping"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid ocean-acidification chemistry or peatland carbon mechanism provided.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that CO₂ makes oceans acidic harming corals or that peat stores carbon, without carbonate ion depletion or anaerobic/aerobic saprotroph mechanism.",
            indicators: ["Omits H⁺ + CO₃²⁻ → HCO₃⁻ or omits oxygen activation of decomposers"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains carbonic acid pH drop, carbonate depletion affecting CaCO₃ calcification, and peatland drainage, missing one chemical or microbial step.",
            indicators: ["Strong coverage of one process with minor omission in the second"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Fully traces seawater H₂CO₃/H⁺/CO₃²⁻ depletion impairing coral/mollusc CaCO₃ calcification AND links anaerobic acidic saprotroph inhibition vs aerobic drainage oxidation in peatlands.",
            indicators: ["All five chemical, biological, and carbon-budget steps clearly demonstrated"],
          },
        ],
        commonError:
          "Stating simply that 'acidic ocean water melts coral shells directly' without explaining how excess H⁺ binds CO₃²⁻ into HCO₃⁻, starving calcifiers of carbonate ions needed to build CaCO₃.",
      },
    ],
  },
];
