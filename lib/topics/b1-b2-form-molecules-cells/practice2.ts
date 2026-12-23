// ---------------------------------------------------------------------------
// Additional Written Practice Papers for Theme B (1–2): Form & Function — Molecules & Cells
// 2 written papers × 10 extended/structured questions = 20 audited IB Diploma Biology FA2025 questions
// ---------------------------------------------------------------------------
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Biomolecules, Membranes & Ultrastructure (10 Written Qs)
  // =========================================================================
  {
    id: "b1-b2-form-molecules-cells-p3",
    title: "Written Set 3: Biomolecules, Membranes & Ultrastructure",
    level: "SL",
    questions: [
      {
        id: "b1-b2-form-molecules-cells-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Link carbon's four valence electrons to bond types, partnering elements, and 3D molecular skeletons",
        marks: 2,
        question: "Outline how the atomic bonding properties of carbon allow living organisms to build an immense diversity of organic macromolecules.",
        modelAnswer:
          "Each carbon atom possesses four valence electrons, enabling it to form four strong covalent bonds (single, double, or triple) with other carbon atoms as well as H, O, N, P, and S. This tetravalent flexibility produces straight chains, branched skeletons, and stable rings of virtually unlimited size and shape.",
        markScheme: [
          {
            point: "Carbon has four valence electrons and forms four strong covalent bonds (single, double, or triple) with carbon and elements such as H, O, N, P, and S.",
            keywords: ["four valence", "four strong covalent", "four covalent"],
          },
          {
            point: "Enables formation of straight chains, branched chains, and stable rings of diverse biological macromolecules.",
            keywords: ["branched", "rings", "straight chains"],
          },
        ],
        hints: [
          "State how many valence electrons carbon has and what type of chemical bond it forms.",
          "Name the three major carbon-skeleton geometries (chains, branches, rings) and key partnering elements.",
        ],
        commonError: "Writing that carbon forms four ionic bonds or hydrogen bonds instead of four strong covalent bonds.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "State exact reactants, bond type, and 3 H₂O stoichiometry for both anabolic synthesis and catabolic digestion",
        marks: 3,
        question: "Distinguish between **condensation** and **hydrolysis** in the formation and enzymatic breakdown of a single triglyceride molecule.",
        modelAnswer:
          "Condensation is an anabolic reaction that joins one glycerol molecule to three fatty acids via three covalent ester bonds, releasing three water molecules. Conversely, hydrolysis is a catabolic reaction that consumes three water molecules to cleave those three ester bonds, regenerating free glycerol and three fatty acids during digestion. Both reactions strictly involve one water molecule per ester bond formed or broken.",
        markScheme: [
          {
            point: "Condensation joins 1 glycerol and 3 fatty acids with 3 ester bonds (it builds a larger molecule, so it is anabolic).",
            keywords: ["anabolic", "three ester", "ester bond"],
          },
          {
            point: "Condensation releases 3 water molecules (1 H₂O per ester bond formed).",
            keywords: ["releasing three water", "releases three water", "3 h₂o", "three water molecules"],
          },
          {
            point: "Hydrolysis uses 3 water molecules to break the 3 ester bonds, giving back glycerol and fatty acids (a catabolic reaction).",
            keywords: ["catabolic", "consumes three water", "regenerating free glycerol", "cleave"],
          },
        ],
        hints: [
          "Identify which reaction is anabolic (building) and which is catabolic (breaking down).",
          "Name the covalent bond formed between glycerol and each fatty acid.",
          "Count carefully: how many water molecules are released or consumed per triglyceride?",
        ],
        commonError: "Stating that synthesizing or digesting one triglyceride involves only 1 water molecule instead of 3 water molecules (one per ester bond).",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Include shared α-glucose/insolubility features before contrasting α-1,6 branching frequency and mobilization speed",
        marks: 3,
        question: "Compare the molecular structure and physiological storage roles of **amylopectin** in plants and **glycogen** in animals.",
        modelAnswer:
          "Both amylopectin and glycogen are polymers of alpha-glucose linked by alpha-1,4 and alpha-1,6 glycosidic bonds, making both compact, insoluble, osmotically inactive energy stores. However, glycogen exhibits far more frequent alpha-1,6 branching than plant amylopectin. Because digestive and mobilizing enzymes act on free terminal ends, glycogen's denser branching allows liver hepatocytes and skeletal muscle fibres to hydrolyse glucose much more rapidly to meet high animal metabolic demands.",
        markScheme: [
          {
            point: "Similarity (any one): both are polymers of α-glucose; both have α-1,4 and α-1,6 bonds, so both are branched; both are compact, insoluble energy stores.",
            keywords: ["alpha-glucose", "α-glucose", "osmotically inactive"],
          },
          {
            point: "Structural contrast: glycogen is much more heavily / frequently branched (more α-1,6 linkages) than amylopectin.",
            keywords: ["more frequent", "heavily branched", "denser branching"],
          },
          {
            point: "Functional link: more terminal ends allow faster enzymatic hydrolysis to mobilize glucose rapidly in animal liver and skeletal muscle.",
            keywords: ["terminal ends", "rapidly", "liver", "skeletal muscle"],
          },
        ],
        hints: [
          "Start with a clear similarity: monomer isomer, bond types, and osmotic inactivity.",
          "Contrast the frequency of α-1,6 branches in plant amylopectin versus animal glycogen.",
          "Link extra terminal ends to faster enzymatic glucose release in active animals.",
        ],
        commonError: "Writing that amylopectin is unbranched (confusing it with amylose) or claiming glycogen is made of β-glucose.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Connect double-bond presence and cis/trans geometry to hydrocarbon packing and melting point",
        marks: 3,
        question: "*Extension (cis and trans fats are not named in the 2025 guide):* explain how **saturated**, **cis-unsaturated**, and **trans-unsaturated** fatty acids differ in chain shape, intermolecular packing, and melting point.",
        modelAnswer:
          "Saturated fatty acids lack carbon–carbon double bonds, so their straight hydrocarbon chains pack tightly together, producing strong intermolecular attractions and higher melting points typical of solid animal fats. Natural cis-unsaturated fatty acids contain cis C=C double bonds that introduce pronounced kinks, preventing close packing and lowering melting points so oils remain liquid at room temperature. Trans-unsaturated fatty acids retain C=C double bonds yet adopt straighter geometries than cis isomers, letting them pack more closely and melt at higher temperatures.",
        markScheme: [
          {
            point: "Saturated fatty acids have no C=C double bonds, form straight chains that pack tightly, and have high melting points.",
            keywords: ["straight hydrocarbon", "pack tightly", "higher melting"],
          },
          {
            point: "Cis-unsaturated fatty acids have C=C kinks that hinder close packing and lower the melting point.",
            keywords: ["kink", "preventing close packing", "lowering melting"],
          },
          {
            point: "Trans-unsaturated fatty acids are straighter than cis isomers, pack more tightly, and have higher melting points than cis equivalents.",
            keywords: ["straighter", "pack more closely", "melt at higher"],
          },
        ],
        hints: [
          "Explain straight chain packing for saturated tails with zero C=C double bonds.",
          "Contrast the bend (kink) of a cis double bond against the straighter alignment of a trans double bond.",
          "Link spacing between neighbouring tails directly to melting point.",
        ],
        commonError: "Claiming trans-unsaturated fatty acids have no C=C double bonds, or reversing cis and trans melting points.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "membranes-transport",
        strategy: "Contrast membrane position, hydrophobic vs polar anchoring, and representative cellular functions",
        marks: 3,
        question: "Distinguish between **integral** and **peripheral** membrane proteins in terms of their bilayer location, chemical anchoring, and typical cellular roles.",
        modelAnswer:
          "Integral proteins are amphipathic and embed within or completely span the phospholipid bilayer, anchored among hydrophobic fatty-acid tails by exposed non-polar R-groups. They act as transmembrane channels, selective carriers, active ion pumps, and signal receptors. In contrast, peripheral proteins never penetrate the hydrophobic core; instead they bind loosely to the hydrophilic polar heads or to exposed regions of integral proteins, functioning mainly as cytoskeletal anchors or surface enzymes.",
        markScheme: [
          {
            point: "Integral proteins embed in or span the bilayer, anchored among fatty-acid tails via non-polar R-groups.",
            keywords: ["non-polar r-groups", "span the phospholipid", "embed within"],
          },
          {
            point: "Integral protein roles: transmembrane channels, carriers, active pumps, or receptors.",
            keywords: ["channels", "carriers", "pumps", "receptors"],
          },
          {
            point: "Peripheral proteins attach loosely to the hydrophilic bilayer surface or integral proteins, serving as cytoskeletal anchors or surface enzymes.",
            keywords: ["loosely", "cytoskeletal anchor", "surface enzyme"],
          },
        ],
        hints: [
          "Describe which membrane region (hydrophobic core vs hydrophilic surface) each protein class occupies.",
          "Explain why integral proteins must be amphipathic with non-polar side chains in their middle segment.",
          "Give concrete examples of functions for both classes from the fluid mosaic model.",
        ],
        commonError: "Describing peripheral proteins as spanning half the bilayer or attributing transmembrane ion pumping to peripheral proteins.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "membranes-transport",
        strategy: "Define passive water-potential movement, address slow direct lipid crossing, and specify aquaporin acceleration",
        marks: 3,
        question: "Explain the mechanism of **osmosis** in kidney collecting duct cells and clarify why **aquaporins** are essential even though water molecules are very small.",
        modelAnswer:
          "Osmosis is the passive net diffusion of water down a water potential gradient — from lower solute concentration to higher solute concentration — requiring zero ATP hydrolysis. Although tiny polar water molecules can slip slowly through the hydrophobic phospholipid core by simple diffusion, that rate is too slow for rapid kidney water conservation. Aquaporins are specialized transmembrane protein channels providing a hydrophilic pore that dramatically accelerates passive osmotic water flux across collecting duct membranes.",
        markScheme: [
          {
            point: "Osmosis is passive net movement of water from higher to lower water potential (lower to higher solute concentration) without ATP.",
            keywords: ["water potential", "zero atp", "passive net"],
          },
          {
            point: "Small water molecules can cross the hydrophobic phospholipid core slowly on their own by simple diffusion.",
            keywords: ["slowly", "hydrophobic phospholipid core", "simple diffusion"],
          },
          {
            point: "Aquaporins form specialized hydrophilic channel pores that dramatically accelerate passive osmotic water flux.",
            keywords: ["hydrophilic pore", "dramatically accelerate", "channel"],
          },
        ],
        hints: [
          "Define osmosis in terms of solute concentration (at HL you can use water potential) and say whether ATP is needed.",
          "Avoid the myth that water is 100% blocked by phospholipids — explain why direct crossing is merely too slow.",
          "Describe what an aquaporin pore adds to the membrane.",
        ],
        commonError: "Writing either that water cannot cross a phospholipid bilayer at all without aquaporins, or that aquaporins use ATP to pump water.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "organelles-compartmentalization",
        strategy: "Link four specific chloroplast structures directly to light-dependent reactions and Calvin cycle biochemistry",
        marks: 4,
        question: "Outline FOUR ultrastructural adaptations of a eukaryotic **chloroplast** that optimize the efficiency of photosynthesis.",
        modelAnswer:
          "First, a double-membrane envelope compartmentalizes photosynthetic reactions and prevents interference from cytoplasmic metabolism. Second, flattened thylakoid discs stacked into grana provide an immense membrane surface area housing chlorophyll photosystems and ATP synthase for maximum light harvesting. Third, the tiny enclosed thylakoid lumen enables proton pumping to build a steep H⁺ gradient very rapidly for chemiosmosis. Fourth, the surrounding fluid stroma concentrates RuBisCO and Calvin-cycle enzymes alongside circular DNA, 70S ribosomes, and starch grains for efficient carbon fixation.",
        markScheme: [
          {
            point: "Double-membrane envelope isolates photosynthetic microenvironments from the cytoplasm.",
            keywords: ["double-membrane", "double membrane", "compartmentalizes"],
          },
          {
            point: "Flattened thylakoid discs stacked into grana maximize membrane surface area for photosystems and ATP synthase.",
            keywords: ["grana", "photosystems", "surface area"],
          },
          {
            point: "Tiny internal thylakoid lumen volume allows rapid buildup of a steep H⁺ / proton gradient for chemiosmosis.",
            keywords: ["thylakoid lumen", "steep h⁺", "proton"],
          },
          {
            point: "Fluid stroma concentrates RuBisCO and Calvin-cycle enzymes (plus circular DNA, 70S ribosomes, and starch grains).",
            keywords: ["stroma", "rubisco", "calvin-cycle", "calvin cycle"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid chloroplast structural adaptations outlined.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Lists structures such as grana or stroma with partial or vague functional links.",
            indicators: ["Names structures without explaining surface area, lumen volume, or enzyme concentration."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly connects 3–4 ultrastructural features (envelope, grana/thylakoids, tiny lumen, stroma/RuBisCO) to exact photosynthetic advantages.",
            indicators: ["Every feature explicitly paired with its biochemical function."],
          },
        ],
        hints: [
          "Cover outer architecture (double envelope), membrane stacks (thylakoids/grana), enclosed space (lumen), and fluid interior (stroma).",
          "Always state WHY each feature improves efficiency (surface area, rapid H⁺ gradient, enzyme concentration).",
        ],
        commonError: "Listing 'grana' or 'stroma' without stating their exact functional advantages, or using the mitochondrial words cristae and matrix for a chloroplast.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "organelles-compartmentalization",
        strategy: "Match each biosynthetic structure in a hepatocyte to its distinct molecular product and destination",
        marks: 3,
        question: "Distinguish between the biosynthetic functions of **free cytoplasmic 80S ribosomes**, **rough ER-bound 80S ribosomes**, and the **smooth endoplasmic reticulum** in a human liver hepatocyte.",
        modelAnswer:
          "Free cytoplasmic 80S ribosomes translate polypeptides that remain and function directly within the cytosol, such as glycolytic enzymes. Rough ER-bound 80S ribosomes thread newly synthesized polypeptides into the rER lumen for proteins destined for export/secretion, insertion into membranes, or packaging into lysosomes. By contrast, the smooth endoplasmic reticulum lacks ribosomes altogether; in a hepatocyte it synthesizes lipids such as phospholipids and cholesterol, and it detoxifies drugs.",
        markScheme: [
          {
            point: "Free 80S ribosomes synthesize proteins functioning inside the cytosol (e.g. glycolytic enzymes).",
            keywords: ["cytosol", "glycolytic"],
          },
          {
            point: "rER-bound 80S ribosomes synthesize proteins destined for secretion, membrane insertion, or lysosomes.",
            keywords: ["secretion", "membrane", "lysosome"],
          },
          {
            point: "Smooth ER has no ribosomes. It makes lipids (such as phospholipids and steroids) or detoxifies drugs; either function is enough.",
            keywords: ["lacks ribosomes", "phospholipids", "detoxif"],
          },
        ],
        hints: [
          "Focus on the FINAL DESTINATION of proteins made on free versus bound 80S ribosomes.",
          "Remember smooth ER carries NO ribosomes — list its hepatocyte-specific lipid and detoxification duties.",
        ],
        commonError: "Claiming free ribosomes are 70S (they are 80S in eukaryotic cytosol) or assigning protein translation to smooth ER.",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-specialization-sav",
        strategy: "Link volume-vs-surface-area scaling to both biconcave erythrocyte design and apical enterocyte microvilli",
        marks: 4,
        question: "Explain how mammalian **erythrocytes** and intestinal **enterocytes** employ different geometric adaptations to overcome surface-area-to-volume limits.",
        modelAnswer:
          "As cells enlarge, cytoplasmic volume and metabolic demand grow faster than plasma-membrane surface area, slowing passive exchange. Mammalian erythrocytes overcome this by indenting into a biconcave disc shape that elevates SA:V and shortens the internal O₂ diffusion path to haemoglobin, while ejecting their nucleus and mitochondria to pack in maximal haemoglobin without consuming oxygen. Intestinal enterocytes retain a larger columnar volume yet fold their apical plasma membrane into thousands of microscopic microvilli (brush border), multiplying absorptive surface area for nutrient transporters with negligible added cytoplasmic volume. Both strategies dramatically increase exchange rate without inflating metabolic demand.",
        markScheme: [
          {
            point: "States the underlying SA:V constraint: volume (metabolic demand) outpaces surface area (exchange capacity) as size increases.",
            keywords: ["metabolic demand", "outpaces", "grow faster"],
          },
          {
            point: "Erythrocyte: the biconcave disc shape gives a larger SA:V than a sphere of the same volume.",
            keywords: ["biconcave"],
          },
          {
            point: "Erythrocyte: the thin disc also shortens the distance that O₂ diffuses to reach haemoglobin. (Also accept: with no nucleus or mitochondria there is more room for haemoglobin.)",
            keywords: ["shortens","diffusion path","diffusion distance","ejecting","nucleus"],
          },
          {
            point: "Enterocyte adaptation: apical plasma-membrane folding into microvilli multiplies absorptive surface area with negligible volume increase.",
            keywords: ["microvilli", "brush border", "negligible added"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant SA:V or specialized cell explanation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes shape of erythrocytes or microvilli without linking clearly to SA:V ratio or diffusion distance.",
            indicators: ["Omits either the mathematical SA:V limit or one of the two cell types."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains the SA:V constraint and connects erythrocyte biconcave/enucleated design and enterocyte microvilli accurately to exchange efficiency.",
            indicators: ["All four mechanistic points clearly articulated."],
          },
        ],
        hints: [
          "Open by stating why unspecialized large cells hit an exchange bottleneck (volume vs surface area).",
          "For erythrocytes, give TWO benefits of the biconcave shape: one for SA:V and one for diffusion distance.",
          "For enterocytes, explain why microvilli multiply surface area without significantly adding volume.",
        ],
        commonError: "Confusing single-cell apical microvilli with multicellular intestinal villi, or describing the biconcave shape without saying how it helps (a larger SA:V and a shorter diffusion distance).",
      },
      {
        id: "b1-b2-form-molecules-cells-p3-q10",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "cell-specialization-sav",
        strategy: "Identify Type II pneumocytes, secretory organelles, surfactant composition, surface-tension physics, and collapse prevention",
        marks: 4,
        question: "Describe the cellular cause of **Neonatal Respiratory Distress Syndrome (NRDS)** in premature infants and explain how normal alveolar secretions prevent breathing failure.",
        modelAnswer:
          "NRDS occurs in premature infants whose cuboidal Type II pneumocytes have not yet matured enough to secrete adequate pulmonary surfactant. Mature Type II pneumocytes use abundant rough ER, Golgi apparatus, and specialized lamellar bodies to release this phospholipid–protein film into the alveolar lining via exocytosis. In healthy lungs, pulmonary surfactant disrupts cohesive hydrogen bonding among water molecules in the moist alveolar film, lowering surface tension so alveoli stay open rather than collapsing at the end of exhalation. Without sufficient surfactant, collapsing alveoli drastically shrink gas-exchange surface area and impair oxygen uptake.",
        markScheme: [
          {
            point: "Identifies immature Type II pneumocytes producing insufficient pulmonary surfactant as the cause of NRDS.",
            keywords: ["type ii pneumocyte", "pulmonary surfactant", "immature"],
          },
          {
            point: "Says what surfactant is or how it is released: a film rich in phospholipids, stored in lamellar bodies (secretory vesicles) and released by exocytosis. Any one of these is enough.",
            keywords: ["lamellar bodies", "phospholipid", "exocytosis"],
          },
          {
            point: "Explains physical role: surfactant lowers alveolar surface tension of the moist lining film.",
            keywords: ["surface tension", "moist"],
          },
          {
            point: "Links to breathing outcome: prevents alveoli from collapsing during exhalation, preserving gas-exchange surface area.",
            keywords: ["collaps", "exhalation", "gas-exchange surface area"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of NRDS or surfactant.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies surfactant deficiency or alveolar collapse without naming Type II pneumocytes or explaining surface tension.",
            indicators: ["Confuses Type I and Type II pneumocytes or omits surface tension."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Links immature Type II pneumocytes to too little surfactant, higher surface tension, and collapse of alveoli on breathing out.",
            indicators: ["Clear cellular-to-physical causal chain."],
          },
        ],
        hints: [
          "Name the exact alveolar cell type (Type I or Type II?) responsible for secreting pulmonary surfactant.",
          "Include the specialized secretory organelles (**lamellar bodies**) and release mechanism (**exocytosis**).",
          "State the exact physical force (**surface tension**) that causes alveoli to collapse without surfactant.",
        ],
        commonError: "Attributing surfactant production to thin Type I pneumocytes or claiming surfactant actively transports O₂ across the alveolar membrane.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: HL Mechanisms, Scaling & Specialized Cells (10 Written Qs)
  // =========================================================================
  {
    id: "b1-b2-form-molecules-cells-p4",
    title: "Written Set 4: HL Mechanisms, Scaling & Specialized Cells",
    level: "HL",
    questions: [
      {
        id: "b1-b2-form-molecules-cells-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Map each of the four hierarchical levels cleanly to its exact stabilizing bond or assembly rule [HL]",
        marks: 4,
        question: "Distinguish between the **primary**, **secondary**, **tertiary**, and **quaternary** levels of protein structure by specifying the exact chemical bonds or assemblies responsible for each.",
        modelAnswer:
          "Primary structure is the exact DNA-encoded linear sequence of amino acids covalently joined by peptide bonds. Secondary structure consists of local regular folds — alpha-helices and beta-pleated sheets — stabilized strictly by hydrogen bonds between repeating backbone C=O and N–H groups, independent of side chains. Tertiary structure is the overall 3D conformation of a single polypeptide stabilized by R-group interactions, including hydrogen bonds, ionic bonds between charged side chains, covalent disulfide bridges between cysteines, and hydrophobic clustering. Quaternary structure is the assembly of two or more separate polypeptide subunits, optionally bound to non-polypeptide prosthetic groups such as haem in haemoglobin.",
        markScheme: [
          {
            point: "Primary (1°): exact linear amino-acid sequence linked by covalent peptide bonds.",
            keywords: ["linear sequence", "peptide bond"],
          },
          {
            point: "Secondary (2°): α-helices and β-pleated sheets stabilized solely by backbone C=O and N–H hydrogen bonds.",
            keywords: ["backbone", "alpha-helices", "α-helices", "beta-pleated", "β-pleated"],
          },
          {
            point: "Tertiary (3°): the 3D folding of one chain, held by interactions between R-groups, with at least two named (hydrogen bonds, ionic bonds, disulfide bridges, hydrophobic interactions).",
            keywords: ["r-group", "disulfide", "ionic bond", "hydrophobic clustering"],
          },
          {
            point: "Quaternary (4°): assembly of two or more polypeptide subunits (and optional non-polypeptide prosthetic groups such as haem).",
            keywords: ["two or more", "subunits", "prosthetic"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid distinction among protein structural levels.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly defines 1–2 levels or confuses backbone H-bonds with R-group interactions.",
            indicators: ["Assigns R-groups to secondary structure or omits prosthetic/subunit criteria."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Precisely separates covalent peptide backbone (1°), backbone H-bonds (2°), R-group interactions (3°), and multi-subunit assembly (4°).",
            indicators: ["All four structural levels accurately distinguished."],
          },
        ],
        hints: [
          "Keep secondary strictly on the repeating **backbone** (C=O and N–H) and tertiary strictly on **R-groups**.",
          "List all four tertiary R-group interactions (H-bonds, ionic, cysteine disulfide bridges, hydrophobic clustering).",
          "Specify at least two separate polypeptides (plus optional prosthetic groups) for quaternary structure.",
        ],
        commonError: "Writing that α-helices and β-pleated sheets are stabilized by interactions between R-groups rather than backbone C=O and N–H hydrogen bonds.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q02",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Combine pH R-group ionization disruption with hydrophobic-effect positioning in globular vs transmembrane proteins [HL]",
        marks: 4,
        question: "Explain how extreme changes in **pH** denature an enzyme, and contrast how R-group polarity is arranged in a **water-soluble globular enzyme** versus an **integral transmembrane channel protein**.",
        modelAnswer:
          "Extreme pH alters ambient H⁺ concentration, changing the electrical charge on acidic and basic amino-acid R-groups and breaking ionic and hydrogen bonds; this unfolds tertiary conformation and distorts the active site while leaving covalent peptide bonds untouched. In a water-soluble globular enzyme, water's hydrogen-bonded network energetically excludes non-polar R-groups into a dry interior core while placing hydrophilic polar and charged R-groups on the outer surface to stay soluble. By contrast, an integral transmembrane channel reverses this belt geometry: non-polar hydrophobic R-groups face outward along its middle membrane-spanning helices to anchor among fatty-acid tails, while hydrophilic polar R-groups line the central aqueous pore and the cytoplasmic and extracellular ends.",
        markScheme: [
          {
            point: "Extreme pH changes the charges on R-groups, breaking ionic and hydrogen bonds, so the 3D shape and active site of the enzyme change.",
            keywords: ["electrical charge", "ionic", "active site", "peptide bonds untouched"],
          },
          {
            point: "Globular soluble enzyme places hydrophilic R-groups on the exterior surface and clusters non-polar R-groups inside the core.",
            keywords: ["interior core", "outer surface", "soluble"],
          },
          {
            point: "Transmembrane channel places non-polar hydrophobic R-groups on its middle outer belt contacting fatty-acid tails.",
            keywords: ["fatty-acid tails", "membrane-spanning", "face outward"],
          },
          {
            point: "Transmembrane channel lines its central aqueous pore and cytoplasmic/extracellular ends with hydrophilic polar R-groups (driven by hydrophobic exclusion).",
            keywords: ["aqueous pore", "hydrophobic exclusion", "hydrogen-bonded network"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of pH denaturation or R-group polarity placement.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Explains either pH denaturation OR soluble globular folding without contrasting transmembrane pore/belt arrangement.",
            indicators: ["Assumes transmembrane proteins also hide all non-polar R-groups inside."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Links pH charge shifts to tertiary unfolding and clearly contrasts interior-hydrophobic globular proteins against exterior-hydrophobic, pore-hydrophilic transmembrane channels.",
            indicators: ["All four points thoroughly integrated."],
          },
        ],
        hints: [
          "Explain what added H⁺ or OH⁻ does to charged acidic/basic side chains (ionic bonds).",
          "Remember that covalent peptide bonds survive pH denaturation.",
          "Contrast where water sits (outside a soluble enzyme vs inside a channel's central pore and ends) against where lipid tails sit.",
        ],
        commonError: "Assuming transmembrane channels hide hydrophobic R-groups in their centre just like soluble enzymes — in fact hydrophobic R-groups must face OUTWARD toward the lipid tails.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "carbohydrates-lipids-proteins",
        strategy: "Define proteome, link to selective gene expression during differentiation, and connect essential amino acids to complementary plant diets",
        marks: 3,
        question: "Explain why a human neuron and a liver hepatocyte from the same person have vastly different **proteomes**, and explain why strict **vegan diets** pair legumes with grains.",
        modelAnswer:
          "A proteome is the entire set of proteins actually expressed by a cell or organism. Although a neuron and hepatocyte contain identical genomic DNA, cell differentiation activates distinct subsets of genes in each tissue so each translates a specialized complement of structural and enzymatic proteins. To synthesize those proteins, humans can manufacture non-essential amino acids internally but must ingest essential amino acids from food; pairing complementary plant sources such as legumes and grains supplies the full balance of essential amino acids.",
        markScheme: [
          {
            point: "Uses the idea that a proteome is the set of proteins a cell actually makes, or that the genome is the same in both cells.",
            keywords: ["entire set","entire complement","actually expressed","identical genomic dna"],
          },
          {
            point: "Differentiation switches on different genes in each cell, so different proteins are made.",
            keywords: ["distinct subsets","selective expression"],
          },
          {
            point: "Humans cannot synthesize essential amino acids; combining complementary plant foods (legumes + grains) provides all essential amino acids.",
            keywords: ["essential amino acids", "complementary", "non-essential"],
          },
        ],
        hints: [
          "Define **proteome** clearly before contrasting it with the constant **genome**.",
          "Link cell specialization to selective gene expression rather than losing genes.",
          "Distinguish **essential** from **non-essential** amino acids in human nutrition.",
        ],
        commonError: "Stating that different cell types carry different DNA genomes, or claiming that plants lack protein completely.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "membranes-transport",
        strategy: "Detail primary active transport, 3 Na⁺ out : 2 K⁺ in per ATP stoichiometry, uphill direction, and electrogenic resting potential contribution [HL]",
        marks: 4,
        question: "Explain how the **Na⁺/K⁺-ATPase pump** maintains resting ion gradients in a mammalian neuron, including its exact stoichiometry and why it is classified as **electrogenic**.",
        modelAnswer:
          "Na⁺/K⁺-ATPase is a primary active transport antiporter embedded in the neuronal plasma membrane that hydrolyses one ATP molecule per pumping cycle. Each cycle drives conformational changes that export three Na⁺ ions out of the axon and import two K⁺ ions into the cytoplasm, moving both ion species uphill against their steep concentration gradients. Because three positive charges leave for every two positive charges entering, each cycle exports a net +1 elementary positive charge. This unbalanced charge transfer makes the pump electrogenic, directly helping maintain the negative intracellular resting membrane potential.",
        markScheme: [
          {
            point: "The pump carries out active transport, using energy from ATP (1 ATP per cycle).",
            keywords: ["antiporter", "one atp", "1 atp", "primary active"],
          },
          {
            point: "States exact stoichiometry: 3 Na⁺ ions pumped OUT and 2 K⁺ ions pumped IN per ATP.",
            keywords: ["three na⁺", "3 na⁺", "two k⁺", "2 k⁺"],
          },
          {
            point: "Both ions are moved against their concentration gradients (by a change in the shape of the pump).",
            keywords: ["against their", "uphill", "conformational"],
          },
          {
            point: "Explains electrogenic nature: exporting 3 positive charges per 2 imported gives a net +1 outward charge, contributing to the negative inside resting potential.",
            keywords: ["net +1", "negative intracellular", "three positive charges"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of Na⁺/K⁺-ATPase operation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that the pump uses ATP to move Na⁺ and K⁺ without accurate 3:2 stoichiometry or electrogenic explanation.",
            indicators: ["Reverses Na⁺/K⁺ directions or omits net +1 charge export."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Gives exact 3 Na⁺ out / 2 K⁺ in per ATP stoichiometry, movement of both ions against their gradients, and electrogenic link to negative resting potential.",
            indicators: ["All four points clear and accurate."],
          },
        ],
        hints: [
          "Recall '3-2-1': 3 Na⁺ OUT, 2 K⁺ IN per 1 ATP.",
          "Explicitly mention that BOTH ions move **against** their concentration gradients.",
          "Calculate `3 − 2 = +1` net charge exported to explain why the pump is **electrogenic**.",
        ],
        commonError: "Reversing the pump stoichiometry (writing 2 Na⁺ out and 3 K⁺ in) or saying the ions move down their gradients.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "membranes-transport",
        strategy: "Chain basolateral Na⁺/K⁺-ATPase → inward Na⁺ gradient → apical SGLT1 cotransport → intracellular solute buildup → osmosis [HL]",
        marks: 4,
        question: "Explain how **oral rehydration therapy (ORT)** containing both NaCl and glucose restores hydration across the intestinal epithelium far more effectively than drinking pure water alone.",
        modelAnswer:
          "Basolateral Na⁺/K⁺-ATPase pumps continuously export Na⁺ from intestinal epithelial cells, keeping intracellular Na⁺ concentration very low. When a patient drinks ORT containing both NaCl and glucose, luminal Na⁺ flows down its steep electrochemical gradient through apical SGLT1 cotransporters, supplying free energy to pull glucose uphill by secondary active transport. Importing both Na⁺ and glucose into enterocytes elevates intracellular solute concentration and lowers cytoplasmic water potential relative to the gut lumen. Consequently, water moves rapidly out of the intestine into epithelial cells and blood capillaries by osmosis via aquaporins, whereas pure water lacks the solutes needed to trigger this coupled osmotic pull.",
        markScheme: [
          {
            point: "Basolateral Na⁺/K⁺-ATPase pumps maintain a low intracellular [Na⁺] creating a steep inward Na⁺ gradient.",
            keywords: ["basolateral", "low intracellular", "na⁺/k⁺-atpase"],
          },
          {
            point: "Apical SGLT1 couples downhill Na⁺ influx to uphill glucose entry (secondary/indirect active cotransport).",
            keywords: ["sglt1", "secondary active", "cotransport", "downhill"],
          },
          {
            point: "Combined Na⁺ and glucose uptake raises intracellular solute concentration / lowers cellular water potential.",
            keywords: ["solute concentration", "lowers cytoplasmic water potential", "water potential"],
          },
          {
            point: "Water follows rapidly from the lumen into enterocytes and blood by osmosis (via aquaporins), which pure water alone cannot drive as effectively.",
            keywords: ["osmosis", "aquaporins", "osmotic pull"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid membrane-transport explanation of ORT.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions salt/glucose osmosis generally without naming basolateral Na⁺/K⁺ pumps or apical SGLT1 cotransport.",
            indicators: ["Misses secondary active transport link."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Traces the full HL mechanism from basolateral Na⁺/K⁺-ATPase through apical SGLT1 cotransport to reduced intracellular water potential and rapid osmosis.",
            indicators: ["Every step of the physiological chain accurately linked."],
          },
        ],
        hints: [
          "Start on the **basolateral** side: what pump keeps intracellular [Na⁺] low?",
          "Move to the **apical** side: name the cotransporter (**SGLT1**) that brings Na⁺ and glucose in together.",
          "Finish with **water potential** and **osmosis** to explain why water follows those solutes.",
        ],
        commonError: "Claiming SGLT1 directly hydrolyses ATP or claiming glucose alone enters through Na⁺/K⁺-ATPase.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "membranes-transport",
        strategy: "State shared integral transmembrane localization, then contrast voltage gating, ligand gating, and CAM tissue anchoring [HL]",
        marks: 4,
        question: "Compare **voltage-gated ion channels**, **ligand-gated ion channels**, and **cell adhesion molecules (CAMs)** in terms of membrane location, triggering or binding mechanism, and biological role.",
        modelAnswer:
          "All three classes are integral transmembrane proteins anchored across the phospholipid bilayer by hydrophobic domains. Voltage-gated ion channels, such as axonal Na⁺ and K⁺ channels, open reversibly when electrical membrane potential shifts, conducting ions passively during neuronal action potentials. Ligand-gated ion channels, exemplified by nicotinic acetylcholine receptors, open when a specific chemical neurotransmitter binds, mediating passive synaptic ion flux. In contrast, cell adhesion molecules (such as cadherins and integrins) are transmembrane glycoproteins that do not conduct ions; instead they bind neighbouring cells or extracellular matrix components to build cohesive tissues and prevent uncontrolled detachment and cancer metastasis.",
        markScheme: [
          {
            point: "Similarity: all three are integral transmembrane proteins embedded across the phospholipid bilayer.",
            keywords: ["integral transmembrane", "all three"],
          },
          {
            point: "Voltage-gated channels (e.g. Na⁺/K⁺ axonal channels) open in response to membrane-potential changes to allow passive ion flow during action potentials.",
            keywords: ["membrane potential", "action potential", "axonal"],
          },
          {
            point: "Ligand-gated channels (e.g. nicotinic acetylcholine receptors) open upon binding a specific chemical neurotransmitter for passive ion entry.",
            keywords: ["acetylcholine", "neurotransmitter", "nicotinic"],
          },
          {
            point: "CAMs (cadherins/integrins) are transmembrane glycoproteins anchoring cells to neighbours or extracellular matrix for tissue stability (loss promotes metastasis).",
            keywords: ["cadherin", "integrin", "metastasis", "extracellular matrix"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid comparison across the three membrane protein classes.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes one or two protein classes without an explicit similarity or clear mechanistic distinction.",
            indicators: ["Confuses gated passive channels with ATP pumps or omits CAMs."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "States shared integral transmembrane nature and accurately contrasts voltage-gated, ligand-gated (ACh), and CAM (cadherins/integrins) mechanisms and roles.",
            indicators: ["All four points cleanly contrasted."],
          },
        ],
        hints: [
          "Open with a shared feature: all three are **integral transmembrane proteins**.",
          "Make clear that both voltage-gated and ligand-gated channels are **passive** (no ATP) and give one named example of each.",
          "Name **cadherins** or **integrins** under CAMs and mention tissue cohesion / cancer metastasis.",
        ],
        commonError: "Calling voltage-gated or ligand-gated channels 'active pumps' or omitting the shared integral transmembrane similarity in a 'Compare' response.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "organelles-compartmentalization",
        strategy: "Connect nuclear pore selectivity, post-transcriptional splicing separation, and mitotic disassembly/reassembly [HL]",
        marks: 4,
        question: "Explain how the **double nuclear envelope** supports both regulated eukaryotic gene expression during interphase and accurate chromosome segregation during mitosis.",
        modelAnswer:
          "During interphase, the double nuclear membrane is perforated by selective nuclear pores that import transcription factors and nucleotides while exporting mature mRNA and ribosomal subunits. By physically separating nuclear transcription from cytoplasmic 80S translation, the envelope creates a vital processing interval for post-transcriptional modification — including intron removal, alternative exon splicing, 5' capping, and poly-A tailing — enabling one gene to generate multiple protein isoforms. During mitotic prophase, the nuclear envelope disassembles temporarily into membrane vesicles so cytoplasmic spindle microtubules can attach to chromosome kinetochores and segregate chromatids accurately. Once daughter chromosomes separate in telophase, those vesicles fuse to reassemble intact nuclear envelopes around both daughter nuclei.",
        markScheme: [
          {
            point: "Nuclear pores regulate selective entry of nucleotides/transcription factors and export of mature mRNA and ribosomal subunits during interphase.",
            keywords: ["nuclear pores", "transcription factors", "ribosomal subunits"],
          },
          {
            point: "Separating nuclear transcription from cytoplasmic translation enables post-transcriptional modification (intron removal, alternative exon splicing, 5' capping, poly-A tailing).",
            keywords: ["splicing", "intron", "post-transcriptional", "isoforms"],
          },
          {
            point: "During mitosis (prophase), the nuclear envelope disassembles into vesicles so spindle microtubules can attach to chromosomes.",
            keywords: ["vesicles", "spindle", "prophase", "disassembles"],
          },
          {
            point: "In telophase, membrane vesicles fuse to reassemble the double nuclear envelope around each daughter nucleus.",
            keywords: ["telophase", "reassemble", "daughter nuclei"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid explanation of nuclear envelope dynamics.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes nuclear pores OR mitotic breakdown superficially without post-transcriptional splicing or spindle attachment mechanics.",
            indicators: ["Omits HL pre-mRNA splicing separation or vesicle reassembly."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Integrates selective pore traffic, nuclear splicing separation (HL), prophase vesicle breakdown for spindle attachment, and telophase reassembly.",
            indicators: ["Both interphase gene regulation and mitotic dynamics thoroughly explained."],
          },
        ],
        hints: [
          "During interphase, name exact molecules entering and exiting **nuclear pores**.",
          "Highlight the HL payoff of keeping transcription separate from translation (**intron removal and alternative exon splicing**).",
          "During mitosis, explain WHY vesicles must break down in prophase (spindle access) and reform in telophase.",
        ],
        commonError: "Saying the nuclear membrane is permanently destroyed during mitosis (rather than reversibly disassembling into vesicles) or claiming DNA exits nuclear pores to reach ribosomes.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "organelles-compartmentalization",
        strategy: "Connect Golgi packaging, phagocytosis + autophagy hydrolase action, active proton pumping (pH 5), and neutral-cytosol safety",
        marks: 4,
        question: "A mammalian macrophage engulfs an invading bacterium while also containing several aged, damaged mitochondria. Analyse how the **Golgi apparatus** and **lysosomes** cooperate to process both targets safely without digesting the macrophage itself.",
        modelAnswer:
          "Hydrolytic enzymes (proteases, lipases, and nucleases) translated on rough ER are delivered to the Golgi apparatus, where cisternae chemically modify, sort, and bud them from the trans face inside single-membrane lysosomes. To eliminate the engulfed bacterium, lysosomes fuse with the phagocytic vesicle (phagocytosis), while worn-out mitochondria are enclosed in autophagosome vesicles that fuse with lysosomes and are broken down (autophagy) so their monomers can be recycled. Inside every lysosome, ATP-driven proton pumps maintain an acidic microenvironment near pH 5, sequestered behind the single membrane away from neutral cytosol at pH 7.2. Even if minor lysosomal leakage occurs, acid hydrolases are poorly active at neutral cytosolic pH, protecting cellular proteins from self-digestion.",
        markScheme: [
          {
            point: "The Golgi apparatus modifies and sorts hydrolytic enzymes made on the rough ER and packages them into lysosomes (naming the trans face is not needed).",
            keywords: ["trans face", "single-membrane", "proteases", "cisternae"],
          },
          {
            point: "Lysosomes digest both engulfed external bacteria (phagocytosis) and worn-out internal mitochondria (autophagy) to recycle components.",
            keywords: ["phagocytosis", "autophagy", "recycled"],
          },
          {
            point: "The enzymes stay inside the lysosome's membrane, where the pH is kept low (about 5, by proton pumps), away from the cytosol (about pH 7.2).",
            keywords: ["proton pumps", "ph 5", "ph 7.2", "sequestered"],
          },
          {
            point: "If some enzyme leaks out, it works poorly at the neutral pH of the cytosol, so the cell is not digested.",
            keywords: ["self-digestion", "poorly active", "neutral cytosolic"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid analysis of Golgi–lysosome cooperation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that lysosomes digest bacteria without explaining Golgi biogenesis, autophagy, or pH-based protection from self-digestion.",
            indicators: ["Misses autophagy or neutral-cytosol fail-safe."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Links packaging of the enzymes by the Golgi apparatus, digestion of both targets, and the two protections (the membrane and the pH).",
            indicators: ["All four points well reasoned."],
          },
        ],
        hints: [
          "Start at the **Golgi apparatus**: where do lysosomal enzymes come from and which face buds lysosomes?",
          "Name BOTH lysosomal disposal pathways: **phagocytosis** (bacterium) and **autophagy** (damaged mitochondria).",
          "Give TWO reasons the macrophage avoids self-digestion (membrane barrier + pH 5 vs pH 7.2 optimum).",
        ],
        commonError: "Describing lysosomes as double-membrane organelles or forgetting to distinguish autophagy (internal recycling) from phagocytosis (external pathogen digestion).",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "cell-specialization-sav",
        strategy: "Compute exact 3/r values, apply cubic vs quadratic scaling AND t ∝ d², then link to two named geometric cell adaptations",
        marks: 5,
        question: "Using spherical scaling relationships ({{SA / V = 3 / r}} and passive diffusion time `t ∝ d²`), analyse why an unspecialized spherical cell cannot simply grow from radius `5 μm` to `50 μm` to increase metabolic output, and outline TWO structural adaptations cells use instead.",
        modelAnswer:
          "At radius 5 μm, the sphere's SA:V ratio is 3 / 5 = 0.60 μm⁻¹, whereas enlarging radius tenfold to 50 μm collapses SA:V tenfold to 3 / 50 = 0.06 μm⁻¹. This happens because metabolic demand (O₂ need, CO₂ and heat generation) scales with cytoplasmic volume (r³, rising 1000×) while plasma-membrane exchange area scales only with surface area (r², rising just 100×). Simultaneously, because passive diffusion time scales with distance squared (t ∝ d²), a tenfold longer radial path makes diffusion to the cell centre 10² = 100 times slower, starving interior organelles and allowing toxic waste to accumulate. To overcome these limits, cells either flatten dramatically — like wafer-thin Type I pneumocytes (~0.15 μm) or biconcave erythrocytes — to cut diffusion distance, or fold/elongate their membrane — like enterocyte microvilli or narrow root hair cells and neurons — to multiply surface area without adding bulky volume.",
        markScheme: [
          {
            point: "Calculates both sphere SA:V ratios accurately: 0.60 μm⁻¹ (r = 5 μm) falling tenfold to 0.06 μm⁻¹ (r = 50 μm).",
            keywords: ["0.60", "0.06", "tenfold"],
          },
          {
            point: "Links scaling to physiology: metabolic demand scales with volume (r³, 1000×) outpacing exchange surface area (r², 100×).",
            keywords: ["1000", "r³", "metabolic demand", "outpacing"],
          },
          {
            point: "Applies t ∝ d²: tenfold larger radius increases diffusion time to the core by 100-fold, causing O₂ starvation and waste/heat buildup.",
            keywords: ["100 times", "starving", "waste"],
          },
          {
            point: "One structural adaptation with its effect: flattening (type I pneumocyte), a biconcave disc (erythrocyte), folds such as microvilli, or a long thin shape (root hair cell, neuron).",
            keywords: ["type i pneumocytes", "biconcave", "flatten"],
          },
          {
            point: "A second, different adaptation from the same list, with its effect.",
            keywords: ["microvilli", "root hair", "elongate"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid quantitative scaling analysis or geometric adaptations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States qualitatively that larger cells have smaller SA:V without calculating ratios, t ∝ d², or naming specific adaptations.",
            indicators: ["No quantitative 0.60 → 0.06 or 100× diffusion-time calculation."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Computes SA:V drop accurately and explains either r³ vs r² / 100× diffusion delay OR two structural adaptations well.",
            indicators: ["Covers 3–4 mark points cleanly."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Rigorous biophysical analysis integrating exact SA:V calculation (0.60 → 0.06 μm⁻¹), 1000× vs 100× scaling, 100× diffusion delay, and two distinct specialized cell adaptations.",
            indicators: ["All five mark points clearly demonstrated."],
          },
        ],
        hints: [
          "Compute {{3 / 5}} and {{3 / 50}} explicitly, plus how much volume (`10³`) versus area (`10²`) grows.",
          "Apply `t ∝ d²` for a 10× increase in radius: what is `10²`?",
          "Contrast two distinct geometric strategies (e.g. flattening/biconcave shape versus microvilli folding or narrow elongation).",
        ],
        commonError: "Assuming diffusion time merely increases 10-fold instead of 100-fold (`10²`), or stating that larger cells have a larger SA:V ratio because their total surface area increases.",
      },
      {
        id: "b1-b2-form-molecules-cells-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "cell-specialization-sav",
        strategy: "Weigh differentiation breadth, extra-embryonic limits, source/niche control, and self-renewal across all three potency classes",
        marks: 5,
        question: "Evaluate the biological capabilities and limitations of **induced pluripotent stem cells (iPSCs)** compared with **embryonic totipotent cells** and **adult multipotent niches** (bone marrow and hair follicles) for tissue repair.",
        modelAnswer:
          "All three stem-cell sources remain undifferentiated, self-renew by mitosis, and differentiate through selective gene expression. Compared with adult multipotent stem cells — which are restricted to narrow related families such as haematopoietic blood lineages in red bone marrow or hair-shaft and epidermal repair in hair follicle bulges — iPSCs are pluripotent and can generate specialized cells across all three germ layers for multi-organ repair. However, iPSCs have narrower developmental potency than totipotent zygote and early morula (~8-cell) cells because pluripotent cells cannot generate extra-embryonic tissues like the placenta or umbilical cord. A key biological advantage of iPSCs over embryonic blastocyst sources is that they can be derived from adult tissues without harvesting early embryos, though unlike resident multipotent stem cells held safely inside regulated adult niches by local chemical signals and physical anchorage, reprogrammed stem cells require strict external control of proliferation and differentiation, because uncontrolled division could form tumours. Overall, iPSCs bridge wide differentiation versatility with non-embryonic sourcing, whereas adult niches remain essential for continuous localized tissue homeostasis.",
        markScheme: [
          {
            point: "A strength or shared feature of iPSCs (any one): they keep dividing and can differentiate; they can be made from a patient's own adult cells, so rejection is less likely; no embryo is destroyed.",
            keywords: ["self-renew","selective gene expression","undifferentiated","adult tissues"],
          },
          {
            point: "Advantage of iPSCs over adult multipotent niches: iPSCs are pluripotent (form any body tissue across all three germ layers), whereas bone marrow (blood cells) and hair follicles (epidermis/hair) are limited to narrow related lineages.",
            keywords: ["all three germ layers", "haematopoietic", "epidermal", "narrow related"],
          },
          {
            point: "Limitation vs totipotent cells: unlike totipotent zygote/early morula cells, pluripotent iPSCs cannot form extra-embryonic tissues (placenta / umbilical cord) or a whole organism.",
            keywords: ["morula", "extra-embryonic", "placenta", "umbilical cord"],
          },
          {
            point: "Niche regulation contrast: adult multipotent stem cells reside in specialized niches providing chemical signals and physical anchorage that maintain safe, controlled repair.",
            keywords: ["chemical signals", "physical anchorage", "homeostasis"],
          },
          {
            point: "An overall judgement that weighs at least one strength of iPSCs against at least one limitation (for example, wide potential without using embryos against the risk of uncontrolled division or tumours).",
            keywords: ["overall", "versatility", "non-embryonic", "strict external control"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid evaluation of stem-cell potency classes or niches.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines one or two potency terms accurately without weighing capabilities, limitations, and niche regulation.",
            indicators: ["Descriptive list lacking evaluative comparison."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately compares totipotent, pluripotent (iPSC), and multipotent (bone marrow/hair follicle) limits and niche signals with partial overall judgement.",
            indicators: ["Covers 3–4 mark points cleanly."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Balanced IB evaluation weighing germ-layer breadth, extra-embryonic totipotent boundary, bone-marrow/hair-follicle niche anchorage, and clear evaluative conclusion.",
            indicators: ["All five points integrated with explicit evaluation."],
          },
        ],
        hints: [
          "State what all three stem-cell classes share (self-renewal + selective gene expression).",
          "Compare iPSCs BOTH downward (wider than multipotent bone marrow/hair follicles) AND upward (narrower than totipotent zygote/morula because no placenta).",
          "Include how adult **stem-cell niches** regulate proliferation via chemical signals and anchorage, then close with a balanced evaluative summary.",
        ],
        commonError: "Claiming pluripotent iPSCs or embryonic inner-cell-mass cells can grow into a complete baby including placenta (only totipotent cells can), or omitting an explicit evaluative judgement.",
      },
    ],
  },
];
