import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: Core SL — Water, Nucleic Acids & Cell Structure (15 MCQs)
  // answerIndex target spread: [2, 0, 3, 1, 0, 3, 2, 1, 3, 0, 1, 2, 0, 3, 1]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m1",
    title: "MCQ Set 1 · Core SL: Water, Nucleic Acids & Cell Structure",
    level: "SL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Which type of attraction forms **between** neighbouring water molecules and directly accounts for water's cohesive strength in plant xylem vessels?",
        options: [
          "Non-polar covalent bonds formed by equal sharing of electron pairs",
          "Ionic attractions formed by complete transfer of valence electrons",
          "Hydrogen bonds between partially positive H and partially negative O atoms",
          "Hydrophobic interactions caused by exclusion of non-polar hydrocarbon tails",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish intramolecular bonds inside one H₂O molecule from intermolecular attractions between two H₂O molecules.",
        ],
        explanation:
          "Unequal electronegativity inside each H₂O molecule creates a polar dipole (δ− on O, δ+ on H), allowing intermolecular **hydrogen bonds** to link adjacent water molecules into continuous cohesive columns. Covalent bonds occur *within* a single water molecule, not between separate water molecules.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Water climbs upward through narrow cellulose pores in plant leaf cell walls and porous soil even against gravity. Which property of water is primarily responsible for water clinging to the polar cellulose walls?",
        options: [
          "Adhesion of polar water molecules to hydrophilic charged or polar surfaces",
          "Low thermal conductivity preventing evaporation from the mesophyll surface",
          "High specific heat capacity stabilizing the temperature of soil water",
          "Hydrophobic repulsion driving water molecules away from cellulose microfibrils",
        ],
        answerIndex: 0,
        hints: [
          "Compare water attracting itself (cohesion) with water attracting a different polar substance (adhesion).",
        ],
        explanation:
          "**Adhesion** is hydrogen bonding between water molecules and polar/charged surfaces such as cellulose fibres or soil particles, driving capillary action. Cohesion binds water to water, while specific heat capacity governs thermal buffering rather than surface clinging.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why does a ringed seal (*Pusa hispida*) swimming in Arctic seawater require a much thicker insulating layer of blubber than a terrestrial mammal of similar body mass living in air of the exact same temperature?",
        options: [
          "Liquid water has lower buoyancy than air, forcing continuous muscle exertion",
          "Liquid water has a lower specific heat capacity than air, cooling the skin faster",
          "Liquid water has lower viscosity than air, increasing convective wind chill",
          "Liquid water has much higher thermal conductivity than air, conducting body heat away rapidly",
        ],
        answerIndex: 3,
        hints: [
          "Compare the rate of heat transfer through closely packed liquid water molecules versus sparse gas molecules in air.",
          "Remember that water's thermal conductivity is roughly 25 times greater than that of air.",
        ],
        explanation:
          "Water conducts heat roughly 25 times faster than air because its hydrogen-bonded molecules are densely packed, causing rapid heat loss from warm-blooded marine animals. Water actually has *higher* buoyancy, *higher* viscosity, and *higher* specific heat capacity than air.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "water-nucleic-acids",
        question:
          "Which substance is **least** soluble in blood plasma and must therefore be packaged inside lipoprotein complexes for efficient circulatory transport?",
        options: [
          "Glucose molecules carrying multiple polar hydroxyl groups",
          "Cholesterol and triglycerides composed mainly of non-polar hydrocarbon chains",
          "Sodium and chloride ions carrying full positive and negative charges",
          "Polar amino acids with ionized amine and carboxyl groups",
        ],
        answerIndex: 1,
        hints: [
          "Water forms hydration shells around charged ions and polar molecules.",
          "Hydrophobic lipids lack polar regions capable of forming hydrogen bonds with water.",
        ],
        explanation:
          "**Cholesterol and triglycerides** are largely non-polar and hydrophobic, so water molecules cannot form stabilizing hydration shells around them; they travel inside lipoprotein droplets. Glucose, polar amino acids, and Na⁺/Cl⁻ ions all dissolve readily in aqueous plasma.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Which combination correctly lists the three chemical components covalently bonded to form a single **RNA nucleotide**?",
        options: [
          "Ribose pentose sugar, one phosphate group, and either A, U, C, or G",
          "Deoxyribose pentose sugar, one phosphate group, and either A, T, C, or G",
          "Ribose pentose sugar, one amino acid R-group, and either A, U, C, or G",
          "Deoxyribose pentose sugar, one fatty acid chain, and either A, U, C, or G",
        ],
        answerIndex: 0,
        hints: [
          "Recall the pentose sugar and pyrimidine base unique to RNA compared with DNA.",
        ],
        explanation:
          "An RNA nucleotide consists of the five-carbon sugar **ribose** (with an –OH on C2'), a **phosphate group** on C5', and a nitrogenous base (**A, U, C, or G**) on C1'. Deoxyribose and thymine (T) belong to DNA nucleotides, not RNA.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "Chemical analysis of a double-stranded DNA sample shows that **29%** of all nitrogenous bases are **guanine (G)**. What percentage of the bases in this DNA sample are **thymine (T)**?",
        options: ["29%", "42%", "58%", "21%"],
        answerIndex: 3,
        hints: [
          "In double-stranded DNA, cytosine equals guanine (%C = %G).",
          "Subtract (%C + %G) from 100%, then divide equally between A and T.",
        ],
        explanation:
          "Because C pairs exclusively with G, %C = %G = 29%, giving %C + %G = 58%. The remaining 100% − 58% = 42% is split equally between A and T, so **%T = 21%**. Choosing 42% forgets to divide the A + T total by 2.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "How is the **sugar–phosphate backbone** of a single DNA strand formed during polynucleotide synthesis?",
        options: [
          "Hydrogen bonds link the nitrogenous base of one nucleotide to the sugar of the next",
          "Hydrolysis reactions join adjacent deoxyribose rings directly by glycosidic bonds",
          "Condensation reactions form covalent phosphodiester bonds between 3' sugars and 5' phosphates",
          "Ionic attractions bind negatively charged phosphate groups directly to one another",
        ],
        answerIndex: 2,
        hints: [
          "Polymers in biology are built by removing a water molecule to forge a covalent bond.",
          "The backbone alternates sugar–phosphate–sugar–phosphate along each strand.",
        ],
        explanation:
          "Each step in polynucleotide elongation is a **condensation reaction** forming a strong covalent **phosphodiester bond** between the 3'-OH of one pentose sugar and the 5'-phosphate of the incoming nucleotide. Hydrogen bonds link opposite strands across bases, not the backbone.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "When the human insulin gene is inserted into *Escherichia coli* bacteria, the bacterial ribosomes translate the exact same human insulin amino acid sequence. What fundamental feature of life does this demonstrate?",
        options: [
          "Prokaryotes and eukaryotes possess identical 80S ribosomes and nuclear envelopes",
          "The genetic code is universal across organisms, providing evidence of common ancestry",
          "Bacterial DNA lacks thymine and substitutes uracil during protein translation",
          "Human chromosomes are circular and naked like bacterial plasmids",
        ],
        answerIndex: 1,
        hints: [
          "Ask why an mRNA codon like AUG or GCU specifies the same amino acid in both bacteria and humans.",
          "Theme A connects universal molecular traits to shared evolutionary ancestry.",
        ],
        explanation:
          "Virtually every organism decodes the same 64 mRNA triplet codons into the same 20 amino acids (**universality of the genetic code**), strongly supporting descent from a common ancestor. Bacteria still use 70S (not 80S) ribosomes and lack a nuclear envelope.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "In a transmission electron micrograph printed at a magnification of **×6000**, a rod-shaped bacterium measures **24 mm** in length. What is the **actual length** of the bacterium?",
        options: ["0.25 μm", "0.40 μm", "40 μm", "4.0 μm"],
        answerIndex: 3,
        hints: [
          "Convert 24 mm to micrometres first: 1 mm = 1000 μm.",
          "Rearrange M = I / A to A = I / M.",
        ],
        explanation:
          "Convert image size to micrometres: I = 24 mm × 1000 = 24 000 μm. Then A = I / M = 24 000 / 6000 = **4.0 μm**, a realistic bacterial length. Dividing 24 by 6000 without unit conversion gives 0.004 mm (= 4.0 μm), whereas slipping by a factor of 10 produces 0.40 μm or 40 μm.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "Why can a **transmission electron microscope (TEM)** distinguish internal mitochondrial cristae and 25 nm ribosomes that remain completely invisible under a compound light microscope?",
        options: [
          "Electrons have a much shorter wavelength than visible light, giving far higher resolution",
          "Electron beams pass harmlessly through living cells without requiring dehydration",
          "TEM uses glass lenses with thicker curvature to refract visible light at higher angles",
          "TEM illuminates specimens with fluorescent antibodies that glow larger than 200 nm",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the physical wave property that sets the limit of resolution.",
          "Visible light wavelengths are 400–700 nm, limiting light microscopes to ~200 nm resolution.",
        ],
        explanation:
          "**Resolution** depends on wavelength: fast-moving electrons have wavelengths thousands of times shorter than visible light, pushing TEM resolution down to ~0.1–1 nm. TEM specimens must be dead, dehydrated, and placed in a vacuum, and electron beams are focused by electromagnets rather than glass lenses.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which set of four structures is common to typical cells of **all** living organisms, prokaryotic and eukaryotic?",
        options: [
          "Nuclear envelope, mitochondria, cytoplasm, and 80S ribosomes",
          "Plasma membrane, cytoplasm, DNA, and ribosomes",
          "Cellulose cell wall, plasma membrane, linear chromosomes, and Golgi apparatus",
          "Peptidoglycan cell wall, plasmids, nucleoid, and chloroplasts",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate any structure restricted to eukaryotes (like nuclei or mitochondria) or restricted to plants/bacteria (like cellulose or peptidoglycan walls).",
        ],
        explanation:
          "A typical cell — prokaryotic or eukaryotic — has a **plasma membrane**, **cytoplasm**, **DNA**, and **ribosomes** (70S in prokaryotes, 80S in eukaryotic cytoplasm). Animal cells lack cell walls, and prokaryotes lack membrane-bound nuclei and mitochondria.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cell-structure-microscopy",
        question:
          "A student examines an unknown eukaryotic organism under a microscope. Its cells contain a **chitin cell wall**, membrane-bound nuclei, mitochondria, and glycogen granules, but **no chloroplasts**. To which group does this organism belong?",
        options: [
          "Photosynthetic vascular plants",
          "Gram-positive prokaryotic bacteria",
          "Heterotrophic eukaryotic fungi",
          "Multicellular eukaryotic animals",
        ],
        answerIndex: 2,
        hints: [
          "Match the cell wall polysaccharide: plants use cellulose, bacteria use peptidoglycan, and fungi use chitin.",
          "Remember that animals lack cell walls altogether.",
        ],
        explanation:
          "**Fungi** are heterotrophic eukaryotes characterized by **chitin** cell walls, glycogen storage, membrane-bound nuclei, and absence of chloroplasts. Plants have cellulose walls and chloroplasts; bacteria are prokaryotic with peptidoglycan walls; animals lack cell walls.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A scale bar on a high-power electron micrograph of a viral capsid is labelled **`200 nm`** and measures **`40 mm`** long with a ruler. What is the magnification of the micrograph?",
        options: ["×200 000", "×20 000", "×5000", "×2 000 000"],
        answerIndex: 0,
        hints: [
          "Convert both 40 mm and 200 nm into the exact same unit — e.g. both in μm or both in nm.",
          "40 mm = 40 000 μm and 200 nm = 0.2 μm.",
        ],
        explanation:
          "Converting both lengths to micrometres: I = 40 mm = 40 000 μm and A = 200 nm = 0.2 μm. Therefore M = I / A = 40 000 / 0.2 = **×200 000** (equivalently 40 000 000 nm / 200 nm). Misplacing one power of ten gives ×20 000 or ×2 000 000.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Why are **aseptate fungal hyphae** and **striated skeletal muscle fibres** cited as atypical examples in cell theory?",
        options: [
          "They completely lack DNA and cannot synthesize structural proteins",
          "They divide exclusively by prokaryotic binary fission instead of nuclear division",
          "They possess peptidoglycan walls and 70S cytoplasmic ribosomes",
          "They contain many nuclei sharing a large continuous cytoplasm without dividing cell membranes",
        ],
        answerIndex: 3,
        hints: [
          "Cell theory's simplest textbook stereotype imagines each small cell containing a single nucleus inside its own membrane.",
          "Think about how muscle fibres form by fusing many embryonic cells and how aseptate hyphae lack cross-walls.",
        ],
        explanation:
          "Both **striated skeletal muscle fibres** and **aseptate fungal hyphae** are unusually large and **multinucleated** within continuous cytoplasm, challenging the simplistic rule that organisms are built strictly from small discrete single-nucleus cells. Both are true eukaryotes with DNA and 80S ribosomes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "How do bacterial prokaryotic cells such as *Escherichia coli* reproduce asexually to produce two genetically identical daughter cells?",
        options: [
          "By mitosis using spindle microtubules attached to histone-bound linear chromosomes",
          "By binary fission after replicating their circular DNA and pinching inward",
          "By meiosis reducing diploid linear chromosomes to haploid gametes",
          "By budding enveloped virions directly from the nuclear pore complex",
        ],
        answerIndex: 1,
        hints: [
          "Mitosis and meiosis require a eukaryotic mitotic spindle and linear chromosomes.",
          "Recall the simple prokaryotic fission process in which circular DNA replicates and the cell pinches in two.",
        ],
        explanation:
          "Prokaryotes replicate their single circular naked chromosome and divide by **binary fission**, elongating the cell and pinching the plasma membrane and cell wall inward. Mitosis and meiosis occur exclusively in eukaryotes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "A shallow freshwater pond absorbs intense midday tropical sunlight yet its temperature rises by less than 1.5 °C, protecting fish enzymes from thermal denaturation. What molecular feature of liquid water explains this buffering capacity?",
        options: [
          "Intramolecular O–H covalent bonds continuously break and reform as sunlight hits the pond surface",
          "Water's unusually low thermal conductivity stops heat from spreading beneath the top millimetre",
          "Extensive intermolecular hydrogen bonds absorb substantial heat energy before kinetic energy rises",
          "Non-polar dispersion forces between dissolved ions reflect nearly all incoming solar radiation",
        ],
        answerIndex: 2,
        hints: [
          "Recall the property quantified as c = 4.18 J g⁻¹ °C⁻¹.",
          "Think about where added thermal energy goes before water molecules move noticeably faster.",
        ],
        explanation:
          "Liquid water has a **high specific heat capacity** (4.18 J g⁻¹ °C⁻¹) because extensive intermolecular **hydrogen bonds** absorb large amounts of heat energy before molecular kinetic energy (and therefore temperature) rises. A common trap is confusing hydrogen bonds with intramolecular covalent O–H bonds, which do not break during ordinary warming.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "During transport in plant **phloem sap** and human **blood plasma**, hydrophilic molecules such as sugars, amino acids, and urea remain dissolved in water. How does water keep these solutes in solution?",
        options: [
          "Partial charges on polar water molecules form stabilizing hydration shells around polar groups and ions",
          "Water molecules form permanent covalent peptide bonds to dissolved sugars and mineral ions",
          "Hydrophobic repulsion squeezes glucose and amino acids tightly together into lipoprotein droplets",
          "Hydrogen atoms transfer electrons completely to urea to convert it into an insoluble salt",
        ],
        answerIndex: 0,
        hints: [
          "Recall how water's δ− oxygen and δ+ hydrogen atoms interact with charged or polar functional groups.",
          "Contrast hydrophilic solutes (glucose, amino acids, urea) with hydrophobic lipids.",
        ],
        explanation:
          "Polar water molecules orient their partial δ− oxygen and δ+ hydrogen dipoles around ions and polar groups, forming **hydration shells** that keep hydrophilic solutes dissolved for transport. A frequent misconception is grouping polar solutes with hydrophobic lipids inside lipoproteins, which are only needed for non-polar molecules like cholesterol and triglycerides.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why is **DNA** chemically more stable and less prone to spontaneous hydrolysis than **RNA**, making DNA better suited for long-term hereditary storage?",
        options: [
          "DNA nucleotides completely lack negatively charged phosphate groups along their backbone",
          "DNA replaces covalent phosphodiester bonds with far stronger ionic bonds between sugars",
          "DNA uses single-ring purines exclusively, preventing enzyme access to the double helix",
          "Deoxyribose lacks the reactive hydroxyl (–OH) group at carbon 2' that is present in ribose",
        ],
        answerIndex: 3,
        hints: [
          "Compare the exact chemical difference between the pentose sugars deoxyribose and ribose.",
          "Look at carbon 2' (C2') on the five-carbon sugar ring.",
        ],
        explanation:
          "DNA's **deoxyribose** carries only a hydrogen atom on C2', whereas RNA's **ribose** carries a chemically reactive **–OH group on C2'** that accelerates strand cleavage. Students often mistakenly blame RNA's lower stability on missing phosphates or weaker backbone bonds, even though both DNA and RNA share covalent phosphodiester backbones.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "A botanist wants to capture a high-depth-of-field **3D surface image** showing fine ridges on pollen grains and cilia on respiratory epithelium at ~5 nm resolution. Which microscopy technique is best suited?",
        options: [
          "Transmission electron microscopy (TEM) slicing ultrathin sections for 2D internal views",
          "Scanning electron microscopy (SEM) scanning electrons across a metal-coated surface",
          "Compound bright-field light microscopy illuminating stained living cells with visible light",
          "Immunofluorescence light microscopy tracking fluorescent antibodies inside living cytoplasm",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish 2D internal ultrastructure (TEM) from 3D external surface topography (SEM).",
          "Check the target resolution: ~5 nm is far beyond the ~200 nm limit of visible light.",
        ],
        explanation:
          "**Scanning electron microscopy (SEM)** scans an electron beam across a metal-coated surface to generate high-depth-of-field **3D surface topography** at ~3–10 nm resolution. A common exam trap is selecting TEM, which transmits electrons through ultrathin sections to show 2D internal structures like cristae rather than 3D exterior surfaces.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cell-structure-microscopy",
        question:
          "Which set of structural features correctly identifies a mature **flowering plant** palisade cell rather than an animal liver cell?",
        options: [
          "Chitin cell wall, stored glycogen granules, and centrioles inside a centrosome",
          "Peptidoglycan cell wall, circular naked DNA, and 70S cytoplasmic ribosomes",
          "Cellulose cell wall, stored starch granules, large central vacuole, and no centrioles",
          "No cell wall, numerous small temporary vacuoles, chloroplasts, and stored glycogen",
        ],
        answerIndex: 2,
        hints: [
          "Match plant cells with their specific wall polysaccharide, carbohydrate storage polymer, and vacuole type.",
        ],
        explanation:
          "Flowering plant cells possess a **cellulose cell wall**, store carbohydrate as **starch**, maintain a large permanent **central vacuole**, and typically lack centrioles. Students frequently confuse plant walls with fungal **chitin** or bacterial **peptidoglycan**, or attribute animal/fungal **glycogen** storage to plants.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: SL & HL Extension — Microscopy, Molecular Evidence & Endosymbiosis (15 MCQs)
  // answerIndex target spread: [1, 3, 0, 2, 1, 0, 3, 2, 0, 2, 3, 1, 2, 0, 3]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m2",
    title: "MCQ Set 2 · SL & HL Extension: Ultrastructure, Endosymbiosis & Molecular Evidence",
    level: "SL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why do astrobiologists define the **Goldilocks (habitable) zone** around a star specifically in terms of orbital distance and surface temperature?",
        options: [
          "It marks the narrow distance where solar wind delivers gaseous methane and ammonia",
          "It defines the temperature range where liquid water can remain stable on a planet's surface",
          "It identifies the only orbital zone where radioactive phosphorus exists for DNA",
          "It indicates the exact distance where planetary gravity drops low enough to prevent oceans",
        ],
        answerIndex: 1,
        hints: [
          "Metabolic reactions as we know them depend on water being in one particular physical state.",
          "Too close to a star boils water away; too far freezes it solid.",
        ],
        explanation:
          "The **Goldilocks zone** is the range of distances from a host star where a rocky planet with suitable atmospheric pressure and gravity can maintain **liquid water** at its surface — too hot boils water to vapour, too cold locks it as ice. Sufficient gravity is actually required to *retain* water, not lose it.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "In the **Hershey–Chase experiment (1952)**, bacteriophage T2 grown in medium containing radioactive **³²P** infected *E. coli*, was agitated in a blender, and centrifuged. Where was most ³²P radioactivity detected, and what did it prove?",
        options: [
          "In the liquid supernatant, proving phage protein coats stay outside the bacterium",
          "In the bacterial pellet, proving sulfur-containing viral enzymes direct phage assembly",
          "Equally split between pellet and supernatant, proving both protein and DNA enter together",
          "In the bacterial pellet, proving viral DNA enters the host cell as the genetic material",
        ],
        answerIndex: 3,
        hints: [
          "Phosphorus is abundant in the DNA sugar–phosphate backbone but absent from phage capsid proteins.",
          "Centrifugation spins dense bacterial cells down into the pellet while light empty phage coats stay in the supernatant.",
        ],
        explanation:
          "Because **³²P** labels DNA's phosphate backbone (not protein), finding **³²P concentrated inside the bacterial pellet** — and later in progeny phages — proved that **DNA** enters the host cell and carries genetic instructions. In the parallel trial, **³⁵S**-labelled protein remained in the supernatant.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "How did Erwin **Chargaff's** biochemical measurements of base composition across multiple species falsify the **tetranucleotide hypothesis**?",
        options: [
          "They showed that (A + T) : (C + G) ratios vary widely across species rather than staying fixed at 25% each",
          "They showed that RNA contains deoxyribose rather than ribose in mammalian liver nuclei",
          "They showed that total purines always exceed total pyrimidines by a 2 : 1 ratio in eukaryotes",
          "They showed that bacterial DNA contains uracil paired covalently with guanine",
        ],
        answerIndex: 0,
        hints: [
          "The tetranucleotide hypothesis claimed DNA was a monotonous repeating unit of A-T-C-G with 25% of each base.",
          "Chargaff found %A = %T and %C = %G, yet species differed dramatically in %GC vs %AT.",
        ],
        explanation:
          "The tetranucleotide hypothesis predicted identical 25% proportions of A, T, C, and G in all organisms (implying DNA was too repetitive to store complex genes). Chargaff proved that while %A = %T and %C = %G, the **(A + T) : (C + G) ratio varies greatly between species**, confirming DNA has sequence diversity.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A short double-stranded DNA duplex contains **120 base pairs**, of which **45 base pairs** are **G–C pairs**. Each A–T pair is held by 2 hydrogen bonds and each G–C pair by 3. How many hydrogen bonds hold the two strands together across the entire duplex?",
        options: ["240", "255", "285", "315"],
        answerIndex: 2,
        hints: [
          "Find the number of A–T base pairs by subtracting 45 from 120.",
          "Multiply A–T pairs by 2 hydrogen bonds and G–C pairs by 3 hydrogen bonds.",
        ],
        explanation:
          "There are 45 G–C base pairs and 120 − 45 = 75 A–T base pairs. Total hydrogen bonds = (45 × 3) + (75 × 2) = 135 + 150 = **285**. Counting 2 H-bonds for every pair gives 240, while swapping 2 and 3 gives 315.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why must a **purine** always pair with a **pyrimidine** across the DNA double helix?",
        options: [
          "Purines carry positively charged phosphates that attract negatively charged pyrimidines",
          "Pairing a two-ring base with a one-ring base preserves a uniform helix diameter (~2.0 nm)",
          "Only purines contain covalent phosphodiester bonds capable of attaching to deoxyribose",
          "Pyrimidines always form four hydrogen bonds whenever paired with another pyrimidine",
        ],
        answerIndex: 1,
        hints: [
          "Compare the number of carbon–nitrogen rings in purines (A, G) versus pyrimidines (T, C).",
          "Imagine what would happen to the spacing between the two sugar–phosphate backbones if two big rings or two small rings paired.",
        ],
        explanation:
          "Purines (adenine and guanine) have **two fused rings** and pyrimidines (thymine and cytosine) have **one ring**. Pairing one purine with one pyrimidine spans three rings across every rung, maintaining a **uniform ~2.0 nm helix width** without bulges (purine–purine) or pinches (pyrimidine–pyrimidine).",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "water-nucleic-acids",
        question:
          "Which statement accurately describes the structure and electrostatic stabilization of a **eukaryotic nucleosome**?",
        options: [
          "Negatively charged DNA wraps ~1.65 turns around an octamer of positively charged histones, stabilized by H1",
          "Positively charged DNA wraps around four negatively charged phospholipid subunits inside the nucleoid",
          "Single-stranded RNA wraps around bacterial 70S ribosomal proteins to prevent transcription",
          "Histone proteins form covalent peptide bonds directly to nitrogenous bases inside the double helix",
        ],
        answerIndex: 0,
        hints: [
          "Recall the electric charge on DNA's phosphate groups versus basic lysine/arginine amino acids in histones.",
          "Count the core histones in the bead (octamer = 8) plus the external linker histone.",
        ],
        explanation:
          "In eukaryotic chromatin, ~146–147 bp of **negatively charged DNA** (due to phosphate groups) wraps ~1.65 turns around an **octamer of 8 positively charged histone proteins**, clamped by an **H1 linker histone**. Histones bind electrostatically, not via covalent bonds to bases.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "A cell biologist wants to determine the atomic-level **3D native structure** of a fragile viral surface protein in aqueous solution without growing protein crystals or coating it in heavy metal. Which microscopy advance is best suited?",
        options: [
          "Bright-field compound light microscopy using methylene blue stain",
          "Scanning electron microscopy (SEM) of a gold-sputtered specimen",
          "Simple phase-contrast microscopy of living tissue culture",
          "Cryogenic electron microscopy (cryo-EM) of flash-frozen vitrified samples",
        ],
        answerIndex: 3,
        hints: [
          "Look for the technique that rapidly freezes samples in vitreous ice to preserve native protein conformations at sub-nanometre resolution.",
          "Contrast standard SEM surface metal coating against cryogenic flash-freezing.",
        ],
        explanation:
          "**Cryogenic electron microscopy (cryo-EM)** flash-freezes aqueous protein complexes at ~−180 °C in non-crystalline ice and reconstructs near-atomic 3D native structures without crystal growth or metal coating. SEM resolves 3D surfaces at ~3–10 nm and requires metal sputter-coating; light microscopy is limited to ~200 nm.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "One strand of a double-stranded DNA molecule has the base sequence **`5'-GCTATG-3'`**. What is the sequence of the complementary DNA strand written in the **`5' → 3'`** direction?",
        options: [
          "5'-CGATAC-3'",
          "5'-GUAUGC-3'",
          "5'-CATAGC-3'",
          "5'-GTATCG-3'",
        ],
        answerIndex: 2,
        hints: [
          "First pair each base directly beneath the given strand to get the antiparallel 3' → 5' strand.",
          "Then reverse the string completely so you read it from 5' to 3'!",
        ],
        explanation:
          "Pairing antiparallel beneath `5'-GCTATG-3'` yields `3'-CGATAC-5'`. Reversing that strand so it reads in the **`5' → 3'`** direction gives **`5'-CATAGC-3'`**. Choosing `5'-CGATAC-3'` is the classic mistake of forgetting to reverse the antiparallel strand.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which microscopy technique splits a rapidly frozen cell membrane along its **hydrophobic phospholipid tail interior**, revealing embedded integral transmembrane proteins as bumps and pits?",
        options: [
          "Freeze-fracture electron microscopy",
          "Standard bright-field light microscopy",
          "Immunofluorescence antibody staining",
          "Gram-stain oil-immersion microscopy",
        ],
        answerIndex: 0,
        hints: [
          "The hydrophobic middle of the phospholipid bilayer is the mechanically weakest plane when frozen tissue is fractured with a cold knife.",
          "Splitting along this frozen plane leaves transmembrane proteins visible as bumps and pits.",
        ],
        explanation:
          "**Freeze-fracture electron microscopy** cleaves frozen cells along the weak hydrophobic plane between the two phospholipid monolayers, providing historic visual proof of integral proteins spanning the fluid mosaic membrane. Immunofluorescence tracks specific tagged proteins with fluorescent dyes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which observation provides the **strongest** direct evidence that **mitochondria** originated from engulfed free-living aerobic prokaryotes?",
        options: [
          "Mitochondria synthesize ATP exclusively during anaerobic glycolysis in the cytoplasm",
          "Mitochondria contain linear histone-bound chromosomes enclosed by nuclear pore complexes",
          "Mitochondria possess double membranes, circular naked DNA, 70S ribosomes, and divide by binary fission",
          "Mitochondria are surrounded by a rigid peptidoglycan wall identical to plant cell walls",
        ],
        answerIndex: 2,
        hints: [
          "Recall the prokaryotic hallmarks still preserved inside eukaryotic mitochondria and chloroplasts.",
          "Check ribosome size (70S vs 80S), DNA topology, membrane count, and division mechanism.",
        ],
        explanation:
          "Endosymbiotic theory is strongly supported by mitochondria retaining **double membranes** (inner bacterial + outer host vesicle), **circular naked DNA**, **70S ribosomes**, and independent **binary fission**. Mitochondria have neither peptidoglycan walls nor linear histone-bound chromosomes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "cell-structure-microscopy",
        question:
          "Biologists infer that **mitochondria** were acquired by ancestral eukaryotes *before* **chloroplasts**. Which evolutionary distribution best supports this sequence?",
        options: [
          "All living bacteria possess chloroplasts, whereas only archaea possess aerobic mitochondria",
          "Chloroplasts divide by eukaryotic mitosis, whereas mitochondria divide by bacterial fission",
          "Plant cells permanently discard all mitochondria once chloroplasts mature inside green leaves",
          "Almost all eukaryotes possess mitochondria, whereas only photosynthetic lineages possess chloroplasts",
        ],
        answerIndex: 3,
        hints: [
          "Think about which organelle is universally shared across animals, fungi, plants, and protists versus restricted to one subset.",
          "A trait shared by virtually all eukaryotes was acquired earlier in the common eukaryotic ancestor.",
        ],
        explanation:
          "Because almost **all eukaryotes** (animals, fungi, plants, algae) possess mitochondria (or mitochondrial remnants), aerobic endosymbiosis must have occurred early in the common ancestor of eukaryotes, whereas **chloroplasts** were acquired later in a lineage leading to algae and plants.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "A human motor neuron and a human pancreatic beta cell carry the exact same nuclear genome, yet look and function completely differently. What process accounts for this **cell differentiation**?",
        options: [
          "Each cell deletes the unused genes permanently from its chromosomes during mitosis",
          "Different subsets of genes are switched on or off via differential gene expression",
          "Neurons receive maternal DNA only while pancreatic cells receive paternal DNA only",
          "Pancreatic cells replace their 80S ribosomes with prokaryotic 70S ribosomes",
        ],
        answerIndex: 1,
        hints: [
          "All diploid somatic cells retain the complete genome (totipotent cloning proves genes are not deleted).",
          "Focus on which genes are transcribed and translated in each specialized tissue.",
        ],
        explanation:
          "**Cell differentiation** occurs via **differential gene expression**: regulatory transcription factors and epigenetic signals activate specific genes (e.g. insulin in pancreatic beta cells; neurotransmitter channels in neurons) while silencing others, even though the DNA sequence remains identical.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "The schematic below represents a transmission electron micrograph of a chloroplast showing measured printed lengths on the page. What is the **actual length** of the chloroplast?",
        diagram: `<svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chloroplast micrograph schematic showing measured chloroplast length of 55 millimetres and a printed scale bar of 20 millimetres representing 2 micrometres.">
  <rect x="0" y="0" width="420" height="155" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <ellipse cx="210" cy="64" rx="135" ry="34" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
  <ellipse cx="210" cy="64" rx="128" ry="28" fill="none" stroke="#16a34a" stroke-width="1.2"/>
  <!-- Grana stacks -->
  <rect x="135" y="48" width="24" height="6" rx="2" fill="#15803d"/><rect x="135" y="56" width="24" height="6" rx="2" fill="#15803d"/><rect x="135" y="64" width="24" height="6" rx="2" fill="#15803d"/>
  <rect x="198" y="50" width="24" height="6" rx="2" fill="#15803d"/><rect x="198" y="58" width="24" height="6" rx="2" fill="#15803d"/><rect x="198" y="66" width="24" height="6" rx="2" fill="#15803d"/>
  <rect x="260" y="48" width="24" height="6" rx="2" fill="#15803d"/><rect x="260" y="56" width="24" height="6" rx="2" fill="#15803d"/><rect x="260" y="64" width="24" height="6" rx="2" fill="#15803d"/>
  <line x1="159" y1="60" x2="198" y2="60" stroke="#166534" stroke-width="1.6"/>
  <line x1="222" y1="60" x2="260" y2="60" stroke="#166534" stroke-width="1.6"/>
  <!-- Dimension line for chloroplast = 55 mm -->
  <line x1="75" y1="112" x2="345" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="75" y1="106" x2="75" y2="118" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="345" y1="106" x2="345" y2="118" stroke="#0f172a" stroke-width="1.6"/>
  <text x="210" y="128" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Measured image length = 55 mm</text>
  <!-- Scale bar = 20 mm representing 2 um -->
  <line x1="295" y1="22" x2="393" y2="22" stroke="#b91c1c" stroke-width="3.5"/>
  <text x="344" y="15" font-size="10.5" font-weight="700" text-anchor="middle" fill="#b91c1c">2 μm (measures 20 mm)</text>
</svg>`,
        options: ["2.75 μm", "11.0 μm", "5.5 μm", "0.55 μm"],
        answerIndex: 2,
        hints: [
          "First find the magnification from the scale bar: M = 20 000 μm ÷ 2 μm.",
          "Alternatively, use direct proportion: (55 mm ÷ 20 mm) × 2 μm.",
        ],
        explanation:
          "From the scale bar, M = 20 000 μm / 2 μm = ×10 000. Thus the chloroplast's actual length is A = 55 000 μm / 10 000 = **5.5 μm** (or directly (55 / 20) × 2 μm = 5.5 μm). Forgetting to multiply by 2 μm gives 2.75 μm.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Why does a plant cell retain rigidity when placed in fresh rainwater, whereas an animal red blood cell bursts (lyses)?",
        options: [
          "The plant cell has a high-tensile cellulose cell wall that resists osmotic expansion",
          "The plant plasma membrane is completely impermeable to liquid water molecules",
          "Animal red blood cells have large permanent central vacuoles that overfill rapidly",
          "Plant cells lack internal cytoplasm and therefore cannot experience osmotic water influx",
        ],
        answerIndex: 0,
        hints: [
          "Compare the outermost structural layer surrounding a plant cell versus an animal cell.",
          "Think about which polysaccharide gives plant cells high tensile strength to withstand turgor pressure.",
        ],
        explanation:
          "Water enters both cells by osmosis in hypotonic rainwater, but the plant cell's strong **cellulose cell wall** resists expansion as turgor pressure builds, so the wall's inward pressure prevents lysis. Animal cells lack cell walls, so unchecked swelling ruptures the plasma membrane.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "Phylogenetic analyses reveal that **multicellularity** evolved independently in animals, land plants, fungi, and several algal clades. Which evolutionary advantage best explains why multicellularity evolved repeatedly?",
        options: [
          "Multicellular organisms eliminate all genetic mutations during DNA replication",
          "Multicellularity allows cells to abandon eukaryotic organelles and revert to binary fission",
          "Multicellular organisms require no energy input because surface area exceeds volume",
          "Specialization enables division of labour, larger predator-evading size, and longer lifespan",
        ],
        answerIndex: 3,
        hints: [
          "Think of what differentiated tissues can achieve together that a lone microscopic cell cannot.",
          "Consider predator avoidance, cell replacement, and metabolic division of labour.",
        ],
        explanation:
          "Repeated independent evolution of multicellularity was favoured by **division of labour** among differentiated cell types, **larger body size** (reducing predation by phagocytic unicells), and **longer organismal lifespan** through replacement of damaged cells. Multicellularity actually *decreases* overall SA:V ratio and still requires ATP.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "In the **³⁵S** trial of the **Hershey–Chase experiment (1952)**, bacteriophage T2 incorporated radioactive sulfur into cysteine and methionine residues. Why was most ³⁵S radioactivity recovered in the **supernatant** after blending and centrifugation?",
        options: [
          "Sulfur-labelled phage DNA diffused out of lysed bacteria and floated above the heavy protein coats",
          "Blending sheared empty labelled protein capsids off *E. coli* surfaces, leaving them suspended above the bacterial pellet",
          "Centrifugation chemically broke covalent phosphodiester bonds and dissolved viral sulfur into water",
          "Radioactive sulfur prevented bacteriophage tail fibres from attaching to *E. coli* cell walls",
        ],
        answerIndex: 1,
        hints: [
          "Recall which viral macromolecule contains sulfur (cysteine/methionine) and stays outside the host bacterium.",
          "Think about what the kitchen blender physically removed before centrifugation spun intact bacteria to the bottom.",
        ],
        explanation:
          "Radioactive **³⁵S** labelled phage **protein coats** exclusively. After DNA injection, blending sheared empty viral capsids off the outside of *E. coli*, so centrifugation spun dense bacteria into the pellet while light **³⁵S protein coats remained in the supernatant**. Mixing up ³⁵S (protein/supernatant) with ³²P (DNA/pellet) is a classic HL exam error.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "DNA and RNA polymerases synthesize new polynucleotide strands strictly in the **`5' → 3'`** direction. Which chemical group must be exposed at the growing end of the nascent strand for each incoming nucleotide to join?",
        options: [
          "A free 3' hydroxyl (–OH) group on the terminal pentose sugar, condensing with the incoming 5' phosphate",
          "A free 5' phosphate group on the terminal pentose sugar, condensing with the incoming 3' base",
          "A free 1' nitrogenous base ring forming a covalent phosphodiester link to the next ribose",
          "A free 2' oxygen atom on deoxyribose forming a hydrogen bond to the incoming phosphate",
        ],
        answerIndex: 0,
        hints: [
          "Trace the direction of growth: new nucleotides are always added to the 3' end of the chain.",
          "Check which functional group sits on C3' of pentose and which sits on C5' of the incoming nucleotide.",
        ],
        explanation:
          "Elongation in the **`5' → 3'`** direction adds each incoming nucleotide's **5' phosphate** to the exposed **3' hydroxyl (–OH)** group of the growing chain via a condensation reaction forming a phosphodiester bond. A common mistake is reversing the ends and assuming nucleotides add onto the 5' phosphate.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "A researcher wants to pinpoint the exact location of a single target cytoskeletal protein inside fixed epithelial cells using **specific antibodies** tagged with light-emitting molecules excited by a laser. Which microscopy technique is being used?",
        options: [
          "Freeze-fracture electron microscopy splitting frozen lipid bilayers along their hydrophobic core",
          "Scanning electron microscopy coating dried cells in a thin reflective layer of gold",
          "Immunofluorescence microscopy detecting fluorophore-labelled antibodies bound to target antigens",
          "Cryogenic electron microscopy vitrifying purified aqueous proteins at −180 °C",
        ],
        answerIndex: 2,
        hints: [
          "Look for the prefix referring to immune molecules (antibodies) combined with glowing dyes (fluorophores).",
          "Notice that UV/laser excitation of dyes distinguishes this method from electron-beam imaging.",
        ],
        explanation:
          "**Immunofluorescence microscopy** attaches fluorescent dyes (fluorophores) to specific **antibodies** that bind only the target protein or organelle, glowing under UV or laser light. Students sometimes confuse it with cryo-EM or freeze-fracture EM, neither of which uses antibody-linked fluorophores.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "Eukaryotic **lysosomes** maintain an acidic lumen (pH ≈ 4.5) containing hydrolytic enzymes while the surrounding cytoplasm remains near pH 7.2. Which primary benefit of eukaryotic **compartmentalization** does this illustrate?",
        options: [
          "Expanding the plasma membrane surface area so bacteria can enter by binary fission",
          "Establishing localized optimal pH for digestive enzymes while protecting cytoplasmic proteins from breakdown",
          "Allowing 70S ribosomes to synthesize chloroplast pigments without light energy",
          "Eliminating all energy costs associated with transporting substrates across membranes",
        ],
        answerIndex: 1,
        hints: [
          "Think about what would happen to normal cytoplasmic enzymes if active digestive hydrolases floated freely in the cytosol.",
          "Connect membrane enclosure to localized pH optima.",
        ],
        explanation:
          "Membrane compartmentalization lets lysosomes maintain an **acidic pH (~4.5)** optimal for hydrolytic enzymes while isolating them from the neutral cytoplasm so vital cellular proteins are not accidentally digested. A common error is claiming internal membranes have zero energy cost; building membranes costs ATP, yet the metabolic efficiency and safety outweigh the cost.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "cell-structure-microscopy",
        question:
          "Sequencing ribosomal RNA genes isolated from a spinach leaf cell reveals three evolutionarily distinct rRNA populations: nuclear, mitochondrial, and chloroplast. According to **endosymbiotic theory**, which prokaryotic groups show the closest sequence homology to **mitochondria** and **chloroplasts** respectively?",
        options: [
          "Mitochondria cluster with cyanobacteria; chloroplasts cluster with thermophilic archaea",
          "Mitochondria cluster with eukaryotic fungi; chloroplasts cluster with Gram-positive cocci",
          "Both mitochondria and chloroplasts cluster exclusively with modern methanogenic archaea",
          "Mitochondria cluster with α-proteobacteria; chloroplasts cluster with photosynthetic cyanobacteria",
        ],
        answerIndex: 3,
        hints: [
          "Match each organelle's ancestral metabolic specialty (aerobic respiration vs oxygenic photosynthesis) to its bacterial ancestor.",
          "Recall the sixth line of molecular phylogenetic evidence for endosymbiosis.",
        ],
        explanation:
          "Molecular phylogenetics shows that **mitochondrial** DNA and rRNA cluster closely with aerobic **α-proteobacteria**, whereas **chloroplast** DNA and rRNA cluster with photosynthetic **cyanobacteria** — directly confirming two separate bacterial engulfment events. Swapping α-proteobacteria and cyanobacteria is a frequent HL recall slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "water-nucleic-acids",
        question:
          "Water ({{H_2}}O, molar mass 18 g mol⁻¹) is a liquid across most of Earth's surface, whereas methane ({{CH_4}}, molar mass 16 g mol⁻¹) boils at −161.5 °C and is a gas. What molecular difference explains water's far higher boiling point?",
        options: [
          "Water molecules are polar and form extensive intermolecular hydrogen bonds that absorb large amounts of thermal energy before breaking",
          "Water molecules contain ionic bonds between oxygen and hydrogen atoms that require extreme temperatures to dissociate into vapour",
          "Methane molecules have a much smaller covalent radius and cannot form any covalent bonds between carbon and hydrogen atoms",
          "Water has a much higher molar mass than methane, so gravitational attraction alone keeps liquid water molecules tightly packed",
        ],
        answerIndex: 0,
        hints: [
          "Compare the polarity of O–H bonds in bent water molecules versus C–H bonds in symmetrical methane molecules.",
          "Think about which intermolecular attraction must be overcome to separate liquid water molecules into gas.",
        ],
        explanation:
          "Oxygen is much more electronegative than hydrogen, giving bent **water** molecules permanent dipoles that form **intermolecular hydrogen bonds** requiring substantial thermal energy to break. Non-polar **methane** lacks permanent dipoles and hydrogen bonds, so very little kinetic energy separates its molecules. A common error is confusing covalent O–H bonds with ionic bonds.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Both the ringed seal (*Pusa hispida*) and the black-throated loon (*Gavia arctica*) possess sleek, streamlined body profiles when swimming underwater. Which physical property of liquid water primarily drives this hydrodynamic adaptation?",
        options: [
          "Water's exceptionally low density reduces upward buoyancy so aquatic vertebrates must stay flat to avoid sinking rapidly",
          "Water's poor solvent capacity prevents dissolved salts from lubricating the skin or plumage during rapid diving",
          "Water's high viscosity resists shear flow and creates substantial drag that streamlined bodies and flippers minimize",
          "Water's low specific heat capacity causes rapid overheating during swimming unless body shape maximizes friction",
        ],
        answerIndex: 2,
        hints: [
          "Compare the resistance experienced when pushing your hand quickly through water versus through air.",
          "Identify the physical property caused by intermolecular hydrogen bonds resisting flow past a moving body.",
        ],
        explanation:
          "Extensive hydrogen bonding gives liquid water much higher **viscosity** than air, generating strong drag against moving organisms; streamlined bodies, flippers, and posteriorly placed webbed feet minimize this resistance. Water actually has high density (giving strong buoyancy) and high specific heat capacity.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why does liquid water serve as the universal **medium of metabolism** inside the cytoplasm of both prokaryotic and eukaryotic cells?",
        options: [
          "Water permanently converts all non-polar lipids into water-soluble carbohydrates before enzymes interact with them",
          "Polar water molecules dissolve hydrophilic substrates and enzymes, allowing rapid diffusion and molecular collisions",
          "Water lowers activation energy directly by donating phosphate groups to every catabolic enzyme in the cytosol",
          "Water solidifies around active sites at 37 °C so substrates remain locked in fixed positions within the cytoplasm",
        ],
        answerIndex: 1,
        hints: [
          "Consider what enzymes and polar substrates must be able to do inside cytoplasm for chemical reactions to occur.",
          "Link water's solvent polarity to mobility and collisions between reactants.",
        ],
        explanation:
          "As a polar solvent, **water** forms hydration shells around hydrophilic ions, substrates, and soluble enzymes so they move freely and collide frequently in cytoplasm to drive metabolic reactions. Water does not chemically turn hydrophobic lipids into carbohydrates or freeze at body temperature.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "water-nucleic-acids",
        question:
          "Which pairing correctly identifies a **pentose sugar** and a **nitrogenous base** found in **RNA** but absent from **DNA**?",
        options: [
          "Deoxyribose carrying –H on carbon-2' paired with the pyrimidine thymine",
          "Glucose carrying six carbon atoms paired with the purine guanine",
          "Deoxyribose carrying –OH on carbon-2' paired with the purine adenine",
          "Ribose carrying –OH on carbon-2' paired with the pyrimidine uracil",
        ],
        answerIndex: 3,
        hints: [
          "Check which five-carbon sugar gives RNA its name (ribonucleic acid).",
          "Recall which single-ring base replaces thymine inside RNA strands.",
        ],
        explanation:
          "**RNA** nucleotides contain **ribose** (which has a reactive hydroxyl **–OH** group on carbon-2') and the pyrimidine base **uracil (U)** in place of thymine. **DNA** uses **deoxyribose** (lacking that oxygen on C2') and **thymine (T)**. Both DNA and RNA contain adenine, cytosine, and guanine.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "Because each position along a single DNA strand can hold any one of four nitrogenous bases (A, T, C, or G), how many distinct nucleotide sequences are possible for a short DNA motif exactly **6 nucleotides** long?",
        options: [
          "4096",
          "1296",
          "24",
          "720",
        ],
        answerIndex: 0,
        hints: [
          "Each of the 6 positions has 4 independent choices of base, so apply the formula 4^n.",
          "Multiply 4 × 4 × 4 × 4 × 4 × 4 step by step (note that 4³ = 64).",
        ],
        explanation:
          "A sequence of length {{n}} built from 4 bases has {{4^n}} possible sequences. For {{n = 6}}, {{4^6 = 64 * 64 = 4096}} distinct sequences, illustrating DNA's immense information storage capacity. Computing {{6^4 = 1296}} reverses the base and exponent, while {{4 * 6 = 24}} erroneously multiplies instead of raising to a power.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q26",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A double-stranded DNA segment contains **250 base pairs** (**500 nucleotides** in total). Analysis reveals that **28%** of all nitrogenous bases are **adenine (A)**. Given that each A–T base pair is held together by 2 hydrogen bonds and each G–C base pair by 3 hydrogen bonds, how many **hydrogen bonds** hold the two complementary strands together across this segment?",
        options: [
          "500",
          "550",
          "610",
          "750",
        ],
        answerIndex: 2,
        hints: [
          "First find how many A nucleotides are present out of 500 total nucleotides — each A pairs with one T to form one A–T base pair.",
          "Subtract the number of A–T pairs from 250 total base pairs to find the number of G–C base pairs.",
          "Count 2 hydrogen bonds per A–T pair and 3 hydrogen bonds per G–C pair, then sum.",
        ],
        explanation:
          "Out of 500 nucleotides, {{0.28 * 500 = 140}} are adenine, pairing with 140 thymine nucleotides to form **140 A–T base pairs**. The remaining {{250 - 140 = 110}} base pairs are **G–C pairs** (110 G + 110 C). Total hydrogen bonds = {{(140 * 2) + (110 * 3) = 280 + 330 = 610}}. Using 2 H-bonds for every pair gives 500, while using 3 for every pair gives 750.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "Two membrane vesicles inside a eukaryotic cell are separated by **120 nm**. Under a compound light microscope they merge into a single blur, whereas under a transmission electron microscope (TEM) they appear as two distinct circles. What physical difference explains this?",
        options: [
          "Light microscopes lack glass objective lenses capable of magnifying images beyond ×100",
          "Electrons have a much shorter wavelength than visible light, giving TEM vastly higher resolution",
          "Visible light waves pass straight through all heavy-metal stains without ever diffracting",
          "TEM uses living hydrated cells in air, preventing shrinkage of the gap between vesicles",
        ],
        answerIndex: 1,
        hints: [
          "Recall the approximate resolution limit of visible-light microscopy (~200 nm) compared with 120 nm.",
          "Connect resolution limits directly to the wavelength of the imaging radiation (light vs electron beam).",
        ],
        explanation:
          "Visible light has wavelengths of ~400–700 nm, imposing a diffraction **resolution limit** of roughly **200 nm**, so objects only 120 nm apart blur together. Electron beams have wavelengths thousands of times shorter, allowing TEM to resolve points down to ~0.1–1 nm. TEM specimens must be dead, dehydrated, and placed in a vacuum.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A printed transmission electron micrograph of a yeast vacuole includes a scale bar labelled **`2.0 μm`** that measures **50 mm** long with a ruler. If the vacuole image measures **90 mm** across on the same micrograph, what is the **actual width** of the vacuole?",
        options: [
          "1.1 μm",
          "2.5 μm",
          "4.5 μm",
          "3.6 μm",
        ],
        answerIndex: 3,
        hints: [
          "Convert the measured scale bar length from mm to μm (50 mm = 50 000 μm) and divide by 2.0 μm to find the magnification.",
          "Convert the vacuole image width (90 mm = 90 000 μm) and divide by the magnification (or use the direct ratio 90 / 50 × 2.0 μm).",
        ],
        explanation:
          "Magnification {{M = 50000 / 2.0 = 25000}} (×25 000). Actual vacuole width {{A = I / M = 90000 / 25000 = 3.6}} μm (confirmed by proportion: {{(90 / 50) * 2.0 = 3.6}} μm). Inverting the ratio ({{(50 / 90) * 2.0 ≈ 1.1}} μm) is a common calculation slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which description accurately characterizes the **genetic material** and **ribosomes** visible in a transmission electron micrograph of the prokaryote *Escherichia coli*?",
        options: [
          "Linear chromosomes enclosed inside a double nuclear envelope alongside 80S ribosomes attached to rough ER",
          "Multiple membrane-bound nuclei distributed through cytoplasm alongside chloroplasts containing 80S ribosomes",
          "A single circular chromosome of naked DNA in a nucleoid region alongside smaller 70S ribosomes in cytoplasm",
          "No DNA or ribosomes at all because prokaryotic metabolism relies solely on peptidoglycan cell walls",
        ],
        answerIndex: 2,
        hints: [
          "Recall that prokaryotes lack a membrane-bound nucleus and lack membrane-bound organelles like rough ER.",
          "Check the ribosome size (70S vs 80S) and DNA organization (circular naked DNA in a nucleoid) of bacteria.",
        ],
        explanation:
          "Prokaryotes such as *E. coli* house a single **circular chromosome of naked DNA** within a non-membrane-bound **nucleoid** region, and translate proteins on **70S ribosomes** free in the cytoplasm. Linear nuclear chromosomes and 80S ribosomes bound to rough ER are eukaryotic features.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cell-structure-microscopy",
        question:
          "Which comparison accurately distinguishes **flowering plant cells**, **animal cells**, and **fungal cells** across carbohydrate storage and cell-wall chemistry?",
        options: [
          "Plants store starch inside cellulose walls; animals store glycogen with no cell wall; fungi store glycogen inside chitin walls",
          "Plants store glycogen inside chitin walls; animals store starch with cellulose walls; fungi store starch with no cell wall",
          "Plants store cellulose inside starch walls; animals store chitin with no cell wall; fungi store starch inside cellulose walls",
          "Plants store starch inside peptidoglycan walls; animals store glycogen inside chitin walls; fungi store starch with no cell wall",
        ],
        answerIndex: 0,
        hints: [
          "Match each eukaryotic kingdom to its structural cell wall polymer: cellulose (plants), chitin (fungi), or none (animals).",
          "Check which kingdom stores starch versus which two kingdoms store glycogen.",
        ],
        explanation:
          "Flowering **plants** build **cellulose** cell walls and store **starch**; **animals** lack cell walls and store **glycogen**; **fungi** build **chitin** cell walls and also store **glycogen** (and lack chloroplasts). Peptidoglycan is characteristic of bacterial cell walls, not plants.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-structure-microscopy",
        question:
          "Why is it impossible to observe **living, actively dividing cells** using either a conventional **transmission electron microscope (TEM)** or a **scanning electron microscope (SEM)**?",
        options: [
          "Electrons have wavelengths too long to bounce off hydrated plasma membranes without blurring",
          "Electron beams require a high vacuum and dehydrated, chemically fixed or metal-coated samples, which kills cells",
          "Living cells contain chlorophyll pigments that absorb all electrons before an image can form on screen",
          "Both TEM and SEM magnify samples by less than ×400, which is too weak to visualize living eukaryotic nuclei",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to an electron beam if air molecules or liquid water vapour sit inside the microscope column.",
          "Recall the sample preparation requirements (vacuum, ultrathin sectioning or heavy-metal coating) for TEM and SEM.",
        ],
        explanation:
          "Air and water vapour scatter electrons, so conventional **TEM** and **SEM** operate under a **high vacuum** with chemically fixed, dehydrated, stained or metal-coated specimens — making it impossible to image living cells. Light microscopes work in air at atmospheric pressure and can observe living cells directly.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A typical plasma membrane phospholipid bilayer measures **7.5 nm** in thickness, whereas an animal epithelial cell measures **30 μm** in width. How many times wider is the epithelial cell than the thickness of its plasma membrane?",
        options: [
          "4 times",
          "40 times",
          "400 times",
          "4000 times",
        ],
        answerIndex: 3,
        hints: [
          "Convert both measurements into the exact same unit before dividing (1 μm = 1000 nm).",
          "Express 30 μm in nanometres (30 000 nm), then divide by 7.5 nm.",
        ],
        explanation:
          "Convert the cell width to nanometres: {{30 * 1000 = 30000}} nm. Divide by membrane thickness: {{30000 / 7.5 = 4000}} times wider. Forgetting to convert micrometres to nanometres gives the distractor {{30 / 7.5 = 4}}, off by a factor of 1000.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m2-q33",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "cell-structure-microscopy",
        question:
          "A transmission electron micrograph of an unknown organism measuring **45 μm** across reveals a double-membrane nucleus, 80S ribosomes on rough ER, a cellulose cell wall, starch grains, a large central vacuole, and stacked thylakoid membranes, with no centrioles. What can be deduced about this cell?",
        options: [
          "It is a prokaryotic cyanobacterium that performs photosynthesis inside membrane-bound chloroplasts",
          "It is a heterotrophic fungal cell adapted for extracellular digestion and glycogen storage",
          "It is a photosynthetic eukaryotic plant cell capable of maintaining turgor and synthesizing starch",
          "It is a mammalian ciliated epithelial cell specialized for rapid aerobic motility",
        ],
        answerIndex: 2,
        hints: [
          "Check the double-membrane nucleus and 80S ribosomes first to decide between prokaryote and eukaryote.",
          "Combine the cellulose wall, starch grains, large central vacuole, and stacked thylakoid membranes (chloroplasts) to pinpoint the eukaryotic group.",
        ],
        explanation:
          "A **double-membrane nucleus**, rough ER, and **80S ribosomes** confirm the cell is **eukaryotic**, while the **cellulose cell wall**, **large central vacuole** (turgor), **starch** store, absence of centrioles, and **thylakoids** (chloroplasts) uniquely identify a photosynthetic **plant cell**. Cyanobacteria are prokaryotes lacking nuclei and chloroplasts, and fungi have chitin walls and no plastids.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: HL Mastery — Origins of Cells, Viruses & Experimental Data (15 MCQs)
  // answerIndex target spread: [3, 1, 2, 0, 2, 1, 0, 3, 1, 2, 0, 3, 1, 2, 0]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m3",
    title: "MCQ Set 3 · HL Mastery: Origins of Cells, Viruses & Experimental Data",
    level: "HL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Why could simple carbon compounds form spontaneously on **prebiotic Earth (~4.2 Ga)** yet cannot accumulate abiotically to generate brand-new cells on Earth today?",
        options: [
          "Prebiotic Earth had an ozone shield and abundant oxygen that accelerated monomer formation",
          "Modern Earth lacks liquid water and volcanic heat sources needed for chemical reactions",
          "Prebiotic Earth had abundant bacterial decomposers that synthesized amino acids in oceans",
          "Modern Earth has an oxidizing O₂-rich atmosphere and existing microbes that rapidly degrade or consume free organics",
        ],
        answerIndex: 3,
        hints: [
          "Compare two modern barriers to spontaneous abiogenesis: atmospheric chemistry and existing living organisms.",
          "Early Earth lacked both free O₂ (an oxidizing agent) and living scavengers.",
        ],
        explanation:
          "Early Earth's anoxic atmosphere (no free O₂ or ozone) allowed UV radiation and lightning to drive abiotic monomer synthesis without oxidative breakdown. Today, **free atmospheric O₂** oxidizes exposed organic precursors and **ubiquitous living microbes** immediately consume any free organic molecules.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "origins-of-cells-hl",
        question:
          "In the **Miller–Urey experiment (1953)**, electrical sparks discharged through water vapour, {{CH_4}}, {{NH_3}}, and {{H_2}} produced amino acids. What is a major scientific **limitation** when extrapolating this result to the origin of the first cells?",
        options: [
          "The experiment accidentally produced living bacteria rather than non-living organic molecules",
          "The exact reducing gas mix of early Earth is uncertain, and simple monomers alone do not form self-replicating polymers or cells",
          "The experiment failed to produce any carbon-containing organic molecules after one week",
          "The glass apparatus excluded water vapour, preventing condensation reactions from being tested",
        ],
        answerIndex: 1,
        hints: [
          "Think about both the assumed prebiotic atmospheric gases AND the gap between individual amino acids and living cells.",
          "Geochemists now debate whether early Earth had a strongly reducing atmosphere or more CO₂ and N₂.",
        ],
        explanation:
          "While Miller–Urey proved organic monomers (amino acids) can form abiotically, geochemical models debate whether early Earth's atmosphere was as strongly reducing as assumed (it may have held more CO₂ and N₂), and forming **monomers** is only the first step toward **polymerization, membranes, and heredity**.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Why was the spontaneous self-assembly of **amphipathic fatty acids** into bilayer vesicles a decisive step toward the first living cells?",
        options: [
          "Fatty acid vesicles directly encode triplet codons for translating ribosomal proteins",
          "Fatty acid membranes synthesize atmospheric oxygen by splitting water under UV light",
          "Compartmentalization separates an internal aqueous chemistry from the environment and concentrates reactants",
          "Amphipathic lipids form rigid cellulose walls that block all small molecules from entering",
        ],
        answerIndex: 2,
        hints: [
          "What does enclosing a droplet of water inside a hydrophobic bilayer accomplish for early chemical reactions?",
          "Contrast reacting molecules diffusing freely in a vast ocean with reactants trapped inside a tiny membrane compartment.",
        ],
        explanation:
          "Amphipathic molecules spontaneously orient hydrophilic heads outward and hydrophobic tails inward to form **vesicles (protocells)**, establishing a **distinct internal chemical environment**, concentrating reacting molecules, and enabling growth and division. Lipids do not encode codons or generate O₂.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Which **dual capability** makes **RNA** the leading candidate for the first genetic system in the **RNA World hypothesis**?",
        options: [
          "RNA can store heritable sequence information by base pairing AND catalyse reactions as ribozymes",
          "RNA is chemically more stable than double-stranded DNA AND contains twenty distinct amino acid side chains",
          "RNA forms amphipathic lipid bilayers spontaneously AND transports oxygen across hydrothermal chimneys",
          "RNA contains thymine for error-proof repair AND divides autonomously by binary fission",
        ],
        answerIndex: 0,
        hints: [
          "Recall the DNA–protein chicken-and-egg paradox: early life needed ONE molecule that could play both roles.",
          "Remember what kind of molecule forms peptide bonds inside modern ribosomes!",
        ],
        explanation:
          "The **RNA World** solves the chicken-and-egg paradox because RNA both **stores genetic sequences** (enabling complementary template copying) and folds into **catalytic ribozymes** (still preserved in the rRNA peptidyl transferase core of modern ribosomes). DNA is more stable than RNA, not vice versa.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "origins-of-cells-hl",
        question:
          "How many distinct single-stranded **RNA sequences** are possible for a short prebiotic oligomer containing **5 nucleotides**?",
        options: ["20", "625", "1024", "4096"],
        answerIndex: 2,
        hints: [
          "There are 4 possible RNA bases (A, U, C, G) at each of the 5 positions.",
          "Compute 4⁵ = 4 × 4 × 4 × 4 × 4.",
        ],
        explanation:
          "With 4 independent choices (A, U, C, G) at each of 5 positions, there are 4⁵ = **1024** distinct sequences. Choosing 20 multiplies 4 × 5 instead of raising to a power, 625 reverses base and exponent (5⁴), and 4096 is 4⁶.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Why do many biologists identify **alkaline deep-sea hydrothermal vents** as the most plausible habitat for the **Last Universal Common Ancestor (LUCA)**?",
        options: [
          "Alkaline vents receive intense ultraviolet light needed to drive plant-like oxygenic photosynthesis",
          "Alkaline vents provide H₂, Fe–S mineral catalysts, UV shelter, and natural proton (H⁺) gradients across mineral pores",
          "Alkaline vents are completely sterile today, preserving fossilized eukaryotic nuclei from 4.0 Ga",
          "Alkaline vents maintain sub-zero temperatures that freeze organic monomers in protective ice",
        ],
        answerIndex: 1,
        hints: [
          "Reconstructed LUCA genes indicate an anaerobic, heat-loving chemoautotroph using H₂, CO₂, and iron–sulfur chemistry.",
          "Think about the pH difference between alkaline vent fluid (pH ~10) and mildly acidic early seawater (pH ~5–6).",
        ],
        explanation:
          "Alkaline hydrothermal vents supply warm mineral-rich **H₂**, catalytic **Fe–S surfaces**, protection from surface UV bombardment, and **natural transmembrane H⁺ gradients** across porous mineral chimneys that could power early carbon fixation and chemiosmosis.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "origins-of-cells-hl",
        question:
          "Which statement accurately distinguishes **LUCA** from the very first protocell on Earth?",
        options: [
          "LUCA was already a cellular organism with DNA, ribosomes, and the universal code, whereas earlier rival lineages went extinct",
          "LUCA was a naked non-cellular amino acid monomer formed directly inside a lightning bolt",
          "LUCA was the first eukaryotic cell to engulf both mitochondria and chloroplasts simultaneously",
          "LUCA lived only 500 million years ago after multicellular animals colonized land",
        ],
        answerIndex: 0,
        hints: [
          "Read the word 'Last' in Last Universal Common Ancestor very carefully!",
          "Every surviving domain shares DNA, ribosomes, membranes, and ATP — so LUCA already had all of those.",
        ],
        explanation:
          "**LUCA** (~3.8–4.2 Ga) was NOT the first protocell; it was the *last* shared ancestor of all *surviving* cellular life (Bacteria, Archaea, Eukarya), meaning it already possessed DNA, ribosomes, membranes, and the universal genetic code while earlier pre-LUCA lineages left no surviving descendants.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "viruses-diversity-hl",
        question:
          "Which combination of features is shared by **bacteriophage lambda (λ)**, **SARS-CoV-2**, and **HIV**?",
        options: [
          "Host-derived phospholipid envelope, spike glycoproteins, and reverse transcriptase enzyme",
          "Linear double-stranded DNA genome, long flexible tail, and peptidoglycan-digesting lysozyme",
          "70S ribosomes, circular naked chromosome, and autonomous ATP generation by glycolysis",
          "Small fixed size, nucleic acid genetic material, protein capsid, and obligate intracellular parasitism",
        ],
        answerIndex: 3,
        hints: [
          "Check which features apply to ALL THREE viruses rather than just one or two of them.",
          "Remember phage λ has NO lipid envelope and SARS-CoV-2 has NO reverse transcriptase.",
        ],
        explanation:
          "All viruses — including phage λ, SARS-CoV-2, and HIV — share a **small fixed size**, a **nucleic acid genome** (DNA or RNA), a **protein capsid**, and **obligate intracellular parasitism** (lacking ribosomes and independent metabolism). Phage λ is non-enveloped dsDNA, whereas HIV and SARS-CoV-2 are enveloped RNA viruses.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "viruses-diversity-hl",
        question:
          "During the **lysogenic cycle** of **bacteriophage lambda (λ)** inside *E. coli*, what happens to the injected viral DNA?",
        options: [
          "It immediately triggers lysozyme synthesis and bursts the host cell within twenty minutes",
          "It integrates into the host bacterial chromosome as a dormant prophage replicated during binary fission",
          "It is reverse-transcribed from single-stranded RNA into complementary DNA inside the host nucleus",
          "It remains outside the bacterium attached to the empty protein capsid on the peptidoglycan wall",
        ],
        answerIndex: 1,
        hints: [
          "Contrast immediate host destruction (lytic) with dormant vertical inheritance (lysogenic).",
          "Recall the name given to integrated bacteriophage DNA inside a bacterial chromosome.",
        ],
        explanation:
          "In the **lysogenic cycle**, bacteriophage λ DNA integrates into the *E. coli* chromosome as a **prophage**. A phage repressor protein prevents lytic gene expression so the bacterium divides normally, passing the prophage to every daughter cell until stress induces excision into the lytic cycle.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "Why does **HIV** require the viral enzyme **reverse transcriptase** inside an infected human helper T-cell?",
        options: [
          "To hydrolyse the peptidoglycan wall of the helper T-cell prior to viral entry",
          "To translate viral mRNA directly into capsid proteins without using host 80S ribosomes",
          "To synthesize complementary viral DNA (cDNA) from its single-stranded RNA genome prior to host-genome integration",
          "To proofread viral RNA strands and eliminate all point mutations in envelope gp120",
        ],
        answerIndex: 2,
        hints: [
          "HIV is a retrovirus carrying an RNA genome, yet it integrates permanently into the host cell's nuclear DNA.",
          "Host cells lack an enzyme that copies an RNA template backward into DNA.",
        ],
        explanation:
          "**Reverse transcriptase** catalyses the synthesis of double-stranded complementary **DNA (cDNA)** from HIV's **+ssRNA** genome so that viral integrase can insert it into the helper T-cell's nuclear DNA. Importantly, reverse transcriptase *lacks* proofreading, causing high mutation rates.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "viruses-diversity-hl",
        question:
          "Two bacteriophage λ virions each infect a separate *E. coli* cell and complete **2** consecutive lytic cycles with a burst size of **50** virions per infected host cell (assuming every released virion infects a fresh cell). How many total virions are present at the end of the 2nd cycle?",
        options: ["200", "2500", "10 000", "5000"],
        answerIndex: 3,
        hints: [
          "Use exponential lytic amplification: N = N₀ × B^k.",
          "After cycle 1: 2 × 50 = 100 virions. Each of those 100 virions then produces 50 more!",
        ],
        explanation:
          "Using N = N₀ × B^k = 2 × 50² = 2 × 2500 = **5000** virions. Computing 50² = 2500 forgets the 2 initial virions, while 2 × 50 × 2 = 200 treats exponential multiplication as linear.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "What genomic observation provides the **strongest evidence** that viruses originated **multiple times independently (convergent evolution)** rather than from a single common ancestral virus?",
        options: [
          "Every known virus shares an identical 16S ribosomal RNA sequence inherited from LUCA",
          "All viruses possess double-stranded DNA genomes packaged inside lipid envelopes",
          "Viruses infect exclusively prokaryotic hosts and never enter eukaryotic nuclei",
          "No single gene is conserved across all viral families, which span diverse genome and capsid types",
        ],
        answerIndex: 3,
        hints: [
          "Compare cellular life (where universal rRNA genes link all three domains to LUCA) with the virosphere.",
          "Ask whether all known viruses share any single universal conserved gene or identical nucleic acid chemistry.",
        ],
        explanation:
          "Unlike cellular domains united by universal rRNA and core translational genes, **no single gene is conserved across all viral families**, and viruses use wildly divergent nucleic acid strategies (dsDNA, ssDNA, dsRNA, +ssRNA, −ssRNA, retroviruses) — pointing to **multiple independent convergent origins** (progressive escape, regressive reduction, and/or virus-first pathways).",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "Why must public-health agencies reformulate seasonal **influenza vaccines** almost every year?",
        options: [
          "Influenza DNA polymerase inserts extra histone proteins that shield the capsid from antibodies",
          "Error-prone viral RNA polymerase lacks proofreading, causing rapid antigenic drift in surface HA and NA glycoproteins",
          "Human B-lymphocytes permanently lose all memory cells within thirty days of vaccination",
          "Antibiotics prescribed for winter colds mutate the influenza peptidoglycan cell wall",
        ],
        answerIndex: 1,
        hints: [
          "Influenza is an RNA virus whose surface proteins (haemagglutinin HA and neuraminidase NA) are recognized by host antibodies.",
          "Think about the proofreading ability of viral RNA-dependent RNA polymerase.",
        ],
        explanation:
          "Influenza's **RNA-dependent RNA polymerase** lacks 3'→5' proofreading, so rapid point mutations continuously alter surface **HA and NA glycoprotein** shapes (**antigenic drift**), allowing new strains to evade antibodies elicited by previous vaccines.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A linear segment of eukaryotic nuclear DNA is **4000 bp** long and folds into nucleosomes with a regular repeat spacing of **200 bp** per nucleosome (147 bp wrapped around the core octamer plus 53 bp of linker DNA). Excluding H1 linker histones, how many **individual core histone protein molecules** are bound along this segment?",
        options: ["20", "80", "160", "200"],
        answerIndex: 2,
        hints: [
          "First divide the total DNA length (4000 bp) by the repeat length per nucleosome (200 bp) to find the number of nucleosomes.",
          "Each nucleosome core is a histone OCTAMER — 8 individual histone proteins per bead.",
        ],
        explanation:
          "Number of nucleosomes = 4000 bp / 200 bp = 20 nucleosomes. Because each nucleosome core consists of a **histone octamer** (8 histone proteins: 2 each of H2A, H2B, H3, H4), the total number of core histone molecules is 20 × 8 = **160**. Selecting 20 gives the nucleosome count rather than individual histone proteins.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "viruses-diversity-hl",
        question:
          "When two distinct **influenza A** strains co-infect the same host cell in a pig, progeny virions can inherit whole RNA segments mixed from both parent viruses, abruptly creating a pandemic strain. What is this mechanism called?",
        options: [
          "Antigenic shift via reassortment of segmented viral RNA genomes",
          "Lysogenic induction via excision of a dormant DNA prophage",
          "Antigenic drift via single-base substitution during DNA proofreading",
          "Horizontal conjugation via bacterial sex pili and circular plasmids",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish gradual point mutations (drift) from abrupt swapping of whole genome segments during co-infection (shift).",
          "Influenza A carries 8 separate RNA genome segments that can reassort inside a co-infected host cell.",
        ],
        explanation:
          "Influenza A carries an 8-segment RNA genome. During co-infection, swapping entire RNA segments between two strains causes **antigenic shift (reassortment)**, producing sudden major changes in surface HA/NA antigens to which human populations have little prior immunity.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Geochemists analysing graphite inclusions inside 3.9-billion-year-old rocks discover a markedly elevated ratio of **¹²C to ¹³C** compared with abiotic volcanic carbon. Why is this isotopic enrichment taken as early evidence of life?",
        options: [
          "Intense prebiotic UV radiation selectively destroyed heavy ¹³C atoms inside primordial oceans",
          "Radioactive decay converted abiotic ¹³C nuclei into lighter ¹²C nuclei inside bacterial cell walls",
          "Living metabolic carbon-fixing enzymes preferentially incorporate lighter ¹²C over heavier ¹³C",
          "Carbonaceous chondrite meteorites contain pure ¹²C completely devoid of ¹³C isotopes",
        ],
        answerIndex: 2,
        hints: [
          "Recall how biological carbon fixation discriminates between stable carbon isotopes of slightly different atomic mass.",
          "Note that both ¹²C and ¹³C are stable (non-radioactive) isotopes of carbon.",
        ],
        explanation:
          "Biological carbon-fixing enzymes react slightly faster with the lighter **¹²C** isotope than with heavier **¹³C**, leaving ancient biogenic graphite enriched in **¹²C** by ~3.7–4.1 Ga. A common misconception is confusing stable ¹²C/¹³C fractionation with radioactive decay (such as ¹⁴C dating, which only works for tens of thousands of years).",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Condensation reactions linking organic monomers into polypeptides or polynucleotides release water and are unfavourable in dilute ocean water. How could **hot mineral clay surfaces** such as montmorillonite have aided prebiotic polymerization?",
        options: [
          "By adsorbing and concentrating monomers while excluding water to favour condensation bonding",
          "By synthesizing cellular ATP molecules directly from dissolved atmospheric nitrogen gas",
          "By enclosing organic polymers inside double-layered phospholipid membranes automatically",
          "By supplying pre-existing ribosomal enzymes that proofread newly assembled RNA strands",
        ],
        answerIndex: 0,
        hints: [
          "Think about the two main physical obstacles to abiotic polymerization in open ocean water: dilution and excess water favouring hydrolysis.",
          "Mineral clay lattices carry charged surfaces that bind organic monomers closely together.",
        ],
        explanation:
          "Hot mineral clay surfaces such as **montmorillonite** concentrate dilute monomers closely together on charged mineral planes while excluding bulk water, shifting chemical equilibrium toward **condensation polymerization**. Students sometimes mistakenly attribute membrane formation to clays rather than to self-assembling amphipathic fatty acids.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "After its spike (S) glycoprotein binds a human **ACE2** receptor, **SARS-CoV-2** releases its positive-sense single-stranded RNA (**+ssRNA**) genome into the cytoplasm. Why can host ribosomes synthesize viral proteins immediately without reverse transcription?",
        options: [
          "SARS-CoV-2 carries its own bacterial 70S ribosomes packaged inside the phospholipid envelope",
          "Host RNA polymerase immediately converts SARS-CoV-2 RNA into double-stranded nuclear DNA",
          "ACE2 receptors directly splice viral RNA into the host chromosome as a permanent provirus",
          "Positive-sense +ssRNA shares the coding polarity of mRNA and is translated directly by host 80S ribosomes",
        ],
        answerIndex: 3,
        hints: [
          "Compare a positive-sense +ssRNA coronavirus genome with normal eukaryotic messenger RNA (mRNA).",
          "Remember that SARS-CoV-2 is NOT a retrovirus and replicates via viral RNA-dependent RNA polymerase.",
        ],
        explanation:
          "Because **SARS-CoV-2** has a positive-sense **+ssRNA** genome (~30 kb) with the exact same `5' → 3'` coding polarity as host mRNA, host cytoplasmic **80S ribosomes** translate it directly into viral proteins (including RNA-dependent RNA polymerase). A frequent HL trap is confusing coronaviruses with retroviruses like HIV, which require reverse transcriptase and chromosomal integration.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "viruses-diversity-hl",
        question:
          "Giant DNA viruses such as **Mimivirus** and **Pandoravirus** carry huge double-stranded DNA genomes encoding hundreds of proteins, yet still lack ribosomes and autonomous metabolism. Which evolutionary hypothesis for viral origins do these giant viruses best support?",
        options: [
          "The progressive (escape) hypothesis proposing derivation from small mobile retrotransposons",
          "The regressive (reduction) hypothesis proposing genome shrinkage from ancestral cellular parasites",
          "The universal common ancestor hypothesis proposing descent of all viruses from one proto-virus",
          "The endosymbiotic hypothesis proposing engulfment of cyanobacteria by ancestral eukaryotes",
        ],
        answerIndex: 1,
        hints: [
          "Match the giant size and remnants of cellular genes in Mimivirus/Pandoravirus to an ancestor that started larger and simplified over time.",
          "Distinguish 'progressive' (building up from mobile elements) from 'regressive' (shedding cellular machinery).",
        ],
        explanation:
          "Giant DNA viruses such as **Mimivirus** and **Pandoravirus** provide strong support for the **regressive (reduction) hypothesis**, which proposes that some DNA viruses evolved through extreme reductive loss of ribosomes and metabolic pathways from once-independent cellular parasites. Confusing regressive reduction with the progressive escape hypothesis (applied to retroviruses/small RNA viruses) is a common trap.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "If HIV evolves resistance to a single antiretroviral drug with probability {{10^(-5)}} per replication cycle, why does **triple-drug combination therapy (HAART)** targeting three independent viral enzymes halt viral escape so effectively?",
        options: [
          "A single virion must acquire three independent mutations simultaneously, lowering escape probability toward {{10^(-15)}}",
          "Combining three drugs adds their separate failure probabilities to {{3 * 10^(-5)}}, eliminating reverse transcriptase",
          "Three antiretroviral drugs directly restore 3' → 5' exonuclease proofreading activity to HIV reverse transcriptase",
          "Triple therapy permanently destroys the peptidoglycan cell wall surrounding newly budded HIV virions",
        ],
        answerIndex: 0,
        hints: [
          "Apply the multiplication rule for independent probabilities across three separate viral targets (e.g. reverse transcriptase, integrase, protease).",
          "Calculate (10⁻⁵) × (10⁻⁵) × (10⁻⁵).",
        ],
        explanation:
          "When three independent drugs block three different viral enzymes simultaneously, one virion must acquire all three specific mutations at once, reducing probability from {{10^(-5)}} toward {{(10^(-5))^3 = 10^(-15)}} — far below daily replication counts. A classic math error is *adding* probabilities ({{3 * 10^(-5)}}) rather than multiplying independent probabilities.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: MCQ Paper 4 · SL Core Application — Water Chemistry, DNA & Microscopy (20 MCQs)
  // answerIndex target spread: [1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 2, 0, 3, 1, 0, 2, 0, 3, 2, 1]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m4",
    title: "MCQ Set 4 · Core Application: Water Chemistry, DNA & Microscopy (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Inside a single water molecule ({{H_2}}O), why does the oxygen atom carry a partial negative charge ({{δ^-}}) while each hydrogen atom carries a partial positive charge ({{δ^+}})?",
        options: [
          "Oxygen transfers two electrons permanently to hydrogen, producing full ionic charges",
          "Oxygen attracts shared bonding electrons more strongly than hydrogen in polar covalent O–H bonds",
          "Hydrogen atoms form intermolecular hydrogen bonds with oxygen inside the same molecule",
          "Oxygen and hydrogen share electron pairs equally along a perfectly linear symmetrical axis",
        ],
        answerIndex: 1,
        hints: [
          "Compare oxygen's pull on shared electrons (electronegativity) against hydrogen's pull inside one H₂O molecule.",
        ],
        explanation:
          "Because oxygen is more electronegative than hydrogen, the shared electrons in each intramolecular **polar covalent O–H bond** spend more time near oxygen, giving O a partial negative charge ({{δ^-}}) and H a partial positive charge ({{δ^+}}). A very common trap is claiming hydrogen bonds occur *inside* a single water molecule rather than *between* neighbouring molecules.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Inside a plant leaf, spongy mesophyll cell walls must remain coated with a thin film of liquid water so carbon dioxide can dissolve before diffusing into cells. Which property of water keeps these cellulose walls continuously moist?",
        options: [
          "Water's high buoyant density pushing liquid sap upward out of stomatal air spaces",
          "Water's high thermal conductivity transferring leaf heat directly into mesophyll chloroplasts",
          "Non-polar hydrophobic interactions anchoring water droplets tightly onto waxy cuticles",
          "Adhesion of polar water molecules to hydrophilic cellulose microfibrils via capillary action",
        ],
        answerIndex: 3,
        hints: [
          "Cellulose carries numerous polar hydroxyl groups that attract polar water molecules.",
          "Distinguish water-to-water attraction (cohesion) from water-to-cell-wall attraction (adhesion).",
        ],
        explanation:
          "**Adhesion** occurs when polar water molecules form hydrogen bonds with hydrophilic **cellulose** cell walls, drawing water continuously across porous mesophyll walls by **capillary action** to sustain gas exchange. Students often confuse this surface wetting with cohesion alone or hydrophobic cuticle repulsion.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "water-nucleic-acids",
        question:
          "The **black-throated loon** (*Gavia arctica*) flies rapidly through air and dives deeply through cold lakes. Which pairing accurately links its structural adaptations to the physical properties of **air** and **water**?",
        options: [
          "Wings give all lift in low-buoyancy air; dense, relatively solid bones, streamlined torso and rear webbed feet for diving in high-viscosity water",
          "Dense heavy blubber for low-viscosity air; broad flat feathers to reduce buoyancy in low-density water",
          "Thick skeletal marrow for high-buoyancy air; rough scaly skin to increase drag in low-viscosity water",
          "Hollow air-filled bones for high thermal conductivity in air; tiny wings to maximize upward buoyancy in air",
        ],
        answerIndex: 0,
        hints: [
          "Compare air (very low buoyancy, very low viscosity) against liquid water (high buoyancy, high viscosity, high thermal conductivity).",
          "Recall how the loon solves flight lift in air versus drag and rapid heat loss underwater.",
        ],
        explanation:
          "Because air offers negligible **buoyancy**, the black-throated loon relies on its wings for all aerodynamic lift, while its dense, relatively solid (less air-filled) bones reduce buoyancy for diving; underwater, high **viscosity** creates substantial drag overcome by a streamlined body and posteriorly placed webbed feet (with oil-waterproofed feathers curbing heat loss). Confusing water as having lower viscosity than air is a classic reversal error.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A laboratory aquarium contains **250 g** of liquid water (specific heat capacity {{c = 4.18}} J g⁻¹ °C⁻¹). How much thermal energy in **kilojoules (kJ)** is absorbed when the water temperature rises by **6.0 °C**?",
        options: ["1.05 kJ", "62.7 kJ", "6.27 kJ", "6270 kJ"],
        answerIndex: 2,
        hints: [
          "Calculate energy in joules first using Q = m c ΔT.",
          "Divide your result in joules by 1000 to convert to kilojoules (kJ).",
        ],
        explanation:
          "Using {{Q = m c ΔT = 250 * 4.18 * 6.0 = 6270}} J. Dividing by 1000 converts joules to kilojoules: **6.27 kJ**. Selecting 6270 kJ forgets to convert J to kJ, whereas 1.05 kJ omits the 6.0 °C temperature rise.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Large marine mammals such as blue whales and other baleen whales grow far heavier than terrestrial mammals without collapsing under their own mass. Which physical property of liquid water directly reduces their skeletal load?",
        options: [
          "Water's high specific heat capacity preventing heat loss from deep bone tissue",
          "Water's high surface tension suspending submerged animals above the seabed",
          "Water's polar solvent action dissolving heavy calcium salts out of bones",
          "Water's high density (~1000 kg m⁻³) generating strong upward buoyant force",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the upward force exerted by a dense fluid against gravity on a submerged body.",
          "Recall liquid water's approximate density (~1000 kg m⁻³) compared with air (~1.2 kg m⁻³).",
        ],
        explanation:
          "Liquid water has a high density (~1000 kg m⁻³), generating a substantial upward **buoyant force** that counteracts gravity and supports massive aquatic bodies with reduced skeletal stress. A common trap is confusing underwater buoyancy with surface tension, which only acts at the air–water interface for tiny insects like water striders.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Within a single DNA or RNA nucleotide, to which specific carbons of the five-carbon pentose ring are the **nitrogenous base** and the **phosphate group** covalently attached?",
        options: [
          "Nitrogenous base on C5'; phosphate group on C1'",
          "Nitrogenous base on C1'; phosphate group on C5'",
          "Nitrogenous base on C2'; phosphate group on C3'",
          "Nitrogenous base on C3'; phosphate group on C2'",
        ],
        answerIndex: 1,
        hints: [
          "Remember why polynucleotide ends are named 5' (free phosphate) and 3' (free –OH), while C2' distinguishes ribose from deoxyribose.",
        ],
        explanation:
          "In every nucleotide, the **nitrogenous base** bonds covalently to carbon **1' (C1')** and the negatively charged **phosphate group** attaches to carbon **5' (C5')** (while C3' carries the –OH used in chain elongation and C2' distinguishes ribose from deoxyribose). Swapping C1' and C5' is a frequent structural diagram slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Which pair consists exclusively of **single-ring pyrimidine** nitrogenous bases found inside **DNA**?",
        options: [
          "Cytosine (C) and thymine (T)",
          "Adenine (A) and guanine (G)",
          "Cytosine (C) and uracil (U)",
          "Adenine (A) and thymine (T)",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish two-ring purines (A, G) from one-ring pyrimidines (C, T, U).",
          "Check which pyrimidine occurs in DNA rather than RNA.",
        ],
        explanation:
          "**Cytosine (C)** and **thymine (T)** are both single-ring **pyrimidines** found in DNA (uracil is a pyrimidine found in RNA rather than DNA). Selecting adenine and guanine confuses pyrimidines with double-ring **purines**, while picking cytosine and uracil forgets the question specifies DNA.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why does double-stranded DNA combine **strong covalent phosphodiester bonds** along each strand with **individually weak hydrogen bonds** between the two strands?",
        options: [
          "Weak hydrogen bonds scramble the base sequence rapidly while covalent bonds unzip during transcription",
          "Covalent bonds link complementary bases directly while hydrogen bonds link adjacent deoxyribose sugars",
          "Covalent bonds lock the linear sequence securely while hydrogen bonds allow local enzymatic unzipping",
          "Hydrogen bonds prevent helicase from separating strands while covalent bonds dissolve in aqueous cytoplasm",
        ],
        answerIndex: 2,
        hints: [
          "Think of DNA as a zipper: what must stay permanently intact, and what must open temporarily for copying or transcription?",
          "Contrast backbone stability against local strand separation by helicase or RNA polymerase.",
        ],
        explanation:
          "Strong **covalent phosphodiester bonds** lock the linear nucleotide sequence permanently so hereditary information does not scramble, whereas thousands of individually weak **hydrogen bonds** provide collective stability yet allow helicase or RNA polymerase to unzip strands locally. Reversing which bond occurs along the backbone versus across base pairs is a frequent exam error.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A double-stranded DNA fragment consists of **500 base pairs** (1000 nucleotides in total). Biochemical assay shows that **18%** of all bases are **adenine (A)**. How many **cytosine (C)** nucleotides are present in this fragment?",
        options: ["160", "320", "180", "640"],
        answerIndex: 1,
        hints: [
          "Apply complementary pairing: %T = %A = 18%, so find %C + %G first, then divide by 2 for %C.",
          "Multiply %C by the total number of nucleotides (1000), not by the number of base pairs (500)!",
        ],
        explanation:
          "Since %A = %T = 18%, %A + %T = 36%, leaving %C + %G = 64% and therefore **%C = 32%**. Out of 1000 total nucleotides, 32% equals **320** cytosine nucleotides. Choosing 160 mistakenly takes 32% of 500 base pairs instead of 1000 nucleotides, while 640 gives total C + G combined.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "Two double-stranded DNA molecules have identical lengths of 500 base pairs. Fragment X contains **68% G–C base pairs**, whereas Fragment Y contains **34% G–C base pairs**. Why does Fragment X require a **higher temperature** to separate into single strands?",
        options: [
          "Fragment X has longer covalent phosphodiester bonds between adjacent nucleotides than Fragment Y",
          "Fragment X contains ribose sugars with extra 2' hydroxyl groups stabilizing the double helix",
          "Fragment X pairs two double-ring purines together across every rung to widen the helix",
          "Each G–C pair forms 3 hydrogen bonds versus 2 per A–T pair, so more thermal energy is needed to unzip X",
        ],
        answerIndex: 3,
        hints: [
          "Count the hydrogen bonds holding each A–T pair versus each G–C pair.",
          "Relate total hydrogen bonds between the two strands to the heat energy needed to separate them.",
        ],
        explanation:
          "Each **G–C base pair** is stabilized by **3 hydrogen bonds** compared with **2 hydrogen bonds** in each **A–T pair**, so a higher G–C fraction (Fragment X) means substantially more total hydrogen bonds and a higher melting temperature. A common distractor confuses strand separation with breaking backbone phosphodiester bonds, which remain intact during thermal denaturation.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "A student attaches an extra-strong magnifying eyepiece to a compound light microscope, raising total magnification to **×2500**, yet still cannot see individual **90 nm** coronavirus particles. Why do the virions remain invisible?",
        options: [
          "Viruses lack carbon atoms and therefore allow visible light to pass through without reflection",
          "Visible light rays kill viruses instantaneously before they can be focused by glass lenses",
          "Light-microscope resolution is physically limited to ~200 nm by the wavelength of visible light",
          "Compound light microscopes can only visualize objects enclosed inside a cellulose cell wall",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish magnification (enlarging an image) from resolution (distinguishing two close points).",
        ],
        explanation:
          "**Resolution**, not magnification, sets the smallest structure visible. Because visible light has wavelengths of 400–700 nm, light microscopes cannot resolve objects smaller than **~200 nm** regardless of how high magnification is pushed ('empty magnification'). Thinking higher magnification reveals smaller details is one of the most frequent microscopy misconceptions.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A typical mitochondrion measures **2.4 μm** in length, whereas a cytosolic eukaryotic ribosome measures **24 nm** in diameter. How many times longer is the mitochondrion than the ribosome?",
        options: ["100", "10", "1000", "0.1"],
        answerIndex: 0,
        hints: [
          "Convert both measurements into the exact same unit before dividing.",
          "Remember 1 μm = 1000 nm, so 2.4 μm = 2400 nm.",
        ],
        explanation:
          "Converting micrometres to nanometres: 2.4 μm × 1000 = 2400 nm. Dividing 2400 nm by 24 nm gives **100** times longer. Choosing 0.1 divides 2.4 directly by 24 without converting units, while 10 or 1000 misplaces one power of ten.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "An animal cheek epithelial cell has an actual diameter of **35 μm** and is drawn in a textbook diagram at a magnification of **×800**. What is the measured diameter of the cell in the textbook drawing in **millimetres (mm)**?",
        options: ["0.28 mm", "2.8 mm", "280 mm", "28 mm"],
        answerIndex: 3,
        hints: [
          "Rearrange M = I / A to I = M × A.",
          "Calculate I in micrometres first (800 × 35 μm), then divide by 1000 to convert μm to mm.",
        ],
        explanation:
          "Using {{I = M * A = 800 * 35 = 28 000}} μm. Since 1 mm = 1000 μm, converting to millimetres gives 28 000 / 1000 = **28 mm**. Selecting 2.8 mm or 280 mm results from shifting the decimal point by the wrong power of ten during unit conversion.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "The marine green alga *Acetabularia* grows 5–10 cm tall with a distinct root-like rhizoid, stalk, and umbrella-shaped cap. Why is *Acetabularia* a well-known atypical example when cell theory is discussed?",
        options: [
          "It is a prokaryotic bacterium that evolved macroscopic cellulose tissues without DNA",
          "It reaches macroscopic size and complex morphology while remaining a single cell with one nucleus",
          "It contains thousands of independent nuclei floating inside aseptate chitin filaments",
          "It lacks a plasma membrane and cytoplasm, surviving purely as a crystalline protein capsid",
        ],
        answerIndex: 1,
        hints: [
          "Compare *Acetabularia* (giant single cell with ONE nucleus) against multinucleated muscle fibres and aseptate fungal hyphae.",
          "Focus on how big a single unicellular eukaryote can grow.",
        ],
        explanation:
          "*Acetabularia* is a giant unicellular green alga that attains 5–10 cm height with differentiated body regions yet consists of just **one single cell controlled by a single nucleus** at its base — challenging the assumption that large complex organisms must be multicellular. Students often confuse *Acetabularia* with multinucleated aseptate fungal hyphae.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-structure-microscopy",
        question:
          "Mature mammalian **red blood cells** and plant **phloem sieve tube elements** are both specialized eukaryotic cells that depart from the typical textbook cell diagram. Which structural modification do both share?",
        options: [
          "Both lose their nuclei during differentiation to maximize internal capacity for haemoglobin or sap transport",
          "Both replace their eukaryotic plasma membrane with a rigid bacterial peptidoglycan cell wall",
          "Both fuse hundreds of cells together to form multinucleated cylindrical contractile fibres",
          "Both abandon 80S ribosomes in favour of 70S ribosomes to accelerate aerobic respiration",
        ],
        answerIndex: 0,
        hints: [
          "Think about which major organelle is absent from mature human erythrocytes and mature sieve tube elements.",
          "Connect that absence to their specialized transport roles.",
        ],
        explanation:
          "Both mature mammalian **red blood cells** and plant **phloem sieve tube elements** become **anucleate** during differentiation, freeing internal space to pack maximum haemoglobin or allow unobstructed phloem sap flow. Confusing these anucleate cells with multinucleated striated skeletal muscle fibres is a common slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which row correctly matches three prokaryotic bacterial structures — **plasmids**, **pili**, and the **peptidoglycan cell wall** — with their primary functions?",
        options: [
          "Plasmids: protein synthesis; pili: aerobic ATP production; cell wall: lipid bilayer fluidity",
          "Plasmids: osmotic support; pili: photosynthetic light capture; cell wall: RNA translation",
          "Plasmids: small accessory DNA rings; pili: adhesion or conjugation; cell wall: structural protection",
          "Plasmids: hydrolytic digestion; pili: mitotic spindle assembly; cell wall: histone storage",
        ],
        answerIndex: 2,
        hints: [
          "Check each optional bacterial structure individually: what are small extra-chromosomal DNA loops called?",
          "Recall how bacterial pili help cells adhere to surfaces or transfer DNA during conjugation.",
        ],
        explanation:
          "In prokaryotic bacteria, **plasmids** are small accessory circular DNA rings, **pili** are surface projections enabling adhesion and conjugation, and the **peptidoglycan cell wall** provides structural shape and osmotic protection. Attributing mitosis or aerobic mitochondria-like functions to bacterial pili is a common prokaryote/eukaryote mix-up.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "cell-structure-microscopy",
        question:
          "An exocrine pancreatic cell synthesizes, chemically modifies, and exports large quantities of digestive protein enzymes. Which sequence of eukaryotic structures accurately traces this secretory pathway?",
        options: [
          "80S ribosomes on rough ER → Golgi apparatus → secretory vesicles fusing with plasma membrane",
          "70S ribosomes in nucleoid → smooth ER → central vacuole → cellulose cell wall",
          "Lysosomes → mitochondria → smooth ER → nuclear pore complexes",
          "Golgi apparatus → 80S ribosomes on rough ER → nuclear envelope → nucleolus",
        ],
        answerIndex: 0,
        hints: [
          "Start where exported proteins are translated on membrane-bound eukaryotic ribosomes.",
          "Recall which organelle modifies proteins and packages them into export vesicles.",
        ],
        explanation:
          "Secreted proteins in eukaryotes are translated by **80S ribosomes** studded on the **rough endoplasmic reticulum (rER)**, transported to the **Golgi apparatus** for modification and sorting, and packaged into **vesicles** for export. Confusing smooth ER (lipid synthesis) with rough ER (exported protein synthesis) or putting Golgi before rER is a classic exam trap.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-structure-microscopy",
        question:
          "Which pair of cellular traits is shared by both **animal** cells and **fungal** cells, distinguishing both kingdoms from photosynthetic **plant** cells?",
        options: [
          "Complete absence of any cell wall and presence of centrioles in centrosomes",
          "Cellulose cell walls and starch granules stored inside plastids",
          "Peptidoglycan cell walls and circular naked chromosomes in cytoplasm",
          "Absence of chloroplasts and storage of excess carbohydrate as glycogen",
        ],
        answerIndex: 3,
        hints: [
          "Check the Animal vs Plant vs Fungal comparison table carefully: remember fungi DO have a cell wall (chitin) and higher fungi LACK centrioles!",
          "Compare carbohydrate storage polymers and heterotrophic nutrition across the three kingdoms.",
        ],
        explanation:
          "Both **animal** and **fungal** cells are heterotrophic, **lack chloroplasts**, and store carbohydrate as **glycogen** (whereas plants contain chloroplasts and store starch). A very common trap is claiming both animals and fungi lack cell walls or share centrioles — fungi actually possess chitin cell walls and higher fungi lack centrioles.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "Use the printed measurements on the prokaryotic cell diagram below to determine the **actual length** of the bacterial cell.",
        diagram: `<svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prokaryotic cell micrograph diagram showing measured bacterial length of 42 millimetres and a printed scale bar of 14 millimetres representing 0.5 micrometres.">
  <rect x="0" y="0" width="420" height="155" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <rect x="85" y="42" width="250" height="52" rx="26" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
  <rect x="93" y="49" width="234" height="38" rx="19" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5,3"/>
  <path d="M165 68 Q185 55 205 68 T245 68 T265 62" fill="none" stroke="#7c2d12" stroke-width="2"/>
  <circle cx="132" cy="64" r="2.2" fill="#92400e"/><circle cx="148" cy="74" r="2.2" fill="#92400e"/><circle cx="282" cy="64" r="2.2" fill="#92400e"/><circle cx="295" cy="73" r="2.2" fill="#92400e"/>
  <line x1="85" y1="112" x2="335" y2="112" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="85" y1="106" x2="85" y2="118" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="335" y1="106" x2="335" y2="118" stroke="#0f172a" stroke-width="1.6"/>
  <text x="210" y="128" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Measured image length = 42 mm</text>
  <line x1="295" y1="22" x2="380" y2="22" stroke="#b91c1c" stroke-width="3.5"/>
  <text x="337" y="15" font-size="10.5" font-weight="700" text-anchor="middle" fill="#b91c1c">0.5 μm (measures 14 mm)</text>
</svg>`,
        options: ["0.75 μm", "3.0 μm", "1.5 μm", "15 μm"],
        answerIndex: 2,
        hints: [
          "Find how many scale bars fit along the bacterium: 42 mm ÷ 14 mm = 3.",
          "Multiply that ratio by the actual length represented by the scale bar (0.5 μm).",
        ],
        explanation:
          "From the scale bar, {{M = 14 000 / 0.5 = 28 000}}, so actual length {{A = 42 000 / 28 000 = 1.5}} μm (equivalently, {{(42 / 14) * 0.5 = 1.5}} μm). Selecting 3.0 μm forgets to multiply by 0.5 μm, while 0.75 μm divides by 2 an extra time.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "Inside eukaryotic mitochondria and chloroplasts, internal membranes fold extensively into **cristae** and stacked **thylakoids**. How does this folded membrane architecture increase cellular energy efficiency?",
        options: [
          "It prevents oxygen and carbon dioxide from diffusing into the organelle matrix",
          "It maximizes membrane surface area for chemiosmotic ATP synthesis while concentrating enzymes",
          "It converts eukaryotic 80S ribosomes into smaller prokaryotic 70S ribosomes",
          "It thickens the outer cellulose layer so organelles resist turgor pressure",
        ],
        answerIndex: 1,
        hints: [
          "Think about what physical processes occur across mitochondrial cristae and chloroplast thylakoid membranes.",
          "Connect folded membrane area to chemiosmosis and enzyme–substrate concentration.",
        ],
        explanation:
          "Folded internal membranes (cristae and thylakoids) provide vast **surface area** for embedded electron-transport complexes and ATP synthase while enclosing small compartments that accelerate **chemiosmotic ATP synthesis** and concentrate enzymes with substrates. A common misconception is treating cristae as impermeable barriers against gas diffusion.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: MCQ Paper 5 · SL & HL Synthesis — Ultrastructure, Nucleosomes & Endosymbiosis (20 MCQs)
  // answerIndex target spread: [3, 0, 2, 1, 0, 3, 1, 2, 0, 1, 3, 2, 1, 0, 3, 0, 2, 1, 3, 2]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m5",
    title: "MCQ Set 5 · SL & HL Synthesis: Ultrastructure, Nucleosomes & Endosymbiosis",
    level: "SL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Why do planetary scientists largely attribute Earth's abundant oceans to **extraplanetary delivery** by water-rich carbonaceous chondrite asteroids rather than liquid oceans forming directly when Earth first accreted ~4.5 billion years ago?",
        options: [
          "Early Earth lacked hydrogen atoms in the inner solar system until modern comets arrived 1 billion years ago",
          "Primordial photosynthetic cyanobacteria had to synthesize all ocean water from atmospheric methane first",
          "Early Earth's magnetic field repelled polar water molecules away from the planetary crust until continents formed",
          "Initial surface temperatures on newly formed Earth were far too high to retain volatile liquid surface water",
        ],
        answerIndex: 3,
        hints: [
          "Think about the extreme surface heat of newly accreted Earth ~4.5 Ga ago.",
          "Recall how water was delivered later by water-rich asteroid impacts and stayed once Earth cooled.",
        ],
        explanation:
          "When Earth first formed ~4.5 Ga ago, molten surface temperatures were **too high to retain volatile water**. Much of Earth's ocean water was delivered later by colliding **water-rich asteroids (carbonaceous chondrites)** and retained once Earth cooled enough for liquid water under sufficient gravity. Attributing Earth's oceans to biological photosynthesis reverses the timeline, since liquid water preceded life.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "Two rocky exoplanets orbit at identical distances inside their stars' **Goldilocks zones**, yet Exoplanet X is bone-dry while Exoplanet Y retains deep liquid oceans. Exoplanet X has only 15% of Earth's mass. Which physical factor best explains why Exoplanet X lost its water?",
        options: [
          "Insufficient gravitational pull allowed gaseous water vapour to escape into space over time",
          "Low planetary mass reduced water's specific heat capacity so oceans froze into solid rock",
          "Low mass reversed the polarity of O–H covalent bonds, destroying hydrogen bonding",
          "Smaller rocky planets cannot receive carbonaceous asteroid impacts during planetary formation",
        ],
        answerIndex: 0,
        hints: [
          "Recall the TWO conditions required for Earth to retain liquid water: moderate temperature AND another planetary property.",
          "Connect a planet's mass to its gravitational hold on atmospheric gases and water vapour.",
        ],
        explanation:
          "Orbiting within the Goldilocks zone makes suitable surface temperatures possible, yet a planet also requires **sufficient gravitational pull** (mass) to stop water vapour escaping to space. A frequent trap is assuming orbital distance alone guarantees liquid oceans on any exoplanet.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "RNA polymerase reads a DNA template strand oriented **`3'-GCTTAG-5'`** to assemble a complementary **mRNA** molecule strictly in the **`5' → 3'`** direction. What is the resulting mRNA sequence?",
        options: [
          "5'-CGAATC-3'",
          "5'-CUAAGC-3'",
          "5'-CGAAUC-3'",
          "5'-GCUUAG-3'",
        ],
        answerIndex: 2,
        hints: [
          "Notice the DNA template is already written 3' → 5', so pairing antiparallel directly yields the 5' → 3' mRNA strand.",
          "Remember that RNA pairs template adenine with uracil (U), whereas template thymine pairs with adenine.",
        ],
        explanation:
          "Reading antiparallel from the `3'-GCTTAG-5'` DNA template synthesizes mRNA directly in the **`5' → 3'`** direction: G→C, C→G, T→A, T→A, A→U, G→C, giving **`5'-CGAAUC-3'`**. Selecting `5'-CGAATC-3'` forgets that RNA uses uracil instead of thymine, while `5'-CUAAGC-3'` unnecessarily reverses a strand already oriented 5' → 3'.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "water-nucleic-acids",
        question:
          "During DNA replication, a rare proofreading failure briefly pairs **adenine (A)** directly across from **guanine (G)**. What local structural distortion would this mismatch produce in the double helix?",
        options: [
          "A narrow pinch shrinking the helix width far below 2.0 nm because both bases have single rings",
          "A wide bulge exceeding the uniform ~2.0 nm helix diameter because two double-ring purines occupy one rung",
          "Immediate hydrolysis of both sugar–phosphate backbones into free deoxyribose monomers",
          "Formation of four stable covalent bonds locking the two DNA strands irreversibly together",
        ],
        answerIndex: 1,
        hints: [
          "Check whether adenine and guanine are double-ring purines or single-ring pyrimidines.",
          "Normal DNA rungs span 2 + 1 = 3 rings (~2.0 nm diameter); how many rings span an A–G mismatch?",
        ],
        explanation:
          "Both adenine and guanine are two-ring **purines**, so pairing A opposite G forces four rings across a single rung instead of three, creating a **bulge wider than ~2.0 nm** (whereas a pyrimidine–pyrimidine mismatch creates a narrow pinch). Confusing purines (2 rings) with pyrimidines (1 ring) leads students to pick the pinch distractor.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "Biochemical analysis of a double-stranded viral DNA genome containing **2000 total nucleotides** (1000 base pairs) measures **24% A, 24% T, 26% C, and 26% G**. Each A–T pair is held by 2 hydrogen bonds and each G–C pair by 3. How many **hydrogen bonds** link the two complementary strands across this entire genome?",
        options: ["2520", "2260", "2480", "5040"],
        answerIndex: 0,
        hints: [
          "First find the exact count of A–T base pairs and G–C base pairs: 24% of 2000 nucleotides = 480 A bases (forming 480 A–T base pairs!).",
          "Multiply A–T base pairs by 2 and G–C base pairs by 3, then sum.",
        ],
        explanation:
          "Out of 2000 total nucleotides, 24% A = 480 A bases paired with 480 T bases (**480 A–T pairs**), and 26% C = 520 C bases paired with 520 G bases (**520 G–C pairs**). Total hydrogen bonds = {{(480 * 2) + (520 * 3) = 960 + 1560 = 2520}}. Choosing 2260 falls into the classic trap of taking 26% of 1000 base pairs (260) instead of 26% of 2000 bases (520 G–C pairs).",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Eukaryotic core histone proteins (H2A, H2B, H3, and H4) contain unusually high proportions of the basic amino acids **lysine** and **arginine**. How does this amino acid composition stabilize **nucleosome** structure?",
        options: [
          "Neutral hydrophobic side chains repel polar water molecules away from deoxyribose rings",
          "Negatively charged acidic side chains form covalent phosphodiester links directly with thymine",
          "Sulfur-rich side chains form disulfide bridges linking neighbouring 70S ribosomal subunits",
          "Positively charged basic side chains electrostatically attract the negatively charged DNA phosphate backbone",
        ],
        answerIndex: 3,
        hints: [
          "Recall the electric charge on DNA's phosphate groups at physiological pH.",
          "Opposite electrical charges attract electrostatically without forming covalent bonds.",
        ],
        explanation:
          "Basic **lysine** and **arginine** residues give histone octamers a strong **positive charge**, creating firm **electrostatic attraction** to the **negatively charged phosphate groups** along DNA's sugar–phosphate backbone. A common error is reversing the charges or claiming histones bind DNA bases via covalent bonds.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "water-nucleic-acids",
        question:
          "Inside eukaryotic chromatin, what specific structural role does the **H1 linker histone** perform compared with the eight core histones?",
        options: [
          "It forms the central two-copy bead inside the core octamer alongside H2A and H3",
          "It clamps DNA externally where the duplex enters and exits the core octamer, promoting supercoiling",
          "It enzymatically cuts linker DNA into 147 bp fragments before binary fission begins",
          "It replaces deoxyribose with ribose so RNA polymerase can access silent genes",
        ],
        answerIndex: 1,
        hints: [
          "Recall which four histones make up the octamer (2 each of H2A, H2B, H3, H4) versus where H1 sits.",
          "Think about how 'beads on a string' tighten further into dense mitotic chromosomes.",
        ],
        explanation:
          "Unlike the core octamer (two copies each of H2A, H2B, H3, and H4), **H1** sits externally at the entry/exit point of wrapped DNA, clamping the ~1.65-turn loop onto the bead and stabilizing linker DNA for higher-order **supercoiling**. Students frequently miscount H1 as one of the eight proteins inside the core octamer.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "water-nucleic-acids",
        question:
          "Which statement accurately compares chromosomal DNA packaging across **bacteria**, **archaea**, and **eukaryotes**?",
        options: [
          "All three domains package linear chromosomes into identical histone octamers inside double-membrane nuclei",
          "Bacteria package DNA with H1 histones, whereas eukaryotes possess naked circular nucleoid DNA",
          "Bacteria have naked circular DNA lacking histones, some archaea possess histone-like proteins, and eukaryotes form histone nucleosomes",
          "Neither bacteria nor archaea contain DNA, relying exclusively on single-stranded RNA plasmids",
        ],
        answerIndex: 2,
        hints: [
          "Remember that prokaryotic bacteria have naked circular DNA, while eukaryotes use histone octamers.",
          "Check the subtle IB HL detail noting what *some archaea* possess.",
        ],
        explanation:
          "Bacteria have **naked circular DNA** without histones, **some archaea possess histone-like proteins** (reflecting shared ancestry with eukaryotes), and **eukaryotes** wrap linear nuclear DNA into **histone octamer nucleosomes**. Assuming all prokaryotes are identical in lacking histone-like proteins misses this important archaeal nuance.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cell-structure-microscopy",
        question:
          "A testis Leydig cell synthesizes and secretes large amounts of **steroid lipid hormones**, whereas a plasma B-cell synthesizes and secretes huge quantities of **protein antibodies**. Which organelle abundance pattern correctly matches these two specialized eukaryotic cells?",
        options: [
          "Abundant smooth ER in the steroid-secreting cell; abundant rough ER studded with 80S ribosomes in the antibody-secreting cell",
          "Abundant rough ER in the steroid-secreting cell; abundant chloroplasts with grana in the antibody-secreting cell",
          "Abundant lysosomes in the steroid-secreting cell; abundant bacterial 70S nucleoids in the antibody-secreting cell",
          "Abundant central vacuoles in the steroid-secreting cell; absent Golgi apparatus in the antibody-secreting cell",
        ],
        answerIndex: 0,
        hints: [
          "Match lipid synthesis (smooth ER) against secreted protein synthesis (rough ER with 80S ribosomes).",
          "Both human cell types are animal eukaryotes lacking chloroplasts and central vacuoles.",
        ],
        explanation:
          "**Smooth endoplasmic reticulum (sER)** specializes in **lipid synthesis** (abundant in steroid-producing Leydig cells), whereas **rough endoplasmic reticulum (rER)** studded with **80S ribosomes** produces exported proteins such as antibodies. Swapping rough ER and smooth ER functions is a classic ultrastructure slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "A biology class wants to film real-time **cytoplasmic streaming** of green chloroplasts circulating inside living *Elodea* leaf cells in natural colour. Why must they use a **light microscope** rather than a transmission or scanning electron microscope?",
        options: [
          "Light microscopes achieve far better sub-nanometre resolution than electron microscopes for plant cells",
          "Electron microscopes require dead samples in a vacuum and produce greyscale images, unlike light microscopes",
          "Chloroplasts measure less than 1 nm across and therefore pass completely unseen through electron beams",
          "Electron beams cannot focus on hydrated plant leaves unless stained with fluorescent green chlorophyll",
        ],
        answerIndex: 1,
        hints: [
          "Consider the specimen state (living vs dead/vacuum) and colour capability of LM versus TEM/SEM.",
          "Remember chloroplasts are ~5 μm long — well above the ~200 nm light-microscope limit.",
        ],
        explanation:
          "Because **TEM and SEM** operate in a vacuum on **dead, dehydrated** specimens and generate monochrome images, dynamic processes like **cytoplasmic streaming** in **living cells** in natural colour must be viewed with a **light microscope**. A common trap is falsely claiming LM outperforms EM in resolution.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "According to **endosymbiotic theory**, what are the distinct evolutionary origins of the **inner** and **outer** membranes enclosing a modern eukaryotic mitochondrion?",
        options: [
          "Both membranes originated from the nuclear envelope budding outward during ancestral mitosis",
          "The inner membrane came from the host cell's cellulose wall; the outer membrane came from viral capsids",
          "The inner membrane came from the host's endocytic vesicle; the outer membrane came from the bacterial cell wall",
          "The inner membrane derives from the engulfed bacterium's plasma membrane; the outer membrane derives from the host's endocytic vesicle",
        ],
        answerIndex: 3,
        hints: [
          "Trace endocytosis step-by-step: when a host membrane wraps around a bacterium, which membrane ends up on the outside and which stays on the inside?",
          "Note that the inner mitochondrial membrane carries bacterial-like electron-transport enzymes.",
        ],
        explanation:
          "When an ancestral anaerobic host engulfed an aerobic bacterium by **endocytosis**, the bacterium's own plasma membrane (carrying electron-transport enzymes) became the **inner mitochondrial membrane**, while the host's enveloping vesicle membrane became the **outer membrane**. Reversing inner and outer membrane origins is a classic HL slip.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which pair of quantitative and reproductive traits inside a plant **chloroplast** matches those of free-living **cyanobacteria**, supporting endosymbiosis?",
        options: [
          "Diameter of ~200 nm matching viral capsids and replication by reverse transcription",
          "Diameter of ~50–100 μm matching animal cells and replication by eukaryotic mitosis",
          "Dimensions of ~1–10 μm matching bacterial size and independent division by binary fission",
          "Dimensions of ~10–20 nm matching ribosomes and replication by nuclear pore budding",
        ],
        answerIndex: 2,
        hints: [
          "Recall the typical size range of prokaryotic bacteria (and mitochondria/chloroplasts) in micrometres.",
          "How do mitochondria and chloroplasts multiply before host cell division?",
        ],
        explanation:
          "Both chloroplasts and mitochondria measure roughly **1–10 μm** (matching free-living bacteria) and multiply semi-autonomously by **binary fission**, providing two independent lines of evidence for endosymbiosis. Attributing eukaryotic mitosis or viral dimensions (20–300 nm) to chloroplasts confuses biological scales and mechanisms.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "The antibiotic **chloramphenicol** selectively blocks translation on **70S ribosomes** without binding eukaryotic **80S ribosomes**. Why can prolonged high doses of chloramphenicol still damage energy-hungry human cells?",
        options: [
          "Human somatic cells convert their nuclear DNA into circular bacterial plasmids during stress",
          "Human mitochondria retain bacterial-type 70S ribosomes needed to translate aerobic respiratory proteins",
          "Chloramphenicol hydrolyses the human cellulose cell wall, triggering osmotic cell lysis",
          "Human red blood cells rely on 70S ribosomes inside their nuclei to translate haemoglobin",
        ],
        answerIndex: 1,
        hints: [
          "Remember where prokaryotic-type 70S ribosomes exist inside every aerobic eukaryotic cell!",
          "Connect blocked mitochondrial translation to reduced oxidative ATP supply.",
        ],
        explanation:
          "Because **mitochondria** descended from engulfed aerobic bacteria, they retain **70S ribosomes** sensitive to bacterial antibiotics like **chloramphenicol**. Inhibiting mitochondrial translation impairs aerobic respiration and ATP production in energy-demanding human cells. Claiming eukaryotic cells are 100% immune overlooks endosymbiotic organelles.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A spherical bacterial coccus has an actual diameter of **1.0 μm**, whereas an animal macrophage has an actual diameter of **20 μm**. If both cells are drawn side-by-side at a magnification of **×4000**, what is the **difference** between their drawn diameters in **millimetres (mm)**?",
        options: ["76 mm", "80 mm", "7.6 mm", "19 mm"],
        answerIndex: 0,
        hints: [
          "Compute each image diameter using I = M × A, converting μm to mm (÷ 1000).",
          "Bacterium image = 4 mm; macrophage image = 80 mm — now subtract!",
        ],
        explanation:
          "At ×4000, the bacterium measures {{1.0 * 4000 = 4000}} μm = 4.0 mm, and the macrophage measures {{20 * 4000 = 80 000}} μm = 80.0 mm. Their difference is {{80.0 - 4.0 = 76}} mm. Selecting 80 mm forgets to subtract the bacterial image, while 7.6 mm misplaces a decimal during μm → mm conversion.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        question:
          "During early embryonic development, genetically identical cells located at opposite poles of an embryo differentiate into completely distinct tissues. What molecular mechanism directs different cells with the **exact same genome** along separate developmental fates?",
        options: [
          "Random loss of whole chromosomes during mitosis leaves each tissue with a unique partial genome",
          "Cells at opposite poles engulf different species of free-living bacteria to gain new genes",
          "Different tissues alter the universal genetic code so identical codons specify new amino acids",
          "Chemical gradients and regulatory transcription factors switch different subsets of genes on or off",
        ],
        answerIndex: 3,
        hints: [
          "Recall what external positional cues and DNA-binding proteins control differential gene expression.",
          "Remember that almost all somatic cells preserve the complete genome and the exact same genetic code.",
        ],
        explanation:
          "Embryonic cells interpret positional **chemical gradients** through specific **transcription factors** that activate or repress distinct gene subsets (**differential gene expression**), generating specialized structures without changing the underlying DNA sequence. A pervasive misconception is thinking differentiating cells delete unneeded chromosomes or alter codon meanings.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "In **Louis Pasteur's swan-neck flask experiment (1859)**, why did sterilized nutrient broth remain completely free of microbial growth indefinitely even though the glass tube stayed **open to outside air**?",
        options: [
          "Airborne dust and attached microorganisms settled inside the downward curve of the glass neck while air gases passed freely",
          "Boiling permanently destroyed all atmospheric oxygen inside the flask so bacteria could no longer respire",
          "Curved glass tubes blocked ultraviolet light required to convert sterile amino acids into bacteria",
          "Nutrient broth lacked organic carbon molecules needed to sustain microbial cell division",
        ],
        answerIndex: 0,
        hints: [
          "Why did Pasteur bend the flask neck into an S-curve instead of sealing the flask airtight?",
          "Recall how this design refuted critics who claimed air carried a mysterious 'vital force'.",
        ],
        explanation:
          "The curved swan neck allowed **air** to enter freely (disproving that air alone generates life) while physically trapping heavier **dust-borne microbes** in the lower bend so they could not reach the sterile broth — demonstrating that on modern Earth, **cells arise only from pre-existing cells**. Sealing out oxygen would have invalidated Pasteur's control against 'vital force' arguments.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Why did intense **ultraviolet (UV) radiation** penetrate all the way to Earth's surface ~4.2 billion years ago, supplying energy for abiotic organic synthesis?",
        options: [
          "Early Earth orbited ten times closer to the Sun outside the habitable Goldilocks zone",
          "Prebiotic oceans emitted continuous UV wavelengths from radioactive potassium isotopes",
          "The anoxic atmosphere lacked free molecular oxygen (O₂) and therefore had no stratospheric ozone (O₃) shield",
          "Frequent volcanic eruptions removed all atmospheric nitrogen and carbon dioxide from the sky",
        ],
        answerIndex: 2,
        hints: [
          "Which atmospheric gas absorbs harmful solar UV radiation today, and which gas must exist first for it to form?",
          "Connect prebiotic anoxia (zero free O₂) to absence of O₃.",
        ],
        explanation:
          "Because prebiotic Earth was **anoxic** (lacking free {{O_2}} from oxygenic photosynthesis), no stratospheric **ozone ({{O_3}}) layer** existed to filter solar radiation, allowing intense **UV radiation** to reach the surface and drive abiotic organic reactions. Confusing CO₂/N₂ with ozone's UV-blocking role is a common atmospheric mistake.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "origins-of-cells-hl",
        question:
          "Alongside the universal genetic code and ~355 conserved core genes, which pair of biochemical traits shared across **Bacteria, Archaea, and Eukarya** strongly supports descent from the **Last Universal Common Ancestor (LUCA)**?",
        options: [
          "Cellulose cell walls and oxygenic photosynthesis inside stacked thylakoid grana",
          "Universal use of ATP as energy currency and identical chirality (L-amino acids and D-sugars)",
          "Linear histone-bound nuclear chromosomes and reverse transcriptase enzymes",
          "Chitin exoskeletons and membrane-bound acidic lysosomes",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate traits restricted to eukaryotes or to plants/fungi.",
          "Think of the universal cellular energy molecule and universal molecular handedness (chirality) shared by ALL cellular life.",
        ],
        explanation:
          "All three cellular domains rely on **ATP** as universal energy currency and use identical molecular chirality (**L-amino acids** and **D-sugars**, plus core glycolysis), providing powerful evidence of shared ancestry in **LUCA**. Traits like cellulose walls, chitin, or lysosomes evolved much later, in eukaryotes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "A patient diagnosed with seasonal **influenza** asks for an antibiotic that blocks bacterial peptidoglycan cross-linking and 70S ribosome translation. Why will this antibiotic have **zero therapeutic effect** against influenza virions?",
        options: [
          "Influenza virions pump antibiotics back outside through active transport channels in their envelope",
          "Influenza replaces bacterial peptidoglycan with an impenetrable plant cellulose cell wall",
          "Influenza's 80S cytoplasmic ribosomes rapidly digest antibiotic molecules into viral amino acids",
          "Viruses are non-cellular and completely lack peptidoglycan cell walls, 70S ribosomes, and independent metabolism",
        ],
        answerIndex: 3,
        hints: [
          "Check what cellular structures antibiotics specifically target versus what components an actual virus contains.",
          "Remember viruses are obligate intracellular parasites with no cell wall, no ribosomes, and no autonomous metabolism.",
        ],
        explanation:
          "Antibiotics target **prokaryotic cellular machinery** such as **peptidoglycan cell walls** and **70S ribosomes**. Because viruses consist only of nucleic acid, a protein capsid (plus optional host-derived lipid envelope), and lack all cellular metabolic targets, antibiotics cannot kill viruses. Assuming antibiotics burst viral capsids is a widespread misconception.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "viruses-diversity-hl",
        question:
          "Which set of structural and enzymatic features uniquely distinguishes **HIV** from **bacteriophage lambda (λ)**?",
        options: [
          "Non-enveloped icosahedral head, long non-contractile tail, linear dsDNA genome, and phage lysozyme",
          "Single non-enveloped positive-sense ssRNA strand, helical capsid, and RNA-dependent RNA polymerase",
          "Host-derived envelope with gp120/gp41 glycoproteins, two +ssRNA copies in a conical capsid, and reverse transcriptase",
          "Circular naked dsDNA genome, peptidoglycan cell wall, 70S ribosomes, and binary fission division",
        ],
        answerIndex: 2,
        hints: [
          "Compare the IB Diploma case-study table for bacteriophage λ, SARS-CoV-2, and HIV.",
          "Recall HIV's diploid RNA genome, conical capsid, surface glycoproteins, and retroviral enzyme.",
        ],
        explanation:
          "**HIV** is an enveloped **retrovirus** studded with **gp120/gp41** glycoproteins (binding CD4⁺ helper T-cells), carrying **two copies of +ssRNA** (diploid) inside a conical capsid alongside **reverse transcriptase** and integrase. By contrast, **bacteriophage λ** is a non-enveloped head-tail linear dsDNA virus infecting *E. coli*.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q21",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Even when rainfall is scarce, water rises upward through narrow microscopic channels in dry porous soil toward plant roots. Which molecular interaction primarily drives this upward **capillary action**?",
        options: [
          "Adhesion of polar water molecules via hydrogen bonds to polar or charged mineral surfaces in soil pores",
          "Repulsion between non-polar soil grains and hydrophobic oxygen atoms forcing water upward",
          "Covalent bonding between dissolved glucose molecules and mineral grains creating upward suction",
          "High viscosity of liquid water preventing gravity from acting on molecules inside narrow spaces",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish water attracting another water molecule (cohesion) from water attracting a polar solid surface (adhesion).",
          "Recall how hydrogen bonding between water and polar walls drives capillary rise in soil and cellulose cell walls.",
        ],
        explanation:
          "**Adhesion** occurs when polar water molecules form **hydrogen bonds** with polar or charged surfaces such as soil minerals and hydrophilic cellulose cell walls, drawing water upward through narrow pores by **capillary action** (assisted by cohesion pulling trailing molecules along). Water molecules are polar, not hydrophobic, and do not form covalent bonds with soil grains.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "Unlike most flying birds that possess lightweight hollow bones, the **black-throated loon** (*Gavia arctica*) has unusually dense, solid bones yet spends long periods diving in lakes and flying long migrations. How does this contrast reflect the physical properties of **water** versus **air**?",
        options: [
          "Air provides stronger upward buoyancy than water, so solid bones keep the loon from floating uncontrollably skyward",
          "Dense bones reduce excessive positive buoyancy during underwater dives, while powerful wings must generate all lift in low-buoyancy air",
          "Water has lower thermal conductivity than air, so dense bones store extra heat needed exclusively during aerial flight",
          "Water has much lower viscosity than air, so heavy bones are needed to slow the loon down while chasing fish",
        ],
        answerIndex: 1,
        hints: [
          "Compare the buoyant force exerted by dense liquid water (~1000 kg m⁻³) against thin air.",
          "Think about why a diving bird benefits from higher body density underwater despite the flight penalty in air.",
        ],
        explanation:
          "Liquid water has high density and exerts strong upward **buoyancy**, so dense solid bones make it easier for the **black-throated loon** to submerge and hunt underwater; conversely, air offers negligible buoyancy, requiring strong wing muscles to generate lift in flight. Water also has higher viscosity and ~25× higher thermal conductivity than air.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "water-nucleic-acids",
        question:
          "Which statement accurately contrasts liquid water's **specific heat capacity** with its **thermal conductivity** for organisms living in cold coastal seas?",
        options: [
          "Both properties are extremely low, causing sea temperature to swing wildly every hour while insulating diving seals",
          "Specific heat capacity is low so oceans heat rapidly, whereas thermal conductivity is high so seals gain heat from ice",
          "Specific heat capacity is high so water transfers heat slowly, while thermal conductivity prevents heat leaving a warm body",
          "High specific heat capacity keeps sea temperature stable, whereas high thermal conductivity drains heat rapidly from warm bodies",
        ],
        answerIndex: 3,
        hints: [
          "Separate how much energy is needed to change water's own temperature (specific heat capacity) from how fast heat moves through water (thermal conductivity).",
          "Consider why oceans stay thermally stable yet a swimmer cools down far faster in 15 °C water than in 15 °C air.",
        ],
        explanation:
          "Water's **high specific heat capacity** (4.18 J g⁻¹ °C⁻¹) buffers aquatic habitats against rapid temperature swings, whereas its **high thermal conductivity** (~25× air) transfers kinetic energy rapidly away from warm marine endotherms — explaining why ringed seals need thick blubber and loons need insulating plumage.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "water-nucleic-acids",
        question:
          "Which grouping correctly separates solutes that dissolve freely in aqueous **blood plasma** via hydration shells from hydrophobic solutes requiring **lipoprotein** complexes for blood transport?",
        options: [
          "Dissolve freely: triglycerides and cholesterol; require lipoproteins: glucose, urea, and sodium ions",
          "Dissolve freely: fatty acids and glucose; require lipoproteins: chloride ions, amino acids, and urea",
          "Dissolve freely: glucose, amino acids, Na⁺, and urea; require lipoproteins: non-polar triglycerides and cholesterol",
          "Dissolve freely: oxygen gas and triglycerides; require lipoproteins: polar amino acids and sodium ions",
        ],
        answerIndex: 2,
        hints: [
          "Recall the rule of polarity: polar molecules and ions dissolve readily in polar water, whereas non-polar lipids are hydrophobic.",
          "Check which substances carry hydroxyl/amine/ion charges versus long hydrocarbon chains.",
        ],
        explanation:
          "Polar molecules (**glucose**, **amino acids**, **urea**) and charged ions (**{{Na^+}}**, **{{Cl^-}}**) interact with partial charges on water to form **hydration shells** and dissolve freely in blood plasma. Non-polar **triglycerides** and **cholesterol** are hydrophobic and must be packaged inside **lipoprotein** droplets for transport.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A coastal rock pool holds **500 g** of liquid water (specific heat capacity {{c = 4.18}} J g⁻¹ °C⁻¹). How much thermal energy in **kilojoules (kJ)** is released to the air when the pool cools by **4.0 °C** overnight?",
        options: [
          "8.36 kJ",
          "2.09 kJ",
          "16.72 kJ",
          "83.6 kJ",
        ],
        answerIndex: 0,
        hints: [
          "Apply the thermal energy equation Q = m × c × ΔT using mass in grams and temperature change in °C.",
          "Convert your final answer from joules (J) into kilojoules (kJ) by dividing by 1000.",
        ],
        explanation:
          "Using {{Q = m * c * ΔT}}: {{Q = 500 * 4.18 * 4.0 = 8360}} J. Dividing by 1000 gives **8.36 kJ** released as the water cools. Dividing by 100 instead of 1000 produces 83.6 kJ, while forgetting the 4.0 °C factor gives 2.09 kJ.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "water-nucleic-acids",
        question:
          "Which feature of DNA structure allows each strand of the double helix to act as a **template**, so that genetic information is copied accurately when DNA is replicated?",
        options: [
          "Covalent bonds between the bases of opposite strands, which lock the two strands together permanently",
          "The sugar–phosphate backbone, which is identical in every DNA molecule and so carries the genetic information",
          "Pairing of each base with an identical base, so that both strands carry exactly the same base sequence",
          "Complementary base pairing, in which adenine pairs only with thymine and cytosine pairs only with guanine",
        ],
        answerIndex: 3,
        hints: [
          "Think about what determines which nucleotide is added opposite each base of an existing strand.",
          "The two strands are held together by hydrogen bonds between specific pairs of bases, not by covalent bonds.",
        ],
        explanation:
          "**Complementary base pairing** means adenine hydrogen-bonds only with thymine and cytosine only with guanine, so the base sequence of one strand fixes the sequence of the other. When the strands separate, each one acts as a **template** and the same sequence is rebuilt, which is why replication and expression of genetic information rely on base pairing. The bases of opposite strands are linked by hydrogen bonds rather than covalent bonds, and the sugar–phosphate backbone is the same along every DNA molecule, so it cannot store the information.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        question:
          "During the assembly of a polynucleotide strand, which specific chemical groups react by **condensation** to form each covalent **phosphodiester bond**?",
        options: [
          "The nitrogenous base of one nucleotide reacts with the nitrogenous base of the next, absorbing one water molecule",
          "A hydroxyl (–OH) group on the pentose sugar of one nucleotide reacts with the phosphate group of the next nucleotide, releasing one water molecule",
          "An oxygen atom of one pentose sugar reacts with a carbon atom of a neighbouring base, releasing oxygen gas",
          "Two adjacent phosphate groups react directly with each other while expelling both pentose sugars from the backbone",
        ],
        answerIndex: 1,
        hints: [
          "Remember that condensation reactions release a molecule of water when joining two monomers.",
          "Identify which two components of adjacent nucleotides are joined to form the alternating sugar–phosphate backbone.",
        ],
        explanation:
          "Polynucleotide strands elongate via **condensation reactions** between a hydroxyl (**–OH**) group on the pentose sugar of one nucleotide and the **phosphate** group of the next nucleotide, eliminating one {{H_2}}O molecule and forging a strong covalent **phosphodiester bond**. Nitrogenous bases project inward and form hydrogen bonds between complementary strands rather than covalent backbone bonds.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A double-stranded DNA coding region contains **320 base pairs** (**640 nucleotides** in total). Biochemical measurement detects **96 guanine (G)** nucleotides in this region. How many **thymine (T)** nucleotides are present?",
        options: [
          "96",
          "160",
          "224",
          "448",
        ],
        answerIndex: 2,
        hints: [
          "In double-stranded DNA, the number of cytosine nucleotides equals the number of guanine nucleotides.",
          "Subtract G + C from 640 total nucleotides to find A + T, then divide by 2 because A = T.",
        ],
        explanation:
          "Because C = G, there are **96 G** and **96 C** nucleotides ({{96 + 96 = 192}} nucleotides). The remaining {{640 - 192 = 448}} nucleotides are split equally between adenine and thymine, giving {{448 / 2 = 224}} **thymine (T)** nucleotides. Forgetting to divide A + T by 2 gives the distractor 448.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q29",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "Chemical analysis of a purified nucleic acid isolated from a marine organism yields the following base composition: **31% A, 19% U, 27% C, and 23% G**. Which two structural conclusions can be deduced directly from these data?",
        options: [
          "The molecule is RNA because it contains uracil, and it is single-stranded because %A ≠ %U and %C ≠ %G",
          "The molecule is double-stranded DNA because the four base percentages sum to 100% and contain cytosine and guanine",
          "The molecule is double-stranded RNA because adenine and uracil together total exactly 50% of all bases",
          "The molecule is single-stranded DNA because purines (A + G) exceed pyrimidines (U + C) across the backbone",
        ],
        answerIndex: 0,
        hints: [
          "Check the list of four bases first: which nucleic acid contains uracil (U) instead of thymine (T)?",
          "Test whether complementary base-pairing equality (%A = %U and %C = %G) holds in this sample.",
        ],
        explanation:
          "The presence of **uracil (U)** instead of thymine identifies the nucleic acid as **RNA**. In any double-stranded nucleic acid, complementary pairing forces %A = %U (or %T) and %C = %G; because **31% A ≠ 19% U** and **27% C ≠ 23% G**, the sample must be **single-stranded RNA**. Having A + U = 50% does not imply double-stranded pairing when A and U are unequal.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Which laboratory observation provides direct support for the cell-theory tenet that **new cells arise only from pre-existing cells**?",
        options: [
          "Isolated phospholipids spontaneously forming hollow spherical droplets when shaken in warm saline water",
          "Measuring identical 70S ribosome diameters in samples taken from two unrelated bacterial genera",
          "Observing that mature plant cells retain a rigid cellulose wall after cytoplasmic contents have dried out",
          "Time-lapse light microscopy showing a dividing onion root meristem cell splitting into two daughter cells",
        ],
        answerIndex: 3,
        hints: [
          "Focus on which observation shows living cell reproduction rather than non-living vesicle assembly or static anatomy.",
          "Recall how cell division (mitosis or binary fission) demonstrates continuity from pre-existing cells.",
        ],
        explanation:
          "Filming an existing meristem cell dividing into two daughter cells directly demonstrates that **new cells originate from pre-existing cells** rather than arising spontaneously from non-living matter. Lipid droplets forming in saline are non-living physical vesicles, not cells.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A spherical prokaryotic cyanobacterium has an actual diameter of **4.5 μm** and is photographed under a light microscope at a total magnification of **×1600**. What is the measured diameter of the cell on the printed photograph in **millimetres (mm)**?",
        options: [
          "0.72 mm",
          "7.2 mm",
          "72 mm",
          "2.8 mm",
        ],
        answerIndex: 1,
        hints: [
          "Rearrange M = I / A to solve for image size: I = A × M.",
          "Calculate I in micrometres first (4.5 × 1600), then divide by 1000 to convert μm to mm.",
        ],
        explanation:
          "Rearranging {{M = I / A}} gives {{I = A * M = 4.5 * 1600 = 7200}} μm. Converting micrometres to millimetres ({{1}} mm = {{1000}} μm): {{7200 / 1000 = 7.2}} mm. Dividing by 100 instead of 1000 yields the common slip 72 mm.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "A high-resolution electron micrograph of a nuclear pore complex displays a scale bar labelled **`150 nm`**. When measured with a ruler on the printed page, the scale bar is **30 mm** long. What is the **magnification** of this micrograph?",
        options: [
          "×200",
          "×20 000",
          "×200 000",
          "×500 000",
        ],
        answerIndex: 2,
        hints: [
          "Convert 30 mm into nanometres carefully: 1 mm = 1000 μm and 1 μm = 1000 nm, so 1 mm = 1 000 000 nm.",
          "Divide image length (30 000 000 nm) by actual length (150 nm).",
        ],
        explanation:
          "Convert image size to nanometres: {{30 * 10^6 = 30000000}} nm. Apply {{M = I / A = 30000000 / 150 = 200000}} (**×200 000**). Missing one power of 10 gives ×20 000, while skipping unit conversion altogether gives 30 / 150 = 0.2 or ×200.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q33",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cell-structure-microscopy",
        question:
          "A plant biologist needs to measure the exact spacing between stacked internal **thylakoid membranes** (~15 nm apart) inside a spinach chloroplast. Which microscopy method is essential and why?",
        options: [
          "Transmission electron microscopy (TEM), because electrons pass through an ultrathin section to resolve 2D internal ultrastructure below 1 nm",
          "Scanning electron microscopy (SEM), because electrons scan across intact leaf surfaces to display internal grana in natural green colour",
          "Compound light microscopy, because visible light penetrates thick green leaves while resolving membranes separated by 15 nm",
          "Immunofluorescence microscopy, because UV light has a wavelength shorter than 1 nm and eliminates all diffraction blur",
        ],
        answerIndex: 0,
        hints: [
          "Compare 15 nm spacing with the ~200 nm resolution limit of light and standard fluorescence microscopy.",
          "Decide between TEM (2D internal sections, ~0.1–1 nm resolution) and SEM (3D external surfaces, ~3–10 nm resolution).",
        ],
        explanation:
          "**Transmission electron microscopy (TEM)** transmits an electron beam through an ultrathin specimen section to reveal **2D internal ultrastructure** at ~0.1–1 nm resolution, easily distinguishing 15 nm thylakoid membranes. SEM images 3D external surfaces rather than internal cross-sections, and light microscopy cannot resolve objects below ~200 nm.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q34",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "An unknown unicellular organism measures **1.8 μm** long, possesses a peptidoglycan cell wall, small accessory circular DNA rings (plasmids), and 70S ribosomes, and divides by binary fission. Which feature will be **absent** from this cell?",
        options: [
          "A selectively permeable plasma membrane enclosing the cytoplasm",
          "Cytoplasmic enzymes catalysing core metabolic reactions in water",
          "A single circular chromosomal DNA molecule inside a nucleoid",
          "A double-membrane nuclear envelope perforated by nuclear pores",
        ],
        answerIndex: 3,
        hints: [
          "Identify whether this 1.8 μm cell with peptidoglycan, plasmids, and 70S ribosomes is prokaryotic or eukaryotic.",
          "Check which listed structure exists exclusively in eukaryotes.",
        ],
        explanation:
          "Peptidoglycan walls, plasmids, 70S ribosomes, and binary fission identify a **prokaryotic** bacterial cell, which **lacks a nuclear envelope** and membrane-bound organelles. Typical cells, prokaryotic and eukaryotic, all have a plasma membrane, cytoplasm, DNA, and ribosomes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q35",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-structure-microscopy",
        question:
          "How do the atypical cell structures of **striated skeletal muscle fibres** and mature mammalian **red blood cells** differ from each other?",
        options: [
          "Striated muscle fibres contain a single tiny nucleus, whereas mature red blood cells contain hundreds of nuclei",
          "Striated muscle fibres are multinucleated, formed from many fused cells, whereas mature red blood cells have no nucleus at all",
          "Striated muscle fibres are prokaryotic cells lacking membranes, whereas mature red blood cells are plant cells with cellulose walls",
          "Both contain exactly one nucleus per cell, matching the typical animal cell shown in textbook diagrams",
        ],
        answerIndex: 1,
        hints: [
          "Recall how many nuclei exist inside a single skeletal muscle fibre versus inside a mature mammalian red blood cell.",
          "Check that both cell types are eukaryotic, not prokaryotic.",
        ],
        explanation:
          "**Striated skeletal muscle fibres** are very long cylindrical eukaryotic cells containing **many nuclei**, formed by the fusion of many cells during development, whereas mature mammalian **red blood cells** lose their nucleus as they develop and so have **no nucleus**. Both are atypical because they depart from the usual pattern of one nucleus per eukaryotic cell.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q36",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-structure-microscopy",
        question:
          "On a transmission electron micrograph of a liver cell, a scale bar labelled **`0.8 μm`** measures **32 mm** long. On the same printed image, a mitochondrion measures **72 mm** long and a nearby lysosome measures **16 mm** in diameter. What are the **actual length** of the mitochondrion and the **actual diameter** of the lysosome?",
        options: [
          "Mitochondrion = 0.36 μm; lysosome = 1.6 μm",
          "Mitochondrion = 2.4 μm; lysosome = 0.8 μm",
          "Mitochondrion = 1.8 μm; lysosome = 0.4 μm",
          "Mitochondrion = 18 μm; lysosome = 4.0 μm",
        ],
        answerIndex: 2,
        hints: [
          "First find the micrograph magnification from the scale bar: convert 32 mm to 32 000 μm and divide by 0.8 μm.",
          "Divide each organelle's printed size in micrometres (72 000 μm and 16 000 μm) by that magnification.",
          "Notice that 16 mm is exactly half of 32 mm, so the lysosome must be half of 0.8 μm!",
        ],
        explanation:
          "Scale-bar magnification {{M = 32000 / 0.8 = 40000}} (×40 000). Actual mitochondrion length {{= 72000 / 40000 = 1.8}} μm; actual lysosome diameter {{= 16000 / 40000 = 0.4}} μm (confirmed by proportion: 16 mm is half the 32 mm bar, so half of 0.8 μm is 0.4 μm). A decimal-place slip yields 18 μm and 4.0 μm, which are unrealistically large for these organelles.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m5-q37",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "cell-structure-microscopy",
        question:
          "A student constructs a diagnostic table for three eukaryotic specimens examined by electron microscopy and biochemical staining:\n\n| Specimen | Cell wall | Plastids | Carbohydrate store | Centrioles |\n|---|---|---|---|---|\n| **1** | Chitin | Absent | Glycogen | Absent |\n| **2** | Cellulose | Present | Starch | Absent |\n| **3** | Absent | Absent | Glycogen | Present |\n\nWhich sequence correctly identifies Specimens **1, 2, and 3**?",
        options: [
          "1 = Fungal cell; 2 = Flowering plant cell; 3 = Animal cell",
          "1 = Flowering plant cell; 2 = Fungal cell; 3 = Animal cell",
          "1 = Animal cell; 2 = Flowering plant cell; 3 = Fungal cell",
          "1 = Fungal cell; 2 = Animal cell; 3 = Flowering plant cell",
        ],
        answerIndex: 0,
        hints: [
          "Use the cell wall polymer column first: chitin uniquely identifies fungi, cellulose identifies plants, and no cell wall identifies animals.",
          "Cross-check each match against plastids, starch vs glycogen storage, and centrioles.",
        ],
        explanation:
          "Specimen **1** has a **chitin** wall, no plastids, and **glycogen** storage, identifying a **fungal cell**. Specimen **2** has a **cellulose** wall, plastids (chloroplasts), **starch**, and no centrioles, identifying a **flowering plant cell**. Specimen **3** lacks a cell wall and plastids, stores **glycogen**, and possesses **centrioles**, identifying an **animal cell**.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: MCQ Paper 6 · HL Synoptic & Data Mastery — Abiogenesis, LUCA & Virology (20 MCQs)
  // answerIndex target spread: [0, 2, 1, 3, 2, 0, 3, 1, 2, 0, 1, 3, 0, 2, 1, 3, 2, 1, 0, 3]
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-m6",
    title: "MCQ Set 6 · HL Synoptic & Data Mastery: Abiogenesis, LUCA & Virology",
    level: "HL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-m6-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "origins-of-cells-hl",
        question:
          "Later geochemical evidence suggested early Earth's atmosphere was less strongly reducing than in **Miller and Urey's (1953)** original flask, containing more {{CO_2}} and {{N_2}}. Why do biologists still accept abiotic synthesis of organic monomers as well supported?",
        options: [
          "Follow-up experiments with revised gas mixes and volcanic plumes still yield monomers, alongside amino acids found in carbonaceous meteorites",
          "Pasteur's swan-neck flasks demonstrated rapid formation of living bacteria inside modern CO₂-rich nutrient broths",
          "Miller and Urey later repeated their experiment using pure O₂ gas and produced intact eukaryotic nuclei",
          "Geological dating proved organic monomers appeared only after land plants created Earth's ozone layer",
        ],
        answerIndex: 0,
        hints: [
          "Think about Nature of Science (NOS): how do scientists test a hypothesis when initial assumptions are revised?",
          "Recall both revised prebiotic lab simulations and extraterrestrial meteorite evidence.",
        ],
        explanation:
          "Even under revised less-reducing gas mixtures ({{CO_2}} and {{N_2}}) and simulated volcanic plumes, later experiments still produce **amino acids and organic monomers**, corroborated by amino acids discovered in **carbonaceous meteorites**. Assuming Miller–Urey's atmospheric debate completely disproved abiotic synthesis misinterprets how scientific models are refined.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Which molecular property causes prebiotic **fatty acids** dispersed in primordial water to coalesce spontaneously into hollow **bilayer vesicles (protocells)**?",
        options: [
          "They are completely non-polar hydrocarbons that form covalent peptide bonds in cold water",
          "They carry positively charged histone domains that bind negatively charged ocean minerals",
          "They are amphipathic, pairing a hydrophilic carboxyl head with a hydrophobic hydrocarbon tail",
          "They contain ribose sugars capable of catalysing phosphodiester condensation reactions",
        ],
        answerIndex: 2,
        hints: [
          "Recall the term describing a molecule with one water-loving (polar) end and one water-avoiding (non-polar) end.",
          "Visualize how such molecules minimize contact between hydrophobic tails and surrounding water.",
        ],
        explanation:
          "Prebiotic fatty acids are **amphipathic**: each molecule has a polar **hydrophilic carboxyl head** attracted to water and a non-polar **hydrophobic hydrocarbon tail** excluded from water, driving spontaneous self-assembly into **bilayer vesicles**. Confusing amphipathic lipids with purely non-polar molecules forgets that completely non-polar fats simply clump into solid droplets without enclosing an aqueous interior.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "Under the **RNA World hypothesis**, RNA originally handled both heredity and catalysis. Why did **proteins** eventually take over nearly all enzymatic catalysis from RNA **ribozymes**?",
        options: [
          "Proteins can replicate themselves directly by complementary base pairing without nucleic acid templates",
          "Twenty chemically diverse amino acid R-groups offer vastly greater catalytic versatility than four RNA nucleotides",
          "Proteins contain deoxyribose sugars that completely resist denaturation at high hydrothermal temperatures",
          "RNA ribozymes were permanently lost from all living organisms, including modern ribosomes",
        ],
        answerIndex: 1,
        hints: [
          "Compare the chemical toolkit available to RNA (4 nucleotide monomers) versus polypeptides (20 amino acid monomers).",
          "Check whether RNA catalysis was truly lost completely — remember the ribosome!",
        ],
        explanation:
          "Polypeptides built from **20 chemically diverse amino acid R-groups** fold into far more varied, efficient active sites than polymers built from just **4 nucleotides**, explaining why proteins supplanted most ribozymes. Note the trap: ribozymes were NOT completely eliminated — the catalytic peptidyl transferase centre of modern ribosomes is still rRNA!",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "origins-of-cells-hl",
        question:
          "Geologists identify **stromatolites** in ancient sedimentary formations dated to approximately **3.5 billion years ago (Ga)**. What are stromatolites, and what do they demonstrate?",
        options: [
          "Fossilized eukaryotic animal shells proving multicellular life evolved before prokaryotes",
          "Crystallized viral capsids preserved inside volcanic lava tubes on prebiotic continents",
          "Carbonaceous meteorites showing that all amino acids arrived intact from outer space",
          "Layered fossilized microbial mats built by ancient prokaryotes, providing morphological evidence of early cellular life",
        ],
        answerIndex: 3,
        hints: [
          "Connect stromatolites to prokaryotic biofilms trapping mineral sediment layer by layer.",
          "Check the deep-time timeline: eukaryotes appeared ~1.5–2.0 Ga, far later than ~3.5 Ga.",
        ],
        explanation:
          "**Stromatolites** (~3.5 Ga) are **layered fossilized microbial mats** constructed by ancient prokaryotic communities, giving direct morphological fossil evidence of early cellular life. Attributing stromatolites to eukaryotic animals or viruses misses their prokaryotic microbial origin and deep-time chronology.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        question:
          "At deep-sea **alkaline hydrothermal vents (e.g. Lost City)**, warm alkaline vent fluid (pH ≈ 9–11) emerges into mildly acidic early seawater (pH ≈ 5–6) across thin porous iron–sulfur walls. Why is this pH interface considered energetically crucial for early protocells?",
        options: [
          "The high alkalinity directly sterilized competing microbes while producing stratospheric ozone",
          "Neutralizing acid with base released visible sunlight required for oxygenic photosynthesis",
          "It created a natural transmembrane proton (H⁺) concentration gradient mirroring modern chemiosmosis",
          "Acidic seawater immediately converted dissolved iron–sulfur minerals into eukaryotic mitochondria",
        ],
        answerIndex: 2,
        hints: [
          "Recall what a pH difference of 4–5 units across a thin barrier physically represents in terms of H⁺ ion concentration.",
          "Link a natural H⁺ gradient to how cells power carbon fixation and ATP synthesis without evolved proton pumps.",
        ],
        explanation:
          "Alkaline vent fluid (low [H⁺], pH ~9–11) separated from mildly acidic ocean water (higher [H⁺], pH ~5–6) by porous catalytic Fe–S walls automatically generated a **natural proton ({{H^+}}) gradient** — supplying continuous free energy analogous to **chemiosmosis** without sunlight or complex protein proton pumps. Sunlight cannot penetrate deep ocean vents, ruling out photosynthesis there.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "origins-of-cells-hl",
        question:
          "A molecular clock calibrated on a highly conserved ribosomal gene indicates that neutral substitutions accumulate between two diverging prokaryotic clades at a combined rate of **16 substitutions per billion years (Ga)**. If their last common ancestor (**LUCA**) lived **4.0 Ga** ago, approximately how many neutral nucleotide differences are expected between the two clades today?",
        options: ["64", "32", "128", "4.0"],
        answerIndex: 0,
        hints: [
          "Recall the molecular clock relationship: divergence time = total differences ÷ combined substitution rate.",
          "Rearrange to solve for total differences = combined rate × divergence time.",
        ],
        explanation:
          "Since the combined divergence rate across both lineages is already 16 substitutions per Ga, total expected differences = {{16 * 4.0 = 64}} neutral nucleotide sites. Choosing 128 mistakenly doubles a rate that is already specified as the *combined* rate between both clades, while 32 erroneously divides by 2.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "origins-of-cells-hl",
        question:
          "Comparative genomics identifies roughly **355 conserved core genes** shared between deeply branching bacterial and archaeal clades. Based on these conserved genes, what physiological lifestyle did **LUCA** most likely exhibit?",
        options: [
          "An aerobic photosynthetic eukaryote living in sunlit freshwater lakes",
          "A cold-adapted obligate aerobe consuming atmospheric oxygen on glaciated continents",
          "A multicellular heterotrophic fungus digesting decaying plant cellulose",
          "An obligate anaerobic, thermophilic chemoautotroph fixing CO₂ using H₂ and Fe–S clusters",
        ],
        answerIndex: 3,
        hints: [
          "Match LUCA's reconstructed metabolic enzymes to the environment of deep-sea alkaline hydrothermal vents.",
          "Remember early Earth at ~4.0 Ga had zero free atmospheric O₂.",
        ],
        explanation:
          "LUCA's ~355 conserved genes reconstruct an **obligate anaerobe** (no free O₂ existed), **thermophile** (heat-adapted), and **chemoautotroph** fixing {{CO_2}} with {{H_2}} and **iron–sulfur clusters** — matching alkaline hydrothermal vents. Any aerobic or eukaryotic description contradicts both prebiotic anoxia and the deep prokaryotic phylogeny of LUCA.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "viruses-diversity-hl",
        question:
          "What are **capsomeres**, and what biological function does the viral structure they construct perform?",
        options: [
          "Phospholipid fatty acids harvested from host nuclear pores to synthesize viral ATP",
          "Repeating protein subunits that self-assemble into the protective viral capsid shielding genetic material",
          "Segments of single-stranded RNA that splice directly into bacterial peptidoglycan walls",
          "Host-cell carbohydrate receptors that digest incoming bacteriophage DNA before entry",
        ],
        answerIndex: 1,
        hints: [
          "Break down the word 'capsomere' (capsid + -mere meaning repeating subunit).",
          "Recall the universal protective protein shell found in every virus.",
        ],
        explanation:
          "**Capsomeres** are repeating protein subunits that self-assemble into the viral **capsid**, protecting the viral DNA or RNA genome between hosts and aiding host attachment. Students sometimes confuse protein capsomeres with the host-derived phospholipid envelope present only in enveloped viruses like HIV and SARS-CoV-2.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        question:
          "A culture of lysogenic *E. coli* cells carrying a dormant **bacteriophage lambda (λ) prophage** is briefly exposed to damaging **UV radiation**. Soon afterward, the bacterial culture rapidly clears as cells burst and release thousands of phages. What molecular event triggered this switch?",
        options: [
          "UV light fused empty extracellular capsids directly onto the bacterial outer wall to cause osmotic rupture",
          "UV light converted bacterial 70S ribosomes into reverse transcriptase enzymes",
          "Host cellular stress degraded the phage repressor protein, causing prophage excision into the lytic cycle",
          "UV light turned bacteriophage λ's double-stranded DNA into an enveloped RNA retrovirus",
        ],
        answerIndex: 2,
        hints: [
          "Recall what protein keeps the dormant prophage silent during lysogeny.",
          "What happens to that regulatory protein when the host bacterium suffers severe stress such as UV DNA damage?",
        ],
        explanation:
          "During lysogeny, a phage **repressor protein** silences lytic genes. Host stress (such as UV or chemical DNA damage) causes the **repressor to break down**, so the prophage **excises** from the bacterial chromosome and enters the **lytic cycle** to escape a dying host. Mistaking this regulated switch for direct mechanical rupture by UV light misses the repressor-induction mechanism.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "viruses-diversity-hl",
        question:
          "At the end of the **lytic cycle** of **bacteriophage lambda (λ)** inside *E. coli*, how are newly assembled virions finally released from the host bacterium?",
        options: [
          "Phage lysozyme digests the bacterial peptidoglycan cell wall, causing cell lysis and virion release",
          "Progeny phages bud slowly through the nuclear envelope to acquire a phospholipid coat",
          "Host bacterial binary fission divides each virion evenly into two surviving daughter bacteria",
          "Viral integrase splices assembled protein capsids directly out through bacterial pili",
        ],
        answerIndex: 0,
        hints: [
          "Remember that bacteriophage λ is non-enveloped and must escape through a rigid bacterial peptidoglycan wall.",
          "Name the wall-digesting enzyme encoded by lytic phage genes.",
        ],
        explanation:
          "In the final stage of phage λ's lytic cycle, viral **lysozyme** hydrolyses the *E. coli* **peptidoglycan cell wall**, bursting (lysing) the bacterium to liberate dozens to hundreds of progeny virions. Confusing non-enveloped phage lysis with enveloped animal-virus budding is a frequent cross-case-study error.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "viruses-diversity-hl",
        question:
          "Inside an infected human CD4⁺ **helper T-cell**, once HIV reverse transcriptase has synthesized double-stranded viral **cDNA**, what specific step is catalysed by the viral enzyme **integrase**?",
        options: [
          "Synthesizing viral envelope glycoproteins gp120 and gp41 directly on mitochondrial 70S ribosomes",
          "Inserting viral cDNA directly into the host cell's nuclear chromosomal DNA to form a provirus",
          "Proofreading newly copied HIV RNA genomes to eliminate mutations in the capsid gene",
          "Hydrolysing the host cell's phospholipid bilayer immediately to burst the helper T-cell",
        ],
        answerIndex: 1,
        hints: [
          "Notice the root word 'integrate' in the enzyme name integrase.",
          "Recall the name given to HIV viral DNA once inserted permanently into a human chromosome.",
        ],
        explanation:
          "HIV **integrase** inserts the reverse-transcribed viral **cDNA** into the host helper T-cell's nuclear chromosome, establishing a permanent **provirus** transcribed by host machinery. Mixing up reverse transcriptase (RNA → cDNA) with integrase (cDNA insertion into host chromosome) is a common retrovirus error.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "viruses-diversity-hl",
        question:
          "How does the **progressive (escape) hypothesis** explain the evolutionary origin of **retroviruses** and small RNA viruses?",
        options: [
          "They descended directly from photosynthetic cyanobacteria engulfed by early eukaryotic hosts",
          "They shrank from large free-living bacteria by shedding peptidoglycan walls and mitochondria",
          "They formed spontaneously from atmospheric nitrogen and methane inside modern human lungs",
          "They evolved from mobile cellular genetic elements (transposons or retrotransposons) that acquired protein coats and escaped cells",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish the three viral-origin hypotheses: progressive (escape), regressive (reduction), and virus-first.",
          "Think about 'jumping genes' inside cells that already copy and move themselves using reverse-transcriptase-like steps.",
        ],
        explanation:
          "The **progressive (escape) hypothesis** proposes that retroviruses and small RNA viruses evolved from **mobile genetic elements (transposons / retrotransposons)** inside host cells that gained genes for protein capsids and escaped to infect new cells. Confusing this with the regressive hypothesis (genome reduction from cellular parasites, proposed for giant DNA viruses) mixes up the two mechanisms.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "viruses-diversity-hl",
        question:
          "What core claim distinguishes the **virus-first hypothesis** from both the **progressive (escape)** and **regressive (reduction)** hypotheses of viral origins?",
        options: [
          "Some ancient viral lineages originated as pre-cellular self-replicating nucleic acid elements co-evolving alongside protocells before LUCA",
          "All viruses evolved after multicellular animals appeared by escaping from specialized mammalian neurons",
          "Every virus family shares an identical universal ribosomal RNA gene inherited from ancient eukaryotes",
          "Giant DNA viruses arose exclusively when eukaryotic nuclei shed their outer phospholipid envelopes",
        ],
        answerIndex: 0,
        hints: [
          "Compare the timeline: both progressive and regressive hypotheses require cellular hosts to exist BEFORE viruses.",
          "What does 'virus-first' place before modern cells / LUCA?",
        ],
        explanation:
          "Unlike progressive and regressive hypotheses (which derive viruses from existing cells), the **virus-first hypothesis** proposes that some ancient viral lineages trace back to **pre-cellular self-replicating nucleic acid elements** co-evolving alongside protocells **before LUCA**. Assuming virus-first means all viruses share one universal gene contradicts the evidence for multiple convergent origins.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "viruses-diversity-hl",
        question:
          "An **HIV** genome contains approximately **9700 nucleotides**. If viral reverse transcriptase makes errors at an average rate of {{5.0 * 10^(-5)}} mutations per nucleotide copied, what is the expected average number of point mutations per newly synthesized viral cDNA genome?",
        options: ["0.0485", "4.85", "0.485", "48.5"],
        answerIndex: 2,
        hints: [
          "Apply the expected mutation count formula: E = μ × L.",
          "Convert 5.0 × 10⁻⁵ to decimal (0.00005) or write 9700 as 9.7 × 10³ before multiplying.",
        ],
        explanation:
          "Using {{E = μ * L = (5.0 * 10^(-5)) * (9.7 * 10^3) = 48.5 * 10^(-2) = 0.485}} mutations per genome copy (roughly 1 mutation every 2 replication cycles, matching HIV's rapid intra-patient diversification). Shifting the exponent by one power of ten produces the tempting distractors 0.0485 or 4.85.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "viruses-diversity-hl",
        question:
          "In a laboratory plaque assay, **1** temperate phage particle initiates **3** successive rounds of host lysis across excess *E. coli*, yielding **512 000** progeny virions (assuming 100% infection efficiency). What is the average **burst size** per lysed bacterium?",
        options: ["40", "80", "160", "6400"],
        answerIndex: 1,
        hints: [
          "Use the exponential lytic amplification equation N = N₀ × B^k with N₀ = 1 and k = 3.",
          "Solve B³ = 512 000 by taking the cube root (hint: 8³ = 512 and 10³ = 1000).",
        ],
        explanation:
          "From {{N = N_0 * B^k}}, we have {{1 * B^3 = 512 000}}. Taking the cube root gives {{B = cbrt(512 000) = 80}} virions per infected host cell (check: 80 × 80 × 80 = 512 000). Selecting 6400 computes 80² (only two cycles) instead of the cube root.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-nucleic-acids",
        question:
          "Virologists extract the intact genome of a newly discovered bacteriophage and measure its exact base composition: **28% A, 22% T, 31% C, and 19% G**. What are the **chemical identity** and **strandedness** of this viral genome?",
        options: [
          "Double-stranded DNA (dsDNA) obeying Chargaff's complementary pairing ratios",
          "Double-stranded RNA (dsRNA) formed by two antiparallel ribose chains",
          "Single-stranded RNA (ssRNA) lacking complementary base pairing",
          "Single-stranded DNA (ssDNA) containing thymine without a complementary partner strand",
        ],
        answerIndex: 3,
        hints: [
          "First inspect the four bases listed: does it contain thymine (T) or uracil (U)?",
          "Next check Chargaff's equalities: does %A equal %T, and does %C equal %G?",
        ],
        explanation:
          "The presence of **thymine (T)** identifies the nucleic acid as **DNA** (not RNA). Because **%A (28%) ≠ %T (22%)** and **%C (31%) ≠ %G (19%)**, the genome violates Chargaff's dsDNA pairing ratios and must therefore be **single-stranded DNA (ssDNA)**. Many students overlook that viruses can possess ssDNA genomes and automatically pick ssRNA whenever Chargaff's rules are broken.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "A continuous segment of eukaryotic chromatin measuring **3800 bp** is packaged uniformly into exactly **20 nucleosomes**. If **147 bp** of DNA wrap directly around each core histone octamer, how many base pairs of **linker DNA** separate adjacent nucleosomes?",
        options: ["190 bp", "147 bp", "43 bp", "33 bp"],
        answerIndex: 2,
        hints: [
          "First find the total nucleosome repeat length: L_repeat = total bp ÷ number of nucleosomes.",
          "Subtract the 147 bp core wrapped DNA from L_repeat to isolate the linker DNA length.",
        ],
        explanation:
          "The repeating length per nucleosome is {{L_{repeat} = 3800 / 20 = 190}} bp. Using {{L_(repeat) = 147 + L_(linker)}}, the linker DNA between adjacent beads is {{190 - 147 = 43}} bp. Selecting 190 bp stops at the total repeat length without subtracting the 147 bp wrapped around the histone octamer.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        question:
          "By what factor does the total number of distinct single-stranded DNA sequences increase when a short regulatory motif lengthens from **6 nucleotides** to **9 nucleotides**?",
        options: ["12", "64", "1.5", "256"],
        answerIndex: 1,
        hints: [
          "Recall that a nucleic acid of length n has 4^n possible sequences.",
          "Compute the ratio 4⁹ ÷ 4⁶ using index laws: 4^(9 − 6).",
        ],
        explanation:
          "Each additional nucleotide multiplies sequence diversity by 4, so extending a motif by 3 bases (from 6 to 9 nucleotides) increases possible sequences by a factor of {{4^9 / 4^6 = 4^3 = 64}}. Choosing 12 multiplies 4 × 3 linearly instead of exponentially, while 1.5 simply divides 9 by 6.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-structure-microscopy",
        question:
          "Comparative phylogenetics shows that **multicellularity** is not a single one-time evolutionary event. Which set of eukaryotic clades all evolved multicellularity **independently** from unicellular ancestors?",
        options: [
          "Animals, land plants, fungi, and red, brown, and green algae",
          "Bacteria, archaea, bacteriophages, and retroviruses",
          "Animals and flowering plants only, while fungi remained exclusively unicellular",
          "Mitochondria and chloroplasts prior to endosymbiotic engulfment",
        ],
        answerIndex: 0,
        hints: [
          "Recall the list of major eukaryotic lineages cited in the guide where multicellularity arose independently.",
          "Remember that multicellularity evolved independently across several algal groups as well as animals, plants, and fungi.",
        ],
        explanation:
          "Multicellularity evolved **independently multiple times** across eukaryotes — including **animals, land plants, fungi, and red, brown, and green algae** — because division of labour, larger size, and longer lifespan conferred strong selective advantages. Assuming multicellularity arose only once or never evolved in fungi/algae is a common evolutionary misconception.",
      },
      {
        id: "a1-a2-unity-molecules-cells-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "cell-structure-microscopy",
        question:
          "A cell biologist gently disrupts spinach leaf cells and isolates a purified fraction of intact double-membrane organelles. Biochemical analysis of this fraction recovers **circular DNA lacking histones** and **70S ribosomes**. Which pair of plant organelles could both be present in this fraction?",
        options: [
          "Nuclei and rough endoplasmic reticulum",
          "Golgi apparatus and central vacuoles",
          "Lysosomes and nuclear pore complexes",
          "Mitochondria and chloroplasts",
        ],
        answerIndex: 3,
        hints: [
          "Ask which two eukaryotic organelles inside a green leaf cell both have double membranes, circular naked DNA, and 70S ribosomes.",
          "Connect both organelles to their ancestral bacterial origins under endosymbiotic theory.",
        ],
        explanation:
          "Inside a photosynthetic plant leaf cell, both **mitochondria** and **chloroplasts** are enclosed by double membranes and retain **circular naked DNA** and **70S ribosomes** inherited from their engulfed bacterial ancestors (α-proteobacteria and cyanobacteria). Nuclei contain linear histone-bound DNA, and rER carries 80S ribosomes.",
      },
    ],
  },
];
