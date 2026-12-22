import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // PAPER P3 — Written Paper 3 (SL Core Application & Experimental Skills, 10 Qs)
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "gas-exchange-haemoglobin",
        marks: 2,
        question:
          "Premature newborns frequently experience breathing distress because their **type II pneumocytes** are not yet fully functional. Outline how a deficiency of their secretion impairs alveolar mechanics.",
        modelAnswer:
          "Mature cuboidal type II cells secrete amphipathic pulmonary surfactant into the thin water film lining the alveoli to disrupt hydrogen bonding and lower surface tension. Without adequate surfactant, high cohesive surface tension pulls the moist walls inward, causing alveoli to collapse during exhalation so each breath requires severe muscular effort to re-inflate them.",
        markScheme: [
          {
            point: "Names pulmonary surfactant as the amphipathic secretion that disrupts hydrogen bonds and lowers water surface tension",
            keywords: ["surfactant", "surface tension"],
          },
          {
            point: "Without surfactant, alveoli collapse during exhalation / resist re-inflation",
            keywords: ["collapse", "re-inflate"],
          },
        ],
        commonError:
          "Confusing type I pneumocytes (flat squamous diffusion lining) with type II pneumocytes (surfactant-secreting cells), or claiming surfactant actively pumps oxygen across the alveolar wall.",
        hints: [
          "Name the specific amphipathic phospholipid-protein film released by type II pneumocytes.",
          "Explain what cohesive hydrogen bonds in the moist alveolar lining would do during exhalation without it.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        marks: 4,
        question:
          "Explain the physiological and structural mechanism by which leaf guard cells **open** a stoma upon exposure to morning sunlight.",
        modelAnswer:
          "Light activates membrane proton pumps in the guard cells, driving active uptake of potassium ions (K⁺) into the cytoplasm and vacuole. Elevated solute concentration makes internal water potential more negative than neighbouring epidermal cells, drawing water inward by osmosis. Rising internal turgor pressure expands the cells, and because each guard cell has an unevenly thickened inner cellulose wall plus radially oriented cellulose microfibrils, the thinner outer walls stretch more and bow the pair outward to open the central pore.",
        markScheme: [
          {
            point: "Proton pumps drive active uptake of potassium ions (K⁺) into guard cells",
            keywords: ["proton pump", "potassium", "k+"],
          },
          {
            point: "Increased solute concentration lowers water potential inside guard cells",
            keywords: ["water potential", "more negative"],
          },
          {
            point: "Water enters by osmosis, increasing turgor pressure (guard cells become turgid)",
            keywords: ["osmosis", "turgor", "turgid"],
          },
          {
            point: "Unevenly thickened inner cellulose walls and radial microfibrils cause guard cells to bow outward and open the pore",
            keywords: ["thicker inner", "thickened inner", "microfibril", "bow"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant physiological or structural explanation of stomatal opening." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions water entry or turgor without linking K⁺ uptake, water potential, or asymmetric cell walls." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly chains proton-pump K⁺ uptake → lowered water potential → osmotic turgor → unevenly thickened inner walls/radial microfibrils bowing outward." },
        ],
        commonError:
          "Stating that water moves into guard cells by active transport rather than osmosis, or omitting how unevenly thickened inner walls cause outward bowing instead of uniform spherical swelling.",
        hints: [
          "Trace the four-step causal chain: ion uptake → water potential → osmosis/turgor → cell-wall geometry.",
          "Specify which wall of the guard cell (inner pore-facing vs outer) is thicker and mention radial cellulose microfibrils.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "gas-exchange-haemoglobin",
        marks: 3,
        question:
          "Distinguish between human **quiet resting expiration** and **forced expiration**, and explain why a simple spirometer cannot directly measure **residual volume**.",
        modelAnswer:
          "Quiet resting expiration is largely passive: once the diaphragm domes upward and external intercostals relax, elastic recoil of the lungs and thorax lowers thoracic volume and raises alveolar pressure slightly above atmospheric so air exits. Forced expiration actively recruits the internal intercostals (pulling the ribcage sharply down and inward) and abdominal wall muscles (pushing viscera upward) to expel expiratory reserve air under high positive pressure. Because a simple spirometer records only air physically exhaled through the mouthpiece, residual air (~1.2 dm³) that remains permanently trapped inside alveoli to prevent collapse cannot be measured directly.",
        markScheme: [
          {
            point: "Quiet expiration is passive, driven by relaxation of diaphragm/external intercostals and elastic recoil of lungs/thorax",
            keywords: ["passive", "elastic recoil"],
          },
          {
            point: "Forced expiration involves active contraction of internal intercostals and abdominal muscles pulling ribcage sharply down/in",
            keywords: ["internal intercostal", "abdominal"],
          },
          {
            point: "Residual air stays permanently trapped in alveoli (preventing collapse) and cannot be exhaled into the spirometer mouthpiece",
            keywords: ["trapped", "cannot be exhaled", "mouthpiece", "collapse"],
          },
        ],
        commonError:
          "Claiming that internal intercostal muscles contract during quiet resting breathing, or writing 'intercostals' without specifying external versus internal.",
        hints: [
          "Contrast passive elastic recoil at rest with active recruitment of internal intercostals and abdominals.",
          "Consider what air a simple spirometer mouthpiece is actually able to collect.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        marks: 3,
        question:
          "Explain why a bubble potometer does not directly measure a leafy shoot's true transpiration rate, and outline **two** experimental setup precautions needed to obtain reliable readings, giving a reason for each.",
        modelAnswer:
          "A potometer actually measures the rate of water uptake at the cut stem base rather than water vapour loss from leaves; although over 95% of absorbed water transpires, roughly 1–5% is retained inside cells for photosynthesis, hydrolysis reactions, and maintaining turgor, so uptake slightly overestimates true transpiration. To ensure reliable data, the leafy stem must be cut obliquely under water so air bubbles cannot enter xylem vessels and break the cohesive water column, and every tubing joint must be sealed airtight (e.g. with petroleum jelly) so leaks do not introduce false bubble movement.",
        markScheme: [
          {
            point: "Measures water uptake rather than transpiration directly, as ~1–5% of absorbed water is retained for photosynthesis, hydrolysis, or cell turgor",
            keywords: ["water uptake", "photosynthesis", "turgor"],
          },
          {
            point: "One precaution with its reason: cut the stem under water (no air enters the xylem) / make every joint airtight (no leaks) / dry the leaves (no water film) / let the shoot settle before timing (steady uptake) / keep light, temperature and air movement constant (they change the rate)",
            keywords: ["under water", "underwater", "air bubble", "cohesive"],
          },
          {
            point: "A second, different precaution with its reason: cut the stem under water / airtight joints / dry leaves / time to settle / constant conditions",
            keywords: ["airtight", "petroleum jelly", "seal", "leak", "equilibrate"],
          },
        ],
        commonError:
          "Writing that a potometer directly measures transpiration without noting metabolic/turgor water retention, or failing to link cutting underwater to preventing air entry into xylem.",
        hints: [
          "Compare water entering the cut stem with water evaporating as vapour from stomata—what happens to the small retained fraction?",
          "Name two practical steps that keep the continuous xylem water column intact and free of leaks.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "transport-circulation-plants",
        marks: 4,
        question:
          "Predict and explain the separate effects of (i) directing an electric fan breeze across a leafy shoot and (ii) enclosing the same shoot in a water-misted transparent bag on its transpiration rate.",
        modelAnswer:
          "Directing a steady fan breeze across the foliage increases transpiration rate because moving air continuously sweeps away the still, humid boundary layer of water vapour clinging outside open stomata. Removing this humid air steepens the water-vapour concentration gradient between moist spongy mesophyll air spaces and external air, accelerating outward diffusion. Conversely, enclosing the shoot inside a misted transparent bag reduces transpiration rate because trapped moisture raises ambient relative humidity around the stomata, flattening the water-vapour diffusion gradient and slowing evaporation.",
        markScheme: [
          {
            point: "Fan increases transpiration rate by sweeping away the humid boundary layer outside stomata",
            keywords: ["boundary layer", "sweeps away", "removes humid"],
          },
          {
            point: "Wind steepens the water-vapour concentration gradient between internal air spaces and outside air, speeding diffusion",
            keywords: ["steepen", "steeper", "concentration gradient"],
          },
          {
            point: "Misted bag decreases transpiration rate by increasing ambient humidity around the leaves",
            keywords: ["humidity", "reduces", "decreases"],
          },
          {
            point: "High external humidity flattens / reduces the water-vapour diffusion gradient out through stomata",
            keywords: ["flattening", "smaller gradient", "reduces the gradient", "slowing evaporation"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid prediction or physical explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly predicts direction of change (up vs down) without explaining boundary layers or diffusion gradients." },
          { band: "3–4", marks: [3, 4], descriptor: "Predicts both directions accurately and explicitly links moving air and external humidity to the leaf-to-air water-vapour concentration gradient." },
        ],
        commonError:
          "Stating loosely that wind 'blows water out of leaves' instead of explaining that wind strips away the humid boundary layer to steepen the diffusion gradient.",
        hints: [
          "Frame both explanations explicitly around Fick's diffusion gradient for water vapour across stomata.",
          "Use the exact term 'humid boundary layer' for the wind treatment.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q06",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        marks: 4,
        question:
          "Explain why the mammalian **left ventricle** possesses a much thicker muscular wall than the **right ventricle** even though both chambers eject identical blood volumes per beat, and state the role of the **septum**.",
        modelAnswer:
          "The left ventricle pumps oxygenated blood through the long, high-resistance systemic circuit reaching the entire body, so its thick myocardium must generate high systolic blood pressure (~16 kPa) to overcome systemic vascular resistance and sustain rapid perfusion. By contrast, the right ventricle pumps blood only a short distance across low-resistance lung capillaries; a thinner wall keeps pulmonary pressure safely low, protecting fragile one-cell-thick alveolar capillaries from fluid leakage and pulmonary oedema. The complete muscular septum separates the left and right chambers to prevent oxygenated and deoxygenated blood from mixing and to preserve the pressure difference between the two loops.",
        markScheme: [
          {
            point: "Left ventricle has thicker myocardium to generate much higher systolic pressure overcoming high systemic vascular resistance across the whole body",
            keywords: ["high systolic", "higher pressure", "systemic", "resistance"],
          },
          {
            point: "Right ventricle perfuses only the short, low-resistance pulmonary circuit to nearby lungs",
            keywords: ["short distance", "pulmonary", "lower pressure", "low-resistance"],
          },
          {
            point: "Keeping pulmonary pressure low protects delicate alveolar capillaries from fluid leakage / oedema",
            keywords: ["oedema", "edema", "alveoli", "delicate", "fragile"],
          },
          {
            point: "Complete septum prevents mixing of oxygenated and deoxygenated blood (and maintains separate circuit pressures)",
            keywords: ["mixing", "oxygenated and deoxygenated", "separate"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant anatomical or haemodynamic explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes left pumps further than right without linking pressure, alveolar protection, or septal separation." },
          { band: "3–4", marks: [3, 4], descriptor: "Links thicker left myocardium to high systemic pressure/resistance, thinner right wall to protecting alveoli from oedema, and septum to preventing blood mixing." },
        ],
        commonError:
          "Claiming the left ventricle has a thicker wall because it pumps a larger volume of blood per beat—both ventricles eject the exact same stroke volume, differing only in generated pressure.",
        hints: [
          "Compare the vascular resistance and distance of the systemic loop versus the pulmonary loop.",
          "Explain why pushing high aortic pressure (~16 kPa) directly into lung capillaries would be dangerous for gas exchange.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q07",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adaptation-biomes-niches",
        marks: 3,
        question:
          "Distinguish among **obligate aerobes**, **obligate anaerobes**, and **facultative anaerobes** in terms of oxygen tolerance and metabolic pathways, naming one biological example.",
        modelAnswer:
          "Obligate aerobes strictly require molecular oxygen to survive because they depend on aerobic cellular respiration to synthesize ATP. Obligate anaerobes—such as Clostridium bacteria or deep-sediment methanogens—are poisoned by molecular oxygen and survive exclusively in anoxic environments using anaerobic respiration or fermentation. Facultative anaerobes—such as baker's yeast (Saccharomyces) or Escherichia coli—flexibly respire aerobically whenever oxygen is present and switch to anaerobic fermentation when oxygen runs out.",
        markScheme: [
          {
            point: "Obligate aerobes strictly require oxygen for aerobic respiration",
            keywords: ["require", "aerobic respiration", "aerobic cellular"],
          },
          {
            point: "Obligate anaerobes are poisoned/killed by oxygen and use exclusively anaerobic respiration or fermentation",
            keywords: ["poisoned", "killed", "anoxic", "fermentation"],
          },
          {
            point: "Facultative anaerobes switch between aerobic respiration (with O₂) and anaerobic pathways (without O₂), with valid named example (Clostridium, methanogens, yeast/Saccharomyces, or E. coli)",
            keywords: ["switch", "clostridium", "yeast", "saccharomyces", "coli", "methanogen"],
          },
        ],
        commonError:
          "Writing that obligate anaerobes merely 'do not need' oxygen instead of noting that molecular oxygen is toxic to them, or omitting a named biological example.",
        hints: [
          "Clarify the difference between 'obligate' (strict requirement or toxicity) and 'facultative' (metabolic flexibility).",
          "Recall named guide examples such as *Clostridium*, methanogens, *Saccharomyces* (yeast), or *E. coli*.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "adaptation-biomes-niches",
        marks: 4,
        question:
          "Compare and contrast **holozoic heterotrophs**, **saprotrophs**, and **mixotrophs**, explaining why carnivorous bog plants digest insects even though they possess chlorophyll.",
        modelAnswer:
          "All three nutritional guilds obtain at least some organic molecules or essential nutrients from other organisms rather than relying exclusively on inorganic photoautotrophy. Holozoic heterotrophs (most animals) ingest solid organic food internally and digest it inside a gut before absorbing products, whereas saprotrophs (fungi and decomposer bacteria) secrete digestive enzymes externally onto dead organic matter and absorb the soluble breakdown products across cell membranes. Mixotrophs—such as Euglena or carnivorous Venus flytraps and pitcher plants—combine both autotrophic photosynthesis and heterotrophic nutrition. In acidic, waterlogged bog soils where microbial nitrification is suppressed, carnivorous plants digest insect proteins specifically to acquire scarce mineral nitrogen rather than carbon or energy.",
        markScheme: [
          {
            point: "Similarity: all obtain organic compounds or nutrients heterotrophically from external biological sources (not strictly photoautotrophic)",
            keywords: ["organic", "heterotroph", "nutrients from"],
          },
          {
            point: "Contrast holozoic (internal ingestion and digestion in animals) vs saprotrophic (external enzyme secretion and absorption in fungi/bacteria)",
            keywords: ["internal", "external", "secrete", "fungi"],
          },
          {
            point: "Mixotrophs combine both autotrophic photosynthesis and heterotrophic feeding (e.g. Euglena, pitcher plants, Venus flytraps)",
            keywords: ["combine", "photosynthesis", "euglena", "flytrap", "pitcher"],
          },
          {
            point: "Carnivorous bog plants digest insects specifically to obtain scarce mineral nitrogen in nutrient-poor acidic bogs (not energy/glucose)",
            keywords: ["nitrogen", "acidic", "bog"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate nutritional classification or explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Defines one or two nutrition modes broadly without contrasting internal vs external digestion or explaining bog nitrogen." },
          { band: "3–4", marks: [3, 4], descriptor: "Includes a shared feature, accurately contrasts internal holozoic vs external saprotrophic vs dual mixotrophic feeding, and links insectivory to scarce bog nitrogen." },
        ],
        commonError:
          "Claiming carnivorous plants digest insects to gain glucose or ATP instead of nitrogen, or failing to specify external enzyme secretion for saprotrophs.",
        hints: [
          "'Compare and contrast' requires at least one similarity alongside clear structural/functional differences.",
          "Contrast *where* digestion happens (internal gut vs external substrate) and explain which element is missing in acidic peat bogs.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adaptation-biomes-niches",
        marks: 4,
        question:
          "Explain how fossil mammalian **dentition** reveals whether an extinct species was a grazing herbivore, carnivore, or omnivore, and outline one chemical strategy plants use to deter herbivores.",
        modelAnswer:
          "Grazing herbivores display broad, flat, ridged molars designed to grind tough fibrous plant cellulose sideways, typically paired with a toothless diastema gap behind cropping incisors to let the tongue manipulate foliage. Carnivores exhibit long pointed canines for seizing and killing prey along with sharp blade-like carnassial cheek teeth that shear past each other like scissors to slice flesh and tendons. Omnivores (including hominins) combine generalized incisors, modest canines, and rounded bunodont molars suitable for mixed diets of plant matter and meat. To counter herbivory, plants evolve toxic secondary metabolites—such as bitter alkaloids or protein-binding tannins—alongside physical spines, driving specialist herbivores to evolve counteracting detoxification enzymes.",
        markScheme: [
          {
            point: "Herbivores: broad flat ridged molars for grinding cellulose plus a diastema gap",
            keywords: ["diastema", "flat", "grinding", "cellulose"],
          },
          {
            point: "Carnivores: long pointed canines for seizing prey and blade-like carnassials for shearing flesh",
            keywords: ["carnassial", "canine", "shear", "flesh"],
          },
          {
            point: "Omnivores: generalized incisors, modest canines, and rounded bunodont molars for mixed diets",
            keywords: ["bunodont", "generalized", "mixed"],
          },
          {
            point: "Chemical plant defence: toxic secondary metabolites such as alkaloids or tannins (driving herbivore detoxification arms race)",
            keywords: ["secondary metabolite", "alkaloid", "tannin", "detoxification"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant dental or plant-defence biology." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions sharp vs flat teeth vaguely without exact IB terms (diastema, carnassials, bunodont) or secondary metabolites." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly matches herbivore (ridged molars/diastema), carnivore (canines/carnassials), and omnivore (bunodont) dentition to diet plus toxic secondary metabolites." },
        ],
        commonError:
          "Referring only to 'sharp teeth vs flat teeth' without naming specific anatomical adaptations such as diastema, carnassials, bunodont molars, and secondary metabolites (alkaloids/tannins).",
        hints: [
          "Match each dietary group to its signature named tooth structures: diastema/ridged molars, canines/carnassials, bunodont molars.",
          "Recall two named classes of toxic plant secondary metabolites from B4.2.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "adaptation-biomes-niches",
        marks: 5,
        question:
          "Compare and contrast the abiotic climate profiles and dominant plant adaptations of the **taiga (boreal forest)** and **Arctic tundra**, explaining why tall trees fail to establish in tundra.",
        modelAnswer:
          "Both high-latitude biomes endure long, harsh freezing winters, short growing seasons, and low solar angles that select for cold-tolerant vegetation and insulated animals. However, their Whittaker climate profiles diverge sharply: taiga experiences slightly warmer summers and moderate annual precipitation (400–800 mm), whereas Arctic tundra stays below 0 °C mean annual temperature with arid precipitation (<250 mm yr⁻¹). Taiga supports dense evergreen coniferous forests whose waxy needle leaves curb winter water loss and whose conical canopies shed heavy snow without breaking branches. In contrast, Arctic tundra is dominated by low-growing cushion plants that hug the ground to resist freezing wind chill, because permanently frozen subsoil (permafrost) physically prevents deep woody tree roots from penetrating and anchoring tall trunks.",
        markScheme: [
          {
            point: "Similarity: both are high-latitude cold biomes with long freezing winters and short growing seasons",
            keywords: ["long", "freezing", "cold", "winter"],
          },
          {
            point: "Climate contrast: taiga receives moderate precipitation (400–800 mm) vs drier, colder tundra (<0 °C mean, <250 mm yr⁻¹)",
            keywords: ["400", "800", "250", "precipitation"],
          },
          {
            point: "Taiga plant adaptations: evergreen conifers with waxy needle leaves (cutting water loss) and conical snow-shedding canopies",
            keywords: ["conifer", "needle", "conical", "snow"],
          },
          {
            point: "Tundra plant adaptations: treeless low-growing cushion plants minimizing exposure to freezing wind chill",
            keywords: ["cushion", "wind chill", "low-growing"],
          },
          {
            point: "Permafrost (permanently frozen subsoil) blocks deep root penetration needed to anchor and supply tall trees",
            keywords: ["permafrost", "frozen subsoil", "deep root"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No creditworthy biome comparison." },
          { band: "1–2", marks: [1, 2], descriptor: "States both are cold with minimal quantitative climate data or named plant adaptations." },
          { band: "3–4", marks: [3, 4], descriptor: "Contrasts coniferous taiga and treeless tundra accurately, missing either similarity, precipitation ranges, or permafrost root mechanism." },
          { band: "5", marks: [5, 5], descriptor: "Balanced similarity plus quantitative Whittaker climate contrast, waxy needles/conical canopies vs cushion plants, and permafrost root limitation." },
        ],
        commonError:
          "Treating taiga and tundra as identical frozen treeless wastelands, or forgetting to link tundra's lack of trees specifically to permafrost blocking deep root anchoring.",
        hints: [
          "Open with a climate similarity before quoting exact precipitation ranges from the Whittaker chart (400–800 mm vs <250 mm).",
          "Contrast evergreen coniferous adaptations (needles, conical shape) against tundra cushion plants and permafrost.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER P4 — Written Paper 4 (HL Extension & Synthesis, 10 Qs)
  // ===========================================================================
  {
    id: "b3-b4-form-organisms-ecosystems-p4",
    title: "Written Set 4",
    level: "HL",
    questions: [
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        marks: 3,
        question:
          "Explain why adult haemoglobin (HbA) generates a **sigmoidal (S-shaped)** oxygen dissociation curve and how its steep mid-region ({{2}}–{{6 kPa}}) benefits active tissues.",
        modelAnswer:
          "Adult haemoglobin is a quaternary tetramer of four polypeptide subunits, each bearing an Fe²⁺ haem group that binds one O₂ molecule reversibly. Binding the first O₂ molecule triggers a conformational change across the tetramer (positive cooperativity) that sharply increases the oxygen affinity of the second and third subunits, producing the S-shaped curve. At pulmonary capillary tensions (~13 kPa), the flat upper plateau keeps blood ~97–98% saturated, while across the steep mid-region (2–6 kPa) even a small drop in respiring tissue pO₂ unloads a massive fraction of carried oxygen automatically.",
        markScheme: [
          {
            point: "Quaternary tetramer with four subunits / four Fe²⁺ haem groups each binding one O₂ reversibly",
            keywords: ["tetramer", "four", "haem"],
          },
          {
            point: "Positive cooperative binding: first O₂ induces a conformational change increasing affinity of remaining subunits for subsequent O₂",
            keywords: ["cooperative", "cooperativity", "conformational", "affinity"],
          },
          {
            point: "Physiological benefit: stays ~97–98% saturated at lung pO₂ (~13 kPa) while unloading a large fraction of O₂ for a small drop in active tissue pO₂",
            keywords: ["plateau", "unload", "small drop", "97"],
          },
        ],
        commonError:
          "Writing that all four oxygen molecules bind simultaneously in one step, or failing to connect the steep 2–6 kPa slope directly to sensitive O₂ unloading in respiring tissues.",
        hints: [
          "Link tetrameric structure to sequential conformational shifts (positive cooperativity).",
          "Contrast what happens at high alveolar {{pO_2}} (~13 kPa) with the steep middle delivery zone (2–6 kPa).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q02",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "gas-exchange-haemoglobin",
        marks: 4,
        question:
          "Bar-headed geese cross the Himalayas at altitudes that can exceed 6000 m, where ambient {{pO_2}} is less than half that at sea level. Analyse how their haemoglobin dissociation curve differs from that of sea-level birds, including the **loading advantage**, the **unloading trade-off** and how their flight muscles can compensate for it.",
        modelAnswer:
          "Amino-acid substitutions in bar-headed goose haemoglobin shift its oxygen dissociation curve to the left compared with sea-level relatives, giving it a lower P₅₀ and higher affinity for O₂. This left shift allows blood passing through hypoxic high-altitude lungs to achieve high percentage O₂ saturation despite drastically reduced alveolar pO₂. However, the exact same tight O₂ affinity creates a physiological trade-off in systemic capillaries: at a given moderate tissue pO₂, haemoglobin clings more firmly to bound oxygen and releases a smaller percentage than sea-level haemoglobin. Flight muscles compensate by driving intracellular pO₂ extremely low through dense capillarity and exploiting a pronounced local rightward Bohr shift triggered by elevated CO₂ and H⁺.",
        markScheme: [
          {
            point: "Curve is shifted to the left (lower P₅₀ / higher O₂ affinity) compared with sea-level birds",
            keywords: ["left", "lower p50", "higher affinity"],
          },
          {
            point: "Loading advantage: achieves high O₂ saturation in pulmonary capillaries despite severely low hypoxic alveolar pO₂",
            keywords: ["hypoxic", "saturation", "alveolar"],
          },
          {
            point: "Unloading trade-off: tighter binding causes haemoglobin to hold onto O₂ more firmly / unload less readily at moderate tissue pO₂",
            keywords: ["clings", "tight", "releases a smaller", "less readily", "firmly"],
          },
          {
            point: "Muscle compensation: relies on very low intracellular muscle pO₂, dense capillarity, and/or strong local Bohr shift from CO₂/H⁺",
            keywords: ["bohr shift", "capillarity", "intracellular"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant analysis of high-altitude haemoglobin adaptation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies leftward shift and lung loading without analysing the tissue unloading trade-off." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly analyses left shift (lower P₅₀), hypoxic lung loading gain, impaired routine unloading trade-off, and Bohr/capillary compensation." },
        ],
        commonError:
          "Shifting the high-altitude curve to the right instead of to the left, or praising higher affinity without recognizing that tighter binding hinders routine tissue unloading.",
        hints: [
          "At very high altitude, which shift increases % saturation at a very low lung {{pO_2}}?",
          "Then ask: if haemoglobin holds {{O_2}} more tightly, what problem arises when it reaches active flight muscles?",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gas-exchange-haemoglobin",
        marks: 4,
        question:
          "Explain how **fetal haemoglobin (HbF)** extracts oxygen efficiently across the placenta from maternal blood at low placental {{pO_2}} (~{{3}}–{{4 kPa}}), specifying both the subunit difference and the gradient driving passive diffusion.",
        modelAnswer:
          "Unlike adult maternal haemoglobin (HbA, composed of α₂β₂ chains), fetal haemoglobin (HbF) consists of α₂γ₂ polypeptide subunits that confer a higher intrinsic affinity for O₂, positioning the HbF dissociation curve to the left of maternal HbA (lower P₅₀). At the low partial pressure inside placental capillaries (~3–4 kPa), maternal HbA lies on its steep unloading region and dissociates O₂ readily, whereas fetal HbF binds O₂ much more strongly. Crucially, passive diffusion across the placental barrier follows the partial-pressure gradient of free dissolved O₂ in plasma rather than percentage saturation: as HbF strips dissolved O₂ out of fetal plasma into erythrocytes, fetal plasma pO₂ stays lower than maternal plasma pO₂, sustaining continuous net oxygen transfer.",
        markScheme: [
          {
            point: "Specifies subunit difference: HbF has α₂γ₂ chains instead of maternal HbA's α₂β₂ chains",
            keywords: ["γ", "gamma", "α₂γ₂", "β", "beta"],
          },
          {
            point: "HbF has higher O₂ affinity, shifting its dissociation curve to the left of maternal HbA (lower P₅₀)",
            keywords: ["higher", "affinity", "left"],
          },
          {
            point: "At low placental pO₂ (~3–4 kPa), maternal HbA unloads O₂ while HbF binds it readily",
            keywords: ["dissociates", "unloads", "binds"],
          },
          {
            point: "Passive diffusion is driven by dissolved plasma pO₂ gradient (not % saturation), maintained low in fetal plasma as HbF removes dissolved O₂",
            keywords: ["dissolved", "plasma", "gradient", "not %", "rather than percentage"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant account of fetal oxygen uptake." },
          { band: "1–2", marks: [1, 2], descriptor: "States HbF has higher affinity / left-shifted curve without subunit structure or dissolved-plasma diffusion physics." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates α₂γ₂ vs α₂β₂ structure, leftward affinity shift, placental unloading/loading, and dissolved plasma pO₂ gradient maintenance." },
        ],
        commonError:
          "Claiming oxygen diffuses from higher to lower percentage saturation (which runs backward!) instead of down the partial-pressure gradient of dissolved plasma O₂.",
        hints: [
          "Name the exact polypeptide chains that differ between HbA and HbF.",
          "Explain why O₂ still diffuses into fetal blood even when fetal % saturation (e.g. 76%) is higher than maternal % saturation (e.g. 54%).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        marks: 4,
        question:
          "Explain how (i) **severe dietary protein deficiency** and (ii) **blocked lymphatic vessels** each trigger abnormal interstitial fluid swelling (**oedema**) via distinct mechanisms in systemic capillary beds.",
        modelAnswer:
          "Normally, large plasma proteins such as albumin stay inside capillaries and generate plasma oncotic (colloid osmotic) pressure (~3.3 kPa), which exceeds lower venular hydrostatic pressure (~1.6 kPa) to draw ~90% of filtered tissue fluid back by osmosis. Severe protein deficiency dramatically lowers blood albumin concentration, dropping plasma oncotic pressure so more fluid filters out at the arteriolar end and far less returns osmotically at the venular end, accumulating in tissue spaces. Independently, even when albumin and venular osmosis are completely normal, ~10% of capillary ultrafiltrate plus leaked proteins must drain into blind-ended lymphatic capillaries and return to the blood at the subclavian veins, mainly via the thoracic duct; blocking lymph vessels prevents this recovery and causes chronic fluid buildup.",
        markScheme: [
          {
            point: "Plasma proteins (albumin) normally generate plasma oncotic pressure driving venular osmotic reabsorption (~90% of fluid)",
            keywords: ["albumin", "oncotic", "90%"],
          },
          {
            point: "Protein deficiency lowers plasma oncotic pressure, increasing net outward filtration and reducing osmotic return at the venular end",
            keywords: ["lowering", "dropping", "venular", "reabsorption", "returns"],
          },
          {
            point: "Lymphatic capillaries normally drain the remaining ~10% of excess tissue fluid (and leaked proteins) back to venous blood / vena cava",
            keywords: ["10%", "blind-ended", "vena cava", "thoracic duct"],
          },
          {
            point: "Lymphatic blockage prevents drainage of that unrecovered ~10% filtrate, trapping fluid in interstitial spaces",
            keywords: ["drainage", "recovery", "trapping", "buildup"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid physiological explanation of oedema." },
          { band: "1–2", marks: [1, 2], descriptor: "Explains only one cause or fails to contrast plasma oncotic pressure with ~10% lymphatic drainage." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains both distinct pathways: low albumin → reduced oncotic pull at venular end, and lymphatic obstruction → loss of ~10% excess fluid clearance." },
        ],
        commonError:
          "Claiming that plasma proteins normally pass freely through fenestrations to push water out, rather than staying inside capillaries to pull water back in by oncotic pressure.",
        hints: [
          "Contrast the Starling osmotic force driven by plasma albumin (~90% return) with the lymphatic clearance route (~10% return).",
          "Trace each condition separately to show why tissue fluid accumulates.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "transport-circulation-plants",
        marks: 4,
        question:
          "On a left-heart Wiggers pressure graph across one cardiac cycle, analyse the exact chamber-pressure relationships and passive valve mechanics responsible for (i) **isovolumetric contraction** and (ii) the **dicrotic notch**.",
        modelAnswer:
          "Heart valves open and shut purely passively whenever fluid pressure reverses across them. At the onset of ventricular systole, left ventricular pressure climbs above left atrial pressure and snaps the bicuspid (AV) valve closed (S1, 'lub'), yet ventricular pressure has not yet surpassed high aortic pressure so the aortic semilunar valve remains closed; with both valves sealed, blood volume stays constant while pressure surges steeply (isovolumetric contraction). Later, as ventricular diastole begins, relaxing ventricular pressure drops below aortic pressure; momentary backflow snaps the aortic semilunar valve shut (S2, 'dub'), and elastic recoil of the distended aortic wall bounces blood off the closed valve cusps to produce the brief dip-and-rebound in aortic pressure called the dicrotic notch.",
        markScheme: [
          {
            point: "Valves operate purely passively in response to pressure gradients across them",
            keywords: ["passively", "pressure"],
          },
          {
            point: "Isovolumetric contraction: ventricular pressure exceeds atrial pressure (AV valve closed / S1) while still below aortic pressure (semilunar valve closed)",
            keywords: ["above left atrial", "exceeds atrial", "below aortic", "both valves"],
          },
          {
            point: "Blood volume remains constant while ventricular pressure rises steeply until exceeding aortic pressure",
            keywords: ["volume stays constant", "constant", "surges"],
          },
          {
            point: "Dicrotic notch: at diastole onset, ventricular pressure drops below aortic closing semilunar valve (S2), and elastic recoil of aortic wall rebounds blood against closed cusps",
            keywords: ["elastic recoil", "semilunar", "rebound", "bounces", "s2"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant cardiac-cycle pressure analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies valves closing without stating pressure inequalities or explaining aortic elastic recoil." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately analyses passive pressure-driven valve closure for both isovolumetric contraction (both valves shut) and the dicrotic notch (semilunar closure + aortic recoil)." },
        ],
        commonError:
          "Stating that heart valves open or shut actively using muscles, or attributing the dicrotic notch to atrial contraction rather than aortic elastic recoil against the closed semilunar valve.",
        hints: [
          "For isovolumetric contraction, state the exact pressure inequality keeping BOTH the AV valve and semilunar valve closed.",
          "For the dicrotic notch, combine S2 semilunar closure with the elastic property of arterial walls.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "transport-circulation-plants",
        marks: 4,
        question:
          "Explain (i) why vascular plants transport **sucrose** rather than glucose in phloem, (ii) how **companion cells** support living **sieve tube elements**, and (iii) why phloem flow is **bidirectional** across the growing season.",
        modelAnswer:
          "Sucrose is a chemically non-reducing disaccharide that stays metabolically inert during long-distance stem transit, whereas reactive reducing glucose would readily enter respiration en route; sieve tubes can therefore safely pack sucrose to high molarity (>0.5 mol dm⁻³) to build steep osmotic gradients. Mature sieve tube elements lose their nuclei and central vacuoles to minimize hydrodynamic resistance across perforated sieve plates, while adjacent mitochondria-rich companion cells connect via plasmodesmata to supply ATP, proteins, and active H⁺/sucrose cotransport loading. Because Münch mass flow always runs from high-pressure source to low-pressure sink, direction reverses seasonally—flowing downward from sunlit summer leaves to storage roots, yet flowing upward in early spring from mobilized storage tubers to emerging shoot buds.",
        markScheme: [
          {
            point: "Sucrose is a non-reducing disaccharide that is metabolically inert in transit (avoiding respiratory loss) while supporting high osmotic concentration",
            keywords: ["non-reducing", "inert", "osmotic"],
          },
          {
            point: "Sieve tube elements have reduced cytoplasm / no nucleus (and perforated sieve plates) minimizing bulk-flow resistance",
            keywords: ["no nucleus", "nuclei", "sieve plate", "resistance"],
          },
          {
            point: "Mitochondria-rich companion cells connect via plasmodesmata to supply ATP and drive active H⁺/sucrose loading",
            keywords: ["plasmodesmata", "mitochondria", "atp", "cotransport"],
          },
          {
            point: "Bidirectional source-to-sink flow reverses seasonally (e.g. leaves downward to roots in summer vs mobilized underground tuber/root upward to spring shoot buds)",
            keywords: ["spring", "tuber", "upward", "source", "sink"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant phloem physiology explained." },
          { band: "1–2", marks: [1, 2], descriptor: "Covers one of the three sub-parts accurately or treats sieve tubes as dead conduits." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates sucrose chemical inertness, sieve-tube/companion-cell plasmodesmata partnership, and seasonal source–sink reversal." },
        ],
        commonError:
          "Describing phloem sieve tubes as dead hollow tubes like xylem, or claiming sugars only ever travel downward from leaves to roots.",
        hints: [
          "Address all three parts clearly: sucrose chemistry, sieve-tube/companion-cell division of labour, and a spring vs summer example of direction reversal.",
          "Include the exact intercellular bridge linking companion cells to sieve tubes (plasmodesmata).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q07",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "muscle-motility-hl",
        marks: 3,
        question:
          "Outline how the widths of the **A-band**, **I-band**, **H-zone**, and **actin–myosin overlap regions** change when a striated sarcomere contracts, explaining why neither filament type changes length.",
        modelAnswer:
          "During contraction, myosin cross-bridge power strokes slide thin actin filaments inward past thick myosin filaments toward the central M-line without shortening either protein rod. Consequently, the dark A-band (equal to the fixed length of thick myosin filaments) remains completely constant. Both the light I-band (actin-only regions adjacent to Z-lines) and the central H-zone (myosin-only gap) narrow by the exact amount the sarcomere shortens, whereas the zones of actin–myosin overlap flanking the H-zone increase in width.",
        markScheme: [
          {
            point: "Thin actin filaments slide inward past thick myosin toward the M-line without either filament shortening",
            keywords: ["slide", "m-line", "without shortening", "neither"],
          },
          {
            point: "A-band stays completely constant (matches fixed thick myosin length)",
            keywords: ["constant", "fixed"],
          },
          {
            point: "I-band and H-zone both narrow/shorten while actin–myosin overlap zones widen/increase",
            keywords: ["narrow", "shorten", "widen", "increase"],
          },
        ],
        commonError:
          "Stating that the A-band narrows during contraction or claiming that actin and myosin protein filaments physically shrink in length.",
        hints: [
          "Recall 'A = Always the same; I and H = Inwardly shrinking'.",
          "Don't forget to state what happens to the overlap region flanking the H-zone!",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "muscle-motility-hl",
        marks: 3,
        question:
          "Explain the distinct structural and functional roles of **T-tubules**, **titin**, and abundant **mitochondria** inside a multinucleated skeletal muscle fibre.",
        modelAnswer:
          "T-tubules are deep tubular invaginations of the sarcolemma that rapidly conduct electrical action potentials deep into the interior of the thick muscle fibre, triggering adjacent sarcoplasmic reticulum channels to release Ca²⁺ synchronously across every myofibril. Titin is an enormous elastic molecular spring anchoring each thick myosin filament to the Z-lines, keeping myosin centred within the sarcomere, preventing mechanical over-extension, and contributing passive elastic recoil. Abundant mitochondria perform continuous aerobic cellular respiration to supply large quantities of ATP needed both to detach and re-cock myosin cross-bridges and to power Ca²⁺-ATPase relaxation pumps.",
        markScheme: [
          {
            point: "T-tubules: sarcolemmal invaginations conducting action potentials deep into the fibre for synchronized SR Ca²⁺ release",
            keywords: ["invagination", "action potential", "sarcoplasmic reticulum", "synchronous"],
          },
          {
            point: "Titin: giant elastic spring anchoring thick myosin to Z-lines, keeping myosin centred, preventing over-extension, and aiding recoil",
            keywords: ["elastic", "z-line", "over-extension", "recoil", "centred"],
          },
          {
            point: "Mitochondria: generate ATP via aerobic respiration for cross-bridge detachment/re-cocking and Ca²⁺-ATPase pumping",
            keywords: ["atp", "aerobic", "cross-bridge", "pump"],
          },
        ],
        commonError:
          "Confusing titin with regulatory tropomyosin or extracellular tendons, or stating that T-tubules themselves store Ca²⁺ instead of conducting depolarization to the sarcoplasmic reticulum.",
        hints: [
          "Link each structure directly to its specialized job: electrical propagation, elastic mechanical tethering, and bioenergetic ATP supply.",
          "Mention BOTH ATP-consuming processes supported by muscle mitochondria (myosin cycling + SR Ca²⁺ pumping).",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "muscle-motility-hl",
        marks: 4,
        question:
          "Compare and contrast the biomechanics of a human **ball-and-socket synovial joint** (hip) and a **hinge synovial joint** (elbow or knee), clarifying the distinct roles of **ligaments** versus **tendons**.",
        modelAnswer:
          "Both joint types are freely movable synovial articulations lined with smooth hyaline articular cartilage to cut friction and absorb shock, enclosed by a capsule secreting lubricating synovial fluid, and moved by antagonistic skeletal muscle pairs. However, their bone geometries create opposite mechanical trade-offs: the hip's rounded femoral head rotates within a cup-shaped acetabulum to enable multi-planar movement (flexion, extension, abduction, adduction, and rotation) at the cost of somewhat lower inherent bony stability, whereas the elbow or knee hinge restricts motion primarily to flexion and extension in a single plane for focused stability. Across both joints, tough fibrous ligaments connect bone to bone to stabilize alignment and prevent dislocation, whereas inelastic collagen tendons connect muscle to bone to transfer muscular pulling tension directly without energy-wasting stretch.",
        markScheme: [
          {
            point: "Similarity: both are lubricated synovial joints with smooth articular cartilage, synovial fluid/capsule, and antagonistic muscles",
            keywords: ["cartilage", "synovial fluid", "antagonistic"],
          },
          {
            point: "Contrast hip ball-and-socket (spherical head in cup-shaped acetabulum allowing multi-planar rotation/abduction) vs hinge (single-plane flexion and extension)",
            keywords: ["multi-planar", "rotation", "single plane", "acetabulum", "flexion and extension"],
          },
          {
            point: "Ligaments: tough fibrous collagen bands connecting bone to bone to stabilize alignment and prevent dislocation",
            keywords: ["bone to bone", "dislocation", "stabilize"],
          },
          {
            point: "Tendons: inelastic collagen cords connecting muscle to bone so pulling force transmits cleanly without stretching",
            keywords: ["muscle to bone", "inelastic", "pulling"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid joint biomechanics comparison." },
          { band: "1–2", marks: [1, 2], descriptor: "Distinguishes planes of motion loosely or swaps ligament and tendon definitions." },
          { band: "3–4", marks: [3, 4], descriptor: "Provides shared synovial features, contrasts multi-planar hip vs single-plane hinge mechanics, and cleanly separates bone-to-bone ligaments from inelastic muscle-to-bone tendons." },
        ],
        commonError:
          "Swapping ligaments (bone to bone) with tendons (muscle to bone), or omitting a shared synovial similarity in a 'compare and contrast' response.",
        hints: [
          "Open with shared synovial joint tissues before contrasting multi-planar rotation against single-plane flexion–extension.",
          "Double-check: ligaments = bone-to-bone; inelastic tendons = muscle-to-bone.",
        ],
      },
      {
        id: "b3-b4-form-organisms-ecosystems-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "muscle-motility-hl",
        marks: 5,
        question:
          "Compare how musculoskeletal and morphological traits optimize **aquatic swimming locomotion** versus **terrestrial vertebrate locomotion**, and evaluate the energetic trade-off used by **sessile organisms**.",
        modelAnswer:
          "Both aquatic and terrestrial vertebrates rely on internal endoskeletal attachment sites driven by antagonistic striated muscles to generate propulsive force against their surrounding medium. Because water is dense and viscous yet supportive, aquatic swimmers such as bottlenose dolphins and tuna evolve fusiform streamlined silhouettes that minimize drag, broad caudal flukes or fins providing thrust, and buoyancy adaptations (gas-filled swim bladders in bony fish or low-density blubber in marine mammals) that spare energy against sinking. Terrestrial vertebrates instead contend with full gravity in low-density air, requiring rigid load-bearing endoskeletal limb levers anchored strongly at pectoral and pelvic girdles to push off solid ground. In contrast, sessile organisms such as plants, reef corals, and barnacles avoid the high continuous ATP cost of muscle-powered movement altogether—trading adult mobility for metabolic savings while relying on passive wind- or water-borne seeds, spores, or planktonic larval stages to disperse and colonize new habitats.",
        markScheme: [
          {
            point: "Similarity: both vertebrate swimmers and walkers use antagonistic striated muscles pulling against endoskeletal structures for thrust",
            keywords: ["antagonistic", "endoskelet", "muscle"],
          },
          {
            point: "Aquatic drag & thrust adaptations: fusiform streamlined body reducing drag paired with broad fins/flukes for propulsion",
            keywords: ["fusiform", "streamlined", "drag", "fluke"],
          },
          {
            point: "Aquatic buoyancy control: swim bladders in bony fish or low-density blubber/lipids in marine mammals opposing sinking",
            keywords: ["buoyancy", "swim bladder", "blubber"],
          },
          {
            point: "Terrestrial adaptations: rigid weight-bearing endoskeletal limb levers anchored at limb girdles countering gravity in air",
            keywords: ["gravity", "lever", "girdle"],
          },
          {
            point: "Sessile evaluation: organisms (corals, barnacles, plants) conserve locomotion ATP/energy while trading adult mobility for dispersal via planktonic larvae, seeds, or spores",
            keywords: ["sessile", "conserve", "planktonic", "larva", "seed", "spore"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant locomotion or sessile trade-off evaluation." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions fins vs legs superficially without hydrodynamic drag, buoyancy, limb girdles, or sessile dispersal trade-offs." },
          { band: "3–4", marks: [3, 4], descriptor: "Compares aquatic streamlining/buoyancy against terrestrial skeletal levers, with partial evaluation of sessile organisms." },
          { band: "5", marks: [5, 5], descriptor: "Thorough evaluation uniting antagonistic muscle mechanics, fusiform drag/buoyancy control, terrestrial girdle levers, and the ATP-saving vs dispersal trade-off in named sessile taxa." },
        ],
        commonError:
          "Listing external body parts (fins, legs) without linking them to fluid physics (drag, buoyancy vs gravity) or overlooking how sessile organisms still achieve geographic dispersal via planktonic larvae, spores, or seeds.",
        hints: [
          "Compare the two physical challenges of water (drag, buoyancy) versus air/land (gravity, rigid support).",
          "Name specific buoyancy structures (swim bladders vs blubber) and evaluate what sessile animals/plants gain (ATP savings) and how they still disperse.",
        ],
      },
    ],
  },
];
