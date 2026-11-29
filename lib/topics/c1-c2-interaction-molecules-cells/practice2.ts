import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SL CORE STRUCTURED & EXTENDED RESPONSES (10 Qs)
  // ===========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-p3",
    title: "Written Paper 3 · SL Core Structured & Extended Responses",
    level: "SL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        marks: 2,
        question:
          "Distinguish between the effects of chilling an enzyme to **4 °C** and overheating it to **75 °C** on its tertiary structure and ability to recover catalysis when returned to **37 °C**. [2 marks]",
        hints: [
          "Contrast what happens to molecular kinetic energy at 4 °C with what happens to weak tertiary bonds at 75 °C.",
          "State explicitly whether catalytic loss is reversible or irreversible once the temperature returns to 37 °C.",
        ],
        modelAnswer:
          "At 4 °C, reduced kinetic energy lowers enzyme–substrate collision frequency without breaking tertiary bonds, so activity recovers reversibly upon rewarming to 37 °C. At 75 °C, excessive thermal vibration snaps hydrogen bonds and hydrophobic interactions, denaturing the active site so catalysis is lost irreversibly even after cooling.",
        markScheme: [
          {
            point: "At 4 °C, lower kinetic energy reduces collision frequency reversibly while tertiary structure stays intact (recovers at 37 °C).",
            keywords: ["kinetic energy", "collision", "reversibly", "recovers"],
          },
          {
            point: "At 75 °C, thermal vibration breaks hydrogen/hydrophobic bonds, denaturing the active site irreversibly.",
            keywords: ["thermal vibration", "hydrogen bonds", "denaturing", "irreversibly"],
          },
        ],
        commonError:
          "Claiming that cold temperatures denature enzymes or writing that enzymes are 'killed' by heat (enzymes are non-living proteins).",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        marks: 4,
        question:
          "Explain how the **induced-fit model** accounts for enzyme catalysis, lowering of activation energy ({{E_a}}), and why enzymes do not alter the overall free-energy change ({{ΔG}}) of a biochemical reaction. [4 marks]",
        hints: [
          "Describe how globular folding creates an active site lined with specific amino-acid R-groups.",
          "Explain the conformational change triggered when the substrate first binds, and how it strains bonds toward the transition state.",
          "Finish by explaining why reactant and product energy levels (ΔG) and enzyme consumption remain unchanged.",
        ],
        modelAnswer:
          "Globular polypeptide folding brings specific amino-acid R-groups together into a complementary cleft where the substrate binds. Initial binding triggers a subtle conformational shift in both the protein and substrate, positioning catalytic R-groups to weaken target bonds. By stabilising the distorted transition state, this lowers the activation energy barrier so a far higher fraction of ambient collisions succeed. Because the enzyme is not consumed and leaves starting reactant and final product energy levels identical, net free-energy change and equilibrium position remain unaltered.",
        markScheme: [
          {
            point: "Globular folding arranges specific amino-acid R-groups into a complementary active-site cleft.",
            keywords: ["globular", "r-groups", "complementary", "cleft"],
          },
          {
            point: "Substrate binding induces a subtle conformational change in both enzyme and substrate, straining target bonds.",
            keywords: ["conformational", "weaken", "straining", "catalytic"],
          },
          {
            point: "Stabilising the transition state lowers the activation energy barrier so more collisions yield product.",
            keywords: ["transition state", "lowers", "barrier", "collisions"],
          },
          {
            point: "Enzymes are not consumed and leave reactant/product energy levels (ΔG) and equilibrium unchanged.",
            keywords: ["not consumed", "equilibrium", "unaltered", "product energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid induced-fit or activation-energy explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions shape change or lowered Ea briefly without linking to R-groups, transition state, or ΔG." },
          { band: "3–4", marks: [3, 4], descriptor: "Explains R-group folding, induced conformational fit straining bonds, transition-state Ea lowering, and unchanged ΔG/equilibrium." },
        ],
        commonError:
          "Writing that enzymes 'give energy to substrates' or 'increase ΔG' instead of stating that they lower activation energy Ea without changing ΔG.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "enzymes-metabolism",
        marks: 3,
        question:
          "Outline how **immobilized lactase** is used industrially to manufacture lactose-free milk, stating two distinct practical advantages over adding free soluble enzyme directly to milk. [3 marks]",
        hints: [
          "Name the inert support material holding lactase beads and the two monosaccharides produced from lactose hydrolysis.",
          "Give two concrete industrial benefits: separation/contamination, reuse across batches, or improved thermal/pH stability.",
        ],
        modelAnswer:
          "Lactase is trapped inside inert calcium alginate beads packed into a column while raw milk flows over them, hydrolysing lactose into sweeter glucose and galactose. Because the catalyst stays bound to the beads, milk emerges completely free of contaminating enzyme without costly purification. Immobilization also allows the beads to be recovered and reused across many continuous batches while improving thermal and pH stability.",
        markScheme: [
          {
            point: "Lactase attached to inert calcium alginate beads hydrolyses milk lactose into glucose and galactose.",
            keywords: ["alginate", "beads", "glucose", "galactose"],
          },
          {
            point: "Easy separation keeps the final milk product uncontaminated by soluble enzyme.",
            keywords: ["uncontaminated", "contaminating", "separation", "free of"],
          },
          {
            point: "Enzyme beads can be recovered and reused across batches and show improved thermal or pH stability.",
            keywords: ["reused", "batches", "stability", "continuous"],
          },
        ],
        commonError:
          "Claiming immobilization increases ΔG or removes the enzyme's optimum pH/temperature altogether, or writing that lactose splits into sucrose.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q04",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "cell-respiration-photosynthesis",
        marks: 3,
        question:
          "Outline the molecular composition of **ATP**, explain how hydrolysis and phosphorylation make it an effective immediate cellular energy currency, and name two cellular processes it directly powers. [3 marks]",
        hints: [
          "List the three building blocks of ATP: base, pentose sugar, and phosphate groups.",
          "Describe terminal phosphate hydrolysis (ADP + Pᵢ), water solubility/rapid diffusion, and continuous regeneration.",
          "Name two concrete ATP-consuming processes from the syllabus (e.g., active transport, anabolism, muscle movement).",
        ],
        modelAnswer:
          "Adenosine triphosphate consists of the nitrogenous base adenine, the pentose sugar ribose, and three phosphate groups. Cleaving the terminal phosphate bond releases immediate manageable free energy (forming ADP and inorganic phosphate), while its water-soluble structure diffuses quickly and is continuously regenerated via phosphorylation. It directly powers active transport such as the sodium–potassium pump, anabolic macromolecule synthesis, and mechanical myosin cross-bridge movement.",
        markScheme: [
          {
            point: "Composed of adenine, ribose, and three phosphate groups.",
            keywords: ["adenine", "ribose", "three phosphate"],
          },
          {
            point: "Hydrolysis of the terminal phosphate bond (to ADP + Pi) releases immediate free energy; water-soluble, diffuses rapidly, and is continuously regenerated by phosphorylation.",
            keywords: ["terminal phosphate", "adp", "water-soluble", "regenerated"],
          },
          {
            point: "Names two valid ATP-powered cellular processes (e.g., active transport / Na⁺/K⁺ pump, anabolic synthesis, myosin cross-bridge movement).",
            keywords: ["active transport", "anabolic", "myosin", "pump"],
          },
        ],
        commonError:
          "Naming deoxyribose instead of ribose as the sugar in ATP, or describing ATP as a long-term energy storage molecule rather than a rapidly turned-over currency.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "cell-respiration-photosynthesis",
        marks: 4,
        question:
          "Compare and contrast **anaerobic respiration** in human skeletal muscle cells versus baker's yeast, including cellular location, ATP yield, organic end products, and carbon dioxide release. [4 marks]",
        hints: [
          "For 'Compare and contrast', start with at least ONE clear similarity (location, oxygen absence, net ATP yield, or NAD⁺ regeneration).",
          "Contrast the organic end product (3C lactate vs 2C ethanol) and CO₂ release (0 vs 2 CO₂ per glucose).",
        ],
        modelAnswer:
          "Both organisms run glycolysis solely inside the cytosol without oxygen, producing a low yield of 2 net ATP per glucose while regenerating NAD⁺ so glycolysis continues. However, mammalian muscle fibres reduce pyruvate directly into two molecules of lactate (3C) without releasing any carbon dioxide gas. In contrast, yeast cells decarboxylate pyruvate to yield two molecules of ethanol (2C) alongside two molecules of carbon dioxide, which leavens bread dough and carbonates brews.",
        markScheme: [
          {
            point: "Similarity: both occur strictly in the cytosol without oxygen and yield 2 net ATP per glucose (regenerating NAD⁺ for glycolysis).",
            keywords: ["cytosol", "2 net atp", "nad+", "both"],
          },
          {
            point: "Human skeletal muscle converts glucose/pyruvate into 2 lactate (lactic acid).",
            keywords: ["lactate", "lactic acid"],
          },
          {
            point: "Yeast converts glucose/pyruvate into 2 ethanol.",
            keywords: ["ethanol"],
          },
          {
            point: "Muscle releases zero CO₂ whereas yeast releases 2 CO₂ per glucose (used in baking/brewing).",
            keywords: ["without releasing", "zero co2", "two molecules of carbon dioxide", "leavens"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate anaerobic respiration comparison." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies lactate vs ethanol without similarity, ATP yield, location, or CO₂ contrast." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete comparison covering shared cytosolic 2 net ATP/NAD⁺ regeneration and exact product and CO₂ differences." },
        ],
        commonError:
          "Forgetting to include a similarity when answering 'Compare and contrast', or falsely claiming mammalian anaerobic respiration releases CO₂.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        marks: 4,
        question:
          "Explain how **thin-layer chromatography** separates leaf pigments into distinct bands quantified by {{R_f}}, and explain how the **absorption spectrum** of chlorophyll relates to the **action spectrum** of photosynthesis. [4 marks]",
        hints: [
          "Link pigment separation to polarity, solubility in the organic mobile solvent, and adsorption to the stationary phase, plus the Rf ratio.",
          "Describe the visible wavelengths absorbed vs reflected by chlorophyll (blue, red, green) and how accessory pigments broaden the action spectrum.",
        ],
        modelAnswer:
          "Pigments separate on a silica plate because they differ in polarity, solubility in the moving organic solvent, and affinity for the stationary phase, with non-polar carotenoids migrating furthest and polar chlorophyll b lagging behind. Each pigment is quantified by the unitless retention factor Rf = distance moved by pigment divided by distance moved by the solvent front (always between 0 and 1). Chlorophylls strongly absorb blue (~430–450 nm) and red (~650–680 nm) light while reflecting green (~550 nm), closely matching the peaks and green trough of the photosynthetic rate curve. Accessory pigments such as xanthophylls and carotenoids absorb additional blue-green wavelengths and transfer energy, broadening the overall photosynthetic response.",
        markScheme: [
          {
            point: "Separation depends on differential solubility in the mobile solvent and affinity/adsorption to the stationary phase.",
            keywords: ["solubility", "affinity", "stationary phase", "polarity"],
          },
          {
            point: "Rf = pigment distance ÷ solvent front distance (dimensionless ratio between 0 and 1).",
            keywords: ["unitless", "retention factor", "solvent front", "between 0 and 1"],
          },
          {
            point: "Both spectra peak in blue (~430–450 nm) and red (~650–680 nm) wavelengths with a trough in reflected green (~550 nm), proving absorbed light drives photosynthesis.",
            keywords: ["blue", "red", "reflecting green", "trough"],
          },
          {
            point: "Accessory pigments (carotenoids, xanthophylls) harvest extra blue-green wavelengths, broadening the action spectrum.",
            keywords: ["accessory pigments", "xanthophylls", "carotenoids", "broadening"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant chromatography or spectral biochemistry." },
          { band: "1–2", marks: [1, 2], descriptor: "States Rf formula or blue/red light absorption briefly without separation basis or accessory pigments." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly explains solubility/affinity separation, dimensionless Rf, matching blue/red peaks and green reflection, and accessory-pigment broadening." },
        ],
        commonError:
          "Putting units (such as cm) on an Rf value, or claiming chlorophyll absorbs green light strongly because leaves appear green.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Discuss",
        guideRef: "cell-respiration-photosynthesis",
        marks: 4,
        question:
          "Discuss why ecologists rely on **Free-Air {{CO_2}} Enrichment (FACE)** rings rather than sealed greenhouse pots to investigate long-term forest carbon uptake, and explain what occurs physiologically at a plant's **light compensation point**. [4 marks]",
        hints: [
          "Contrast realistic open-air field variables (soil nutrients, rainfall, natural light, root competition) against artificial glasshouse/pot restrictions.",
          "Include what FACE experiments test regarding nutrient/water constraints on carbon sequestration.",
          "Define the light compensation point using Gross photosynthesis vs continuous 24-hour cellular respiration.",
        ],
        modelAnswer:
          "FACE towers pump elevated carbon dioxide (~550 ppm) into open woodland or crop plots without enclosing trees in glass walls or restrictive containers. This preserves realistic natural sunlight, rainfall, wind, root competition, and soil microbial interactions that sealed chambers distort. Long-term field trials test whether carbon sequestration stays elevated or eventually becomes constrained by limited soil nitrogen or water availability. Physiologically, living plants respire continuously day and night; at the compensation point, gross photosynthetic carbon fixation exactly equals mitochondrial respiratory release, yielding zero net gas exchange.",
        markScheme: [
          {
            point: "FACE elevates CO₂ (~550 ppm) inside intact open-air forests/crops without artificial enclosures or pot restrictions.",
            keywords: ["elevated carbon dioxide", "open woodland", "without enclosing", "550 ppm"],
          },
          {
            point: "Preserves realistic abiotic and biotic variables (natural light, rainfall, soil, root competition) distorted in greenhouses.",
            keywords: ["realistic", "rainfall", "root competition", "distort"],
          },
          {
            point: "Tests long-term carbon sequestration limits such as soil nitrogen or water availability.",
            keywords: ["carbon sequestration", "nitrogen", "water availability", "constrained"],
          },
          {
            point: "Plants respire continuously (24 h); at the compensation point, gross photosynthesis equals respiration so net gas exchange is zero.",
            keywords: ["respire continuously", "equals", "zero net", "gas exchange"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No relevant FACE or compensation-point discussion." },
          { band: "1–2", marks: [1, 2], descriptor: "States that FACE occurs outdoors or that net CO₂ exchange is zero without explaining field constraints or continuous respiration." },
          { band: "3–4", marks: [3, 4], descriptor: "Balanced discussion of open-air FACE realism, nitrogen/water limitations, continuous respiration, and gross = respiration equilibrium." },
        ],
        commonError:
          "Stating that plants only respire at night, or thinking zero net gas exchange at the compensation point means both photosynthesis and respiration have stopped.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neural-signaling",
        marks: 3,
        question:
          "Explain why an **action potential** travels along a 1-metre motor axon without losing strength over distance, and explain why the **{{Na^+/K^+}} pump** cannot directly generate the rapid depolarization or repolarization phases. [3 marks]",
        hints: [
          "Contrast passive electrical decay in leaky salty cytoplasm against active self-regeneration of the +30 mV spike at successive patches/nodes.",
          "Compare the ion transport rate of the active Na⁺/K⁺ pump (~10² ions s⁻¹) versus passive facilitated diffusion through open voltage-gated channels (~10⁷ ions s⁻¹).",
        ],
        modelAnswer:
          "Passive voltage pulses fade within millimetres in leaky salty cytoplasm, whereas an action potential actively regenerates to the exact same +30 mV peak at every adjacent membrane patch or node of Ranvier as local currents open voltage-gated Na⁺ channels. Active transport by the Na⁺/K⁺ ATPase moves only roughly 10² ions per second per pump, which is far too slow to flip membrane voltage within a single millisecond. Instead, open voltage-gated Na⁺ and K⁺ channels conduct passive facilitated diffusion at roughly 10⁷ ions per second to drive the spike, while the pump restores resting ion gradients over the longer term.",
        markScheme: [
          {
            point: "Action potentials actively regenerate identically (+30 mV) at each successive membrane patch or node of Ranvier rather than decaying passively.",
            keywords: ["regenerates", "+30 mv", "node of ranvier", "fade"],
          },
          {
            point: "The Na⁺/K⁺ ATPase moves ions too slowly (~10² ions s⁻¹) to drive millisecond depolarization/repolarization spikes.",
            keywords: ["too slow", "10²", "millisecond", "active transport"],
          },
          {
            point: "Rapid facilitated diffusion through open voltage-gated Na⁺ and K⁺ channels (~10⁷ ions s⁻¹) drives the spike while the pump maintains long-term resting gradients.",
            keywords: ["facilitated diffusion", "10⁷", "voltage-gated", "resting ion gradients"],
          },
        ],
        commonError:
          "Claiming that the Na⁺/K⁺ pump actively pumps K⁺ out or Na⁺ in to cause repolarization or depolarization during the 1 ms spike.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "neural-signaling",
        marks: 4,
        question:
          "Compare how **mammalian myelinated axons** and **squid giant axons** achieve high impulse conduction velocities, and predict the physiological effect of autoimmune **demyelination** (multiple sclerosis) on impulse transmission. [4 marks]",
        hints: [
          "Explain Schwann-cell myelin insulation and saltatory conduction between nodes of Ranvier (plus speed range 50–120 m s⁻¹ and ATP savings).",
          "Contrast this with how unmyelinated squid giant axons lower internal resistance using a huge axon diameter.",
          "Explain what happens to local electrical currents when myelin is stripped from internodes in multiple sclerosis.",
        ],
        modelAnswer:
          "Mammalian peripheral axons are wrapped by Schwann cells in insulating myelin sheaths broken only at nodes of Ranvier, forcing depolarizing currents to leap from node to node via saltatory conduction at 50–120 m s⁻¹ while greatly conserving ATP used by Na⁺/K⁺ pumps. Unmyelinated squid axons lack myelin and instead achieve fast escape conduction by evolving a very large diameter, which lowers internal cytoplasmic resistance to longitudinal current flow. In multiple sclerosis, stripping myelin exposes internodes that lack dense voltage-gated Na⁺ channels, allowing ion currents to leak across the membrane. Consequently, conduction velocity drops sharply or action potentials fail altogether before reaching target synapses, impairing motor and sensory coordination.",
        markScheme: [
          {
            point: "Mammalian myelinated axons use insulating Schwann-cell myelin for saltatory conduction leaping between nodes of Ranvier (50–120 m s⁻¹) and conserving ATP.",
            keywords: ["schwann", "saltatory", "nodes of ranvier", "conserving atp"],
          },
          {
            point: "Unmyelinated squid giant axons achieve high speed by evolving a huge diameter that reduces internal resistance.",
            keywords: ["large diameter", "internal", "resistance", "unmyelinated"],
          },
          {
            point: "Demyelination removes internodal insulation, allowing depolarizing ion currents to leak out across exposed membrane.",
            keywords: ["leak", "insulation", "exposed", "internodes"],
          },
          {
            point: "Action potentials slow dramatically or fail to propagate, impairing sensory or motor coordination.",
            keywords: ["slow", "fail", "coordination", "velocity drops"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid conduction comparison or demyelination prediction." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions myelin speed or squid diameter briefly without resistance/saltatory mechanism or current leakage." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly compares saltatory conduction (nodes/ATP) vs giant diameter (low resistance) and predicts internodal current leakage and impulse slowing/failure." },
        ],
        commonError:
          "Saying myelin makes impulses 'jump through the air outside the axon' or claiming multiple sclerosis destroys neurotransmitter vesicles in the cell body.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "neural-signaling",
        marks: 5,
        question:
          "A cholinergic neuromuscular synapse is tested in vitro under two separate conditions: (a) removing all extracellular **{{Ca^{2+}}} ions**, and (b) adding an inhibitor of **acetylcholinesterase (AChE)**. Predict and explain the postsynaptic outcome in each condition, and explain why synaptic transmission is strictly **unidirectional**. [5 marks]",
        hints: [
          "For (a), trace what happens after the impulse reaches the presynaptic knob when no Ca²⁺ can enter through voltage-gated Ca²⁺ channels.",
          "For (b), trace what happens to acetylcholine in the cleft and postsynaptic ligand-gated Na⁺ channels when AChE cannot hydrolyse ACh into acetate and choline.",
          "For unidirectionality, contrast the structures present exclusively on the presynaptic side vs the postsynaptic side.",
        ],
        modelAnswer:
          "In condition (a), the arriving action potential still opens presynaptic voltage-gated calcium channels, yet with zero extracellular Ca²⁺ no calcium influx occurs. Without Ca²⁺ entry, synaptic vesicles fail to fuse by exocytosis, no acetylcholine enters the cleft, and the postsynaptic membrane remains unstimulated at its resting potential. In condition (b), inhibiting AChE prevents hydrolysis of acetylcholine into acetate and choline, so neurotransmitter persists bound to extracellular ligand-gated Na⁺ receptors. Postsynaptic sodium channels stay locked open, driving continuous Na⁺ influx, sustained depolarization, and persistent muscle contraction. Synaptic transmission is strictly one-way because neurotransmitter vesicles exist exclusively inside the presynaptic knob while complementary receptors exist exclusively on the postsynaptic membrane.",
        markScheme: [
          {
            point: "Without extracellular Ca²⁺, no Ca²⁺ influx enters the presynaptic terminal when voltage-gated Ca²⁺ channels open.",
            keywords: ["calcium influx", "zero extracellular", "voltage-gated"],
          },
          {
            point: "Vesicles fail to fuse via exocytosis so zero ACh is released and no postsynaptic depolarization occurs.",
            keywords: ["exocytosis", "no acetylcholine", "resting potential", "fail to fuse"],
          },
          {
            point: "Inhibiting AChE stops hydrolysis of ACh into acetate and choline, leaving ACh bound to postsynaptic receptors.",
            keywords: ["hydrolysis", "acetate", "choline", "persists"],
          },
          {
            point: "Ligand-gated Na⁺ channels remain open, causing continuous Na⁺ influx and sustained depolarization/contraction.",
            keywords: ["locked open", "continuous na+", "sustained", "contraction"],
          },
          {
            point: "Strictly one-way because ACh vesicles are located solely in the presynaptic knob and complementary receptors solely on the postsynaptic membrane.",
            keywords: ["exclusively", "presynaptic knob", "postsynaptic membrane", "one-way"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid synaptic predictions or mechanism." },
          { band: "1–2", marks: [1, 2], descriptor: "Predicts reduced or excess muscle contraction vaguely without Ca²⁺ exocytosis, AChE hydrolysis, or asymmetric structures." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately explains Ca²⁺-dependent exocytosis and AChE inhibition with minor omissions on products or structural polarity." },
          { band: "5", marks: [5, 5], descriptor: "Complete, exact synaptic analysis covering Ca²⁺ influx/exocytosis block, AChE acetate/choline block causing sustained Na⁺ influx, and presynaptic-vesicle / postsynaptic-receptor asymmetry." },
        ],
        commonError:
          "Stating that acetylcholine itself diffuses into the postsynaptic muscle cell, or attributing one-way synaptic flow solely to the axonal refractory period.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL SYNTHESIS, PATHWAYS & DATA ANALYSIS (10 Qs)
  // ===========================================================================
  {
    id: "c1-c2-interaction-molecules-cells-p4",
    title: "Written Paper 4 · HL Synthesis, Pathways & Data Analysis",
    level: "HL",
    questions: [
      {
        id: "c1-c2-interaction-molecules-cells-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "enzymes-metabolism",
        marks: 3,
        question:
          "Distinguish between **intracellular** and **extracellular** enzymes, and between **linear** and **cyclic** metabolic pathways, giving one named biological example of each category. [3 marks]",
        hints: [
          "Contrast enzymes acting inside organelles/cytosol versus enzymes secreted by exocytosis to act outside plasma membranes.",
          "Contrast pathways where product simply exits forward versus pathways that regenerate their starting acceptor molecule.",
        ],
        modelAnswer:
          "Intracellular enzymes catalyse reactions inside cell compartments (such as catalase in peroxisomes or Krebs-cycle enzymes in the mitochondrial matrix), whereas extracellular enzymes are secreted via exocytosis to act outside cells (such as digestive proteases in the gut lumen or fungal cellulases). In a linear pathway, each product becomes the next enzyme's substrate until a distinct end product leaves, as in glycolysis converting glucose to pyruvate. In a cyclic pathway, the final step regenerates the initial acceptor molecule so carbon entry repeats continuously, as in the Krebs cycle regenerating oxaloacetate or the Calvin cycle regenerating RuBP.",
        markScheme: [
          {
            point: "Intracellular enzymes act inside cell compartments (e.g., catalase in peroxisomes, glycolysis in cytosol) whereas extracellular enzymes are secreted by exocytosis to act outside cells (e.g., gut proteases/lipases, fungal cellulases).",
            keywords: ["compartments", "exocytosis", "peroxisomes", "gut lumen"],
          },
          {
            point: "Linear pathways pass intermediates forward to a final exiting product (e.g., glycolysis: glucose → pyruvate).",
            keywords: ["glycolysis", "pyruvate", "next enzyme"],
          },
          {
            point: "Cyclic pathways regenerate the starting acceptor molecule at the end of each turn (e.g., Krebs cycle regenerating oxaloacetate; Calvin cycle regenerating RuBP).",
            keywords: ["regenerates", "oxaloacetate", "rubp", "acceptor"],
          },
        ],
        commonError:
          "Classifying digestive enzymes inside the human gut lumen as 'intracellular' — the lumen is topologically outside the epithelial cells that secrete them.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        marks: 4,
        question:
          "Explain how **end-product feedback inhibition** regulates bacterial synthesis of **isoleucine** from **threonine**, and justify why reversible allosteric regulation at the first enzyme maximizes cellular efficiency. [4 marks]",
        hints: [
          "Name Enzyme 1 (threonine deaminase), the binding site (allosteric site), and the conformational distortion of its active site.",
          "Explain why halting the FIRST committed step prevents wasteful intermediate buildup and why non-covalent reversibility lets synthesis restart when isoleucine drops.",
        ],
        modelAnswer:
          "When cellular isoleucine concentration rises above metabolic demand, excess isoleucine acts as a reversible allosteric non-competitive inhibitor of the pathway's first committed enzyme, threonine deaminase. Binding at an allosteric site distinct from the active site induces a conformational change that distorts the active site so threonine can no longer be converted efficiently. Switching off Enzyme 1 halts the entire cascade immediately, conserving threonine and cellular ATP while preventing wasteful accumulation of intermediate compounds. Because binding relies on weak non-covalent interactions, isoleucine dissociates automatically whenever cellular reserves fall, restarting synthesis without needing to transcribe new enzyme.",
        markScheme: [
          {
            point: "Excess isoleucine acts as an allosteric non-competitive inhibitor of Enzyme 1 (threonine deaminase).",
            keywords: ["threonine deaminase", "allosteric", "non-competitive"],
          },
          {
            point: "Allosteric binding triggers a conformational change distorting the active site and slowing threonine conversion.",
            keywords: ["conformational", "distorts", "distinct from"],
          },
          {
            point: "Targeting Enzyme 1 conserves threonine/ATP and prevents wasteful accumulation of pathway intermediates.",
            keywords: ["conserving", "intermediates", "wasteful", "accumulation"],
          },
          {
            point: "Reversible non-covalent binding lets isoleucine dissociate when levels drop so synthesis resumes immediately.",
            keywords: ["non-covalent", "dissociates", "reserves fall", "restarting"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate feedback-inhibition mechanism." },
          { band: "1–2", marks: [1, 2], descriptor: "States that isoleucine inhibits the pathway without naming threonine deaminase, allosteric distortion, or efficiency/reversibility." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete IB HL explanation naming threonine deaminase, allosteric active-site distortion, prevention of intermediate buildup, and reversible non-covalent reactivation." },
        ],
        commonError:
          "Writing that isoleucine binds competitively to the active site of threonine deaminase instead of an allosteric non-competitive site.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "enzymes-metabolism",
        marks: 4,
        question:
          "Explain the mechanism-based action of **penicillin** against dividing bacteria, justify why human cells escape direct peptidoglycan toxicity, and contrast the permanence of penicillin binding with **statin** inhibition of **HMG-CoA reductase**. [4 marks]",
        hints: [
          "Name penicillin's target enzyme (transpeptidase / DD-peptidase) and the covalent active-site bond that stops peptidoglycan cross-linking.",
          "Connect weakened cell walls to osmotic lysis during bacterial division, and state what human cells lack.",
          "Contrast irreversible covalent active-site inactivation (penicillin) with reversible competitive inhibition (statins).",
        ],
        modelAnswer:
          "Penicillin acts as a mechanism-based irreversible inhibitor that forms a permanent covalent bond inside the active site of bacterial transpeptidase (DD-peptidase). Blocking transpeptidase prevents cross-linking of peptidoglycan chains in newly synthesized bacterial cell walls, causing dividing bacteria to absorb water and burst by osmotic lysis. Human cells lack peptidoglycan cell walls and transpeptidase altogether, so they remain unaffected by this wall-disrupting mechanism. Unlike penicillin's permanent covalent inactivation (which cannot be displaced by substrate), statins bind HMG-CoA reductase reversibly via non-covalent competitive inhibition at its active site, leaving Vmax unchanged at high substrate concentrations.",
        markScheme: [
          {
            point: "Penicillin forms a permanent covalent bond inside the active site of bacterial transpeptidase (DD-peptidase).",
            keywords: ["covalent", "transpeptidase", "dd-peptidase", "irreversible"],
          },
          {
            point: "Blocks peptidoglycan cross-linking so dividing bacteria burst via osmotic lysis.",
            keywords: ["cross-linking", "peptidoglycan", "osmotic lysis", "burst"],
          },
          {
            point: "Human eukaryotic cells lack peptidoglycan cell walls and transpeptidase, avoiding direct toxicity.",
            keywords: ["lack peptidoglycan", "unaffected", "human cells lack"],
          },
          {
            point: "Contrasts permanent covalent binding (penicillin) with reversible non-covalent competitive inhibition by statins (displaced at high [S], Vmax unchanged).",
            keywords: ["reversibly", "competitive", "non-covalent", "vmax unchanged"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid antibiotic or inhibition biochemistry." },
          { band: "1–2", marks: [1, 2], descriptor: "States penicillin weakens bacterial cell walls without naming transpeptidase, covalent bonding, or statin contrast." },
          { band: "3–4", marks: [3, 4], descriptor: "Precisely explains covalent transpeptidase inactivation, osmotic lysis, human selectivity, and irreversible vs reversible competitive statin contrast." },
        ],
        commonError:
          "Calling penicillin a reversible competitive inhibitor or failing to link blocked peptidoglycan cross-linking specifically to osmotic lysis of dividing bacteria.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "cell-respiration-photosynthesis",
        marks: 5,
        question:
          "Outline the carbon conversions and coenzyme yields across **glycolysis**, the **link reaction**, and the **Krebs cycle** per molecule of glucose, and explain why the link reaction and Krebs cycle halt during anoxia despite not using {{O_2}} directly. [5 marks]",
        hints: [
          "Give exact per-glucose yields in each compartment: cytosol glycolysis (2 pyruvate, 2 net ATP, 2 NADH), matrix link reaction (×2), and matrix Krebs cycle (×2).",
          "Trace the bottleneck under anoxia: no terminal O₂ → ETC stops → NADH/FADH₂ stay reduced → NAD⁺ and FAD run out.",
        ],
        modelAnswer:
          "In the cytosol, glycolysis phosphorylates 6C glucose using 2 ATP, splits it into two 3C triose phosphates, and oxidises them into two 3C pyruvate molecules, yielding 2 net ATP (4 gross) and 2 NADH. Inside the mitochondrial matrix, the link reaction oxidatively decarboxylates both pyruvates into two 2C acetyl-CoA units, releasing 2 CO₂ and 2 NADH. Each acetyl-CoA joins 4C oxaloacetate to form 6C citrate in the Krebs cycle, undergoing two decarboxylations and four oxidations back to oxaloacetate; across both turns per glucose, this yields 4 CO₂, 6 NADH, 2 FADH₂, and 2 ATP. During oxygen deprivation, electrons cannot leave the inner-membrane ETC to reduce O₂ into water, so electron carriers back up completely. Because NADH and FADH₂ can no longer be re-oxidised back to NAD⁺ and FAD, oxidative steps in both the link reaction and Krebs cycle run out of oxidised coenzymes and stall.",
        markScheme: [
          {
            point: "Glycolysis (cytosol): 6C glucose → 2 pyruvate (3C), yielding 2 net ATP (4 gross) and 2 NADH.",
            keywords: ["cytosol", "2 net atp", "2 nadh", "pyruvate"],
          },
          {
            point: "Link reaction (matrix): 2 pyruvate → 2 acetyl-CoA (2C) + 2 CO₂ + 2 NADH per glucose.",
            keywords: ["acetyl-coa", "2 co2", "decarboxylates", "matrix"],
          },
          {
            point: "Krebs cycle (matrix): 2C acetyl-CoA + 4C oxaloacetate → 6C citrate → regenerated oxaloacetate, yielding 4 CO₂, 6 NADH, 2 FADH₂, and 2 ATP per glucose.",
            keywords: ["oxaloacetate", "citrate", "6 nadh", "2 fadh2"],
          },
          {
            point: "Under anoxia, lack of terminal electron acceptor O₂ causes the ETC to back up and halt.",
            keywords: ["etc", "back up", "water", "oxygen deprivation"],
          },
          {
            point: "NADH and FADH₂ cannot be re-oxidised to NAD⁺ and FAD, starving both pathways of oxidised coenzymes.",
            keywords: ["re-oxidised", "nad+", "fad", "stall"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate aerobic respiration stoichiometry or anoxic link." },
          { band: "1–2", marks: [1, 2], descriptor: "Names stages with incomplete or undoubled per-glucose yields and vague oxygen explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate per-glucose yields across all three stages with partial explanation of ETC/NAD⁺ bottleneck." },
          { band: "5", marks: [5, 5], descriptor: "Exact per-glucose carbon/coenzyme accounting across glycolysis, link reaction, and Krebs cycle, clearly linking O₂ absence to ETC backup and NAD⁺/FAD depletion." },
        ],
        commonError:
          "Forgetting to double link-reaction and Krebs-cycle yields per molecule of glucose (reporting 1 turn instead of 2), or claiming oxygen reacts directly with citrate inside the Krebs cycle.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "cell-respiration-photosynthesis",
        marks: 4,
        question:
          "Compare **lipids (fatty acids)** and **carbohydrates (glucose)** as cellular respiratory substrates in terms of biochemical oxidation pathway, relative energy yield per gram, and suitability for aerobic versus anaerobic ATP supply. [4 marks]",
        hints: [
          "Include a shared mitochondrial destination (2C acetyl-CoA entering the Krebs cycle and oxidative phosphorylation).",
          "Link fatty acids' β-oxidation and higher proportion of reduced C–H bonds to roughly 2× higher energy per gram.",
          "Contrast glucose's anaerobic glycolysis capability with fatty acids' strict oxygen dependence.",
        ],
        modelAnswer:
          "Both substrates ultimately supply 2C acetyl-CoA units that feed the mitochondrial Krebs cycle to generate NADH and FADH₂ for aerobic oxidative phosphorylation. However, long hydrocarbon fatty-acid chains undergo β-oxidation into numerous acetyl-CoA units and contain a much higher proportion of reduced C–H bonds (and less oxygen) per gram than carbohydrates. Consequently, complete aerobic oxidation of lipids yields roughly twice as much energy and ATP per gram as glucose, making fats compact long-term energy reserves. Unlike glucose — which can rapidly generate 2 net ATP per molecule anaerobically via cytosolic glycolysis during sprinting — fatty acids bypass glycolysis and require strictly aerobic mitochondrial oxidation.",
        markScheme: [
          {
            point: "Similarity: both feed 2C acetyl-CoA into the mitochondrial Krebs cycle to drive aerobic oxidative phosphorylation.",
            keywords: ["both", "acetyl-coa", "krebs cycle", "oxidative phosphorylation"],
          },
          {
            point: "Fatty acids undergo β-oxidation and possess far more reduced C–H bonds per gram than carbohydrates.",
            keywords: ["β-oxidation", "c-h bonds", "reduced", "hydrocarbon"],
          },
          {
            point: "Complete lipid oxidation releases roughly twice (~2×) as much energy per gram as carbohydrate.",
            keywords: ["twice", "energy", "reserves"],
          },
          {
            point: "Carbohydrates support rapid anaerobic ATP via cytosolic glycolysis whereas lipids require strictly aerobic oxidation.",
            keywords: ["glycolysis", "anaerobically", "strictly aerobic", "bypass"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid substrate comparison." },
          { band: "1–2", marks: [1, 2], descriptor: "States lipids yield more energy without explaining β-oxidation, C–H bond density, or anaerobic contrast." },
          { band: "3–4", marks: [3, 4], descriptor: "Comprehensive comparison covering shared acetyl-CoA/Krebs fate, β-oxidation and C–H richness (~2× yield), and glucose's unique anaerobic glycolysis capability." },
        ],
        commonError:
          "Writing that fatty acids enter cytosolic glycolysis to make lactate anaerobically, or forgetting to link the ~2× energy density to their higher density of reduced C–H bonds.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "cell-respiration-photosynthesis",
        marks: 5,
        question:
          "Explain how **non-cyclic** and **cyclic photophosphorylation** across chloroplast thylakoid membranes synthesize **ATP** and **NADPH**, including the function of **photolysis** at Photosystem II and why cyclic electron flow is essential for the Calvin cycle. [5 marks]",
        hints: [
          "Trace non-cyclic electron flow from PSII photon excitation + water photolysis → ETC proton pumping into thylakoid lumen → ATP synthase → PSI re-excitation → NADP⁺ reduction.",
          "Explain how cyclic photophosphorylation returns electrons from PSI to the ETC to boost ATP without making NADPH or O₂, matching the 18 ATP : 12 NADPH Calvin budget.",
        ],
        modelAnswer:
          "Light photons absorbed by Photosystem II excite chlorophyll electrons to a higher energy level; photolysis splits water inside the thylakoid lumen (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) to replace PSII's lost electrons, add luminal protons, and release oxygen gas. Excited electrons move down an electron transport chain toward Photosystem I, pumping H⁺ ions from the stroma into the tiny thylakoid lumen to establish a steep electrochemical gradient. Protons diffuse back into the stroma through transmembrane ATP synthase, driving photophosphorylation of ADP into ATP. At PSI, light re-excites electrons to reduce terminal acceptor NADP⁺ into NADPH (non-cyclic photophosphorylation). Because the Calvin cycle consumes 18 ATP versus only 12 NADPH per glucose, cyclic photophosphorylation redirects electrons from PSI back through the ETC to pump extra protons and synthesize supplementary ATP without generating NADPH or oxygen.",
        markScheme: [
          {
            point: "PSII absorbs photons to excite electrons; photolysis splits water (2 H₂O → 4 H⁺ + 4 e⁻ + O₂) to replace PSII electrons and release O₂.",
            keywords: ["photosystem ii", "photolysis", "replace", "oxygen gas"],
          },
          {
            point: "Electron transport between PSII and PSI pumps H⁺ from stroma into the thylakoid lumen, creating a steep proton gradient.",
            keywords: ["stroma", "thylakoid lumen", "gradient", "pumping"],
          },
          {
            point: "H⁺ ions diffuse back into the stroma through ATP synthase, phosphorylating ADP to ATP.",
            keywords: ["atp synthase", "diffuse back", "adp", "photophosphorylation"],
          },
          {
            point: "PSI re-excites electrons to reduce terminal acceptor NADP⁺ into NADPH in non-cyclic flow.",
            keywords: ["nadp+", "nadph", "re-excites", "terminal acceptor"],
          },
          {
            point: "Cyclic flow recycles electrons from PSI to the ETC to make extra ATP (no NADPH or O₂), supplying the extra ATP needed by the Calvin cycle (18 ATP vs 12 NADPH per glucose).",
            keywords: ["redirects", "supplementary atp", "18 atp", "12 nadph"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate light-dependent mechanism." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions photolysis or ATP/NADPH briefly without exact lumen gradient or cyclic rationale." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately explains PSII photolysis, lumen H⁺ pumping, ATP synthase, and NADP⁺ reduction, with partial cyclic rationale." },
          { band: "5", marks: [5, 5], descriptor: "Rigorous HL account covering photolysis, stroma-to-lumen chemiosmosis, PSI NADP⁺ reduction, and why cyclic flow bridges the 18:12 ATP:NADPH Calvin demand." },
        ],
        commonError:
          "Reversing the proton gradient direction (pumping H⁺ into the stroma instead of the thylakoid lumen), or claiming cyclic photophosphorylation releases O₂ or makes NADPH.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q07",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "cell-respiration-photosynthesis",
        marks: 4,
        question:
          "Illuminated algae photosynthesizing steadily in abundant light and {{CO_2}} undergo two separate sudden experiments: (a) **{{CO_2}} is removed** while light stays bright, and (b) **light is switched off** while {{CO_2}} remains abundant. Analyse the immediate concentration changes in stromal **GP** and **RuBP** in both experiments. [4 marks]",
        hints: [
          "In (a), identify which arrow stops immediately (CO₂ + RuBP → GP) while light-dependent ATP and NADPH remain plentiful.",
          "In (b), identify which arrow stops within seconds (GP → TP reduction and RuBP regeneration requiring ATP/NADPH) while RuBisCO still fixes CO₂ briefly.",
        ],
        modelAnswer:
          "In experiment (a), removing carbon dioxide halts RuBisCO-catalysed carboxylation of RuBP into glycerate 3-phosphate, so GP falls rapidly as ongoing light-dependent ATP and NADPH continue reducing existing GP into triose phosphate. Meanwhile, triose phosphate still regenerates RuBP using abundant ATP, causing RuBP to accumulate sharply. In experiment (b), switching off illumination immediately stops thylakoid ATP and NADPH synthesis, stalling reduction of GP to TP and regeneration of RuBP. Because RuBisCO briefly continues fixing available CO₂ onto remaining RuBP, GP piles up initially while RuBP becomes depleted.",
        markScheme: [
          {
            point: "Without CO₂ (light on), GP concentration falls because carbon fixation stops while existing GP is still reduced to TP.",
            keywords: ["gp falls", "carboxylation", "reduced", "existing gp"],
          },
          {
            point: "Without CO₂ (light on), RuBP accumulates because ATP/NADPH continue regenerating RuBP from TP without RuBP being consumed.",
            keywords: ["rubp to accumulate", "regenerates rubp", "abundant atp"],
          },
          {
            point: "In sudden darkness (CO₂ present), GP rises initially because RuBisCO still fixes CO₂ briefly while ATP/NADPH-dependent reduction to TP halts.",
            keywords: ["gp piles up", "stalling reduction", "stops thylakoid"],
          },
          {
            point: "In sudden darkness (CO₂ present), RuBP falls because it continues being fixed into GP without ATP-driven regeneration from TP.",
            keywords: ["rubp becomes depleted", "regeneration of rubp", "remaining rubp"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No accurate Calvin-cycle perturbation analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly predicts one experiment's direction without explaining why the opposite intermediate accumulates or drains." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately analyses both GP and RuBP shifts in both experiments, explicitly linking each shift to RuBisCO fixation vs ATP/NADPH supply." },
        ],
        commonError:
          "Predicting that both GP and RuBP drop immediately to zero in darkness, or thinking the 'light-independent' Calvin cycle keeps running normally without light.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "chemical-signaling-hl",
        marks: 5,
        question:
          "Explain how **epinephrine** triggers rapid, massively amplified glycogenolysis inside a hepatocyte without entering the cell, and deduce the experimental result of adding an **adenylyl cyclase inhibitor** followed by direct application of **membrane-permeable cAMP**. [5 marks]",
        hints: [
          "Trace all steps from extracellular GPCR binding → GDP/GTP G-protein activation → adenylyl cyclase → cAMP → PKA phosphorylation cascade → glycogen phosphorylase.",
          "Explain why each enzymatic relay produces huge signal amplification (~10⁵-fold) within a second.",
          "Deduce both halves of the drug experiment: why blocking adenylyl cyclase stops epinephrine, and why direct cAMP restores glycogen breakdown.",
        ],
        modelAnswer:
          "Polar epinephrine cannot cross the hydrophobic bilayer core, so it binds the extracellular domain of a 7-transmembrane GPCR on the hepatocyte surface. This activates an intracellular G-protein (exchanging GDP for GTP), which switches on membrane-bound adenylyl cyclase to convert ATP into the second messenger cyclic AMP. Cyclic AMP activates protein kinase A, initiating a phosphorylation cascade that activates glycogen phosphorylase to break glycogen into glucose-1-phosphate. Because each enzymatic step activates many downstream copies, a tiny hormone trace is amplified up to 10⁵-fold within a second. Blocking adenylyl cyclase prevents cAMP synthesis and abolishes epinephrine's effect, whereas supplying membrane-permeable cAMP directly bypasses the blocked enzyme downstream to reactivate protein kinase A and restore glycogenolysis.",
        markScheme: [
          {
            point: "Hydrophilic epinephrine binds a plasma-membrane GPCR and activates an intracellular G-protein (GDP → GTP).",
            keywords: ["gpcr", "g-protein", "gtp", "hydrophobic bilayer"],
          },
          {
            point: "Activated G-protein stimulates membrane-bound adenylyl cyclase to convert ATP into second messenger cAMP.",
            keywords: ["adenylyl cyclase", "atp", "second messenger", "cyclic amp"],
          },
          {
            point: "cAMP activates protein kinase A (phosphorylation cascade), activating glycogen phosphorylase (glycogen → glucose-1-phosphate).",
            keywords: ["protein kinase a", "phosphorylation cascade", "glycogen phosphorylase", "glucose-1-phosphate"],
          },
          {
            point: "Multi-step enzymatic relay amplifies a tiny signal massively (~10⁵-fold) in under a second.",
            keywords: ["amplified", "10⁵", "downstream copies"],
          },
          {
            point: "Blocking adenylyl cyclase halts cAMP production and epinephrine response, while direct cAMP acts downstream of the block to reactivate PKA and restore glycogenolysis.",
            keywords: ["abolishes", "bypasses", "downstream", "restore"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid GPCR signaling cascade or experimental deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions membrane receptor and cAMP with missing relay steps or inaccurate bypass deduction." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately outlines GPCR → G-protein → adenylyl cyclase → cAMP → kinase cascade and outlines downstream bypass." },
          { band: "5", marks: [5, 5], descriptor: "Complete HL pathway with GDP/GTP switch, glycogen phosphorylase, 10⁵-fold amplification, and exact downstream-bypass reasoning." },
        ],
        commonError:
          "Claiming epinephrine diffuses into the liver cell to activate adenylyl cyclase directly, or confusing an upstream adenylyl cyclase block (bypassed by cAMP) with a downstream PKA block.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "chemical-signaling-hl",
        marks: 4,
        question:
          "Explain the molecular mechanism by which **hydrophobic steroid hormones** (such as testosterone or progesterone) alter protein composition inside target cells, and explain how two tissues exposed to identical blood levels of a single ligand can produce different responses or ignore it completely. [4 marks]",
        hints: [
          "Trace membrane entry (simple diffusion), intracellular receptor binding, hormone–receptor complex translocation, DNA hormone-response elements, RNA polymerase transcription, and mRNA translation.",
          "Explain specificity (cells lacking receptors do not respond) and differential intracellular effectors across receptor-positive cell types.",
        ],
        modelAnswer:
          "Lipid-soluble steroid ligands diffuse directly across the phospholipid bilayer and bind specific intracellular receptor proteins located in the cytoplasm or nucleus. Ligand binding triggers a conformational change producing an active hormone–receptor complex that enters the nucleus (if formed cytoplasmically) and binds upstream regulatory DNA hormone-response elements. Acting as a transcription factor, the complex recruits RNA polymerase to increase or inhibit transcription of specific mRNAs, whose translation alters cellular proteins over hours to days. Cells that do not express the complementary receptor ignore the circulating hormone completely, while receptor-expressing tissues equipped with different intracellular effector proteins or accessible target genes can generate distinct or even opposite physiological responses to the same ligand.",
        markScheme: [
          {
            point: "Hydrophobic steroid crosses the phospholipid bilayer by simple diffusion and binds an intracellular cytoplasmic or nuclear receptor.",
            keywords: ["diffuse directly", "phospholipid bilayer", "intracellular receptor"],
          },
          {
            point: "Hormone–receptor complex binds DNA hormone-response elements as a transcription factor recruiting RNA polymerase.",
            keywords: ["hormone-response elements", "transcription factor", "rna polymerase"],
          },
          {
            point: "Alters specific mRNA transcription and translation into new proteins (slower onset, longer duration).",
            keywords: ["mrnas", "translation", "hours to days", "new proteins"],
          },
          {
            point: "Cells lacking the specific receptor do not respond, while cells with different intracellular effectors/genes respond differently to the same ligand.",
            keywords: ["lacking", "do not express", "effector", "opposite"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid steroid or specificity mechanism." },
          { band: "1–2", marks: [1, 2], descriptor: "States steroids enter cells and affect DNA briefly without transcription-factor mechanism or receptor/effector specificity." },
          { band: "3–4", marks: [3, 4], descriptor: "Thorough HL explanation of diffusion, intracellular receptor/HRE transcription factor, mRNA translation, and receptor absence vs distinct intracellular effectors." },
        ],
        commonError:
          "Claiming steroid hormones act faster than peptide hormones because they cross membranes directly, or stating that steroids bind directly to DNA without an intracellular receptor protein.",
      },
      {
        id: "c1-c2-interaction-molecules-cells-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "neural-signaling",
        marks: 6,
        question:
          "Analyse how an **oscilloscope trace** of an axonal action potential demonstrates the **all-or-nothing law**, stimulus-intensity coding, **hyperpolarization (undershoot)**, and the **refractory period**, and explain why human **consciousness** is classified as an emergent property. [6 marks]",
        hints: [
          "Reference exact voltages on the trace: resting −70 mV, threshold −55 mV, identical +30 mV peak regardless of suprathreshold stimulus size, and ~−80 mV undershoot.",
          "Explain how stimulus strength is encoded (spike frequency, not amplitude), why undershoot happens (slow-closing voltage-gated K⁺ channels), and the dual function of the refractory period.",
          "Finish with why studying a single isolated neuron cannot predict whole-brain emergent consciousness.",
        ],
        modelAnswer:
          "On a voltage-versus-time trace, any depolarizing input remaining below the −55 mV threshold decays back to −70 mV without firing, whereas every input reaching or exceeding −55 mV triggers an identical full spike peaking near +30 mV (the all-or-nothing law). Because spike amplitude never grows taller, stronger stimuli are encoded exclusively by a higher frequency of action potentials per second. Following repolarization past −70 mV, voltage-gated K⁺ channels close slowly, allowing extra outward K⁺ diffusion that produces a brief hyperpolarizing undershoot to roughly −80 mV before resting potential stabilizes. Meanwhile, inactivated voltage-gated Na⁺ channels enforce a refractory period that prevents backward impulse propagation and caps maximum firing frequency. Studying any single axon trace reveals only standardized electrical spikes; human consciousness is an emergent property arising from complex, integrated patterns of synaptic signaling across billions of interconnected neurons and trillions of synapses, impossible to predict from any isolated neuron alone.",
        markScheme: [
          {
            point: "Subthreshold inputs (< −55 mV) trigger no spike, while any stimulus reaching/exceeding −55 mV fires an identical +30 mV spike (all-or-nothing).",
            keywords: ["-55 mv", "+30 mv", "identical", "without firing"],
          },
          {
            point: "Stronger stimuli are encoded by higher action-potential frequency rather than larger spike amplitude.",
            keywords: ["higher frequency", "amplitude", "per second"],
          },
          {
            point: "Hyperpolarization (~−80 mV undershoot) results from voltage-gated K⁺ channels closing slowly, allowing extra K⁺ efflux.",
            keywords: ["-80 mv", "close slowly", "extra outward k+", "undershoot"],
          },
          {
            point: "Inactivated voltage-gated Na⁺ channels create a refractory period preventing backward propagation.",
            keywords: ["inactivated", "backward", "prevents"],
          },
          {
            point: "The refractory period also sets an upper limit on maximum impulse firing frequency.",
            keywords: ["caps maximum", "maximum firing frequency", "upper limit"],
          },
          {
            point: "Consciousness is an emergent property arising from complex integrated interactions across billions of neurons and trillions of synapses, unpredictable from one isolated neuron.",
            keywords: ["billions", "trillions", "integrated", "isolated neuron"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid oscilloscope or neurobiology analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions threshold or frequency briefly with inaccurate voltages, missing undershoot mechanism, or vague consciousness statement." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately analyses all-or-nothing voltages, frequency coding, and either undershoot/refractory mechanics or emergent consciousness." },
          { band: "5–6", marks: [5, 6], descriptor: "Rigorous IB HL synthesis integrating −55/+30/−80 mV trace features, frequency coding, slow K⁺ closure, dual refractory roles, and network-level emergent consciousness." },
        ],
        commonError:
          "Stating that stronger stimuli produce taller action potentials above +30 mV, or claiming the Na⁺/K⁺ pump causes the −80 mV hyperpolarization undershoot.",
      },
    ],
  },
];
