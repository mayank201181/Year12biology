import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1 — SL Core Paper 1A (15 MCQs)
  // Planned answerIndex: [2, 0, 3, 1, 2, 0, 1, 3, 0, 2, 1, 0, 3, 1, 2]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m1",
    title: "Paper 1A · SL Core — Gas Exchange, Transport, Biomes & Niches",
    level: "SL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question: "Which statement correctly links a mammalian alveolar cell type to its primary role in gas exchange?",
        options: [
          "Type I pneumocytes secrete amphipathic surfactant to reduce alveolar surface tension",
          "Type II pneumocytes form an ultra-thin squamous barrier minimizing diffusion distance",
          "Type II pneumocytes secrete pulmonary surfactant to prevent alveolar collapse on exhalation",
          "Type I pneumocytes actively pump dissolved oxygen across capillary walls using ATP",
        ],
        answerIndex: 2,
        explanation:
          "Type II pneumocytes are cuboidal secretory cells that release pulmonary surfactant into the moist alveolar film, lowering water surface tension and preventing collapse. Type I pneumocytes form the thin squamous diffusion barrier (passive diffusion, never active transport).",
        hints: [
          "Recall the difference between Type I (flat structural lining) and Type II (cuboidal secretory) alveolar cells.",
          "Gas exchange across alveoli is entirely passive diffusion, never ATP-driven pumping.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question: "Which combination of muscle actions and thoracic changes occurs during normal human **inspiration**?",
        options: [
          "Diaphragm and external intercostals contract; thoracic volume increases and alveolar pressure falls",
          "Diaphragm and internal intercostals contract; thoracic volume increases and alveolar pressure rises",
          "Diaphragm relaxes upward and external intercostals contract; thoracic volume decreases sharply",
          "Internal intercostals and abdominals contract; ribcage moves upward and alveolar pressure falls",
        ],
        answerIndex: 0,
        explanation:
          "During inspiration, the diaphragm contracts and flattens while the external intercostal muscles contract to lift the ribcage up and out. Thoracic volume increases, causing alveolar pressure to drop below atmospheric pressure so air enters down the pressure gradient.",
        hints: [
          "By Boyle's law, air flows into the lungs only when alveolar pressure drops below atmospheric pressure.",
          "Remember the mnemonic: EXternal intercostals pull the ribcage EXternally during inspiration.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question: "Why do guard cells open a leaf stoma when exposed to morning sunlight?",
        options: [
          "Active efflux of potassium ions causes water to leave guard cells by osmosis so they shrink apart",
          "Starch synthesis raises water potential inside guard cells, flattening their thickened outer walls",
          "Abscisic acid stimulates closure of proton pumps, forcing water into surrounding epidermal cells",
          "Uptake of potassium ions lowers water potential so osmotic water entry bows the unevenly thick walls",
        ],
        answerIndex: 3,
        explanation:
          "Light activates proton pumps in guard-cell membranes, driving K⁺ uptake. The resulting drop in water potential draws water in by osmosis; increased turgor causes guard cells with thicker inner walls and radial microfibrils to bow apart and open the stomatal pore.",
        hints: [
          "Does opening a stoma require guard cells to become turgid or flaccid?",
          "Solute accumulation lowers water potential, pulling water inward by osmosis.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "A spirometer trace shows an athlete breathing 16 times per minute with a mean tidal volume of {{0.55 dm^3}}. What is the athlete's pulmonary ventilation rate?",
        options: [
          "{{4.4 dm^3 min^(-1)}}",
          "{{8.8 dm^3 min^(-1)}}",
          "{{16.55 dm^3 min^(-1)}}",
          "{{29.1 dm^3 min^(-1)}}",
        ],
        answerIndex: 1,
        explanation:
          "Pulmonary ventilation rate equals tidal volume multiplied by breathing frequency: 0.55 dm³ × 16 min⁻¹ = 8.8 dm³ min⁻¹. Adding the two quantities (16.55) or dividing (29.1) gives dimensionally meaningless values.",
        hints: [
          "Use {{V_E = V_T * f}}, where {{V_T}} is tidal volume and {{f}} is breaths per minute.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "An adult has a tidal volume of {{0.50 dm^3}}, an inspiratory reserve volume of {{2.90 dm^3}}, an expiratory reserve volume of {{1.20 dm^3}}, and a residual volume of {{1.30 dm^3}}. What is their **vital capacity**?",
        options: [
          "{{3.40 dm^3}}",
          "{{4.10 dm^3}}",
          "{{4.60 dm^3}}",
          "{{5.90 dm^3}}",
        ],
        answerIndex: 2,
        explanation:
          "Vital capacity is the maximum air forcibly exhaled after a maximal inhalation: VC = V_T + IRV + ERV = 0.50 + 2.90 + 1.20 = 4.60 dm³. Including residual volume gives 5.90 dm³, which is total lung capacity rather than vital capacity.",
        hints: [
          "Can residual volume ever be exhaled into a spirometer?",
          "Sum only the three movable lung volumes: tidal volume + IRV + ERV.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question: "Which structural feature of mammalian **arteries** directly maintains continuous blood flow during ventricular diastole?",
        options: [
          "Abundant elastic fibres in the tunica media that stretch during systole and recoil during diastole",
          "One-cell-thick fenestrated endothelium that minimizes resistance along systemic arterial branches",
          "Pocket semilunar valves spaced along the lumen that prevent gravity-driven venous backflow",
          "Extremely wide internal lumen that drops blood velocity to maximize oxygen unloading into tissues",
        ],
        answerIndex: 0,
        explanation:
          "Elastic fibres in the thick tunica media expand under high systolic pressure and elastically recoil during ventricular diastole, smoothing pressure fluctuations and keeping blood moving forward. Pocket valves belong to veins, and fenestrated one-cell-thick walls belong to capillaries.",
        hints: [
          "Think about how an elastic hose stores mechanical energy during peak pumping pressure.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "Why does mammalian **double circulation** sustain higher metabolic rates than the **single circulation** of bony fish?",
        options: [
          "Fish hearts pump oxygenated blood directly from the ventricle into systemic muscles at higher pressure",
          "Mammalian blood returns to the heart after lung capillaries to be re-pressurized for systemic delivery",
          "Mammalian pulmonary arteries carry blood at higher pressure than the aorta to speed alveolar exchange",
          "Fish lack capillaries in their gills, causing deoxygenated and oxygenated blood to mix in systemic veins",
        ],
        answerIndex: 1,
        explanation:
          "In single circulation, blood pressure drops steeply across gill capillaries before reaching body tissues. In double circulation, oxygenated blood returns from the lungs to the left heart and is pumped out at high systemic pressure, supplying rapid O₂ and glucose delivery.",
        hints: [
          "What happens to fluid pressure whenever blood passes through a dense capillary bed?",
          "Compare how many times blood passes through the heart per complete circuit in fish versus mammals.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "Which mechanism explains how water ascends uninterrupted through tall xylem vessels under negative pressure?",
        options: [
          "Active pumping by living xylem parenchyma cells pushes water upward through perforated sieve plates",
          "Root pressure generated by mineral diffusion forces liquid water over 100 metres up dead woody trunks",
          "Osmotic loading of sucrose into xylem vessels builds positive hydrostatic pressure toward leaf sinks",
          "Transpiration generates tension while hydrogen-bond cohesion and wall adhesion sustain the water column",
        ],
        answerIndex: 3,
        explanation:
          "According to the cohesion–tension theory, evaporation from leaf mesophyll cell walls creates negative pressure (tension) in dead lignified xylem vessels. Hydrogen bonds between water molecules (cohesion) and attraction to hydrophilic cell walls (adhesion) pull a continuous water column upward.",
        hints: [
          "Are mature xylem vessels living or dead, and is their pressure positive or negative?",
          "Identify the two intermolecular hydrogen-bond forces that prevent the water column from snapping.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question: "A leafy shoot is sealed into a bubble potometer. Which environmental change will **decrease** the speed of the air bubble along the capillary tube?",
        options: [
          "Enclosing the shoot inside a transparent polythene bag misted with water droplets",
          "Directing a steady electric fan breeze across the lower leaf surfaces",
          "Increasing room temperature from 18 °C to 28 °C under bright laboratory lamps",
          "Switching from dim green light to high-intensity white light on the upper epidermis",
        ],
        answerIndex: 0,
        explanation:
          "A misted polythene bag raises ambient relative humidity around the stomata, flattening the water-vapour concentration gradient between the spongy mesophyll air spaces and external air, which slows transpiration and water uptake. Wind, warmth, and bright light all increase transpiration.",
        hints: [
          "Transpiration is diffusion of water vapour down a concentration gradient out of stomata.",
          "Which treatment makes the air outside the stomata nearly as humid as the air inside the leaf?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "How does **coronary artery occlusion** lead directly to a myocardial infarction?",
        options: [
          "Backflow across incompetent semilunar valves floods the left atrium with deoxygenated venous blood",
          "Increased elastic recoil in the aorta ruptures pulmonary capillaries and blocks alveolar ventilation",
          "An atherosclerotic plaque and thrombus block blood flow, depriving cardiac muscle cells of O₂ and glucose",
          "Excess smooth muscle relaxation dilates coronary veins so platelets cannot initiate fibrin clotting",
        ],
        answerIndex: 2,
        explanation:
          "Coronary arteries nourish the heart wall itself. When an atherosclerotic plaque narrows the lumen and ruptures to trigger a thrombus (blood clot), downstream cardiomyocytes are starved of O₂ and glucose for aerobic respiration and undergo tissue death (myocardial infarction).",
        hints: [
          "Which tissue do the coronary arteries directly supply?",
          "Link atherosclerosis + thrombus formation to cellular aerobic respiration in heart muscle.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question: "How do **rolled leaves, sunken stomata, and epidermal trichomes** reduce water loss in marram grass (*Ammophila arenaria*)?",
        options: [
          "They reflect all solar radiation so chloroplasts cease photosynthesis during summer months",
          "They trap a still microclimate of humid air, reducing the water-vapour diffusion gradient",
          "They pump liquid seawater from the epidermis into vascular xylem vessels by active transport",
          "They increase internal leaf temperature to speed stomatal closure via rapid abscisic acid decay",
        ],
        answerIndex: 1,
        explanation:
          "In xerophytes like sand-dune marram grass, rolled leaves, sunken pits, and hairs shield stomata from drying wind and trap moist air, shrinking the water-vapour concentration gradient between inside and outside the leaf and cutting transpiration rate.",
        hints: [
          "Think about how wind normally speeds transpiration by stripping away the humid boundary layer.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adaptation-biomes-niches",
        question: "Which adaptation specifically allows coastal mangrove trees (*Avicennia*) to perform aerobic root respiration in waterlogged, anoxic intertidal mud?",
        options: [
          "Vertical aerial pneumatophores studded with lenticels projecting above the tidal mud",
          "Thick waxy cuticles and leaf spines eliminating all daytime stomatal gas exchange",
          "Shallow buttress roots spreading across leached acidic soils beneath a tall closed canopy",
          "Permafrost-tolerant woody cushions growing close to the ground to avoid freezing wind chill",
        ],
        answerIndex: 0,
        explanation:
          "Waterlogged estuarine mud contains almost no dissolved O₂. Mangroves grow vertical snorkel-like roots (**pneumatophores**) bearing pores (**lenticels**) that rise into the air at low tide to conduct O₂ down to submerged root tissues.",
        hints: [
          "Why is oxygen scarce inside saturated intertidal mud?",
          "Recall the specialized breathing roots found in halophyte mangroves.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "adaptation-biomes-niches",
        question:
          "A terrestrial region records a mean annual temperature of −6 °C, annual precipitation of 190 mm, permanently frozen subsoil, and treeless low-growing vegetation. Which biome is described?",
        options: [
          "Taiga (boreal coniferous forest)",
          "Temperate deciduous woodland",
          "Tropical savanna grassland",
          "Arctic tundra",
        ],
        answerIndex: 3,
        explanation:
          "Mean temperature below 0 °C, very low precipitation (<250 mm yr⁻¹), permafrost (permanently frozen subsoil), and absence of trees define the Arctic tundra. Taiga is slightly warmer and wetter (400–800 mm) and supports dense coniferous trees.",
        hints: [
          "Locate mean temperature −6 °C and precipitation 190 mm on the Whittaker biome chart.",
          "Which single biome is characterized by permafrost preventing deep tree roots?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adaptation-biomes-niches",
        question: "Which organism is correctly matched to its oxygen-metabolism or nutritional niche?",
        options: [
          "Baker's yeast (*Saccharomyces*): obligate anaerobe killed immediately by atmospheric oxygen",
          "Venus flytrap (*Dionaea*): mixotroph combining photosynthesis with heterotrophic insect digestion",
          "Bracket fungus (*Trametes*): holozoic consumer ingesting solid wood particles into an internal gut",
          "Tetanus bacterium (*Clostridium*): obligate aerobe requiring high arterial oxygen tensions to divide",
        ],
        answerIndex: 1,
        explanation:
          "The Venus flytrap photosynthesizes for organic carbon/energy while trapping and digesting insects to obtain scarce nitrogen in bog soils, making it a mixotroph. Yeast is a facultative anaerobe, fungi are saprotrophs (external digestion), and *Clostridium* is an obligate anaerobe.",
        hints: [
          "Distinguish saprotrophs (external enzyme secretion) from holozoic consumers (internal digestion).",
          "Check which organisms switch metabolism in oxygen versus those poisoned by oxygen.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "In Connell's rocky-shore study, removing *Semibalanus* from the lower intertidal zone allowed *Chthamalus* to expand across the entire shore. What does this demonstrate?",
        options: [
          "The fundamental niche of *Chthamalus* is narrower than its realized niche on exposed shores",
          "Abiotic wave action strictly prevents *Chthamalus* larvae from settling in the lower intertidal zone",
          "Interspecific competition compresses *Chthamalus* from a broad fundamental niche into a smaller realized niche",
          "Competitive exclusion eliminates *Semibalanus* whenever *Chthamalus* colonizes upper rocky ledges",
        ],
        answerIndex: 2,
        explanation:
          "*Chthamalus* is physiologically able to survive down to low tide (broad fundamental niche), but faster-growing *Semibalanus* crowds it off the lower rock, restricting *Chthamalus* to a narrower upper-shore realized niche.",
        hints: [
          "Is the realized niche larger or smaller than the fundamental niche?",
          "Did removing a competitor change an abiotic factor or a biotic interaction?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question: "What primarily drives airflow out of human lungs during **quiet resting expiration**?",
        options: [
          "Active contraction of internal intercostal and abdominal muscles pulling the ribcage inward",
          "Contraction of smooth skeletal muscle fibres embedded inside the alveolar walls squeezing air out",
          "Contraction of the diaphragm upward while external intercostals pull the ribcage downward",
          "Relaxation of the diaphragm and external intercostals paired with passive elastic recoil of the lungs",
        ],
        answerIndex: 3,
        explanation:
          "During quiet resting expiration, the diaphragm relaxes and domes upward while the external intercostals relax; passive elastic recoil of lung and thoracic tissue reduces thoracic volume so alveolar pressure rises slightly above atmospheric pressure. A common trap is claiming internal intercostals and abdominals contract during quiet breathing—those muscles are recruited only during forced expiration.",
        hints: [
          "Distinguish passive quiet exhalation at rest from active forced exhalation during exercise or coughing.",
          "Lungs contain no skeletal muscle; elastic recoil restores resting thoracic volume once inspiratory muscles relax.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "An adult has a vital capacity of {{4.50 dm^3}} and a residual volume of {{1.25 dm^3}}. Why can a simple spirometer directly measure the {{4.50 dm^3}} vital capacity but not the {{5.75 dm^3}} total lung capacity?",
        options: [
          "Residual air diffuses instantaneously into pulmonary capillaries before exhalation begins",
          "Residual volume remains permanently trapped in the alveoli and cannot be exhaled into the spirometer",
          "Spirometers only record inspiratory reserve volume and ignore tidal and expiratory reserve air",
          "Internal intercostals cannot contract strongly enough to move air when vital capacity exceeds 4.0 dm³",
        ],
        answerIndex: 1,
        explanation:
          "A simple spirometer only tracks air volumes that physically move in and out of the mouth. Because residual volume (~1.25 dm³) stays trapped inside the alveoli to prevent complete lung collapse, it cannot be exhaled into the mouthpiece. Students often mistakenly think spirometers measure total lung capacity by simply exhaling harder, forgetting that residual volume is never expelled.",
        hints: [
          "A spirometer measures air displaced through the mouthpiece during breathing.",
          "Think about why alveoli never completely empty even after a maximal forced exhalation.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question: "How do **spiral lignin thickenings** and **bordered pits** specifically adapt dead xylem vessels for water transport?",
        options: [
          "Lignin resists inward vessel collapse under negative tension while pits permit lateral water movement",
          "Lignin actively pumps mineral ions upward while pits allow companion cells to load dissolved sucrose",
          "Lignin traps water vapour inside leaf air spaces while pits open and close like stomatal guard cells",
          "Lignin stores osmotic starch reserves while pits generate positive hydrostatic pressure at leaf tips",
        ],
        answerIndex: 0,
        explanation:
          "Transpiration pull creates strong negative pressure (tension) inside hollow dead xylem tubes; tough lignin rings or spirals reinforce the walls against inward implosion, while unlignified pits allow water to move laterally between adjacent vessels (e.g. bypassing an air blockage). A common student trap is confusing xylem pits with phloem plasmodesmata or thinking xylem uses active ATP-driven pumping.",
        hints: [
          "What would happen to a thin-walled drinking straw under strong negative suction if its walls were not reinforced?",
          "Remember that mature xylem vessels are dead and transport water passively.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question: "How does **CAM photosynthesis** help desert cacti and succulents conserve water compared with typical temperate plants?",
        options: [
          "They keep stomata permanently sealed day and night and absorb atmospheric CO₂ through root hairs",
          "They open stomata only at midday when solar irradiance maximizes both transpiration and malate breakdown",
          "They replace water with liquid organic malate inside xylem vessels to halt evaporation from stems",
          "They open stomata during cool humid nights to fix CO₂ as malate and close stomata under daytime heat",
        ],
        answerIndex: 3,
        explanation:
          "CAM xerophytes temporally separate gas exchange from light-dependent reactions: opening stomata at night when air is cooler and more humid drastically lowers the transpiration water-loss gradient while fixing CO₂ into stored malate, then shutting stomata during scorching daytime hours. A common misconception is assuming CAM plants never open stomata or absorb CO₂ through roots.",
        hints: [
          "Compare desert air temperature and relative humidity at midnight versus midday.",
          "Recall how CAM succulents store nighttime CO₂ chemically until sunlight returns for the Calvin cycle.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "In a **temperate deciduous forest** (moderate temperatures, 750–1500 mm seasonal rainfall), why do broadleaf trees shed their leaves each autumn?",
        options: [
          "To eliminate chlorophyll permanently so roots can switch to saprotrophic fungal digestion in winter",
          "To increase winter transpiration rates and prevent freezing water from pooling inside woody bark",
          "To reduce winter water loss and frost damage when frozen soil limits water uptake through roots",
          "To expose conical waxy needles underneath that shed heavy snow loads during polar darkness",
        ],
        answerIndex: 2,
        explanation:
          "In seasonal temperate climates, freezing winter temperatures lock soil moisture as ice and damage delicate broad leaves. Shedding leaves in autumn shuts down winter transpiration and avoids frost injury until spring warmth returns. Students often confuse temperate deciduous broadleaf adaptations with boreal taiga conifers, which instead retain waxy evergreen needles on conical canopies.",
        hints: [
          "Think about the water-balance risk of keeping large thin leaves when winter soil freezes solid.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M2 — SL & HL Mixed Paper 1A (15 MCQs)
  // Planned answerIndex: [1, 3, 0, 2, 1, 3, 2, 0, 3, 1, 2, 0, 1, 2, 3]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m2",
    title: "Paper 1A · SL & HL Mixed — Bohr Shift, Cardiac Cycle, Sarcomeres & Ecology",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question: "Why is the oxygen dissociation curve of adult haemoglobin (HbA) **sigmoidal** rather than hyperbolic?",
        options: [
          "Each haemoglobin polypeptide contains only one haem group that binds oxygen independently",
          "Binding the first O₂ triggers a conformational shift increasing the affinity of remaining subunits",
          "High plasma carbonic anhydrase concentrations inhibit oxygen binding until pO₂ exceeds 10 kPa",
          "Adult haemoglobin permanently denatures below 4 kPa, dumping all four O₂ molecules simultaneously",
        ],
        answerIndex: 1,
        explanation:
          "Haemoglobin is a tetramer displaying positive cooperativity: binding the first O₂ changes its quaternary conformation so the second and third O₂ molecules bind much more readily, producing an S-shaped (sigmoidal) dissociation curve. Monomeric myoglobin gives a hyperbolic curve.",
        hints: [
          "How many haem groups does one haemoglobin molecule possess, and do they act independently?",
          "Contrast cooperative tetrameric haemoglobin with monomeric myoglobin.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question: "How does a steep rise in blood {{CO_2}} inside vigorously contracting leg muscles alter the oxygen dissociation curve of adult haemoglobin?",
        options: [
          "It shifts the curve to the left, increasing haemoglobin O₂ affinity to conserve arterial reserves",
          "It turns the sigmoidal curve into a straight line by blocking erythrocyte carbonic anhydrase",
          "It shifts the curve upward beyond 100% saturation so each haem group carries two O₂ molecules",
          "It shifts the curve to the right, lowering O₂ affinity so more O₂ dissociates at the same tissue pO₂",
        ],
        answerIndex: 3,
        explanation:
          "Elevated CO₂ reacts with water via carbonic anhydrase to generate H⁺ ions (lowering pH). Protonation of haemoglobin induces the **Bohr shift** to the right—lowering O₂ affinity and unloading more oxygen into respiring muscle at the same pO₂.",
        hints: [
          "Remember 'CADET faces RIGHT' (CO₂, Acid/H⁺, Exercise, Temperature).",
          "Does a lower affinity at tissue pO₂ release more or less oxygen to cells?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question: "Which pressure event immediately causes the **second heart sound (S2, 'dub')** on a left-heart cardiac cycle trace?",
        options: [
          "Left ventricular pressure falls below aortic pressure, slamming the aortic semilunar valve shut",
          "Left ventricular pressure rises above left atrial pressure, snapping the bicuspid AV valve shut",
          "Left atrial systole pushes blood through open semilunar valves into the relaxed aorta",
          "Aortic pressure drops below left atrial pressure, forcing both AV valves to open simultaneously",
        ],
        answerIndex: 0,
        explanation:
          "At the onset of ventricular diastole, left ventricular pressure drops below aortic pressure. Blood momentarily begins to flow backward, snapping the semilunar valves shut to produce the second heart sound (S2, 'dub') and the aortic dicrotic notch.",
        hints: [
          "Match S1 ('lub') and S2 ('dub') to AV valves versus semilunar valves.",
          "Valves close passively the instant downstream pressure exceeds upstream pressure.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "During brisk cycling, one complete cardiac cycle lasts {{0.60 s}} and left-ventricular stroke volume is {{80 cm^3}}. What is the cyclist's cardiac output?",
        options: [
          "{{4.8 dm^3 min^(-1)}}",
          "{{6.4 dm^3 min^(-1)}}",
          "{{8.0 dm^3 min^(-1)}}",
          "{{13.3 dm^3 min^(-1)}}",
        ],
        answerIndex: 2,
        explanation:
          "Heart rate = 60 / 0.60 = 100 beats min⁻¹. Cardiac output = HR × SV = 100 × 80 = 8000 cm³ min⁻¹. Dividing by 1000 converts to 8.0 dm³ min⁻¹. Multiplying 60 × 0.60 × 80 gives a false value.",
        hints: [
          "First find heart rate in beats per minute using {{HR = 60 / T}}.",
          "Then multiply HR × SV and convert {{cm^3}} to {{dm^3}} by dividing by 1000.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "In the Münch pressure-flow model of phloem translocation, what directly builds the high hydrostatic pressure inside sieve tubes at a leaf source?",
        options: [
          "Evaporation of water through sieve-plate pores creating strong negative tension along the stem",
          "Active sucrose loading lowers sieve-tube water potential, drawing water in by osmosis from xylem",
          "Contraction of muscular companion cells squeezing sucrose solution downward through plasmodesmata",
          "Conversion of insoluble starch into glucose inside xylem tracheids pushing fluid into phloem",
        ],
        answerIndex: 1,
        explanation:
          "Companion cells use ATP to actively load sucrose into sieve tube elements at the source. High solute concentration makes sieve-tube water potential strongly negative, so water flows in osmotically from nearby xylem, building high positive hydrostatic pressure.",
        hints: [
          "Is phloem pressure positive (pushing) or negative (pulling)?",
          "Trace the link: active sucrose loading → solute concentration ↑ → water potential ↓ → osmosis.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question: "What is the exact sequence of molecular events triggered immediately after {{Ca^(2+)}} ions are released from the sarcoplasmic reticulum?",
        options: [
          "Ca²⁺ binds myosin heads → ATP detaches actin → tropomyosin binds Z-lines → H-zone widens",
          "Ca²⁺ binds actin directly → troponin hydrolyses ATP → myosin filaments shorten → power stroke occurs",
          "Ca²⁺ binds tropomyosin → titin contracts actively → Z-lines move apart → cross-bridges break",
          "Ca²⁺ binds troponin → tropomyosin shifts off actin binding sites → cocked myosin heads form cross-bridges",
        ],
        answerIndex: 3,
        explanation:
          "Ca²⁺ ions bind specifically to **troponin**, causing a conformational change that moves the filamentous **tropomyosin** away from the myosin-binding sites on actin so pre-energized myosin heads can attach and form cross-bridges.",
        hints: [
          "Which regulatory protein is the Ca²⁺ sensor, and which protein physically blocks actin's binding sites?",
          "Once tropomyosin shifts aside, pre-cocked myosin heads can immediately bind actin.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question: "Which statement accurately describes the direct roles of **ATP** during one cross-bridge cycle in skeletal muscle?",
        options: [
          "ATP binding triggers the power stroke while ATP hydrolysis releases Ca²⁺ from troponin",
          "ATP binding forms the cross-bridge while ADP phosphorylation shortens the thick myosin rod",
          "ATP binding detaches myosin from actin while ATP hydrolysis re-cocks the myosin head",
          "ATP hydrolysis detaches tropomyosin from actin while ATP binding pulls Z-lines together",
        ],
        answerIndex: 2,
        explanation:
          "Binding of a new ATP molecule to myosin breaks the cross-bridge (detachment from actin). Myosin ATPase then hydrolyses ATP to ADP + Pᵢ, using the released energy to re-cock the myosin head into its high-energy position ready for the next attachment.",
        hints: [
          "Remember rigor mortis: when a muscle runs out of ATP, do myosin heads fail to attach or fail to detach?",
          "Distinguish ATP *binding* from ATP *hydrolysis*.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "State",
        guideRef: "muscle-motility-hl",
        question: "Which structural protein tethers thick myosin filaments to the Z-lines, preventing sarcomere over-stretching and providing elastic recoil?",
        options: [
          "Titin",
          "Tropomyosin",
          "Troponin",
          "Collagen",
        ],
        answerIndex: 0,
        explanation:
          "Titin is a giant spring-like protein linking myosin thick filaments directly to Z-discs, maintaining central alignment of the A-band and preventing mechanical over-extension. Tropomyosin and troponin regulate actin binding; collagen forms extracellular tendons/ligaments.",
        hints: [
          "Think of the giant elastic 'molecular spring' spanning from Z-line to myosin inside every sarcomere.",
          "Eliminate regulatory actin proteins (troponin/tropomyosin) and extracellular matrix collagen.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "muscle-motility-hl",
        question:
          "A relaxed sarcomere measures {{2.40 μm}} between Z-lines, with an A-band of {{1.60 μm}} and an H-zone of {{0.50 μm}}. When the sarcomere contracts to {{2.00 μm}}, what are the new widths of the **A-band** and **H-zone**?",
        options: [
          "A-band = {{1.20 μm}}; H-zone = {{0.10 μm}}",
          "A-band = {{1.60 μm}}; H-zone = {{0.30 μm}}",
          "A-band = {{1.20 μm}}; H-zone = {{0.50 μm}}",
          "A-band = {{1.60 μm}}; H-zone = {{0.10 μm}}",
        ],
        answerIndex: 3,
        explanation:
          "The sarcomere shortens by 2.40 − 2.00 = 0.40 μm (0.20 μm sliding inward from each Z-line). The A-band equals myosin length and stays constant at 1.60 μm, whereas the H-zone narrows from both sides by the full 0.40 μm: 0.50 − 0.40 = 0.10 μm.",
        hints: [
          "Does the A-band ever shorten during contraction?",
          "Both thin-filament tips advance inward toward the M-line, so the H-zone narrows by the FULL sarcomere shortening ΔL.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question: "Why does the spongy mesophyll of a dicot leaf contain extensive interconnected air spaces beneath the palisade layer?",
        options: [
          "To store liquid xylem sap under positive pressure for nighttime root transport",
          "To allow rapid gas-phase diffusion of CO₂ and O₂ across a large moist cell surface area",
          "To shade palisade chloroplasts from excess ultraviolet radiation during midday sun",
          "To trap hydrophobic waxy lipids that block water evaporation from lower stomata",
        ],
        answerIndex: 1,
        explanation:
          "Gases diffuse ~10 000 times faster in air than in water. Spongy mesophyll air spaces allow CO₂ entering through stomata to diffuse rapidly throughout the leaf to reach moist cell walls with a huge cumulative surface area for dissolution.",
        hints: [
          "Compare diffusion speed in air versus liquid water, and apply Fick's gas-exchange principles.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adaptation-biomes-niches",
        question: "Which combination of dental features best indicates a fossil mammal was an **obligate carnivore** rather than a grazing herbivore?",
        options: [
          "Wide flat ridged molars, a pronounced diastema gap, and chisel-like continuously growing incisors",
          "Small blunt canines, rounded bunodont molars, and a shortened jaw adapted for mixed seeds and tubers",
          "Long pointed canines for seizing prey and sharp blade-like carnassials that shear flesh past each other",
          "Complete absence of incisors paired with broad horny pads for stripping fibrous woody bark",
        ],
        answerIndex: 2,
        explanation:
          "Carnivores possess long pointed canines for gripping/killing prey and scissor-like carnassial cheek teeth for slicing meat and tendons. Broad flat molars and a diastema are hallmarks of grazing herbivores; bunodont generalized teeth typify omnivores.",
        hints: [
          "Match tooth shape to mechanical function: shearing meat versus grinding tough cellulose cell walls.",
          "Carnivores rely on pointed canines and scissor-like carnassials rather than flat ridged grinders.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question: "American desert cacti (*Cactaceae*) and African desert spurges (*Euphorbiaceae*) are distantly related yet both have leafless succulent stems and sharp spines. What evolutionary process explains this?",
        options: [
          "Convergent evolution driven by similar arid abiotic selection pressures in separate hot-desert biomes",
          "Divergent adaptive radiation from a single recent succulent ancestor dispersed across the Atlantic",
          "Competitive exclusion forcing both plant families into identical nocturnal photosynthetic niches",
          "Horizontal gene transfer of cactus spine genes into African euphorbs via shared desert pollinators",
        ],
        answerIndex: 0,
        explanation:
          "When unrelated lineages inhabit the same biome type on different continents, identical abiotic selection pressures (extreme aridity, intense sunlight, herbivory) select for analogous adaptations—**convergent evolution**.",
        hints: [
          "Are shared adaptations in unrelated lineages homologous or analogous?",
          "Connect identical biome climates on separate continents to the matching evolutionary term.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question: "Why are reef-building scleractinian corals strictly restricted to shallow, clear, warm, alkaline tropical waters?",
        options: [
          "Deep cold waters contain too much dissolved oxygen, poisoning coral polyp mitochondria",
          "Mutualistic zooxanthellae require bright light for photosynthesis and alkaline pH aids CaCO₃ deposition",
          "High turbidity provides essential nitrogen that slows skeletal aragonite formation in warm seas",
          "Freshwater river mouths supply lower salinity required to prevent osmotic lysis of coral skeletons",
        ],
        answerIndex: 1,
        explanation:
          "Reef-building corals rely on intracellular photosynthetic zooxanthellae (*Symbiodinium*), requiring clear shallow water for light penetration and warm temperatures (20–28 °C), while alkaline seawater (~pH 8.1–8.4) supplies carbonate ions needed to precipitate CaCO₃ skeletons.",
        hints: [
          "Consider both the photosynthetic symbiont inside coral tissue and the chemistry of calcium carbonate skeletons.",
          "Turbid water blocks sunlight for zooxanthellae, and low pH inhibits CaCO₃ aragonite precipitation.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adaptation-biomes-niches",
        question:
          "Five closely related species of insect-eating warblers coexist indefinitely in the same spruce forest without competitive exclusion. Which ecological mechanism most likely enables their coexistence?",
        options: [
          "All five warblers expand their fundamental niches until their diets overlap completely",
          "All five warblers switch from holozoic insectivory to saprotrophic fungal digestion in winter",
          "Resource partitioning, with each species foraging for insects at distinct heights and branch zones",
          "Abiotic temperature limits freeze out all five species equally every spring during nesting",
        ],
        answerIndex: 2,
        explanation:
          "As demonstrated in MacArthur's classic warbler study, species avoid competitive exclusion by **resource partitioning** (niche differentiation)—feeding in different microhabitats (outer needles vs inner twigs vs upper crown) so their realized niches do not fully overlap.",
        hints: [
          "Recall Gause's competitive exclusion principle: what is the alternative to local extinction?",
          "When species divide microhabitats or feeding heights, their realized niches stop overlapping completely.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question: "Which blood vessels carry **oxygenated blood** in a healthy adult human?",
        options: [
          "Pulmonary artery and superior vena cava",
          "Right coronary vein and hepatic portal vein",
          "Pulmonary artery and renal vein",
          "Pulmonary vein and systemic aorta",
        ],
        answerIndex: 3,
        explanation:
          "The pulmonary vein returns freshly oxygenated blood from the lungs to the left atrium, and the aorta distributes oxygenated blood from the left ventricle to the body. The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
        hints: [
          "Remember: 'artery' means away from the heart and 'vein' means toward the heart—check the pulmonary circuit carefully!",
          "Blood leaving the lungs toward the left atrium is oxygenated; blood pumped from the left ventricle into the body is also oxygenated.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Although the mammalian left and right ventricles eject the exact same stroke volume per beat, why is the myocardium of the **left ventricle** much thicker than that of the **right ventricle**?",
        options: [
          "The left ventricle generates high pressure for the long systemic circuit while the right keeps lung pressure low",
          "The left ventricle must pump a larger volume of oxygenated blood each beat than the right ventricle receives",
          "The right ventricle lacks semilunar valves and therefore relies on gravity rather than muscular contraction",
          "The left ventricle pumps directly through gill-like pulmonary capillaries that create extreme fluid resistance",
        ],
        answerIndex: 0,
        explanation:
          "Both ventricles eject identical stroke volumes per beat, but the left ventricle must generate high systolic pressure (~16 kPa) to overcome the resistance of the entire systemic body, whereas the thinner right ventricle generates lower pressure to perfuse nearby lung capillaries without forcing fluid into delicate alveoli (oedema). A frequent student trap is claiming the left ventricle pumps a larger blood volume per beat.",
        hints: [
          "Compare the distance and vascular resistance of the systemic circuit versus the pulmonary circuit.",
          "What would happen to thin alveolar walls if right-ventricular pumping pressure were as high as aortic pressure?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question: "Which intracellular biochemical pathway inside red blood cells directly triggers the **Bohr shift** in active tissues?",
        options: [
          "Myosin ATPase hydrolyses plasma ATP, raising blood pH and stabilizing high-affinity oxyhaemoglobin",
          "Haemoglobin oxidizes central Fe²⁺ ions to Fe³⁺, blocking carbon dioxide entry into capillary plasma",
          "Carbonic anhydrase converts CO₂ and water to H₂CO₃, releasing H⁺ ions that bind haemoglobin and lower O₂ affinity",
          "Pulmonary surfactant diffuses into erythrocytes and splits bicarbonate ions back into dissolved oxygen gas",
        ],
        answerIndex: 2,
        explanation:
          "Inside red blood cells, carbonic anhydrase rapidly catalyses CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻. Excess H⁺ ions bind to histidine side chains on haemoglobin, stabilizing its low-affinity conformation and shifting the dissociation curve rightward so more O₂ unloads. A common misconception is thinking CO₂ raises blood pH or increases haemoglobin's oxygen affinity.",
        hints: [
          "Recall the enzyme inside erythrocytes that speeds the reaction between CO₂ and water.",
          "Track how H⁺ ions affect blood pH and haemoglobin's quaternary conformation.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "Why do vascular plants translocate carbohydrates long-distance through phloem primarily as **sucrose** rather than **glucose**?",
        options: [
          "Sucrose is a tiny insoluble polymer that precipitates immediately without altering sieve-tube water potential",
          "Sucrose is a non-reducing disaccharide that stays metabolically inert in transit while building high osmotic pressure",
          "Glucose cannot dissolve in aqueous phloem sap and permanently blocks perforated sieve-plate pores",
          "Sucrose diffuses passively out of companion cells without needing ATP-driven proton pumps at leaf sources",
        ],
        answerIndex: 1,
        explanation:
          "Unlike reactive reducing glucose—which would readily enter respiration or react along the stem—sucrose is a chemically non-reducing disaccharide that travels inertly in solution. Sieve tubes can safely concentrate sucrose above 0.5 mol dm⁻³ to build strong osmotic pressure gradients. A common trap is thinking sucrose is insoluble like starch or enters sieve tubes passively without ATP.",
        hints: [
          "Compare the chemical reactivity of reducing monosaccharide glucose against non-reducing disaccharide sucrose.",
          "Phloem mass flow still requires a soluble sugar to lower water potential sharply at the source.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question: "What is the primary physiological role of **T-tubules** inside a striated skeletal muscle fibre?",
        options: [
          "Conducting sarcolemmal action potentials deep into the fibre to trigger synchronized SR Ca²⁺ release",
          "Storing extracellular acetylcholine vesicles that directly bind troponin along actin thin filaments",
          "Anchoring thick myosin filaments centrally between Z-lines to supply passive elastic recoil on stretch",
          "Pumping lactic acid out of mitochondria so cross-bridges can detach without binding fresh ATP molecules",
        ],
        answerIndex: 0,
        explanation:
          "T-tubules are deep invaginations of the sarcolemma (plasma membrane) that conduct electrical depolarization rapidly into the interior of large muscle fibres, activating adjacent sarcoplasmic reticulum channels to release Ca²⁺ simultaneously across all myofibrils. Students often confuse T-tubules with titin (the elastic myosin tether) or think T-tubules themselves store calcium rather than the sarcoplasmic reticulum.",
        hints: [
          "Muscle fibres are wide cylinders packed with myofibrils—how does an electrical signal on the outer membrane reach inner myofibrils instantly?",
          "Keep T-tubules (membrane invaginations) distinct from the sarcoplasmic reticulum (Ca²⁺ store) and titin (myosin tether).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "adaptation-biomes-niches",
        question:
          "In Gause's laboratory cultures fed an identical bacterial suspension, *Paramecium aurelia* and *P. caudatum* each reach stable populations alone, yet in mixed culture *P. caudatum* declines to zero. Which ecological principle does this illustrate?",
        options: [
          "Convergent evolution driving unrelated protists toward identical morphological adaptations",
          "Abiotic intolerance killing *P. caudatum* because oxygen disappears in mixed bacterial flasks",
          "Resource partitioning enabling both species to divide distinct zones inside the same flask",
          "Competitive exclusion preventing two species with identical niches from coexisting indefinitely",
        ],
        answerIndex: 3,
        explanation:
          "Because both *Paramecium* species competed for the exact same food resource in a uniform flask without microhabitats to divide, faster-reproducing *P. aurelia* outcompeted and eliminated *P. caudatum*—illustrating Gause's competitive exclusion principle. A common trap is picking resource partitioning, which only allows coexistence when species diverge in habitat zone, diet, or feeding time.",
        hints: [
          "Did the two species coexist peacefully in the mixed flask, or was one driven to local extinction?",
          "Link identical niches + uniform resources to Gause's classic ecological principle.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "How do **continuous ventilation** and **dense pulmonary capillary blood flow** cooperate to maintain rapid gas exchange across mammalian alveoli?",
        options: [
          "Together they constantly renew alveolar air and sweep away oxygenated blood, sustaining steep O₂ and CO₂ concentration gradients",
          "Together they thicken the type I pneumocyte barrier so dissolved gases diffuse more slowly into red blood cells",
          "Together they evaporate all moisture from the alveolar surface so dry oxygen gas crosses phospholipid bilayers directly",
          "Together they actively pump oxygen and carbon dioxide across epithelial membranes using ATP-driven transport pumps",
        ],
        answerIndex: 0,
        hints: [
          "Recall the four physical variables of Fick's diffusion principles for gas-exchange organs.",
          "Think about what would happen to the concentration gradient across an alveolus if blood stopped flowing or breathing paused.",
        ],
        explanation:
          "Gas exchange across alveoli is strictly **passive diffusion**, whose rate depends on a **steep concentration gradient**. Continuous **ventilation** brings fresh {{O_2}}-rich, low-{{CO_2}} air into the alveoli, while dense capillary blood flow carries oxygenated blood away and delivers {{CO_2}}-rich venous blood — keeping gradients steep without spending ATP on active gas pumps.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "A resting spirometer recording shows a student completing **5 breaths in 20 seconds** with an average tidal volume of **{{0.48 dm^3}}**. What is the student's **pulmonary ventilation rate** in {{dm^3 min^(-1)}}?",
        options: [
          "2.4 dm³ min⁻¹",
          "7.2 dm³ min⁻¹",
          "9.6 dm³ min⁻¹",
          "14.4 dm³ min⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "First convert the breathing count in 20 seconds into breathing frequency per minute (60 s ÷ 20 s = 3).",
          "Multiply the breathing frequency (breaths min⁻¹) by the tidal volume (0.48 dm³).",
        ],
        explanation:
          "Breathing frequency per minute is {{f = 5 * (60 / 20) = 15}} breaths min⁻¹. Pulmonary ventilation rate {{V_E = V_T * f = 0.48 * 15 = 7.2}} {{dm^3 min^(-1)}}. Forgetting to convert 20 seconds to 1 minute yields the common slip {{5 * 0.48 = 2.4}} {{dm^3}}, while doubling instead of tripling yields 4.8 {{dm^3 min^(-1)}} and treating the 20 seconds as 20 breaths per minute yields 9.6 {{dm^3 min^(-1)}}.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "How does **forced expiration** (such as forcefully inflating a balloon) differ mechanically from **quiet resting expiration** in humans?",
        options: [
          "Forced expiration contracts the diaphragm and external intercostals, whereas quiet expiration contracts abdominal muscles",
          "Forced expiration enlarges thoracic volume to lower alveolar pressure, whereas quiet expiration shrinks thoracic volume",
          "Forced expiration actively contracts internal intercostals and abdominal muscles, whereas quiet expiration relies on passive elastic recoil",
          "Forced expiration empties the residual volume completely, whereas quiet expiration leaves vital capacity inside the lungs",
        ],
        answerIndex: 2,
        hints: [
          "Check which muscles actively contract during quiet exhalation (none — it is passive!) versus during forceful exhalation.",
          "Remember that residual volume can never be fully expelled even during maximal forced expiration.",
        ],
        explanation:
          "During **quiet resting expiration**, the diaphragm and external intercostals simply relax and passive elastic recoil of the lungs and ribcage reduces thoracic volume. During **forced expiration**, the **internal intercostal muscles** pull the ribcage sharply down and in while **abdominal muscles** push viscera upward against the relaxed diaphragm to expel expiratory reserve air.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Most terrestrial dicotyledonous leaves possess a thick **waxy cuticle** over their sunlit upper epidermis and locate the vast majority of their **stomata** on the shaded lower epidermis. What adaptive balance does this leaf architecture achieve?",
        options: [
          "It blocks all sunlight from reaching the palisade mesophyll while allowing rainwater to drain directly into xylem vessels",
          "It traps carbon dioxide inside the waxy cuticle so guard cells never need to open during daylight hours",
          "It prevents oxygen from leaving the spongy mesophyll so leaf cells switch exclusively to anaerobic fermentation",
          "It limits uncontrolled water evaporation from the warm upper surface while permitting regulated CO₂ uptake from the cooler lower surface",
        ],
        answerIndex: 3,
        hints: [
          "Recall the constant physiological trade-off leaves face between absorbing CO₂ for photosynthesis and losing water vapour by transpiration.",
          "Compare temperature and wind exposure on the top sunlit surface of a leaf versus its shaded underside.",
        ],
        explanation:
          "A hydrophobic **waxy cuticle** waterproofs the sunlit upper epidermis against cuticular evaporation, while placing **stomata** predominantly on the cooler, shaded lower epidermis lets the leaf absorb **{{CO_2}}** for photosynthesis while minimizing excessive water loss through transpiration.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "transport-circulation-plants",
        question:
          "How are the structural features of mammalian **veins** specifically adapted to return low-pressure blood (~1–2 kPa) back toward the heart?",
        options: [
          "A wide lumen lowers flow resistance, thin walls allow compression by skeletal muscles, and pocket valves prevent backflow",
          "A very narrow lumen raises hydrostatic pressure while thick elastic fibres recoil rhythmically after each heart contraction",
          "A single-cell fenestrated endothelium permits rapid filtration while lacking any outer fibrous connective tissue layer",
          "Thick rings of waterproof lignin reinforce the vessel walls so veins never collapse under high negative tension",
        ],
        answerIndex: 0,
        hints: [
          "Compare lumen width, wall thickness, and presence of valves across arteries, capillaries, and veins.",
          "Think about how blood travels upward from your legs back to your chest when venous pressure is very low.",
        ],
        explanation:
          "Because blood enters **veins** at very low pressure (~1–2 kPa), their **wide lumen** reduces frictional resistance, their **thin smooth-muscle/elastic walls** let surrounding skeletal muscles squeeze blood forward, and **semilunar (pocket) valves** snap shut to prevent retrograde backflow. Narrow lumens with thick elastic walls are artery features.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Which pair of structural characteristics makes **capillaries** uniquely suited for rapid exchange of respiratory gases, glucose, and metabolic wastes with surrounding tissue cells?",
        options: [
          "A thick muscular tunica media to propel blood at high speed and one-way pocket valves to stop diffusion backwards",
          "Impermeable suberized walls to stop water loss and wide central lumens allowing five red blood cells to travel abreast",
          "A one-cell-thick endothelium minimizing diffusion distance and tiny fenestrations permitting fluid and small-solute passage",
          "A double smooth-muscle coat preventing white blood cells from leaving and heavy elastic lamellae absorbing systolic surges",
        ],
        answerIndex: 2,
        hints: [
          "Recall how thick a capillary wall is compared with an artery or vein wall.",
          "Think about the microscopic pores (fenestrations) found in capillary endothelium and how wall thickness governs diffusion speed.",
        ],
        explanation:
          "**Capillaries** have walls just **one endothelial cell thick** (plus a thin basement membrane) to minimize diffusion distance, a narrow ~7–8 μm lumen that slows erythrocytes in single file, and **fenestrations (pores)** that allow water and dissolved nutrients to move freely between blood and tissues.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "transport-circulation-plants",
        question:
          "During transpiration in a tall woody tree, what distinct physical roles do **cohesion** and **adhesion** play inside the **xylem vessels**?",
        options: [
          "Cohesion pumps water actively upward using root ATP, whereas adhesion opens leaf stomata during daylight",
          "Cohesion links adjacent water molecules by hydrogen bonds into a continuous tension column, whereas adhesion binds water to hydrophilic xylem walls",
          "Cohesion bonds water molecules tightly to waxy cuticles, whereas adhesion pulls sucrose downward from leaves to storage roots",
          "Cohesion breaks hydrogen bonds to vaporize water inside roots, whereas adhesion pushes air bubbles down toward the soil",
        ],
        answerIndex: 1,
        hints: [
          "Remember: 'co-' means together (water to water), while 'ad-' means clinging to a different surface (water to polar cell walls).",
          "Recall that xylem transport is completely passive and relies on intermolecular hydrogen bonding.",
        ],
        explanation:
          "Inside xylem vessels, **cohesion** (hydrogen bonds between neighbouring water molecules) prevents the water column from snapping under negative tension, while **adhesion** (hydrogen bonds between polar water molecules and hydrophilic cellulose in xylem walls) helps support the vertical water column against gravity.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q28",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "A leafy shoot is mounted in a bubble potometer whose glass capillary tube has an internal radius of **{{r = 0.50 mm}}**. Over **12 minutes** in a breezy room, the air bubble travels **48 mm**. Using {{pi = 3.14}}, what is the shoot's **rate of water uptake** in {{mm^3 min^(-1)}}?",
        options: [
          "0.79 mm³ min⁻¹",
          "6.28 mm³ min⁻¹",
          "12.56 mm³ min⁻¹",
          "3.14 mm³ min⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "First find the cross-sectional area of the circular capillary tube: A = πr² = 3.14 × (0.50)².",
          "Multiply the cross-sectional area by the distance travelled (48 mm) to get total volume absorbed in mm³.",
          "Divide the total volume by the elapsed time (12 minutes).",
        ],
        explanation:
          "Capillary cross-sectional area {{A = 3.14 * 0.50^2 = 0.785}} {{mm^2}}. Total volume taken up in 12 min = {{0.785 * 48 = 37.68}} {{mm^3}}. Rate of water uptake = {{37.68 / 12 = 3.14}} {{mm^3 min^(-1)}}. Using {{r}} instead of {{r^2}} doubles the answer to 6.28 {{mm^3 min^(-1)}}, while using diameter (1.0 mm) as radius quadruples it to 12.56 {{mm^3 min^(-1)}}.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "Trees in **tropical rainforests** (hot 25–30 °C, >2000 mm annual rainfall) commonly exhibit **drip-tip leaves**, wide **shallow buttress roots**, and numerous **epiphytes** perched high on branches. How do these three features adapt plants to this biome?",
        options: [
          "Drip tips store liquid water during dry winters, buttress roots penetrate permafrost, and epiphytes parasitize xylem sap",
          "Drip tips shed heavy rainwater to deter fungi and preserve gas exchange, buttress roots anchor trees in shallow wet soil, and epiphytes access upper-canopy light",
          "Drip tips trap insulating snow layers, buttress roots excrete excess marine salt, and epiphytes open stomata only at night",
          "Drip tips prevent fire damage, buttress roots drill 20 m deep for groundwater, and epiphytes photosynthesize on the dark forest floor",
        ],
        answerIndex: 1,
        hints: [
          "Match each tropical rainforest challenge — torrential daily rain, thin nutrient-leached topsoil, and dense canopy shade — to the corresponding plant structure.",
          "Note that epiphytes grow on high branches for physical support and sunlight rather than parasitizing host xylem.",
        ],
        explanation:
          "In equatorial **tropical rainforests**, pointed **drip tips** drain heavy rain off leaves quickly (preventing fungal growth and blocked stomata), wide **shallow buttress roots** stabilize tall emergent trees in shallow wet topsoils where nutrients concentrate near the surface, and **epiphytes** perch high in the canopy to reach sunlight above the shaded forest floor.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adaptation-biomes-niches",
        question:
          "Which row accurately distinguishes the nutritional niches of **saprotrophs**, **holozoic heterotrophs**, and **mixotrophs**?",
        options: [
          "Saprotrophs secrete digestive enzymes externally onto dead matter; holozoic consumers ingest and digest food internally; mixotrophs combine photosynthesis with heterotrophy",
          "Saprotrophs photosynthesize using sunlight; holozoic consumers absorb dissolved minerals only; mixotrophs digest dead wood externally with fungal hyphae",
          "Saprotrophs ingest live prey into an internal gut; holozoic consumers secrete enzymes onto fallen logs; mixotrophs cannot use light energy at all",
          "Saprotrophs require strict darkness without oxygen; holozoic consumers fix atmospheric carbon dioxide; mixotrophs feed exclusively on inorganic rocks",
        ],
        answerIndex: 0,
        hints: [
          "Anchor each term to a classic organism: fungi/decomposer bacteria (saprotroph), mammals/animals (holozoic), and *Euglena* or pitcher plants (mixotroph).",
          "Focus on whether digestion happens *outside* the body (external secretion) or *inside* a digestive tract.",
        ],
        explanation:
          "**Saprotrophs** (fungi and decomposer bacteria) secrete digestive enzymes externally onto dead organic matter and absorb the soluble breakdown products; **holozoic heterotrophs** (animals) ingest food internally before enzymatic digestion; **mixotrophs** (such as *Euglena* or carnivorous plants) utilize both autotrophic photosynthesis and heterotrophic nutrition.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "Coastal mangrove **halophytes** grow directly in saline tidal water where dissolved NaCl concentrations would kill typical land plants. Aside from vertical pneumatophores for oxygen, which pair of physiological adaptations protects mangroves from toxic salt buildup?",
        options: [
          "Shedding all leaves before high tide and absorbing pure rainwater exclusively through woody bark",
          "Replacing root cell membranes with permeable lignin tubes and converting sodium ions into starch granules",
          "Excluding most salt at root membranes via selective ultrafiltration and actively excreting excess salt through leaf salt glands",
          "Opening stomata permanently under midday sun to boil salt crystals out through transpiration pull",
        ],
        answerIndex: 2,
        hints: [
          "Think of the two defensive barriers mangroves use: blocking salt entry at the roots and removing any salt that still enters the shoot.",
          "Recall the visible white salt crystals glistening on mangrove leaves (*Avicennia*) at midday.",
        ],
        explanation:
          "Mangrove **halophytes** prevent cytosolic salt toxicity by filtering out most {{Na^+}} and {{Cl^-}} ions at root membranes via selective **ultrafiltration** and actively pumping excess absorbed salt out onto leaf surfaces through specialized **salt-excreting glands** (alongside vacuolar sequestration and high internal osmolarity).",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m2-q32",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "adaptation-biomes-niches",
        question:
          "In single-species greenhouse plots, a salt-marsh rush grows across soil moisture levels from **20% to 80%**. When a taller sedge competitor is planted alongside it, the rush persists only from **56% to 80%** soil moisture. What **percentage** of the rush's **fundamental moisture niche** is **lost** due to interspecific competition?",
        options: [
          "24%",
          "36%",
          "40%",
          "60%",
        ],
        answerIndex: 3,
        hints: [
          "Calculate the full width of the fundamental moisture niche (80% − 20% = 60 percentage points).",
          "Calculate the width of the realized niche (80% − 56% = 24 percentage points) and subtract it from 60 to find the range LOST.",
          "Express the lost width as a percentage of the fundamental width: (lost ÷ fundamental) × 100.",
        ],
        explanation:
          "Fundamental niche width = {{80 - 20 = 60}} percentage points; realized niche width = {{80 - 56 = 24}} percentage points. Range lost to competition = {{60 - 24 = 36}} percentage points. Percentage of fundamental niche lost = {{(36 / 60) * 100 = 60%}}. Computing {{(24 / 60) * 100 = 40%}} gives the percentage *retained* rather than lost.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3 — HL Extension & Data-Based Paper 1A (15 MCQs, all HL)
  // Planned answerIndex: [3, 0, 2, 0, 3, 1, 2, 0, 1, 3, 2, 3, 0, 1, 2]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m3",
    title: "Paper 1A · HL Extension & Data Analysis",
    level: "HL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "At a placental partial pressure of {{3.5 kPa}}, fetal haemoglobin (HbF) is 76% saturated while maternal adult haemoglobin (HbA) is 54% saturated. What explains this difference and its functional consequence?",
        options: [
          "HbF has a lower affinity for O₂ than HbA, causing O₂ to diffuse back into maternal uterine veins",
          "HbF contains eight haem groups per tetramer, doubling its maximal oxygen saturation above 100%",
          "Maternal carbonic anhydrase destroys HbA in the placenta so only dissolved plasma O₂ reaches the fetus",
          "HbF has a higher O₂ affinity (left-shifted curve), driving net O₂ diffusion from maternal to fetal blood",
        ],
        answerIndex: 3,
        explanation:
          "Because HbF (α₂γ₂) has higher O₂ affinity than maternal HbA (α₂β₂), its dissociation curve sits to the left: at placental pO₂ (3.5 kPa), HbA releases O₂ while HbF binds it readily, maintaining a steep diffusion gradient across the placenta.",
        hints: [
          "Higher % saturation at the same pO₂ means higher or lower affinity?",
          "Which direction must net O₂ diffusion run across the placenta?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        diagram: `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oxygen dissociation curves at pH 7.4 and pH 7.2 showing saturations at 4 kPa and 13 kPa">
  <rect x="0" y="0" width="380" height="210" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
  <line x1="48" y1="172" x2="352" y2="172" stroke="var(--ink-2)" stroke-width="1.4"/>
  <line x1="48" y1="22" x2="48" y2="172" stroke="var(--ink-2)" stroke-width="1.4"/>
  <text x="200" y="198" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">pO₂ (kPa)</text>
  <text x="15" y="100" text-anchor="middle" font-size="10.5" fill="var(--ink-2)" transform="rotate(-90 15 100)">% O₂ Sat.</text>
  <text x="42" y="28" text-anchor="end" font-size="9.5" fill="var(--ink-2)">100</text>
  <text x="42" y="100" text-anchor="end" font-size="9.5" fill="var(--ink-2)">50</text>
  <text x="42" y="175" text-anchor="end" font-size="9.5" fill="var(--ink-2)">0</text>
  <text x="134" y="185" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">4.0</text>
  <text x="328" y="185" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">13.0</text>
  <!-- pH 7.4 curve -->
  <path d="M48 172 C76 168, 96 112, 134 64 C168 34, 240 27, 344 25" fill="none" stroke="#16a34a" stroke-width="2.5"/>
  <!-- pH 7.2 curve -->
  <path d="M48 172 C90 170, 114 134, 134 100 C176 52, 244 31, 344 27" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Vertical guide at 4.0 kPa -->
  <line x1="134" y1="64" x2="134" y2="172" stroke="var(--ink-2)" stroke-width="1.2" stroke-dasharray="3,3"/>
  <circle cx="134" cy="64" r="4" fill="#16a34a"/>
  <text x="142" y="62" font-size="9.5" font-weight="700" fill="#16a34a">72% (pH 7.4)</text>
  <circle cx="134" cy="100" r="4" fill="#dc2626"/>
  <text x="142" y="104" font-size="9.5" font-weight="700" fill="#dc2626">48% (pH 7.2)</text>
  <circle cx="328" cy="25" r="4" fill="#0284c7"/>
  <text x="322" y="42" text-anchor="end" font-size="9.5" font-weight="700" fill="#0284c7">98% (Lungs)</text>
</svg>`,
        question:
          "Using the dissociation curves shown, blood leaves the lungs at 98% saturation ({{13.0 kPa}}). How many **additional percentage points** of haemoglobin's O₂ load are released in an active muscle at {{4.0 kPa}} when blood pH drops from 7.4 to 7.2?",
        options: [
          "24 percentage points (unloading rises from 26% to 50%)",
          "48 percentage points (unloading rises from 26% to 74%)",
          "26 percentage points (unloading rises from 48% to 74%)",
          "50 percentage points (unloading rises from 48% to 98%)",
        ],
        answerIndex: 0,
        explanation:
          "At pH 7.4, blood unloads 98% − 72% = 26% of its O₂ capacity. At pH 7.2 (Bohr shift), blood unloads 98% − 48% = 50% of its O₂ capacity. The additional release caused by the pH drop is 50% − 26% = 24 percentage points (= 72% − 48%).",
        hints: [
          "Unloaded % = (Lung saturation) − (Tissue saturation).",
          "Compute unloaded % at pH 7.4 and at pH 7.2, then take the difference.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question: "Why is **myoglobin** well suited as an intracellular oxygen reserve inside endurance skeletal muscle rather than as a circulatory blood transporter?",
        options: [
          "Its curve sits far to the right of adult HbA, so it cannot saturate even at 13 kPa in lung alveoli",
          "It exhibits strong Bohr shifting, releasing all bound oxygen the moment capillary pH drops to 7.35",
          "Its far-left hyperbolic curve binds O₂ tightly at normal tissue pO₂ and releases O₂ only when muscle pO₂ drops very low",
          "It contains four non-cooperative iron-free haem rings that transport CO₂ instead of O₂ through veins",
        ],
        answerIndex: 2,
        explanation:
          "Monomeric myoglobin has a single haem group and a hyperbolic dissociation curve far to the left of HbA (very high O₂ affinity). It strips O₂ from capillary haemoglobin and holds onto it until intense respiration drives intracellular muscle pO₂ close to 0.5–1 kPa—making it ideal as an emergency reserve but useless for routine blood unloading.",
        hints: [
          "Check myoglobin's position relative to HbA on an oxygen dissociation graph.",
          "If a pigment only releases O₂ below ~1 kPa, why would that be bad for routine capillary delivery but great for an emergency reserve?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transport-circulation-plants",
        diagram: `<svg viewBox="0 0 380 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left heart pressure curves labelled with intervals W, X, Y and Z across one cardiac cycle">
  <rect x="0" y="0" width="380" height="205" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
  <line x1="46" y1="168" x2="356" y2="168" stroke="var(--ink-2)" stroke-width="1.4"/>
  <line x1="46" y1="22" x2="46" y2="168" stroke="var(--ink-2)" stroke-width="1.4"/>
  <!-- Shaded phase intervals -->
  <rect x="46" y="22" width="44" height="146" fill="#e0f2fe" opacity="0.5"/>
  <rect x="90" y="22" width="34" height="146" fill="#fef3c7" opacity="0.65"/>
  <rect x="124" y="22" width="84" height="146" fill="#ffedd5" opacity="0.55"/>
  <rect x="208" y="22" width="144" height="146" fill="#dcfce7" opacity="0.45"/>
  <text x="68" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">W</text>
  <text x="107" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">X</text>
  <text x="166" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Y</text>
  <text x="280" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Z</text>
  <!-- Aorta -->
  <path d="M46 84 L124 94 C142 50, 174 44, 208 72 L214 78 L222 71 C264 78, 308 86, 352 92" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="5,3"/>
  <!-- Ventricle -->
  <path d="M46 158 L76 152 L90 156 L124 94 C142 46, 174 40, 208 72 L226 160 C272 162, 314 160, 352 158" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Atrium -->
  <path d="M46 154 Q66 138 90 154 Q152 158 224 146 Q282 154 352 154" fill="none" stroke="#0284c7" stroke-width="2"/>
  <text x="200" y="192" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Time across one cardiac cycle</text>
  <text x="16" y="96" text-anchor="middle" font-size="10" fill="var(--ink-2)" transform="rotate(-90 16 96)">Pressure</text>
</svg>`,
        question:
          "In the left-heart pressure graph, during which labelled interval are **both** the bicuspid (AV) valve and the aortic semilunar valve **closed** while ventricular pressure surges rapidly (isovolumetric contraction)?",
        options: [
          "Interval X (between AV valve closure and semilunar valve opening)",
          "Interval W (during atrial systole while blood fills the ventricle)",
          "Interval Y (while left ventricular pressure exceeds aortic pressure)",
          "Interval Z (during late ventricular diastole and passive venous filling)",
        ],
        answerIndex: 0,
        explanation:
          "At the start of interval X, ventricular pressure rises above atrial pressure and snaps the AV valve shut, yet remains below aortic pressure so the semilunar valve is still closed. Blood volume stays constant while ventricular pressure rockets upward until it crosses the aortic curve at the start of Y.",
        hints: [
          "Find where ventricular pressure has already crossed ABOVE atrial pressure, yet is still BELOW aortic pressure.",
          "Look at the steep rising vertical section of the red ventricular curve.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "At the arteriolar end of a capillary, blood hydrostatic pressure is {{4.4 kPa}} and plasma oncotic pressure is {{3.2 kPa}}. At the venular end, hydrostatic pressure falls to {{1.7 kPa}} while oncotic pressure remains {{3.2 kPa}}. What is the net fluid movement?",
        options: [
          "Net reabsorption of 1.2 kPa at the arteriolar end and net filtration of 1.5 kPa at the venular end",
          "Net filtration outward along the entire capillary length because hydrostatic pressure stays positive",
          "Zero net movement at either end because plasma proteins diffuse freely through fenestrations",
          "Net filtration outward (1.2 kPa) at the arteriolar end and net osmotic reabsorption (1.5 kPa) at the venular end",
        ],
        answerIndex: 3,
        explanation:
          "Net filtration pressure = P_hydrostatic − P_oncotic. At the arteriolar end: 4.4 − 3.2 = +1.2 kPa (net ultrafiltration out into tissue space). At the venular end: 1.7 − 3.2 = −1.5 kPa (net osmotic return into the capillary; excess ~10% drains via lymphatics).",
        hints: [
          "Hydrostatic pressure pushes fluid OUT of capillaries; oncotic pressure pulls water IN by osmosis.",
          "Subtract oncotic pressure from hydrostatic pressure at each end.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "Severe protein malnutrition lowers blood plasma albumin concentration dramatically. What physiological consequence directly follows in systemic capillary beds?",
        options: [
          "Arteriolar hydrostatic pressure drops to zero, halting tissue fluid formation completely",
          "Plasma oncotic pressure drops, reducing venular osmotic reabsorption and causing tissue oedema",
          "Lymphatic valves invert and pump red blood cells backward into interstitial spaces",
          "Plasma oncotic pressure rises sharply, dehydrating surrounding tissues and raising blood viscosity",
        ],
        answerIndex: 1,
        explanation:
          "Plasma proteins (chiefly albumin) are too large to exit capillary fenestrations and generate plasma oncotic pressure. Losing albumin lowers oncotic pressure, so excess ultrafiltrate leaves capillaries and far less returns at the venular end, accumulating as interstitial fluid (**oedema**).",
        hints: [
          "Which solute creates plasma oncotic (colloid osmotic) pressure?",
          "If oncotic pull inward weakens, does more or less fluid remain trapped in tissues?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Aphid stylets inserted into a woody stem exude sucrose-rich sap continuously for hours after the aphid's body is severed. What feature of phloem transport does this directly demonstrate?",
        options: [
          "Phloem sap moves under strong negative tension generated by leaf stomatal evaporation",
          "Phloem sieve tubes are dead hollow conduits lacking cell membranes or osmotic gradients",
          "Phloem sap flows under positive hydrostatic pressure maintained by active loading at sources",
          "Aphid salivary enzymes actively pull water out of adjacent xylem tracheids after stylet severing",
        ],
        answerIndex: 2,
        explanation:
          "Continuous outward exudation of sap from a severed stylet proves that phloem contents are under **positive hydrostatic pressure** (unlike xylem, which would suck air inward if punctured under negative tension).",
        hints: [
          "What would happen if you poked a tiny hole into a pipe under negative suction (tension) versus positive pressure?",
          "Continuous outward bleeding of sap requires higher hydrostatic pressure inside the sieve tube than outside.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "A respiratory inhibitor (cyanide) is applied locally to companion cells in a mature leaf while transpiration continues normally. Which immediate effect occurs in the plant's vascular tissues?",
        options: [
          "Phloem sucrose loading and pressure-flow translocation halt, while xylem transpiration flow continues",
          "Xylem cohesion–tension transport stops immediately, while phloem translocation speeds up passively",
          "Both xylem and phloem stop instantly because both tissues require companion-cell ATP hydrolysis",
          "Neither xylem nor phloem is affected because both depend strictly on passive diffusion down gradients",
        ],
        answerIndex: 0,
        explanation:
          "Xylem vessels are dead and move water passively via solar-powered transpiration pull, so cyanide has no immediate effect on xylem flow. Phloem loading relies on ATP-driven H⁺-ATPase pumps in living companion cells, so blocking ATP synthesis halts translocation.",
        hints: [
          "Which vascular transport mechanism requires metabolic ATP from living cells, and which is passive?",
          "Dead xylem tubes rely on solar evaporation, whereas companion-cell sucrose loading uses ATP-driven proton pumps.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "muscle-motility-hl",
        question: "Why does **rigor mortis** cause skeletal muscles to lock rigidly several hours after death?",
        options: [
          "Post-mortem ATP surges force myosin heads to detach permanently from actin binding sites",
          "Ca²⁺ leaks from the sarcoplasmic reticulum allowing cross-bridges to form, but lack of ATP prevents detachment",
          "Titin springs rapidly hydrolyse into rigid collagen cords linking opposing Z-lines permanently",
          "Excess acetylcholine stays bound to troponin so myosin filaments irreversibly shrink by half",
        ],
        answerIndex: 1,
        explanation:
          "After death, aerobic respiration ceases and ATP depletes. Ca²⁺ leaks out of the SR into the sarcoplasm, exposing actin sites so myosin heads bind—but without fresh ATP molecules to bind myosin, the cross-bridges cannot detach, locking the sarcomeres rigidly.",
        hints: [
          "Which specific step of the cross-bridge cycle requires a fresh ATP molecule to bind to myosin?",
          "Without fresh ATP, myosin heads stay locked onto actin after Ca²⁺ leaks from the sarcoplasmic reticulum.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question:
          "A toxin selectively blocks the **{{Ca^(2+)}}-ATPase pumps** in the sarcoplasmic reticulum membrane while leaving voltage-gated {{Ca^(2+)}} release channels intact. What is the immediate effect after a single motor-neuron action potential?",
        options: [
          "The muscle fibre fails to depolarize and cannot initiate any cross-bridge formation",
          "Tropomyosin permanently detaches from actin so the sarcomere stretches past its elastic limit",
          "Myosin ATPase stops hydrolysing ATP so cross-bridges break immediately without a power stroke",
          "Sarcoplasmic Ca²⁺ stays elevated, preventing tropomyosin from re-blocking actin and delaying relaxation",
        ],
        answerIndex: 3,
        explanation:
          "Muscle relaxation requires active pumping of Ca²⁺ back into the sarcoplasmic reticulum by Ca²⁺-ATPase so Ca²⁺ unbinds from troponin and tropomyosin re-covers actin's binding sites. Blocking those pumps keeps Ca²⁺ high and traps the muscle in sustained contraction.",
        hints: [
          "What must happen to cytosolic Ca²⁺ concentration for a contracted muscle fibre to relax?",
          "If Ca²⁺ remains bound to troponin, tropomyosin cannot move back to cover actin's binding sites.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "muscle-motility-hl",
        question:
          "In a relaxed sarcomere of length {{2.60 μm}}, the A-band measures {{1.60 μm}}. The sarcomere then contracts by {{0.40 μm}}. What is the new width of **one half I-band** (the actin-only gap between one Z-line and the edge of the A-band)?",
        options: [
          "{{0.10 μm}}",
          "{{0.20 μm}}",
          "{{0.30 μm}}",
          "{{0.60 μm}}",
        ],
        answerIndex: 2,
        explanation:
          "Contracted sarcomere length = 2.60 − 0.40 = 2.20 μm. Since the A-band stays constant at 1.60 μm, the combined actin-only regions (two half I-bands) total 2.20 − 1.60 = 0.60 μm. Dividing by 2 gives 0.30 μm for one half I-band.",
        hints: [
          "One sarcomere contains ONE A-band plus TWO symmetric half I-bands (one adjacent to each Z-line).",
          "Subtract the constant A-band from the new sarcomere length, then divide by 2.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "muscle-motility-hl",
        question: "Which structural pairing correctly matches synovial joint tissues to their biomechanical roles?",
        options: [
          "Ligaments connect muscle to bone using elastic elastin; tendons lubricate articular cartilage",
          "Synovial membrane absorbs axial bone shock; hyaline cartilage actively pulls bones during flexion",
          "Tendons connect bone to bone preventing dislocation; articular cartilage secretes synovial fluid",
          "Ligaments stabilize bone-to-bone alignment; inelastic tendons transmit muscle pulling force to bone",
        ],
        answerIndex: 3,
        explanation:
          "Ligaments are tough fibrous bands linking bone to bone to stabilize the joint and limit unsafe motion; tendons are inelastic collagen cords linking skeletal muscle to bone so contraction force transfers efficiently without energy loss.",
        hints: [
          "Keep bone-to-bone (ligament) distinct from muscle-to-bone (tendon).",
          "Tendons must be inelastic so muscular contraction force is transferred directly to bone rather than stretching the cord.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "muscle-motility-hl",
        question: "Why does a mammalian **hip joint** (ball-and-socket) permit a far wider range of movement than a **knee or elbow joint** (hinge)?",
        options: [
          "The spherical femoral head rotates inside a cup-shaped acetabulum across multiple anatomical planes",
          "Hip joints completely lack ligaments and joint capsules, allowing bones to detach slightly when sprinting",
          "Knee joints contain only one skeletal muscle instead of antagonistic flexor–extensor muscle pairs",
          "Hip synovial fluid has lower viscosity than elbow synovial fluid, eliminating all muscular resistance",
        ],
        answerIndex: 0,
        explanation:
          "In a ball-and-socket joint (hip/shoulder), the rounded head of the femur articulates inside the hemispherical socket (acetabulum) of the pelvis, enabling flexion, extension, abduction, adduction, and rotation across three axes—whereas a hinge joint restricts motion primarily to one plane.",
        hints: [
          "Compare the 3D geometry of a spherical ball in a socket versus a cylindrical hinge.",
          "A hinge joint constrains motion to flexion and extension in one plane, whereas a ball-and-socket permits multi-planar rotation.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Bar-headed geese migrate over the Himalayas at 8000 m altitude where ambient {{pO_2}} is only about one-third of sea level. Which haemoglobin adaptation best supports oxygen uptake during such high-altitude flight?",
        options: [
          "A right-shifted dissociation curve with higher P₅₀ so lungs reject excess oxygen at low altitude",
          "A left-shifted dissociation curve with lower P₅₀, enhancing O₂ loading in hypoxic mountain air",
          "Loss of cooperative binding so haemoglobin behaves like plasma and carries O₂ linearly with pO₂",
          "Complete replacement of haemoglobin with myoglobin inside circulating nucleated red blood cells",
        ],
        answerIndex: 1,
        explanation:
          "In severely hypoxic high-altitude air, loading O₂ in the lungs is the primary bottleneck. Amino-acid substitutions in bar-headed goose haemoglobin shift its dissociation curve to the **left** (lower P₅₀, higher O₂ affinity), allowing high saturation even at low alveolar pO₂.",
        hints: [
          "At 8000 m altitude, is the biggest challenge loading O₂ in the lungs or keeping O₂ out of tissues?",
          "Which curve shift increases % saturation at a low pO₂?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "muscle-motility-hl",
        question:
          "During a rapid dive, a bottlenose dolphin (*Tursiops truncatus*) minimizes swimming energy expenditure. Which combination of musculoskeletal and morphological traits directly reduces viscous drag and generates propulsion?",
        options: [
          "Rigid external chitin exoskeleton paired with wide flat dorsal fins creating maximum turbulent eddies",
          "Dense heavy bone marrow cavities eliminating buoyancy and antagonistic intercostals driving tail kicks",
          "Fusiform streamlined body shape minimizing drag paired with powerful epaxial/hypaxial muscles flexing horizontal flukes",
          "Sessile holdfast structures anchoring the tail while passive blood-vessel recoil oscillates pectoral flippers",
        ],
        answerIndex: 2,
        explanation:
          "Aquatic mammals achieve efficient locomotion through a streamlined fusiform silhouette that reduces water drag, low-density blubber aiding neutral buoyancy, and huge antagonistic dorsal/ventral trunk muscles driving vertical sweeps of the horizontal tail flukes.",
        hints: [
          "Connect marine form-function adaptations (streamlining, thrust generation, buoyancy) to B3.3 locomotion.",
          "Look for fusiform hydrodynamics paired with powerful antagonistic trunk muscles driving horizontal tail flukes.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "The {{P_50}} value (oxygen partial pressure producing 50% saturation) is measured for four respiratory pigments: Sample W = {{0.4 kPa}}, Sample X = {{2.6 kPa}}, Sample Y = {{3.6 kPa}}, and Sample Z = {{5.0 kPa}}. Which sample displays the **highest oxygen affinity** and sits furthest to the left on a dissociation graph?",
        options: [
          "Sample Z ({{5.0 kPa}}), because requiring a higher pO₂ to reach 50% saturation means stronger O₂ binding",
          "Sample W ({{0.4 kPa}}), because reaching 50% saturation at the lowest pO₂ reflects the tightest O₂ binding",
          "Sample Y ({{3.6 kPa}}), because adult mammalian blood always has the furthest-left dissociation curve",
          "Sample X ({{2.6 kPa}}), because tetrameric fetal haemoglobin always binds O₂ more tightly than monomeric myoglobin",
        ],
        answerIndex: 1,
        explanation:
          "A lower P₅₀ means the pigment already achieves 50% saturation at a very low oxygen partial pressure, which indicates a higher O₂ affinity and a dissociation curve positioned far to the left (typical of skeletal-muscle myoglobin at ~0.4 kPa). Students frequently fall into the trap of assuming a larger P₅₀ value means 'higher affinity', when higher P₅₀ actually signifies lower affinity and a rightward shift.",
        hints: [
          "Recall the definition of {{P_50}}: the {{pO_2}} needed to half-saturate the pigment.",
          "If a pigment is already half-saturated at just {{0.4 kPa}}, does it hold oxygen weakly or tightly?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "In early spring before new green leaves have unfolded, an underground potato tuber sprouts rapidly growing aerial shoots. Which statement accurately describes phloem translocation at this stage?",
        options: [
          "Phloem sap cannot move upward because sieve tubes only translocate sucrose downward with gravity",
          "Developing shoot buds act as sources, pumping sucrose downward into the underground tuber sink",
          "Xylem vessels switch to active sucrose transport until new leaves can build phloem tension",
          "The tuber acts as a source mobilizing starch into sucrose, driving upward mass flow to shoot-bud sinks",
        ],
        answerIndex: 3,
        explanation:
          "Phloem translocation is bidirectional and always runs from source to sink. In early spring, stored starch in underground tubers or roots is hydrolysed to sucrose and actively loaded into sieve tubes (source), building high hydrostatic pressure that pushes phloem sap upward to expanding shoot buds (sinks). A classic misconception is thinking phloem only carries sugars downward from leaves to roots.",
        hints: [
          "Before leaves unfold, where is the plant's carbohydrate reserve stored and where are the actively growing tissues?",
          "Phloem always flows from high hydrostatic pressure (source) to low hydrostatic pressure (sink), regardless of up or down.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question: "What causes the brief dip and rebound known as the **dicrotic notch** on the aortic pressure curve early in ventricular diastole?",
        options: [
          "Elastic recoil of the stretched aortic wall rebounding blood against the newly closed aortic semilunar valve",
          "Sudden contraction of the left atrium forcing extra blood backward through the open bicuspid valve",
          "Second contraction of left ventricular myocardium pumping residual blood into coronary veins",
          "Passive opening of pulmonary capillaries pulling arterial blood forward out of the descending aorta",
        ],
        answerIndex: 0,
        explanation:
          "As the left ventricle relaxes at the onset of diastole, aortic blood briefly reverses toward the ventricle and snaps the aortic semilunar valve shut (S2, 'dub'); elastic recoil of the distended aortic wall then bounces off the closed valve cusps, creating the brief dip-then-uptick in pressure called the dicrotic notch. Students often mistakenly attribute the notch to atrial systole or a second ventricular beat.",
        hints: [
          "Check which heart valve snaps shut right where the dicrotic notch appears on the Wiggers trace.",
          "Think about the elastic arterial wall recoiling against a suddenly closed one-way valve.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question: "During isometric-to-isotonic shortening of a striated sarcomere, which ultrastructural dimension **increases** in width?",
        options: [
          "The dark A-band spanning the full length of thick myosin filaments",
          "The regions of actin–myosin filament overlap flanking the central H-zone",
          "The light I-band containing thin actin filaments anchored to each Z-line",
          "The central H-zone containing thick myosin filaments with no actin overlap",
        ],
        answerIndex: 1,
        explanation:
          "As myosin power strokes pull thin actin filaments inward toward the M-line, actin slides deeper alongside myosin—so the zones of actin–myosin overlap widen while the H-zone, I-band, and Z-to-Z sarcomere length all shrink and the A-band stays strictly constant. A frequent student mistake is assuming that because the sarcomere shortens, every internal band or zone must either shrink or stay fixed.",
        hints: [
          "Visualise two combs sliding deeper together: what region becomes wider as their teeth interdigitate?",
          "Recall that the A-band stays constant while both the I-band and H-zone narrow.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "muscle-motility-hl",
        question:
          "An electron micrograph of a relaxed sarcomere shows a Z-line-to-Z-line length of {{2.80 μm}}, an A-band of {{1.60 μm}}, and a central H-zone of {{0.80 μm}}. What is the constant length of a **single thin actin filament** extending inward from one Z-line?",
        options: [
          "{{0.60 μm}}",
          "{{0.80 μm}}",
          "{{1.00 μm}}",
          "{{1.20 μm}}",
        ],
        answerIndex: 2,
        explanation:
          "Inside one sarcomere, the full Z-to-Z length consists of two symmetric thin actin filaments (one from each Z-line) plus the central actin-free H-zone gap: 2 × (actin length) + 0.80 μm = 2.80 μm, so each thin actin filament measures (2.80 − 0.80) / 2 = 1.00 μm. A common error is computing only the half I-band ((2.80 − 1.60)/2 = 0.60 μm), forgetting the 0.40 μm portion of actin already overlapping the A-band.",
        hints: [
          "Every thin filament starts at one Z-line, crosses one half I-band, and extends into the A-band right up to the edge of the H-zone.",
          "Subtract the central H-zone from the total sarcomere length, then divide by 2.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M4 — MCQ Paper 4 (SL Core Application & Experimental Skills, 20 MCQs)
  // Planned answerIndex: [1, 3, 0, 2, 0, 3, 1, 2, 3, 0, 2, 1, 0, 3, 1, 2, 3, 1, 0, 2]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Infants born very prematurely before **type II pneumocytes** finish maturing often suffer severe respiratory distress. What is the immediate physical cause inside their alveoli?",
        options: [
          "Thickened type I pneumocytes block haemoglobin from binding carbon dioxide in pulmonary arteries",
          "Lack of pulmonary surfactant leaves high water surface tension, causing alveoli to collapse on exhalation",
          "Absence of skeletal muscle in the alveolar walls prevents alveoli from actively pumping air inward",
          "Excess bicarbonate accumulates in alveolar air spaces, dissolving the phospholipid bilayers of capillaries",
        ],
        answerIndex: 1,
        explanation:
          "Type II pneumocytes secrete amphipathic pulmonary surfactant into the moist alveolar water film to break hydrogen bonds and lower surface tension. Without sufficient surfactant, cohesive water forces collapse tiny alveoli after each breath so re-inflation requires extreme effort. Students often mix up type I pneumocytes (flat diffusion wall) and type II pneumocytes (surfactant secretion).",
        hints: [
          "Recall the exact substance secreted by cuboidal type II pneumocytes into the moist alveolar film.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "A deep chest wound punctures the thoracic wall, allowing atmospheric air directly into the pleural space around one lung even though the diaphragm still contracts normally. Why does that lung fail to inflate?",
        options: [
          "External intercostal nerves are severed, preventing oxygen from diffusing across capillary walls",
          "Atmospheric air destroys type II pneumocytes, eliminating gas dissolution in the moist lining",
          "The lung's internal skeletal muscles lose ATP supply and can no longer expand alveolar sacs",
          "Thoracic expansion can no longer drop pressure below atmospheric around the lung, so air does not flow down the airways",
        ],
        answerIndex: 3,
        explanation:
          "Because lungs contain no skeletal muscle of their own, inflation depends entirely on airtight thoracic expansion creating sub-atmospheric pressure (Boyle's law) that draws air down the trachea. An open chest puncture equalizes pleural pressure with atmospheric pressure, collapsing the lung. A widespread misconception is assuming lungs inflate by contracting their own muscle tissue.",
        hints: [
          "Does lung tissue contain skeletal muscle, or does it expand purely in response to thoracic pressure changes?",
          "Apply Boyle's law to an open chamber versus a sealed thoracic cavity.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "When a singer forcibly expels expiratory reserve air to sustain a long loud note, which exact combination of muscles contracts actively?",
        options: [
          "Internal intercostal muscles and abdominal wall muscles",
          "External intercostal muscles and the muscular diaphragm",
          "External intercostal muscles and abdominal wall muscles",
          "Internal intercostal muscles and the muscular diaphragm",
        ],
        answerIndex: 0,
        explanation:
          "Forced expiration recruits the internal intercostals (pulling the ribcage sharply down and inward) and the abdominal wall muscles (pushing abdominal viscera up against the relaxed diaphragm), sharply reducing thoracic volume and elevating alveolar pressure. A frequent exam mistake is writing 'intercostal muscles' generically or picking external intercostals, which instead contract during inspiration.",
        hints: [
          "Remember the mnemonic: EXternal intercostals pull the ribcage EXternally (inspiration); INternal pull IN (forced expiration).",
          "During exhalation, is the diaphragm contracting downward or relaxing upward?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "During a steady tempo run, an athlete maintains a pulmonary ventilation rate of {{36.0 dm^3 min^(-1)}} at a breathing frequency of 30 breaths min⁻¹. What is the athlete's mean **tidal volume**?",
        options: [
          "{{0.60 dm^3}}",
          "{{0.83 dm^3}}",
          "{{1.20 dm^3}}",
          "{{6.00 dm^3}}",
        ],
        answerIndex: 2,
        explanation:
          "Rearranging V_E = V_T × f gives tidal volume V_T = V_E / f = 36.0 / 30 = 1.20 dm³ per breath. A common calculation trap is inverting the ratio (30 / 36 = 0.83 dm³) or subtracting the two figures (36 − 30 = 6.00 dm³).",
        hints: [
          "Start from {{V_E = V_T * f}} and solve algebraically for {{V_T}}.",
          "Divide total air moved per minute ({{36.0 dm^3 min^(-1)}}) by breaths per minute (30).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Pulmonary testing of a healthy swimmer gives a total lung capacity of {{5.80 dm^3}}, a residual volume of {{1.20 dm^3}}, an inspiratory reserve volume of {{2.95 dm^3}}, and a resting tidal volume of {{0.50 dm^3}}. What is the swimmer's **expiratory reserve volume (ERV)**?",
        options: [
          "{{1.15 dm^3}}",
          "{{1.65 dm^3}}",
          "{{2.35 dm^3}}",
          "{{4.60 dm^3}}",
        ],
        answerIndex: 0,
        explanation:
          "Total lung capacity equals TLC = VC + RV = V_T + IRV + ERV + RV. First find vital capacity: VC = 5.80 − 1.20 = 4.60 dm³. Subtracting tidal volume and IRV yields ERV = 4.60 − 0.50 − 2.95 = 1.15 dm³. Common traps are stopping at vital capacity (4.60 dm³) or forgetting to subtract residual volume (which gives 2.35 dm³).",
        hints: [
          "Recall both {{TLC = VC + RV}} and {{VC = V_T + IRV + ERV}}.",
          "Subtract RV, IRV, and {{V_T}} from total lung capacity ({{5.80 dm^3}}).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "When water enters a pair of leaf guard cells by osmosis in bright light, why do they bow apart to open a central stomatal pore instead of swelling uniformly into tight spheres that seal the gap?",
        options: [
          "Abscisic acid dissolves cellulose microfibrils along the outer wall so the pore tears open under turgor",
          "Guard cells lack cellulose cell walls completely and stretch freely into ring shapes under low pressure",
          "Lignin rings reinforce the outer epidermal wall while the inner pore wall expands rapidly outward",
          "Unevenly thickened inner cellulose walls and radial microfibrils constrain expansion, forcing outward curvature",
        ],
        answerIndex: 3,
        explanation:
          "Guard cells possess thicker, less extensible cellulose walls facing the stomatal pore and radially arranged cellulose microfibrils hooping each cell. As osmotic water entry raises turgor, the thinner outer walls stretch more than the stiff inner walls, pulling the inner walls apart into a curved open pore. A common student mistake is thinking the outer wall is thicker or that abscisic acid opens stomata.",
        hints: [
          "Imagine inflating a sausage balloon that has rigid tape down one side: which way does it bend?",
          "Recall which wall of a guard cell (inner pore-facing vs outer) is thicker.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-exchange-haemoglobin",
        question: "Which pairing correctly matches two dicot leaf structures to their primary functions?",
        options: [
          "Upper waxy cuticle: maximizes CO₂ absorption; palisade mesophyll: pumps water into stomata",
          "Upper waxy cuticle: waterproofs leaf surface; palisade mesophyll: tightly packed for maximal light capture",
          "Palisade mesophyll: loose air spaces for diffusion; spongy mesophyll: waterproofs upper epidermis",
          "Spongy mesophyll: blocks transpiration completely; upper waxy cuticle: contains abundant chloroplasts",
        ],
        answerIndex: 1,
        explanation:
          "The hydrophobic upper waxy cuticle limits cuticular evaporation on the sunlit upper face, while tightly packed, chloroplast-rich palisade mesophyll cells immediately beneath capture maximal sunlight; loose spongy mesophyll below provides air spaces for gas diffusion. A frequent confusion is reversing palisade mesophyll (light capture) and spongy mesophyll (internal gas-diffusion air spaces).",
        hints: [
          "Think about the vertical order of tissues from the sunny upper leaf surface down to the shaded lower stomata.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Systemic capillaries have an extremely narrow lumen (~7–8 μm) that forces red blood cells through in single file. How does this geometry enhance gas and nutrient exchange?",
        options: [
          "It accelerates blood velocity sharply so systolic pressure rises above 16 kPa inside capillary beds",
          "It triggers elastic recoil in thick smooth-muscle walls to push blood directly into the vena cava",
          "It slows flow across a huge collective cross-section and presses erythrocytes right against the thin endothelium",
          "It prevents water and dissolved glucose from passing through basement membranes into tissue fluid",
        ],
        answerIndex: 2,
        explanation:
          "Branching into millions of ~7–8 μm capillaries dramatically increases total cross-sectional area (slowing blood velocity for ample diffusion time) while squeezing red blood cells close to the one-cell-thick fenestrated endothelium to minimize diffusion distance. Students often mistakenly think narrow individual capillaries speed up blood flow, overlooking the vast parallel cross-sectional area of a capillary bed.",
        hints: [
          "Does exchange improve when blood rushes rapidly past cells or when it moves slowly in close contact with the wall?",
          "Capillaries lack smooth muscle and operate at low pressure to protect their fragile one-cell-thick walls.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question:
          "Aside from elastic fibres smoothing systolic pressure waves, what is the specific functional role of the **smooth muscle layer** in the tunica media of mammalian arteries and arterioles?",
        options: [
          "Forming one-way pocket valves that stop gravitational backflow when a person stands upright",
          "Generating involuntary heartbeats that replace ventricular pumping inside distant limb vessels",
          "Opening fenestration pores so erythrocytes can exit arterial walls directly into muscle tissues",
          "Contracting or relaxing (vasoconstriction and vasodilation) to regulate lumen diameter and blood distribution",
        ],
        answerIndex: 3,
        explanation:
          "Smooth muscle in arterial and arteriolar walls contracts (vasoconstriction) or relaxes (vasodilation) to adjust lumen radius, thereby regulating local blood pressure and redirecting blood flow toward active organs such as working skeletal muscles. A common trap is confusing smooth muscle regulation with elastic-fibre recoil or venous pocket valves.",
        hints: [
          "Distinguish passive elastic fibres (stretching/recoiling) from active smooth muscle cells.",
          "How does your body redirect blood away from the gut and toward leg muscles during a sprint?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "Mammals and birds have a complete muscular **septum** separating the left and right sides of the heart. What is the direct physiological consequence of an unrepaired large opening in the interventricular septum?",
        options: [
          "Oxygenated and deoxygenated blood mix, lowering systemic O₂ delivery and overloading pulmonary pressure",
          "Double circulation converts into fish-like single circulation with zero blood entering the aorta",
          "Coronary arteries immediately fill with atherosclerotic plaques and stop perfusing atrial walls",
          "Pulmonary veins collapse because semilunar valves lose their skeletal muscle contraction signal",
        ],
        answerIndex: 0,
        explanation:
          "The complete septum keeps oxygen-rich systemic blood separate from oxygen-poor pulmonary blood and preserves the pressure difference between the two circuits. A large septal defect lets high-pressure left-ventricular blood shunt across into the right ventricle, mixing blood and exposing fragile lung capillaries to excessive pressure. A common misconception is thinking the septum pumps blood rather than separating the two circuits.",
        hints: [
          "Recall the two separate loops of mammalian double circulation: low-pressure pulmonary vs high-pressure systemic.",
          "Which side of the heart has higher pressure, and what happens if blood leaks across the dividing wall?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "When setting up a bubble potometer to investigate plant transpiration, why must the leafy shoot's stem be cut obliquely **under water** before sealing it into the rubber tubing?",
        options: [
          "To wash away abscisic acid from guard cells so stomata remain wide open throughout the trial",
          "To dissolve spiral lignin thickenings so water can diffuse outward through stem epidermis",
          "To prevent air bubbles from entering cut xylem vessels and breaking the cohesive water column",
          "To supply extra dissolved CO₂ into phloem sieve tubes so companion cells build positive pressure",
        ],
        answerIndex: 2,
        explanation:
          "Xylem sap moves upward as an unbroken hydrogen-bonded column under negative tension. Cutting the stem in air pulls air bubbles into open xylem conduits (cavitation/embolism), breaking cohesion and blocking water uptake; cutting obliquely under water keeps the column continuous and maximizes exposed xylem surface area. A common student mistake is linking underwater cutting to leaf stomata rather than xylem cohesion.",
        hints: [
          "What happens to a continuous water column under tension if air is sucked into the cut xylem tubes?",
          "Think about the cohesion–tension mechanism inside dead hollow xylem vessels.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Why does a bubble potometer provide only an **indirect estimate** of a leafy shoot's true transpiration rate, typically slightly overestimating evaporation from the leaves?",
        options: [
          "Potometers only measure phloem sucrose flow and ignore water moving upward inside lignified xylem",
          "A small fraction (<5%) of absorbed water is retained for photosynthesis, hydrolysis, and cell turgor",
          "Air bubbles inside the capillary expand continuously as oxygen is released from root lenticels",
          "More than half of absorbed water leaks out through the waterproof upper waxy cuticle as liquid drops",
        ],
        answerIndex: 1,
        explanation:
          "A potometer directly measures the rate of water uptake at the cut stem base. Although >95% of absorbed water evaporates through stomata (transpiration), roughly 1–5% is retained inside cells for photosynthesis, hydrolysis reactions, and maintaining turgor—so uptake slightly exceeds true transpiration. A very common exam mistake is stating that a potometer directly measures transpiration.",
        hints: [
          "Compare what enters the bottom of the cut shoot with what actually evaporates as vapour from the leaves.",
          "Does 100% of water absorbed by a shoot leave as vapour, or do cells consume a small percentage metabolically?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "In a bubble potometer whose capillary tube has an internal radius of {{r = 1.0 mm}}, the air bubble advances {{30 mm}} over 15 minutes. Using {{pi = 3.14}}, what is the rate of water uptake in {{mm^3 min^(-1)}}?",
        options: [
          "{{6.28 mm^3 min^(-1)}}",
          "{{2.00 mm^3 min^(-1)}}",
          "{{12.56 mm^3 min^(-1)}}",
          "{{94.20 mm^3 min^(-1)}}",
        ],
        answerIndex: 0,
        explanation:
          "Use Rate = π × r² × d ÷ t = 3.14 × 1.0² × 30 ÷ 15 = 94.2 ÷ 15 = 6.28 mm³ min⁻¹. Common calculation traps include forgetting to divide by 15 minutes (giving total volume 94.20 mm³), forgetting the capillary cross-sectional area πr² (giving linear speed 2.00 mm min⁻¹), or mistakenly using 2πr instead of πr² (12.56 mm³ min⁻¹).",
        hints: [
          "First find the cylindrical volume of water taken up: {{V = pi * r^2 * d}}.",
          "Then divide the total volume in {{mm^3}} by the 15-minute duration.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adaptation-biomes-niches",
        question:
          "Along an abiotic salinity gradient, a coastal grass species persists at high salinities with stunted growth and zero seed production before disappearing completely in hypersaline flats. Which section of its tolerance curve corresponds to the stunted, non-reproducing population?",
        options: [
          "Optimal range, where physiological growth and reproduction both reach their maximum rate",
          "Zone of intolerance, where metabolic failure prevents any adult individuals from surviving",
          "Realized biome boundary, where competitive exclusion removes all abiotic selection pressure",
          "Zone of physiological stress, where individuals survive but expend excess energy limiting reproduction",
        ],
        answerIndex: 3,
        explanation:
          "On an abiotic tolerance curve, the optimal range supports peak abundance and reproduction, the flanking zones of physiological stress permit survival but reduce growth and halt reproduction as organisms spend extra energy maintaining homeostasis, and the outer zones of intolerance cause death/absence. Students often conflate physiological stress with intolerance, where zero individuals survive.",
        hints: [
          "Name the three regions on a bell-shaped range-of-tolerance curve from centre outward.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "adaptation-biomes-niches",
        question:
          "An ecologist wants to investigate how marram grass abundance changes systematically with increasing soil moisture from the dry seaward sand-dune front to stable inland woodland. Which field sampling design is most appropriate?",
        options: [
          "Throwing random quadrats strictly inside the woodland to avoid abiotic variation",
          "Running a belt transect with regular quadrats placed along a line across the environmental gradient",
          "Measuring stomatal density on a single marram grass blade inside a laboratory potometer",
          "Removing all competitor grasses across the entire beach to measure fundamental niche directly",
        ],
        answerIndex: 1,
        explanation:
          "Whenever ecologists examine how species distribution and abundance change across a directional abiotic gradient (such as sand-dune zonation or rocky-shore tides), a **belt transect** (placing contiguous or regularly spaced quadrats along a line) systematically captures both species counts and abiotic readings along the gradient. Random quadrats are instead suited to estimating population density in a uniform habitat.",
        hints: [
          "Compare random sampling (uniform meadow) against systematic transect sampling (directional environmental gradient).",
          "Which method records plant abundance step-by-step from the sea front to inland woodland?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "To absorb water osmotically from salty soil, halophyte root cells must keep their internal water potential more negative than seawater. Why do they sequester {{Na^+}} inside central vacuoles and fill the cytosol with organic osmolytes (such as proline) rather than letting free {{Na^+}} flood the cytosol?",
        options: [
          "Free cytosolic Na⁺ prevents osmotic water entry by making cellular water potential positive",
          "Proline evaporates through leaf lenticels to cool halophyte shoots during high tidal flooding",
          "High cytosolic Na⁺ disrupts enzyme tertiary structure and destabilizes membranes, whereas organic osmolytes do not",
          "Vacuolar membranes actively convert Na⁺ into insoluble starch grains to fuel root aerobic respiration",
        ],
        answerIndex: 2,
        explanation:
          "Accumulating high concentrations of free Na⁺ directly in the cytosol denatures enzymes and disrupts lipid membranes. Halophytes solve this osmotic-vs-toxicity dilemma by pumping Na⁺ into central vacuoles while synthesizing non-toxic compatible organic solutes (like proline) in the cytosol, keeping overall water potential more negative than seawater safely. A common trap is assuming salt ions themselves stop osmosis.",
        hints: [
          "What does high ionic strength / excess {{Na^+}} do to cytosolic protein folding and enzymes?",
          "Separate osmotic adjustment (lowering water potential) from metabolic toxicity inside the cytosol.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adaptation-biomes-niches",
        question:
          "Which terrestrial biome has long cold winters, moderate annual precipitation (400–800 mm), and dominant evergreen conifers featuring waxy needle leaves and conical snow-shedding canopies?",
        options: [
          "Arctic tundra",
          "Temperate deciduous forest",
          "Tropical savanna grassland",
          "Taiga (boreal forest)",
        ],
        answerIndex: 3,
        explanation:
          "The taiga (boreal forest) spans cold sub-arctic latitudes with 400–800 mm annual precipitation, supporting evergreen conifers whose waxy needle leaves curb winter transpiration and whose conical crowns shed heavy snow without snapping branches. Students frequently confuse taiga with Arctic tundra, which is drier (<250 mm), colder (<0 °C mean), and treeless because of permafrost.",
        hints: [
          "Check which cold biome still receives 400–800 mm precipitation and supports dense evergreen coniferous forests.",
          "Eliminate treeless permafrost biomes and seasonal broadleaf woodlands.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "In **savanna and temperate grassland** biomes (warm to hot temperatures, 300–1000 mm seasonal rainfall), how do deep fibrous grass root systems enable grasses to outcompete tall woody trees?",
        options: [
          "They secrete toxic alkaloids into permafrost layers to block tree germination",
          "They survive periodic dry-season fires and heavy grazing, regenerating shoots rapidly once rain returns",
          "They rise vertically as aerial pneumatophores with lenticels above flooded acidic peat bogs",
          "They form shallow buttress walls that support towering emergent canopies in thin leached soil",
        ],
        answerIndex: 1,
        explanation:
          "Grassland and savanna ecosystems experience pronounced dry seasons, frequent wildfires, and intense grazing by fast cursorial herbivores. Deep fibrous roots store reserves safely underground and access seasonal soil moisture, allowing grasses to resprout rapidly after fire or grazing removes above-ground blades. A common trap is mixing up grassland fibrous roots with tropical rainforest buttress roots or mangrove pneumatophores.",
        hints: [
          "Think about the two frequent disturbances in warm seasonal grasslands: dry-season wildfires and grazing herds.",
          "Match each specialized root type to its correct biome (buttress = rainforest; pneumatophores = mangroves).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "Carnivorous pitcher plants and Venus flytraps have green chlorophyll-rich tissues and perform photosynthesis, yet they expend energy building traps and digestive enzymes to capture insects. What essential resource do they primarily acquire from insect prey?",
        options: [
          "Nitrogen (such as amino acids/ammonium) scarce in waterlogged acidic bog soils",
          "Organic glucose and ATP because bog sunlight is too weak to power chlorophyll excitation",
          "Liquid fresh water because carnivorous bog plants lack functional root xylem vessels",
          "Atmospheric carbon dioxide because bog plants keep their stomata permanently closed",
        ],
        answerIndex: 0,
        explanation:
          "Waterlogged, acidic bog soils inhibit nitrifying bacteria and slow saprotrophic decomposition, leaving dissolved nitrates extremely scarce. Mixotrophic carnivorous plants still fix carbon and energy via photosynthesis, but trap and digest insects to supply nitrogen needed to build amino acids, proteins, and nucleic acids. A common misconception is claiming carnivorous plants eat insects for energy or glucose.",
        hints: [
          "Remember that green plants synthesize their own glucose via photosynthesis—so what mineral nutrient is missing in acidic peat bogs?",
          "Connect insect proteins to the key element needed for plant amino acids and DNA.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "adaptation-biomes-niches",
        question:
          "In single-species stream enclosures, a cold-water trout survives water temperatures from {{4 °C}} to {{20 °C}}. When an aggressive warm-tolerant competitor is introduced, the trout is restricted to {{4 °C}} to {{10 °C}}. What percentage of its fundamental temperature niche width does the trout occupy as its **realized niche**?",
        options: [
          "{{25.0%}}",
          "{{30.0%}}",
          "{{37.5%}}",
          "{{62.5%}}",
        ],
        answerIndex: 2,
        explanation:
          "Fundamental width = 20 − 4 = 16 °C; realized width = 10 − 4 = 6 °C. Percentage occupied as realized niche = (6 / 16) × 100 = 37.5%. A frequent exam trap is computing the percentage *lost* to competition ((10 / 16) × 100 = 62.5%) or dividing upper limits directly (10 / 20 = 50%).",
        hints: [
          "Calculate the span (maximum minus minimum) for both the fundamental range and the realized range.",
          "Use {{% Realized = (W_realized / W_fundamental) * 100}}—check whether the question asks for % occupied or % lost.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M5 — MCQ Paper 5 (Mixed SL & HL Integrated Systems, 20 MCQs)
  // Planned answerIndex: [2, 0, 3, 1, 2, 1, 0, 3, 1, 2, 0, 3, 2, 0, 3, 1, 0, 2, 3, 1]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "At 37 °C, blood plasma dissolves only about {{3 cm^3}} of {{O_2}} per {{dm^3}}, yet a resting adult consumes roughly {{250 cm^3}} of {{O_2}} every minute. Why is intracellular **haemoglobin** essential for human survival?",
        options: [
          "Haemoglobin replaces pulmonary surfactant so dissolved oxygen can cross type I pneumocytes by active transport",
          "Plasma cannot transport carbon dioxide or bicarbonate ions unless haemoglobin breaks down glucose in red cells",
          "Without haemoglobin multiplying blood's O₂ capacity ~65-fold, the heart would need to pump over 80 dm³ min⁻¹ at rest",
          "Haemoglobin increases blood hydrostatic pressure above 16 kPa so oxygen gas bubbles directly into skeletal fibres",
        ],
        answerIndex: 2,
        explanation:
          "Delivering 250 cm³ min⁻¹ of O₂ dissolved solely in plasma (3 cm³ dm⁻³) would demand an impossible resting cardiac output of 250 / 3 ≈ 83 dm³ min⁻¹ (over 15 times normal!). Packing ~270 million haemoglobin molecules into each red blood cell raises blood O₂ capacity roughly 65-fold (~200 cm³ dm⁻³). A common misconception is assuming plasma alone carries most arterial oxygen or that alveolar gas exchange uses active transport.",
        hints: [
          "Divide resting oxygen demand ({{250 cm^3 min^(-1)}}) by plasma O₂ solubility ({{3 cm^3 dm^(-3)}}).",
          "Compare that required blood flow rate with a normal resting cardiac output (~5 dm³ min⁻¹).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "A physiologist sprays a solution of **abscisic acid (ABA)** onto the leaves of a well-watered potted plant kept under bright laboratory lamps. What stomatal response occurs within minutes?",
        options: [
          "Potassium ions exit guard cells, water leaves by osmosis, turgor drops, and stomata close despite bright light",
          "Proton pumps speed up K⁺ uptake into guard cells, driving extra osmotic water entry and wider stomatal opening",
          "Stomatal pores lock rigidly open because ABA cross-links cellulose microfibrils inside outer guard-cell walls",
          "Spongy mesophyll cells secrete a waxy cuticle over the lower epidermis while guard cells remain fully turgid",
        ],
        answerIndex: 0,
        explanation:
          "Abscisic acid (ABA) is the drought-stress hormone that overrides light-induced stomatal opening: it triggers rapid K⁺ efflux from guard cells, raising internal water potential so water exits by osmosis; the flaccid guard cells straighten their inner walls and close the stoma. Students often wrongly assume bright light always forces stomata open even when ABA signalling is active.",
        hints: [
          "Recall which physiological state (drought closure vs daylight opening) is signalled by abscisic acid.",
          "Trace K⁺ efflux → water potential ↑ → osmosis out → flaccid guard cells.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "How does the quaternary molecular structure of **fetal haemoglobin (HbF)** compare with **adult haemoglobin (HbA)**?",
        options: [
          "HbF is a single-polypeptide monomer with one haem group, whereas HbA is a four-subunit tetramer",
          "HbF contains six polypeptide chains and six Fe²⁺ ions, whereas HbA contains four chains and two Fe²⁺ ions",
          "HbF and HbA have identical α₂β₂ chains, but HbF lacks central Fe²⁺ ions so O₂ binds directly to histidine",
          "Both are tetramers with four Fe²⁺ haem groups, but HbF has α₂γ₂ chains instead of HbA's α₂β₂ chains",
        ],
        answerIndex: 3,
        explanation:
          "Both HbA (α₂β₂) and HbF (α₂γ₂) are cooperative quaternary tetramers containing four polypeptide subunits and four Fe²⁺ haem prosthetic groups (binding up to four O₂ molecules each); replacing the two β subunits with γ subunits gives HbF higher O₂ affinity (left-shifted curve) for placental uptake. A common trap is confusing tetrameric HbF with monomeric skeletal-muscle myoglobin.",
        hints: [
          "Compare the Greek-letter subunit composition of HbA and HbF from the guide.",
          "Remember that myoglobin—not fetal haemoglobin—is the single-subunit monomer.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Rapid voluntary **hyperventilation** blows off excess arterial {{CO_2}}, raising blood pH from 7.40 to 7.55. How does this shift adult haemoglobin's oxygen dissociation curve and tissue oxygen unloading?",
        options: [
          "The curve shifts right, lowering affinity so active tissues receive far more O₂ at the same pO₂",
          "The curve shifts left, increasing O₂ affinity so haemoglobin unloads less O₂ at the same tissue pO₂",
          "The curve flattens into a straight diagonal line because cooperativity stops above pH 7.45",
          "The curve drops downward to 50% maximum saturation in pulmonary capillaries despite normal alveolar pO₂",
        ],
        answerIndex: 1,
        explanation:
          "This is the reverse of the Bohr shift: lower blood CO₂ reduces carbonic acid and H⁺ concentration (higher pH), deprotonating haemoglobin and stabilizing its high-affinity conformation. The dissociation curve shifts to the **left** (lower P₅₀), meaning haemoglobin clings more tightly to O₂ and releases *less* O₂ into tissues at a given pO₂. Students often misremember any pH change as a rightward Bohr shift.",
        hints: [
          "Elevated CO₂ / lower pH shifts the curve RIGHT—so which way does reduced CO₂ / higher pH shift it?",
          "Does higher O₂ affinity make haemoglobin release more or less oxygen in systemic capillaries?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "During brisk stair climbing, a student's pulmonary ventilation rate reaches {{28.8 dm^3 min^(-1)}} with a mean tidal volume of {{1.20 dm^3}}. How many complete breaths does the student take in **15 seconds**?",
        options: [
          "4 breaths",
          "12 breaths",
          "6 breaths",
          "24 breaths",
        ],
        answerIndex: 2,
        explanation:
          "First rearrange V_E = V_T × f to find breathing frequency per minute: f = 28.8 / 1.20 = 24 breaths min⁻¹. Because 15 seconds is one-quarter of a minute (15 / 60 = 0.25), the student takes 24 × 0.25 = 6 complete breaths. A frequent exam trap is stopping at 24 breaths min⁻¹ without scaling down to the 15-second window, or halving to 12 breaths (which corresponds to 30 seconds).",
        hints: [
          "First find breathing frequency per minute using {{f = V_E / V_T}}.",
          "Convert breaths per 60 seconds into breaths per 15 seconds by dividing by 4.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "A mechanical vacuum suction pump on Earth cannot lift water higher than ~10.3 metres, yet coastal redwoods (*Sequoia sempervirens*) lift xylem sap over 110 metres straight up. How do redwoods surpass the atmospheric suction limit?",
        options: [
          "Living xylem companion cells pump water upward in 10-metre stages using ATP-driven proton gradients",
          "Continuous hydrogen-bonded water columns inside microscopic lignified xylem sustain strong negative tension without snapping",
          "Root pressure generated by soil osmosis exceeds 1100 kPa every afternoon to push water above the canopy",
          "Curved stomata in the trunk bark admit compressed atmospheric air beneath xylem sap to lift droplets upward",
        ],
        answerIndex: 1,
        explanation:
          "A vacuum pump relies on external atmospheric pressure (~101 kPa) pushing water up an evacuated tube, capping height at ~10.3 m. In tall trees, transpiration from microscopic cell-wall nanopores pulls continuous water columns under true negative pressure (tension) held intact by strong hydrogen-bond cohesion and adhesion to narrow lignified xylem walls. A common trap is assuming root pressure or active xylem pumps push water 100+ metres upward.",
        hints: [
          "Contrast pushing liquid upward with atmospheric pressure against pulling an unbroken hydrogen-bonded chain under tension.",
          "Remember that mature xylem conduits are dead and lack companion cells.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question:
          "During the rapid ejection phase of **ventricular systole**, what is the exact open/closed state of the four mammalian heart valves?",
        options: [
          "Both atrioventricular valves (bicuspid and tricuspid) are closed; both semilunar valves are open",
          "Both atrioventricular valves are open; both aortic and pulmonary semilunar valves are closed",
          "Left bicuspid and aortic semilunar valves are open; right tricuspid and pulmonary valves are closed",
          "All four heart valves stay firmly closed until atrial systole pulls the semilunar cusps open",
        ],
        answerIndex: 0,
        explanation:
          "During ventricular ejection, high ventricular pressure exceeds both atrial pressure (keeping the bicuspid and tricuspid AV valves slammed shut to prevent backflow into the atria) and arterial pressure (pushing both the aortic and pulmonary semilunar valves open so blood enters the aorta and pulmonary artery). A common mistake is thinking the left and right sides beat out of phase or that AV valves remain open during ejection.",
        hints: [
          "Where must blood exit when ventricles contract, and which backward pathway must stay sealed?",
          "Both ventricles contract synchronously during ventricular systole.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "A patient has normal blood pressure and normal plasma albumin concentration, yet develops severe chronic swelling (**oedema**) in one arm after regional lymph vessels are surgically blocked. Why does tissue fluid accumulate?",
        options: [
          "Capillary fenestrations widen permanently so red blood cells spill out into interstitial spaces",
          "Venular oncotic pressure drops to zero whenever regional lymph nodes stop secreting plasma albumin",
          "Arteriolar hydrostatic pressure reverses direction and drives ultrafiltration strictly at the venular end",
          "The ~10% of capillary ultrafiltrate and leaked proteins that do not re-enter venules can no longer drain back to venous blood",
        ],
        answerIndex: 3,
        explanation:
          "Even in healthy capillary beds, osmotic reabsorption at the venular end recovers only ~90% of filtered tissue fluid. The remaining ~10% plus any leaked interstitial proteins must drain into blind-ended lymphatic capillaries and return to the blood at the subclavian veins, mainly via the thoracic duct; blocking lymphatics traps that excess fluid in the tissues (lymphoedema). Students often wrongly assume venular osmosis reabsorbs 100% of tissue fluid when plasma albumin is normal.",
        hints: [
          "What percentage of filtered tissue fluid returns directly into venular capillaries versus draining via lymphatics?",
          "Remember that even with normal plasma albumin, a small fraction of ultrafiltrate relies on lymphatic clearance.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "Mature phloem **sieve tube elements** lack nuclei and have greatly reduced cytoplasm yet remain alive. How does this cellular architecture optimize translocation while keeping the tube metabolically functional?",
        options: [
          "Losing nuclei turns sieve tubes into dead lignified pipes sustained by negative evaporative tension",
          "Reduced cytoplasm lowers resistance to bulk pressure flow while adjacent companion cells supply ATP via plasmodesmata",
          "Empty vacuoles inside sieve tubes actively hydrolyse starch to pull water upward from roots to leaves",
          "Thick suberin end walls block sucrose diffusion so companion cells can pump glucose through xylem pits",
        ],
        answerIndex: 1,
        explanation:
          "Clearing out the nucleus, vacuole, and most organelles leaves an unobstructed lumen with perforated sieve plates for low-resistance bulk mass flow of viscous sucrose sap, while retaining a living plasma membrane to preserve osmotic pressure; mitochondria-rich companion cells linked by plasmodesmata supply ATP, proteins, and active sucrose loading. A common exam error is calling phloem sieve tubes 'dead hollow cells' like xylem.",
        hints: [
          "Contrast the metabolic division of labour between a sieve tube element and its companion cell.",
          "Why must a phloem sieve tube still retain an intact living plasma membrane?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "In a developing potato tuber (sink), unloaded sucrose is rapidly polymerized into insoluble **starch** granules. How does this biochemical step directly sustain continued Münch pressure-flow translocation?",
        options: [
          "Insoluble starch lowers sink cell water potential, drawing extra water out of adjacent xylem into the sink",
          "Starch synthesis consumes atmospheric CO₂ inside underground tubers to create negative xylem tension",
          "Polymerizing sucrose into osmotically inactive starch keeps sink sucrose low and raises sieve-tube water potential so water exits",
          "Starch blocks sieve-plate pores at the tuber entrance so hydrostatic pressure climbs higher at the sink than at leaves",
        ],
        answerIndex: 2,
        explanation:
          "Because starch is insoluble and osmotically inactive, converting unloaded sucrose into starch keeps free sucrose concentration low in sink cells and preserves a steep unloading gradient from sieve tubes. Removing solutes from the sink sieve tube raises its water potential so water leaves into xylem, keeping sink hydrostatic pressure low relative to the leaf source. Students often mistakenly think making starch lowers water potential at the sink.",
        hints: [
          "Does an insoluble starch granule lower water potential the way dissolved sucrose molecules do?",
          "To keep bulk flow moving FROM source TO sink, must hydrostatic pressure at the sink stay low or become high?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "muscle-motility-hl",
        question:
          "Once a cocked myosin head has bound to an exposed site on actin to form a cross-bridge, what molecular event directly triggers the **power stroke** pivoting the head inward toward the M-line?",
        options: [
          "Release of inorganic phosphate ({{P_i}}) and ADP from the bound myosin head",
          "Binding of a brand-new ATP molecule to the myosin head's catalytic site",
          "Direct binding of free {{Ca^(2+)}} ions to the globular hinge of the myosin head",
          "Hydrolysis of fresh ATP into ADP and {{P_i}} while myosin stays locked on actin",
        ],
        answerIndex: 0,
        explanation:
          "The myosin head is already cocked with stored mechanical energy from the *previous* ATP hydrolysis (holding ADP + Pᵢ). Binding to actin triggers release of Pᵢ and ADP, causing the ~45° power stroke that pulls thin actin filaments inward toward the M-line. A notorious student misconception is believing ATP hydrolysis happens *during* the power stroke, when ATP binding actually detaches the cross-bridge and hydrolysis re-cocks the head afterward.",
        hints: [
          "Remember that energy from ATP hydrolysis was already stored in the myosin head BEFORE it touched actin.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "muscle-motility-hl",
        question:
          "When you push a heavy door open by **extending (straightening)** your elbow joint, what are the antagonistic roles of the **biceps** and **triceps** muscles?",
        options: [
          "The biceps contracts actively to push the radius outward while the triceps relaxes passively",
          "Both the biceps and triceps contract simultaneously with equal force to lengthen both sarcomere sets",
          "Both muscles relax completely while inelastic ligaments pull the forearm bones into straight alignment",
          "The triceps (extensor) contracts and pulls the ulna while the biceps (flexor) relaxes and is stretched",
        ],
        answerIndex: 3,
        explanation:
          "Skeletal muscles can only exert pulling tension when contracting and can never push. Extending the elbow therefore requires contraction of the extensor muscle (triceps) pulling on the ulna via its tendon, while the antagonistic flexor (biceps) relaxes and is passively stretched back to resting length. Students frequently confuse which arm muscle contracts during flexion (biceps) versus extension (triceps).",
        hints: [
          "Can a contracting muscle ever push a bone away, or can it only pull?",
          "Match flexor (bends the elbow) versus extensor (straightens the elbow) to biceps and triceps.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "muscle-motility-hl",
        question:
          "Unlike elastic arterial walls or intracellular titin springs, why must **tendons** anchoring skeletal muscles to bones be composed of largely **inelastic** collagen cords?",
        options: [
          "Inelastic collagen allows tendons to generate their own ATP-driven cross-bridge contractions",
          "Elastic tendons would block synovial fluid secretion across the articular hyaline cartilage",
          "Inelastic cords transmit muscular pulling force directly to bone levers without wasting shortening in stretch",
          "Inelastic collagen connects bone to bone across the joint capsule to prevent lateral hip dislocation",
        ],
        answerIndex: 2,
        explanation:
          "If a tendon stretched substantially like a rubber band whenever a muscle contracted, sarcomere shortening would be wasted stretching the tendon instead of producing rapid, crisp movement of the skeletal lever. Tough, inelastic collagen transmits muscle tension straight to bone. A common exam trap is confusing tendons (muscle to bone) with ligaments (bone to bone).",
        hints: [
          "Imagine trying to lift a heavy bucket using a stretchy bungee cord versus a taut steel cable.",
          "Keep tendons (muscle to bone) clearly separate from ligaments (bone to bone).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "muscle-motility-hl",
        question:
          "Which row accurately compares buoyancy and locomotion strategies across bony fish, marine mammals, and sessile reef corals?",
        options: [
          "Bony fish: gas-filled swim bladder; dolphins: low-density blubber + flukes; corals: sessile, dispersing via planktonic larvae",
          "Bony fish: low-density blubber; dolphins: rigid chitin exoskeleton; corals: active jet propulsion with antagonistic fins",
          "Bony fish: hollow air-filled bones; dolphins: gas-filled swim bladder; corals: crawling along reef floors using tendons",
          "Bony fish: sessile holdfasts; dolphins: radial smooth muscle recoil; corals: streamlined fusiform swimming bodies",
        ],
        answerIndex: 0,
        explanation:
          "Bony fish regulate neutral buoyancy via a gas-filled swim bladder; aquatic mammals like dolphins combine fusiform streamlining, low-density blubber/lipids, and broad tail flukes; sessile organisms such as reef corals and barnacles conserve locomotion ATP and instead disperse offspring as planktonic larvae. A common distractor confusion is assigning swim bladders to air-breathing marine mammals.",
        hints: [
          "Do marine mammals like dolphins possess fish swim bladders, or do they use blubber and lungs?",
          "Recall how sessile marine organisms like corals and barnacles colonize distant reefs.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "muscle-motility-hl",
        question:
          "In osteoarthritis, the smooth **articular (hyaline) cartilage** capping the bone ends inside a synovial knee joint gradually wears away. What is the direct biomechanical consequence?",
        options: [
          "Myosin heads inside quadriceps sarcomeres lose their ATPase sites and enter permanent rigor mortis",
          "Ligaments detach from skeletal muscles so action potentials can no longer travel down T-tubules",
          "The hinge joint converts into a multi-planar ball-and-socket joint with improved load distribution",
          "Friction between articulating bone surfaces rises sharply and shock absorption during walking deteriorates",
        ],
        answerIndex: 3,
        explanation:
          "Articular (hyaline) cartilage forms a smooth, elastic low-friction cushion over opposing bone ends that absorbs compressive shock during locomotion. Eroding this cartilage exposes rough underlying bone, increasing friction, joint stiffness, and pain. Students sometimes confuse the role of articular cartilage with the synovial membrane (which secretes lubricating synovial fluid) or with muscle-to-bone tendons.",
        hints: [
          "Recall the two mechanical jobs of smooth hyaline cartilage capping bone ends inside every synovial joint.",
          "Think about what happens when rough bone rubs directly on bone under body weight.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adaptation-biomes-niches",
        question:
          "Why is describing a snow leopard's **ecological niche** simply as 'high rocky Himalayan slopes' biologically incomplete?",
        options: [
          "Rocky slopes describe a biome climate zone rather than a physical habitat location",
          "That names only its physical habitat, omitting its abiotic tolerances, diet, activity timing, and biotic interactions",
          "Ecological niches apply exclusively to microscopic bacteria and autotrophic plants, not mammalian carnivores",
          "Realized niches exclude physical space completely and depend solely on fossil dentition patterns",
        ],
        answerIndex: 1,
        explanation:
          "A **habitat** is merely the physical address where a species lives, whereas an **ecological niche** encompasses the organism's complete functional role—combining abiotic tolerance limits, habitat space, temporal activity, mode of nutrition, and biotic interactions (competition, predation, mutualism). Defining niche merely as 'where an organism lives' is one of the most penalized IB exam mistakes.",
        hints: [
          "Contrast a species' physical 'address' (habitat) with its complete biological 'profession' (niche).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adaptation-biomes-niches",
        question:
          "Pure nutrient broths of *Clostridium* (an obligate anaerobe) and *Escherichia coli* (a facultative anaerobe) are each split into two flasks: one bubbled continuously with pure {{O_2}} and one kept strictly anoxic. Which outcome is predicted?",
        options: [
          "*Clostridium* dies in the oxygenated flask and grows only in anoxic broth; *E. coli* grows in both flasks (faster with O₂)",
          "*Clostridium* thrives faster in oxygenated broth via aerobic respiration; *E. coli* dies whenever O₂ is removed",
          "Both species grow identically in oxygenated and anoxic flasks because bacteria never use aerobic respiration",
          "Both species die immediately in the oxygenated flask because all anaerobes are poisoned by atmospheric O₂",
        ],
        answerIndex: 0,
        explanation:
          "Obligate anaerobes such as *Clostridium* and deep-sediment methanogens are poisoned by O₂ and survive strictly in anoxic habitats via anaerobic pathways. Facultative anaerobes such as *E. coli* and yeast respire aerobically (yielding far more ATP and faster growth) when O₂ is available and switch to fermentation/anaerobic respiration when O₂ disappears. A common trap is assuming 'anaerobe' in 'facultative anaerobe' means oxygen is toxic.",
        hints: [
          "Distinguish 'obligate' (strictly required/cannot tolerate O₂) from 'facultative' (flexible switching).",
          "Does aerobic respiration yield more or less ATP per glucose than fermentation for *E. coli*?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "adaptation-biomes-niches",
        question:
          "A palaeontologist unearths a mammalian skull displaying a prominent toothless **diastema** gap behind the incisors, absent canines, and broad flat molars crisscrossed with enamel ridges. What was this mammal's dietary niche?",
        options: [
          "Obligate carnivore shearing raw muscle tissue with blade-like teeth",
          "Saprotrophic decomposer secreting external cellulases onto rotting wood",
          "Grazing herbivore grinding tough fibrous plant cellulose between broad flat surfaces",
          "Generalist omnivore using bunodont molars and modest pointed canines on mixed prey",
        ],
        answerIndex: 2,
        explanation:
          "Broad, flat, ridged molars act as millstones to crush tough cellulose cell walls, while a diastema provides tongue space to manipulate plant material during chewing—diagnostic features of grazing herbivores. Students sometimes mistake omnivore bunodont molars or carnivore carnassials (which slice flesh rather than grinding horizontally) for herbivore teeth.",
        hints: [
          "Which dietary guild needs broad ridged grinding surfaces and a diastema gap to process fibrous plant matter?",
          "Eliminate carnivores (long canines + scissor-like carnassials) and omnivores (rounded bunodont molars).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "Many flowering plants synthesize toxic **secondary metabolites** (such as bitter alkaloids and protein-binding tannins) inside leaves, yet specialist caterpillars still feed exclusively on those leaves. What drives this interaction?",
        options: [
          "Resource partitioning forcing plants to donate alkaloids to caterpillars as essential nitrogen nutrients",
          "Convergent evolution transforming plant tannins into identical amino acids inside every grassland biome",
          "Competitive exclusion eliminating all physical spines once a plant begins secreting toxic chemicals",
          "A coevolutionary herbivore–plant arms race in which specialist herbivores evolve specific detoxification enzymes",
        ],
        answerIndex: 3,
        explanation:
          "Plants deter generalist herbivores via physical spines/thorns and toxic secondary metabolites (alkaloids, tannins). In turn, specialist herbivores evolve detoxification enzymes that neutralize or sequester those toxins, gaining exclusive access to an uncontested food niche—a classic coevolutionary arms race. A common trap is thinking secondary metabolites are needed for primary photosynthesis or serve as nutrients.",
        hints: [
          "How can a specialist herbivore eat a leaf loaded with alkaloid toxins that kill generalist grazers?",
          "Connect chemical plant defences and herbivore countermeasures to reciprocal evolutionary selection.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        question:
          "Which pair of physiological and behavioural adaptations best enables small mammals (such as desert kangaroo rats) to thrive in a **hot desert biome** (<250 mm annual precipitation)?",
        options: [
          "Diurnal basking on open sand dunes paired with dilute copious urine to shed excess metabolic heat",
          "Nocturnal burrowing to avoid daytime heat paired with long Loops of Henle producing highly concentrated urine",
          "Thick insulating subcutaneous blubber paired with white seasonal fur camouflage across permafrost",
          "Autumn hibernation inside shed leaf litter paired with wide flat hooves for migrating across wet savannas",
        ],
        answerIndex: 1,
        explanation:
          "Hot deserts combine extreme daytime heat, freezing nights, and <250 mm annual rainfall. Desert mammals avoid evaporative cooling stress by sheltering underground in cool humid burrows during the day and foraging at night, while elongated Loops of Henle maximize renal water reabsorption to excrete tiny volumes of highly concentrated urine. A common trap is confusing polar blubber/insulation with arid heat-avoidance traits.",
        hints: [
          "In a hot desert, what two routes cause the biggest water losses in a mammal (sweating/panting and urination)?",
          "Link kidney Loop of Henle length directly to urine concentration and water conservation.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Human lungs contain no skeletal muscle of their own, yet air flows rapidly into the alveoli during **inspiration**. Which causal sequence accurately explains this airflow using **Boyle's law**?",
        options: [
          "Alveolar walls actively contract outward, raising alveolar air pressure above atmospheric pressure and sucking air inward",
          "Internal intercostals contract to shrink the ribcage, lowering lung volume and forcing atmospheric oxygen down the trachea",
          "Diaphragm and external intercostal contraction expands thoracic volume, dropping alveolar pressure below atmospheric pressure so air moves inward",
          "Pulmonary surfactant hydrolyses ATP to push nitrogen outward while pulling oxygen inward against a pressure gradient",
        ],
        answerIndex: 2,
        hints: [
          "Recall Boyle's law: at constant temperature, increasing the volume of a sealed cavity decreases the gas pressure inside it.",
          "Trace the exact causal chain from muscle contraction → thoracic volume → alveolar pressure → passive airflow.",
        ],
        explanation:
          "During inspiration, the **diaphragm** flattens downward and the **external intercostals** pull the ribcage up and out, **increasing thoracic volume**. By **Boyle's law**, alveolar pressure falls below atmospheric pressure, so outside air flows passively down the pressure gradient into the lungs. Lungs cannot actively contract or pull air by themselves.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Spirometry testing of an Olympic rower yields a **vital capacity (VC)** of **{{5.10 dm^3}}**, a resting **tidal volume ({{V_T}})** of **{{0.55 dm^3}}**, and an **expiratory reserve volume (ERV)** of **{{1.35 dm^3}}**. What is the rower's **inspiratory reserve volume (IRV)**?",
        options: [
          "3.20 dm³",
          "3.75 dm³",
          "4.55 dm³",
          "1.90 dm³",
        ],
        answerIndex: 0,
        hints: [
          "Recall the equation linking vital capacity to the three movable lung volumes: VC = V_T + IRV + ERV.",
          "Rearrange to solve for IRV: IRV = VC − V_T − ERV.",
        ],
        explanation:
          "Since {{VC = V_T + IRV + ERV}}, rearranging gives {{IRV = 5.10 - 0.55 - 1.35 = 3.20}} {{dm^3}}. Forgetting to subtract tidal volume yields 3.75 {{dm^3}}, while forgetting to subtract ERV yields 4.55 {{dm^3}}.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Both mammalian **alveoli** and dicot **spongy mesophyll cells** keep their gas-exchange surfaces covered in a thin film of liquid water. Why is this moisture essential, and what special problem does it create inside mammalian alveoli?",
        options: [
          "Water actively converts CO₂ into glucose on the surface, which makes alveoli expand excessively during exhalation",
          "Gases must dissolve in water before diffusing across cell membranes, but water's hydrogen-bonded surface tension would collapse alveoli without surfactant",
          "Water blocks nitrogen diffusion completely, while dissolving alveolar capillaries unless mucus thickens the barrier",
          "Dry gases cannot move through the trachea, and liquid water raises alveolar pressure so inspiration requires no muscles",
        ],
        answerIndex: 1,
        hints: [
          "Consider why oxygen and carbon dioxide cannot cross plasma membranes effectively in a completely dry state.",
          "Connect intermolecular hydrogen bonds in the alveolar water film to the role of type II pneumocytes and pulmonary surfactant.",
        ],
        explanation:
          "Respiratory gases ({{O_2}} and {{CO_2}}) must **dissolve in an aqueous film** before diffusing across phospholipid bilayers. Inside microscopic alveoli, hydrogen bonding within that water film generates high **surface tension** that would pull alveolar walls closed during exhalation unless amphipathic **pulmonary surfactant** (from type II pneumocytes) disrupts those hydrogen bonds.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q24",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "A clear nail-varnish cast of the **lower epidermis** of a leaf is viewed under a microscope whose field of view has an area of **0.125 mm²**. Four randomly chosen fields contain **22, 26, 25 and 27** stomata. Predict the best estimate of the total number of stomata on the lower surface of a leaf of area **12 cm²**.",
        options: [
          "2.4 × 10³ stomata",
          "3.0 × 10⁴ stomata",
          "3.75 × 10³ stomata",
          "2.4 × 10⁵ stomata",
        ],
        answerIndex: 3,
        hints: [
          "Find the mean count per field of view, then divide by the field area (0.125 mm²) to get the stomatal density in stomata mm⁻².",
          "Convert the leaf area to mm² (1 cm² = 100 mm²) before multiplying by the stomatal density.",
        ],
        explanation:
          "Mean count per field = {{(22 + 26 + 25 + 27) / 4 = 25}} stomata. **Stomatal density** = {{25 / 0.125 = 200}} stomata mm⁻². Leaf area = {{12 * 100 = 1200}} {{mm^2}}, so the estimated total = {{200 * 1200 = 240000}} = 2.4 × 10⁵ stomata. Leaving the leaf area as 12 gives 2.4 × 10³, treating the mean count of 25 as a density per mm² gives 3.0 × 10⁴, and multiplying by the field area instead of dividing by it gives 3.75 × 10³.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "transport-circulation-plants",
        question:
          "Blood enters **arteries** in high-pressure surges each time the ventricles contract. Compared with a **vein** of similar external diameter, which wall features allow an artery to withstand and maintain this high blood pressure?",
        options: [
          "A thicker wall with more elastic fibres that stretch and recoil and more smooth muscle, surrounding a narrower lumen",
          "A thinner wall with pocket valves along its length and a wider lumen that is easily squeezed by skeletal muscles",
          "A wall only one endothelial cell thick with pores that let plasma leak out to relieve the pressure",
          "A rigid lignified wall with no living cells so the vessel diameter can never change",
        ],
        answerIndex: 0,
        hints: [
          "Think about which vessel type must resist bursting at high pressure, and which tissue layers in its wall give strength and stretch.",
          "Connect the stretch of elastic fibres during each pulse with their recoil between heartbeats, which keeps blood moving forward.",
        ],
        explanation:
          "**Arteries** carry blood away from the heart at high pressure, so their walls are **thick** with abundant **elastic fibres**, **smooth muscle** and tough outer collagen around a relatively **narrow lumen**. The elastic fibres stretch as each pulse of blood arrives and then **recoil** between heartbeats, maintaining pressure and smoothing flow, while the muscle layer adjusts lumen diameter. Veins carry low-pressure blood and instead have thinner walls, wider lumens and pocket valves; walls one cell thick belong to capillaries.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question:
          "Which sequence accurately describes the events leading from **atherosclerosis** to a **myocardial infarction** (heart attack)?",
        options: [
          "Coronary vein valves fail → oxygen accumulates inside heart chambers → left ventricle myocardium thickens rapidly",
          "Systemic capillaries dilate → blood glucose drops to zero → aortic elastic fibres stretch without recoiling",
          "Cholesterol-rich plaque narrows a coronary artery → plaque ruptures triggering a thrombus → blockage starves myocardium of O₂ and glucose",
          "Pulmonary arteries lose lignin reinforcement → alveoli collapse under tension → right atrium stops receiving deoxygenated blood",
        ],
        answerIndex: 2,
        hints: [
          "Identify which specific arteries nourish the heart muscle (myocardium) itself.",
          "Trace the progression: plaque deposition → plaque rupture → blood clot (thrombus) → ischaemia and myocardial cell death.",
        ],
        explanation:
          "Heart muscle depends on **coronary arteries** branching from the aorta for {{O_2}} and glucose. Deposition of cholesterol-rich **atherosclerotic plaques** narrows the lumen; if a plaque ruptures, a **thrombus (blood clot)** forms and occludes the vessel, starving downstream cardiac muscle cells of {{O_2}} for aerobic respiration and causing a **myocardial infarction**.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "Four identical leafy shoots are sealed into identical bubble potometers under different laboratory conditions. Which treatment will produce the **fastest** rate of water uptake?",
        options: [
          "Complete darkness inside a sealed transparent plastic bag sprayed with water mist",
          "Bright light in a warm room with an electric fan blowing dry air across the leaves",
          "Dim light in a cold room with 95% relative humidity and still air",
          "Bright light in a cool room with petroleum jelly smeared over both leaf surfaces",
        ],
        answerIndex: 1,
        hints: [
          "Recall how light intensity, temperature, wind speed, and humidity each shift transpiration rate.",
          "Identify the combination that opens stomata fully AND maintains the steepest leaf-to-air water-vapour concentration gradient.",
        ],
        explanation:
          "**Bright light** stimulates stomatal opening, **warm temperature** raises evaporation kinetic energy, and **moving dry air (fan)** sweeps away the humid boundary layer around the leaf — maximizing the water-vapour concentration gradient and driving the fastest transpiration pull and water uptake. High humidity, darkness, or petroleum jelly blocking stomata all sharply cut transpiration.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "transport-circulation-plants",
        question:
          "Which set of structural features adapts mature **xylem vessels** to transport large volumes of water upward under strong negative pressure (tension)?",
        options: [
          "Living cytoplasm packed with mitochondria, intact perforated end plates, and companion cells loading sucrose with ATP",
          "Thin elastic smooth-muscle coats, fenestrated living endothelial cells, and one-way pocket valves",
          "Thick fleshy photosynthetic parenchyma cells with active potassium pumps and open surface stomata",
          "Dead hollow tubes lacking cytoplasm and end walls, reinforced by impermeable lignin rings/spirals with lateral pits",
        ],
        answerIndex: 3,
        hints: [
          "Think about why mature xylem vessels must be empty pipes without cytoplasm or end cross-walls.",
          "Remember what waterproof polymer reinforces xylem walls so they resist collapsing inward under negative tension.",
        ],
        explanation:
          "Mature **xylem vessels** are **dead, hollow continuous tubes** devoid of cytoplasm and end cross-walls (minimizing flow resistance), strengthened by waterproof **lignin** rings or spirals to resist inward collapse under negative tension, and perforated by **pits** permitting lateral water flow around blockages.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adaptation-biomes-niches",
        question:
          "Two terrestrial regions share a similar warm mean annual temperature of **26 °C**, yet Region X receives **2800 mm** of rainfall per year whereas Region Y receives only **150 mm** per year. According to the **Whittaker biome model**, which biomes occur in Regions X and Y?",
        options: [
          "Region X = tropical rainforest; Region Y = hot desert",
          "Region X = taiga (boreal forest); Region Y = arctic tundra",
          "Region X = temperate deciduous forest; Region Y = taiga (boreal forest)",
          "Region X = hot desert; Region Y = tropical rainforest",
        ],
        answerIndex: 0,
        hints: [
          "Locate 26 °C on the warm right side of the Whittaker biome chart (temperature vs annual precipitation).",
          "Distinguish the very wet (>2000 mm yr⁻¹) tropical biome from the arid (<250 mm yr⁻¹) tropical biome.",
        ],
        explanation:
          "Global **biomes** are classified primarily by **mean annual temperature** and **mean annual precipitation**. At ~26 °C, very high rainfall (>2000 mm yr⁻¹) sustains a **tropical rainforest** (Region X), whereas extreme aridity (<250 mm yr⁻¹) produces a **hot desert** (Region Y). Taiga and tundra occur at much colder temperatures.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adaptation-biomes-niches",
        question:
          "How does the dentition of a generalized **omnivore** (such as modern humans and early hominins) differ from that of specialized **herbivores** and obligate **carnivores**?",
        options: [
          "Omnivores completely lack incisors and canines, possessing only flat wide molars behind a wide diastema gap",
          "Omnivores possess giant curved slicing carnassial teeth and needle-like fangs with zero grinding molar surfaces",
          "Omnivores combine sharp cutting incisors, modest canines, and rounded grinding molars suited to mixed plant and animal foods",
          "Omnivores replace all mineralized enamel teeth with chitinous filtering plates to strain planktonic algae",
        ],
        answerIndex: 2,
        hints: [
          "Compare the tooth types present in your own mouth (incisors, modest canines, premolars/molars) with those of a cow (diastema, flat ridged molars) and a lion (large canines, blade-like carnassials).",
          "Link unspecialized mixed tooth shapes to a flexible omnivorous diet.",
        ],
        explanation:
          "**Omnivores** (including hominins) eat diverse plant and animal foods and therefore retain generalized dentition: chisel-like **incisors** for biting, modest **canines** for tearing, and rounded **bunodont molars** for crushing and grinding — contrasting with specialized herbivore diastemas/ridged molars and carnivore long canines/shearing carnassials.",
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m5-q31",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "adaptation-biomes-niches",
        question:
          "In Joseph Connell's classic intertidal barnacle experiments, transplanting *Semibalanus balanoides* upward onto the dry upper shore caused it to dry out and die, whereas clearing *Semibalanus* from the lower shore allowed *Chthamalus stellatus* to colonize down to low tide. What contrasting ecological factors set these two distribution boundaries?",
        options: [
          "Both the upper limit of *Semibalanus* and the lower limit of *Chthamalus* are caused solely by abiotic desiccation stress",
          "The upper limit of *Semibalanus* is set by an abiotic tolerance limit (desiccation), whereas the lower limit of *Chthamalus* is set by biotic interspecific competition",
          "The upper limit of *Semibalanus* is set by competition from *Chthamalus*, whereas the lower limit of *Chthamalus* is set by toxic seawater salinity",
          "Both boundaries are controlled by mutualistic zooxanthellae requiring shallow sunlight across the entire tidal zone",
        ],
        answerIndex: 1,
        hints: [
          "Ask why *Semibalanus* died on the upper shore even without another species crowding it out.",
          "Ask why *Chthamalus* thrived on the lower shore immediately after its competitor was removed.",
        ],
        explanation:
          "*Semibalanus* cannot survive air exposure and heat on the upper shore — an **abiotic tolerance limit** (desiccation). Conversely, *Chthamalus* tolerates lower-shore abiotic conditions easily (its broad **fundamental niche**), yet faster-growing *Semibalanus* crowds it out via **biotic interspecific competition**, squeezing *Chthamalus* into a narrower upper-shore **realized niche**.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6 — MCQ Paper 6 (HL Extension, Quantitative & Synthesis, 20 MCQs)
  // Planned answerIndex: [0, 2, 1, 3, 1, 0, 3, 2, 0, 3, 1, 2, 3, 1, 0, 2, 1, 3, 2, 0]
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gas-exchange-haemoglobin",
        diagram: `<svg viewBox="0 0 380 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oxygen dissociation curves at pH 7.4 showing 70 percent saturation and pH 7.2 showing 45 percent saturation at 4.0 kPa">
  <rect x="0" y="0" width="380" height="205" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
  <line x1="48" y1="168" x2="352" y2="168" stroke="var(--ink-2)" stroke-width="1.4"/>
  <line x1="48" y1="22" x2="48" y2="168" stroke="var(--ink-2)" stroke-width="1.4"/>
  <text x="200" y="194" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">pO₂ (kPa)</text>
  <text x="15" y="96" text-anchor="middle" font-size="10.5" fill="var(--ink-2)" transform="rotate(-90 15 96)">% O₂ Sat.</text>
  <text x="42" y="28" text-anchor="end" font-size="9.5" fill="var(--ink-2)">100</text>
  <text x="42" y="96" text-anchor="end" font-size="9.5" fill="var(--ink-2)">50</text>
  <text x="42" y="171" text-anchor="end" font-size="9.5" fill="var(--ink-2)">0</text>
  <text x="136" y="181" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">4.0</text>
  <text x="328" y="181" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">13.0</text>
  <path d="M48 168 C78 164, 98 112, 136 66 C172 34, 240 27, 344 25" fill="none" stroke="#16a34a" stroke-width="2.5"/>
  <path d="M48 168 C90 166, 114 134, 136 102 C178 52, 246 31, 344 27" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="136" y1="66" x2="136" y2="168" stroke="var(--ink-2)" stroke-width="1.2" stroke-dasharray="3,3"/>
  <circle cx="136" cy="66" r="4" fill="#16a34a"/>
  <text x="144" y="64" font-size="9.5" font-weight="700" fill="#16a34a">70% (pH 7.4)</text>
  <circle cx="136" cy="102" r="4" fill="#dc2626"/>
  <text x="144" y="106" font-size="9.5" font-weight="700" fill="#dc2626">45% (pH 7.2)</text>
  <circle cx="328" cy="25" r="4" fill="#0284c7"/>
  <text x="322" y="42" text-anchor="end" font-size="9.5" font-weight="700" fill="#0284c7">98% (Lungs)</text>
</svg>`,
        question:
          "At 100% saturation, {{1 dm^3}} of arterial blood carries {{200 cm^3}} of {{O_2}}. Using the curves shown, how many **extra {{cm^3}} of {{O_2}}** are unloaded per {{dm^3}} of blood at {{4.0 kPa}} specifically because blood pH drops from 7.4 to 7.2?",
        options: [
          "{{50 cm^3 dm^(-3)}}",
          "{{25 cm^3 dm^(-3)}}",
          "{{56 cm^3 dm^(-3)}}",
          "{{106 cm^3 dm^(-3)}}",
        ],
        answerIndex: 0,
        explanation:
          "At pH 7.4, haemoglobin unloads 98% − 70% = 28% of its capacity (0.28 × 200 = 56 cm³ dm⁻³). At pH 7.2, it unloads 98% − 45% = 53% (0.53 × 200 = 106 cm³ dm⁻³). The extra O₂ volume unloaded specifically due to the Bohr shift is 106 − 56 = 50 cm³ dm⁻³ (= 0.25 × 200). Common traps are forgetting to multiply the 25 percentage-point drop by 200 cm³ dm⁻³ (giving 25) or quoting the total unloaded at pH 7.2 (106).",
        hints: [
          "Find the extra percentage points of O₂ unloaded between pH 7.4 (70%) and pH 7.2 (45%) at {{4.0 kPa}}.",
          "Multiply that decimal fraction ({{0.25}}) by the 100% carrying capacity ({{200 cm^3 dm^(-3)}}).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "High-altitude bar-headed geese have a **left-shifted** haemoglobin dissociation curve compared with sea-level geese to load {{O_2}} efficiently in thin Himalayan air. What physiological **trade-off** does this high-affinity haemoglobin create inside flight muscles?",
        options: [
          "Left-shifted haemoglobin loses its quaternary tetramer structure whenever blood temperature climbs during flight",
          "High affinity blocks carbonic anhydrase inside avian erythrocytes, preventing venous CO₂ transport",
          "Tighter O₂ binding reduces unloading at moderate tissue pO₂ unless countered by very low muscle pO₂ and a strong Bohr shift",
          "Higher O₂ affinity prevents haemoglobin from reaching 90% saturation even if the goose descends to sea level",
        ],
        answerIndex: 2,
        explanation:
          "Shifting the dissociation curve left lowers P₅₀ and enhances O₂ uptake in hypoxic lungs, but the exact same high affinity makes haemoglobin hold O₂ more tightly in systemic capillaries. Flight muscles must therefore sustain steep intracellular pO₂ drops, dense capillarity, and a strong local Bohr shift to pull O₂ off. Students frequently overlook that higher affinity helps loading at the expense of easier unloading.",
        hints: [
          "Trace a vertical line at a moderate tissue {{pO_2}} (say 4 kPa) on both a left-shifted curve and a normal curve.",
          "Which curve still holds MORE oxygen (meaning it unloaded LESS) at that tissue {{pO_2}}?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Why is the functional design of adult haemoglobin's sigmoidal dissociation curve—flat near {{10}}–{{14 kPa}} and very steep across {{2}}–{{6 kPa}}—physiologically superior to a linear binding curve?",
        options: [
          "A flat upper plateau prevents alveoli from ever diffusing oxygen into capillary plasma during rest",
          "The plateau safeguards ~97% lung loading despite minor alveolar pO₂ dips while the steep zone unloads huge O₂ shares for small tissue pO₂ drops",
          "A linear curve would force all four haem groups to bind carbon monoxide permanently before reaching active muscle",
          "The steep mid-section ensures haemoglobin retains over 95% of its oxygen inside vigorously sprinting leg capillaries",
        ],
        answerIndex: 1,
        explanation:
          "Because the curve plateaus at high pO₂ (10–14 kPa), blood still loads ~97% of its O₂ capacity even if alveolar pO₂ drops slightly (e.g. at moderate altitude). Conversely, the steep cooperative slope across active tissue tensions (2–6 kPa) acts like an automatic delivery valve, unloading a large fraction of O₂ whenever cellular respiration lowers pO₂ slightly. Students often confuse the loading plateau with the unloading slope.",
        hints: [
          "Check what alveolar {{pO_2}} (~13 kPa) and active tissue {{pO_2}} (2–6 kPa) correspond to on the horizontal axis.",
          "Think about how slope controls sensitivity: flat = stable buffering; steep = large change in saturation per small change in {{pO_2}}.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Across the human placenta at {{3.5 kPa}}, fetal blood reaches 78% {{O_2}} saturation while adjacent maternal blood drops to 56% saturation. Why does net {{O_2}} diffusion STILL run from maternal blood into fetal blood even though fetal percentage saturation is higher?",
        options: [
          "Placental trophoblast cells use ATP-driven oxygen pumps to force O₂ uphill against its gradient",
          "Fetal haemoglobin has fewer Fe²⁺ haem groups, so 78% fetal saturation contains fewer O₂ molecules than 56% maternal saturation",
          "Maternal red blood cells physically cross the placental barrier and lyse inside fetal umbilical veins",
          "Passive diffusion follows dissolved plasma pO₂, and high-affinity HbF pulls dissolved O₂ out of fetal plasma to keep fetal pO₂ lower",
        ],
        answerIndex: 3,
        explanation:
          "Gas diffusion obeys the partial-pressure gradient of **dissolved** O₂ in plasma—never percentage saturation of haemoglobin. Because left-shifted HbF binds O₂ more tightly than maternal HbA, it rapidly sweeps dissolved O₂ out of fetal plasma into fetal erythrocytes, keeping fetal plasma pO₂ below maternal plasma pO₂ so passive diffusion continues smoothly. A classic misconception is thinking O₂ diffuses from higher to lower percentage saturation or uses active transport.",
        hints: [
          "Does Fick's diffusion law depend on % saturation inside red cells or on free dissolved gas partial pressure in plasma?",
          "What happens to dissolved fetal plasma {{pO_2}} as high-affinity HbF binds incoming {{O_2}} molecules?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "Compared with a 100 m sprinter's fast-twitch glycolytic muscle fibres, why are a marathon runner's slow-twitch oxidative fibres dark red and packed with **myoglobin** and **mitochondria**?",
        options: [
          "Myoglobin catalyses anaerobic glycolysis directly inside Z-lines without requiring capillary oxygen delivery",
          "Abundant myoglobin provides an emergency high-affinity intracellular O₂ store fueling sustained mitochondrial aerobic ATP synthesis",
          "Slow-twitch fibres lack sarcoplasmic reticulum entirely and use myoglobin to bind Ca²⁺ ions on troponin",
          "Myoglobin shifts the capillary Bohr curve leftward so arterial haemoglobin cannot unload oxygen during endurance running",
        ],
        answerIndex: 1,
        explanation:
          "Endurance slow-twitch oxidative fibres rely on prolonged aerobic respiration: abundant mitochondria maximize oxidative ATP synthesis while dark-red monomeric myoglobin (hyperbolic, far-left curve) pulls O₂ from capillaries and buffers intracellular O₂ when intense exertion drives muscle pO₂ very low. Fast-twitch sprint fibres instead invest in extensive sarcoplasmic reticulum for rapid Ca²⁺ cycling and brief glycolytic bursts. A common trap is confusing myoglobin's O₂-storage role with Ca²⁺ handling.",
        hints: [
          "Connect the far-left hyperbolic curve of myoglobin (B3.1) to sustained aerobic ATP demand during a marathon (B3.3).",
          "What colour is iron-containing haem, and which organelle uses O₂ to make ATP continuously?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "gas-exchange-haemoglobin",
        question:
          "If a selective inhibitor blocks **carbonic anhydrase** inside erythrocytes passing through vigorously exercising leg muscles, what immediate effect occurs on haemoglobin oxygen unloading?",
        options: [
          "Slower conversion of CO₂ to carbonic acid produces fewer H⁺ ions, weakening the rightward Bohr shift and reducing O₂ unloading",
          "Erythrocyte pH plummets rapidly, shifting the dissociation curve far to the right and doubling tissue O₂ release",
          "Carbon dioxide binds covalently to haem Fe²⁺ sites, turning the sigmoidal haemoglobin curve into a hyperbolic myoglobin curve",
          "Alveolar surfactant secretion halts immediately because type II pneumocytes depend on plasma carbonic anhydrase",
        ],
        answerIndex: 0,
        explanation:
          "Carbonic anhydrase accelerates CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻ inside red blood cells. Inhibiting this enzyme slows H⁺ generation in active muscle capillaries, keeping erythrocyte pH higher, blunting histidine protonation and the rightward Bohr shift, and thereby lowering O₂ dissociation at a given muscle pO₂. Students often misread inhibiting carbonic anhydrase as causing more acidity rather than less.",
        hints: [
          "Write the reaction catalysed by carbonic anhydrase: {{CO_2 + H_2O -> H_2CO_3 -> H^+ + HCO_3^-}}.",
          "If fewer {{H^+}} ions form rapidly inside the red blood cell, what happens to the magnitude of the Bohr shift?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "During brisk uphill cycling, a Wiggers pressure trace shows one complete cardiac cycle lasting {{0.50 s}}, and the cyclist's cardiac output is measured as {{10.8 dm^3 min^(-1)}}. What is the cyclist's **stroke volume**?",
        options: [
          "{{54 cm^3}}",
          "{{180 cm^3}}",
          "{{360 cm^3}}",
          "{{90 cm^3}}",
        ],
        answerIndex: 3,
        explanation:
          "First find heart rate: HR = 60 / 0.50 = 120 beats min⁻¹. Convert cardiac output to cm³ min⁻¹: 10.8 × 1000 = 10 800 cm³ min⁻¹. Rearranging CO = HR × SV gives SV = 10 800 / 120 = 90 cm³. Common calculation traps include multiplying 60 × 0.50 = 30 bpm (giving 360 cm³) or using 60 bpm (giving 180 cm³).",
        hints: [
          "Compute heart rate first using {{HR = 60 / T}}, where {{T = 0.50 s}}.",
          "Convert cardiac output from {{dm^3 min^(-1)}} to {{cm^3 min^(-1)}} (× 1000), then divide by HR.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transport-circulation-plants",
        question:
          "Immediately after the second heart sound (S2, 'dub') marks closure of the aortic semilunar valve at the start of ventricular diastole, the left ventricle enters **isovolumetric relaxation** where both valves are closed. Which pressure inequality holds during this brief interval?",
        options: [
          "Left ventricular pressure exceeds both aortic pressure and left atrial pressure",
          "Left atrial pressure exceeds left ventricular pressure, which in turn exceeds aortic pressure",
          "Aortic pressure exceeds left ventricular pressure, while left ventricular pressure still exceeds left atrial pressure",
          "Aortic pressure, left ventricular pressure, and left atrial pressure are all equal at zero kPa",
        ],
        answerIndex: 2,
        explanation:
          "Because ventricular pressure has just fallen *below* aortic pressure, the aortic semilunar valve has snapped shut; yet while the ventricle is still relaxing rapidly, its pressure remains *above* low atrial pressure, keeping the bicuspid AV valve shut too until ventricular pressure drops below atrial pressure and passive filling starts. Students frequently confuse isovolumetric relaxation (pressure falling between aortic and atrial levels) with ventricular ejection (pressure above aortic).",
        hints: [
          "Check the two valve conditions: for the aortic valve to stay closed, aortic P > ventricular P.",
          "For the AV valve to stay closed too, ventricular P must STILL be > atrial P.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "During a resting cardiac cycle (~{{0.80 s}}), most ventricular filling occurs **before** atrial systole even begins. What mechanical condition drives this passive ventricular filling?",
        options: [
          "Once relaxing ventricular pressure drops below atrial pressure during diastole, AV valves open passively and venous blood flows straight in",
          "Semilunar valves open backward during diastole so elastic aortic recoil refills the left ventricle",
          "Negative suction generated by lung inspiration pulls blood directly from systemic veins through closed AV valves",
          "Ventricular myocardium contracts outward during diastole to actively expand chamber volume like a syringe",
        ],
        answerIndex: 0,
        explanation:
          "During ventricular diastole (~0.4 s, before atrial systole), left ventricular pressure drops below left atrial pressure; the pressure gradient passively pushes the AV valve open so blood returning continuously from the veins streams into the relaxed ventricle—atrial systole (~0.1 s) merely tops up the final fraction of volume. A common misconception is assuming ventricles remain empty until atrial systole pumps all blood inside.",
        hints: [
          "Recall that heart valves respond purely passively to pressure differences across them.",
          "What happens the instant ventricular pressure falls beneath atrial pressure during diastole?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "transport-circulation-plants",
        question:
          "Chronic hypertension elevates capillary blood hydrostatic pressure to {{5.6 kPa}} at the arteriolar end and {{2.9 kPa}} at the venular end, while plasma oncotic pressure stays normal at {{3.3 kPa}}. What are the resulting net filtration pressures and tissue outcome?",
        options: [
          "Arteriolar: −2.3 kPa inward; venular: +0.4 kPa outward; causing severe dehydration of interstitial tissues",
          "Arteriolar: +2.3 kPa outward; venular: +2.9 kPa outward; halting all osmotic water return permanently",
          "Arteriolar: +3.3 kPa outward; venular: −3.3 kPa inward; leaving tissue fluid volume completely balanced",
          "Arteriolar: +2.3 kPa outward; venular: −0.4 kPa inward; excessive filtration and weak return promote tissue oedema",
        ],
        answerIndex: 3,
        explanation:
          "Using P_net = P_hydrostatic − P_oncotic: arteriolar end = 5.6 − 3.3 = +2.3 kPa (strong net ultrafiltration out, much higher than normal +1.0 kPa); venular end = 2.9 − 3.3 = −0.4 kPa (very weak osmotic reabsorption inward, vs normal −1.7 kPa). Because outward filtration far outweighs weak venular return and lymphatic drainage capacity, interstitial fluid builds up as oedema. Students often swap the subtraction order and misread positive vs negative signs.",
        hints: [
          "Apply {{P_net = P_hydrostatic - P_oncotic}} separately at the arteriolar end and venular end.",
          "Compare the huge outward push (+2.3 kPa) against the tiny inward pull (−0.4 kPa).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        question:
          "In a classic girdling (bark-ringing) experiment, a complete ring of outer bark containing **phloem** is removed around a young woody tree trunk while inner **xylem** remains intact. Which combination of effects develops over subsequent weeks?",
        options: [
          "Leaves wilt immediately from lack of water while roots swell rapidly with excess translocated sucrose",
          "Leaves remain turgid, stem tissue swells with accumulated sugars just above the ring, and roots eventually starve",
          "Xylem vessels invert flow downward to carry sucrose past the ring so neither leaves nor roots are affected",
          "Stem tissue swells strictly below the ring because transpiration pull draws sucrose downward from roots",
        ],
        answerIndex: 1,
        explanation:
          "Because inner lignified xylem remains intact, cohesion–tension continues supplying water to the canopy so leaves stay turgid. However, severing the outer phloem blocks downward pressure-flow translocation of sucrose from leaf sources to root sinks, causing sugars (and osmotic water) to accumulate and swell the bark directly *above* the ring while starving roots below. A common trap is predicting immediate leaf wilting or swelling below the ring.",
        hints: [
          "In a woody dicot stem, is phloem located toward the outer bark or at the central core?",
          "Trace what keeps moving inside intact inner xylem versus what backs up above the severed outer phloem.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "transport-circulation-plants",
        question:
          "A single mature leaf midway up a flowering plant is briefly exposed to radioactive ¹⁴CO₂ in sunlight. Hours later, autoradiography detects ¹⁴C-labelled sucrose both in developing flowers above the leaf and in growing root tips below it. What does this demonstrate?",
        options: [
          "Phloem sap moves passively under negative tension solely from deep roots toward illuminated leaves",
          "Xylem vessels transport dissolved organic sugars upward while companion cells push glucose downward",
          "Phloem translocates photosynthetic products bidirectionally from a source leaf simultaneously to upper and lower sinks",
          "Carbon dioxide gas diffuses directly through dead sieve plates to be fixed into starch inside dark roots",
        ],
        answerIndex: 2,
        explanation:
          "Detecting ¹⁴C-labelled sucrose moving simultaneously upward to flower sinks and downward to root sinks from the same photosynthesizing source leaf directly demonstrates **bidirectional source-to-sink translocation** in phloem (in contrast to unidirectional root-to-leaf xylem flow). A frequent misconception is claiming phloem can only move sugars downward toward roots.",
        hints: [
          "Note that labelled sucrose travelled BOTH upward (to flowers) and downward (to roots) from one leaf.",
          "Contrast xylem directionality with phloem directionality.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        question:
          "At a photosynthesizing leaf source, how do mitochondria-rich **companion cells** use ATP to concentrate sucrose inside phloem sieve tubes against a steep concentration gradient?",
        options: [
          "ATP binds directly to sucrose molecules, converting them into hydrophobic lipids that diffuse across membranes",
          "Companion cells pump water out of xylem using ATP so vacuum suction drags sucrose passively through plasmodesmata",
          "ATP hydrolyses starch inside dead sieve plates to force sucrose down its concentration gradient",
          "Proton pumps actively export H⁺ ions using ATP, creating an H⁺ gradient that powers H⁺/sucrose cotransport inward",
        ],
        answerIndex: 3,
        explanation:
          "Companion cells use ATP-driven H⁺-ATPase proton pumps to pump H⁺ ions out of the cell into the cell wall space (apoplast). As H⁺ ions diffuse back down their electrochemical gradient through H⁺/sucrose cotransporter proteins, they drag sucrose into the companion cell and sieve tube against its concentration gradient—active loading that powers Münch pressure flow. Students often mistakenly think water is pumped actively or that sucrose enters purely by passive diffusion.",
        hints: [
          "Recall the exact ion actively pumped out of companion cells by ATP-dependent pumps in the guide.",
          "Link that electrochemical ion gradient to secondary active cotransport of sucrose.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "muscle-motility-hl",
        diagram: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relaxed sarcomere diagram showing total length 2.55 micrometres, A-band 1.60 micrometres, and central H-zone 0.65 micrometres">
  <rect x="0" y="0" width="380" height="155" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
  <line x1="36" y1="26" x2="36" y2="104" stroke="#112416" stroke-width="4"/>
  <line x1="344" y1="26" x2="344" y2="104" stroke="#112416" stroke-width="4"/>
  <text x="36" y="19" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Z</text>
  <text x="344" y="19" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Z</text>
  <line x1="190" y1="30" x2="190" y2="100" stroke="var(--ink-2)" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="36" y1="42" x2="151" y2="42" stroke="#0284c7" stroke-width="3"/>
  <line x1="36" y1="65" x2="151" y2="65" stroke="#0284c7" stroke-width="3"/>
  <line x1="36" y1="88" x2="151" y2="88" stroke="#0284c7" stroke-width="3"/>
  <line x1="229" y1="42" x2="344" y2="42" stroke="#0284c7" stroke-width="3"/>
  <line x1="229" y1="65" x2="344" y2="65" stroke="#0284c7" stroke-width="3"/>
  <line x1="229" y1="88" x2="344" y2="88" stroke="#0284c7" stroke-width="3"/>
  <rect x="93" y="50" width="194" height="7" rx="3" fill="#dc2626"/>
  <rect x="93" y="73" width="194" height="7" rx="3" fill="#dc2626"/>
  <line x1="151" y1="32" x2="229" y2="32" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="190" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">H = 0.65 μm</text>
  <line x1="93" y1="112" x2="287" y2="112" stroke="#dc2626" stroke-width="1.8"/>
  <text x="190" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">A-band = 1.60 μm</text>
  <line x1="36" y1="134" x2="344" y2="134" stroke="var(--ink-2)" stroke-width="1.5"/>
  <text x="190" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Relaxed sarcomere = 2.55 μm</text>
</svg>`,
        question:
          "The relaxed sarcomere shown measures {{2.55 μm}} between Z-lines, with an A-band of {{1.60 μm}} and an H-zone of {{0.65 μm}}. If contraction halts the instant opposing thin actin tips meet at the M-line (H-zone = {{0.00 μm}}), what is the contracted sarcomere length?",
        options: [
          "{{1.60 μm}}",
          "{{1.90 μm}}",
          "{{1.25 μm}}",
          "{{2.225 μm}}",
        ],
        answerIndex: 1,
        explanation:
          "Using the sarcomere identity ΔL_sarcomere = ΔH: when the H-zone shrinks from 0.65 μm down to 0.00 μm (ΔH = 0.65 μm), the entire sarcomere shortens by the exact same 0.65 μm, reaching 2.55 − 0.65 = 1.90 μm (equal to twice the 0.95 μm actin length). Common errors are assuming minimal length equals the A-band (1.60 μm) or subtracting only half the H-zone (2.55 − 0.325 = 2.225 μm).",
        hints: [
          "Recall {{Delta L_sarcomere = Delta I = Delta H}}.",
          "How much does the H-zone shrink as it drops from {{0.65 μm}} to {{0.00 μm}}? Subtract that exact amount from {{2.55 μm}}.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "muscle-motility-hl",
        question:
          "A skeletal muscle myofibril consists of 600 identical sarcomeres arranged end-to-end. Each sarcomere measures {{2.40 μm}} when relaxed and shortens to {{1.95 μm}} during maximal contraction. What is the **contracted total length** of the myofibril in millimetres?",
        options: [
          "{{1.17 mm}}",
          "{{0.27 mm}}",
          "{{1.44 mm}}",
          "{{11.7 mm}}",
        ],
        answerIndex: 0,
        explanation:
          "Multiply 600 sarcomeres by the contracted length per sarcomere (1.95 μm): 600 × 1.95 = 1170 μm. Convert micrometres to millimetres by dividing by 1000: 1170 / 1000 = 1.17 mm. Common traps are calculating the relaxed length (600 × 2.40 = 1.44 mm), calculating only the shortening change (600 × 0.45 = 0.27 mm), or dividing by 100 instead of 1000 (11.7 mm).",
        hints: [
          "Multiply the number of sarcomeres (600) by the contracted sarcomere length ({{1.95 μm}}).",
          "Convert micrometres to millimetres using {{1 mm = 1000 μm}}.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "muscle-motility-hl",
        question:
          "An experimental drug blocks **myosin ATPase catalysis** (preventing ATP hydrolysis to ADP + {{P_i}}) while still allowing fresh intact ATP molecules to bind normally to myosin heads. What happens inside an active sarcomere?",
        options: [
          "Cross-bridges lock permanently onto actin in rigor mortis because ATP can no longer detach myosin",
          "Power strokes accelerate continuously because intact ATP directly pushes actin filaments toward the M-line",
          "Bound cross-bridges detach when ATP binds, but myosin heads cannot re-cock, stalling further power strokes in a relaxed state",
          "Troponin detaches permanently from actin so Ca²⁺-ATPase pumps stop returning calcium to the sarcoplasmic reticulum",
        ],
        answerIndex: 2,
        explanation:
          "Keep ATP's two cross-bridge steps distinct: **ATP binding** detaches myosin from actin, whereas **ATP hydrolysis** (ATP → ADP + Pᵢ) supplies energy to re-cock the head. Because ATP still binds normally here, myosin detaches cleanly (no rigor mortis!), yet blocking hydrolysis prevents re-cocking so no new power strokes can run. Students commonly lump detachment and re-cocking together and mistakenly predict rigor mortis.",
        hints: [
          "Separate ATP *binding* (detachment) from ATP *hydrolysis* (re-cocking the myosin head).",
          "If ATP still binds normally, can a cross-bridge detach? If ATP cannot be hydrolysed, can the head swing back into its cocked high-energy state?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "muscle-motility-hl",
        question:
          "A rare genetic mutation destroys the {{Ca^(2+)}}-binding sites on skeletal-muscle **troponin** while leaving T-tubules, sarcoplasmic reticulum channels, and myosin ATPase intact. What is the immediate effect when a motor-neuron action potential fires?",
        options: [
          "Ca²⁺ binds directly to tropomyosin instead, producing a normal full-strength power stroke",
          "SR releases Ca²⁺ normally, but tropomyosin stays covering actin binding sites so cross-bridges cannot form",
          "Myosin heads detach from the M-line and slide outward past the Z-lines to stretch the I-band",
          "The muscle enters irreversible rigor mortis because actin sites remain permanently exposed without Ca²⁺",
        ],
        answerIndex: 1,
        explanation:
          "Action-potential propagation and SR Ca²⁺ release still occur, but without Ca²⁺ binding to troponin, troponin cannot undergo the conformational shift required to pull tropomyosin off actin's myosin-binding sites—preventing cross-bridge attachment and causing flaccid paralysis. A classic IB exam error is claiming Ca²⁺ binds directly to tropomyosin rather than via troponin.",
        hints: [
          "Which protein is the direct Ca²⁺ sensor on thin filaments, and what protein does it shift aside?",
          "If tropomyosin never moves off actin, can cocked myosin heads form cross-bridges?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "muscle-motility-hl",
        question:
          "If proteolytic enzymes selectively cleave **titin** molecules inside a stretched skeletal muscle fibre while leaving actin, myosin, and Z-lines intact, which mechanical defect follows immediately?",
        options: [
          "Myosin ATPase can no longer hydrolyse ATP because titin supplies inorganic phosphate to every myosin head",
          "Tropomyosin permanently leaves actin binding sites, locking every sarcomere in continuous active contraction",
          "T-tubules disconnect from the sarcolemma, stopping action potentials from reaching the neuromuscular junction",
          "Thick myosin filaments lose central alignment, passive elastic recoil drops, and sarcomeres risk over-extension",
        ],
        answerIndex: 3,
        explanation:
          "Titin is the giant molecular spring tethering thick myosin filaments to each Z-line: it centres the A-band inside the sarcomere, resists over-stretching, and generates passive elastic recoil when stretched. Cleaving titin destabilizes myosin alignment and leaves sarcomeres vulnerable to mechanical over-extension. Students sometimes confuse titin with tropomyosin or extracellular tendon collagen.",
        hints: [
          "Recall the three mechanical jobs of titin connecting thick myosin filaments to the Z-lines.",
          "Eliminate electrical conduction (T-tubules) and regulatory Ca²⁺ switches (troponin/tropomyosin).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "muscle-motility-hl",
        question:
          "After motor-neuron firing stops in a flexed biceps muscle and {{Ca^(2+)}}-ATPase pumps clear sarcoplasmic {{Ca^(2+)}}, why do its contracted sarcomeres NOT lengthen back out by myosin heads pushing actin outward?",
        options: [
          "Myosin heads detach from the M-line during relaxation and dissolve into the sarcoplasmic reticulum",
          "ATP synthesis ceases immediately during relaxation so tropomyosin cannot slide back over actin sites",
          "Myosin power strokes can only pull actin inward; lengthening requires passive recoil plus antagonistic triceps contraction",
          "Articular cartilage locks the elbow joint rigid whenever calcium ions re-enter the sarcoplasmic reticulum",
        ],
        answerIndex: 2,
        explanation:
          "Cross-bridge geometry permits myosin heads to pull thin actin filaments exclusively inward toward the M-line—they can never push Z-lines apart. Once Ca²⁺ is pumped back into the SR and tropomyosin re-covers actin, full re-extension relies on minor elastic recoil (titin) and contraction of the antagonistic partner muscle (triceps) pulling the joint in the opposite direction. A frequent misconception is imagining relaxed sarcomeres actively pushing themselves longer.",
        hints: [
          "In which single direction can myosin cross-bridges ever pull thin actin filaments?",
          "Connect sarcomere re-extension to why skeletal muscles are arranged in antagonistic pairs.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "muscle-motility-hl",
        question:
          "How do the structural anatomy and mechanical trade-off of the human **hip joint** compare with the **elbow or knee joint**?",
        options: [
          "The hip's spherical ball-and-socket allows multi-planar rotation (trading some stability for mobility), whereas hinge joints restrict motion mainly to one flexion–extension plane",
          "The hip's hinge design restricts motion strictly to one plane for heavy lifting, whereas the elbow's ball-and-socket permits full 360° circumduction",
          "The hip lacks articular cartilage and synovial fluid to keep its socket tight, whereas the knee relies exclusively on fluid pressure with no ligaments",
          "The hip uses antagonistic smooth muscles inside bone marrow, whereas the knee uses inelastic ligaments to generate active flexion force",
        ],
        answerIndex: 0,
        explanation:
          "Both are lubricated synovial joints stabilized by joint capsules and bone-to-bone ligaments, but their articulating shapes create opposite trade-offs: the hip's rounded femoral head inside the cup-shaped acetabulum permits flexion, extension, abduction, adduction, and rotation across multiple planes, whereas hinge joints (elbow, knee) constrain motion chiefly to flexion–extension in a single plane for focused stability. A common error is swapping hinge vs ball-and-socket classification or saying ligaments generate active force.",
        hints: [
          "Classify hip versus knee/elbow into ball-and-socket versus hinge synovial joints.",
          "Remember that all synovial joints share articular cartilage, synovial fluid, and stabilizing bone-to-bone ligaments.",
        ],
      },
    ],
  },
];
