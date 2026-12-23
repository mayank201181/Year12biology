import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: SL CORE — ENZYMES, RESPIRATION, PHOTOSYNTHESIS & NEURONS
  // answerIndex: [2, 0, 3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 2, 0, 3] (4,3,4,4)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m1",
    title: "MCQ Set 1 · Core Enzymes, Bioenergetics & Neurons [SL/HL]",
    level: "SL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question: "Which statement accurately describes how a globular enzyme accelerates a biochemical reaction?",
        options: [
          "It supplies extra thermal kinetic energy to push reactants over the barrier",
          "It shifts the equilibrium position to make the net free-energy change larger",
          "It lowers the activation energy required to form the unstable transition state",
          "It is permanently consumed as a reactant during condensation or hydrolysis",
        ],
        answerIndex: 2,
        explanation:
          "Enzymes bind substrates at their active site and stabilise the transition state, lowering activation energy (Ea) so more collisions succeed at body temperature. They do not supply heat, alter ΔG, or get consumed in the reaction.",
        hints: [
          "Compare the uncatalysed and catalysed curves on a free-energy reaction profile.",
          "Both curves start and finish at the exact same energy levels, so only the peak height changes.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        question: "What distinguishes the induced-fit model of enzyme catalysis from the older lock-and-key model?",
        options: [
          "Initial substrate binding causes a slight conformational change in the active site",
          "The active site accepts virtually any macromolecule regardless of 3D shape",
          "Peptide bonds in the enzyme backbone hydrolyse temporarily during substrate entry",
          "Only catabolic enzymes alter their shape while anabolic enzymes stay rigid",
        ],
        answerIndex: 0,
        explanation:
          "In the induced-fit model, initial binding triggers a subtle conformational shift in both the enzyme's active site and the substrate, straining target bonds to lower Ea. Enzymes remain highly specific and never break their own peptide bonds.",
        hints: [
          "Think about how a flexible glove adapts to a hand compared with a rigid metal keyhole.",
          "Does the enzyme change primary covalent structure, or subtle 3D conformation?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "In an enzyme assay at 37 °C, salivary amylase hydrolyses 28.0 mg of starch in the first 40 seconds. What is the initial rate of starch hydrolysis in {{mg min^(-1)}}?",
        options: [
          "18.7 mg min⁻¹",
          "28.0 mg min⁻¹",
          "36.0 mg min⁻¹",
          "42.0 mg min⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Convert 40 seconds into minutes: 40 / 60 = 2/3 min. Divide mass hydrolysed by time in minutes: 28.0 ÷ (2/3) = 28.0 × 1.5 = 42.0 mg min⁻¹. Dividing 28.0 by 1.5 instead gives the common reciprocal slip of 18.7 mg min⁻¹.",
        hints: [
          "First convert 40 s into a fraction of a minute.",
          "Divide 28.0 mg by (40 / 60) min.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question: "Why does enzyme reaction rate fall sharply when temperature rises well above the enzyme's optimum?",
        options: [
          "Covalent peptide bonds between adjacent amino acids snap due to heat energy",
          "Non-covalent bonds stabilising tertiary structure break, distorting the active site",
          "Substrate molecules lose kinetic energy and stop colliding with enzyme active sites",
          "The enzyme irreversibly converts into a competitive inhibitor blocking its own site",
        ],
        answerIndex: 1,
        explanation:
          "Excess thermal vibration disrupts weak hydrogen bonds, ionic interactions, and hydrophobic interactions maintaining 3D tertiary structure, denaturing the active site. Covalent peptide bonds in the primary structure remain intact at physiological denaturation temperatures.",
        hints: [
          "Distinguish primary structure (peptide bonds) from tertiary structure (hydrogen, ionic, hydrophobic bonds).",
          "At high temperatures, kinetic energy actually increases — what breaks instead?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "enzymes-metabolism",
        question: "What is a major industrial advantage of using immobilized lactase beads to produce lactose-free milk?",
        options: [
          "The enzyme beads can be recovered easily, reused, and kept out of the final milk",
          "Immobilization removes the enzyme's need for any optimum pH or temperature range",
          "Alginate beads convert lactose directly into sucrose without releasing galactose",
          "Immobilized enzymes permanently increase the free-energy yield of hydrolysis",
        ],
        answerIndex: 0,
        explanation:
          "Immobilizing lactase in inert calcium alginate beads lets milk flow continuously over the catalyst so the enzyme is neither lost nor left contaminating the product, and can be reused across batches.",
        hints: [
          "Think about separating soluble enzyme from liquid milk after processing.",
          "Immobilization improves practical handling and stability, not thermodynamics.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question: "How do the end products of anaerobic respiration differ between human skeletal muscle cells and yeast cells?",
        options: [
          "Muscle cells produce ethanol plus carbon dioxide while yeast produces lactate only",
          "Muscle cells produce carbon dioxide plus water while yeast produces lactate only",
          "Muscle cells produce lactate without carbon dioxide while yeast produces ethanol plus carbon dioxide",
          "Muscle cells produce pyruvate plus oxygen while yeast produces ethanol without carbon dioxide",
        ],
        answerIndex: 2,
        explanation:
          "Human muscle cells reduce pyruvate to lactate (3C → 3C, releasing zero CO₂), whereas yeast decarboxylates pyruvate into ethanal and reduces it to ethanol (2C) plus CO₂ (1C). Both pathways yield 2 net ATP per glucose.",
        hints: [
          "Count the carbons in pyruvate (3C), lactate (3C), and ethanol (2C).",
          "Where does the missing carbon go when yeast turns 3C pyruvate into 2C ethanol?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During thin-layer chromatography of a leaf extract, the solvent front moves 9.0 cm from the origin and chlorophyll a moves 5.4 cm. What is the {{R_f}} value of chlorophyll a?",
        options: [
          "0.40",
          "0.60",
          "1.67",
          "3.60",
        ],
        answerIndex: 1,
        explanation:
          "The retention factor is Rf = (distance travelled by pigment) ÷ (distance travelled by solvent front) = 5.4 / 9.0 = 0.60. Dividing solvent distance by pigment distance gives the impossible value 1.67 (Rf must always be less than 1).",
        hints: [
          "Remember that Rf is always a dimensionless ratio between 0 and 1.",
          "Divide the pigment distance (5.4 cm) by the solvent front distance (9.0 cm).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "In a closed respirometer containing germinating mung-bean seeds, why is a pellet of potassium hydroxide (KOH) placed inside the sealed chamber?",
        options: [
          "To supply extra oxygen gas so the germinating seeds respire aerobically",
          "To absorb water vapour produced during transpiration of the seedlings",
          "To neutralise lactic acid secreted into the chamber during anaerobic bursts",
          "To absorb respired carbon dioxide so net volume decrease equals oxygen uptake",
        ],
        answerIndex: 3,
        explanation:
          "During aerobic respiration of carbohydrates, 6 O₂ are consumed for every 6 CO₂ released — giving zero net gas volume change unless CO₂ is removed. KOH absorbs all CO₂ so the manometer shift directly measures O₂ consumption.",
        hints: [
          "Look at the balanced aerobic respiration equation: compare moles of O₂ taken in and CO₂ given out.",
          "Without a CO₂ absorber, would the total gas volume change at all?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "A plant's rate of photosynthesis increases linearly with rising light intensity at first, then levels off into a flat plateau despite further increases in light. What explains the plateau region?",
        options: [
          "Another factor such as carbon dioxide concentration or temperature has become limiting",
          "Chlorophyll molecules reflect all incoming blue and red photons above saturation",
          "Stomata close automatically whenever light intensity exceeds the compensation point",
          "Cellular respiration stops completely once chloroplasts reach full photon absorption",
        ],
        answerIndex: 0,
        explanation:
          "Along the rising slope, light intensity is the limiting factor. Once the curve flattens, raising light no longer increases the rate because another requirement — typically CO₂ supply or temperature-controlled enzyme kinetics — now limits photosynthesis.",
        hints: [
          "Recall Blackman's law of limiting factors on a rate vs factor graph.",
          "If increasing the x-axis variable no longer raises y, can the x-axis variable still be limiting?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question: "How do the absorption spectrum of chlorophyll and the action spectrum of photosynthesis compare across visible light?",
        options: [
          "Both peak strongly in the green region around 550 nm and drop to zero in red light",
          "Absorption peaks in blue and red light whereas the action spectrum stays flat across all colours",
          "Both peak in blue and red wavelengths with a trough in green, though accessory pigments broaden the action spectrum",
          "Absorption occurs only in ultraviolet light whereas the action spectrum peaks solely in orange light",
        ],
        answerIndex: 2,
        explanation:
          "Chlorophyll a and b absorb strongly in blue (~430–450 nm) and red (~650–680 nm) and reflect green (~550 nm), closely matching the peaks and trough of the action spectrum. Accessory pigments (carotenes, xanthophylls) harvest additional blue-green wavelengths.",
        hints: [
          "Why do healthy leaves look green to human eyes?",
          "Compare the wavelengths absorbed by pigments with the wavelengths that drive O₂ production.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question: "Which combination of membrane transport processes maintains a neuron's resting potential of approximately −70 mV?",
        options: [
          "Active pumping of 3 K⁺ out and 2 Na⁺ in, combined with open Na⁺ leak channels",
          "Passive diffusion of Cl⁻ out of the axon, combined with closed K⁺ leak channels",
          "Active pumping of Ca²⁺ into synaptic vesicles, combined with open voltage-gated Na⁺ channels",
          "Active pumping of 3 Na⁺ out and 2 K⁺ in, combined with open K⁺ leak channels",
        ],
        answerIndex: 3,
        explanation:
          "The Na⁺/K⁺ ATPase actively exports 3 Na⁺ for every 2 K⁺ imported per ATP, while numerous open K⁺ leak channels let K⁺ diffuse outward down its gradient, leaving the cytoplasm roughly −70 mV relative to extracellular fluid.",
        hints: [
          "Remember the stoichiometry of the Na⁺/K⁺ pump: which ion moves out in groups of 3?",
          "At rest, the membrane is far more permeable to K⁺ than to Na⁺.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "An action potential propagates down a 1.5 m myelinated motor axon at a constant conduction velocity of {{75 m s^(-1)}}. How long does the impulse take to travel the full length of the axon?",
        options: [
          "5.0 ms",
          "20 ms",
          "50 ms",
          "112.5 ms",
        ],
        answerIndex: 1,
        explanation:
          "Time = distance ÷ speed = 1.5 m ÷ 75 m s⁻¹ = 0.020 s. Multiplying by 1000 converts seconds to milliseconds: 0.020 × 1000 = 20 ms.",
        hints: [
          "Use t = d / v with d = 1.5 m and v = 75 m s⁻¹.",
          "Convert your answer from seconds to milliseconds by multiplying by 1000.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question: "During an action potential, what ion movement directly causes the rapid repolarization phase from +30 mV back toward −70 mV?",
        options: [
          "Rapid influx of Na⁺ ions through open voltage-gated Na⁺ channels",
          "Active transport of 3 Na⁺ ions outward by the Na⁺/K⁺ ATPase pump",
          "Rapid efflux of K⁺ ions outward through open voltage-gated K⁺ channels",
          "Rapid influx of Ca²⁺ ions across the myelin sheath internodes",
        ],
        answerIndex: 2,
        explanation:
          "At +30 mV, voltage-gated Na⁺ channels inactivate and voltage-gated K⁺ channels open, allowing K⁺ ions to diffuse rapidly out of the axon down their electrochemical gradient — repolarizing the membrane.",
        hints: [
          "Think about which positive ion is concentrated INSIDE the axon and exits to make the inside negative again.",
          "Is repolarization driven by fast passive channels or the slower active pump?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "neural-signaling",
        question: "Why does myelination increase the conduction speed of an action potential along a mammalian axon?",
        options: [
          "Myelin insulates internodes so local currents jump rapidly between nodes of Ranvier",
          "Myelin secretes acetylcholine continuously along the entire axon plasma membrane",
          "Myelin widens the synaptic cleft so neurotransmitter diffuses at higher kinetic energy",
          "Myelin increases the amplitude of each action potential from +30 mV up to +120 mV",
        ],
        answerIndex: 0,
        explanation:
          "Lipid-rich Schwann cell myelin prevents transmembrane ion leakage along internodes, forcing depolarization to occur only at gaps (nodes of Ranvier) via fast saltatory conduction without altering spike amplitude.",
        hints: [
          "Recall the meaning of 'saltatory' (from Latin saltare, to leap).",
          "Where are voltage-gated Na⁺ channels concentrated along a myelinated axon?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question: "At a cholinergic synapse, what immediately triggers synaptic vesicles to fuse with the presynaptic membrane and release acetylcholine?",
        options: [
          "Binding of acetylcholinesterase to receptors on the presynaptic terminal",
          "Efflux of K⁺ ions from the postsynaptic dendrite across the synaptic cleft",
          "Direct electrical fusion of presynaptic and postsynaptic phospholipid bilayers",
          "Influx of Ca²⁺ ions through voltage-gated calcium channels in the presynaptic knob",
        ],
        answerIndex: 3,
        explanation:
          "Arrival of an action potential depolarizes the presynaptic terminal, opening voltage-gated Ca²⁺ channels. Ca²⁺ diffuses inward and triggers vesicle fusion (exocytosis), releasing ACh into the synaptic cleft.",
        hints: [
          "Which divalent cation links electrical arrival at the axon terminal to chemical exocytosis?",
          "Trace the exact event immediately between depolarization of the presynaptic knob and vesicle fusion.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "enzymes-metabolism",
        question:
          "A catalase solution is chilled from 37 °C down to 4 °C, slowing its reaction rate sharply, and is then gently warmed back to 37 °C. What happens to its catalytic activity upon rewarming?",
        options: [
          "Activity remains at zero because freezing temperatures permanently break tertiary hydrogen bonds",
          "Activity recovers to its normal 37 °C rate because low temperature only slowed molecular collisions",
          "Activity doubles permanently because cold exposure widens the globular active site cleft",
          "Activity stays low because chilling hydrolyses peptide bonds along the primary polypeptide chain",
        ],
        answerIndex: 1,
        explanation:
          "Cooling to 4 °C reduces kinetic energy and collision frequency reversibly without distorting the active site, so normal catalysis resumes upon warming to 37 °C. A common misconception is thinking cold temperatures denature or 'kill' enzymes in the same way excessive heat does.",
        hints: [
          "Does low temperature break the non-covalent bonds holding an enzyme's 3D shape, or simply reduce molecular speed?",
          "Contrast reversible kinetic slowing in the cold with irreversible thermal denaturation above the optimum.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "When gastric juice carries the stomach protease pepsin (optimum pH ≈ 2) into the alkaline small intestine (pH ≈ 8), pepsin stops digesting protein. What causes this loss of function?",
        options: [
          "Altered H⁺ concentration changes R-group ionization, disrupting ionic bonds and denaturing the active site",
          "Alkaline intestinal fluid removes all kinetic energy from peptide substrates so collisions stop",
          "Higher pH converts pepsin covalently into trypsin by hydrolysing its primary amino-acid sequence",
          "Hydroxide ions permanently consume the substrates before pepsin can lower the free-energy change",
        ],
        answerIndex: 0,
        explanation:
          "Shifting pepsin from pH 2 to pH 8 alters the charge (ionization) of acidic and basic amino-acid R-groups, breaking ionic and hydrogen bonds that maintain its 3D active site. Students often confuse tertiary denaturation with breaking covalent peptide bonds or slowing kinetic energy.",
        hints: [
          "How does a huge shift in H⁺ concentration affect charged amino-acid side chains (R-groups)?",
          "Which level of protein folding relies on ionic and hydrogen bonds between R-groups?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Which combination correctly describes the structure of adenosine triphosphate (ATP) and the reaction that supplies immediate free energy for cellular work?",
        options: [
          "Adenine, deoxyribose, and two phosphates; condensation with water builds an extra phosphate bond",
          "Adenine, glucose, and three phosphates; oxidation into carbon dioxide releases stored heat",
          "Adenine, ribose, and three phosphates; hydrolysis of the terminal phosphate bond forms ADP and Pᵢ",
          "Guanine, ribose, and three phosphates; hydrolysis of all three bonds produces free adenine directly",
        ],
        answerIndex: 2,
        explanation:
          "ATP consists of the base adenine, the pentose sugar ribose, and three phosphate groups; cleaving the terminal phosphate bond by hydrolysis (ATP + H₂O → ADP + Pᵢ) releases immediate usable energy. A frequent trap is confusing ribose with deoxyribose (found in DNA) or condensation with hydrolysis.",
        hints: [
          "Check the pentose sugar in ATP: is it ribose or deoxyribose?",
          "Does releasing energy from ATP break a phosphate bond by hydrolysis or build one by condensation?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Under dim morning light at a plant's light compensation point, a green leaf shows zero net uptake or release of carbon dioxide. What is occurring inside the leaf cells?",
        options: [
          "Both photosynthesis and cellular respiration have stopped completely due to insufficient photons",
          "Gross photosynthesis equals the rate of ongoing cellular respiration, balancing CO₂ use and release",
          "Chloroplasts have shut down while mitochondria absorb atmospheric CO₂ to synthesize glucose",
          "Stomata are impermeable to oxygen so respiration stops until midday light intensity rises",
        ],
        answerIndex: 1,
        explanation:
          "Because Net rate = Gross photosynthesis − Respiration, zero net gas exchange at the compensation point means CO₂ fixed by chloroplasts exactly matches CO₂ released by continuously respiring mitochondria. A classic misconception is assuming plant cells stop respiring during daylight.",
        hints: [
          "Recall the equation linking net gas exchange, gross photosynthesis, and cellular respiration.",
          "Do living plant cells ever pause cellular respiration while exposed to light?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why does a nerve impulse travel in only one direction across a chemical cholinergic synapse — strictly from the presynaptic terminal to the postsynaptic membrane?",
        options: [
          "Sodium ions can diffuse only downward with gravity from the axon knob into the dendrite",
          "Myelin sheaths coat the postsynaptic dendrite and block backward diffusion of acetylcholine",
          "Acetylcholinesterase is stored inside presynaptic vesicles and destroys reverse electrical currents",
          "Neurotransmitter vesicles exist only in the presynaptic knob and complementary receptors only on the postsynaptic membrane",
        ],
        answerIndex: 3,
        explanation:
          "Chemical synapses are structurally asymmetric: vesicles storing acetylcholine (and voltage-gated Ca²⁺ channels) reside solely in the presynaptic knob, whereas complementary ligand-gated Na⁺ receptors occur solely on the postsynaptic membrane. Students frequently confuse synaptic one-way polarity with the axonal refractory period.",
        hints: [
          "Compare the structures located on the presynaptic side versus the postsynaptic side of the cleft.",
          "Notice this question asks about the SYNAPSE itself, not unidirectional travel along the axon shaft.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 2: MIXED SL & HL — BIOENERGETICS, KINETICS, SIGNALING & SYNAPSES
  // answerIndex: [1, 3, 0, 2, 1, 0, 3, 2, 1, 3, 0, 1, 2, 3, 0] (4,4,3,4)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m2",
    title: "MCQ Set 2 · Kinetics, Respiration, Signaling & Synapses [SL/HL]",
    level: "SL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "enzymes-metabolism",
        question:
          "An enzyme-catalysed reaction is run with excess substrate at its optimum temperature and pH. If the researcher doubles the enzyme concentration while keeping all other conditions constant, what happens to the initial reaction rate?",
        options: [
          "It remains completely unchanged because substrate is already in excess",
          "It approximately doubles because twice as many active sites are available",
          "It drops by half because enzyme molecules competitively inhibit one another",
          "It falls to zero because excess enzyme lowers the optimum pH of the solution",
        ],
        answerIndex: 1,
        explanation:
          "When substrate is in excess (saturating [S]), active-site availability limits the rate. Doubling enzyme concentration doubles the number of active sites forming enzyme–substrate complexes per unit time, doubling initial rate.",
        hints: [
          "When [S] is saturating, what is the limiting factor?",
          "Twice as many enzymes with plenty of substrate means twice as many collisions at active sites.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        question: "How does a reversible competitive inhibitor affect {{V_max}} and apparent {{K_m}} on a Michaelis–Menten curve?",
        options: [
          "It lowers Vmax permanently while leaving apparent Km completely unchanged",
          "It lowers both Vmax and apparent Km by binding covalently to the allosteric site",
          "It raises Vmax above normal while lowering apparent Km at all substrate concentrations",
          "It leaves Vmax unchanged at high substrate concentrations while raising apparent Km",
        ],
        answerIndex: 3,
        explanation:
          "Because a competitive inhibitor competes with substrate for the active site, high [S] outcompetes it so Vmax is still reached; however, more substrate is needed to hit half-Vmax, so apparent Km increases.",
        hints: [
          "Ask what happens when substrate molecules hugely outnumber inhibitor molecules.",
          "Does the enzyme still reach the same maximum plateau, or a lower ceiling?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question:
          "In the bacterial pathway converting threonine to isoleucine, rising isoleucine levels slow down the first enzyme (threonine deaminase). What type of regulation is this?",
        options: [
          "End-product feedback inhibition via reversible allosteric non-competitive binding",
          "Irreversible mechanism-based inhibition via covalent active-site destruction",
          "Competitive inhibition where isoleucine mimics glucose at the active site",
          "Thermal denaturation triggered by heat released during amino-acid synthesis",
        ],
        answerIndex: 0,
        explanation:
          "Isoleucine binds reversibly to an allosteric site on threonine deaminase, altering the active site's conformation to throttle the pathway when isoleucine is abundant — classic end-product feedback inhibition.",
        hints: [
          "Does isoleucine bind the active site or a separate regulatory (allosteric) site on Enzyme 1?",
          "Must the pathway be able to switch back on when isoleucine levels fall?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question: "Why does the antibiotic penicillin kill dividing bacteria without harming human cells?",
        options: [
          "Penicillin competitively inhibits human ATP synthase only inside red blood cells",
          "Penicillin hydrolyses bacterial DNA polymerase while ignoring eukaryotic histones",
          "Penicillin irreversibly inhibits bacterial transpeptidase needed for peptidoglycan walls",
          "Penicillin blocks human voltage-gated Na⁺ channels while activating bacterial flagella",
        ],
        answerIndex: 2,
        explanation:
          "Penicillin is a mechanism-based irreversible inhibitor that covalently binds bacterial transpeptidase, blocking cross-linking in peptidoglycan cell walls so growing bacteria burst osmotically. Human cells have no peptidoglycan walls and do not have this transpeptidase.",
        hints: [
          "Which structural feature do bacteria possess that animal cells completely lack?",
          "Recall penicillin's target enzyme involved in cell-wall cross-linking.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "Without an inhibitor, an enzyme shows an initial rate of 40 μmol min⁻¹. After adding a fixed dose of inhibitor at the same substrate concentration, the rate drops to 14 μmol min⁻¹. What is the percentage inhibition?",
        options: [
          "35%",
          "65%",
          "26%",
          "74%",
        ],
        answerIndex: 1,
        explanation:
          "Percentage inhibition = ((v₀ − vᵢ) / v₀) × 100 = ((40 − 14) / 40) × 100 = (26 / 40) × 100 = 65%. Note that 35% is the remaining activity (14 / 40 × 100), not the percentage inhibited.",
        hints: [
          "Find the reduction in rate first: 40 − 14 = 26 μmol min⁻¹.",
          "Divide the reduction (26) by the original uninhibited rate (40), then multiply by 100.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "cell-respiration-photosynthesis",
        question: "Why do ecologists use Free-Air {{CO_2}} Enrichment (FACE) rings in open forests rather than relying solely on sealed greenhouse pots?",
        options: [
          "FACE tests elevated CO₂ under natural light, soil nutrients, rainfall, and root competition",
          "FACE eliminates cellular respiration completely so gross photosynthesis is measured directly",
          "FACE increases atmospheric oxygen concentration to 40% to accelerate RuBisCO fixation",
          "FACE prevents any insect herbivores or mycorrhizal fungi from interacting with tree roots",
        ],
        answerIndex: 0,
        explanation:
          "Open-air FACE rings expose intact field ecosystems to elevated CO₂ without artificial pot boundaries, greenhouse glass shading, or altered humidity, revealing whether water or nitrogen limits long-term carbon uptake.",
        hints: [
          "Think about what artificial walls and small pots distort in greenhouse experiments.",
          "What realistic abiotic and biotic variables remain intact in an open forest?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question: "During intense sprinting when oxygen delivery lags behind demand, why must muscle cells convert pyruvate into lactate rather than letting pyruvate accumulate?",
        options: [
          "Converting pyruvate to lactate directly generates 32 additional ATP inside mitochondria",
          "Lactate is required as the direct terminal electron acceptor of the inner membrane ETC",
          "Lactate immediately diffuses into chloroplasts to regenerate RuBP during exercise",
          "Reducing pyruvate to lactate oxidises NADH back to NAD⁺ so glycolysis can continue",
        ],
        answerIndex: 3,
        explanation:
          "Glycolysis requires a continuous supply of oxidised NAD⁺ to accept electrons from triose phosphate. Converting pyruvate to lactate regenerates NAD⁺ from NADH, keeping glycolysis producing 2 net ATP per glucose anaerobically.",
        hints: [
          "Which coenzyme gets reduced to NADH during glycolysis and would quickly run out without O₂?",
          "Does the pyruvate → lactate step make ATP itself, or enable glycolysis to keep running?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question: "What is the exact role of molecular oxygen ({{O_2}}) in aerobic cellular respiration?",
        options: [
          "It splits glucose into two triose phosphate molecules during glycolysis in the cytosol",
          "It binds directly to oxaloacetate in the Krebs cycle to release carbon dioxide",
          "It acts as the terminal electron acceptor at the end of the ETC, combining with H⁺ to form water",
          "It phosphorylates ADP directly into ATP without any involvement of ATP synthase",
        ],
        answerIndex: 2,
        explanation:
          "At complex IV of the inner mitochondrial membrane, O₂ accepts spent electrons from the electron transport chain and combines with matrix protons (½ O₂ + 2e⁻ + 2H⁺ → H₂O), keeping electron flow and proton pumping running.",
        hints: [
          "In which stage and compartment of aerobic respiration is O₂ actually consumed?",
          "What molecule is formed when O₂ accepts electrons and protons at the end of the ETC?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-respiration-photosynthesis",
        question: "During the light-dependent reactions of photosynthesis, what is the immediate purpose of photolysis of water at Photosystem II?",
        options: [
          "To fix atmospheric carbon dioxide directly into glycerate 3-phosphate in the stroma",
          "To supply replacement electrons to excited PSII chlorophyll while releasing H⁺ and O₂",
          "To hydrolyse ATP into ADP so protons can be actively pumped out of the thylakoid lumen",
          "To reduce RuBP directly into glucose without using the Calvin cycle enzymes",
        ],
        answerIndex: 1,
        explanation:
          "Photolysis splits water (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) in the thylakoid lumen, replacing electrons photo-excited out of PSII, adding to the luminal proton gradient, and releasing O₂ as a by-product.",
        hints: [
          "When light excites electrons out of Photosystem II, where do replacement electrons come from?",
          "Photolysis occurs in the thylakoid space — what gas is released as a by-product?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Inside the mitochondrial matrix, how many molecules of {{CO_2}} and NADH are produced in total by the link reaction and Krebs cycle combined from **one molecule of glucose**?",
        options: [
          "3 CO₂ and 4 NADH",
          "4 CO₂ and 6 NADH",
          "6 CO₂ and 10 NADH",
          "6 CO₂ and 8 NADH",
        ],
        answerIndex: 3,
        explanation:
          "One glucose yields 2 pyruvates entering the matrix. Link reaction (×2): 2 CO₂ + 2 NADH. Krebs cycle (×2): 4 CO₂ + 6 NADH. Combined mitochondrial matrix total = 6 CO₂ and 8 NADH (the remaining 2 NADH are made in cytosol glycolysis).",
        hints: [
          "Remember that 1 glucose produces TWO pyruvates, so double both the link reaction and the Krebs cycle.",
          "Do NOT include the 2 NADH produced in the cytosol during glycolysis — the question specifies inside the mitochondrial matrix.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "chemical-signaling-hl",
        question: "Why must polar hormones such as epinephrine and insulin bind transmembrane receptors rather than intracellular nuclear receptors?",
        options: [
          "Their hydrophilic structure prevents simple diffusion across the hydrophobic bilayer core",
          "They are larger than nuclear pores and therefore cannot bind regulatory DNA sequences",
          "Intracellular cytoplasm rapidly hydrolyses all hormones into fatty acids upon entry",
          "Transmembrane receptors are the only proteins in cells capable of binding ligands specifically",
        ],
        answerIndex: 0,
        explanation:
          "The non-polar hydrocarbon tails inside the phospholipid bilayer repel polar and charged molecules like epinephrine and polypeptide insulin, requiring transmembrane receptors to transduce signals across the membrane.",
        hints: [
          "Recall the chemical property of the core of a phospholipid bilayer.",
          "Which molecules cross membranes by simple diffusion: hydrophilic or hydrophobic?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "chemical-signaling-hl",
        question: "In the marine bacterium *Vibrio fischeri*, what directly triggers the population to switch on bioluminescence genes via quorum sensing?",
        options: [
          "Direct synaptic transmission of acetylcholine between adjacent bacterial flagella",
          "Accumulation of secreted autoinducer above a threshold at high bacterial cell density",
          "Depletion of dissolved oxygen below 1% inside the squid's digestive stomach",
          "Binding of steroid hormones released by deep-sea predators into the seawater",
        ],
        answerIndex: 1,
        explanation:
          "Each Vibrio fischeri cell secretes autoinducer. Only when population density is high does extracellular autoinducer rise above the threshold concentration at which enough diffuses into cells to bind intracellular LuxR receptors, and activate luciferase gene transcription.",
        hints: [
          "What does the word 'quorum' mean in a meeting — a minimum number of members present!",
          "How do bacteria 'count' how many neighbours are nearby?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question: "What prevents an action potential from travelling backward along an axon toward the cell body?",
        options: [
          "Acetylcholinesterase along the axon destroys sodium ions immediately behind the spike",
          "Myelin sheaths act as one-way mechanical valves blocking backward fluid diffusion",
          "Voltage-gated Na⁺ channels just behind the impulse remain inactivated during the refractory period",
          "The Na⁺/K⁺ pump reverses direction behind the impulse to force K⁺ back into the axon",
        ],
        answerIndex: 2,
        explanation:
          "Immediately after depolarizing, voltage-gated Na⁺ channels enter an inactivated state (refractory period) and cannot reopen even if local currents spread backward, guaranteeing strictly unidirectional propagation.",
        hints: [
          "Think about the state of voltage-gated Na⁺ channels right after peak depolarization.",
          "What is the name of the brief recovery window when that membrane patch cannot fire again?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "A neurotoxin specifically inhibits the enzyme acetylcholinesterase (AChE) inside a neuromuscular junction. What is the immediate effect on the postsynaptic muscle fibre?",
        options: [
          "Acetylcholine cannot be packaged into vesicles so the muscle becomes immediately flaccid",
          "Voltage-gated Ca²⁺ channels in the presynaptic knob stay permanently closed",
          "Postsynaptic Cl⁻ channels open continuously, hyperpolarizing the muscle to −95 mV",
          "Acetylcholine persists in the cleft, causing continuous Na⁺ influx and sustained contraction",
        ],
        answerIndex: 3,
        explanation:
          "Without AChE hydrolysing acetylcholine into acetate and choline, ACh remains bound to postsynaptic ligand-gated Na⁺ channels, producing continuous depolarization and spastic/tetanic muscle contraction.",
        hints: [
          "What is the normal job of acetylcholinesterase in the synaptic cleft?",
          "If ACh is never cleared, what stays open on the postsynaptic membrane?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question: "How does a local anaesthetic such as lidocaine prevent a patient from feeling pain during minor dental surgery?",
        options: [
          "It blocks voltage-gated Na⁺ channels in sensory axons so action potentials cannot propagate",
          "It destroys myelin sheaths around pain fibres permanently so impulses leak away",
          "It hydrolyses all neurotransmitters inside the cerebral cortex before pain is processed",
          "It opens postsynaptic Ca²⁺ channels continuously to exhaust cellular ATP reserves",
        ],
        answerIndex: 0,
        explanation:
          "Local anaesthetics bind and block voltage-gated Na⁺ channels in peripheral nociceptor axons, stopping depolarization so pain action potentials never reach the central nervous system.",
        hints: [
          "Which channel must open first for an axon to depolarize past −55 mV?",
          "Local anaesthetics act reversibly on peripheral sensory nerves, not by destroying myelin or brain tissue.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        question:
          "Which pairing correctly distinguishes a linear metabolic pathway from a cyclic metabolic pathway in eukaryotic cells?",
        options: [
          "Krebs cycle is linear because it breaks citrate into water; glycolysis is cyclic because it regenerates glucose",
          "Calvin cycle is linear because it exports triose phosphate; glycolysis is cyclic because it reuses pyruvate",
          "Glycolysis is linear converting glucose to pyruvate; the Krebs cycle is cyclic by regenerating oxaloacetate",
          "Link reaction is cyclic regenerating acetyl-CoA; the Calvin cycle is linear consuming RuBP permanently",
        ],
        answerIndex: 2,
        explanation:
          "In a linear pathway such as glycolysis, each intermediate feeds forward until the final product (pyruvate) exits, whereas in a cyclic pathway such as the Krebs cycle (or Calvin cycle), the final intermediate regenerates the starting acceptor molecule (oxaloacetate or RuBP). A common trap is confusing exported products like TP with a non-cyclic pathway.",
        hints: [
          "What defines a cyclic metabolic pathway chemically?",
          "Which acceptor molecule must be regenerated at the end of the Krebs cycle (4C) and Calvin cycle (5C)?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Molecular oxygen ({{O_2}}) is not a direct reactant in either the link reaction or the Krebs cycle, yet both pathways halt rapidly when a cell becomes completely anoxic. Why?",
        options: [
          "Without oxygen, pyruvate cannot diffuse out of the chloroplast stroma into the mitochondrial matrix",
          "Oxygen is required as an allosteric activator of hexokinase during cytosolic glycolysis",
          "Lack of oxygen immediately denatures oxaloacetate and citrate inside the inner mitochondrial membrane",
          "Without oxygen accepting terminal electrons, the ETC backs up and NADH cannot be re-oxidised to NAD⁺",
        ],
        answerIndex: 3,
        explanation:
          "Because O₂ is the terminal electron acceptor of the ETC, oxygen deprivation stalls electron transport, leaving reduced coenzymes (NADH and FADH₂) trapped in their reduced forms. Without regenerated NAD⁺ and FAD to accept electrons, oxidative steps in both the link reaction and Krebs cycle stop. Students often mistakenly assume O₂ reacts directly with acetyl-CoA in the Krebs cycle.",
        hints: [
          "Which oxidised coenzymes are required by both the link reaction and the Krebs cycle?",
          "Where are NADH and FADH₂ normally re-oxidised back to NAD⁺ and FAD?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Why do chloroplasts run cyclic photophosphorylation at Photosystem I alongside non-cyclic photophosphorylation during active photosynthesis?",
        options: [
          "Cyclic flow splits extra water molecules by photolysis to double oxygen release into the stroma",
          "Cyclic flow returns electrons from PSI to the ETC to produce extra ATP without making NADPH or O₂",
          "Cyclic flow reduces extra NADP⁺ into NADPH to replace electrons lost during Calvin cycle fixation",
          "Cyclic flow pumps H⁺ ions out of the thylakoid lumen into the cytosol to raise lumen pH above 8",
        ],
        answerIndex: 1,
        explanation:
          "Because synthesizing one glucose in the Calvin cycle demands 18 ATP but only 12 NADPH (a 3:2 ratio), cyclic photophosphorylation recycles photo-excited electrons from PSI back to the ETC to pump extra H⁺ and generate additional ATP without making NADPH or splitting water. A frequent trap is claiming cyclic photophosphorylation generates NADPH or releases O₂ (which only PSII photolysis does).",
        hints: [
          "Compare the ATP and NADPH requirements of the Calvin cycle per glucose: 18 ATP vs 12 NADPH.",
          "Does cyclic photophosphorylation involve Photosystem II or photolysis of water?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "chemical-signaling-hl",
        question:
          "Which sequence accurately describes how a hydrophobic steroid hormone such as testosterone or progesterone alters cellular activity in its target tissue?",
        options: [
          "Binds a plasma-membrane GPCR → activates adenylyl cyclase → synthesizes cAMP → activates kinases",
          "Binds a ligand-gated Na⁺ channel → opens central pore → rapidly depolarizes the cell to +30 mV",
          "Diffuses across the lipid bilayer → binds an intracellular receptor → acts as a transcription factor on DNA",
          "Binds a receptor tyrosine kinase → autophosphorylates → triggers exocytosis of GLUT4 vesicles",
        ],
        answerIndex: 2,
        explanation:
          "Non-polar steroid hormones (oestradiol, progesterone, testosterone) cross the phospholipid bilayer by simple diffusion, bind complementary intracellular receptors in the cytoplasm or nucleus, and bind DNA hormone-response elements as transcription factors to alter mRNA synthesis. Students frequently confuse steroid signaling with transmembrane GPCR or RTK pathways used by hydrophilic hormones.",
        hints: [
          "Can lipid-soluble steroid hormones cross the hydrophobic interior of the plasma membrane directly?",
          "Once the hormone–receptor complex reaches nuclear DNA, what molecular process does it regulate?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "When a fingertip presses firmly against a table rather than touching it lightly, how does a single sensory axon encode the stronger stimulus intensity?",
        options: [
          "By firing identical +30 mV action potentials at a higher frequency per second",
          "By increasing the peak amplitude of each action potential from +30 mV up to +90 mV",
          "By raising the resting potential permanently from −70 mV up to 0 mV along the axon",
          "By reversing the polarity of voltage-gated K⁺ channels so spikes travel backward",
        ],
        answerIndex: 0,
        explanation:
          "Under the all-or-nothing law, any suprathreshold stimulus produces action potentials of identical amplitude (~+30 mV); stronger stimuli are encoded by a higher firing frequency (impulses per second). A classic IB exam misconception is claiming stronger stimuli generate 'taller' action potential spikes.",
        hints: [
          "Recall the all-or-nothing law on an oscilloscope trace: does peak voltage change with stimulus strength?",
          "If every spike has the same height (+30 mV), what feature of a train of spikes can vary?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question:
          "Which cellular process is an example of anabolism rather than catabolism?",
        options: [
          "Condensation of glucose monomers into glycogen inside liver cells using ATP",
          "Hydrolysis of dietary starch into maltose by salivary amylase in the mouth",
          "Complete aerobic oxidation of glucose into carbon dioxide and water",
          "Digestion of dietary polypeptides into free amino acids by gastric proteases",
        ],
        answerIndex: 0,
        explanation:
          "Anabolism constructs larger macromolecules from smaller subunits via condensation reactions and requires an input of metabolic energy (such as ATP), as in glycogen synthesis from glucose. Hydrolysis of starch or proteins and oxidation of glucose are catabolic pathways that break complex substrates into smaller molecules while releasing energy.",
        hints: [
          "Contrast building larger polymers via condensation (anabolism) with breaking polymers down via hydrolysis or oxidation (catabolism).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "When sucrase catalyses the hydrolysis of sucrose at 37 °C, how does the enzyme alter the energy profile of the reaction compared with the uncatalysed reaction?",
        options: [
          "It raises the free energy of the sucrose reactant while leaving the transition state unchanged",
          "It lowers the free energy of the products so the reaction releases more net energy",
          "It lowers the activation energy barrier while leaving the overall free-energy change unchanged",
          "It transfers kinetic energy from ATP directly to sucrose molecules to break glycosidic bonds",
        ],
        answerIndex: 2,
        explanation:
          "Enzymes accelerate reactions by stabilising the unstable transition state inside the active site, lowering the activation energy (Ea) so a larger fraction of collisions succeed. They are not consumed and do not alter the energy levels of reactants or products, so the net free-energy change (ΔG) stays identical.",
        hints: [
          "Does a biological catalyst change the starting energy of reactants or the final energy of products?",
          "Identify which energy barrier between reactants and products decreases when an enzyme–substrate complex forms.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "Why does shifting an enzyme's environment far away from its optimum pH sharply decrease its catalytic rate?",
        options: [
          "Excess H⁺ or OH⁻ ions hydrolyse the covalent peptide bonds linking amino acids in the primary chain",
          "Altered H⁺ concentration changes the ionization of R-groups, disrupting ionic and hydrogen bonds in the active site",
          "Extreme pH removes substrate molecules from solution by precipitating all carbohydrates instantly",
          "Changing pH reduces the kinetic energy of substrate molecules so fewer collisions occur per second",
        ],
        answerIndex: 1,
        explanation:
          "Shifting pH alters protonation of acidic and basic amino-acid R-groups, changing electrostatic charges inside the polypeptide. This disrupts ionic and hydrogen bonds holding the 3D tertiary structure and active-site shape, impairing substrate binding or causing denaturation; covalent peptide bonds remain unbroken.",
        hints: [
          "Consider how H⁺ ions interact with charged amino-acid side chains (R-groups) in a globular protein.",
          "Remember that denaturation alters tertiary structure, not covalent primary peptide bonds.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "enzymes-metabolism",
        question:
          "At fixed enzyme concentration, temperature, and pH, the initial rate of an enzyme-catalysed reaction rises steeply at low substrate concentrations and then flattens into a horizontal plateau. What explains this plateau?",
        options: [
          "High substrate concentrations denature the globular enzyme and destroy its active site",
          "The enzyme is permanently consumed as products accumulate during the first few seconds",
          "Substrate molecules repel one another electrostatically so collisions with enzymes cease",
          "All available enzyme active sites are saturated with substrate, making enzyme concentration limiting",
        ],
        answerIndex: 3,
        explanation:
          "At high substrate concentration, every enzyme molecule is continuously engaged in an enzyme–substrate complex, so active sites are fully saturated and turnover cannot increase further unless more enzyme is added. High substrate concentration does not denature or consume the enzyme.",
        hints: [
          "Think about the proportion of unoccupied active sites at low versus very high substrate concentration.",
          "When every enzyme active site is already occupied, what factor limits the maximum rate?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q25",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "In a controlled assay at 35 °C, invertase hydrolyses **42.0 mmol** of sucrose during the first **35 seconds**. What is the initial reaction rate in {{mmol min^(-1)}}?",
        options: [
          "72.0 mmol min⁻¹",
          "24.5 mmol min⁻¹",
          "1.20 mmol min⁻¹",
          "84.0 mmol min⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Convert 35 s to minutes: 35 / 60 = 7/12 min. Divide substrate hydrolysed by time in minutes: 42.0 ÷ (35 / 60) = (42.0 × 60) / 35 = 72.0 mmol min⁻¹. Dividing 42.0 by 35 without converting seconds to minutes gives the rate per second (1.20 mmol s⁻¹), while multiplying by 35/60 instead of dividing yields 24.5.",
        hints: [
          "First find the rate per second (42.0 ÷ 35), or convert 35 seconds into a fraction of one minute.",
          "Multiply the per-second rate by 60 to express the initial rate per minute.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q26",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Which statement accurately explains why ATP functions effectively as the universal immediate energy currency inside living cells?",
        options: [
          "ATP is an insoluble lipid stored long-term in adipose tissue until starvation occurs",
          "ATP releases usable energy in a single hydrolysis step to ADP + Pᵢ and is rapidly regenerated by phosphorylation",
          "ATP transfers all 2800 kJ of glucose energy in a single bond cleavage without losing heat",
          "ATP diffuses across cell membranes freely between adjacent organs via the bloodstream",
        ],
        answerIndex: 1,
        explanation:
          "ATP is water-soluble, diffuses rapidly within the cell, releases manageable energy packets via single-step hydrolysis of its terminal phosphate bond (ATP + H₂O → ADP + Pᵢ), and is continuously recycled by phosphorylating ADP during cell respiration. It is not a long-term storage lipid and does not travel between organs in blood.",
        hints: [
          "Think about how ATP releases energy to power active transport or biosynthesis and how it is replenished.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q27",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "When baker's yeast (*Saccharomyces cerevisiae*) respires anaerobically inside sealed bread dough, what causes the dough to rise and how much net ATP is produced per glucose molecule?",
        options: [
          "Oxygen gas bubbles expand the dough; 32 net ATP are formed inside mitochondria",
          "Carbon dioxide gas bubbles expand the dough alongside ethanol; 2 net ATP are formed in the cytosol",
          "Lactate acidifies gluten proteins to release hydrogen gas; 2 net ATP are formed in the cytosol",
          "Ethanol vapour bubbles expand the dough with zero carbon dioxide; 4 net ATP are formed",
        ],
        answerIndex: 1,
        explanation:
          "In anaerobic respiration, yeast converts each glucose molecule in the cytosol into 2 ethanol + 2 CO₂ while yielding 2 net ATP. Trapped CO₂ bubbles cause the dough to rise, and ethanol evaporates during baking. Lactate (with zero CO₂) is the anaerobic product in mammalian muscle, not yeast.",
        hints: [
          "Distinguish the anaerobic respiration products of yeast from those of mammalian skeletal muscle.",
          "Recall the cellular site and low net ATP yield of anaerobic respiration per glucose.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "A respirometer containing **4.0 g** of live woodlice and potassium hydroxide (KOH) pellets has a capillary bore of cross-sectional area **1.5 mm²**. Over **20 minutes**, the coloured manometer droplet moves **32 mm** toward the organisms. What is the rate of oxygen uptake in {{mm^3 g^(-1) min^(-1)}}?",
        options: [
          "2.40 mm³ g⁻¹ min⁻¹",
          "1.60 mm³ g⁻¹ min⁻¹",
          "0.40 mm³ g⁻¹ min⁻¹",
          "0.60 mm³ g⁻¹ min⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Volume of O₂ consumed = cross-sectional area × distance moved = 1.5 mm² × 32 mm = 48 mm³. Divide by both organism mass (4.0 g) and time (20 min): 48 ÷ (4.0 × 20) = 48 ÷ 80 = 0.60 mm³ g⁻¹ min⁻¹. Forgetting to divide by mass gives 2.40 mm³ min⁻¹, while omitting the 1.5 mm² cross-sectional area gives 0.40.",
        hints: [
          "First calculate total O₂ volume consumed using Volume = cross-sectional area × distance moved.",
          "Then divide that volume by both the mass of woodlice (4.0 g) and the elapsed time (20 min).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "On a spinach leaf thin-layer chromatogram run with a non-polar organic solvent, β-carotene produces a yellow-orange band near the solvent front ({{R_f}} ≈ 0.95) whereas chlorophyll b stays much closer to the origin ({{R_f}} ≈ 0.45). Why does β-carotene migrate farther?",
        options: [
          "β-carotene is more non-polar, so it dissolves more readily in the organic mobile phase and adsorbs less to the stationary phase",
          "β-carotene absorbs green wavelengths, which pushes the pigment upward ahead of red-absorbing chlorophylls",
          "β-carotene has a much greater molecular mass than chlorophyll b, giving it higher momentum in capillary flow",
          "Chlorophyll b reacts covalently with the pencil origin line and cannot dissolve in any organic solvent",
        ],
        answerIndex: 0,
        explanation:
          "Pigment separation in chromatography depends on differential solubility in the mobile solvent and affinity (adsorption) for the stationary phase. Non-polar β-carotene dissolves strongly in the non-polar organic mobile phase and interacts weakly with the polar stationary phase, travelling close to the solvent front. Neither light absorption nor momentum drives chromatographic migration.",
        hints: [
          "Recall the two competing physical interactions governing chromatography: solubility in the mobile solvent vs attraction to the stationary phase.",
          "Why does a strongly non-polar molecule spend more time dissolved in a non-polar solvent?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q30",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "At 25 °C in bright light, an aquatic *Cabomba* shoot shows a **net** oxygen release rate of **14.4 mm³ min⁻¹**. When placed in complete darkness at 25 °C, the same shoot consumes oxygen at **3.6 mm³ min⁻¹**. What is the shoot's **gross** rate of photosynthetic oxygen production in bright light?",
        options: [
          "10.8 mm³ min⁻¹",
          "14.4 mm³ min⁻¹",
          "18.0 mm³ min⁻¹",
          "4.0 mm³ min⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "Plants respire continuously in both light and darkness, so Net photosynthesis = Gross photosynthesis − Respiration. Rearranging gives Gross photosynthesis = Net O₂ release + O₂ consumed in respiration = 14.4 + 3.6 = 18.0 mm³ min⁻¹. Subtracting 3.6 from 14.4 (10.8) wrongly removes respiration a second time.",
        hints: [
          "Remember that cellular respiration continues in the light at approximately the same rate measured in darkness at the same temperature.",
          "Apply Gross photosynthesis = Net oxygen release + Respiration oxygen uptake.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q31",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question:
          "What is the primary functional role of the myelin sheath wrapped around a mammalian peripheral motor axon by Schwann cells?",
        options: [
          "It synthesizes acetylcholine molecules and releases them into the extracellular tissue fluid",
          "It electrically insulates the axon membrane, enabling far faster impulse conduction along the fibre",
          "It actively pumps glucose molecules from capillary blood directly into the axon cytoplasm",
          "It generates action potentials continuously along the entire length of the covered internode",
        ],
        answerIndex: 1,
        explanation:
          "The lipid-rich myelin sheath, formed by Schwann cells wrapping their own membranes round the axon, acts as an electrical insulator around axon segments, preventing ion leakage across covered regions and allowing impulses to propagate rapidly between uncovered nodes of Ranvier. Schwann cells do not secrete acetylcholine or fire action potentials across myelinated internodes.",
        hints: [
          "Consider the electrical properties of a lipid-rich membrane wrapping around an axon.",
          "Compare conduction velocities in myelinated versus unmyelinated fibres of similar diameter.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "neural-signaling",
        question:
          "Which stoichiometry of active ion pumping by the {{Na^+/K^+}} pump helps maintain a resting neuron's negative internal potential (~−70 mV)?",
        options: [
          "2 Na⁺ pumped into the axon and 3 K⁺ pumped out of the axon per ATP hydrolysed",
          "3 Na⁺ pumped into the axon and 2 K⁺ pumped out of the axon per ATP hydrolysed",
          "2 Na⁺ pumped out of the axon and 3 K⁺ pumped into the axon per ATP hydrolysed",
          "3 Na⁺ pumped out of the axon and 2 K⁺ pumped into the axon per ATP hydrolysed",
        ],
        answerIndex: 3,
        explanation:
          "The Na⁺/K⁺ ATPase exports 3 Na⁺ ions out of the neuron and imports 2 K⁺ ions into the neuron for every ATP molecule hydrolysed. This maintains high extracellular [Na⁺], high intracellular [K⁺], and a net outward transport of positive charge, working together with open K⁺ leak channels to sustain −70 mV.",
        hints: [
          "At rest, is Na⁺ more concentrated outside or inside the neuron?",
          "Recall the exact 3 : 2 export-to-import ratio per ATP hydrolysed by the Na⁺/K⁺ pump.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q33",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why is a nerve impulse travelling along an axon described as an electrical signal?",
        options: [
          "It involves the movement of positively charged ions (Na⁺ and K⁺) across the axon membrane, changing the membrane potential",
          "Free electrons flow through the axon cytoplasm in the same way as a current in a copper wire",
          "Neurotransmitter molecules carry negative charge along the whole length of the axon to the terminal",
          "ATP molecules are passed from one end of the axon to the other, transferring their phosphate charge",
        ],
        answerIndex: 0,
        explanation:
          "A nerve impulse (action potential) is a brief change in the potential difference across the axon membrane caused by positively charged sodium and potassium ions moving across that membrane. No electrons flow along the axon as they do in a metal wire, and neurotransmitters act only at synapses, not along the axon.",
        hints: [
          "Which charged particles are unequally distributed across the membrane of a resting neuron?",
          "Compare charge carriers in a metal wire (electrons) with charge carriers in living cells (ions).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q34",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why does a signal pass in only one direction across a chemical synapse, from the presynaptic neuron to the postsynaptic cell?",
        options: [
          "The synaptic cleft contains one-way physical valves that mechanically block backward diffusion",
          "Cytoplasm flows by bulk osmosis from the presynaptic neuron into the postsynaptic cell, carrying the signal",
          "Neurotransmitter vesicles are found only in the presynaptic terminal and the receptors only on the postsynaptic membrane",
          "The postsynaptic membrane contains no sodium or potassium ions, so it cannot send a signal back",
        ],
        answerIndex: 2,
        explanation:
          "Neurotransmitter is stored in vesicles and released by exocytosis only from the presynaptic terminal, and the receptors that bind it are located only on the postsynaptic membrane. Neurotransmitter can therefore diffuse across the cleft and trigger a response in one direction only; the postsynaptic cell has no vesicles to release toward the presynaptic neuron.",
        hints: [
          "On which side of the synaptic cleft are the vesicles of neurotransmitter stored?",
          "On which membrane are the receptors that bind the neurotransmitter located?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m2-q35",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "An unmyelinated sensory axon of length **0.45 m** conducts an action potential at a steady velocity of **1.5 m s⁻¹**. How many milliseconds does the impulse require to traverse this axon?",
        options: [
          "30 ms",
          "300 ms",
          "675 ms",
          "3.3 ms",
        ],
        answerIndex: 1,
        explanation:
          "Using t = d / v, conduction time = 0.45 m ÷ 1.5 m s⁻¹ = 0.30 s. Multiplying by 1000 converts seconds into milliseconds: 0.30 × 1000 = 300 ms. Multiplying 0.45 × 1.5 gives 0.675 s (675 ms), while dividing 1.5 by 0.45 yields 3.33.",
        hints: [
          "Rearrange speed = distance ÷ time to solve for time in seconds.",
          "Convert your answer from seconds to milliseconds by multiplying by 1000.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 3: HL DEEP DIVE — INHIBITION, CHEMIOSMOSIS, SIGNALING & INTEGRATION
  // answerIndex: [3, 1, 2, 0, 3, 1, 0, 2, 1, 0, 2, 3, 1, 2, 0] (4,4,4,3)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m3",
    title: "MCQ Set 3 · HL Inhibition, Chemiosmosis & Cell Signaling [HL]",
    level: "HL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "enzymes-metabolism",
        question:
          "An enzyme has {{V_max = 120 μmol min^(-1)}} and {{K_m = 10 mmol dm^(-3)}} without inhibitor. With Inhibitor Z present, {{V_max}} drops to {{60 μmol min^(-1)}} while {{K_m}} stays at {{10 mmol dm^(-3)}}. Which mechanism best describes Inhibitor Z?",
        options: [
          "Competitive binding to the active site that is displaced by excess substrate",
          "Allosteric activation that increases substrate affinity without changing rate",
          "Denaturation by low temperature that lowers kinetic collisions proportionally",
          "Non-competitive binding to an allosteric site reducing functional enzyme molecules",
        ],
        answerIndex: 3,
        explanation:
          "A drop in Vmax (120 → 60) with unchanged Km (10 mmol dm⁻³) is the diagnostic kinetic signature of pure non-competitive inhibition: binding at an allosteric site knocks out a fraction of enzyme molecules regardless of [S].",
        hints: [
          "Check both parameters: Vmax halved, while Km stayed identical.",
          "Which type of inhibitor lowers Vmax because substrate cannot outcompete it?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question: "How do statin medications lower blood cholesterol synthesis in liver cells?",
        options: [
          "They irreversibly cross-link dietary lipids in the stomach lumen before absorption",
          "They competitively inhibit HMG-CoA reductase by binding its active site reversibly",
          "They bind intracellular steroid receptors to stop transcription of insulin genes",
          "They act as non-competitive inhibitors of catalase inside hepatocyte peroxisomes",
        ],
        answerIndex: 1,
        explanation:
          "Statins share structural similarity with HMG-CoA and reversibly occupy the active site of HMG-CoA reductase — the rate-limiting enzyme in cholesterol biosynthesis — acting as competitive inhibitors.",
        hints: [
          "Recall the specific IB Biology HL clinical example of competitive inhibition.",
          "Which enzyme catalyses the key early step of cholesterol synthesis?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question: "Why does complete aerobic oxidation of 1 gram of lipid release roughly twice as much energy as 1 gram of carbohydrate?",
        options: [
          "Lipids enter glycolysis directly in the cytosol without requiring mitochondrial oxygen",
          "Fatty acids contain higher proportions of oxygen atoms, lowering activation energy",
          "Fatty acids have far more reduced C–H bonds per gram, generating more NADH and FADH₂",
          "Lipid molecules hydrolyse directly into ATP without passing through the Krebs cycle",
        ],
        answerIndex: 2,
        explanation:
          "Long hydrocarbon fatty-acid chains are highly reduced (rich in C–H bonds and low in oxygen), yielding numerous 2C acetyl-CoA units and far more NADH and FADH₂ per gram to drive oxidative phosphorylation.",
        hints: [
          "Compare the chemical structure of a saturated fatty acid (mostly –CH₂–) with glucose (CH₂O).",
          "More reduced C–H bonds mean more high-energy electrons donated to NAD⁺ and FAD.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "In the Calvin cycle, how many molecules of ATP and NADPH are consumed in total to achieve a net export of **3 molecules of triose phosphate (TP)**?",
        options: [
          "27 ATP and 18 NADPH",
          "18 ATP and 12 NADPH",
          "9 ATP and 6 NADPH",
          "36 ATP and 24 NADPH",
        ],
        answerIndex: 0,
        explanation:
          "Each net TP (3C) requires fixing 3 CO₂, which consumes 6 ATP + 6 NADPH (reducing 6 GP → 6 TP) plus 3 ATP (regenerating 3 RuBP from 5 TP) = 9 ATP and 6 NADPH. For 3 net TP: 3 × 9 = 27 ATP and 3 × 6 = 18 NADPH.",
        hints: [
          "Start with 1 net TP: 3 CO₂ fixed uses 6 ATP + 6 NADPH for reduction, plus 3 ATP for RuBP regeneration.",
          "Multiply the 1-TP budget (9 ATP, 6 NADPH) by 3.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "A suspension of illuminated algae is suddenly deprived of {{CO_2}} while bright light continues. What happens immediately to the concentrations of RuBP and glycerate 3-phosphate (GP) in the stroma?",
        options: [
          "RuBP falls rapidly while GP rises sharply because photolysis accelerates",
          "Both RuBP and GP fall immediately to zero because ATP production stops",
          "Both RuBP and GP increase rapidly because RuBisCO switches to making glucose",
          "RuBP rises while GP falls because RuBP is still regenerated but not fixed with CO₂",
        ],
        answerIndex: 3,
        explanation:
          "Without CO₂, RuBisCO cannot convert RuBP into GP, so GP drops as existing GP is reduced to TP (using ongoing light-dependent ATP/NADPH). Meanwhile TP continues regenerating RuBP, causing RuBP to accumulate.",
        hints: [
          "Trace the Calvin cycle ring: CO₂ enters at the step converting RuBP → GP.",
          "If that single arrow is blocked while ATP and NADPH still run the rest of the circle, what piles up before the block and what drains after it?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "An uncoupling agent makes the inner mitochondrial membrane freely permeable to {{H^+}} ions so protons leak back into the matrix bypassing ATP synthase. What happens to ATP synthesis and {{O_2}} consumption?",
        options: [
          "Both ATP synthesis and O₂ consumption immediately drop to zero",
          "ATP synthesis collapses while O₂ consumption increases and extra heat is released",
          "ATP synthesis doubles while O₂ consumption drops by half due to low pH",
          "Both ATP synthesis and O₂ consumption remain unchanged because glycolysis compensates",
        ],
        answerIndex: 1,
        explanation:
          "Dissipating the proton gradient collapses oxidative phosphorylation (ATP synthesis drops), but removing back-pressure on the ETC lets electron transport and O₂ reduction run even faster, releasing the energy as heat (as in brown adipose tissue thermogenin).",
        hints: [
          "If protons bypass ATP synthase, can ATP synthase still spin to phosphorylate ADP?",
          "With no steep proton back-pressure opposing the ETC pumps, electron flow to O₂ speeds up and energy escapes as heat.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question: "Which row correctly matches the site of proton accumulation and the terminal electron acceptor in mitochondria versus chloroplasts?",
        options: [
          "Mitochondria: intermembrane space & O₂; Chloroplasts: thylakoid lumen & NADP⁺",
          "Mitochondria: matrix & NAD⁺; Chloroplasts: stroma & O₂",
          "Mitochondria: intermembrane space & H₂O; Chloroplasts: stroma & ATP",
          "Mitochondria: cytosol & O₂; Chloroplasts: thylakoid lumen & CO₂",
        ],
        answerIndex: 0,
        explanation:
          "Mitochondria pump H⁺ from matrix to intermembrane space and pass electrons terminally to O₂ (forming H₂O). Chloroplasts accumulate H⁺ in the thylakoid lumen and pass electrons terminally to NADP⁺ (forming NADPH).",
        hints: [
          "Use the mnemonic Mito-IMS, Chloro-Lumen for the high-[H⁺] compartment.",
          "In non-cyclic photophosphorylation, what molecule is reduced at the end of PSI?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "chemical-signaling-hl",
        question: "Which sequence correctly traces the epinephrine signaling cascade inside a liver cell?",
        options: [
          "Epinephrine diffuses into nucleus → binds DNA → transcribes adenylyl cyclase → exports glucose",
          "Epinephrine opens voltage-gated Ca²⁺ channels → activates RuBisCO → hydrolyses sucrose",
          "Epinephrine binds GPCR → activates G-protein → adenylyl cyclase makes cAMP → kinase cascade",
          "Epinephrine binds receptor tyrosine kinase → fuses GLUT4 vesicles → increases glycogen storage",
        ],
        answerIndex: 2,
        explanation:
          "Polar epinephrine binds a transmembrane GPCR, activating a G-protein that stimulates adenylyl cyclase to convert ATP into the second messenger cAMP, triggering a rapid protein kinase phosphorylation cascade that breaks down glycogen.",
        hints: [
          "First identify epinephrine's receptor class: GPCR, tyrosine kinase, or intracellular steroid receptor?",
          "Which enzyme converts ATP into the second messenger cAMP?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "chemical-signaling-hl",
        question: "How does binding of insulin to its transmembrane receptor tyrosine kinase increase glucose uptake by skeletal muscle cells?",
        options: [
          "It converts ATP directly into extracellular glucose transporters via photolysis",
          "Autophosphorylation triggers a cascade causing GLUT4 vesicles to fuse with the plasma membrane",
          "The insulin–receptor complex enters the nucleus to block transcription of glycolysis enzymes",
          "Insulin opens ligand-gated Na⁺ channels to reverse membrane voltage to +30 mV",
        ],
        answerIndex: 1,
        explanation:
          "Insulin binding activates intracellular tyrosine kinase domains to autophosphorylate, initiating a signaling cascade that recruits intracellular vesicles bearing GLUT4 carrier proteins to fuse with the plasma membrane by exocytosis.",
        hints: [
          "Recall the name of the glucose transport protein stored in cytoplasmic vesicles of muscle and fat cells.",
          "Does insulin cause immediate exocytosis of pre-made GLUT4 carriers or wait hours for transcription?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "chemical-signaling-hl",
        question: "Why does oestradiol typically produce a slower-onset but longer-lasting cellular response than epinephrine?",
        options: [
          "Oestradiol regulates gene transcription and synthesis of new proteins, whereas epinephrine phosphorylates existing enzymes",
          "Oestradiol must wait for adenylyl cyclase to synthesize cAMP before crossing the phospholipid bilayer",
          "Epinephrine binds directly to chromatin DNA whereas oestradiol acts only at ligand-gated ion channels",
          "Oestradiol has a much higher molecular mass than epinephrine and diffuses slowly through blood capillaries",
        ],
        answerIndex: 0,
        explanation:
          "Hydrophobic oestradiol forms an intracellular hormone–receptor complex acting as a transcription factor, requiring mRNA transcription and translation (hours, lasting longer). Epinephrine rapidly modifies pre-existing enzymes via a cAMP kinase cascade (seconds).",
        hints: [
          "Compare modifying an enzyme that is already sitting in the cytoplasm versus transcribing and translating brand-new proteins.",
          "Which hormone uses an intracellular nuclear receptor?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "chemical-signaling-hl",
        question:
          "Researchers mutate a target cell so its G-protein cannot hydrolyse bound GTP back to GDP (locking it permanently active). What is the most likely consequence even in the absence of epinephrine?",
        options: [
          "Adenylyl cyclase stays permanently inactive and intracellular cAMP drops to zero",
          "Epinephrine diffuses directly across the bilayer to bypass the defective G-protein",
          "Adenylyl cyclase remains continuously active, elevating cAMP and glycogen breakdown",
          "Intracellular steroid receptors stop entering the nucleus and halt all transcription",
        ],
        answerIndex: 2,
        explanation:
          "G-proteins are active when GTP-bound and switch off by hydrolysing GTP → GDP. Locking the G-protein in its GTP-bound state keeps adenylyl cyclase permanently stimulated, continuously producing cAMP and driving downstream cascades (the mechanism of cholera toxin).",
        hints: [
          "Is a G-protein ON or OFF when bound to GTP?",
          "If it cannot switch back to GDP, what happens to the enzyme immediately downstream (adenylyl cyclase)?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "A postsynaptic neuron at −70 mV (threshold −55 mV) simultaneously receives three EPSPs of +7 mV each and one IPSP of −5 mV at its axon hillock. What is the resulting postsynaptic outcome?",
        options: [
          "Membrane potential reaches −56 mV, which stays subthreshold so no spike fires",
          "Membrane potential reaches −54 mV, producing a small graded spike peaking at +16 mV",
          "Membrane potential drops to −75 mV because inhibitory signals always override EPSPs",
          "Membrane potential reaches −54 mV, exceeding threshold to fire a full +30 mV spike",
        ],
        answerIndex: 3,
        explanation:
          "Spatial summation gives net ΔV = 3(+7) + (−5) = +16 mV. Adding to resting potential: −70 + 16 = −54 mV, which exceeds the −55 mV threshold. Under the all-or-nothing law, a full action potential peaking at +30 mV fires.",
        hints: [
          "Sum all four simultaneous inputs: (+7) + (+7) + (+7) + (−5).",
          "Add that net change to −70 mV, compare against −55 mV, and remember the all-or-nothing rule.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "neural-signaling",
        question: "How does temporal summation differ from spatial summation at a postsynaptic neuron?",
        options: [
          "Temporal summation uses only inhibitory GABA whereas spatial summation uses only ACh",
          "Temporal summation adds rapid sequential impulses from one presynaptic neuron; spatial adds simultaneous inputs from multiple neurons",
          "Temporal summation occurs only along myelinated internodes; spatial occurs only inside muscle fibres",
          "Temporal summation raises action potential peak voltage above +30 mV; spatial lowers threshold to −70 mV",
        ],
        answerIndex: 1,
        explanation:
          "Temporal ('time') summation happens when a single presynaptic neuron fires rapid bursts before earlier EPSPs decay. Spatial ('space') summation combines simultaneous EPSPs/IPSPs arriving from multiple distinct presynaptic terminals.",
        hints: [
          "Use the Latin roots: temporal = time; spatial = space/location.",
          "Compare one synapse firing repeatedly fast vs several separate synapses firing at the same instant.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question: "How does an inhibitory neurotransmitter such as GABA generate an inhibitory postsynaptic potential (IPSP)?",
        options: [
          "It opens ligand-gated Na⁺ channels so positive charge enters and depolarizes the membrane",
          "It closes all K⁺ leak channels so the membrane voltage rises smoothly toward −55 mV",
          "It opens Cl⁻ or K⁺ channels, making the inside more negative and further from threshold",
          "It activates the presynaptic Ca²⁺ pump to prevent acetylcholinesterase synthesis",
        ],
        answerIndex: 2,
        explanation:
          "Inhibitory neurotransmitters bind receptors that open Cl⁻ channels (Cl⁻ influx) or K⁺ channels (K⁺ efflux), hyperpolarizing the postsynaptic membrane (e.g., −70 → −78 mV) and making threshold harder to reach.",
        hints: [
          "An IPSP moves the membrane potential AWAY from −55 mV (more negative inside).",
          "Which ion movements make the interior of a cell more negative?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "neural-signaling",
        question: "Why do neurobiologists classify human consciousness as an emergent property of the nervous system?",
        options: [
          "It arises from complex network interactions across billions of neurons and cannot be predicted from one neuron alone",
          "It is encoded inside a single giant pacemaker neuron located in the spinal cord reflex arc",
          "It is produced exclusively by passive diffusion of steroid hormones across synaptic clefts",
          "It appears whenever a single unmyelinated axon reaches +30 mV during depolarization",
        ],
        answerIndex: 0,
        explanation:
          "An emergent property exists at the whole-system level due to dynamic interactions among components: consciousness emerges from integrated synaptic signalling across vast neural networks, not from any isolated neuron.",
        hints: [
          "Recall the IB definition of an emergent property: the whole exhibits capabilities absent from isolated parts.",
          "Can a single isolated neuron experience consciousness?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "enzymes-metabolism",
        question:
          "At low substrate concentration ({{4 mmol dm^(-3)}}), Inhibitor Q cuts an enzyme's initial rate from 24 to {{12 μmol min^(-1)}}. At saturating substrate ({{250 mmol dm^(-3)}}), the uninhibited rate is {{96 μmol min^(-1)}} while the rate with Inhibitor Q plateaus at {{48 μmol min^(-1)}}. What is Inhibitor Q?",
        options: [
          "A competitive inhibitor that is completely displaced from the active site at saturation",
          "An allosteric activator that raises substrate affinity without changing maximum velocity",
          "A substrate analogue that increases apparent Km while leaving Vmax unchanged at 96",
          "A non-competitive inhibitor binding an allosteric site and halving the rate at all [S]",
        ],
        answerIndex: 3,
        explanation:
          "Inhibitor Q causes 50% inhibition at low [S] (24 → 12) AND still causes 50% inhibition at saturating [S] (96 → 48), halving Vmax. Because excess substrate cannot displace it, it binds an allosteric site (non-competitive). Students often jump to 'competitive' whenever they see a 50% drop at low [S] without checking the saturating plateau.",
        hints: [
          "Compare percentage inhibition at low [S] (4 mmol dm⁻³) with percentage inhibition at saturation (250 mmol dm⁻³).",
          "If raising [S] more than 60-fold fails to restore Vmax, can the inhibitor be competing for the active site?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "A suspension of photosynthesizing algae under bright light and ample {{CO_2}} is suddenly plunged into total darkness while {{CO_2}} remains abundant. What happens immediately to stromal concentrations of GP and RuBP?",
        options: [
          "GP falls immediately while RuBP accumulates sharply because RuBisCO stops fixing CO₂",
          "GP rises while RuBP falls because fixation continues briefly without ATP or NADPH for reduction",
          "Both GP and RuBP surge rapidly because cyclic photophosphorylation accelerates in the dark",
          "Both GP and RuBP stay unchanged because the Calvin cycle is independent of light products",
        ],
        answerIndex: 1,
        explanation:
          "Without light, the thylakoid reactions stop supplying ATP and NADPH within seconds. RuBisCO still fixes CO₂ onto existing RuBP to produce GP, so GP accumulates while GP → TP reduction and TP → RuBP regeneration stall, draining RuBP. A notorious trap is assuming 'light-independent' means the Calvin cycle continues uninterrupted in darkness.",
        hints: [
          "Which two light-dependent products run out within seconds once illumination stops?",
          "Trace the Calvin cycle ring: which step consumes ATP and NADPH (causing the compound BEFORE it to pile up)?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During a **single turn** of the Krebs cycle in the mitochondrial matrix (starting from one 2C acetyl-CoA joining 4C oxaloacetate), what is the exact yield of {{CO_2}}, NADH, {{FADH_2}}, and ATP?",
        options: [
          "4 CO₂, 6 NADH, 2 FADH₂, and 2 ATP",
          "1 CO₂, 1 NADH, 1 FADH₂, and 2 ATP",
          "2 CO₂, 4 NADH, 2 FADH₂, and 1 ATP",
          "2 CO₂, 3 NADH, 1 FADH₂, and 1 ATP",
        ],
        answerIndex: 3,
        explanation:
          "Each single turn of the Krebs cycle oxidises one 2C acetyl-CoA back to 4C oxaloacetate via two decarboxylations and four oxidations, producing exactly 2 CO₂, 3 NADH, 1 FADH₂, and 1 ATP. A frequent exam slip is reporting the doubled per-glucose totals (4 CO₂, 6 NADH, 2 FADH₂, 2 ATP) even when asked for a single turn.",
        hints: [
          "Read carefully: does the question ask per molecule of glucose (2 turns) or for a SINGLE turn (1 acetyl-CoA)?",
          "Count how many carbons enter in 1 acetyl-CoA (2C) — that equals the number of CO₂ released per turn.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "chemical-signaling-hl",
        question:
          "In a liver cell GPCR cascade, 1 epinephrine molecule activates 8 G-proteins (each activating 1 adenylyl cyclase), each adenylyl cyclase produces 40 cAMP molecules (each activating 1 kinase), and each kinase phosphorylates 25 glycogen phosphorylase enzymes. How many glycogen phosphorylase enzymes are activated by 3 epinephrine molecules?",
        options: [
          "24,000 enzymes",
          "8,000 enzymes",
          "960 enzymes",
          "219 enzymes",
        ],
        answerIndex: 0,
        explanation:
          "Signal amplification multiplies at every catalytic step: per epinephrine ligand, 8 × 40 × 25 = 8,000 active enzymes; for 3 ligands, 3 × 8,000 = 24,000 enzymes. Common student traps include forgetting to multiply by 3 ligands (giving 8,000) or adding the cascade steps instead of multiplying them (giving 219).",
        hints: [
          "First multiply the three amplification factors for ONE epinephrine molecule: 8 × 40 × 25.",
          "Then multiply that single-ligand total by the 3 epinephrine molecules.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "On an oscilloscope trace of an action potential, membrane voltage dips briefly below resting potential (−70 mV) down to roughly −80 mV (hyperpolarization) before stabilizing. What causes this undershoot?",
        options: [
          "Voltage-gated Na⁺ channels open a second time to pump Na⁺ actively into the cytoplasm",
          "The Na⁺/K⁺ ATPase pump reverses direction momentarily to export Cl⁻ ions rapidly",
          "Voltage-gated K⁺ channels close slowly, allowing extra K⁺ efflux past −70 mV",
          "Acetylcholinesterase enters the axon shaft and binds intracellular organic anions",
        ],
        answerIndex: 2,
        explanation:
          "Because voltage-gated K⁺ channels are slow to close after repolarization reaches −70 mV, K⁺ continues diffusing outward briefly, making the axon interior temporarily more negative (~−80 mV) until the gates shut and the Na⁺/K⁺ pump and leak channels restore −70 mV. Students often mistakenly credit the Na⁺/K⁺ pump with causing either repolarization or the undershoot.",
        hints: [
          "Which voltage-gated channels are open during the falling repolarization phase?",
          "What happens to membrane voltage if those outward-conducting positive-ion channels stay open slightly too long?",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 4: MCQ PAPER 4 — SL CORE APPLICATIONS: ENZYMES, BIOENERGETICS & NEURONS
  // answerIndex: [1, 3, 0, 2, 0, 3, 1, 2, 3, 0, 1, 2, 0, 3, 1, 2, 3, 0, 2, 1] (5,5,5,5)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m4",
    title: "MCQ Set 4 · Core Applications: Enzymes, Bioenergetics & Neurons [SL/HL]",
    level: "SL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question:
          "Which cellular process is an example of **anabolism** requiring ATP hydrolysis and condensation reactions?",
        options: [
          "Hydrolysis of dietary starch into maltose by salivary amylase inside the mouth",
          "Assembly of glycogen polymers from glucose monomers inside liver and muscle cells",
          "Complete oxidation of glucose into carbon dioxide and water during aerobic respiration",
          "Digestion of dietary polypeptides into free amino acids by pepsin in gastric juice",
        ],
        answerIndex: 1,
        explanation:
          "Anabolism builds larger macromolecules from smaller monomers via condensation reactions and requires energy input (ATP), as in glycogen or protein synthesis. Starch digestion, protein digestion, and glucose oxidation are all catabolic reactions, which break larger molecules down and release energy overall — a common exam mix-up is reversing the prefixes ana- (building up) and cata- (breaking down).",
        hints: [
          "Recall that anabolism builds complex polymers from monomers and consumes energy.",
          "Eliminate digestive hydrolysis and cellular respiration, which break molecules down.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "When investigating enzyme kinetics, why do biochemists measure the **initial reaction rate** (tangent at {{t = 0}}) rather than averaging product formation over 15 minutes?",
        options: [
          "Enzymes are permanently consumed as reactants within the first two minutes of every assay",
          "Activation energy increases steadily with time until the free-energy change becomes positive",
          "Temperature drops to freezing whenever products accumulate inside a buffered test tube",
          "Substrate concentration is accurately known before substrate depletion or product inhibition occurs",
        ],
        answerIndex: 3,
        explanation:
          "At t = 0, substrate concentration [S] equals the exact starting value, no substrate has been depleted, and no end-product has accumulated to inhibit the enzyme or drive reverse reactions. Measuring over 15 minutes underestimates true velocity because the curve flattens as substrate runs out — a classic practical error in IB IA kinetics labs.",
        hints: [
          "Look at a product-vs-time curve: why does its gradient get flatter as minutes pass?",
          "At t = 0, what do you know for sure about [S] and product concentration?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "At constant enzyme concentration, temperature, and pH, increasing substrate concentration [S] eventually causes the reaction rate to level off at a horizontal plateau ({{V_max}}). What causes this plateau?",
        options: [
          "All enzyme active sites are saturated with substrate, making enzyme concentration limiting",
          "High substrate concentration alters solution pH enough to denature every active site",
          "Substrate molecules fuse together via condensation, lowering their collision energy",
          "The enzyme permanently changes the equilibrium constant so product formation halts",
        ],
        answerIndex: 0,
        explanation:
          "At saturating [S], virtually every enzyme molecule is continuously occupied in an enzyme–substrate complex, so adding more substrate cannot speed up turnover; only adding more enzyme raises Vmax. Students often confuse a Vmax plateau with enzyme denaturation (which causes rate to fall, not stay flat at maximum speed).",
        hints: [
          "Imagine 20 cashiers working at full speed with a growing queue of shoppers — why does checkout rate level off?",
          "Is the enzyme damaged at the plateau, or working as fast as its active sites allow?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "In a milk-processing assay at 37 °C, immobilized lactase hydrolyses 18.0 mg of lactose during the first 15 seconds. What is the initial reaction rate in {{mg min^(-1)}}?",
        options: [
          "1.2 mg min⁻¹",
          "4.5 mg min⁻¹",
          "72.0 mg min⁻¹",
          "45.0 mg min⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "Convert 15 seconds to minutes: 15 / 60 = 0.25 min. Divide mass hydrolysed by time in minutes: 18.0 ÷ 0.25 = 72.0 mg min⁻¹. Two common traps are forgetting the unit conversion (giving 1.2 mg s⁻¹) or multiplying 18.0 × 0.25 instead of dividing (giving 4.5).",
        hints: [
          "Express 15 seconds as a fraction of one minute (15 / 60 = 0.25 min).",
          "Divide 18.0 mg by 0.25 min (equivalent to multiplying 18.0 by 4).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "Why does a prolonged human core body temperature above 42 °C become life-threatening even though moderate warming initially speeds metabolic reactions?",
        options: [
          "Excess thermal vibration breaks non-covalent tertiary bonds, irreversibly denaturing vital enzymes",
          "High body temperature converts all anabolic enzymes into catabolic proteases permanently",
          "Fever above 42 °C snaps covalent peptide bonds along primary polypeptide backbones instantly",
          "Elevated temperature prevents water from dissolving ATP so all substrates crystallize",
        ],
        answerIndex: 0,
        explanation:
          "Above mammalian optimum temperature, intense thermal vibration disrupts weak hydrogen bonds and hydrophobic interactions maintaining 3D tertiary folding, denaturing active sites of essential enzymes irreversibly. A frequent exam mistake is stating that fever breaks covalent peptide bonds in the primary structure.",
        hints: [
          "Which bonds stabilize an enzyme's 3D active site — weak non-covalent bonds or covalent peptide bonds?",
          "Connect loss of tertiary shape directly to substrate binding and cellular metabolism.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "enzymes-metabolism",
        question:
          "Pepsin functions fastest at pH 2 in the stomach, salivary amylase at pH 7 in the mouth, and trypsin at pH 8 in the small intestine. What best explains why these three enzymes have different optimum pH values?",
        options: [
          "Each enzyme uses a different pentose sugar inside its active site to buffer acid",
          "Pepsin lacks amino-acid R-groups altogether so stomach hydrochloric acid cannot affect it",
          "Digestive enzymes adjust their primary amino-acid sequence dynamically as food moves along",
          "Each enzyme's specific active-site R-groups achieve ideal charge and folding at its native pH",
        ],
        answerIndex: 3,
        explanation:
          "Different primary sequences place distinct acidic and basic amino-acid R-groups around each active site; each enzyme folds into its catalytically optimal 3D charge geometry at the H⁺ concentration of its native compartment. Students sometimes mistakenly believe enzymes rewrite their amino-acid sequence to adapt to new pH environments.",
        hints: [
          "What part of an amino acid responds to changes in H⁺ concentration (pH)?",
          "Recall how an enzyme's genetically encoded R-groups determine its optimal folding environment.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Why do cells transfer energy from glucose oxidation into many small ATP molecules rather than releasing all of the roughly 2800 kJ mol⁻¹ of glucose energy in a single combustion step?",
        options: [
          "Glucose cannot react chemically with oxygen inside eukaryotic cytoplasm or mitochondria",
          "ATP releases manageable energy packets (~30.5 kJ mol⁻¹) without damaging cells with excess heat",
          "ATP is stored permanently for decades in fat vacuoles without ever undergoing hydrolysis",
          "Combusting glucose in one step would produce ethanol instead of carbon dioxide and water",
        ],
        answerIndex: 1,
        explanation:
          "Releasing about 2800 kJ mol⁻¹ in one burst would waste energy as lethal heat that denatures proteins; packaging energy into water-soluble, rapidly diffusing ATP delivers immediate ~30.5 kJ mol⁻¹ packets directly to enzymes and pumps. A common trap is assuming ATP serves as a long-term energy store — the human body recycles roughly its own body mass of ATP every day.",
        hints: [
          "Think about what would happen to cell proteins if about 2800 kJ of heat were released instantaneously.",
          "Contrast immediate energy currency (ATP) with long-term energy stores (glycogen, triglycerides).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Which cellular process directly consumes free energy released by ATP hydrolysis?",
        options: [
          "Simple diffusion of non-polar oxygen molecules across an alveolar plasma membrane",
          "Passive outward movement of potassium ions through open K⁺ leak channels at rest",
          "Active pumping of 3 Na⁺ ions out and 2 K⁺ ions into an axon by Na⁺/K⁺ ATPase",
          "Osmotic movement of water molecules down a water-potential gradient across aquaporins",
        ],
        answerIndex: 2,
        explanation:
          "Active transport against electrochemical gradients (such as the Na⁺/K⁺ pump), anabolic macromolecule synthesis, and mechanical movement (myosin cross-bridges) directly require ATP hydrolysis. Simple diffusion, osmosis, and ion movement through leak channels are passive processes driven strictly by concentration or electrochemical gradients.",
        hints: [
          "Distinguish active cellular work (moving against a gradient) from passive diffusion.",
          "Notice the suffix '-ase' in Na⁺/K⁺ ATPase — it literally hydrolyses ATP.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "When baker's yeast ferments sugars anaerobically in bread dough, the dough expands with gas pockets, whereas anaerobic respiration in sprinting human muscle generates no gas bubbles. Why?",
        options: [
          "Yeast runs the Krebs cycle anaerobically while human muscle cells lack glycolytic enzymes",
          "Yeast produces oxygen gas from water hydrolysis whereas muscle cells consume all oxygen",
          "Yeast generates 36 ATP per glucose anaerobically while human muscle generates only 2 ATP",
          "Yeast converts glucose into 2 ethanol plus 2 CO₂ gas, whereas muscle forms 2 lactate with zero CO₂",
        ],
        answerIndex: 3,
        explanation:
          "In yeast, 3C pyruvate is decarboxylated into 2C ethanol plus 1C CO₂ gas (trapped in gluten to leaven bread), whereas human skeletal muscle reduces 3C pyruvate directly into 3C lactate with zero carbon lost as CO₂. Both yield only 2 net ATP per glucose in the cytosol — a common trap is thinking yeast fermentation releases O₂.",
        hints: [
          "Compare the products of yeast fermentation vs mammalian anaerobic respiration.",
          "Which gas inflates bread dough during rising?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "A student sets up a closed respirometer with aerobically respiring barley seeds (using carbohydrate reserves) but forgets to place KOH or soda lime inside the chamber. What happens to the manometer droplet over 20 minutes?",
        options: [
          "It barely moves because the volume of CO₂ released equals the volume of O₂ absorbed",
          "It shoots rapidly away from the seeds because anaerobic lactate releases extra nitrogen gas",
          "It moves twice as fast toward the seeds because CO₂ pulls oxygen across the capillary",
          "It moves rapidly toward the seeds at first because carbohydrate oxidation uses no CO₂",
        ],
        answerIndex: 0,
        explanation:
          "In aerobic oxidation of glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O), 6 moles of CO₂ enter the chamber air for every 6 moles of O₂ removed, keeping total gas volume unchanged unless KOH absorbs the CO₂. Students frequently assume oxygen uptake alone will still move the droplet even without a CO₂ absorber.",
        hints: [
          "Compare the stoichiometric coefficients of the two gases in C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.",
          "If 6 gas molecules are removed and 6 gas molecules are added back, what is the net change in gas pressure?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "On a spinach leaf chromatogram, β-carotene has an {{R_f}} value of 0.95. If the organic solvent front travelled 12.0 cm from the pencil origin line, how far from the origin did the β-carotene spot travel?",
        options: [
          "0.6 cm",
          "11.4 cm",
          "12.6 cm",
          "9.5 cm",
        ],
        answerIndex: 1,
        explanation:
          "Rearranging Rf = d_pigment / d_solvent gives d_pigment = Rf × d_solvent = 0.95 × 12.0 = 11.4 cm. Dividing 12.0 by 0.95 gives 12.6 cm — physically impossible because a pigment can never overtake the solvent front!",
        hints: [
          "Start from Rf = d_pigment / d_solvent and solve for d_pigment.",
          "Multiply 0.95 by 12.0 cm, and check that your distance is slightly LESS than 12.0 cm.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During thin-layer chromatography of leaf extract using a non-polar organic solvent, β-carotene produces a much higher {{R_f}} value than chlorophyll b. Why do these two pigments separate to different heights?",
        options: [
          "β-carotene absorbs green light strongly so photons push it faster up the silica plate",
          "Chlorophyll b has no affinity for the stationary phase and evaporates into the air",
          "β-carotene is more non-polar, dissolving better in the mobile solvent and adsorbing less to the plate",
          "Chlorophyll b breaks down into glucose molecules that stay permanently glued at the origin",
        ],
        answerIndex: 2,
        explanation:
          "Chromatography separates pigments by differential solubility in the mobile solvent and affinity (adsorption) for the stationary phase: highly non-polar β-carotene dissolves readily in the non-polar organic mobile phase and travels near the solvent front, whereas more polar chlorophyll b adsorbs more strongly to the stationary phase. Students sometimes misattribute pigment separation solely to light absorption.",
        hints: [
          "Think about the two competing phases in chromatography: the non-polar mobile solvent vs the polar stationary plate.",
          "Which pigment spends more time dissolved in the moving non-polar solvent?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "At 20 °C in bright light, a submerged *Elodea* shoot shows a net oxygen release of {{14.0 mm^3 min^(-1)}}. In complete darkness at 20 °C, the same shoot absorbs oxygen at {{4.5 mm^3 min^(-1)}}. What is its gross rate of photosynthetic oxygen production?",
        options: [
          "18.5 mm³ min⁻¹",
          "9.5 mm³ min⁻¹",
          "14.0 mm³ min⁻¹",
          "3.1 mm³ min⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Because Net rate = Gross photosynthesis − Respiration, rearranging gives Gross photosynthesis = Net output + Respiration = 14.0 + 4.5 = 18.5 mm³ min⁻¹. Subtracting 4.5 (giving 9.5) is the classic sign-error trap when students forget that chloroplasts must first cover the plant's own 4.5 mm³ min⁻¹ respiratory O₂ consumption before releasing any net O₂.",
        hints: [
          "Remember that cellular respiration continues in bright light at the same temperature.",
          "Total O₂ made by chloroplasts = O₂ escaping to the water (net) PLUS O₂ consumed by mitochondria (respiration).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question:
          "What is the specialized structural function of **Schwann cells** associated with peripheral mammalian motor axons?",
        options: [
          "Secreting acetylcholinesterase directly into the neuromuscular synaptic cleft",
          "Pumping calcium ions continuously out of the presynaptic terminal vesicles",
          "Generating excitatory postsynaptic potentials at the dendritic axon hillock",
          "Wrapping insulating lipid-rich myelin layers around axon internodes between nodes of Ranvier",
        ],
        answerIndex: 3,
        explanation:
          "Schwann cells spiral repeatedly around peripheral axon segments to form the insulating myelin sheath, leaving narrow exposed gaps (nodes of Ranvier) where saltatory depolarization occurs. A frequent slip is attributing neurotransmitter synthesis or breakdown to Schwann cells rather than neurons and synaptic cleft enzymes.",
        hints: [
          "Which insulating structure wraps around mammalian peripheral axons in segments?",
          "Recall the gaps left between adjacent Schwann cells along an axon.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why does the {{Na^+/K^+}} ATPase pump NOT directly drive the rapid depolarization or repolarization spikes of a 1-millisecond action potential?",
        options: [
          "The Na⁺/K⁺ pump operates only inside myelinated internodes and is absent from nodes",
          "Active pumping moves only ~10² ions s⁻¹, far slower than passive channel diffusion (~10⁷ ions s⁻¹)",
          "The Na⁺/K⁺ pump transports only Ca²⁺ ions during an impulse and ignores Na⁺ and K⁺",
          "ATP hydrolysis reverses membrane polarity only when extracellular K⁺ exceeds intracellular K⁺",
        ],
        answerIndex: 1,
        explanation:
          "Active transport via the Na⁺/K⁺ ATPase turns over roughly 10² ions per second per pump, whereas open voltage-gated Na⁺ and K⁺ channels conduct passive facilitated diffusion at ~10⁷ ions per second — fast enough to flip membrane voltage within a millisecond. A common misconception is claiming the Na⁺/K⁺ pump actively causes repolarization.",
        hints: [
          "Compare the transport speed of an active ATP-driven carrier pump versus an open passive ion channel.",
          "How fast must membrane voltage change during a single action potential spike (~1 ms)?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "How do unmyelinated **giant axons** in squids achieve fast escape-reflex impulse conduction without possessing Schwann-cell myelin sheaths?",
        options: [
          "They replace sodium ions with divalent calcium ions throughout the entire axon shaft",
          "They maintain a resting potential of +70 mV so depolarization needs no voltage-gated channels",
          "They evolved a huge axon diameter that markedly lowers internal resistance to local current flow",
          "They eliminate all chemical synapses so impulses cross muscles exclusively by steroid diffusion",
        ],
        answerIndex: 2,
        explanation:
          "Unmyelinated axons conduct faster when their diameter is very large because greater cross-sectional area reduces internal cytoplasmic resistance to longitudinal local currents (the evolutionary strategy of squid giant axons, whereas vertebrates achieved even higher speeds compactly via myelination).",
        hints: [
          "Besides myelination, what physical dimension of an unmyelinated axon affects electrical resistance?",
          "Why is the squid's escape neuron literally called a 'giant' axon?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "Compare two axons that are each 0.90 m long: an unmyelinated fibre conducting at {{1.5 m s^(-1)}} and a myelinated fibre conducting at {{90 m s^(-1)}}. How many milliseconds faster does an impulse traverse the myelinated fibre?",
        options: [
          "60 ms",
          "88.5 ms",
          "610 ms",
          "590 ms",
        ],
        answerIndex: 3,
        explanation:
          "Unmyelinated time = 0.90 / 1.5 = 0.60 s = 600 ms; myelinated time = 0.90 / 90 = 0.010 s = 10 ms. Difference = 600 − 10 = 590 ms. Common student slips include adding the times (610 ms), taking their ratio (60), or subtracting the speeds directly (88.5).",
        hints: [
          "Calculate travel time t = d / v for EACH axon separately and convert both from seconds to milliseconds.",
          "Subtract the shorter myelinated time (10 ms) from the longer unmyelinated time (600 ms).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question:
          "After acetylcholinesterase (AChE) hydrolyses acetylcholine into acetate and choline in the synaptic cleft, what happens to the **choline**?",
        options: [
          "It is reabsorbed by the presynaptic neuron and reused to resynthesize acetylcholine",
          "It diffuses through postsynaptic Na⁺ channels to repolarize the muscle fibre to −80 mV",
          "It binds covalently to voltage-gated Ca²⁺ channels to lock them permanently shut",
          "It enters the blood plasma to activate insulin receptor tyrosine kinases in the liver",
        ],
        answerIndex: 0,
        explanation:
          "AChE splits ACh into inactive acetate and choline so postsynaptic receptors clear promptly; the presynaptic terminal actively reabsorbs choline to resynthesize fresh acetylcholine packaged into synaptic vesicles. Students frequently forget that choline is recycled presynaptically rather than entering the postsynaptic cell.",
        hints: [
          "How does a busy presynaptic terminal keep refilling synaptic vesicles with fresh acetylcholine?",
          "Does choline enter the postsynaptic neuron or return to the presynaptic terminal?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "A physiologist bathes a cholinergic synapse in an experimental solution containing zero extracellular {{Ca^(2+)}} ions (while keeping {{Na^+}} and {{K^+}} normal) and triggers an action potential down the presynaptic axon. What is observed?",
        options: [
          "The presynaptic axon fails to conduct any action potential past the first node of Ranvier",
          "Synaptic vesicles fuse spontaneously and cause continuous tetanic postsynaptic firing",
          "The action potential arrives at the presynaptic terminal, but vesicles fail to fuse and no ACh is released",
          "Acetylcholine diffuses directly across the intact membrane without vesicles to hyperpolarize the dendrite",
        ],
        answerIndex: 2,
        explanation:
          "Axonal propagation depends on Na⁺ and K⁺, so the impulse reaches the presynaptic terminal normally; however, without extracellular Ca²⁺ to diffuse inward through voltage-gated Ca²⁺ channels, synaptic vesicles cannot fuse by exocytosis and no ACh enters the cleft. Omitting Ca²⁺'s specific role in exocytosis is a classic IB exam error.",
        hints: [
          "Which ions drive the action potential along the axon shaft versus triggering vesicle exocytosis at the terminal?",
          "If voltage-gated Ca²⁺ channels open when extracellular [Ca²⁺] is zero, can Ca²⁺ diffuse in?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Besides raising conduction velocity, why does axonal myelination greatly reduce the long-term ATP consumption of an active neuron?",
        options: [
          "Myelin membranes contain chloroplasts that synthesize ATP directly from interstitial fluid",
          "Na⁺ influx and K⁺ efflux occur only at narrow nodes of Ranvier, so far fewer ions must be pumped back",
          "Myelinated axons fire action potentials using passive osmosis instead of sodium or potassium gradients",
          "Schwann cells eliminate the need for any resting membrane potential across the entire motor neuron",
        ],
        answerIndex: 1,
        explanation:
          "Because insulating myelin restricts transmembrane Na⁺ entry and K⁺ exit strictly to exposed nodes of Ranvier rather than the entire axon surface area, far fewer ions cross the membrane per impulse — slashing the ATP needed by Na⁺/K⁺ ATPase pumps to restore resting gradients. Students often remember the speed boost of myelin while overlooking its huge metabolic energy saving.",
        hints: [
          "Which membrane protein consumes huge amounts of ATP to restore Na⁺ and K⁺ gradients after impulses fire?",
          "Compare how much membrane area allows Na⁺ and K⁺ to cross in a myelinated vs unmyelinated axon.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 5: MCQ PAPER 5 — SL & HL SYNTHESIS: KINETICS, PATHWAYS, RECEPTORS & SYNAPSES
  // answerIndex: [2, 0, 3, 1, 0, 2, 1, 3, 2, 0, 3, 1, 3, 0, 2, 1, 3, 2, 0, 1] (5,5,5,5)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m5",
    title: "MCQ Set 5 · SL & HL Synthesis: Kinetics, Pathways, Receptors & Synapses",
    level: "SL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        question:
          "Which pairing correctly classifies **intracellular** versus **extracellular** enzymes according to their site of catalytic action?",
        options: [
          "Intracellular: digestive lipases in the gut lumen; Extracellular: catalase inside peroxisomes",
          "Intracellular: fungal cellulases secreted onto dead wood; Extracellular: glycolysis enzymes in cytosol",
          "Intracellular: Krebs-cycle enzymes in mitochondrial matrix; Extracellular: digestive proteases in gut lumen",
          "Intracellular: salivary amylase in the mouth cavity; Extracellular: RuBisCO inside chloroplast stroma",
        ],
        answerIndex: 2,
        explanation:
          "Intracellular enzymes operate within cell compartments (glycolysis in cytosol, Krebs cycle in mitochondrial matrix, catalase in peroxisomes), whereas extracellular enzymes are exported by exocytosis to act outside cells (digestive proteases/lipases in the gut lumen, fungal cellulases). A common trap is misclassifying gut-lumen enzymes as intracellular just because they reside inside the human body.",
        hints: [
          "Ask whether the gut lumen is INSIDE a cell's cytoplasm or OUTSIDE the plasma membrane of gut lining cells.",
          "Contrast organelle compartments (matrix, peroxisomes, stroma) with secreted enzymes acting externally.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "In end-product feedback inhibition of amino-acid biosynthesis (such as isoleucine inhibiting threonine deaminase), why is it advantageous for the end product to inhibit the **first committed enzyme** rather than the final enzyme?",
        options: [
          "It halts the pathway at the start, preventing wasteful buildup of unused intermediate compounds",
          "Only the first enzyme in any metabolic chain possesses tertiary hydrogen bonds or an active site",
          "Inhibiting the final enzyme would permanently denature all upstream enzymes by covalent cross-linking",
          "Blocking the first enzyme converts the linear pathway into a cyclic pathway that generates ATP",
        ],
        answerIndex: 0,
        explanation:
          "Switching off Enzyme 1 (threonine deaminase) stops the entire pathway immediately whenever isoleucine is abundant, conserving both initial precursor (threonine) and cellular ATP while preventing toxic or wasteful accumulation of intermediate metabolites. Inhibiting only the final enzyme would let intermediates pile up uselessly — a frequent conceptual oversight.",
        hints: [
          "Trace what happens to intermediates B, C, and D in a pathway A → B → C → D → E if only the last step (D → E) is blocked.",
          "Compare conserving resources at step 1 versus running steps 1–3 unnecessarily.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question:
          "Although the vast majority of biological enzymes are globular proteins, what rare class of non-protein molecules can also fold into specific catalytic active sites?",
        options: [
          "Saturated triglycerides forming hydrophobic droplets inside adipose cytoplasm",
          "Inorganic calcium alginate monomers lining bacterial plasma membranes",
          "Double-stranded glycogen polymers catalyzing condensation inside vacuoles",
          "Catalytic RNA molecules known as ribozymes capable of lowering activation energy",
        ],
        answerIndex: 3,
        explanation:
          "While nearly all cellular enzymes are globular proteins, rare catalytic RNA molecules called ribozymes fold into complex 3D shapes that catalyse specific reactions (such as peptide-bond formation in ribosomes). Students often assume exclusively proteins can exhibit biological catalysis.",
        hints: [
          "Recall the nucleic acid that can both carry sequence information and fold into catalytic 3D structures.",
          "Look for the term combining 'ribo-' (RNA) and '-zyme' (enzyme).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "An uninhibited enzyme catalyses substrate conversion at an initial velocity of {{60 μmol min^(-1)}}. Adding a fixed concentration of a non-competitive inhibitor produces **45% inhibition** under identical conditions. What is the inhibited initial reaction rate?",
        options: [
          "27 μmol min⁻¹",
          "33 μmol min⁻¹",
          "15 μmol min⁻¹",
          "45 μmol min⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "45% inhibition means the rate drops by 0.45 × 60 = 27 μmol min⁻¹, leaving an inhibited velocity of 60 − 27 = 33 μmol min⁻¹ (equivalently 55% remaining activity: 0.55 × 60 = 33). The classic student trap is stopping at 27 μmol min⁻¹ (the reduction in rate rather than the new rate) or subtracting 45 directly from 60 to get 15.",
        hints: [
          "45% inhibition leaves 100% − 45% = 55% of the original enzyme activity remaining.",
          "Calculate 55% of 60 μmol min⁻¹ (or find 45% of 60 and subtract it from 60).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "After penicillin reacts with bacterial transpeptidase (DD-peptidase), why does washing away free penicillin or adding huge excess cell-wall substrate fail to restore activity to those enzyme molecules?",
        options: [
          "Penicillin forms a permanent covalent bond inside the active site via mechanism-based inhibition",
          "Penicillin binds non-covalently to an allosteric site that requires ATP to reopen",
          "Penicillin lowers the cytoplasmic temperature below 4 °C so substrate collisions cease",
          "Penicillin converts transpeptidase into a competitive inhibitor of bacterial ATP synthase",
        ],
        answerIndex: 0,
        explanation:
          "Penicillin is a mechanism-based irreversible inhibitor that reacts chemically to form a permanent covalent bond within transpeptidase's active site; neither dilution nor excess substrate can displace it, so activity returns only if the cell synthesizes new enzyme. Students often confuse irreversible covalent inhibitors with reversible non-competitive inhibitors.",
        hints: [
          "Distinguish weak reversible non-covalent binding from permanent covalent bond formation.",
          "Can high substrate concentration break a covalent bond inside an active site?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "At 25 °C and 0.04% {{CO_2}}, a leaf's photosynthetic rate rises with light intensity and plateaus at 35 arbitrary units. When {{CO_2}} is raised to 0.12% at 25 °C under the same bright light, the plateau climbs to 68 arbitrary units. What was the limiting factor along the 35-unit plateau?",
        options: [
          "Light intensity, because bright light already saturated both photosynthetic curves",
          "Temperature, because 25 °C denatured RuBisCO along the lower plateau completely",
          "Carbon dioxide concentration, because supplying additional CO₂ immediately raised the plateau",
          "Chlorophyll concentration, because raising CO₂ doubled the number of chloroplasts instantly",
        ],
        answerIndex: 2,
        explanation:
          "Because raising CO₂ from 0.04% to 0.12% at a constant 25 °C and bright light lifted the maximum plateau from 35 to 68 units, CO₂ supply was unambiguously the factor limiting rate along the lower plateau. A common exam trap is naming the x-axis variable (light intensity) as limiting even along the flat horizontal plateau.",
        hints: [
          "Which single variable was changed between the two trials that caused the plateau to rise from 35 to 68?",
          "Remember: changing a NON-limiting factor never increases reaction rate.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During cytosolic **glycolysis** of one molecule of glucose (6C) into two pyruvate molecules (3C), what is the exact ATP investment, gross ATP production, and net ATP yield?",
        options: [
          "1 ATP invested, 2 ATP gross, 1 ATP net (plus 4 NADH)",
          "2 ATP invested, 4 ATP gross, 2 ATP net (plus 2 NADH)",
          "4 ATP invested, 6 ATP gross, 2 ATP net (plus 2 FADH₂)",
          "2 ATP invested, 36 ATP gross, 34 ATP net (plus 2 CO₂)",
        ],
        answerIndex: 1,
        explanation:
          "Glycolysis invests 2 ATP to phosphorylate glucose before splitting it into two 3C triose phosphates, then oxidises them to 2 pyruvate, generating 4 ATP gross (2 ATP net) and 2 NADH with zero CO₂ released. Students frequently mix up the 4 ATP gross yield with the 2 ATP net yield, or mistakenly claim CO₂ or FADH₂ is made in glycolysis.",
        hints: [
          "Check how many ATP molecules phosphorylate glucose at the start of glycolysis.",
          "Subtract the ATP invested from the gross ATP synthesized (4 − 2 = net yield).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Why is it structurally advantageous for mitochondria to pump {{H^+}} ions into the tiny **intermembrane space** — and chloroplasts into the tiny **thylakoid lumen** — rather than into a huge cellular compartment?",
        options: [
          "Small compartments allow H⁺ ions to bond covalently with oxygen gas without enzymes",
          "Tiny volumes prevent ATP synthase from rotating so protons stay stored indefinitely",
          "Small compartments eliminate the need for electron transport chains across cristae",
          "A very small enclosed volume rapidly develops a steep H⁺ concentration gradient using few ions",
        ],
        answerIndex: 3,
        explanation:
          "Because concentration equals moles divided by volume, pumping relatively few H⁺ ions into a very narrow enclosed space (intermembrane space or thylakoid lumen) rapidly builds a steep electrochemical gradient (low pH) to power ATP synthase efficiently. Students often overlook the physical link between compartment volume and proton-motive force.",
        hints: [
          "Recall how concentration depends on volume: C = n / V.",
          "If V is tiny, does it take many protons or relatively few protons to create a huge concentration difference?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Although lipids yield roughly twice as much energy per gram as carbohydrates, human skeletal muscle cells rely exclusively on carbohydrates rather than fatty acids during strictly **anaerobic** sprinting. Why?",
        options: [
          "Fatty acids cannot cross plasma membranes into muscle fibres under any physiological conditions",
          "Fatty acids yield fewer C–H bonds per gram than glucose during intense muscular contraction",
          "Fatty-acid β-oxidation produces acetyl-CoA, which requires the Krebs cycle and O₂-dependent ETC",
          "Anaerobic muscle enzymes convert fatty acids directly into toxic ethanol and carbon dioxide",
        ],
        answerIndex: 2,
        explanation:
          "Fatty acids are broken down via β-oxidation into 2C acetyl-CoA units that can be oxidised ONLY inside mitochondria via the Krebs cycle and aerobic ETC; they cannot generate ATP anaerobically via cytosolic glycolysis. A common trap is thinking fatty acids have lower energy density rather than recognizing their strict oxygen dependence.",
        hints: [
          "Where do the 2C acetyl-CoA units from fatty-acid β-oxidation enter cellular respiration?",
          "Which single respiratory pathway can still produce net ATP when O₂ is absent?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During synthesis of **2 molecules of glucose** ({{C_6H_12O_6}}) in the Calvin cycle, how many ATP molecules are consumed strictly for **regenerating RuBP** from triose phosphate (excluding the ATP used to reduce GP)?",
        options: [
          "12 ATP",
          "6 ATP",
          "24 ATP",
          "36 ATP",
        ],
        answerIndex: 0,
        explanation:
          "Per 1 glucose (6 CO₂ fixed), 12 ATP + 12 NADPH reduce 12 GP → 12 TP, and 6 ATP regenerate 6 RuBP from 10 TP (total = 18 ATP). For 2 glucose molecules, RuBP regeneration alone consumes 2 × 6 = 12 ATP. Tempting distractors include 36 ATP (total ATP for 2 glucose), 24 ATP (GP-reduction ATP for 2 glucose), and 6 ATP (regeneration for 1 glucose only).",
        hints: [
          "Recall the 1-glucose split: out of 18 total ATP per glucose, 12 ATP reduce GP and 6 ATP regenerate RuBP.",
          "Multiply the regeneration requirement per glucose (6 ATP) by 2 molecules of glucose.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "chemical-signaling-hl",
        question:
          "Epinephrine circulates uniformly through human blood plasma, yet it stimulates rapid glycogen breakdown in hepatocytes while provoking no response in neighbouring cells that lack β-adrenergic receptors. Why?",
        options: [
          "Capillary walls actively filter epinephrine molecules exclusively into liver sinusoids",
          "Hydrophilic epinephrine crosses only liver plasma membranes via simple lipid diffusion",
          "Non-target cells instantly digest circulating epinephrine with extracellular acetylcholinesterase",
          "Chemical signaling requires specific non-covalent binding to a complementary receptor protein",
        ],
        answerIndex: 3,
        explanation:
          "Ligand–receptor signaling is strictly specific: a cell responds to a circulating hormone only if it expresses the complementary receptor protein on its membrane (or inside the cell for steroids); cells lacking that receptor ignore the ligand entirely. Students sometimes wrongly assume hormones are physically steered through blood vessels only to target organs.",
        hints: [
          "Does the bloodstream deliver hormones only to target organs, or throughout the whole circulation?",
          "What specific membrane protein must a target cell express to detect epinephrine?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "chemical-signaling-hl",
        question:
          "How does a **nicotinic acetylcholine receptor** convert extracellular acetylcholine binding into rapid postsynaptic depolarization?",
        options: [
          "It activates a G-protein that stimulates adenylyl cyclase to synthesize cytoplasmic cAMP",
          "Binding of two ACh molecules changes its conformation, opening an integral pore for Na⁺ influx",
          "It autophosphorylates intracellular tyrosine residues to fuse GLUT4 vesicles with the membrane",
          "It transports intact acetylcholine molecules into the nucleus to activate sodium-channel genes",
        ],
        answerIndex: 1,
        explanation:
          "The nicotinic acetylcholine receptor is a ligand-gated ion channel: non-covalent binding of two ACh molecules induces a conformational shift that opens its central transmembrane channel, letting Na⁺ flood inward within milliseconds without any second messenger. A classic IB error is stating that ACh itself enters the cell or uses cAMP at a nicotinic receptor.",
        hints: [
          "Classify the nicotinic ACh receptor among the three transmembrane classes: ion channel, GPCR, or RTK?",
          "How many milliseconds does synaptic depolarization take — fast enough for a direct pore or a multi-step cascade?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "chemical-signaling-hl",
        question:
          "Within the epinephrine GPCR pathway of a hepatocyte, what is the direct biochemical function of the activated **G-protein**?",
        options: [
          "It hydrolyses glycogen directly into free glucose-1-phosphate inside the plasma membrane",
          "It transports epinephrine across the phospholipid bilayer into the hepatocyte nucleus",
          "It phosphorylates extracellular receptor tyrosine residues using cytoplasmic NADH",
          "It exchanges GDP for GTP upon receptor binding and activates membrane-bound adenylyl cyclase",
        ],
        answerIndex: 3,
        explanation:
          "When epinephrine binds the 7-transmembrane GPCR, the associated intracellular G-protein swaps bound GDP for GTP, switching ON and moving along the inner membrane leaflet to activate adenylyl cyclase (which then makes cAMP from ATP). Students frequently skip adenylyl cyclase and claim the G-protein makes cAMP or breaks down glycogen directly.",
        hints: [
          "Trace the exact relay order: GPCR → G-protein → which membrane-bound enzyme?",
          "What nucleotide switch activates a G-protein (GDP ↔ GTP)?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "chemical-signaling-hl",
        question:
          "Why is quorum-sensing regulation of bioluminescence in *Vibrio fischeri* inside the Hawaiian bobtail squid's ventral light organ ecologically adaptive for both partners?",
        options: [
          "Synchronized glow at high density camouflages the squid's shadow while saving bacterial ATP at low density",
          "Bioluminescence enables free-living single bacteria in open ocean water to photosynthesize glucose",
          "Autoinducer hormones kill rival marine predators by blocking voltage-gated Na⁺ channels",
          "Continuous luciferase transcription at low density warms seawater inside the squid's gills",
        ],
        answerIndex: 0,
        explanation:
          "In open seawater, a lone glowing bacterium would waste ATP producing invisible light; only at dense colony numbers inside the squid's ventral light organ does accumulated autoinducer activate *lux* genes synchronously, producing bright counter-illumination that hides the squid's shadow from predators below while the squid supplies nutrients to the bacteria.",
        hints: [
          "Would a single isolated bacterium glowing in the open ocean produce enough light to be useful?",
          "How does downward light emission from the squid's belly protect it against moonlit ocean surfaces?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "chemical-signaling-hl",
        question:
          "A skeletal muscle fibre displays 4000 functional insulin receptor tyrosine kinases on its plasma membrane. After a carbohydrate-rich meal, blood insulin produces **35% receptor occupancy**. How many receptors currently have bound insulin?",
        options: [
          "2600 receptors",
          "1143 receptors",
          "1400 receptors",
          "350 receptors",
        ],
        answerIndex: 2,
        explanation:
          "Bound receptors = 35% of 4000 = 0.35 × 4000 = 1400 receptors. A common careless error is reporting 2600 (the 65% unoccupied receptors) or misplacing a decimal point to get 350.",
        hints: [
          "Convert 35% to the decimal 0.35.",
          "Multiply 0.35 × 4000 (or compute 10% = 400, so 35% = 3.5 × 400).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "In multiple sclerosis, autoimmune attack progressively strips myelin sheaths off central nervous system axons while leaving neuronal cell bodies and synapses intact. Why does this impair motor coordination?",
        options: [
          "Loss of myelin permanently prevents acetylcholinesterase from hydrolysing neurotransmitters",
          "Stripped internodes allow ion current leakage, disrupting saltatory conduction so impulses slow or fail",
          "Without myelin, the resting membrane potential reverses permanently from −70 mV to +30 mV",
          "Demyelinated axons cannot synthesize ATP inside their cell-body mitochondria",
        ],
        answerIndex: 1,
        explanation:
          "Myelin insulates internodes so local depolarizing currents leap rapidly between nodes of Ranvier (saltatory conduction). When myelin is destroyed, currents leak across exposed internodal membranes that lack dense voltage-gated Na⁺ channels, drastically slowing or blocking action-potential propagation. Students sometimes wrongly blame synaptic enzymes when myelin loss is strictly an axonal conduction defect.",
        hints: [
          "What electrical function does the lipid-rich myelin sheath perform along axon internodes?",
          "If current leaks out before reaching the next node of Ranvier, can threshold still be crossed rapidly?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why does acetylcholine (ACh) NOT enter the cytoplasm of the postsynaptic neuron or muscle fibre to initiate depolarization?",
        options: [
          "Acetylcholine is immediately converted into sodium ions inside the synaptic cleft before binding",
          "Voltage-gated Ca²⁺ channels on the postsynaptic membrane actively pump ACh back into vesicles",
          "Myelin sheaths covering the postsynaptic receptors repel all hydrophilic neurotransmitters",
          "Acetylcholine binds extracellular ligand-gated receptor sites, opening pores through which Na⁺ enters",
        ],
        answerIndex: 3,
        explanation:
          "ACh is a hydrophilic ligand that binds solely to extracellular binding pockets on postsynaptic ligand-gated Na⁺ channels; it is the influx of Na⁺ ions through the opened channels — never ACh entering the cell — that depolarizes the postsynaptic membrane. Saying 'ACh diffuses into the postsynaptic neuron' is a common exam mistake and does not earn the mark.",
        hints: [
          "What exact charged particle crosses the postsynaptic membrane to raise voltage toward −55 mV?",
          "Does ACh cross the postsynaptic bilayer, or stay on the outside bound to its receptor?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "neural-signaling",
        question:
          "What is the specific biological role of **nociceptors** within mammalian peripheral tissues?",
        options: [
          "Secreting inhibitory GABA across neuromuscular junctions to relax skeletal muscles",
          "Producing insulating myelin sheaths around unmyelinated pain fibres in skin",
          "Detecting tissue-damaging stimuli and initiating pain action potentials toward the CNS",
          "Hydrolysing local anaesthetics such as lidocaine before depolarization reaches threshold",
        ],
        answerIndex: 2,
        explanation:
          "Nociceptors are specialized sensory nerve endings that detect harmful mechanical, thermal, or chemical tissue damage and transmit action potentials along sensory axons to the central nervous system, where pain is perceived. Students occasionally confuse nociceptors with nicotinic ACh receptors because both terms start with 'n-'.",
        hints: [
          "The root 'noci-' comes from Latin nocere, meaning 'to harm or injure'.",
          "Which sensory receptors initiate pain signals when skin is burned or cut?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "A myelinated mammalian axon has an absolute refractory period of **2.0 ms**, during which inactivated {{Na^+}} channels prevent any new action potential from starting. What is its maximum theoretical firing frequency?",
        options: [
          "500 Hz",
          "200 Hz",
          "0.5 Hz",
          "2000 Hz",
        ],
        answerIndex: 0,
        explanation:
          "Convert 2.0 ms into seconds: 2.0 / 1000 = 0.0020 s. Maximum firing frequency f_max = 1 / T = 1 / 0.0020 = 500 impulses per second (500 Hz). Failing to convert milliseconds to seconds yields the classic trap answer 0.5 Hz (which is actually impulses per millisecond).",
        hints: [
          "Recall that frequency in hertz (s⁻¹) equals 1 divided by period in SECONDS.",
          "Equivalently, divide 1000 ms (one second) by 2.0 ms per impulse.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "neural-signaling",
        question:
          "Which row accurately pairs excitatory and inhibitory neurotransmitters with the postsynaptic ion channel flux they trigger?",
        options: [
          "Glutamate opens Cl⁻ channels producing an EPSP; GABA opens Na⁺ channels producing an IPSP",
          "Glutamate or ACh opens Na⁺ channels producing an EPSP; GABA opens Cl⁻ or K⁺ channels producing an IPSP",
          "GABA opens Ca²⁺ channels producing an EPSP; ACh closes K⁺ channels producing an IPSP",
          "ACh opens Cl⁻ channels producing an EPSP; glutamate pumps 3 Na⁺ out producing an IPSP",
        ],
        answerIndex: 1,
        explanation:
          "Excitatory neurotransmitters such as acetylcholine and glutamate open ligand-gated Na⁺ channels (Na⁺ influx → depolarization = EPSP), whereas inhibitory neurotransmitters such as GABA open Cl⁻ channels (Cl⁻ influx) or K⁺ channels (K⁺ efflux), hyperpolarizing the postsynaptic membrane (IPSP). A frequent trap is reversing which neurotransmitter opens Cl⁻ vs Na⁺ channels.",
        hints: [
          "Match EPSP (more positive inside → Na⁺ entering) vs IPSP (more negative inside → Cl⁻ entering or K⁺ leaving).",
          "Recall that GABA is the primary inhibitory neurotransmitter named in the guide.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "enzymes-metabolism",
        question:
          "When an aqueous catalase enzyme is heated to 85 °C and loses its catalytic function permanently, which molecular bonds are primarily disrupted?",
        options: [
          "Covalent peptide bonds linking consecutive amino acids along the primary polypeptide chain",
          "Covalent phosphodiester bonds connecting sugar and phosphate groups in the enzyme backbone",
          "Covalent glycosidic bonds holding branched polysaccharide chains around the active site",
          "Hydrogen bonds, ionic bonds, and hydrophobic interactions maintaining the 3D tertiary structure",
        ],
        answerIndex: 3,
        explanation:
          "Thermal denaturation increases atomic vibration sufficiently to break weak intramolecular interactions — hydrogen bonds, ionic bonds, and hydrophobic interactions — that stabilize tertiary folding and active-site geometry. Covalent peptide bonds in the primary structure remain intact at 85 °C.",
        hints: [
          "Recall which level of protein structure directly creates the 3D shape of an enzyme's active site.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "According to the induced-fit model of enzyme catalysis, what happens immediately when a specific substrate binds to an enzyme's active site?",
        options: [
          "The substrate permanently fuses with the enzyme to form an irreversible covalent polymer",
          "The active site undergoes a subtle conformational change that strains substrate bonds toward the transition state",
          "The rigid active site remains completely unchanged while releasing ATP to heat the substrate",
          "The enzyme unfolds into a linear polypeptide chain so the substrate can slide along its length",
        ],
        answerIndex: 1,
        explanation:
          "In the induced-fit model, initial substrate binding induces a slight conformational shift in both the enzyme's active site and the substrate. This aligns catalytic R-groups and strains specific substrate bonds, lowering the activation energy needed to reach the transition state without consuming the enzyme or requiring ATP.",
        hints: [
          "Contrast a rigid lock-and-key fit with a flexible active site that adapts around its substrate.",
          "How does straining bonds in the bound substrate help the reaction proceed faster?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "enzymes-metabolism",
        question:
          "Pepsin functions optimally around pH 2 in the human stomach, whereas trypsin functions optimally around pH 8 in the small intestine. What accounts for this difference in optimum pH?",
        options: [
          "Each enzyme possesses active-site R-groups whose charge distribution yields functional folding at its native pH",
          "Pepsin is composed of lipids resistant to acid, whereas trypsin is composed of globular proteins",
          "Trypsin operates at a higher body temperature in the small intestine than pepsin does in the stomach",
          "Pepsin catalyses anabolic condensation reactions, whereas trypsin catalyses catabolic hydrolysis reactions",
        ],
        answerIndex: 0,
        explanation:
          "Both pepsin and trypsin are globular protease proteins functioning at 37 °C to hydrolyse polypeptides, yet their different amino-acid sequences produce distinct R-group ionizations. Pepsin's active site folds correctly under strongly acidic conditions (pH 2), whereas trypsin's active site retains its functional charge pattern at mildly alkaline pH 8.",
        hints: [
          "Are both pepsin and trypsin proteases acting at 37 °C?",
          "Link optimum pH to the amino-acid R-group charges that maintain active-site shape and catalysis.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        question:
          "A sample of salivary amylase is cooled from 37 °C down to 4 °C, causing starch digestion to nearly stop. When the sample is gently warmed back to 37 °C, full activity returns. What explains this observation?",
        options: [
          "Cooling to 4 °C breaks peptide bonds temporarily, and warming back to 37 °C re-forms them",
          "Low temperature denatures the active site reversibly until body warmth re-synthesizes new enzymes",
          "Low temperature decreases kinetic energy and collision frequency without denaturing the active site",
          "Starch solidifies into cellulose at 4 °C and reverts to soluble starch only above 35 °C",
        ],
        answerIndex: 2,
        explanation:
          "Chilling an enzyme reduces molecular kinetic energy, lowering the frequency and energy of enzyme–substrate collisions so reaction rate slows dramatically. Because cooling does not break the intramolecular bonds stabilizing tertiary structure, the active site is NOT denatured and normal activity resumes upon warming.",
        hints: [
          "Does refrigeration denature globular enzymes?",
          "Connect lower temperature directly to molecular kinetic energy and collision frequency.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q25",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "enzymes-metabolism",
        question:
          "When investigating the effect of substrate concentration on catalase activity, why do biologists calculate the **initial** reaction rate from the tangent at {{t = 0}} rather than measuring average rate over 10 minutes?",
        options: [
          "Catalase requires 10 minutes at room temperature before any active sites can bind hydrogen peroxide",
          "Product formation is always faster after 10 minutes because accumulated oxygen heats the mixture",
          "Temperature fluctuates most rapidly during the first second and stabilizes only after 10 minutes",
          "At {{t = 0}} the exact starting substrate concentration is known before substrate depletion slows the rate",
        ],
        answerIndex: 3,
        explanation:
          "As an enzyme reaction progresses, substrate is consumed and its concentration drops below the initial value, causing the rate to slow over time. Taking the initial rate at t = 0 guarantees that the measured rate reflects the controlled starting substrate concentration before depletion or product buildup interferes.",
        hints: [
          "What happens to substrate concentration as the reaction runs for several minutes?",
          "Why does a product-versus-time graph curve downward and flatten as time increases?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q26",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Which statement correctly compares aerobic cell respiration with anaerobic cell respiration of one molecule of glucose?",
        options: [
          "Aerobic respiration requires oxygen and yields far more ATP across cytosol and mitochondria than anaerobic respiration",
          "Anaerobic respiration occurs inside mitochondria and yields more ATP per glucose than aerobic respiration",
          "Aerobic respiration releases lactate as its primary waste product while anaerobic respiration releases water",
          "Both aerobic and anaerobic respiration require molecular oxygen and generate identical net amounts of ATP",
        ],
        answerIndex: 0,
        explanation:
          "Aerobic respiration completely oxidises glucose using oxygen across the cytosol and mitochondria (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O), yielding ~32–36 ATP per glucose. Anaerobic respiration occurs without oxygen exclusively in the cytosol, yielding only 2 net ATP per glucose alongside lactate (mammals) or ethanol + CO₂ (yeast).",
        hints: [
          "Compare oxygen requirement, cellular location, and relative ATP yield between aerobic and anaerobic respiration.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During an all-out 100 m sprint, why do human thigh muscle fibres rely heavily on anaerobic cell respiration despite its much lower ATP yield per glucose?",
        options: [
          "Anaerobic respiration converts lactate directly into oxygen inside muscle mitochondria",
          "Anaerobic respiration yields 36 ATP per glucose faster than oxygen can diffuse into lungs",
          "Anaerobic respiration supplies rapid bursts of ATP in the cytosol when oxygen delivery cannot meet demand",
          "Muscle cells permanently lack mitochondria and can never carry out aerobic cell respiration",
        ],
        answerIndex: 2,
        explanation:
          "During maximum-intensity sprinting, ATP demand outstrips the circulatory system's rate of oxygen delivery to muscle fibres. Anaerobic respiration generates 2 net ATP per glucose very rapidly in the cytosol (producing lactate) to sustain intense contraction briefly until oxygen becomes available again.",
        hints: [
          "Consider the speed of ATP demand during a 10-second sprint compared with oxygen delivery rate.",
          "Remember that muscle fibres still possess mitochondria and use aerobic respiration at lower intensities.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "In a simple respirometer setup measuring aerobic oxygen uptake by germinating barley seeds, why is an identical second tube containing glass beads of equal volume and KOH run simultaneously?",
        options: [
          "Glass beads release oxygen at a constant rate to calibrate the potassium hydroxide pellets",
          "Glass beads absorb excess carbon dioxide that the potassium hydroxide fails to trap",
          "The glass-bead control corrects for volume shifts caused by ambient temperature or pressure changes",
          "The glass-bead control supplies water vapour to keep the germinating barley seeds moist",
        ],
        answerIndex: 2,
        explanation:
          "Non-living glass beads match the volume of the seeds without respiring, functioning as a thermobarometer control. Any droplet movement in the control tube reflects physical gas expansion or contraction from external temperature or atmospheric pressure fluctuations, which can be subtracted from the experimental tube reading.",
        hints: [
          "What non-biological physical variables can cause trapped air in a sealed glass tube to expand or contract?",
          "Why must the control contain an inert solid of the same volume as the seeds?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "How do accessory photosynthetic pigments such as carotenes and xanthophylls improve a leaf's overall photosynthetic efficiency?",
        options: [
          "They reflect blue and red light back out of the leaf so chlorophyll a avoids overheating",
          "They directly convert green wavelengths into glucose without requiring carbon dioxide",
          "They replace chlorophyll a completely in shade leaves so green light is absorbed most strongly",
          "They absorb additional blue-green wavelengths weakly absorbed by chlorophyll, broadening the action spectrum",
        ],
        answerIndex: 3,
        explanation:
          "Accessory carotenoids absorb light across blue and blue-green wavelengths where chlorophyll a absorption dips, passing harvested energy to photosynthesis and broadening the leaf's action spectrum. Leaves still appear green because green wavelengths (~550 nm) are largely reflected and transmitted.",
        hints: [
          "Compare the width of the leaf action spectrum against the absorption spectrum of purified chlorophyll a alone.",
          "Which wavelengths do yellow-orange carotenoids absorb strongly?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "On a paper chromatogram of crushed geranium leaves, a yellow xanthophyll band migrates **4.2 cm** from the pencil origin while the solvent front travels **7.5 cm**. What is the {{R_f}} value of this pigment?",
        options: [
          "0.56",
          "1.79",
          "0.56 cm",
          "0.33",
        ],
        answerIndex: 0,
        explanation:
          "Retention factor Rf = distance travelled by pigment ÷ distance travelled by solvent front = 4.2 cm ÷ 7.5 cm = 0.56. Because cm ÷ cm cancels out, Rf is strictly dimensionless (no units) and always lies between 0 and 1. Dividing solvent front by pigment distance yields the invalid value 1.79.",
        hints: [
          "Apply the formula Rf = (distance moved by pigment) ÷ (distance moved by solvent front).",
          "Check whether a retention factor carries units like cm or is a unitless ratio.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q31",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Why do plant ecologists invest in Free-Air {{CO_2}} Enrichment (FACE) rings in open forests and croplands rather than relying solely on enclosed greenhouse chambers to forecast future ecosystem photosynthesis?",
        options: [
          "FACE rings eliminate all wind and rainfall so atmospheric temperature stays strictly constant at 25 °C",
          "Enclosed greenhouses prevent visible sunlight from reaching chlorophyll molecules inside plant leaves",
          "FACE rings elevate {{CO_2}} under natural field weather, soil nutrient limits, and biotic interactions",
          "FACE rings remove atmospheric oxygen completely so plants cannot waste carbon through respiration",
        ],
        answerIndex: 2,
        explanation:
          "FACE experiments release controlled CO₂ plumes across open-air rings of mature vegetation without walls or roofs. This reveals whether elevated CO₂ genuinely increases long-term photosynthesis and carbon storage under realistic soil nutrient availability, drought, temperature swings, and herbivory that artificial potted greenhouses mask.",
        hints: [
          "Think about ecological constraints (soil nitrogen, water, wind, pests) that differ between a greenhouse pot and a mature forest.",
          "What does the word 'Free-Air' emphasize about FACE experimental design?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q32",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "neural-signaling",
        question:
          "Which statement correctly distinguishes the dendrites from the axon of a typical motor neuron?",
        options: [
          "Dendrites are surrounded by a myelin sheath, whereas the axon is never myelinated",
          "Dendrites are multiple short branched fibres that receive signals, whereas the axon is a single long fibre that carries impulses to its terminals",
          "Dendrites contain the nucleus of the neuron, whereas the axon contains all of the mitochondria",
          "Dendrites release neurotransmitter onto effector cells, whereas the axon only receives neurotransmitter",
        ],
        answerIndex: 1,
        explanation:
          "A neuron has a cell body containing the nucleus, with nerve fibres projecting from it. Dendrites are multiple short, branched fibres that receive signals and conduct them toward the cell body; the axon is a single elongated fibre that conducts impulses away from the cell body to its terminals, where neurotransmitter is released. The nucleus lies in the cell body, not in the dendrites.",
        hints: [
          "How many axons does a typical motor neuron have, and how does its length compare with that of a dendrite?",
          "Which fibres bring signals toward the cell body, and which fibre carries impulses away from it?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q33",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "neural-signaling",
        question:
          "Which chronological sequence accurately describes signal transmission across a chemical cholinergic synapse?",
        options: [
          "ACh enters presynaptic knob → Na⁺ vesicles undergo exocytosis → Ca²⁺ binds postsynaptic receptors",
          "Action potential jumps electrically across cleft → postsynaptic Ca²⁺ influx → ACh pumped into cleft",
          "Vesicles release Ca²⁺ into cleft → Ca²⁺ diffuses across cleft → postsynaptic K⁺ channels open",
          "Action potential opens presynaptic {{Ca^(2+)}} channels → {{Ca^(2+)}} influx triggers ACh exocytosis → ACh opens postsynaptic {{Na^+}} channels",
        ],
        answerIndex: 3,
        explanation:
          "When an action potential arrives at the presynaptic terminal, voltage-gated Ca²⁺ channels open and Ca²⁺ diffuses inward. Elevated intracellular Ca²⁺ causes synaptic vesicles to fuse with the presynaptic membrane (exocytosis), releasing acetylcholine (ACh) to diffuse across the cleft and open ligand-gated Na⁺ channels on the postsynaptic membrane.",
        hints: [
          "Identify which specific ion enters the presynaptic terminal to trigger vesicle exocytosis.",
          "Track the neurotransmitter from presynaptic vesicles to postsynaptic ligand-gated Na⁺ channels.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q34",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Immediately after acetylcholine binds receptors on a postsynaptic membrane, what happens to acetylcholine in the synaptic cleft of a healthy synapse?",
        options: [
          "Acetylcholinesterase hydrolyses it into acetate and choline, closing postsynaptic {{Na^+}} channels while choline is recycled",
          "It diffuses through open {{Na^+}} channels into the postsynaptic cytoplasm to serve as a respiratory substrate",
          "It remains permanently covalently bound to postsynaptic receptors so the membrane stays depolarized",
          "Presynaptic {{Ca^(2+)}} pumps pull intact acetylcholine molecules back across the cleft by osmosis",
        ],
        answerIndex: 0,
        explanation:
          "The enzyme acetylcholinesterase (AChE) in the synaptic cleft rapidly hydrolyses acetylcholine into inactive acetate and choline. This clears ACh from postsynaptic receptors so ligand-gated Na⁺ channels close and stimulation terminates cleanly, while choline is taken back into the presynaptic terminal to resynthesize ACh.",
        hints: [
          "Name the cleft enzyme responsible for stopping continuous postsynaptic stimulation.",
          "Remember that acetylcholine never enters the postsynaptic neuron — only Na⁺ ions enter!",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q35",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "Measurements on non-myelinated nerve fibres show a strong positive correlation between fibre diameter and conduction speed. A squid has ordinary non-myelinated fibres about 1 µm in diameter and giant non-myelinated fibres about 500 µm in diameter. What is predicted for nerve impulses in the giant fibres?",
        options: [
          "They travel more slowly, because ions take longer to diffuse across the wider fibre",
          "They travel at the same speed, because only myelination can alter conduction speed",
          "They travel much faster, allowing a rapid escape response",
          "They cannot be propagated, because fibres wider than 100 µm cannot maintain a resting potential",
        ],
        answerIndex: 2,
        explanation:
          "A positive correlation means conduction speed rises as fibre diameter rises, so the giant fibres conduct much faster (roughly 20–25 m s⁻¹, compared with about 1 m s⁻¹ or less in the 1 µm fibres). A wider fibre offers less resistance to the flow of ions along its interior. This lets the squid contract its mantle muscles quickly to escape predators without needing myelin.",
        hints: [
          "In a positive correlation, what happens to one variable as the other increases?",
          "Wider non-myelinated fibres offer less resistance to ion flow along the fibre. What does that do to conduction speed?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m5-q36",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "A nerve signal travels along a **0.80 m** myelinated pathway at a speed of **80 m s⁻¹** and crosses **3** chemical synapses in series, each introducing a **0.7 ms** synaptic delay. What is the total transmission time?",
        options: [
          "10.0 ms",
          "12.1 ms",
          "10.7 ms",
          "3.1 ms",
        ],
        answerIndex: 1,
        explanation:
          "Axonal conduction time = d / v = 0.80 m ÷ 80 m s⁻¹ = 0.010 s = 10.0 ms. Total synaptic delay across 3 synapses = 3 × 0.7 ms = 2.1 ms. Adding both components gives 10.0 + 2.1 = 12.1 ms. Counting only one synapse yields 10.7 ms, while omitting synaptic delays altogether yields 10.0 ms.",
        hints: [
          "Compute axonal travel time using t = d / v and convert seconds into milliseconds.",
          "Multiply the 0.7 ms synaptic delay by 3 synapses, then add it to the axonal conduction time.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 6: MCQ PAPER 6 — HL MASTERY & DATA ANALYSIS: KINETICS, CHEMIOSMOSIS, SIGNALING & INTEGRATION
  // answerIndex: [0, 3, 1, 2, 3, 0, 2, 1, 3, 2, 0, 1, 2, 3, 0, 1, 2, 0, 3, 1] (5,5,5,5)
  // =========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-m6",
    title: "MCQ Set 6 · HL Mastery & Data Analysis: Kinetics, Chemiosmosis, Signaling & Integration",
    level: "HL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "enzymes-metabolism",
        question:
          "Two enzymes catalyse the same reaction with identical {{V_max}} values. Enzyme A has {{K_m = 2.0 mmol dm^(-3)}} whereas Enzyme B has {{K_m = 15.0 mmol dm^(-3)}}. What does this kinetic comparison reveal?",
        options: [
          "Enzyme A reaches half-Vmax at a much lower [S], showing higher apparent substrate affinity than Enzyme B",
          "Enzyme B binds the substrate more tightly because a higher Km signifies stronger active-site fit",
          "Enzyme A must be denatured at physiological substrate levels because its Km is smaller",
          "Enzyme B operates at a lower activation energy because it requires more substrate to saturate",
        ],
        answerIndex: 0,
        explanation:
          "Km is the substrate concentration required to achieve ½ Vmax; a LOWER Km (2.0 vs 15.0 mmol dm⁻³) means less substrate is needed to saturate half the active sites, indicating higher apparent affinity for the substrate. Students very often reverse this inverse relationship and assume 'bigger Km = better binding'.",
        hints: [
          "Recall the operational definition of Km: the substrate concentration [S] where v = ½ Vmax.",
          "If Enzyme A needs only 2.0 mmol dm⁻³ while Enzyme B needs 15.0 mmol dm⁻³ to reach half-maximal speed, which grabs the substrate more readily?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "enzymes-metabolism",
        question:
          "An enzyme follows Michaelis–Menten kinetics with uninhibited {{V_max = 80 μmol min^(-1)}} and {{K_m = 5.0 mmol dm^(-3)}}. A pure non-competitive inhibitor lowers {{V_max}} to {{48 μmol min^(-1)}} while leaving {{K_m}} unchanged. What is the inhibited reaction velocity at {{[S] = 5.0 mmol dm^(-3)}}?",
        options: [
          "40 μmol min⁻¹",
          "48 μmol min⁻¹",
          "16 μmol min⁻¹",
          "24 μmol min⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Because [S] = 5.0 mmol dm⁻³ equals Km exactly, the reaction velocity is strictly ½ of the new Vmax: v = (48 × 5) / (5 + 5) = 24 μmol min⁻¹. Common traps include taking half of the uninhibited Vmax (40) or reporting the new Vmax itself (48) without halving it at [S] = Km.",
        hints: [
          "Notice that the chosen substrate concentration [S] = 5.0 mmol dm⁻³ is EQUAL to Km!",
          "By definition, what fraction of Vmax is achieved whenever [S] = Km? Apply that to the inhibited Vmax (48).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "Statin drugs competitively inhibit HMG-CoA reductase in hepatocytes. If intracellular concentrations of the natural substrate HMG-CoA rose dramatically while statin concentration stayed fixed, why would cholesterol synthesis recover toward normal {{V_max}}?",
        options: [
          "Excess HMG-CoA covalently cleaves statin molecules into inactive cholesterol precursors",
          "Excess HMG-CoA outcompetes reversible statin molecules for occupancy of the enzyme's active site",
          "High HMG-CoA binds an allosteric site on the statin drug and denatures it permanently",
          "Excess HMG-CoA shifts the pathway from linear synthesis into cyclic photophosphorylation",
        ],
        answerIndex: 1,
        explanation:
          "Because statins are reversible competitive inhibitors occupying the active site, high concentrations of the natural substrate HMG-CoA increase the probability of substrate-active-site collisions, outcompeting the drug and restoring velocity toward Vmax. Students sometimes mistake statins for irreversible covalent drugs like penicillin.",
        hints: [
          "Where do statins bind on HMG-CoA reductase — the active site or an allosteric site?",
          "In reversible active-site competition, what happens when substrate molecules hugely outnumber inhibitor molecules?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "enzymes-metabolism",
        question:
          "At a high substrate concentration equal to {{20 * K_m}}, adding Inhibitor Y reduces an enzyme's initial velocity by 50%. Raising substrate concentration five-fold to {{100 * K_m}} still leaves the initial velocity reduced by 50%. What can be deduced about Inhibitor Y?",
        options: [
          "Inhibitor Y is a competitive inhibitor that structurally mimics the substrate at the active site",
          "Inhibitor Y raises apparent Km while allowing the enzyme to reach its full original Vmax",
          "Inhibitor Y acts as a non-competitive inhibitor binding an allosteric site distinct from the active site",
          "Inhibitor Y is an enzyme activator that stabilizes the enzyme–substrate transition state",
        ],
        answerIndex: 2,
        explanation:
          "If Inhibitor Y were competitive, raising [S] from 20 Km to 100 Km would markedly lower percentage inhibition as substrate outcompeted it; constant 50% inhibition regardless of excess [S] proves non-competitive allosteric inhibition lowering Vmax. A common slip is failing to check whether increasing [S] actually reduces percentage inhibition.",
        hints: [
          "Did increasing substrate concentration five-fold at high [S] relieve the 50% inhibition at all?",
          "Which inhibition mode CANNOT be overcome by raising [S]?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        question:
          "Why does bacterial end-product feedback regulation of **threonine deaminase** by **isoleucine** depend on reversible non-covalent allosteric binding rather than permanent covalent modification?",
        options: [
          "Covalent bonds cannot form between any amino acid and an enzyme inside prokaryotic cells",
          "Non-covalent binding raises the activation energy permanently so threonine turns into glucose",
          "Reversible binding destroys threonine deaminase immediately so bacteria save amino acids",
          "Isoleucine can dissociate when cellular levels drop, allowing synthesis to resume without making new enzyme",
        ],
        answerIndex: 3,
        explanation:
          "Feedback regulation must switch pathways OFF during surplus and rapidly back ON during demand: weak non-covalent allosteric binding lets isoleucine unbind as soon as intracellular isoleucine falls, restoring threonine deaminase's active-site shape immediately without wasting energy resynthesizing enzyme. Contrast this with irreversible covalent penicillin binding.",
        hints: [
          "Think about what the bacterium needs to happen five minutes later when its isoleucine reserve runs low.",
          "If isoleucine bonded covalently like penicillin, could the existing threonine deaminase ever turn back ON?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "How does the metabolic effect of **cyanide** (which blocks electron transfer to {{O_2}} at Complex IV of the mitochondrial ETC) differ from an **uncoupling protein** such as thermogenin (which makes the inner membrane leaky to {{H^+}})?",
        options: [
          "Cyanide halts both ATP synthesis and O₂ uptake, whereas an uncoupler collapses ATP while increasing O₂ uptake and heat",
          "Cyanide accelerates O₂ uptake and heat output, whereas an uncoupler halts electron flow completely",
          "Both cyanide and thermogenin double ATP synthesis by opening extra channels in ATP synthase",
          "Cyanide affects only cytosolic glycolysis, whereas thermogenin blocks RuBisCO inside chloroplasts",
        ],
        answerIndex: 0,
        explanation:
          "Blocking the terminal ETC carrier with cyanide stops electron flow entirely, halting both O₂ reduction and H⁺ pumping (stopping ATP synthesis and O₂ uptake). An uncoupler leaves electron flow running freely without proton back-pressure, so ATP synthesis collapses while O₂ consumption and heat production surge. Students often lump all mitochondrial toxins together as 'decreasing O₂ consumption'.",
        hints: [
          "Trace electron flow to O₂ in BOTH scenarios: does cyanide block electron transfer to O₂, or speed it up?",
          "Now ask what happens to electron flow to O₂ when protons leak back into the matrix through thermogenin.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "When **3 molecules of pyruvate (3C)** enter the mitochondrial matrix and undergo complete aerobic oxidation via the link reaction and Krebs cycle, how many molecules of {{CO_2}} and NADH are produced in total?",
        options: [
          "6 CO₂ and 9 NADH",
          "18 CO₂ and 24 NADH",
          "9 CO₂ and 12 NADH",
          "9 CO₂ and 15 NADH",
        ],
        answerIndex: 2,
        explanation:
          "Per single pyruvate: link reaction yields 1 CO₂ + 1 NADH, and one Krebs cycle turn yields 2 CO₂ + 3 NADH → subtotal = 3 CO₂ + 4 NADH per pyruvate. For 3 pyruvates: 3 × 3 = 9 CO₂ and 3 × 4 = 12 NADH. Watch the classic traps: doubling unnecessarily as if 3 glucose entered (18 CO₂, 24 NADH), omitting the link reaction (6 CO₂, 9 NADH), or wrongly adding cytosolic glycolysis NADH (15 NADH).",
        hints: [
          "Check the starting substrate carefully: 3 molecules of PYRUVATE (not 3 molecules of glucose!).",
          "Sum link reaction (1 CO₂, 1 NADH) + Krebs cycle (2 CO₂, 3 NADH) per pyruvate, then multiply by 3.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "Why do both eukaryotic **mitochondria** and **chloroplasts** synthesize ATP via Peter Mitchell's chemiosmotic proton-gradient mechanism across internal membranes?",
        options: [
          "Both organelles bud continuously off the nuclear envelope during eukaryotic mitosis",
          "Both evolved via endosymbiosis from ancestral prokaryotes using membrane ETCs and ATP synthase",
          "Both organelles use identical chlorophyll pigments to split water and reduce molecular oxygen",
          "Both rely exclusively on anaerobic glycolysis inside their outer phospholipid membranes",
        ],
        answerIndex: 1,
        explanation:
          "Mitochondria and chloroplasts both descended through endosymbiosis from free-living prokaryotes (aerobic bacteria and photosynthetic cyanobacteria) that already coupled membrane electron transport chains to proton gradients and ATP synthase. A common misconception is assuming their internal membranes originate from the eukaryotic nucleus or share the same terminal acceptor.",
        hints: [
          "Recall the evolutionary origin of mitochondria and chloroplasts inside ancestral eukaryotic cells.",
          "What shared bioenergetic machinery did ancestral aerobic and photosynthetic bacteria already possess?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "In the Calvin cycle, fixing 6 molecules of {{CO_2}} onto 6 RuBP (5C) generates 12 triose phosphate (3C) molecules containing 36 carbon atoms in total. How are those 36 carbons partitioned between net hexose export and RuBP regeneration?",
        options: [
          "18 carbons exit as 3 glucose molecules and 18 carbons regenerate 3 RuBP",
          "12 carbons exit as 2 glucose molecules and 24 carbons regenerate 6 RuBP",
          "3 carbons exit as 1 triose phosphate and 33 carbons regenerate 11 RuBP",
          "6 carbons exit as 2 triose phosphates (1 glucose) and 30 carbons regenerate 6 RuBP",
        ],
        answerIndex: 3,
        explanation:
          "Out of 12 TP (36C), exactly 2 TP (6C) exit to build 1 molecule of glucose (matching the 6 fixed CO₂ carbons!), while the remaining 10 TP (30C) undergo ATP-driven rearrangement to regenerate 6 molecules of 5C RuBP (6 × 5C = 30C). Conservation of carbon immediately eliminates options whose exported carbons do not equal the 6 newly fixed CO₂ carbons.",
        hints: [
          "Apply conservation of carbon: if 6 new carbons enter as 6 CO₂, how many carbons can leave as net product per cycle?",
          "Verify that regenerated RuBP carbons equal 6 × 5C = 30 carbons (= 10 TP).",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        question:
          "During bright illumination, why does the pH inside the **thylakoid lumen** drop well below the pH of the surrounding chloroplast stroma?",
        options: [
          "RuBisCO secretes acidic glycerate 3-phosphate directly across the thylakoid membrane into the lumen",
          "ATP synthase actively pumps H⁺ ions from the stroma into the thylakoid lumen using NADPH",
          "Photolysis of water releases H⁺ inside the lumen while the thylakoid ETC pumps additional H⁺ from the stroma",
          "Carbon dioxide dissolves inside the lumen to form lactic acid during cyclic photophosphorylation",
        ],
        answerIndex: 2,
        explanation:
          "Two processes acidify the thylakoid lumen simultaneously: photolysis of water (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) releases protons directly into the lumen, and the ETC between PSII and PSI actively pumps H⁺ from the stroma into the lumen. A frequent mistake is reversing ATP synthase's direction — protons diffuse OUT of the lumen into the stroma through ATP synthase.",
        hints: [
          "Recall that lower pH means HIGHER H⁺ concentration.",
          "Identify BOTH sources that increase [H⁺] inside the thylakoid lumen during light-dependent reactions.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "chemical-signaling-hl",
        question:
          "Researchers pre-treat liver cells with a specific inhibitor of **protein kinase A (PKA)**, then add either epinephrine OR membrane-permeable cAMP. Neither treatment triggers glycogen breakdown. What does this experiment confirm?",
        options: [
          "Protein kinase A acts downstream of both the GPCR and cAMP in the phosphorylation cascade",
          "Epinephrine crosses the plasma membrane directly and binds PKA inside the hepatocyte nucleus",
          "Membrane-permeable cAMP breaks down glycogen directly without needing any kinase enzymes",
          "Adenylyl cyclase acts downstream of PKA and is irreversibly denatured by extracellular epinephrine",
        ],
        answerIndex: 0,
        explanation:
          "In the epinephrine cascade (GPCR → G-protein → adenylyl cyclase → cAMP → PKA → glycogen phosphorylase), adding cAMP bypasses an upstream adenylyl cyclase block, yet CANNOT bypass a downstream PKA block because cAMP depends on functional PKA to phosphorylate downstream enzymes. Students frequently confuse bypassing an upstream block with bypassing a downstream block.",
        hints: [
          "Write out the cascade order: epinephrine → GPCR → G-protein → adenylyl cyclase → cAMP → PKA → glycogen phosphorylase.",
          "If you block step 6 (PKA), can adding step 5 (cAMP) get past the roadblock?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "chemical-signaling-hl",
        question:
          "Treating uterine cells with a drug that blocks **RNA polymerase** abolishes their cellular response to **oestradiol**, whereas treating liver cells with the same drug has no effect on rapid **epinephrine**-triggered glycogen breakdown. What explains this difference?",
        options: [
          "Liver cells do not contain nuclear DNA or RNA polymerase inside their hepatocytes",
          "Oestradiol acts via gene transcription to make new proteins, whereas epinephrine modifies pre-existing enzymes",
          "Epinephrine inhibits RNA polymerase naturally so liver cells switch to steroid receptors instead",
          "Oestradiol binds plasma-membrane GPCRs whose cAMP second messenger is made by RNA polymerase",
        ],
        answerIndex: 1,
        explanation:
          "Hydrophobic oestradiol forms a nuclear hormone–receptor complex acting as a transcription factor that requires RNA polymerase to transcribe new target mRNAs, so blocking RNA polymerase abolishes its action. Epinephrine activates pre-existing glycogen phosphorylase via a cAMP phosphorylation cascade without needing transcription. Students often forget that steroid responses strictly require transcription and translation.",
        hints: [
          "What enzyme does an intracellular steroid hormone–receptor complex recruit at DNA hormone-response elements?",
          "Does epinephrine need to synthesize brand-new glycogen phosphorylase molecules, or switch ON molecules already present?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "chemical-signaling-hl",
        question:
          "How does initial signal transduction by an **insulin receptor tyrosine kinase** differ mechanically from that of an **epinephrine GPCR**?",
        options: [
          "The insulin receptor sits inside the nucleus whereas the epinephrine GPCR spans the plasma membrane",
          "The insulin receptor opens a direct Na⁺ channel pore whereas the epinephrine GPCR opens Cl⁻ pores",
          "Insulin triggers autophosphorylation of paired intracellular tyrosine domains rather than G-protein/cAMP activation",
          "Insulin hydrolyses cAMP into ADP whereas epinephrine synthesizes GLUT4 transporters directly from glycogen",
        ],
        answerIndex: 2,
        explanation:
          "Both receptors are transmembrane proteins for hydrophilic ligands, but insulin binds paired receptor tyrosine kinase subunits triggering intracellular tyrosine autophosphorylation (leading to GLUT4 exocytosis), whereas epinephrine activates a 7-transmembrane GPCR coupled to a G-protein and adenylyl cyclase (generating cAMP). A common slip is claiming insulin uses a GPCR and cAMP.",
        hints: [
          "Check the receptor class for each hormone: insulin = RTK; epinephrine = GPCR.",
          "What happens directly to the cytoplasmic tails of insulin's paired receptor subunits upon binding?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "chemical-signaling-hl",
        question:
          "A mutation in skeletal muscle and adipose cells leaves insulin binding and tyrosine autophosphorylation normal, yet prevents intracellular **GLUT4 vesicles** from fusing with the plasma membrane. What is the direct physiological consequence after a meal?",
        options: [
          "Glucose enters muscle cells faster via simple diffusion across the phospholipid bilayer",
          "Muscle cells break down glycogen immediately because cAMP surges inside the vesicles",
          "Blood glucose falls dangerously low as excess insulin digests extracellular plasma glucose",
          "Facilitated diffusion of glucose into muscle and fat cells fails to rise, leaving blood glucose elevated",
        ],
        answerIndex: 3,
        explanation:
          "Polar glucose cannot cross the bilayer rapidly by simple diffusion and relies on GLUT4 carrier proteins inserted by vesicle exocytosis to accelerate facilitated diffusion into muscle and adipose cells; blocking vesicle fusion traps glucose in blood plasma despite normal insulin secretion (paralleling insulin resistance). Students sometimes mislabel GLUT4 uptake as active transport.",
        hints: [
          "How does glucose normally cross the plasma membrane of muscle and fat cells once GLUT4 is inserted?",
          "If GLUT4 vesicles stay stuck inside the cytoplasm, what happens to glucose concentration in blood plasma?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "chemical-signaling-hl",
        question:
          "Why does epinephrine signaling rely on a multi-step **cAMP phosphorylation cascade** rather than having one membrane receptor activate a single glycogen phosphorylase molecule directly?",
        options: [
          "Each catalytic step activates many downstream molecules, amplifying a trace hormone signal massively within seconds",
          "Phosphorylation cascades slow down liver responses over several days so glycogen stores never empty quickly",
          "A multi-step cascade allows hydrophilic epinephrine to diffuse across the nuclear envelope to bind DNA",
          "Phosphorylation cascades eliminate the need for ATP anywhere in the liver cell's metabolism",
        ],
        answerIndex: 0,
        explanation:
          "Because one receptor activates multiple G-proteins, each adenylyl cyclase makes hundreds of cAMP molecules, and each activated kinase phosphorylates many enzymes, a tiny nanomolar hormone surge is amplified up to 10⁵-fold within seconds for rapid fight-or-flight mobilization. A frequent misconception is thinking multi-step cascades exist to slow a response down.",
        hints: [
          "Think about multiplying amplification factors at each enzymatic step (10 × 100 × 50).",
          "How fast and how large a glucose surge does an animal need when confronting a predator?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "neural-signaling",
        question:
          "A postsynaptic neuron rests at −70 mV (threshold −55 mV) and simultaneously receives one IPSP of **−5 mV** alongside identical excitatory inputs of **+4 mV** each from separate converging synapses. What is the **minimum number** of +4 mV EPSPs needed to fire an action potential?",
        options: [
          "4 EPSPs",
          "5 EPSPs",
          "6 EPSPs",
          "3 EPSPs",
        ],
        answerIndex: 1,
        explanation:
          "To rise from −70 mV to threshold (−55 mV) requires a net change of at least +15 mV. Counteracting the −5 mV IPSP requires excitatory input of at least +20 mV: 20 ÷ 4 = 5 EPSPs (−70 − 5 + 5×4 = −55 mV, reaching threshold). Choosing 4 EPSPs leaves the membrane at −59 mV (subthreshold, a classic slip when forgetting to offset the IPSP first).",
        hints: [
          "First find the total depolarization needed from −70 mV to −55 mV (+15 mV), then account for the −5 mV IPSP pulling it down to −75 mV.",
          "How many +4 mV EPSPs raise −75 mV up to −55 mV?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "A single excitatory presynaptic neuron generates a **+10 mV** EPSP on a postsynaptic neuron resting at −70 mV (threshold −55 mV); the EPSP still retains **+7 mV** after 2 ms but decays completely back to −70 mV after 12 ms. Which event will trigger a postsynaptic action potential?",
        options: [
          "Two impulses arriving 15 ms apart, because successive EPSPs always add regardless of timing",
          "One impulse driven by a stronger stimulus that doubles presynaptic spike amplitude to +60 mV",
          "Two impulses arriving 2 ms apart, combining via temporal summation to cross −55 mV",
          "One impulse paired with GABA release opening Cl⁻ channels to amplify membrane depolarization",
        ],
        answerIndex: 2,
        explanation:
          "A single +10 mV EPSP reaches only −60 mV (subthreshold). When a second impulse from the same presynaptic neuron arrives just 2 ms later while +7 mV remains, temporal summation lifts membrane voltage to −70 + 7 + 10 = −53 mV, crossing the −55 mV threshold. Waiting 15 ms lets the first EPSP decay fully back to −70 mV, and a stronger stimulus cannot increase spike amplitude above +30 mV under the all-or-nothing law.",
        hints: [
          "Calculate the postsynaptic voltage for a single +10 mV EPSP (−70 + 10 = −60 mV) and compare it to threshold (−55 mV).",
          "Check what remains of the first EPSP at 2 ms (+7 mV) versus 15 ms (0 mV) when the second +10 mV EPSP arrives.",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "Why does reaching the **−55 mV threshold** at the axon hillock trigger an explosive, near-vertical depolarization rise to **+30 mV**?",
        options: [
          "Initial Na⁺ entry depolarizes the membrane further, opening more voltage-gated Na⁺ channels by positive feedback",
          "Reaching −55 mV switches on the Na⁺/K⁺ ATPase pump in reverse so it actively imports 3 Na⁺ per ATP",
          "Crossing −55 mV closes all intracellular anion pumps, causing Cl⁻ ions to flood out instantaneously",
          "Reaching −55 mV triggers Schwann cells to inject extracellular K⁺ directly through the myelin sheath",
        ],
        answerIndex: 0,
        explanation:
          "Depolarization above threshold operates by rapid positive feedback: initial opening of voltage-gated Na⁺ channels admits Na⁺, shifting membrane potential even more positive and recruiting neighbouring voltage-gated Na⁺ channels almost simultaneously until the spike peaks near +30 mV. Students often overlook this self-reinforcing positive-feedback loop.",
        hints: [
          "How does letting a small amount of positive Na⁺ inside change membrane voltage, and how do nearby voltage-gated Na⁺ channels respond?",
          "Is the rising phase an example of negative feedback or positive feedback?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        question:
          "Using microelectrodes on an axon resting at −70 mV (threshold −55 mV), a researcher applies three separate brief voltage stimuli raising the axon hillock to **−58 mV**, **−50 mV**, and **−35 mV**. Which oscilloscope outcome obeys the **all-or-nothing law**?",
        options: [
          "A small +5 mV spike at −58 mV, a +30 mV spike at −50 mV, and a +45 mV spike at −35 mV",
          "Identical +30 mV action potentials triggered by all three stimuli regardless of threshold",
          "No action potential at −58 mV or −50 mV, followed by a single +30 mV spike at −35 mV",
          "No action potential at −58 mV, and identical +30 mV action potentials at both −50 mV and −35 mV",
        ],
        answerIndex: 3,
        explanation:
          "−58 mV remains below the −55 mV threshold, so voltage-gated Na⁺ channels fail to launch positive feedback (zero spike); both −50 mV and −35 mV exceed threshold and therefore trigger identical all-or-nothing +30 mV spikes. A classic misconception is expecting the larger −35 mV stimulus to produce a taller peak (+45 mV).",
        hints: [
          "Check each of the three voltages against the −55 mV threshold: which ones are MORE positive than −55 mV?",
          "Once threshold is crossed, does a bigger initial depolarization make a taller action potential?",
        ],
      },
      {
        id: "c1-c2-interaction-molecules-cells-m6-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        question:
          "When a dentist injects the local anaesthetic **novocaine** near a sensory nerve in the jaw, the patient feels no sharp tooth pain yet remains fully awake and conscious. Why?",
        options: [
          "Novocaine selectively degrades myelin inside the cerebral cortex while leaving jaw axons intact",
          "Novocaine blocks voltage-gated Na⁺ channels in peripheral sensory axons, stopping pain spikes from reaching the CNS",
          "Novocaine inhibits acetylcholinesterase across all skeletal muscles so jaw pain signals cancel out",
          "Novocaine binds intracellular steroid receptors inside tooth enamel to halt nociceptor transcription",
        ],
        answerIndex: 1,
        explanation:
          "Local anaesthetics such as lidocaine and novocaine diffuse into peripheral nociceptor axons at the injection site and reversibly block voltage-gated Na⁺ channels, halting depolarization locally so pain impulses never ascend to the brain — while leaving large-scale cortical networks responsible for emergent consciousness completely unaffected.",
        hints: [
          "Where does a local anaesthetic act — on the whole cerebral cortex, or locally on peripheral sensory axons?",
          "Which exact voltage-gated ion channel is blocked by lidocaine and novocaine?",
        ],
      },
    ],
  },
];
