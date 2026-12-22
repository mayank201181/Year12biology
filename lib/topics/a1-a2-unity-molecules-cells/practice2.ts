import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // PAPER P3: Written Paper 3 · SL Core Structured & Extended Responses (10 Qs)
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-p3",
    title: "Written Set 3 · SL Core Structured & Extended Responses",
    level: "SL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "water-nucleic-acids",
        marks: 2,
        question:
          "Distinguish between the **intramolecular bonds** inside a single water molecule and the **intermolecular attractions** between adjacent water molecules.",
        hints: [
          "Identify the type of covalent bond formed by unequal sharing of electrons between O and H inside one H₂O molecule.",
          "Contrast that with the weaker attraction linking the partial positive H of one H₂O to the partial negative O of a neighbour.",
        ],
        modelAnswer:
          "Within a single H₂O unit, oxygen and hydrogen share electrons unequally via polar covalent bonds, giving oxygen a partial negative charge (δ−) and each hydrogen a partial positive charge (δ+). Between neighbouring H₂O molecules, weaker intermolecular hydrogen bonds form between the δ+ hydrogen of one molecule and the δ− oxygen of an adjacent molecule.",
        markScheme: [
          {
            point: "Within one water molecule, O and H are joined by polar covalent bonds (unequal electron sharing producing δ− O and δ+ H).",
            keywords: ["polar covalent", "unequal"],
          },
          {
            point: "Between neighbouring water molecules, weaker hydrogen bonds form between δ+ H and δ− O.",
            keywords: ["hydrogen bond", "hydrogen bonds"],
          },
        ],
        commonError:
          "Calling the O–H bonds inside a single H₂O molecule 'hydrogen bonds' instead of polar covalent bonds.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        marks: 3,
        question:
          "Explain how **cohesion** and **adhesion** enable two distinct biological phenomena outside plant xylem: lightweight insects walking on calm ponds and capillary wetting of porous soil and leaf mesophyll cell walls.",
        hints: [
          "Link water-to-water hydrogen bonding at the air–water interface to high surface tension.",
          "Link water-to-polar-surface hydrogen bonding to hydrophilic cellulose and soil particles.",
          "Explain why keeping leaf mesophyll walls moist matters for plant gas exchange.",
        ],
        modelAnswer:
          "Intermolecular hydrogen bonds pull water molecules tightly together at the air–water interface, producing strong surface tension that supports lightweight insects such as water striders (Gerridae) without sinking. Simultaneously, polar water molecules form hydrogen bonds with hydrophilic charged soil particles and polar cellulose fibres in plant walls. This capillary action draws moisture upward through narrow soil pores and keeps mesophyll surfaces wet so carbon dioxide and oxygen can dissolve for gas exchange.",
        markScheme: [
          {
            point: "Water-to-water hydrogen bonding creates high surface tension supporting lightweight insects (e.g. water striders).",
            keywords: ["surface tension", "water striders"],
          },
          {
            point: "Polar water forms hydrogen bonds with hydrophilic / polar cellulose walls and charged soil surfaces.",
            keywords: ["hydrophilic", "cellulose"],
          },
          {
            point: "Capillary action draws water through soil pores and keeps mesophyll walls moist for gas exchange.",
            keywords: ["capillary action", "gas exchange"],
          },
        ],
        commonError:
          "Swapping cohesion (water-to-water) with adhesion (water-to-polar-surface), or attributing surface tension to buoyancy.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "water-nucleic-acids",
        marks: 3,
        question:
          "Outline the chemical components of a single **DNA nucleotide** and describe the reaction that links successive nucleotides into one polynucleotide strand.",
        hints: [
          "Specify the pentose sugar, the phosphate group and the four DNA nitrogenous bases.",
          "Name both the reaction type (releasing water) and the exact covalent bond formed along the backbone.",
        ],
        modelAnswer:
          "Each DNA monomer consists of a five-carbon deoxyribose sugar covalently bonded to a negatively charged phosphate group on carbon 5' and one nitrogenous base (adenine, thymine, cytosine, or guanine) on carbon 1'. Successive monomers join by condensation reactions that remove a water molecule. This builds strong covalent phosphodiester bonds between the 3'-hydroxyl of one sugar and the 5'-phosphate of the next along an alternating sugar–phosphate backbone.",
        markScheme: [
          {
            point: "Contains deoxyribose (pentose sugar), a phosphate group and a nitrogenous base (A, T, C or G). Carbon numbers are not needed.",
            keywords: ["deoxyribose","phosphate group"],
          },
          {
            point: "Successive nucleotides are linked by condensation reactions (removing water).",
            keywords: ["condensation"],
          },
          {
            point: "Forms strong covalent (phosphodiester) bonds between the sugar of one nucleotide and the phosphate of the next. 3' and 5' are not needed.",
            keywords: ["phosphodiester","covalent"],
          },
        ],
        commonError:
          "Stating that hydrogen bonds join consecutive nucleotides along the sugar–phosphate backbone or confusing condensation with hydrolysis.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        marks: 4,
        question:
          "Explain why a transferred human gene can be translated into the exact same polypeptide inside *Escherichia coli*, and explain why the DNA double helix relies on both **covalent** and **hydrogen** bonds to store and copy hereditary information.",
        hints: [
          "Connect identical codon translation across species to the universality of the genetic code and common ancestry.",
          "Note that bacterial 70S ribosomes decode the exact same mRNA triplet codons into the same 20 amino acids.",
          "Use the zipper analogy: compare the role of covalent phosphodiester bonds along strands with weak H-bonds between strands.",
        ],
        modelAnswer:
          "The genetic code is universal across virtually all organisms, meaning the exact same mRNA triplet codons specify the exact same 20 amino acids — powerful molecular evidence of common ancestry. Consequently, bacterial 70S ribosomes translate human mRNA accurately into the identical polypeptide chain. Inside the double helix, strong covalent phosphodiester bonds lock the linear base order securely along each backbone so genetic messages do not scramble. Meanwhile, thousands of individually weak hydrogen bonds between complementary bases provide collective stability at body temperature yet permit helicase or RNA polymerase to unzip strands locally during replication or transcription.",
        markScheme: [
          {
            point: "The genetic code is universal: the same triplet codons specify the same 20 amino acids across organisms (evidence of common ancestry).",
            keywords: ["universal", "triplet codons", "common ancestry"],
          },
          {
            point: "Bacterial 70S ribosomes therefore decode human mRNA codons into the identical amino acid sequence.",
            keywords: ["70s", "amino acid"],
          },
          {
            point: "Strong covalent phosphodiester bonds preserve the linear base sequence along each strand.",
            keywords: ["phosphodiester", "linear"],
          },
          {
            point: "Weak hydrogen bonds across complementary bases give collective stability yet allow local unzipping by helicase or RNA polymerase.",
            keywords: ["unzip", "helicase", "complementary"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of genetic code universality or DNA bonding." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions universality or DNA bond types superficially without mechanistic explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly links universal triplet codons to bacterial translation and explains the complementary roles of phosphodiester backbone stability and unzippable base-pair H-bonds." },
        ],
        commonError:
          "Assuming bacteria share eukaryotic 80S ribosomes or nuclear envelopes simply because they share the universal genetic code.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "cell-structure-microscopy",
        marks: 2,
        question:
          "State the **four structures common to typical cells** of all living organisms, prokaryotic and eukaryotic, and outline the specific role of one of those structures in polypeptide production.",
        hints: [
          "Exclude organelles found only in eukaryotes (such as nuclei or mitochondria) and walls absent from animal cells.",
        ],
        modelAnswer:
          "A typical cell of any organism contains a plasma membrane, cytoplasm, DNA, and ribosomes. Ribosomes catalyse polypeptide synthesis by translating mRNA codons into specific sequences of amino acids.",
        markScheme: [
          {
            point: "Lists all four universal features: plasma membrane, cytoplasm, DNA, and ribosomes.",
            keywords: ["plasma membrane", "cytoplasm"],
          },
          {
            point: "Outlines ribosome role in translating mRNA into polypeptides (or DNA role in encoding amino acid sequences).",
            keywords: ["ribosomes", "translating", "synthesi"],
          },
        ],
        commonError:
          "Listing a nucleus, mitochondria, or cell wall as universal features even though prokaryotes lack membrane-bound organelles and animal cells lack cell walls.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "cell-structure-microscopy",
        marks: 4,
        question:
          "Compare and contrast **scanning electron microscopy (SEM)** and **cryogenic electron microscopy (cryo-EM)** for investigating biological structures.",
        hints: [
          "State a shared advantage of both electron techniques over visible-light microscopy.",
          "Contrast sample preparation (metal-coated dried surface in vacuum vs flash-frozen aqueous ice at −180 °C).",
          "Contrast maximum resolution (~3–10 nm vs ~0.2 nm atomic) and typical biological targets (3D surfaces vs native protein complexes/viruses).",
        ],
        modelAnswer:
          "Both methods harness short-wavelength electron beams to surpass visible-light resolution limits and generate three-dimensional structural information. However, SEM scans electrons across dead, dehydrated specimens coated in heavy metal inside a vacuum, whereas cryo-EM flash-freezes aqueous samples at −180 °C in vitrified ice without crystals or metal coatings. Cryo-EM reaches near-atomic resolution (~0.2 nm), vastly finer than SEM (~3–10 nm). Accordingly, SEM images exterior 3D surface topography such as pollen or cilia, whereas cryo-EM solves native 3D architectures of fragile protein complexes and viral particles.",
        markScheme: [
          {
            point: "Similarity: both use short-wavelength electron beams to achieve high resolution and reveal 3D structural information.",
            keywords: ["short-wavelength", "electron beams", "three-dimensional"],
          },
          {
            point: "Preparation: SEM coats dead dried samples in metal, whereas cryo-EM flash-freezes aqueous samples at −180 °C without crystals.",
            keywords: ["metal", "flash-freezes", "-180"],
          },
          {
            point: "Resolution: cryo-EM achieves near-atomic resolution (~0.2 nm) compared with SEM (~3–10 nm).",
            keywords: ["0.2 nm", "3-10 nm", "atomic"],
          },
          {
            point: "Use: SEM images 3D surface topography (pollen/cilia/microvilli) whereas cryo-EM solves native structures of fragile protein complexes and viruses.",
            keywords: ["topography", "protein complexes", "native"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid comparison or contrast of SEM and cryo-EM." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies one or two isolated features without comparing preparation, resolution, and application." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly compares shared electron-beam resolution and contrasts metal-coated SEM surfaces against flash-frozen atomic-resolution cryo-EM of native biomolecules." },
        ],
        commonError:
          "Stating that electron microscopes outperform light microscopes simply due to 'higher magnification' rather than higher resolution from shorter electron wavelengths.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        marks: 4,
        question:
          "Explain how **internal membrane compartmentalization** improves biochemical efficiency inside eukaryotic cells, referring to **two** named organelles.",
        hints: [
          "Think about separating incompatible chemical reactions and maintaining localized optimal pH (e.g. acidic lysosomes).",
          "Consider how enclosing enzymes and substrates in small volumes increases collision rates.",
          "Name a second organelle and say what its membrane achieves, e.g. a phagocytic vacuole, a mitochondrion or a chloroplast.",
        ],
        modelAnswer:
          "Enclosing metabolic pathways inside membrane-bound organelles separates incompatible reactions into specialized microenvironments. For example, lysosomes maintain an acidic interior near pH 4.5 optimal for hydrolytic enzymes while shielding neutral cytoplasmic proteins from accidental digestion. Small enclosed compartments also concentrate enzymes alongside their substrates to accelerate reaction rates. Furthermore, extensively folded membranes such as mitochondrial cristae (or chloroplast thylakoids) provide vast surface area for electron-transport chains and chemiosmotic ATP synthesis.",
        markScheme: [
          {
            point: "Separates incompatible metabolic reactions into discrete membrane-enclosed microenvironments.",
            keywords: ["incompatible", "microenvironment"],
          },
          {
            point: "Maintains localized optimal pH — e.g. acidic pH (~4.5) in lysosomes activates hydrolytic enzymes while protecting cytoplasm.",
            keywords: ["lysosomes", "4.5", "hydrolytic"],
          },
          {
            point: "Concentrates enzymes and substrates inside organelles to increase reaction rates.",
            keywords: ["concentrate", "substrates"],
          },
          {
            point: "Second named organelle with the advantage it gives, e.g. a phagocytic vacuole keeps engulfed material apart from the cytoplasm while it is digested, or cristae/thylakoids give a large membrane area for making ATP.",
            keywords: ["cristae","thylakoids","phagocytic","second organelle"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant explanation of membrane compartmentalization." },
          { band: "1–2", marks: [1, 2], descriptor: "Lists organelle functions without explaining how membrane boundaries enhance chemical efficiency." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains separation of incompatible reactions, the best pH for an organelle's enzymes, and concentration of enzymes with their substrates, using two named organelles." },
        ],
        commonError:
          "Merely naming organelles and their general roles without explaining *why* internal membranes increase reaction rate, pH control, or membrane surface area.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "cell-structure-microscopy",
        marks: 3,
        question:
          "Describe how prokaryotic bacteria divide asexually by **binary fission**, and explain why bacteria do not undergo **mitosis**.",
        hints: [
          "Start with replication of the single circular naked DNA chromosome in the nucleoid.",
          "Describe cell elongation and inward pinching of the plasma membrane and cell wall.",
          "Contrast prokaryotic ultrastructure with the eukaryotic structures needed for mitosis.",
        ],
        modelAnswer:
          "A bacterium first replicates its single circular naked DNA chromosome within the nucleoid region so two identical copies exist. Next, the cell elongates as the duplicate chromosomes separate toward opposite ends, and the plasma membrane and peptidoglycan cell wall pinch inward to split the bacterium into two identical daughter cells. Mitosis cannot occur because prokaryotes lack a membrane-bound nucleus, linear histone-packaged chromosomes, and a eukaryotic spindle apparatus.",
        markScheme: [
          {
            point: "Single circular naked DNA chromosome replicates inside the nucleoid.",
            keywords: ["circular", "replicates", "nucleoid"],
          },
          {
            point: "Cell elongates and plasma membrane / peptidoglycan cell wall pinch inward to yield two genetically identical daughters.",
            keywords: ["elongates", "pinch"],
          },
          {
            point: "Cannot undergo mitosis because prokaryotes lack a nucleus, linear histone chromosomes, and mitotic spindle.",
            keywords: ["nucleus", "linear", "spindle"],
          },
        ],
        commonError:
          "Writing that bacteria reproduce by mitosis or claiming prokaryotes lack DNA because they lack a nucleus.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        marks: 4,
        question:
          "A compound light micrograph of an onion root cell measures **36 mm** long, accompanied by a scale bar labelled **`25 μm`** that measures **15 mm** long on the printed page. Calculate the **magnification** and the **actual cell length** in micrometres (showing unit conversions), and explain why **25 nm ribosomes** inside this cell cannot be observed with this microscope.",
        hints: [
          "Convert 15 mm into micrometres (× 1000) before dividing by 25 μm to obtain M.",
          "Use A = I / M (with 36 mm converted to 36 000 μm) to find the actual length.",
          "Compare the 25 nm ribosome diameter against the ~200 nm resolution limit of visible light (400–700 nm).",
        ],
        modelAnswer:
          "Converting the printed scale bar to micrometres gives 15 mm × 1000 = 15 000 μm, so magnification M = I / A = 15 000 / 25 = ×600. Converting the cell image length gives 36 mm = 36 000 μm, yielding an actual length A = 36 000 / 600 = 60 μm. Because visible light has long wavelengths of 400–700 nm, light microscopy reaches a physical resolution limit of roughly 200 nm. Consequently, 25 nm ribosomes fall far below the 200 nm threshold and remain unresolvable regardless of how high magnification is raised.",
        markScheme: [
          {
            point: "Converts 15 mm to 15 000 μm and calculates magnification M = 15 000 / 25 = ×600.",
            keywords: ["15 000", "15000", "600"],
          },
          {
            point: "Calculates actual cell length A = 36 000 / 600 = 60 μm.",
            keywords: ["60"],
          },
          {
            point: "Visible light wavelengths (400–700 nm) restrict light-microscope resolution to ~200 nm.",
            keywords: ["200 nm", "wavelength"],
          },
          {
            point: "25 nm ribosomes are smaller than the ~200 nm resolution limit and cannot be seen even at higher magnification.",
            keywords: ["resolution limit", "unresolvable", "below"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect calculations and no valid resolution explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly computes magnification or actual length, OR briefly mentions limited resolution without wavelength justification." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately converts mm to μm to obtain ×600 and 60 μm, and clearly links visible-light wavelength (~200 nm limit) to inability to resolve 25 nm ribosomes." },
        ],
        commonError:
          "Forgetting to convert millimetres into micrometres (producing answers off by a factor of 1000) or claiming higher magnification would reveal ribosomes.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-nucleic-acids",
        marks: 5,
        question:
          "Two double-stranded DNA fragments each contain **400 base pairs** (800 nucleotides total). Biochemical analysis shows that **Fragment P** contains **18% adenine (A)**, whereas **Fragment Q** contains **38% adenine (A)**. Each A–T pair is held by 2 hydrogen bonds and each G–C pair by 3. Calculate the **total number of hydrogen bonds** in each fragment and deduce which fragment requires a **higher temperature** to separate into single strands.",
        hints: [
          "Multiply the percentage of adenine by 800 total nucleotides — each A base pairs with one T base to form one A–T base pair!",
          "Subtract A–T base pairs from 400 to find G–C base pairs for each fragment.",
          "Apply H = 2N_AT + 3N_GC to both fragments, then compare total H-bonds.",
        ],
        modelAnswer:
          "In Fragment P, 18% of 800 total bases equals 144 adenine bases paired with 144 thymine bases, giving 144 A–T pairs and 400 − 144 = 256 G–C pairs (32% G and 32% C). Fragment P therefore contains (144 × 2) + (256 × 3) = 288 + 768 = 1056 hydrogen bonds. In Fragment Q, 38% of 800 bases equals 304 adenine bases forming 304 A–T pairs and 400 − 304 = 96 G–C pairs (12% G and 12% C). Fragment Q therefore contains (304 × 2) + (96 × 3) = 608 + 288 = 896 hydrogen bonds. Because each G–C pair is held by three hydrogen bonds rather than two, Fragment P requires a higher temperature to denature since more thermal energy is needed to disrupt its 1056 hydrogen bonds.",
        markScheme: [
          {
            point: "Fragment P has 144 A–T base pairs and 256 G–C base pairs (32% G, 32% C).",
            keywords: ["144", "256"],
          },
          {
            point: "Fragment P total hydrogen bonds = (144 × 2) + (256 × 3) = 1056.",
            keywords: ["1056"],
          },
          {
            point: "Fragment Q has 304 A–T base pairs and 96 G–C base pairs (12% G, 12% C).",
            keywords: ["304", "96"],
          },
          {
            point: "Fragment Q total hydrogen bonds = (304 × 2) + (96 × 3) = 896.",
            keywords: ["896"],
          },
          {
            point: "Deduces Fragment P needs a higher denaturation temperature because G–C pairs have 3 H-bonds vs 2 for A–T pairs, requiring more thermal energy.",
            keywords: ["three hydrogen bonds", "3 h-bonds", "denature", "thermal energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid base-pair counts, H-bond calculations, or thermal deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies that higher G–C content raises melting point, OR computes base pairs with the classic 400-vs-800 factor-of-2 error." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates hydrogen bonds for one or both fragments with a brief link to 3 vs 2 H-bonds." },
          { band: "5", marks: [5, 5], descriptor: "Error-free calculation of 1056 H-bonds (P) and 896 H-bonds (Q) paired with clear energetic justification." },
        ],
        commonError:
          "Taking 18% of 400 base pairs (72 A–T pairs) instead of 18% of 800 total bases (144 A–T pairs), forgetting that %A + %T = 36% of all base pairs.",
      },
    ],
  },

  // ===========================================================================
  // PAPER P4: Written Paper 4 · HL Extension Data Analysis & Extended Responses (10 Qs)
  // ===========================================================================
  {
    id: "a1-a2-unity-molecules-cells-p4",
    title: "Written Set 4 · HL Extension Data Analysis & Extended Responses",
    level: "HL",
    questions: [
      {
        id: "a1-a2-unity-molecules-cells-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        marks: 3,
        question:
          "Explain how Erwin **Chargaff's** biochemical assays falsified the **tetranucleotide hypothesis**, and explain how **purine–pyrimidine pairing** preserves the geometry of the DNA double helix.",
        hints: [
          "State what the tetranucleotide hypothesis falsely predicted about base proportions across species.",
          "Contrast Chargaff's findings (%A = %T, %C = %G, yet varying (A+T):(C+G) ratios between species).",
          "Count rings across each rung (two-ring purine + one-ring pyrimidine) and say what this does to the width of the helix.",
        ],
        modelAnswer:
          "The tetranucleotide hypothesis proposed that DNA was a monotonous repeating unit containing equal 25% proportions of A, T, C, and G, making it too uniform to store complex heredity. Chargaff falsified this model by proving that while %A equals %T and %C equals %G in every species, the (A + T) : (C + G) ratio differs markedly between species, confirming sequence variability. Across the duplex, pairing one double-ring purine (A or G) with one single-ring pyrimidine (T or C) spans three rings at every rung, maintaining a uniform ~2.0 nm helix diameter without bulges or pinches.",
        markScheme: [
          {
            point: "Tetranucleotide hypothesis predicted monotonous equal 25% proportions of all four bases incapable of encoding diversity.",
            keywords: ["25%", "monotonous"],
          },
          {
            point: "Chargaff proved %A = %T and %C = %G while (A + T) : (C + G) ratios vary widely across species.",
            keywords: ["varies", "differs", "variability"],
          },
          {
            point: "Pairing a two-ring purine with a one-ring pyrimidine keeps the helix the same width all along (the figure ~2.0 nm is not needed).",
            keywords: ["2.0 nm","double-ring","uniform","same width","constant width"],
          },
        ],
        commonError:
          "Stating that Chargaff showed equal 25% amounts of all four bases — that was actually the falsified tetranucleotide hypothesis, not Chargaff's discovery.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-nucleic-acids",
        marks: 3,
        question:
          "Explain the chemical meaning of **antiparallel `5' → 3'` directionality** in double-stranded DNA and why this orientation restricts how DNA and RNA polymerases synthesize new strands.",
        hints: [
          "Identify which functional group sits at the 5' end versus the 3' end of every polynucleotide chain.",
          "Explain why the two complementary strands must run in opposite directions for base pairing.",
          "Connect the enzyme active site to adding nucleotides exclusively onto a free 3'-OH end.",
        ],
        modelAnswer:
          "Every polynucleotide chain carries a free negatively charged phosphate attached to carbon 5' at one terminus and a free hydroxyl (–OH) group on carbon 3' at the opposite terminus. Inside a duplex, the two partner strands run in opposite orientations (5' → 3' paired against 3' ← 5'), which is geometrically required for complementary hydrogen bonds between bases to align properly. Because DNA and RNA polymerases can catalyse phosphodiester bond formation only onto an exposed 3'-OH group, synthesis proceeds strictly in the 5' → 3' direction.",
        markScheme: [
          {
            point: "Each strand has a free phosphate at its 5' carbon end and a free hydroxyl (–OH) group at its 3' carbon end.",
            keywords: ["phosphate", "hydroxyl"],
          },
          {
            point: "Opposite strand orientations (5'→3' aligned against 3'←5') are required geometrically for complementary H-bonds to align.",
            keywords: ["opposite", "align"],
          },
          {
            point: "Polymerases add nucleotides exclusively onto a free 3'-OH group, forcing synthesis strictly 5' → 3'.",
            keywords: ["3'-oh", "strictly"],
          },
        ],
        commonError:
          "Thinking both strands of a DNA helix run parallel in the same 5'→3' direction, or forgetting to reverse the letter sequence when writing a complementary strand 5'→3'.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-structure-microscopy",
        marks: 4,
        question:
          "Explain how **cell differentiation** produces specialized cell types from a single zygote, and explain **three** selective advantages that account for the repeated independent evolution of **multicellularity** across eukaryotes.",
        hints: [
          "Emphasize that somatic cells retain the identical genome while switching different gene subsets on or off.",
          "Name chemical gradients and regulatory transcription factors.",
          "Identify three evolutionary benefits: division of labour, larger predator-evading body size, and longer organismal lifespan.",
        ],
        modelAnswer:
          "All somatic cells derived from a zygote inherit the identical nuclear genome, yet develop specialized forms through differential gene expression: positional chemical gradients and transcription factors activate specific gene subsets while silencing others. Multicellularity evolved independently across animals, land plants, fungi, and red, brown, and green algae because it unlocked major adaptive gains. First, tissue specialization allows efficient division of labour among organs. Second, larger overall body size protects organisms from engulfment by microscopic unicellular predators. Third, organisms achieve longer lifespans because damaged or dying cells are continuously replaced without ending the individual's life.",
        markScheme: [
          {
            point: "Somatic cells share the identical genome but express different gene subsets via chemical gradients and transcription factors (differential gene expression).",
            keywords: ["differential gene expression", "transcription factors"],
          },
          {
            point: "Division of labour among specialized cell types and tissues increases functional efficiency.",
            keywords: ["division of labour"],
          },
          {
            point: "Larger body size helps organisms escape predation by microscopic unicells.",
            keywords: ["larger", "predator"],
          },
          {
            point: "Longer organismal lifespan because worn or damaged individual cells can be replaced.",
            keywords: ["lifespan", "replaced"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of differentiation or multicellularity advantages." },
          { band: "1–2", marks: [1, 2], descriptor: "States cells specialize or names 1–2 multicellular advantages without linking to differential gene expression." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains identical genome + differential gene expression via transcription factors, and details division of labour, predator-evading size, and extended lifespan." },
        ],
        commonError:
          "Claiming that cells differentiate by deleting unused genes permanently from their chromosomes instead of switching genes on or off.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Justify",
        guideRef: "cell-structure-microscopy",
        marks: 4,
        question:
          "Justify why evolutionary biologists conclude that **mitochondria** entered eukaryotic lineages earlier than **chloroplasts**, and explain how **phylogenetic sequence homology** and **antibiotic sensitivity** strengthen endosymbiotic theory.",
        hints: [
          "Compare the distribution of mitochondria (almost universal in eukaryotes) versus chloroplasts (restricted to photosynthetic algae and plants).",
          "Name the specific bacterial relatives of mitochondria (α-proteobacteria) and chloroplasts (cyanobacteria).",
          "Explain why bacterial protein-synthesis inhibitors such as chloramphenicol inhibit organelle translation.",
        ],
        modelAnswer:
          "Virtually all eukaryotes — including animals, fungi, plants, and protists — possess mitochondria or mitochondrial remnants, whereas chloroplasts appear exclusively in photosynthetic algal and plant clades; this distribution shows aerobic bacterial engulfment occurred earlier in the common eukaryotic ancestor, followed later by cyanobacterial acquisition in one photosynthetic lineage. Molecular phylogenetics reinforces this sequence because mitochondrial DNA and rRNA cluster closely with free-living α-proteobacteria, while chloroplast DNA and rRNA cluster with cyanobacteria. Additionally, bacteria-targeting antibiotics such as chloramphenicol inhibit protein translation inside both organelles because they retain prokaryotic 70S ribosomes rather than host 80S ribosomes.",
        markScheme: [
          {
            point: "Almost all eukaryotes possess mitochondria whereas only photosynthetic lineages possess chloroplasts, indicating earlier acquisition of mitochondria.",
            keywords: ["almost all", "virtually all", "photosynthetic"],
          },
          {
            point: "Mitochondrial DNA/rRNA shows closest sequence homology to α-proteobacteria.",
            keywords: ["proteobacteria"],
          },
          {
            point: "Chloroplast DNA/rRNA shows closest sequence homology to photosynthetic cyanobacteria.",
            keywords: ["cyanobacteria"],
          },
          {
            point: "Organelle translation is inhibited by bacteria-targeting antibiotics (e.g. chloramphenicol) because they retain prokaryotic 70S ribosomes.",
            keywords: ["chloramphenicol", "70s"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid evolutionary timing justification or molecular evidence." },
          { band: "1–2", marks: [1, 2], descriptor: "States mitochondria evolved first or notes bacterial DNA vaguely without naming bacterial clades or 70S antibiotic evidence." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates eukaryotic distribution logic with α-proteobacterial and cyanobacterial homology plus 70S chloramphenicol sensitivity." },
        ],
        commonError:
          "Writing simply 'mitochondria have DNA' without naming α-proteobacteria/cyanobacteria homology or explaining why 70S ribosomes respond to bacterial antibiotics.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "origins-of-cells-hl",
        marks: 4,
        question:
          "Explain how **hot mineral clay surfaces** (such as montmorillonite) and **amphipathic fatty acids** could have bridged the transition from simple prebiotic monomers to early self-contained **protocells**.",
        hints: [
          "Explain why condensation polymerization is difficult in dilute bulk ocean water and how clay surfaces overcome this.",
          "Describe both chemical ends of an amphipathic fatty acid (hydrophilic head + hydrophobic tail).",
          "Explain spontaneous bilayer vesicle self-assembly and the biochemical advantages of compartmentalization.",
        ],
        modelAnswer:
          "In open prebiotic oceans, dilute monomers resist condensation because abundant water favours hydrolysis; hot mineral clay surfaces like montmorillonite adsorb and concentrate organic monomers closely together while excluding water, catalysing polymer assembly. Meanwhile, amphipathic fatty acids possess a polar hydrophilic carboxyl head attracted to water and a non-polar hydrophobic hydrocarbon tail excluded from water. Dispersed in aqueous solution, these molecules coalesce spontaneously into enclosed bilayer vesicles. Compartmentalization maintains a distinct internal chemical environment separated from external seawater, concentrates reactants for faster reactions, and enables selective vesicle growth and division.",
        markScheme: [
          {
            point: "Mineral clay surfaces concentrate dilute monomers and exclude water, favouring condensation into polymers.",
            keywords: ["concentrate", "condensation", "polymers"],
          },
          {
            point: "Amphipathic fatty acids pair a hydrophilic carboxyl head with a hydrophobic hydrocarbon tail.",
            keywords: ["hydrophilic", "hydrophobic"],
          },
          {
            point: "They spontaneously self-assemble in water into enclosed bilayer vesicles.",
            keywords: ["bilayer", "vesicles"],
          },
          {
            point: "Compartmentalization preserves distinct internal chemistry, concentrates reactants, and permits growth and division.",
            keywords: ["compartmentalization", "internal", "reactants"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of mineral catalysis or fatty-acid vesicles." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions clay surfaces or lipid bubbles without explaining condensation chemistry or amphipathic structure." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly links clay-assisted condensation polymerization with amphipathic bilayer self-assembly and internal reactant concentration." },
        ],
        commonError:
          "Assuming early protocells immediately formed complex modern eukaryotic phospholipid membranes with protein channels instead of simple self-assembling fatty-acid bilayers.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "origins-of-cells-hl",
        marks: 4,
        question:
          "Outline **three** independent lines of geological, isotopic, or molecular evidence used to estimate when early life and **LUCA** lived on Earth, and clarify why **LUCA** was not the very first protocell.",
        hints: [
          "Include fossilized microbial mats (~3.5 Ga), biological carbon-isotope fractionation (~3.7–4.1 Ga), and mutation-rate molecular clocks (~3.8–4.2 Ga).",
          "Clarify what the word 'Last' in Last Universal Common Ancestor implies about earlier extinct lineages.",
        ],
        modelAnswer:
          "First, layered fossilized microbial mats called stromatolites built by ancient prokaryotes provide physical fossil evidence dating back ~3.5 billion years ago (Ga). Second, living carbon-fixing enzymes preferentially incorporate lighter ¹²C over heavier ¹³C, leaving ¹²C-enriched graphite inclusions in ancient sedimentary and zircon-hosted rocks by ~3.7–4.1 Ga. Third, molecular clocks tracking neutral mutation accumulation across conserved ribosomal RNA and core genes place LUCA around ~3.8–4.2 Ga. Crucially, LUCA was already a sophisticated cellular organism with DNA, ribosomes, ATP, and membranes — representing the most recent shared ancestor of surviving domains after rival earlier protocell lineages went extinct.",
        markScheme: [
          {
            point: "Fossilized stromatolites (layered prokaryotic microbial mats) date early cellular communities back to ~3.5 Ga.",
            keywords: ["stromatolites", "3.5"],
          },
          {
            point: "Enrichment of lighter ¹²C over ¹³C in ancient graphite (~3.7–4.1 Ga) reflects preferential biological carbon fixation.",
            keywords: ["12c", "13c", "graphite"],
          },
          {
            point: "Molecular clocks comparing mutations in conserved rRNA/core genes place LUCA around ~3.8–4.2 Ga.",
            keywords: ["molecular clocks", "3.8", "4.2"],
          },
          {
            point: "LUCA was already a complex cell (the last shared ancestor of surviving life), whereas earlier protocells and competing early lineages went extinct.",
            keywords: ["extinct", "surviving", "sophisticated"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid dating evidence or accurate definition of LUCA." },
          { band: "1–2", marks: [1, 2], descriptor: "Lists 1–2 dating methods without deep-time estimates or misunderstands LUCA as the first protocell." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately outlines stromatolites, ¹²C enrichment, and molecular clocks with realistic Ga ranges, and cleanly separates LUCA from earlier extinct protocells." },
        ],
        commonError:
          "Equating LUCA with the very first living cell formed directly from abiotic chemicals rather than the last shared ancestor of all surviving cellular domains.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "viruses-diversity-hl",
        marks: 5,
        question:
          "Compare and contrast the structural features and intracellular replication strategies of **SARS-CoV-2** and **HIV**.",
        hints: [
          "State shared traits first (enveloped +ssRNA viruses, protein capsids, surface glycoproteins, obligate intracellular parasites).",
          "Contrast genome copy number/size (~30 kb single +ssRNA vs diploid two copies of ~9.7 kb +ssRNA in conical capsid).",
          "Contrast surface proteins (spike vs gp120/gp41), key viral enzymes (RdRp vs reverse transcriptase), and chromosomal integration (none vs provirus via integrase).",
        ],
        modelAnswer:
          "Both pathogens are small, enveloped positive-sense +ssRNA viruses wrapped in host-derived phospholipid bilayers with surface glycoproteins, protective protein capsids, and complete dependence on host ribosomes and ATP. Structurally, however, SARS-CoV-2 carries a single ~30 kb +ssRNA strand, whereas HIV is diploid, housing two ~9.7 kb +ssRNA copies inside a conical capsid. For cell entry, SARS-CoV-2 spike (S) glycoproteins bind host ACE2 receptors, whereas HIV gp120/gp41 glycoproteins target CD4⁺ helper T-cells. Inside the cytoplasm, SARS-CoV-2 +ssRNA acts directly as mRNA and replicates via viral RNA-dependent RNA polymerase without entering the chromosome. In contrast, HIV uses reverse transcriptase to synthesize viral cDNA from RNA and integrase to insert that viral DNA permanently into the host nuclear chromosome as a provirus.",
        markScheme: [
          {
            point: "Similarity: both are enveloped +ssRNA obligate intracellular parasites with host-derived phospholipid bilayers, surface glycoproteins, and protein capsids.",
            keywords: ["enveloped", "phospholipid", "capsids"],
          },
          {
            point: "Genome: one +ssRNA molecule in SARS-CoV-2 vs two copies of +ssRNA (inside a conical capsid) in HIV. Lengths are not needed.",
            keywords: ["two copies","two ~9.7 kb","30 kb","diploid","conical"],
          },
          {
            point: "Surface proteins: spike (S) glycoproteins on SARS-CoV-2 vs gp120/gp41 on HIV. (Also accept the receptors they bind: ACE2 vs CD4.)",
            keywords: ["spike","ace2","gp120","cd4"],
          },
          {
            point: "Replication enzyme: SARS-CoV-2 translates +ssRNA directly and replicates via RNA-dependent RNA polymerase, whereas HIV uses reverse transcriptase to make cDNA.",
            keywords: ["rna-dependent rna polymerase", "reverse transcriptase", "cdna"],
          },
          {
            point: "Integration: HIV integrase inserts viral DNA into the host chromosome as a provirus, whereas SARS-CoV-2 does not integrate into host DNA.",
            keywords: ["integrase", "provirus"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate structural or replicative comparison of SARS-CoV-2 and HIV." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies both as RNA viruses or names one receptor/enzyme with major omissions." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately compares envelopes and +ssRNA genomes, and contrasts surface proteins (spike vs gp120/gp41) and RdRp vs reverse transcriptase." },
          { band: "5", marks: [5, 5], descriptor: "Complete comparison covering shared traits, one genome copy vs two in a conical capsid, surface proteins, RdRp vs reverse transcriptase, and integration as a provirus in HIV only." },
        ],
        commonError:
          "Confusing coronaviruses with retroviruses by claiming SARS-CoV-2 uses reverse transcriptase or integrates into the human chromosome.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "viruses-diversity-hl",
        marks: 4,
        question:
          "Explain how **lysogenic dormancy** can confer a selective advantage to **bacteriophage lambda (λ)** infecting *Escherichia coli*, and explain the molecular trigger that switches the virus into **lytic** replication.",
        hints: [
          "Describe phage integrase inserting viral dsDNA into the bacterial chromosome as a dormant prophage.",
          "Name the regulatory protein silencing lytic genes so the bacterium survives.",
          "Explain vertical copying via bacterial binary fission when fresh uninfected hosts are scarce, followed by stress-induced repressor breakdown and excision.",
        ],
        modelAnswer:
          "Following injection of viral dsDNA, phage integrase inserts the viral genome into the *E. coli* chromosome to form a dormant prophage. A phage repressor protein actively silences lytic genes so the host bacterium survives instead of bursting immediately. As the bacterium thrives and divides by binary fission, the prophage is copied vertically into every daughter cell, multiplying viral genomes safely when free uninfected host bacteria are scarce. Whenever the host experiences severe stress such as UV or chemical DNA damage, the repressor degrades, causing the prophage to excise from the host chromosome and enter lytic biosynthesis and lysis to escape a dying cell.",
        markScheme: [
          {
            point: "Phage integrase inserts viral dsDNA into the host bacterial chromosome as a dormant prophage.",
            keywords: ["integrase", "prophage"],
          },
          {
            point: "A phage repressor protein silences lytic genes so the host cell survives.",
            keywords: ["repressor", "silences"],
          },
          {
            point: "Host binary fission copies the prophage vertically into all daughter cells, propagating the virus when new hosts are scarce.",
            keywords: ["binary fission", "vertically", "scarce"],
          },
          {
            point: "Host stress (e.g. UV or chemical DNA damage) breaks down the repressor, inducing prophage excision into lytic replication.",
            keywords: ["stress", "excise", "degrades"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid explanation of lysogeny or switching trigger." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes viral DNA stays dormant inside bacteria without explaining the repressor protein, selective advantage, or excision." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains prophage integration, repressor silencing, vertical propagation via binary fission, and stress-induced excision." },
        ],
        commonError:
          "Treating lysogeny as a failed lytic infection rather than an adaptive repressor-regulated strategy for vertical inheritance.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "viruses-diversity-hl",
        marks: 4,
        question:
          "Distinguish among the **progressive (escape)**, **regressive (reduction)**, and **virus-first** hypotheses of viral origins, and explain why genomic evidence favours **multiple convergent origins** rather than a single ancestral virus.",
        hints: [
          "Link progressive (escape) to mobile genetic elements (transposons/retrotransposons), regressive (reduction) to giant DNA viruses losing cellular machinery, and virus-first to pre-cellular replicators before LUCA.",
          "Contrast viral genetic diversity (no single shared gene across all families) with universal rRNA linking cellular life to LUCA.",
        ],
        modelAnswer:
          "The progressive (escape) hypothesis proposes that small RNA viruses and retroviruses evolved from mobile cellular elements (transposons or retrotransposons) that acquired capsid genes and escaped cells. By contrast, the regressive (reduction) hypothesis suggests giant DNA viruses such as Mimivirus and Pandoravirus arose via extreme reductive loss of ribosomes and metabolism from ancestral cellular parasites. The virus-first hypothesis proposes that some ancient viral lineages originated before LUCA as pre-cellular self-replicating nucleic acids co-evolving alongside protocells. Because no single universal gene is shared across all viral families — and viruses span radically diverse dsDNA, ssDNA, dsRNA, +ssRNA, −ssRNA, and retroviral genomes — biologists conclude different viral families originated independently via multiple pathways rather than descending from one universal proto-virus.",
        markScheme: [
          {
            point: "Progressive (escape): mobile cellular genetic elements (transposons/retrotransposons) acquired protein coats and escaped cells.",
            keywords: ["transposons", "mobile", "escaped"],
          },
          {
            point: "Regressive (reduction): giant DNA viruses (e.g. Mimivirus/Pandoravirus) lost ribosomes and metabolism from cellular parasites.",
            keywords: ["mimivirus", "pandoravirus", "reductive", "parasites"],
          },
          {
            point: "Virus-first: ancient pre-cellular self-replicating nucleic acid elements co-evolved alongside protocells before LUCA.",
            keywords: ["pre-cellular", "protocells", "before luca"],
          },
          {
            point: "No single universal gene is conserved across all viral families (unlike cellular rRNA), supporting multiple independent origins.",
            keywords: ["no single universal gene", "no single", "independent"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate distinction among viral-origin hypotheses." },
          { band: "1–2", marks: [1, 2], descriptor: "Accurately outlines 1–2 hypotheses without linking to lack of a universal viral gene." },
          { band: "3–4", marks: [3, 4], descriptor: "Cleanly distinguishes escape (transposons), reduction (giant DNA viruses), and virus-first (pre-LUCA), and ties them to absence of any universal viral gene." },
        ],
        commonError:
          "Assuming all viruses descend from one single ancestral 'proto-virus' analogous to LUCA in Bacteria, Archaea, and Eukarya.",
      },
      {
        id: "a1-a2-unity-molecules-cells-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "viruses-diversity-hl",
        marks: 6,
        question:
          "Suppose a patient with a low **HIV** viral load produces {{1.0 * 10^8}} new virions per day, and that resistance to any single antiretroviral drug arises by point mutation with probability {{1.0 * 10^(-5)}} per replication cycle. Calculate the expected daily number of resistant virions under (a) **single-drug therapy** and (b) **triple-drug combination therapy (HAART)** blocking three independent viral enzymes, explain the **molecular cause** of HIV's rapid mutation rate, and justify why triple therapy suppresses clinical drug resistance.",
        hints: [
          "For (a), multiply daily virion output (1.0 × 10⁸) by the single-drug mutation probability (1.0 × 10⁻⁵).",
          "For (b), multiply the three independent probabilities first: (10⁻⁵)³ = 10⁻¹⁵, then multiply by 1.0 × 10⁸.",
          "Link HIV's high error rate to reverse transcriptase lacking 3' → 5' proofreading and explain why targeting three distinct enzymes simultaneously prevents escape.",
        ],
        modelAnswer:
          "Under single-drug therapy, multiplying daily virions by per-replication resistance probability gives 1.0 × 10⁸ × 1.0 × 10⁻⁵ = 1000 (1.0 × 10³) drug-resistant virions emerging every single day. Under triple-drug therapy targeting three independent viral enzymes, a single virion must simultaneously acquire three specific resistance mutations, lowering the combined probability per cycle to (1.0 × 10⁻⁵)³ = 1.0 × 10⁻¹⁵. Multiplying by daily replication gives 1.0 × 10⁸ × 1.0 × 10⁻¹⁵ = 1.0 × 10⁻⁷ triple-resistant virions per day — vanishingly close to zero. HIV mutates so rapidly because viral reverse transcriptase lacks 3' → 5' exonuclease proofreading, generating roughly one error every 1–3 replication cycles across its ~9.7 kb genome. Combined with huge daily population sizes and short generation times, monotherapy virtually guarantees swift evolution of resistant swarms. By blocking three distinct viral enzymes simultaneously (such as reverse transcriptase, integrase, and protease), combination HAART makes simultaneous escape mathematically improbable and suppresses viral evolution.",
        markScheme: [
          {
            point: "Single-drug expected resistant virions/day = (1.0 × 10⁸) × (1.0 × 10⁻⁵) = 1000 (1.0 × 10³).",
            keywords: ["1000", "10^3", "10³"],
          },
          {
            point: "Combined triple-drug probability per replication = (1.0 × 10⁻⁵)³ = 1.0 × 10⁻¹⁵.",
            keywords: ["10^-15", "10^(-15)", "10⁻¹⁵"],
          },
          {
            point: "Triple-drug expected resistant virions/day = (1.0 × 10⁸) × (1.0 × 10⁻¹⁵) = 1.0 × 10⁻⁷.",
            keywords: ["10^-7", "10^(-7)", "10⁻⁷"],
          },
          {
            point: "Reverse transcriptase lacks 3' → 5' exonuclease proofreading, causing ~1 error every 1–3 cycles across HIV's ~9.7 kb genome.",
            keywords: ["reverse transcriptase", "proofreading"],
          },
          {
            point: "Huge viral population size and short replication cycles guarantee rapid escape mutants under monotherapy.",
            keywords: ["monotherapy", "population", "short"],
          },
          {
            point: "HAART simultaneously blocks three distinct viral enzymes (e.g. reverse transcriptase, integrase, protease), reducing simultaneous escape probability toward zero.",
            keywords: ["integrase", "protease", "simultaneously"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect calculations and no valid molecular explanation of HIV mutation or HAART." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes single-drug mutants correctly OR briefly notes high HIV mutation rate without multiplication rule." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly computes both single- and triple-drug probabilities (or explains lack of proofreading and multi-enzyme targeting cleanly)." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete quantitative analysis (1000/day vs 10⁻¹⁵ and 10⁻⁷/day) integrated with lack of RT proofreading, huge daily replication, and multi-enzyme HAART rationale." },
        ],
        commonError:
          "Adding individual drug-resistance probabilities (3 × 10⁻⁵) instead of multiplying independent probabilities ((10⁻⁵)³ = 10⁻¹⁵) under triple therapy.",
      },
    ],
  },
];
