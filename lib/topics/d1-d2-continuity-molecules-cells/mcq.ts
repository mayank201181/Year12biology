import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: Replication, PCR, Protein Synthesis & Mutations (15 MCQs)
  // answerIndex sequence: [2, 0, 3, 1, 0, 2, 1, 3, 2, 0, 3, 1, 0, 2, 3]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m1",
    title: "Paper 1A · Replication, Protein Synthesis & Mutations (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Meselson–Stahl density tracking",
        question:
          "In the Meselson–Stahl experiment, *E. coli* DNA fully labelled with heavy nitrogen (¹⁵N) was transferred to light nitrogen (¹⁴N) medium for **two** complete rounds of replication. Which CsCl density-gradient banding pattern confirms semi-conservative replication?",
        options: [
          "100% single intermediate hybrid band (¹⁵N/¹⁴N) with no light DNA",
          "25% heavy band (¹⁵N/¹⁵N) and 75% light band (¹⁴N/¹⁴N) with no hybrid",
          "50% intermediate hybrid band (¹⁵N/¹⁴N) and 50% light band (¹⁴N/¹⁴N)",
          "50% heavy band (¹⁵N/¹⁵N) and 50% intermediate hybrid band (¹⁵N/¹⁴N)",
        ],
        answerIndex: 2,
        hints: [
          "After 1 round in ¹⁴N, all duplexes are ¹⁵N/¹⁴N hybrids. Now unwind each hybrid strand and build a new ¹⁴N partner.",
        ],
        explanation:
          "At Generation 1, both strands of the single ¹⁵N/¹⁵N parent pair with new ¹⁴N strands, yielding two ¹⁵N/¹⁴N hybrids. At Generation 2, separating those four strands gives two ¹⁵N/¹⁴N hybrids (50%) and two ¹⁴N/¹⁴N light duplexes (50%). A single 100% hybrid band occurs at Generation 1, not Generation 2, and conservative replication would have left a heavy ¹⁵N/¹⁵N band.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Replication enzyme matching",
        question: "What is the primary biochemical function of **helicase** at a DNA replication fork?",
        options: [
          "Unwinding the DNA double helix and breaking hydrogen bonds between base pairs",
          "Catalysing phosphodiester bonds between incoming deoxyribonucleotides on templates",
          "Sealing nicks in the sugar–phosphate backbone between adjacent Okazaki fragments",
          "Synthesizing short complementary RNA primers to expose a free 3'-hydroxyl group",
        ],
        answerIndex: 0,
        hints: [
          "Before nucleotides can pair with a template, the two complementary strands must first be unzipped.",
        ],
        explanation:
          "Helicase unwinds the double helix and breaks hydrogen bonds linking complementary bases (A–T, C–G), exposing single-stranded templates. Forming phosphodiester bonds is the role of DNA polymerase, sealing nicks is DNA ligase, and making RNA primers is DNA primase.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Antiparallel 5'→3' synthesis rule",
        question:
          "Why must the **lagging strand** be synthesized discontinuously as Okazaki fragments during DNA replication?",
        options: [
          "Helicase only unwinds the lagging template in isolated bursts behind the fork",
          "DNA ligase cannot form phosphodiester bonds unless strands are built in fragments",
          "DNA primase can only bind nucleotides along the 5'→3' template strand direction",
          "DNA strands are antiparallel and DNA polymerase III only adds bases to a 3'-OH end",
        ],
        answerIndex: 3,
        hints: [
          "Which carbon on the growing DNA strand accepts the next incoming dNTP?",
          "Apply the 5'→3' synthesis constraint to two antiparallel template strands running in opposite directions at the fork.",
        ],
        explanation:
          "Because DNA polymerase III can only catalyse nucleotide addition onto a free 3'-OH group (5'→3' synthesis), the strand oriented opposite to fork progression must be built backwards away from the fork in short primed Okazaki fragments. Helicase unwinds both strands smoothly together.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Lagging-strand assembly line",
        question:
          "Which enzyme removes the short RNA primers from Okazaki fragments and replaces them with DNA nucleotides?",
        options: [
          "DNA polymerase III",
          "DNA polymerase I",
          "DNA primase",
          "DNA gyrase",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish the main elongating polymerase from the primer-replacing polymerase.",
          "Remember the lagging-strand sequence: Primase → Pol III → Pol I → Ligase.",
        ],
        explanation:
          "DNA polymerase I excises RNA primer nucleotides and replaces them with complementary DNA nucleotides before DNA ligase seals the final sugar–phosphate nick. DNA polymerase III performs main 5'→3' elongation and proofreading, whereas primase creates the RNA primers.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "PCR thermal cycling stages",
        question:
          "During the **Polymerase Chain Reaction (PCR)**, why is the reaction mixture heated to approximately **95 °C** at the start of each cycle?",
        options: [
          "To break hydrogen bonds and denature double-stranded DNA into single templates",
          "To activate thermostable Taq polymerase at its optimal extension temperature",
          "To allow short synthetic DNA primers to anneal cleanly to flanking sequences",
          "To break covalent phosphodiester bonds and cut target DNA into short fragments",
        ],
        answerIndex: 0,
        hints: [
          "Which bonds hold two complementary DNA strands together versus holding one backbone together?",
          "Recall the three PCR temperatures: ~95 °C (denaturation), ~55 °C (annealing), ~72 °C (extension).",
        ],
        explanation:
          "Heating to ~95 °C supplies thermal energy to disrupt hydrogen bonds between complementary bases, separating double-stranded DNA into single-stranded templates without breaking covalent phosphodiester backbones. Annealing occurs around 50–65 °C and Taq polymerase extends maximally at ~72 °C.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "PCR exponential doubling",
        question:
          "A forensic sample starts with **3** intact copies of a target STR region. Assuming 100% amplification efficiency, how many copies exist after **5** complete PCR cycles?",
        options: [
          "30 copies",
          "48 copies",
          "96 copies",
          "243 copies",
        ],
        answerIndex: 2,
        hints: [
          "Each PCR cycle doubles the total number of target DNA copies.",
          "Evaluate {{N = N_0 * 2^n}} with {{N_0 = 3}} and {{n = 5}}.",
        ],
        explanation:
          "Using {{N = N_0 * 2^n}}, substitute {{N_0 = 3}} and {{n = 5}}: {{3 * 2^5 = 3 * 32 = 96}} copies. Computing {{3^5 = 243}} confuses the base with the initial copy count, while {{3 * 2 * 5 = 30}} treats exponential doubling as linear multiplication.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Electrophoresis charge & size mobility",
        question:
          "During agarose **gel electrophoresis** of PCR-amplified STR DNA samples, which statement accurately describes fragment migration?",
        options: [
          "Positively charged fragments migrate toward the negative cathode; larger pieces move farthest",
          "Negatively charged fragments migrate toward the positive anode; smaller pieces move farthest",
          "Negatively charged fragments migrate toward the positive anode; larger pieces move farthest",
          "Neutral DNA fragments diffuse radially from wells at rates proportional to base composition",
        ],
        answerIndex: 1,
        hints: [
          "What electrical charge do the phosphate groups on the DNA backbone carry?",
          "Does a small molecule or a huge tangled molecule weave more easily through gel pores?",
        ],
        explanation:
          "Phosphate groups give DNA a net negative charge, pulling fragments through the gel towards the positive anode. Smaller fragments encounter less friction in the agarose mesh and therefore migrate faster and farther than larger fragments.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Antisense-to-mRNA base pairing",
        question:
          "A short segment of the **antisense (template) DNA strand** has the base sequence `3'-TAC-GCA-TTC-5'`. What is the complementary **mRNA** sequence transcribed from this template?",
        options: [
          "`5'-ATG-CGT-AAG-3'`",
          "`5'-UAC-GCA-UUC-3'`",
          "`5'-AUG-CGU-TTG-3'`",
          "`5'-AUG-CGU-AAG-3'`",
        ],
        answerIndex: 3,
        hints: [
          "Because the given strand is the antisense template, pair every base with its RNA complement (A→U, T→A, C→G, G→C).",
          "Check that your mRNA contains U instead of T throughout.",
        ],
        explanation:
          "Complementary RNA transcription of `3'-TAC-GCA-TTC-5'` converts `TAC → AUG`, `GCA → CGU`, and `TTC → AAG`, producing `5'-AUG-CGU-AAG-3'`. Sequences containing T represent DNA rather than mRNA, and copying `UAC-GCA-UUC` treats the antisense template as if it were the sense strand.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Properties of the genetic code",
        question:
          "What does it mean that the genetic code is **degenerate (redundant)**, and what biological consequence follows?",
        options: [
          "A single codon can specify several amino acids, increasing protein diversity per gene",
          "Nearly all organisms share identical codon assignments, permitting transgenic gene transfer",
          "Several different codons specify the same amino acid, buffering many third-base substitutions",
          "Adjacent codons share overlapping nucleotides, compressing gene length inside small nuclei",
        ],
        answerIndex: 2,
        hints: [
          "There are 61 amino-acid coding codons but only 20 standard amino acids.",
          "Think about why a third-base change like `CCU → CCC` can be completely silent.",
        ],
        explanation:
          "Degeneracy means multiple synonymous codons encode the same amino acid (for example, four codons specify proline), which buffers organisms against many point mutations via silent substitutions. Sharing codons across species describes universality, and the code is unambiguous (one codon never encodes two different amino acids) and non-overlapping.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Eukaryotic pre-mRNA splicing",
        question:
          "How does **alternative splicing** enable the ~20,000 protein-coding genes in the human genome to generate over 100,000 distinct proteins?",
        options: [
          "Spliceosomes excise introns and join different combinations of exons from one pre-mRNA",
          "Ribosomes read the same mature mRNA in three shifted reading frames simultaneously",
          "RNA polymerase transcribes both the sense and antisense strands of every structural gene",
          "Introns are selectively translated into variable polypeptide domains inside the cytosol",
        ],
        answerIndex: 0,
        hints: [
          "Which regions of pre-mRNA are kept in mature mRNA (exons) versus removed (introns)?",
          "Can the same pre-mRNA transcript keep exon 3 in one tissue and skip exon 3 in another?",
        ],
        explanation:
          "During alternative splicing, spliceosomes remove introns and splice together different subsets of exons from the same pre-mRNA, yielding tissue-specific mature mRNAs and distinct protein isoforms. Introns are non-coding regions removed prior to translation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Post-translational activation",
        question:
          "How is newly translated **preproinsulin** converted into biologically active human **insulin**?",
        options: [
          "Spliceosomes remove an intron from preproinsulin mRNA inside the rough ER lumen",
          "Ribosomes attach a ubiquitin chain that folds preproinsulin into an active monomer",
          "Two separate genes are translated on free ribosomes and joined by peptide bonds",
          "Proteolytic cleavage removes signal and C-peptides, leaving A and B chains linked by disulfide bonds",
        ],
        answerIndex: 3,
        hints: [
          "Is insulin activated before translation (RNA level) or after translation (polypeptide level)?",
          "Recall how mature insulin consists of two short polypeptide chains linked together by covalent disulfide bridges.",
        ],
        explanation:
          "Active insulin is produced by post-translational modification: the signal peptide is removed to form proinsulin, disulfide bonds form between cysteine residues, and proteases cleave out the central C-peptide leaving the linked A and B chains. Ubiquitin instead tags proteins for proteasome degradation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mutations-division-cancer",
        strategy: "Sickle-cell molecular genetics",
        question:
          "Which molecular change in the *HBB* β-globin gene directly causes **sickle-cell anaemia**?",
        options: [
          "A single-base deletion causing a frameshift from codon 6 to the end of β-globin",
          "A missense substitution changing mRNA GAG to GUG, replacing glutamic acid with valine",
          "A nonsense substitution converting codon 6 into UAG, producing a truncated β-globin",
          "A silent substitution changing mRNA GAG to GAA, altering haemoglobin folding rate",
        ],
        answerIndex: 1,
        hints: [
          "Does sickle-cell anaemia involve a single swapped amino acid or a truncated/frameshifted protein?",
          "Recall the exact hydrophilic-to-hydrophobic swap at amino acid position 6.",
        ],
        explanation:
          "Sickle-cell anaemia results from a single-base missense substitution (sense DNA `GAG → GTG`, mRNA `GAG → GUG`) that replaces charged hydrophilic glutamic acid with non-polar hydrophobic valine at position 6, causing deoxy-haemoglobin molecules to stick together into rigid fibres.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Define",
        guideRef: "mutations-division-cancer",
        strategy: "Classifying point mutations",
        question: "What characterizes a **nonsense** point mutation inside a protein-coding exon?",
        options: [
          "A base substitution converts an amino-acid codon into a premature stop codon, truncating translation",
          "A base substitution replaces one codon with a synonym encoding the exact same amino acid",
          "A single nucleotide insertion shifts every downstream triplet reading frame along the mRNA",
          "A base substitution occurs inside a non-coding intron without modifying exon splicing sites",
        ],
        answerIndex: 0,
        hints: [
          "Compare the three point-substitution outcomes: silent, missense, and nonsense.",
          "What happens if `UAC` (Tyr) mutates to `UAA`?",
        ],
        explanation:
          "A nonsense mutation replaces an amino-acid codon with one of the three stop codons (`UAA`, `UAG`, `UGA`), terminating translation early and yielding a shortened, usually non-functional polypeptide. Replacing a codon with a synonym is a silent mutation, and inserting one base causes a frameshift.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "mutations-division-cancer",
        strategy: "Reading-frame arithmetic",
        question:
          "Why is deleting **one** nucleotide near the start of a coding sequence typically far more disruptive to protein function than deleting **three** consecutive nucleotides in the same region?",
        options: [
          "Deleting one nucleotide halts RNA polymerase immediately, whereas three nucleotides allow transcription",
          "Deleting one nucleotide breaks DNA ligase repair, whereas three nucleotides are excised by Pol I",
          "Deleting one nucleotide shifts all downstream codons, whereas three nucleotides omit one amino acid",
          "Deleting one nucleotide converts a somatic mutation into a heritable germ-line mutation in gametes",
        ],
        answerIndex: 2,
        hints: [
          "How many bases make up one mRNA codon?",
          "Trace the reading frame downstream of a 1-base deletion versus a 3-base deletion.",
        ],
        explanation:
          "Because codons are non-overlapping triplets, a 1-base deletion causes a frameshift that alters virtually every amino acid downstream (and often introduces a premature stop codon). Deleting 3 consecutive bases removes a single amino acid while leaving the downstream reading frame intact.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "CRISPR–Cas9 mechanism",
        question:
          "How does the **CRISPR–Cas9** system achieve high target specificity when editing a chosen eukaryotic gene?",
        options: [
          "Cas9 alone recognizes unique 20-base protein motifs without requiring any nucleic acid guide",
          "DNA ligase targets methylated promoter cytosines and cuts out whole exons spontaneously",
          "Taq polymerase amplifies the mutated exon while helicase selectively deletes the faulty allele",
          "A synthetic guide RNA base-pairs with the complementary DNA locus and directs Cas9 cleavage",
        ],
        answerIndex: 3,
        hints: [
          "Which component provides sequence specificity and which component actually cuts the DNA?",
          "Think about complementary RNA–DNA base pairing guiding an endonuclease.",
        ],
        explanation:
          "In CRISPR–Cas9 editing, a programmable guide RNA (gRNA) binds by complementary base pairing to the exact target DNA sequence next to a PAM motif, guiding the Cas9 endonuclease to make a precise double-strand cut for gene knockout or homology-directed repair.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "5'-triphosphate energy & proofreading",
        question:
          "Why would proofreading excision of a mismatched nucleotide halt chain elongation if DNA polymerase synthesized new strands in the **3'→5' direction** instead of **5'→3'**?",
        options: [
          "Helicase could no longer separate complementary hydrogen bonds ahead of a 3'→5' polymerase",
          "Removing the mismatched base would leave a 5'-monophosphate end with no triphosphate energy to extend",
          "DNA primase would be unable to attach complementary uracil nucleotides onto a single-stranded template",
          "Deoxyribose sugars lack a fifth carbon atom capable of forming covalent bonds along a backbone",
        ],
        answerIndex: 1,
        hints: [
          "Where on an incoming dNTP are the high-energy phosphate bonds located?",
          "Consider what chemical group stays behind on the growing chain if a mismatched terminal base is snipped off during 3'→5' growth versus 5'→3' growth.",
        ],
        explanation:
          "Incoming dNTPs carry their high-energy triphosphate tail on the 5' carbon, so 5'→3' extension uses each fresh incoming dNTP to power condensation onto a free 3'-OH even after proofreading excision. In hypothetical 3'→5' growth, the energy would reside on the growing chain's 5' end, so cutting off a mismatched base would leave an unextendable 5'-monophosphate dead end. A common trap is blaming helicase unwinding, which is independent of polymerase proofreading chemistry.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "STR paternity band inheritance",
        question:
          "An STR gel electrophoresis profile of a child shows **four** distinct DNA bands: bands **1** and **3** match the mother's profile, whereas bands **2** and **4** are absent from the mother. Which banding pattern must the biological father's profile display at these loci?",
        options: [
          "It must contain both bands 2 and 4, and may also include additional bands not inherited by this child",
          "It must contain only bands 1, 2, 3, and 4 with zero additional bands at any other gel positions",
          "It must contain bands 1 and 3 so every maternal STR repeat is duplicated in the diploid child",
          "It need only match either band 2 or band 4 because STR lengths mutate during gel electrophoresis",
        ],
        answerIndex: 0,
        hints: [
          "Every band in a child's STR profile must be inherited from either the mother or the biological father.",
          "Since the mother lacks bands 2 and 4, who must carry BOTH of those alleles, and can that parent carry other uninherited alleles too?",
        ],
        explanation:
          "Because every STR band in a child originates from either the egg or the sperm, any band absent from the mother (bands 2 and 4) must be present in the biological father's profile, alongside any alternate homologous alleles the father did not pass to this child. Students often mistakenly assume the father's profile must match the child's entire gel identically, forgetting that each diploid parent transmits only half of their alleles.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "tRNA charging specificity",
        question:
          "What is the primary biochemical function of an ATP-dependent **tRNA-activating enzyme** during eukaryotic protein synthesis?",
        options: [
          "Catalysing peptide bond formation between neighbouring amino acids inside the ribosomal P and A sites",
          "Guiding the small ribosomal subunit to locate the AUG start codon near the mRNA 5' methylated cap",
          "Excising non-coding introns from eukaryotic pre-mRNA transcripts before nuclear pore export",
          "Attaching a specific amino acid covalently to the 3'-CCA acceptor end of its matching tRNA molecule",
        ],
        answerIndex: 3,
        hints: [
          "How does a tRNA molecule acquire the exact amino acid that matches its anticodon?",
          "Recall the 3'-CCA stem on tRNA and why charging requires ATP hydrolysis.",
        ],
        explanation:
          "Each tRNA-activating enzyme uses energy from ATP hydrolysis to covalently link one specific amino acid to the 3'-CCA acceptor end of its matching tRNA, ensuring fidelity between anticodon and amino acid. Peptide bond formation is instead catalysed by peptidyl transferase (catalytic rRNA) in the ribosome, and intron removal is performed by spliceosomes.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "UV mutagen DNA lesion",
        question:
          "How does prolonged exposure to **ultraviolet (UV) radiation** directly damage epidermal DNA and increase mutation risk during subsequent S-phase replication?",
        options: [
          "By methylating cytosine bases in promoter CpG islands so DNA polymerase cannot access the gene",
          "By inducing covalent links between adjacent thymine bases (thymine dimers) that distort the double helix",
          "By hydrolysing peptide bonds inside histone cores so nucleosomes cannot condense during prophase",
          "By converting adenine directly into uracil along the sense strand before RNA polymerase initiates",
        ],
        answerIndex: 1,
        hints: [
          "Which specific DNA base pairs abnormally with its neighbour on the same strand after absorbing UV photons?",
          "Think about the bulky kink formed on one strand that causes DNA polymerase to misread bases during replication.",
        ],
        explanation:
          "UV light causes adjacent thymine bases on the same DNA strand to form abnormal covalent bonds (thymine dimers), distorting the double helix and causing replication errors if unrepaired. A frequent misconception is equating physical UV mutagenesis with epigenetic cytosine methylation, which does not change the DNA base sequence.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Protein turnover & recycling",
        question:
          "After translation in a eukaryotic cell, an enzyme misfolds into an inactive shape and must be cleared before toxic aggregates form. Which intracellular pathway targets and recycles this defective polypeptide?",
        options: [
          "Spliceosomes excise the misfolded peptide segment and ligate the remaining domains into active enzymes",
          "Peptidyl transferase reverses condensation in the ribosomal E site to detach damaged amino acids",
          "Tagging with ubiquitin directs the polypeptide to a proteasome, which hydrolyses it into reusable amino acids",
          "DNA polymerase I degrades the misfolded polypeptide using 3'→5' exonuclease cleavage inside the nucleus",
        ],
        answerIndex: 2,
        hints: [
          "Is the problem at the RNA level or the finished polypeptide level?",
          "Recall the small tagging protein and barrel-shaped complex responsible for controlled eukaryotic protein recycling.",
        ],
        explanation:
          "Damaged or obsolete eukaryotic polypeptides are covalently tagged with ubiquitin chains and fed into a proteasome, which breaks peptide bonds to recycle reusable amino acids. Students frequently confuse spliceosomes (which splice pre-mRNA introns, not polypeptides) or DNA polymerase I proofreading (which acts on DNA nucleotides) with post-translational protein turnover.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Define semi-conservative replication and its role in genetic continuity",
        question:
          "What does it mean that eukaryotic and prokaryotic DNA replication is **semi-conservative**?",
        options: [
          "Each new double helix retains one original parental strand paired with one newly synthesized complementary strand",
          "One daughter cell inherits the intact original double helix while the other inherits two entirely new strands",
          "Only half of the cell's genes are copied during S phase while the remaining genes are transcribed from RNA",
          "Every newly formed DNA strand is a patchwork alternating between old parental and newly built segments",
        ],
        answerIndex: 0,
        explanation:
          "In semi-conservative replication, the parental helix unwinds and each single strand serves as a template for a complementary new strand, so every daughter double helix consists of one conserved parental strand and one newly synthesized strand. Keeping both old strands together describes the disproved conservative model, whereas patchwork strands describe the disproved dispersive model.",
        hints: [
          "Focus on what each of the two resulting DNA double helices contains after one round of replication.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q22",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Link Taq DNA polymerase thermostability to 95 °C PCR denaturation",
        question:
          "Why does the Polymerase Chain Reaction (PCR) rely specifically on **Taq DNA polymerase** isolated from *Thermus aquaticus* rather than human DNA polymerase?",
        options: [
          "Taq polymerase uses uracil nucleotides instead of thymine to stabilize single-stranded DNA",
          "Taq polymerase breaks hydrogen bonds between template strands so heating to 95 °C is unnecessary",
          "Taq polymerase resists thermal denaturation at 95 °C and works efficiently at ~72 °C across repeated cycles",
          "Taq polymerase separates amplified STR fragments by size without needing agarose gel electrophoresis",
        ],
        answerIndex: 2,
        explanation:
          "Because each PCR cycle heats the reaction mixture to ~95 °C to denature double-stranded DNA, human DNA polymerase with a ~37 °C optimum would permanently denature during cycle 1. Thermostable Taq polymerase from hot-spring bacteria withstands 95 °C and catalyses DNA extension rapidly around 72 °C without needing replenishment.",
        hints: [
          "Consider the extreme denaturation temperature of ~95 °C repeated in every cycle of PCR.",
          "What happens to human enzymes exposed to 95 °C?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Solve N = N₀ × 2ⁿ for the minimum number of PCR cycles n",
        question:
          "A cheek-swab DNA sample contains **6** intact copies of a target STR locus before PCR begins. Assuming 100% amplification efficiency, what is the **minimum** number of complete PCR cycles needed to produce at least **1 500** copies?",
        options: [
          "7 cycles",
          "8 cycles",
          "250 cycles",
          "9 cycles",
        ],
        answerIndex: 1,
        explanation:
          "Each PCR cycle doubles the number of target copies, so N = N₀ × 2ⁿ. With N₀ = 6, seven cycles give 6 × 128 = 768 (too few) and eight cycles give 6 × 256 = 1 536, the first total above 1 500, so 8 cycles is the minimum. Dividing 1 500 by 6 to get 250 treats the growth as linear instead of repeated doubling.",
        hints: [
          "Use the exponential amplification equation N = N₀ × 2ⁿ.",
          "Keep doubling from 6 and count the cycles until the total first passes 1 500.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Sense (coding) DNA matches mRNA with U replacing T",
        question:
          "A coding region on the **sense (coding) strand** of a DNA molecule has the base sequence `ATG-CCA-GTT-CGA`. What is the base sequence of the resulting **mRNA** transcript?",
        options: [
          "UAC-GGU-CAA-GCU",
          "ATG-CCA-GTT-CGA",
          "TAC-GGT-CAA-GCT",
          "AUG-CCA-GUU-CGA",
        ],
        answerIndex: 3,
        explanation:
          "RNA polymerase transcribes the complementary antisense (template) DNA strand into mRNA. Consequently, the mRNA transcript carries the exact same base sequence as the sense (coding) DNA strand except that uracil (U) replaces thymine (T), giving AUG-CCA-GUU-CGA. Writing UAC-GGU-CAA-GCU mistakenly complements the sense strand instead of the antisense strand.",
        hints: [
          "Check carefully whether the question provides the sense (coding) strand or the antisense (template) strand.",
          "Remember that mRNA matches the sense strand directly with U substituted for every T.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Match tRNA anticodon-codon pairing and polypeptide bond formation",
        question:
          "During translation inside a ribosome, what is the specific role of **transfer RNA (tRNA)** molecules?",
        options: [
          "Unwinding double-stranded nuclear DNA so RNA polymerase can copy genes into mRNA",
          "Providing structural pores in the nuclear envelope through which polypeptides exit the cell",
          "Delivering specific amino acids to the ribosome and pairing complementary anticodons with mRNA codons",
          "Replicating messenger RNA strands semi-conservatively so two identical mRNAs form per gene",
        ],
        answerIndex: 2,
        explanation:
          "Each tRNA molecule carries a specific amino acid at its binding site and exposes a three-base anticodon loop that forms complementary hydrogen bonds with a matching mRNA codon inside the ribosome, positioning amino acids in exact order for peptide bond condensation.",
        hints: [
          "Think of tRNA as the molecular adaptor linking nucleotide triplets on mRNA to specific amino acids.",
          "Which three-base region on tRNA recognizes an mRNA codon?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q26",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Count amino acids from coding mRNA length including terminal stop codon",
        question:
          "A continuous mRNA coding region is **273** nucleotides long, beginning with an `AUG` start codon and terminating with a `UAG` stop codon. How many amino acids will the translated polypeptide contain?",
        options: [
          "90 amino acids",
          "91 amino acids",
          "272 amino acids",
          "89 amino acids",
        ],
        answerIndex: 0,
        explanation:
          "Divide 273 nucleotides by 3 bases per codon to get 91 codons in total. Because the terminal UAG stop codon triggers polypeptide release without adding an amino acid, subtract 1 codon: 91 − 1 = 90 amino acids. Reporting 91 mistakenly counts the stop codon as an amino acid.",
        hints: [
          "First divide total coding nucleotides by 3 to determine the total number of triplet codons.",
          "Does the UAG stop codon encode an amino acid?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mutations-division-cancer",
        strategy: "Classify silent substitution via degeneracy of the genetic code",
        question:
          "A random base substitution alters an mRNA codon from `GGA` to `GGU`. Consulting a genetic code table reveals that both `GGA` and `GGU` encode the amino acid **glycine**. How is this mutation classified?",
        options: [
          "Nonsense mutation causing early polypeptide truncation",
          "Frameshift mutation altering every downstream amino acid",
          "Missense mutation replacing one amino acid with another",
          "Silent mutation leaving the primary amino-acid sequence unchanged",
        ],
        answerIndex: 3,
        explanation:
          "Because the genetic code is degenerate, multiple codons often specify the same amino acid. A base substitution that produces a synonymous codon encoding the exact same amino acid (glycine) leaves the polypeptide's primary sequence unaffected and is classified as a silent mutation.",
        hints: [
          "Compare the amino acid produced before and after the base substitution.",
          "Recall the name for a substitution buffered by genetic-code degeneracy.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m1-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Contrast heritability of somatic vs germ-line mutations",
        question:
          "Why can a random base mutation in an adult's **germ-line** cell contribute to evolution in a population, whereas a mutation in a **somatic** lung epithelial cell cannot?",
        options: [
          "Somatic cells never replicate DNA, whereas germ-line cells replicate DNA continuously",
          "Germ-line mutations are packaged into gametes and inherited by offspring, whereas somatic mutations affect only the individual",
          "Only germ-line mutations alter mRNA codons, whereas somatic mutations never change amino-acid sequences",
          "Somatic mutations always kill the organism immediately before mitosis can copy the altered chromosome",
        ],
        answerIndex: 1,
        explanation:
          "Germ-line mutations arise in gametes or gamete-forming cells and can therefore be passed across generations as new heritable alleles for natural selection. Somatic mutations occur in non-reproductive body cells and die with the individual rather than entering the offspring's genome.",
        hints: [
          "Which type of cell participates in fertilization to form the next generation's zygote?",
          "Recall what makes an allele 'heritable' across generations.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: Cell Division, Cancer & Epigenetics (15 MCQs)
  // answerIndex sequence: [1, 3, 0, 2, 1, 0, 3, 2, 1, 3, 0, 1, 2, 0, 3]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m2",
    title: "Paper 1A · Cell Division, Cancer & Epigenetics (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "mutations-division-cancer",
        strategy: "Cell-cycle phase sequence",
        question:
          "During which stage of the eukaryotic cell cycle does semi-conservative DNA replication double the chromatid content of each chromosome?",
        options: [
          "Prophase of mitosis",
          "S phase of interphase",
          "G₁ phase of interphase",
          "Metaphase of mitosis",
        ],
        answerIndex: 1,
        hints: [
          "DNA must already be copied before nuclear division (mitosis) begins.",
        ],
        explanation:
          "Semi-conservative DNA replication occurs during the S (synthesis) phase of interphase so each chromosome consists of two identical sister chromatids before the cell enters G₂ and mitosis. Prophase condenses already-replicated chromatin.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "mutations-division-cancer",
        strategy: "PMAT distinguishing features",
        question: "Which set of events specifically defines **Anaphase** of mitosis?",
        options: [
          "Chromatin supercoils into visible chromosomes and the nuclear envelope disintegrates",
          "Replicated chromosomes align singly along the cell equator attached to spindle fibres",
          "Nuclear envelopes reform around chromosome clusters and chromosomes decondense",
          "Centromeres divide and shortening spindle microtubules pull sister chromatids to opposite poles",
        ],
        answerIndex: 3,
        hints: [
          "Remember IPMAT: A = Apart! Which structures separate in mitotic anaphase?",
        ],
        explanation:
          "In mitotic anaphase, centromeres split and shortening spindle microtubules pull sister chromatids (now independent daughter chromosomes) to opposite poles. Equator alignment is metaphase, nuclear breakdown is prophase, and nuclear reformation is telophase.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Plant vs animal cytokinesis",
        question:
          "How does **cytokinesis** in a typical plant meristem cell differ from cytokinesis in an animal cell?",
        options: [
          "Plant cells fuse Golgi vesicles at the equator to form a cell plate; animal cells pinch a cleavage furrow",
          "Plant cells constrict an actin–myosin cleavage furrow; animal cells build a cellulose cell plate",
          "Plant cells divide the cytoplasm during prophase; animal cells divide it only during interphase",
          "Plant cells perform cytokinesis without spindle fibres; animal cells require centrioles for DNA copying",
        ],
        answerIndex: 0,
        hints: [
          "Why can a flexible animal plasma membrane pinch inward while a rigid cellulose plant wall cannot?",
          "Match Golgi vesicles + cell plate to plant cells, and actin–myosin contractile ring to animal cells.",
        ],
        explanation:
          "Because rigid cellulose cell walls prevent inward pinching, plant cells deliver Golgi-derived vesicles along the equator that fuse into a cell plate and new cell wall. Animal cells use a contractile ring of actin and myosin to draw the plasma membrane inward as a cleavage furrow.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Mitotic index formula",
        question:
          "In a microscope field of **200** onion root-tip cells, **162** are in interphase and **38** are in prophase, metaphase, anaphase, or telophase. What is the **mitotic index**?",
        options: [
          "0.23 (23%)",
          "0.81 (81%)",
          "0.19 (19%)",
          "0.38 (38%)",
        ],
        answerIndex: 2,
        hints: [
          "Mitotic index = (cells in mitosis) ÷ (total cells observed).",
          "Divide 38 by 200 — do NOT divide by 162!",
        ],
        explanation:
          "Mitotic index = {{38 / 200 = 0.19}} (or 19%). Dividing 38 by 162 gives 0.23 (the common error of leaving dividing cells out of the denominator), while 0.81 is the proportion of non-dividing interphase cells.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "mutations-division-cancer",
        strategy: "Meiosis I crossing-over mechanics",
        question:
          "Which chromatids exchange DNA segments during **crossing over**, and in which meiotic stage does this occur?",
        options: [
          "Sister chromatids of the same chromosome exchange segments during Metaphase II",
          "Non-sister chromatids of homologous chromosomes exchange segments at chiasmata in Prophase I",
          "Non-homologous chromosomes exchange segments randomly along the equator in Metaphase I",
          "Sister chromatids of replicated chromosomes exchange segments during Anaphase I",
        ],
        answerIndex: 1,
        hints: [
          "Swapping identical sister chromatids would not generate new allele combinations.",
          "Crossing over occurs while homologous bivalents are synapsed early in Meiosis I.",
        ],
        explanation:
          "During Prophase I, homologous chromosomes synapse into bivalents and **non-sister chromatids** break and rejoin at **chiasmata**, generating recombinant chromosomes with novel allele combinations. Sister chromatids are genetically identical clones.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Anaphase I vs Anaphase II",
        question:
          "What is pulled to opposite poles during **Anaphase I** of meiosis, reducing chromosome number from diploid (2n) to haploid (n)?",
        options: [
          "Whole homologous chromosomes, while sister chromatids remain attached at centromeres",
          "Individual sister chromatids after centromeres split cleanly at the cell equator",
          "Randomly broken chromosomal fragments produced during telophase recombination",
          "Unreplicated single-stranded DNA templates separated directly by DNA helicase",
        ],
        answerIndex: 0,
        hints: [
          "Why is Meiosis I called the reduction division?",
          "Centromeres do NOT divide until Anaphase II.",
        ],
        explanation:
          "In Anaphase I, spindle fibres pull intact homologous chromosomes (each still composed of two sister chromatids joined at its centromere) to opposite poles, halving the chromosome number from 2n to n. Sister chromatids separate later in Anaphase II.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Non-disjunction & aneuploidy",
        question:
          "How does **non-disjunction** during meiosis lead to an offspring with **trisomy 21 (Down syndrome)**?",
        options: [
          "Crossing over transfers an entire extra copy of chromosome 21 onto chromosome 1",
          "Mitotic cytokinesis fails in the adult ovary, doubling all 46 chromosomes in somatic cells",
          "DNA polymerase replicates chromosome 21 twice during S phase of the fertilized zygote",
          "Homologous pair 21 or sister chromatids fail to separate, yielding an n+1 gamete fertilized normally",
        ],
        answerIndex: 3,
        hints: [
          "Count the chromosomes in the abnormal gamete versus the normal partner gamete.",
          "24 (n+1) + 23 (n) = 47 chromosomes (trisomy 21).",
        ],
        explanation:
          "Non-disjunction is the failure of homologous chromosomes (Anaphase I) or sister chromatids (Anaphase II) to separate. A gamete receiving two copies of chromosome 21 (n + 1 = 24) fused with a normal gamete (n = 23) produces a zygote with three copies of chromosome 21 (2n + 1 = 47).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Random orientation power of 2",
        question:
          "A diploid insect species has {{2n = 12}} chromosomes. Ignoring crossing over, how many genetically distinct chromosome combinations can be generated per gamete by **random orientation** in Metaphase I?",
        options: [
          "24 combinations",
          "36 combinations",
          "64 combinations",
          "4096 combinations",
        ],
        answerIndex: 2,
        hints: [
          "Find the haploid number n (number of homologous pairs) before raising 2 to that power.",
          "With {{2n = 12}}, {{n = 6}}, so calculate {{2^6}}.",
        ],
        explanation:
          "Each of the {{n = 6}} homologous chromosome pairs can orient independently in 2 ways on the Metaphase I equator, giving {{2^6 = 64}} distinct gamete combinations. Raising 2 to the diploid count ({{2^12 = 4096}}) mistakenly doubles the exponent.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Cyclin–CDK checkpoint control",
        question:
          "How do **cyclins** control progression past eukaryotic cell-cycle checkpoints (such as G₁/S and G₂/M)?",
        options: [
          "Cyclins unwind chromatin directly by breaking hydrogen bonds at replication origins",
          "Cyclins bind and activate cyclin-dependent kinases (CDKs) to phosphorylate target proteins",
          "Cyclins hydrolyse spindle microtubules so chromatids separate rapidly into daughter cells",
          "Cyclins methylate tumour suppressor promoters whenever DNA damage occurs in interphase",
        ],
        answerIndex: 1,
        hints: [
          "Cyclins themselves are regulatory subunits — which partner enzymes do they activate?",
          "Active CDKs transfer phosphate groups onto downstream regulatory targets.",
        ],
        explanation:
          "As each cyclin accumulates past a threshold concentration, it binds and activates its partner cyclin-dependent kinase (CDK). The active cyclin–CDK complex phosphorylates specific target proteins that trigger progression into S phase or mitosis.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "mutations-division-cancer",
        strategy: "Accelerator vs brake cancer model",
        question:
          "Which statement accurately contrasts **oncogenes** and mutated **tumour suppressor genes** in tumorigenesis?",
        options: [
          "Oncogenes halt mitosis permanently, while mutated tumour suppressors accelerate cyclin breakdown",
          "Both oncogenes and mutated tumour suppressors must lose both alleles to stimulate mitosis",
          "Oncogenes arise from tumour suppressor deletions, whereas proto-oncogenes trigger apoptosis",
          "Oncogenes are hyperactive division accelerators from proto-oncogenes; lost tumour suppressors remove cycle brakes",
        ],
        answerIndex: 3,
        hints: [
          "Map proto-oncogenes to the car's accelerator pedal and tumour suppressors (like p53) to the brake pedal.",
          "Does activating an oncogene require a gain-of-function or loss-of-function mutation?",
        ],
        explanation:
          "Gain-of-function mutations convert normal growth-promoting proto-oncogenes into permanently active oncogenes (stuck accelerator), whereas loss-of-function mutations in tumour suppressor genes such as *TP53* disable DNA-repair arrest and apoptosis (failed brakes).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Same genome, distinct proteome",
        question:
          "Why do a human pancreatic β-cell and a skeletal muscle fibre synthesize completely different sets of specialized proteins despite originating from the same zygote?",
        options: [
          "Differential gene expression switches cell-specific genes on or off on identical genomes",
          "Differentiated cells permanently delete all unused genes during embryonic mitotic divisions",
          "Muscle fibres and β-cells use different genetic codes with distinct codon–amino acid rules",
          "Each tissue receives a separate haploid subset of chromosomes after embryonic fertilization",
        ],
        answerIndex: 0,
        hints: [
          "Do somatic cells discard unused DNA, or do they keep the full genome and control transcription?",
        ],
        explanation:
          "Every diploid somatic cell retains the exact same genome from mitosis. Specialized phenotypes arise via differential gene expression — tissue-specific transcription factors, enhancers, and epigenetic tags selectively activate only the genes required for that cell's function.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "DNA methylation mechanism",
        question:
          "What is the typical transcriptional consequence of heavy **DNA methylation** across CpG islands in a gene's promoter region?",
        options: [
          "Methylated cytosines convert into uracil, creating missense codons during translation",
          "Methyl tags hinder transcription factors and condense chromatin, silencing transcription",
          "Methyl tags neutralize histone lysines, opening euchromatin and boosting RNA polymerase",
          "Methylated promoters recruit spliceosomes that excise exons before transcription initiates",
        ],
        answerIndex: 1,
        hints: [
          "Use the anchor: DNA Methylation = Mute!",
          "Does epigenetic methylation alter the base identity (C→U) or only chromatin accessibility?",
        ],
        explanation:
          "Adding methyl groups (`−CH₃`) directly to promoter cytosines blocks activator binding and recruits chromatin-condensing complexes, compacting DNA into heterochromatin and silencing transcription without altering the underlying nucleotide sequence.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Electrostatic charge in nucleosomes",
        question:
          "By what electrostatic mechanism does **histone tail acetylation** increase the rate of gene transcription?",
        options: [
          "Acetyl groups add negative charges directly to cytosine bases, repelling repressor proteins",
          "Acetyl groups break covalent phosphodiester bonds so DNA unwraps permanently from histones",
          "Acetyl groups neutralize positively charged lysines, loosening attraction to negatively charged DNA",
          "Acetyl groups increase positive charge on histone tails, tightening heterochromatin around promoters",
        ],
        answerIndex: 2,
        hints: [
          "What electrical charge does the DNA phosphate backbone carry, and what charge do unacetylated lysine tails carry?",
          "What happens to electrostatic attraction when positive charges on histone tails are neutralized?",
        ],
        explanation:
          "DNA's sugar–phosphate backbone is negatively charged while unmodified histone lysine tails are positively charged. Histone acetyltransferases add neutral acetyl groups to lysines, reducing electrostatic attraction so nucleosomes loosen into open euchromatin accessible to RNA polymerase.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Epigenetic drift in twins",
        question:
          "Genome-wide studies show that 55-year-old **monozygotic (identical) twins** who lived in different cities exhibit far greater differences in DNA methylation and disease risk than 3-year-old identical twins. What best explains this observation?",
        options: [
          "Different lifetime diets, stresses, and pollutants alter epigenetic tags without changing DNA sequence",
          "Older identical twins undergo meiosis in somatic organs, scrambling alleles across tissues",
          "DNA methylation tags are erased completely every decade, causing random base-pair deletions",
          "Identical twins inherit different nuclear genomes from the start but diverge only after puberty",
        ],
        answerIndex: 0,
        hints: [
          "Do monozygotic twins start with identical DNA sequences from one fertilized zygote?",
          "How do distinct environments reshape the epigenome over decades?",
        ],
        explanation:
          "Monozygotic twins share 100% identical DNA from one zygote, but distinct lifetime environmental factors (diet, smoking, stress, air pollution) accumulate divergent DNA methylation and histone modification patterns (epigenetic drift), driving phenotypic differences.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Genomic imprinting & reprogramming escape",
        question:
          "Crossing a male lion with a female tiger yields a giant **liger**, whereas crossing a male tiger with a female lion yields a much smaller **tigon**, even though both hybrids carry one lion and one tiger chromosome set. Which epigenetic phenomenon explains this parent-of-origin size difference?",
        options: [
          "Complete epigenetic reprogramming erases every parental chemical tag at fertilization",
          "Random X-chromosome deletion removes growth genes exclusively in male tigon embryos",
          "Mitochondrial DNA from the father drives faster ribosomal translation inside liger muscle",
          "Genomic imprinting preserves parent-specific silencing tags on growth-regulating alleles",
        ],
        answerIndex: 3,
        hints: [
          "Both hybrids have 50% lion nuclear DNA and 50% tiger nuclear DNA — what differs is WHICH parent contributed which set.",
          "Which epigenetic marks escape embryonic reprogramming to enforce maternal versus paternal allele silencing?",
        ],
        explanation:
          "Genomic imprinting retains specific parent-of-origin methylation marks across gamete formation and fertilization. Lions (polygynous) carry strong paternal growth-promoting and maternal growth-limiting imprints; a liger inherits lion paternal growth promotion without lion maternal inhibition, driving extreme growth.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Adaptive value of unequal cytokinesis",
        question:
          "During mammalian oogenesis, meiotic divisions distribute chromosomes evenly while dividing the cytoplasm **unequally** to yield one large oocyte and tiny polar bodies. What is the main biological advantage of unequal cytokinesis here?",
        options: [
          "Providing polar bodies with extra diploid chromosome sets to repair DNA mutations after fertilization",
          "Allowing crossing over to continue inside the oocyte cytoplasm long after Meiosis II finishes",
          "Concentrating nutrients, mitochondria, and cytoplasm into one egg to support early embryonic growth",
          "Preventing spindle microtubules from separating homologous pairs until implantation in the uterus",
        ],
        answerIndex: 2,
        hints: [
          "Compare the cytoplasmic volume and energy needs of a sperm cell versus a fertilized zygote.",
          "What would happen to nutrient reserves if one primary oocyte split its cytoplasm equally into four small eggs?",
        ],
        explanation:
          "Unequal cytokinesis retains nearly all stored nutrients, organelles, and mRNA inside a single large oocyte so the resulting zygote can fuel early mitotic cleavage divisions, while discarding excess chromosomes in minimal polar bodies. A common misconception is thinking polar bodies receive extra chromosomes; chromosome separation remains strictly equal (haploid n).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Benign vs malignant tumour pathology",
        question:
          "Which cellular behaviour most reliably distinguishes a **malignant** tumour from a **benign** tumour?",
        options: [
          "Malignant cells invade surrounding tissues and spread via blood or lymph to seed secondary tumours",
          "Malignant tumours arise solely from germ-line mutations, whereas benign tumours stem from somatic errors",
          "Malignant cells divide strictly by meiosis, whereas benign cells divide exclusively by normal mitosis",
          "Malignant tumours stay enclosed in fibrous capsules and never increase the local tissue mitotic index",
        ],
        answerIndex: 0,
        hints: [
          "Think about the clinical meaning of metastasis.",
          "Contrast an encapsulated localized mass with cells capable of invading nearby vessels.",
        ],
        explanation:
          "Unlike benign tumours that remain localized within a capsule, malignant tumour cells breach neighbouring tissues and travel through blood or lymph to form secondary tumours elsewhere (metastasis). A frequent student trap is thinking malignant tumours require germ-line mutations or divide by meiosis; both benign and malignant tumours proliferate via uncontrolled somatic mitosis.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Distal enhancer DNA looping",
        question:
          "How can an **enhancer** DNA sequence located thousands of base pairs away from a eukaryotic gene sharply accelerate its rate of transcription?",
        options: [
          "RNA polymerase initiates mRNA synthesis inside the enhancer and skips intervening bases by jumping",
          "Activator proteins bind the enhancer and DNA loops so activators contact the promoter complex",
          "Enhancers methylate promoter cytosines so condensed heterochromatin unfolds automatically without proteins",
          "Enhancers detach from chromosomes and travel to cytosolic ribosomes to speed up tRNA pairing",
        ],
        answerIndex: 1,
        hints: [
          "How can two distant sites along a flexible DNA double helix physically touch each other?",
          "Identify the regulatory proteins that bind enhancers and link them to RNA polymerase at the promoter.",
        ],
        explanation:
          "Specific activator transcription factors bind distal enhancer sequences, and the intervening DNA bends into a loop so those activators physically contact general transcription factors and RNA polymerase at the promoter, boosting initiation. Students often mistakenly assume regulatory sequences must touch the start codon linearly or that DNA methylation activates promoters.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Mitotic maintenance of epigenome",
        question:
          "When a specialized adult hepatocyte (liver cell) divides by mitosis, how do both daughter cells preserve the hepatocyte gene-expression profile rather than losing differentiation?",
        options: [
          "Helicase preserves only liver-expressed genes while hydrolysing all silent chromosomes during S phase",
          "Ribosomes copy liver mRNA transcripts directly into nuclear DNA chromosomes during mitotic telophase",
          "Embryonic reprogramming strips all histone acetylation marks during every somatic metaphase division",
          "DNA methyltransferases copy parental cytosine methylation tags onto newly synthesized daughter strands",
        ],
        answerIndex: 3,
        hints: [
          "After semi-conservative DNA replication, one strand carries old methyl tags while the brand-new strand is unmethylated.",
          "Which enzyme copies the methylation pattern onto the new daughter strand to maintain cell identity?",
        ],
        explanation:
          "Following semi-conservative replication, maintenance DNA methyltransferases recognize methylated cytosines on the parental template strand and add matching methyl tags to the newly synthesized daughter strand, maintaining hepatocyte identity across mitosis. Liver cells keep their silent genes, and genome-wide reprogramming occurs in gametes/early embryos rather than mature liver mitosis.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Nutritional epigenetics (agouti mice)",
        question:
          "Pregnant female **agouti mice** carrying an identical *agouti* allele are fed a diet supplemented with methyl donors (folate and vitamin B₁₂). Compared to unsupplemented controls, what epigenetic and phenotypic shift occurs in their offspring?",
        options: [
          "Base substitutions convert the *agouti* exon into a premature stop codon across every body cell",
          "Reduced cytosine methylation opens euchromatin at the *agouti* locus, producing yellow obese mice",
          "Increased cytosine methylation silences the *agouti* promoter, shifting offspring toward brown coats and leaner bodies",
          "Histone deacetylation erases every paternal imprinted gene, arresting embryos before implantation",
        ],
        answerIndex: 2,
        hints: [
          "What chemical group do nutrients like folate and vitamin B₁₂ supply to the epigenome?",
          "Link increased promoter DNA methylation to gene silencing of the yellow/obesity-linked *agouti* allele.",
        ],
        explanation:
          "Methyl-donor nutrients (folate and vitamin B₁₂) raise cytosine methylation at the *agouti* promoter during fetal development, compacting local chromatin and silencing *agouti* expression so genetically identical offspring develop brown coats and lower obesity risk. A common trap is assuming diet mutates the DNA base sequence or that methylation activates the gene.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "mutations-division-cancer",
        strategy: "Sequence mitotic stages: Prophase, Metaphase, Anaphase, Telophase",
        question:
          "Which mitotic stage is specifically characterized by condensed chromosomes aligning individually along the cell's equator with spindle microtubules attached to their centromeres?",
        options: [
          "Prophase",
          "Metaphase",
          "Anaphase",
          "Telophase",
        ],
        answerIndex: 1,
        explanation:
          "During metaphase of mitosis, spindle microtubules attach to centromeres and align individual replicated chromosomes singly across the central equatorial plate. Chromosomes condense in prophase, sister chromatids split apart in anaphase, and new nuclear envelopes reform in telophase.",
        hints: [
          "Use the anchor IPMAT: Middle = equator alignment.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Explain DNA condensation/supercoiling before mitotic movement",
        question:
          "Why must long chromatin fibres condense and supercoil tightly into compact chromosomes during Prophase of mitosis?",
        options: [
          "Compact chromosomes speed up RNA polymerase binding so transcription peaks during mitosis",
          "Supercoiling enables semi-conservative DNA replication to occur rapidly during prophase",
          "Tightly folded chromosomes allow crossing over between homologous pairs in every somatic cell",
          "Compact chromosomes can be moved cleanly to opposite poles by spindle microtubules without tangling or breaking",
        ],
        answerIndex: 3,
        explanation:
          "Uncondensed interphase chromatin threads are metres long if laid end to end and would snap or tangle if dragged across a dividing cell. Supercoiling around histones packages each replicated chromosome into a short, sturdy unit that spindle fibres can segregate cleanly without DNA breakage.",
        hints: [
          "Imagine trying to separate 46 tangled bowls of thread versus 46 neat spools.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "mutations-division-cancer",
        strategy: "Identify final mitotic stage (Telophase) vs cytoplasmic division",
        question:
          "Which pair of nuclear events occurs specifically during **Telophase** of mitosis?",
        options: [
          "Nuclear envelopes reassemble around the two separated chromosome sets and chromosomes uncoil into chromatin",
          "Centromeres divide simultaneously and spindle microtubules shorten to drag sister chromatids apart",
          "Homologous chromosomes pair up into bivalents and swap non-sister DNA segments at chiasmata",
          "Semi-conservative DNA replication duplicates every chromosome and organelle numbers double",
        ],
        answerIndex: 0,
        explanation:
          "Telophase reverses prophase: once chromosomes arrive at opposite poles, new nuclear envelopes form around each set and condensed chromosomes decondense back into diffuse chromatin so transcription can resume. Centromere splitting occurs in anaphase, and DNA replication occurs earlier in S phase.",
        hints: [
          "Think of telophase as the mirror image of prophase at the two poles.",
          "Distinguish what happens once chromatids have already reached the poles from what pulls them there.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "mutations-division-cancer",
        strategy: "Nuclear division must precede cytokinesis so that no daughter cell is anucleate",
        question:
          "Which statement identifies why nuclear division (mitosis or meiosis) must be completed **before** cytokinesis divides the cytoplasm of a cell?",
        options: [
          "Cytokinesis is the stage in which DNA is replicated, so the nucleus must already have divided to supply templates",
          "Nuclear division halves the mass of DNA in every chromosome so that daughter cells stay small enough to divide",
          "Each daughter cell must receive a nucleus; otherwise an anucleate cell is produced that lacks the genes needed to make proteins",
          "Spindle microtubules can only form once the cytoplasm has already been split into two separate cells",
        ],
        answerIndex: 2,
        explanation:
          "Cytokinesis splits the cytoplasm of a parent cell between two daughter cells. If the nucleus had not already divided, one daughter cell would keep the only nucleus and the other would be anucleate, with no genes to transcribe and so no ability to synthesize proteins, grow or divide. DNA replication happens earlier, before nuclear division begins, and the spindle is assembled and used before the cytoplasm divides.",
        hints: [
          "Think about what one of the two daughter cells would be missing if the cytoplasm divided first.",
          "Eliminate statements that place DNA replication or spindle formation after the cytoplasm has divided.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Contrast chromosome number and genetic identity after mitosis vs meiosis",
        question:
          "A diploid organism has {{2n = 14}} chromosomes. Which row accurately compares the products of **mitosis** versus **meiosis** starting from a single diploid cell?",
        options: [
          "Mitosis: 4 genetically distinct haploid cells (n = 7); Meiosis: 2 genetically identical diploid cells (2n = 14)",
          "Mitosis: 2 genetically distinct haploid cells (n = 7); Meiosis: 4 genetically identical diploid cells (2n = 14)",
          "Mitosis: 4 genetically identical diploid cells (2n = 14); Meiosis: 2 genetically distinct haploid cells (n = 7)",
          "Mitosis: 2 genetically identical diploid cells (2n = 14); Meiosis: 4 genetically distinct haploid cells (n = 7)",
        ],
        answerIndex: 3,
        explanation:
          "Mitosis involves one division preserving ploidy, yielding 2 genetically identical diploid daughter cells (2n = 14). Meiosis involves two sequential divisions (reduction division), yielding 4 genetically unique haploid gametes (n = 7).",
        hints: [
          "Check both the number of daughter cells (2 vs 4) and their ploidy (2n = 14 vs n = 7).",
          "Recall which division produces identical somatic clones versus varied haploid gametes.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Exponential mitotic growth N = N₀ × 2ᵏ",
        question:
          "Starting from a single fertilized diploid zygote (**1 cell**), how many genetically identical embryonic cells exist after **6** synchronous rounds of mitosis with no cell death?",
        options: [
          "12 cells",
          "64 cells",
          "32 cells",
          "128 cells",
        ],
        answerIndex: 1,
        explanation:
          "Each round of mitosis doubles the cell count according to N = N₀ × 2ᵏ. Starting from 1 cell after 6 divisions gives 1 × 2⁶ = 64 cells. Multiplying 6 × 2 = 12 confuses exponential doubling with linear addition, while 2⁵ gives 32.",
        hints: [
          "Use N = N₀ × 2ᵏ where k is the number of mitotic divisions.",
          "Double repeatedly six times: 1 → 2 → 4 → 8 → 16 → 32 → 64.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Contrast Anaphase I (homologues split) vs Anaphase II (sister chromatids split)",
        question:
          "How does chromosome separation during **Anaphase II** of meiosis differ from separation during **Anaphase I**?",
        options: [
          "Anaphase II pulls homologous pairs apart intact, whereas Anaphase I splits centromeres",
          "Anaphase II doubles chromosome number back to diploid, whereas Anaphase I creates tetraploid cells",
          "Anaphase II divides centromeres to pull sister chromatids apart, whereas Anaphase I separates homologous chromosomes",
          "Anaphase II conducts crossing over at chiasmata, whereas Anaphase I builds the nuclear envelope",
        ],
        answerIndex: 2,
        explanation:
          "In Anaphase I, homologous chromosomes separate to opposite poles while centromeres remain intact (reducing 2n → n). In Anaphase II, centromeres divide and sister chromatids separate to opposite poles inside each haploid cell, much like mitotic anaphase.",
        hints: [
          "Ask in which meiotic division centromeres actually split apart.",
          "Remember that Meiosis I separates homologous pairs while Meiosis II separates sister chromatids.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Explain why reduction division prevents doubling of chromosome number at fertilization",
        question:
          "Why is reduction division during **meiosis** indispensable for sexually reproducing diploid eukaryotes?",
        options: [
          "It halves chromosome number from 2n to n in gametes so fertilization restores the constant diploid 2n number",
          "It eliminates all recessive mutations from gametes so offspring never inherit genetic diseases",
          "It repairs damaged body tissues rapidly by producing genetically identical diploid skin cells",
          "It doubles chromosome number from 2n to 4n so embryos inherit twice as many genes as each parent",
        ],
        answerIndex: 0,
        explanation:
          "Because sexual reproduction fuses two gametes at fertilization, diploid organisms would double their chromosome count every generation (2n → 4n → 8n) without reduction division. Meiosis halves chromosome number to haploid (n) so fusing egg (n) and sperm (n) consistently restores diploidy (2n).",
        hints: [
          "What would happen to the chromosome count across generations if diploid (2n) gametes fused?",
          "Link haploid (n) gametes directly to restoring 2n upon fertilization.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Convert chromatid count to bivalent number n, then random orientation combinations = 2ⁿ",
        question:
          "A cell of a diploid mammal in Metaphase I of meiosis contains **36 chromatids**. Ignoring crossing over, how many distinct maternal–paternal chromosome combinations can **random orientation** produce in a single gamete of this mammal?",
        options: [
          "512",
          "36",
          "262,144",
          "18",
        ],
        answerIndex: 0,
        explanation:
          "Every chromosome in Metaphase I consists of two sister chromatids, so 36 chromatids means 36 / 2 = 18 chromosomes (2n = 18), arranged as n = 9 homologous pairs. Each pair orients independently in 2 ways on the equator, producing 2ⁿ = 2⁹ = 512 possible combinations per gamete. Using the chromosome number (2¹⁸ = 262,144) instead of the number of pairs is a classic IB exam error.",
        hints: [
          "Halve the chromatid count to get the number of chromosomes, then halve again to get the number of homologous pairs n.",
          "Calculate 2ⁿ using n = 9, NOT 18 or 36.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Explain why crossing over must occur between non-sister chromatids",
        question:
          "During Prophase I of meiosis, why does **crossing over** generate novel combinations of alleles only when segments are exchanged between **non-sister** chromatids rather than sister chromatids?",
        options: [
          "Sister chromatids lack centromeres and cannot form physical chiasmata during synapsis",
          "Non-sister chromatids are made of RNA while sister chromatids are made strictly of DNA",
          "Sister chromatids are identical copies, whereas non-sister chromatids carry different maternal and paternal alleles",
          "Crossing over between sister chromatids permanently deletes both homologous chromosomes from the gamete",
        ],
        answerIndex: 2,
        explanation:
          "Because sister chromatids are exact copies formed by DNA replication of one chromosome, swapping identical segments between them produces no new allele combinations. Exchanging segments at chiasmata between non-sister chromatids of homologous maternal and paternal chromosomes creates recombinant chromosomes carrying novel allele combinations.",
        hints: [
          "Compare the allele sequence of two sister chromatids versus one maternal and one paternal chromatid.",
          "Does swapping identical DNA pieces change any allele combination?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q31",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "mutations-division-cancer",
        strategy: "Count chromosomes by centromeres and chromatids after S-phase replication",
        question:
          "A diploid somatic cell with {{2n = 24}} chromosomes completes S phase of interphase and enters Prophase of mitosis. How many **chromosomes** and how many **sister chromatids** are present in this cell at Prophase?",
        options: [
          "48 chromosomes and 48 sister chromatids",
          "24 chromosomes and 48 sister chromatids",
          "12 chromosomes and 24 sister chromatids",
          "24 chromosomes and 24 sister chromatids",
        ],
        answerIndex: 1,
        explanation:
          "Count chromosomes by counting centromeres: after S-phase DNA replication, each of the 24 chromosomes consists of two identical sister chromatids joined at one centromere, giving 24 chromosomes and 48 sister chromatids at Prophase. Chromosome count doubles temporarily to 48 only when centromeres split in Anaphase.",
        hints: [
          "Remember the rule: 1 centromere = 1 chromosome, even after DNA replication.",
          "After S phase, each replicated chromosome contains 2 sister chromatids.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m2-q32",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "mutations-division-cancer",
        strategy: "Trace non-disjunction gamete counts (n + 1 and n − 1)",
        question:
          "In a human primary spermatocyte ({{2n = 46}}), a single pair of homologous chromosomes fails to separate during **Anaphase I** (**non-disjunction**), while Meiosis II proceeds normally. What chromosome numbers appear in the resulting four sperm cells?",
        options: [
          "Two sperm with 23 chromosomes, one with 24, and one with 22",
          "All four sperm cells contain 24 chromosomes each",
          "All four sperm cells contain 23 normal chromosomes because Meiosis II corrects the error",
          "Two sperm with 24 chromosomes (n + 1) and two sperm with 22 chromosomes (n − 1)",
        ],
        answerIndex: 3,
        explanation:
          "When homologous chromosomes fail to separate in Meiosis I, one secondary spermatocyte receives both homologues (24 replicated chromosomes) and the other receives neither (22 replicated chromosomes). Normal separation of sister chromatids in Meiosis II therefore yields two n + 1 (24) sperm and two n − 1 (22) sperm.",
        hints: [
          "Trace the chromosome count in the two daughter cells immediately after Meiosis I fails on one homologous pair.",
          "Follow each of those two cells through a normal Meiosis II division.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: Water Potential, Osmosis & Theme D Synthesis (15 MCQs)
  // answerIndex sequence: [3, 1, 2, 0, 2, 3, 0, 1, 3, 2, 1, 0, 2, 1, 0]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m3",
    title: "Paper 1A · Water Potential, Osmosis & Theme D Synthesis (SL & HL)",
    level: "SL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "water-potential-osmosis",
        strategy: "Precise IB osmosis definition",
        question: "Which statement is the most accurate biological definition of **osmosis**?",
        options: [
          "Active pumping of water molecules against their gradient using ATP hydrolysis",
          "Net diffusion of dissolved solute particles from high to low solute concentration",
          "Passive movement of water from high solute concentration to low solute concentration",
          "Passive net movement of water across a partially permeable membrane from lower to higher solute concentration",
        ],
        answerIndex: 3,
        hints: [
          "Check three essentials: passive (no ATP), partially permeable membrane, and net movement towards the side with more solute.",
        ],
        explanation:
          "Osmosis is the passive net diffusion of water across a partially permeable membrane from a region of higher (less negative) water potential (lower solute concentration) to a region of lower (more negative) water potential (higher solute concentration).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "water-potential-osmosis",
        strategy: "Animal cell tonicity outcome",
        question:
          "What happens to human erythrocytes (red blood cells) when immersed in a beaker of **pure distilled water**?",
        options: [
          "Net water leaves by osmosis, causing the erythrocytes to shrink and crenate",
          "Net water enters rapidly by osmosis, causing the erythrocytes to swell and lyse",
          "Water enters until the cell wall builds turgor pressure, keeping the cells turgid",
          "No net water movement occurs because haemoglobin balances external pure water",
        ],
        answerIndex: 1,
        hints: [
          "Pure water is strongly hypotonic compared to cytoplasm, and animal cells lack a cell wall.",
        ],
        explanation:
          "Distilled water has a higher water potential (0 kPa) than erythrocyte cytoplasm, so water enters rapidly by osmosis. Lacking a rigid cellulose wall to generate balancing pressure potential, the plasma membrane ruptures (lysis / haemolysis).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Plant cell wall turgor mechanism",
        question:
          "Why does a plant parenchyma cell placed in pure water become **turgid** instead of bursting?",
        options: [
          "Aquaporin channels seal permanently the instant water begins entering the central vacuole",
          "Active transport pumps water molecules back out faster than osmosis can bring them in",
          "The rigid cellulose cell wall resists expansion and pushes back, so turgor pressure builds up",
          "Sucrose diffuses freely out through the plasma membrane until internal solute equals zero",
        ],
        answerIndex: 2,
        hints: [
          "What structural component distinguishes plant cells from animal cells under osmotic swelling?",
          "Link wall resistance to positive pressure potential ({{+Ψ_p}}) stopping net water influx.",
        ],
        explanation:
          "As water enters the vacuole by osmosis, the protoplast presses against the strong cellulose cell wall. The wall pushes back with a rising positive pressure potential ({{Ψ_p}}) until internal water potential equals 0 kPa, halting further net influx without bursting.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Medical isotonicity rationale",
        question:
          "Why are donor kidneys packed in chilled **isotonic** buffered solution during transport for transplantation?",
        options: [
          "Isotonic fluid prevents net osmotic water flow that would cause cell lysis or crenation",
          "Isotonic fluid drives rapid water entry to keep kidney epithelial cells fully turgid",
          "Isotonic fluid dehydrates cells slightly so plasma membranes cannot freeze during transit",
          "Isotonic fluid eliminates all molecular motion of water across kidney cell membranes",
        ],
        answerIndex: 0,
        hints: [
          "Compare what hypotonic or hypertonic bathing solutions would do to wall-less human organ cells.",
          "Remember dynamic equilibrium: zero NET flow, not zero molecular motion.",
        ],
        explanation:
          "Because animal organ cells lack cell walls, hypotonic fluid would cause lethal lysis and hypertonic fluid would cause crenation. Matching tissue osmolarity ensures zero net osmotic movement while chilling reduces metabolic oxygen demand.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "water-potential-osmosis",
        strategy: "Reading potato osmolarity curves",
        question:
          "A student plots percentage change in mass (`%Δm`) of sweet-potato strips against bathing sucrose concentration (`0.0–0.8 mol dm⁻³`). How should the tissue's **isotonic osmolarity** be determined from the best-fit curve?",
        options: [
          "Read the y-intercept where sucrose concentration equals 0.0 mol dm⁻³",
          "Find the steepest negative gradient between the two highest sucrose concentrations",
          "Read the x-intercept where percentage change in mass equals 0%",
          "Calculate the mean of the highest positive and lowest negative mass changes",
        ],
        answerIndex: 2,
        hints: [
          "What is the net change in tissue mass when the external bathing solution is isotonic with the cells?",
          "Find where `%Δm = 0` on the graph.",
        ],
        explanation:
          "When external sucrose osmolarity equals the tissue's internal osmolarity (isotonic), there is zero net water movement and therefore 0% change in mass — located directly at the x-intercept of the `%Δm` versus concentration curve.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Percentage mass change formula",
        question:
          "A blotted potato cylinder has an initial mass of **2.50 g**. After soaking in concentrated sucrose solution, its final mass is **2.20 g**. What is its **percentage change in mass**?",
        options: [
          "−13.6%",
          "+12.0%",
          "−0.30%",
          "−12.0%",
        ],
        answerIndex: 3,
        hints: [
          "Use {{%Δm = ((m_f - m_i) / m_i) * 100}}.",
          "Keep the negative sign for mass loss, and divide by initial mass (2.50 g), not final mass (2.20 g).",
        ],
        explanation:
          "Subtract initial from final mass: {{2.20 - 2.50 = -0.30}} g. Divide by initial mass: {{(-0.30 / 2.50) * 100 = -12.0}}%. Dividing by final mass (2.20 g) gives the distractor −13.6%.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Applying Ψ = Ψ_s + Ψ_p",
        question:
          "A leaf palisade cell has a solute potential {{Ψ_s = -780}} kPa and a pressure potential {{Ψ_p = +230}} kPa. What is the cell's total **water potential (Ψ)**?",
        options: [
          "−550 kPa",
          "−1010 kPa",
          "+550 kPa",
          "−230 kPa",
        ],
        answerIndex: 0,
        hints: [
          "Substitute directly into {{Ψ = Ψ_s + Ψ_p}}, watching both signs carefully.",
          "Compute {{-780 + 230}}.",
        ],
        explanation:
          "Using {{Ψ = Ψ_s + Ψ_p}}, total water potential is {{-780 + 230 = -550}} kPa. Adding magnitudes as −1010 kPa ignores the positive sign of wall pressure, while +550 kPa drops the negative sign.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "State",
        guideRef: "water-potential-osmosis",
        strategy: "Incipient plasmolysis boundary",
        question:
          "Which water-potential relationship holds at the exact point of **incipient plasmolysis** in a plant cell?",
        options: [
          "{{Ψ_s = 0}} kPa, so total water potential equals pressure potential ({{Ψ = Ψ_p}})",
          "{{Ψ_p = 0}} kPa, so total water potential equals solute potential ({{Ψ = Ψ_s}})",
          "{{Ψ = 0}} kPa, so pressure potential equals the negative solute potential ({{Ψ_p = -Ψ_s}})",
          "{{Ψ_p}} becomes strongly negative, pulling water rapidly inward across the tonoplast",
        ],
        answerIndex: 1,
        hints: [
          "At incipient plasmolysis, the plasma membrane is *just* losing contact with the cell wall.",
          "If the protoplast no longer pushes against the cell wall, what is {{Ψ_p}}?",
        ],
        explanation:
          "At incipient plasmolysis, the protoplast exerts zero outward force on the cell wall, so {{Ψ_p = 0}} kPa and therefore {{Ψ = Ψ_s + 0 = Ψ_s}}. Full turgor in pure water corresponds to {{Ψ = 0}} and {{Ψ_p = -Ψ_s}}.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "water-potential-osmosis",
        strategy: "Signed water-potential comparison",
        question:
          "Adjacent plant cells X and Y have total water potentials {{Ψ_X = -320}} kPa and {{Ψ_Y = -580}} kPa. In which direction will **net water movement** occur, and why?",
        options: [
          "From Cell Y to Cell X, because 580 has a larger numerical magnitude than 320",
          "No net water movement occurs, because both cells carry negative water potentials",
          "From Cell Y to Cell X, because solutes always pull water toward higher pressure",
          "From Cell X to Cell Y, because −320 kPa is higher (less negative) than −580 kPa",
        ],
        answerIndex: 3,
        hints: [
          "Compare signed numbers on a number line: which number is closer to 0 (higher)?",
          "Water always moves from higher (less negative) Ψ to lower (more negative) Ψ.",
        ],
        explanation:
          "Because {{−320 > −580}}, Cell X has a higher (less negative) water potential than Cell Y, so net water diffuses passively from Cell X into Cell Y down the water potential gradient.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-potential-osmosis",
        strategy: "Full turgor equilibrium math",
        question:
          "A flaccid onion epidermal cell with solute potential {{Ψ_s = -640}} kPa is placed in pure water ({{Ψ = 0}} kPa) until equilibrium is reached. Assuming dilution of {{Ψ_s}} is negligible, what is its equilibrium **pressure potential ({{Ψ_p}})**?",
        options: [
          "−640 kPa",
          "0 kPa",
          "+640 kPa",
          "+320 kPa",
        ],
        answerIndex: 2,
        hints: [
          "At equilibrium with pure water, what must the cell's total water potential {{Ψ_cell}} equal?",
          "Solve {{0 = -640 + Ψ_p}} for {{Ψ_p}}.",
        ],
        explanation:
          "Net water enters until internal water potential matches external pure water ({{Ψ_cell = 0}} kPa). Substituting into {{Ψ = Ψ_s + Ψ_p}} gives {{0 = -640 + Ψ_p}}, so {{Ψ_p = +640}} kPa at full turgor.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Negative pressure potential in xylem",
        question:
          "What is the sign of the **pressure potential ({{Ψ_p}})** inside xylem vessels during active daytime transpiration, and why?",
        options: [
          "Positive, because root cells pump water upward using ATP hydrostatic push alone",
          "Negative, because evaporation from leaves pulls the cohesive water column under tension",
          "Zero, because open-ended lignified xylem tubes sit directly at atmospheric pressure",
          "Positive, because dissolved mineral ions exert outward turgor against lignin rings",
        ],
        answerIndex: 1,
        hints: [
          "Is water in transpiring xylem being pushed (compression) or pulled (tension)?",
          "Tension corresponds to a hydrostatic pressure below atmospheric pressure.",
        ],
        explanation:
          "Transpiration from leaf mesophyll generates strong pulling tension transmitted down cohesive water columns in xylem vessels, producing a negative pressure potential ({{Ψ_p < 0}}) that lowers xylem water potential below root water potential.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Meselson–Stahl general formula",
        question:
          "Following the Meselson–Stahl protocol, heavy ¹⁵N/¹⁵N bacterial DNA undergoes **three** complete rounds of semi-conservative replication in ¹⁴N medium. What percentage of the resulting DNA duplexes are ¹⁵N/¹⁴N hybrids?",
        options: [
          "25% intermediate hybrid (¹⁵N/¹⁴N) and 75% light (¹⁴N/¹⁴N)",
          "50% intermediate hybrid (¹⁵N/¹⁴N) and 50% light (¹⁴N/¹⁴N)",
          "12.5% intermediate hybrid (¹⁵N/¹⁴N) and 87.5% light (¹⁴N/¹⁴N)",
          "33.3% intermediate hybrid (¹⁵N/¹⁴N) and 66.7% light (¹⁴N/¹⁴N)",
        ],
        answerIndex: 0,
        hints: [
          "After 3 rounds starting from 1 duplex, how many total duplexes exist ({{2^3}})?",
          "Only the 2 original ¹⁵N single strands remain, each in its own hybrid duplex: compute {{2 / 8}}.",
        ],
        explanation:
          "After {{n = 3}} rounds, 1 parental duplex becomes {{2^3 = 8}} duplexes. The 2 original ¹⁵N strands occupy 2 hybrid duplexes (2/8 = 25%), leaving 6 fully light ¹⁴N/¹⁴N duplexes (75%). 12.5% corresponds to Generation 4, and 50% to Generation 2.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Coding bases to polypeptide length",
        question:
          "After intron splicing, the protein-coding region of a mature eukaryotic mRNA is **453** nucleotides long, starting with `AUG` and ending with one terminal stop codon (`UGA`). How many amino acids are assembled into the newly translated polypeptide?",
        options: [
          "151 amino acids",
          "1359 amino acids",
          "150 amino acids",
          "149 amino acids",
        ],
        answerIndex: 2,
        hints: [
          "Divide 453 nucleotides by 3 to find the total number of codons.",
          "Does the terminal stop codon (`UGA`) add an amino acid to the polypeptide?",
        ],
        explanation:
          "Dividing 453 nucleotides by 3 gives {{453 / 3 = 151}} codons. Subtracting the single terminal stop codon (which binds a release factor rather than a tRNA) yields {{151 - 1 = 150}} amino acids.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Purifying selection on conserved genes",
        question:
          "The amino-acid sequence of histone H4 differs by only 2 out of 102 amino acids between garden peas and domestic cattle, despite over a billion years of separate evolution. Why is this gene **highly conserved**?",
        options: [
          "Histone genes are completely shielded from UV mutagens and DNA polymerase errors",
          "Purifying selection eliminates mutations because almost any change disrupts essential nucleosome packing",
          "Horizontal gene transfer continually copies cattle histone genes into terrestrial plant genomes",
          "Histone mRNA lacks codons susceptible to frameshift or nonsense substitutions during replication",
        ],
        answerIndex: 1,
        hints: [
          "Do mutations fail to occur in conserved genes, or do organisms carrying those mutations fail to survive?",
          "Think about how sensitive DNA packaging in nucleosomes is to structural changes in histones.",
        ],
        explanation:
          "Mutations still occur randomly in histone genes, but because histone H4 plays an indispensable structural role in packaging eukaryotic DNA into nucleosomes, virtually any non-silent mutation is lethal or strongly deleterious and is purged by purifying (stabilizing) selection. The IB guide's second hypothesis, a slower mutation rate, may also play a part, but no gene is completely shielded from mutation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Linking epigenetics to cancer",
        question:
          "In certain sporadic colorectal cancers, the tumour suppressor gene *MLH1* contains zero base-sequence mutations yet produces no functional protein. How can an **epigenetic** change cause this same cancer-promoting outcome?",
        options: [
          "Promoter hypermethylation condenses local chromatin and silences transcription of the intact gene",
          "Histone hyperacetylation strips histones away and triggers frameshift deletions inside exons",
          "Alternative splicing permanently removes the promoter sequence from nuclear genomic DNA",
          "Non-disjunction removes methyl groups from oncogenes while mutating every cyclin gene",
        ],
        answerIndex: 0,
        hints: [
          "What epigenetic mark turns a gene OFF without mutating its DNA base sequence?",
          "Link loss of a tumour suppressor protein to uncontrolled cell-cycle progression.",
        ],
        explanation:
          "Abnormal hypermethylation of CpG islands in the *MLH1* promoter compacts chromatin into heterochromatin and blocks RNA polymerase, silencing the tumour suppressor gene just as effectively as a loss-of-function DNA mutation — while leaving the nucleotide sequence unchanged.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "water-potential-osmosis",
        strategy: "Dynamic equilibrium in isotonic saline",
        question:
          "When a human erythrocyte rests in **0.9% isotonic NaCl saline** (`~0.30 osmol dm⁻³`), which statement accurately describes water movement across its plasma membrane?",
        options: [
          "Aquaporin channels seal shut completely so zero individual water molecules traverse the membrane",
          "Active sodium pumps expend ATP to push water outward faster than passive inward osmosis",
          "Water enters continuously until cellulose wall turgor balances cytoplasmic osmolarity",
          "Water molecules keep crossing in both directions via the bilayer and aquaporins at equal rates",
        ],
        answerIndex: 3,
        hints: [
          "Does isotonic equilibrium mean individual water molecules stop moving, or that inward and outward rates match?",
        ],
        explanation:
          "Isotonicity establishes a dynamic equilibrium: water molecules continue diffusing passively across the phospholipid bilayer and through aquaporin channels in both directions at equal rates, resulting in zero net water movement. A very common exam misconception is claiming water molecules stop crossing the membrane entirely at equilibrium.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "water-potential-osmosis",
        strategy: "Hypertonic wall vs wall-less cells",
        question:
          "Both a human cheek epithelial cell and an *Elodea* leaf cell are mounted in a **strongly hypertonic** `1.0 mol dm⁻³` sucrose solution. What structural changes are observed under a light microscope?",
        options: [
          "Both cells swell and rupture rapidly as sucrose diffuses freely across their plasma membranes",
          "The cheek cell undergoes plasmolysis from its wall, whereas the *Elodea* cell bursts from high turgor",
          "The cheek cell shrivels (crenation), whereas the *Elodea* protoplast shrinks away from its cell wall (plasmolysis)",
          "The cheek cell stays unchanged without a central vacuole, whereas the *Elodea* cell becomes fully turgid",
        ],
        answerIndex: 2,
        hints: [
          "Which direction does net osmosis run in a strongly hypertonic external sucrose bath?",
          "Use the exact biological term for animal cell shrinking versus walled plant protoplast detachment.",
        ],
        explanation:
          "In a hypertonic bath, net water leaves both cells down the water potential gradient. Lacking a cell wall, the cheek epithelial cell shrivels (crenation), whereas the *Elodea* protoplast contracts and pulls away from its rigid cellulose cell wall (plasmolysis). Students often lose marks by calling shrivelled animal cells 'plasmolysed'.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "MPa-to-kPa unit conversion & Ψ flow",
        question:
          "A root epidermal cell has {{Ψ_s = -0.65}} MPa and {{Ψ_p = +0.20}} MPa, while surrounding moist soil has {{Ψ = -120}} kPa. What is the cell's total water potential in **kPa**, and in which direction will net water move?",
        options: [
          "{{Ψ = -450}} kPa; net water moves from the soil into the root epidermal cell",
          "{{Ψ = -450}} kPa; net water exits the root epidermal cell into the surrounding soil",
          "{{Ψ = -850}} kPa; net water exits the root epidermal cell into the surrounding soil",
          "{{Ψ = -0.45}} kPa; net water moves from the root epidermal cell into the soil",
        ],
        answerIndex: 0,
        hints: [
          "Convert megapascals to kilopascals first using `1 MPa = 1000 kPa`.",
          "Compute {{Ψ = Ψ_s + Ψ_p}}, then compare the signed result against {{−120}} kPa.",
        ],
        explanation:
          "Converting to kilopascals gives {{Ψ_s = -650}} kPa and {{Ψ_p = +200}} kPa, so {{Ψ_cell = -650 + 200 = -450}} kPa. Because soil water potential ({{−120}} kPa) is higher (less negative) than {{−450}} kPa, net water flows passively from the soil into the root cell. Common traps include forgetting the 1000× MPa-to-kPa conversion or reversing flow direction by comparing 450 > 120 without negative signs.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Hydration shells lower free energy",
        question:
          "Why does dissolving sucrose or mineral ions in pure water at standard atmospheric pressure always make the solution's **solute potential ({{Ψ_s}})** negative?",
        options: [
          "Dissolved solutes create inward hydrostatic wall pressure that pushes water out of open beakers",
          "Solute particles break covalent O–H bonds inside water molecules, lowering liquid volume",
          "Dissolving solutes raises pure water's reference potential above 0 kPa, inverting the scale",
          "Solutes bind water molecules into hydration shells, reducing free mobile water and free energy",
        ],
        answerIndex: 3,
        hints: [
          "What is pure water's defined water potential at standard atmospheric pressure?",
          "Consider how polar solute molecules or ions interact with surrounding polar water molecules.",
        ],
        explanation:
          "Pure water at atmospheric pressure is defined as {{Ψ = 0}} kPa. Dissolved ions and polar solutes attract water molecules into ordered hydration shells, lowering the proportion of free, mobile water molecules and reducing water's free energy below zero ({{Ψ_s < 0}}). A common misconception is confusing solute potential with pressure potential inside open beakers (where {{Ψ_p = 0}}).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Steroid receptors as transcription factors",
        question:
          "Lipid-soluble **oestradiol** diffuses across the plasma membrane of a target uterine cell. By what molecular mechanism does oestradiol directly modify the cell's transcriptome?",
        options: [
          "It opens membrane pores that pump charged tRNA molecules straight into the nucleolus",
          "It binds an intracellular receptor that enters the nucleus and acts as a transcription factor",
          "It catalyses covalent acetylation of cytosine bases in promoter CpG islands directly",
          "It triggers rapid Cyclin B degradation at G₂/M so the uterine cell enters meiosis instead",
        ],
        answerIndex: 1,
        hints: [
          "Because steroid hormones are non-polar lipids, where are their specific receptors located?",
          "Once the hormone–receptor complex enters the nucleus, what class of gene-regulatory protein does it act as?",
        ],
        explanation:
          "Steroid hormones such as oestradiol and testosterone cross the phospholipid bilayer and bind specific intracellular receptors; the hormone–receptor complex enters the nucleus and binds DNA regulatory sequences directly as a ligand-activated transcription factor to alter mRNA synthesis. A common trap is confusing steroid transcriptional control with direct covalent acetylation of DNA bases (acetyl tags attach to histone lysines, not cytosines).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "water-potential-osmosis",
        strategy: "Identify role of aquaporin channel proteins in rapid osmosis",
        question:
          "Which membrane proteins accelerate passive osmotic movement of water molecules across the hydrophobic core of a plasma membrane?",
        options: [
          "Sodium–potassium pumps hydrolysing ATP",
          "RNA polymerase transcription complexes",
          "Aquaporin transmembrane water channels",
          "Histone octamer packaging proteins",
        ],
        answerIndex: 2,
        explanation:
          "Aquaporins are specialized integral membrane channel proteins whose polar pores allow water molecules to diffuse rapidly across the phospholipid bilayer by osmosis without hydrolysing ATP. Na⁺/K⁺ pumps move ions actively rather than water.",
        hints: [
          "Think of the Latin root 'aqua-' (water) combined with 'pore'.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "water-potential-osmosis",
        strategy: "Define osmolarity vs tonicity accurately",
        question:
          "What does the **osmolarity** of an aqueous bathing solution measure?",
        options: [
          "The total concentration of osmotically active dissolved solute particles per unit volume of solution",
          "The thickness of the cellulose cell wall surrounding a plant parenchyma cell in micrometres",
          "The rate at which ATP is hydrolysed to actively pump water out of an animal cell",
          "The temperature at which water molecules stop crossing a partially permeable membrane",
        ],
        answerIndex: 0,
        explanation:
          "Osmolarity quantifies the total concentration of osmotically active solute particles dissolved in one litre of solution (mol dm⁻³ or osmol dm⁻³). Comparing a solution's osmolarity with the cell cytoplasm determines whether the solution is hypotonic, isotonic, or hypertonic.",
        hints: [
          "Connect the prefix 'osmo-' and suffix '-larity' (molarity) to dissolved solute particle concentration.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "water-potential-osmosis",
        strategy: "Predict red blood cell fate in hypertonic vs hypotonic saline",
        question:
          "If a hospital error accidentally infuses **concentrated hypertonic saline** (`5.0% NaCl`) into a patient's bloodstream instead of standard isotonic saline (`0.9% NaCl`), what osmotic change occurs to red blood cells?",
        options: [
          "Net water enters the erythrocytes by osmosis, causing them to swell and burst by haemolysis",
          "Net water leaves the erythrocytes by osmosis, causing them to shrink and shrivel by crenation",
          "No net water movement occurs because haemoglobin blocks water diffusion across red blood cell membranes",
          "Red blood cells build thick cellulose walls to become turgid and withstand the extra salt",
        ],
        answerIndex: 1,
        explanation:
          "A 5.0% NaCl solution has a much higher solute concentration (hypertonic) than red blood cell cytoplasm, which is isotonic with ~0.9% NaCl. Water therefore moves out of red blood cells by osmosis, causing them to shrink and develop scalloped edges (**crenation**). Swelling and lysis occur in hypotonic fluids, and animal cells lack cellulose walls.",
        hints: [
          "Compare the solute concentration of 5.0% NaCl against the 0.9% NaCl solution that is isotonic with normal cytoplasm.",
          "Determine the direction of net water flow and recall the term for shrivelled animal cells.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "water-potential-osmosis",
        strategy: "Identify physical appearance of plasmolysed plant cell in hypertonic bath",
        question:
          "When crisp red-onion epidermal tissue is mounted in a concentrated **hypertonic** sucrose solution under a light microscope, what structural change is visible within minutes?",
        options: [
          "The cellulose cell wall dissolves completely while the central vacuole doubles in diameter",
          "The cell swells violently until the plasma membrane and cell wall rupture together",
          "Water enters the vacuole rapidly, pressing the cytoplasm even more tightly against the cell wall",
          "The central vacuole shrinks and the plasma membrane pulls away from the rigid cellulose cell wall",
        ],
        answerIndex: 3,
        explanation:
          "In a hypertonic sucrose bath, net water leaves the plant cell's cytoplasm and central vacuole by osmosis. As internal volume drops, the protoplast (cytoplasm + plasma membrane) shrinks and detaches inward from the rigid cellulose cell wall — a state called **plasmolysis**.",
        hints: [
          "Which direction does water move when external solute concentration exceeds vacuolar solute concentration?",
          "Does the rigid cellulose cell wall shrink along with the shrinking vacuole?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Rearrange %Δm = ((m_f − m_i) / m_i) × 100% to find the final mass",
        question:
          "A carrot tissue cylinder has an initial blotted mass of **4.00 g**. After soaking for 45 minutes in `0.5 mol dm⁻³` sucrose solution, its percentage change in mass is **−13.0%**. What is its final blotted mass?",
        options: [
          "3.48 g",
          "3.54 g",
          "4.52 g",
          "3.87 g",
        ],
        answerIndex: 0,
        explanation:
          "A negative change of 13.0% means the cylinder lost 13.0% of its initial mass: 0.130 × 4.00 g = 0.52 g. Final mass = 4.00 − 0.52 = 3.48 g. Adding 0.52 g instead (4.52 g) ignores the negative sign, which shows that water left the tissue by osmosis; subtracting 0.13 g (3.87 g) treats the percentage as if it were a mass in grams.",
        hints: [
          "Find 13.0% of the INITIAL mass (4.00 g) first.",
          "A negative percentage change means mass was lost, so subtract that amount from 4.00 g.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Explain blotting and identical cylinder dimensions in osmosis labs",
        question:
          "In a potato-strip osmolarity experiment, why must students gently blot each cylinder dry with paper towel before weighing and cut all cylinders to the same diameter using a cork borer?",
        options: [
          "Blotting removes dissolved sucrose from inside the vacuole, and uniform diameter stops plasmolysis",
          "Paper towel adds water evenly to every cylinder so none of the strips lose mass in sucrose",
          "Blotting removes surface liquid that biases mass, and uniform diameter standardizes surface-area-to-volume ratio",
          "Cutting identical diameters ensures every potato cell contains zero dissolved solutes at the start",
        ],
        answerIndex: 2,
        explanation:
          "Clinging external solution droplets would artificially inflate measured final mass, so gentle blotting removes surface moisture without squeezing out internal sap. Standardizing cylinder diameter controls the surface-area-to-volume ratio so all strips exchange water across comparable relative surface areas during the fixed immersion time.",
        hints: [
          "Think about controlled variables in a potato-core osmosis investigation.",
          "What would unblotted droplets on the outside of a strip do to your balance reading?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Solvation: orientation of polar water molecules around dissolved ions",
        question:
          "When sodium chloride dissolves, water acts as the solvent. Which statement best explains how water molecules keep Na⁺ and Cl⁻ ions in solution?",
        options: [
          "Water molecules form covalent bonds with each ion, converting the ions into uncharged molecules",
          "Partially negative oxygen atoms of water are attracted to Na⁺ and partially positive hydrogen atoms to Cl⁻, forming shells of water around each ion",
          "Water molecules are non-polar, so they slip between the ions without being attracted to them",
          "Partially positive oxygen atoms of water are attracted to Cl⁻ and partially negative hydrogen atoms to Na⁺, forming shells of water around each ion",
        ],
        answerIndex: 1,
        explanation:
          "Water is a polar molecule: its oxygen atom carries a partial negative charge and its hydrogen atoms carry partial positive charges. The oxygen poles are attracted to positively charged Na⁺ ions and the hydrogen poles to negatively charged Cl⁻ ions, so each ion becomes surrounded by a shell of water molecules that keeps it separated and dissolved. No covalent bonds form between water and the ions. Because water molecules are attracted to solute particles in this way, there is net movement of water by osmosis towards the more concentrated solution.",
        hints: [
          "Recall which atom in a water molecule carries the partial negative charge.",
          "Opposite charges attract: match each pole of the water molecule to the ion it would face.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Compute positive %Δm and classify bathing solution tonicity",
        question:
          "A turnip cylinder starts at **2.50 g** and reaches **2.85 g** after soaking in a dilute glucose solution. What is its percentage change in mass and the tonicity of the glucose solution?",
        options: [
          "−14.0%; hypertonic",
          "+12.3%; hypotonic",
          "+14.0%; hypertonic",
          "+14.0%; hypotonic",
        ],
        answerIndex: 3,
        explanation:
          "Mass gain = 2.85 − 2.50 = +0.35 g. Percentage change = (+0.35 ÷ 2.50) × 100% = +14.0%. Because the cells gained water by osmosis, the external glucose solution had a lower solute concentration than the turnip cytoplasm and was therefore **hypotonic**. Dividing by 2.85 g wrongly gives +12.3%.",
        hints: [
          "Calculate ((2.85 − 2.50) ÷ 2.50) × 100%.",
          "If tissue gains water by osmosis, was the bathing solution hypotonic or hypertonic?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q29",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "water-potential-osmosis",
        strategy: "Explain why plant wilting occurs in dry soil or high-salt fertilizer runoff",
        question:
          "Why does over-applying concentrated soluble mineral fertilizer directly around a potted herbaceous plant cause its leaves and stem to wilt rapidly?",
        options: [
          "High soil solute concentration makes soil water hypertonic to root cells, drawing water out and causing loss of turgor",
          "Concentrated mineral ions enter stomata directly and digest cellulose microfibrils inside leaf cell walls",
          "Extra fertilizer forces excess water into root cells by osmosis until every root hair bursts by lysis",
          "Soil minerals turn aquaporin channels off permanently so leaves immediately stop respiring",
        ],
        answerIndex: 0,
        explanation:
          "Herbaceous plants rely on internal turgor pressure inside water-filled vacuoles for upright structural support. Excess dissolved fertilizer raises soil osmolarity above root cytoplasm (making soil water hypertonic), reversing osmosis so water leaves root cells and tissues become flaccid and wilt.",
        hints: [
          "Compare the solute concentration of heavily fertilized soil water with root-hair cell cytoplasm.",
          "What maintains upright crispness in non-woody plant stems and leaves?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q30",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Connect somatic mitosis vs meiotic gamete formation across an organism's life cycle",
        question:
          "Which biological processes depend specifically on **mitosis** rather than meiosis in a multicellular flowering plant?",
        options: [
          "Forming haploid pollen grains and generating recombinant allele combinations in ovules",
          "Halving chromosome number before fertilization and creating random orientation of bivalents",
          "Growing root tips, repairing damaged leaf epidermis, and cloning offspring via vegetative runners",
          "Separating homologous chromosome pairs in Anaphase I to produce four distinct haploid spores",
        ],
        answerIndex: 2,
        explanation:
          "Mitosis produces genetically identical diploid cells essential for embryonic growth, meristem elongation, tissue repair, and asexual vegetative propagation (such as strawberry runners). Producing haploid gametes/spores and generating genetic variation via crossing over or random orientation are functions of meiosis.",
        hints: [
          "Ask whether each process requires genetically identical diploid clones or genetically varied haploid cells.",
          "Eliminate every option involving haploid gametes, pollen/spores, or homologous-pair separation.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m3-q31",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Count ¹⁵N strands as a fraction of all single strands: 2 / (2 × 2ⁿ)",
        question:
          "In a Meselson–Stahl experiment, *E. coli* containing purely heavy (`¹⁵N/¹⁵N`) DNA are transferred to light (`¹⁴N`) medium and allowed to undergo **3** consecutive rounds of semi-conservative replication. What percentage of all the **single polynucleotide strands** now present contain `¹⁵N`?",
        options: [
          "25.0%",
          "12.5%",
          "6.25%",
          "50.0%",
        ],
        answerIndex: 1,
        explanation:
          "Starting from 1 heavy duplex (2 original ¹⁵N single strands), 3 rounds of replication produce 2³ = 8 double helices, which is 16 single strands in total. The 2 original ¹⁵N strands are conserved intact and every newly built strand is ¹⁴N, so 2 out of 16 strands contain ¹⁵N: (2 / 16) × 100% = 12.5%. The figure of 25% is the proportion of hybrid double helices (2 out of 8), not of single strands.",
        hints: [
          "Count single strands, not double helices: 3 rounds give 2³ = 8 double helices, so 16 strands.",
          "The 2 original ¹⁵N single strands are never broken up or copied as ¹⁵N, so their number stays at 2.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: D1.1–D1.3 Replication, PCR, Gene Expression & Mutations (20 MCQs)
  // answerIndex sequence: [1, 3, 0, 2, 3, 1, 2, 0, 1, 3, 2, 0, 3, 1, 0, 2, 0, 3, 1, 2]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m4",
    title: "MCQ Paper 4 · D1.1–D1.3 Replication, PCR, Gene Expression & Mutations",
    level: "SL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "dNTP condensation energetics",
        question:
          "When **DNA polymerase** adds a free **deoxyribonucleoside triphosphate (dNTP)** onto a growing DNA strand, what happens to its two terminal phosphate groups?",
        options: [
          "They form complementary hydrogen bonds across the helix to stabilize adenine–thymine pairs",
          "They are released as pyrophosphate (PPᵢ), supplying energy for phosphodiester bond formation",
          "They stay attached to the 3' carbon to act as a primer for the next Okazaki fragment",
          "They transfer directly onto nearby histone tails to unwind nucleosomes during S phase",
        ],
        answerIndex: 1,
        hints: [
          "Why does DNA replication use nucleoside *tri*phosphates (dNTPs) rather than nucleoside *mono*phosphates?",
        ],
        explanation:
          "Cleaving off the two outer phosphates as pyrophosphate (PPᵢ) during condensation provides the chemical energy required for DNA polymerase to form a covalent phosphodiester bond onto the growing 3'-OH end. A common trap is thinking extra phosphates form hydrogen bonds between complementary bases or remain attached to the 3' end.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Replication vs transcription scope",
        question:
          "How does **transcription** differ fundamentally from **DNA replication** inside a eukaryotic nucleus?",
        options: [
          "Transcription copies both DNA strands into double-stranded mRNA; replication copies one strand per chromosome",
          "Transcription uses DNA polymerase in the cytosol; replication uses RNA polymerase across nuclear pores",
          "Transcription reads the sense strand 5'→3'; replication builds both new DNA strands strictly 3'→5'",
          "Transcription copies only the antisense strand of one gene into RNA; replication copies both strands of the genome",
        ],
        answerIndex: 3,
        hints: [
          "Compare how much of the genome is copied and how many template strands are read during transcription versus replication.",
        ],
        explanation:
          "In transcription, RNA polymerase reads only the 3'→5' antisense strand of a specific gene to produce a single-stranded mRNA transcript (with U replacing T), whereas DNA replication copies both complementary strands across the entire genome into two double-stranded DNA helices. Students often misremember transcription as copying both strands or running 3'→5'.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Relieving replication supercoiling",
        question:
          "As helicase unwinds double-stranded DNA at a replication fork, torsional **supercoiling** strain accumulates ahead of the fork. Which enzyme relieves this strain?",
        options: [
          "DNA gyrase (topoisomerase), which cuts, relaxes, and rejoins the DNA backbone ahead of helicase",
          "DNA ligase, which hydrolyses phosphodiester bonds to unwind twisted supercoils behind the fork",
          "DNA primase, which inserts flexible single-stranded RNA loops directly ahead of advancing helicase",
          "DNA polymerase I, which uses 3'→5' exonuclease digestion to remove supercoiled parental regions",
        ],
        answerIndex: 0,
        hints: [
          "Picture twisting apart a two-stranded rope: tension piles up *ahead* of the split.",
          "Recall the specialized topoisomerase enzyme noted in HL replication fork machinery.",
        ],
        explanation:
          "DNA gyrase (a topoisomerase) works ahead of helicase to relieve supercoiling strain by transiently cutting and rejoining the sugar–phosphate backbone. A common distractor confusion is crediting DNA ligase, which instead seals nicks between Okazaki fragments *behind* the replication fork.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Primer frequency at the fork",
        question:
          "At a single DNA replication fork, why does synthesis of the **lagging strand** require many **RNA primers** whereas synthesis of the **leading strand** requires only one?",
        options: [
          "DNA polymerase I destroys leading primers once, whereas helicase destroys lagging primers continually",
          "DNA primase binds preferentially to adenine-rich lagging templates while skipping leading templates",
          "Each newly exposed lagging segment grows away from the fork and needs its own primer to supply a 3'-OH",
          "The leading strand is built from ribonucleotides without primers, whereas only the lagging strand uses DNA",
        ],
        answerIndex: 2,
        hints: [
          "Compare the direction of fork unwinding with the strict 5'→3' direction of DNA polymerase III.",
          "Every time helicase exposes a fresh stretch of lagging template, can DNA Pol III start a new Okazaki fragment from scratch?",
        ],
        explanation:
          "Because DNA polymerase III only elongates from a free 3'-OH in the 5'→3' direction, the leading strand extends continuously toward the fork from one initial primer, whereas the lagging strand must repeatedly restart away from the fork as new Okazaki fragments—each initiated by its own RNA primer from DNA primase. Students sometimes mistakenly think the leading strand requires zero RNA primers.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Replication enzyme knockout deduction",
        question:
          "A temperature-sensitive *E. coli* mutant produces a non-functional **DNA ligase** at 42 °C while all other replication enzymes operate normally. After one round of replication at 42 °C, what abnormality accumulates?",
        options: [
          "Total inability to unwind the parental double helix or break base-pair hydrogen bonds at the origin",
          "Uncleaved RNA primers left embedded across every fragment because primers cannot be excised",
          "Complete absence of complementary deoxyribonucleotide incorporation on both newly synthesized strands",
          "Short newly synthesized DNA fragments separated by unsealed sugar–phosphate nicks along lagging strands",
        ],
        answerIndex: 3,
        hints: [
          "Trace the lagging-strand enzyme order: Helicase → Primase → Pol III → Pol I → Ligase.",
          "If every step up through DNA Pol I still works normally, what exact covalent bond fails to form at the final step?",
        ],
        explanation:
          "With helicase, primase, DNA Pol III, and DNA Pol I intact, RNA primers are still laid down, extended, and replaced with DNA nucleotides—but without DNA ligase, phosphodiester nicks between adjacent Okazaki fragments remain unsealed, leaving short unjoined DNA fragments. Confusing DNA ligase with DNA Pol I leads students to wrongly predict intact RNA primers.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "PCR annealing thermal rationale",
        question:
          "During the **annealing stage (~50–65 °C)** of a PCR thermal cycle, why must the tube cool from 95 °C before heating to 72 °C?",
        options: [
          "So heat-damaged Taq polymerase can refold after losing its tertiary structure during denaturation",
          "So short synthetic primers can form hydrogen bonds with complementary sequences flanking the target DNA",
          "So the two full-length parental DNA strands can re-pair immediately and block primer attachment",
          "So agarose pores can solidify around STR target loci before nucleotide extension begins",
        ],
        answerIndex: 1,
        hints: [
          "Why could primers not stay hydrogen-bonded to template DNA at 95 °C?",
          "Recall which thermal stage binds the flanking primers versus which stage drives Taq extension.",
        ],
        explanation:
          "Cooling from 95 °C to 50–65 °C lowers thermal agitation enough for excess synthetic DNA primers to form stable complementary hydrogen bonds with target flanking sequences, preparing free 3'-OH ends for Taq polymerase extension at ~72 °C. A common trap is claiming Taq polymerase denatures at 95 °C—Taq is specifically chosen because it stays folded and heat-stable at 95 °C.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Back-calculating initial PCR copies",
        question:
          "After **5** complete PCR cycles running at 100% efficiency, a reaction tube contains **288** copies of a target STR sequence. How many target copies ({{N_0}}) were initially present before Cycle 1?",
        options: [
          "36 copies",
          "18 copies",
          "9 copies",
          "4 copies",
        ],
        answerIndex: 2,
        hints: [
          "Rearrange {{N = N_0 * 2^n}} to solve for initial copies: {{N_0 = N / 2^n}}.",
          "Evaluate {{2^5 = 32}}, then divide 288 by 32.",
        ],
        explanation:
          "Rearranging {{N = N_0 * 2^n}} gives {{N_0 = 288 / 2^5 = 288 / 32 = 9}} initial target copies. Choosing 18 copies stems from dividing by {{2^4 = 16}} (an off-by-one cycle error), while 36 copies divides by {{2^3 = 8}}.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Sense DNA → mRNA → tRNA anticodon",
        question:
          "A coding triplet on a gene's **sense (coding) DNA strand** reads `5'-CGT-3'`. What is the complementary **tRNA anticodon** (`3'→5'`) that pairs with the resulting mRNA codon during translation?",
        options: [
          "`3'-GCA-5'`",
          "`3'-CGU-5'`",
          "`3'-GCT-5'`",
          "`3'-ACG-5'`",
        ],
        answerIndex: 0,
        hints: [
          "First deduce the `5'→3'` mRNA codon from the sense (coding) DNA strand by replacing T with U.",
          "Next pair each mRNA base antiparallel with its complementary RNA base (A↔U, C↔G) to obtain the `3'→5'` tRNA anticodon.",
        ],
        explanation:
          "The 5'→3' sense DNA triplet `5'-CGT-3'` yields the mRNA codon `5'-CGU-3'` (T replaced by U). Pairing antiparallel using RNA complements (`C→G`, `G→C`, `U→A`) gives the tRNA anticodon `3'-GCA-5'`. Writing `3'-GCT-5'` falls into the classic trap of including thymine (T) in an RNA molecule, while `3'-CGU-5'` repeats the mRNA codon without base-pairing.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Universality & transgenic insulin",
        question:
          "Transgenic *Escherichia coli* carrying a human insulin coding sequence translate it into polypeptide chains with the exact human amino-acid order. Which property of the genetic code makes this possible?",
        options: [
          "Degeneracy, because bacteria substitute prokaryotic amino acids whenever codons differ",
          "Universality, because nearly all living organisms assign the same amino acids to identical codons",
          "Overlapping triplets, because bacterial ribosomes compress eukaryotic exons during translation",
          "Semi-conservation, because bacterial RNA polymerase copies both DNA strands simultaneously",
        ],
        answerIndex: 1,
        hints: [
          "Why does a bacterial ribosome decode `AUG` and `GAG` into the exact same amino acids as a human pancreatic β-cell?",
          "Distinguish universality (shared across domains of life) from degeneracy (multiple codons per amino acid).",
        ],
        explanation:
          "Because the genetic code is virtually universal across bacteria, archaea, and eukaryotes, *E. coli* ribosomes read human mRNA codons into the exact same amino acids, enabling recombinant human insulin production. A common student error is confusing universality with degeneracy, which instead refers to multiple synonymous codons encoding the same amino acid within an organism.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Ribosome A → P → E site cycle",
        question:
          "During polypeptide elongation on a ribosome moving 5'→3' along mRNA, which sequence of steps occurs as each new charged tRNA participates?",
        options: [
          "Charged tRNA enters the E site, receives the polypeptide in the A site, and exits from the P site",
          "Charged tRNA binds the P site directly, forms a phosphodiester bond with mRNA, and leaves via the A site",
          "Charged tRNA pairs with antisense DNA inside the A site while helicase pulls mRNA through the ribosome",
          "Charged tRNA enters the A site, peptidyl transferase forms a peptide bond, and empty tRNA exits via the E site",
        ],
        answerIndex: 3,
        hints: [
          "Remember the site names: A = Aminoacyl (arrival), P = Peptidyl (polypeptide chain), E = Exit.",
          "Which covalent bond joins adjacent amino acids during translation?",
        ],
        explanation:
          "Each incoming aminoacyl-tRNA enters the ribosomal A site by complementary codon–anticodon pairing; peptidyl transferase (catalytic rRNA) catalyses a condensation peptide bond transferring the growing chain from the P-site tRNA, and 5'→3' translocation ejects the uncharged tRNA via the E site. Students often reverse the A and E sites or confuse peptide bonds with phosphodiester bonds.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Polysome amplification efficiency",
        question:
          "Electron micrographs of actively secreting cells often reveal a single mRNA molecule being translated simultaneously by 10 to 15 ribosomes (a **polysome**). What is the functional advantage of a polysome?",
        options: [
          "Translating different exons from one unspliced pre-mRNA into unrelated proteins simultaneously",
          "Allowing each ribosome to attach only a single amino acid before handing the mRNA to the next ribosome",
          "Synthesizing many identical copies of the same polypeptide rapidly from a single mRNA transcript",
          "Cross-linking separate polypeptides by covalent disulfide bridges inside the cytosol during translation",
        ],
        answerIndex: 2,
        hints: [
          "If 12 ribosomes move one behind another along the same mature mRNA, how many polypeptide chains are being built at once?",
          "Contrast polysome translation rate with alternative splicing (which occurs earlier in the nucleus).",
        ],
        explanation:
          "A polysome allows multiple ribosomes to read one mature mRNA simultaneously in rapid succession, dramatically boosting the rate at which identical copies of that polypeptide are produced. A frequent misconception is thinking a polysome creates different protein isoforms—isoform diversity instead comes from nuclear alternative splicing prior to translation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Pre-mRNA 5' cap & 3' poly-A tail",
        question:
          "Before mature eukaryotic mRNA exits the nucleus for translation, enzymes add a **5' methylated cap** and a **3' poly-A tail**. What is their main biological role?",
        options: [
          "Protecting mRNA from enzymatic degradation and facilitating nuclear export and ribosome attachment",
          "Directing spliceosomes to excise all coding exons while retaining introns for cytoplasmic translation",
          "Providing extra triplet codons that append a long chain of methionine residues onto the polypeptide",
          "Binding positively charged histones so mature mRNA supercoils tightly into nucleosomes during mitosis",
        ],
        answerIndex: 0,
        hints: [
          "The cytoplasm contains nuclease enzymes that rapidly digest unprotected RNA ends.",
          "Are the 5' cap and 3' poly-A tail translated into amino acids, or do they protect and guide the transcript?",
        ],
        explanation:
          "The 5' methylated cap and 3' poly-A tail shield mature eukaryotic mRNA from exonuclease degradation in the cytoplasm, assist export through nuclear pores, and aid ribosome recognition at the 5' end. A common trap is assuming the poly-A tail is translated into extra amino acids—translation stops earlier at the terminal stop codon.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Free vs RER ribosome protein fates",
        question:
          "How does the primary destination of polypeptides synthesized on **free cytoplasmic ribosomes** differ from those synthesized on **rough endoplasmic reticulum (RER) ribosomes**?",
        options: [
          "Free ribosomes translate mitochondrial DNA exclusively, whereas RER ribosomes translate all nuclear genes",
          "Free ribosomes translate unspliced introns into fibres, whereas RER ribosomes translate spliced exons",
          "Free ribosomes build polypeptides from 3'→5', whereas RER ribosomes build polypeptides strictly 5'→3'",
          "Free ribosomes synthesize proteins for intracellular use, whereas RER ribosomes synthesize proteins for secretion or membranes",
        ],
        answerIndex: 3,
        hints: [
          "Compare a cytosolic metabolic enzyme with a secreted hormone like insulin.",
          "Which organelle feeds newly translated proteins directly into Golgi transport vesicles?",
        ],
        explanation:
          "Polypeptides made on free cytosolic ribosomes generally remain for use inside the cell (e.g., cytosolic enzymes), whereas polypeptides translated on RER-bound ribosomes enter the ER lumen for folding, post-translational modification, and Golgi packaging for secretion, lysosomes, or plasma membranes. Both ribosome populations translate mature nuclear mRNA in the 5'→3' direction.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mutations-division-cancer",
        strategy: "Recognizing stop codons in point changes",
        question:
          "Inside a protein-coding exon, a single-base substitution alters an mRNA codon from `5'-UAC-3'` (tyrosine) to `5'-UAG-3'`. How is this mutation classified, and what happens during translation?",
        options: [
          "A silent mutation, because changing only the third base of a codon always specifies the same amino acid",
          "A nonsense mutation, because `UAG` is a stop codon that prematurely terminates and truncates the polypeptide",
          "A frameshift mutation, because substituting guanine for cytosine shifts every downstream reading frame",
          "A missense mutation, because `UAG` inserts a non-polar amino acid while allowing full-length translation",
        ],
        answerIndex: 1,
        hints: [
          "Check `UAG` against the three stop codons (`UAA`, `UAG`, `UGA`).",
          "Does a base substitution change the reading frame length, or only a single triplet?",
        ],
        explanation:
          "Because `UAG` is one of the three stop codons (`UAA`, `UAG`, `UGA`), substituting `UAC → UAG` causes a nonsense mutation that binds a release factor and truncates translation early. A classic exam trap is assuming every third-base wobble change must be silent—`UAC → UAG` proves third-base changes can still create premature stop codons.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "mutations-division-cancer",
        strategy: "Non-multiple-of-3 indel frameshift",
        question:
          "A mutagenic chemical causes an **insertion of 2 nucleotides** near codon 4 of a 200-codon coding sequence. What is the most likely molecular outcome?",
        options: [
          "A frameshift alters virtually every downstream codon and frequently creates an early stop codon",
          "Two extra amino acids are added at position 4 while the rest of the polypeptide remains identical",
          "RNA polymerase halts immediately at codon 4 because transcription cannot copy inserted bases",
          "Genetic code degeneracy automatically repairs the reading frame so the final protein is unaffected",
        ],
        answerIndex: 0,
        hints: [
          "Is 2 a multiple of 3 (the length of one codon)?",
          "Trace how inserting 2 letters shifts the grouping of every triplet that follows.",
        ],
        explanation:
          "Because codons are non-overlapping triplets and 2 is not a multiple of 3, inserting 2 nucleotides shifts the entire downstream reading frame (frameshift), scrambling downstream amino acids and commonly generating an out-of-frame stop codon. Students often wrongly assume inserting 2 nucleotides adds 2 amino acids (which would require inserting 6 nucleotides).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Heritability of somatic vs germ-line changes",
        question:
          "A UV-induced mutation inactivates a tumour suppressor gene inside an adult human skin cell, while a separate replication error creates a new coat-colour allele inside a mouse gamete-forming cell. Which mutation can supply heritable variation for natural selection?",
        options: [
          "Only the human skin-cell mutation, because mutated somatic cells divide quickly and enter the bloodstream",
          "Both mutations equally, because every permanent DNA base change is copied into both body cells and gametes",
          "Only the mouse gamete-forming mutation, because germ-line mutations enter gametes and are inherited by offspring",
          "Neither mutation, because only CRISPR–Cas9 double-strand breaks generate alleles that survive meiosis",
        ],
        answerIndex: 2,
        hints: [
          "Classify the skin cell versus the gamete-forming cell as somatic or germ-line.",
          "Which type of mutation can be transmitted across generations to offspring?",
        ],
        explanation:
          "Only germ-line mutations (in gametes or gamete-forming cells) are transmitted to offspring, providing new heritable alleles for natural selection. Somatic mutations in body tissues such as skin affect only the individual (potentially initiating a local tumour) and cannot be inherited—a frequent misconception on exam questions about cancer and evolution.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Meselson–Stahl strand conservation with N₀ > 1",
        question:
          "Starting with **4** heavy (`¹⁵N/¹⁵N`) DNA double helices transferred into light (`¹⁴N`) growth medium, *E. coli* completes **3** rounds of semi-conservative replication. How many total DNA duplexes are produced, and how many are intermediate (`¹⁵N/¹⁴N`) hybrids?",
        options: [
          "32 total duplexes, of which 8 are intermediate (`¹⁵N/¹⁴N`) hybrids",
          "32 total duplexes, of which 2 are intermediate (`¹⁵N/¹⁴N`) hybrids",
          "32 total duplexes, of which 16 are intermediate (`¹⁵N/¹⁴N`) hybrids",
          "12 total duplexes, of which 4 are intermediate (`¹⁵N/¹⁴N`) hybrids",
        ],
        answerIndex: 0,
        hints: [
          "First find total duplexes after 3 doublings starting from 4 duplexes: {{4 * 2^3}}.",
          "Count how many individual heavy (`¹⁵N`) single strands existed initially across 4 double helices—each stays intact inside one hybrid duplex.",
        ],
        explanation:
          "After 3 rounds of doubling, 4 initial duplexes become {{4 * 2^3 = 32}} duplexes. Because those 4 initial heavy duplexes contained {{4 * 2 = 8}} individual ¹⁵N strands, exactly 8 hybrid (¹⁵N/¹⁴N) duplexes (25%) and 24 light (¹⁴N/¹⁴N) duplexes exist. Choosing 2 hybrids is a classic trap caused by applying the single-duplex rule (2 strands) without multiplying by {{N_0 = 4}}.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Gene knockout experimental logic",
        question:
          "Why do molecular biologists intentionally engineer a **gene knockout** (for example using CRISPR–Cas9) in a model organism when studying a newly sequenced gene?",
        options: [
          "To convert diploid somatic chromosomes into haploid gametes so recessive traits disappear",
          "To amplify forensic STR repeats in vitro without using a thermal cycler or Taq polymerase",
          "To methylate promoter cytosines reversibly while keeping the coding exon completely functional",
          "To inactivate the target gene selectively and deduce its normal role from the lost phenotype",
        ],
        answerIndex: 3,
        hints: [
          "What does 'knocking out' a gene do to its protein product?",
          "How can observing what breaks or disappears in an organism reveal what an uncharacterized gene normally does?",
        ],
        explanation:
          "A gene knockout deliberately disables a specific target gene (often via a CRISPR–Cas9 double-strand break) so scientists can observe which physiological traits or biochemical pathways fail, directly revealing the gene's normal function. Students sometimes confuse permanent genetic knockouts with reversible epigenetic promoter methylation or with PCR amplification.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Alternative splicing exon-skipping arithmetic",
        question:
          "A eukaryotic pre-mRNA contains **four exons** (Exon 1 = 120 bases, Exon 2 = 90 bases, Exon 3 = 150 bases, Exon 4 = 183 bases) separated by introns. In neurons, alternative splicing **skips Exon 3** and joins Exons 1, 2, and 4 into a coding region starting with `AUG` and ending with one stop codon (`UAA`). How many amino acids are in this neural isoform?",
        options: [
          "131 amino acids",
          "130 amino acids",
          "180 amino acids",
          "181 amino acids",
        ],
        answerIndex: 1,
        hints: [
          "Sum only the retained exons (Exons 1, 2, and 4) before dividing by 3 bases per codon.",
          "Subtract 1 for the terminal stop codon (`UAA`), which does not encode an amino acid.",
        ],
        explanation:
          "Retained coding length = {{120 + 90 + 183 = 393}} nucleotides, giving {{393 / 3 = 131}} codons. Subtracting the single terminal stop codon yields {{131 - 1 = 130}} amino acids. Selecting 131 forgets to exclude the stop codon, while 180 mistakenly includes skipped Exon 3 ({{543 / 3 - 1 = 180}}).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "DNA Pol III 3'→5' exonuclease proofreading",
        question:
          "During S-phase replication, **DNA polymerase III** occasionally pairs an incorrect nucleotide against the template strand. How does the enzyme correct this mismatch immediately?",
        options: [
          "It recruits Cas9 endonuclease and guide RNA to cut out the entire newly built Okazaki fragment",
          "It reverses its polymerase active site to extend the rest of the daughter strand in the 3'→5' direction",
          "It backs up to excise the mismatched base via 3'→5' exonuclease activity, then resumes 5'→3' synthesis",
          "It leaves the mismatch untouched so DNA primase can overwrite it with uracil during prophase",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish the direction of nucleotide *polymerization* (5'→3') from the backward direction of *proofreading excision*.",
          "Which built-in nuclease activity belongs to DNA polymerase III itself?",
        ],
        explanation:
          "DNA polymerase III possesses intrinsic 3'→5' exonuclease proofreading: upon detecting a distorted base pair, it steps backward one base, excises the mismatched nucleotide, and resumes 5'→3' polymerization with the correct dNTP. A classic HL trap is confusing 3'→5' proofreading excision with 3'→5' strand synthesis—polymerization itself NEVER runs 3'→5'.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q21",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Match DNA replication enzymes to hydrogen bonds vs phosphodiester bonds",
        question:
          "During semi-conservative DNA replication, which pair correctly matches each core enzyme to the exact chemical bond it breaks or forms?",
        options: [
          "Helicase forms peptide bonds; DNA polymerase breaks hydrogen bonds between sugar groups",
          "Helicase breaks covalent phosphodiester bonds; DNA polymerase forms hydrogen bonds between bases",
          "RNA polymerase breaks hydrogen bonds; helicase forms phosphodiester bonds along the template",
          "Helicase breaks hydrogen bonds between complementary bases; DNA polymerase forms covalent phosphodiester bonds",
        ],
        answerIndex: 3,
        explanation:
          "Helicase unwinds the double helix by breaking weak hydrogen bonds linking complementary nitrogenous bases (A=T, C≡G). DNA polymerase then aligns incoming free deoxyribonucleotides and catalyses condensation reactions forming strong covalent phosphodiester bonds along the new sugar–phosphate backbone.",
        hints: [
          "Distinguish the weak bonds holding the two strands together (hydrogen bonds) from the strong backbone bonds (phosphodiester bonds).",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q22",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Identify why DNA fragments migrate toward the positive anode in gel electrophoresis",
        question:
          "When an electric field is applied across an agarose gel during DNA profiling, why do all DNA restriction fragments migrate toward the **positive electrode (anode)**?",
        options: [
          "Nitrogenous bases carry strong positive charges that are repelled by the anode",
          "Phosphate groups along the DNA sugar–phosphate backbone give DNA molecules a net negative charge",
          "Agarose pores actively hydrolyse ATP to push deoxyribose sugars toward the positive end",
          "Gel electrophoresis pulls fragments solely by gravity after tilting the buffer tank downward",
        ],
        answerIndex: 1,
        explanation:
          "Each nucleotide in DNA contains a negatively charged phosphate group along the outer backbone, giving DNA fragments a uniform net negative charge regardless of base sequence. Consequently, the electric field pulls all DNA fragments through the agarose matrix toward the positive anode, with shorter fragments migrating faster.",
        hints: [
          "Recall which of DNA's three nucleotide components (phosphate, deoxyribose, base) carries a negative charge at neutral pH.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q23",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Track doubling cycle by cycle: copies at the start of cycle n equal N₀ × 2^(n−1)",
        question:
          "A PCR begins with **1** double-stranded copy of a target DNA sequence and runs at 100% efficiency. How many copies are present at the **start of cycle 4**, ready to be denatured as templates?",
        options: [
          "8 copies",
          "16 copies",
          "64 copies",
          "4 copies",
        ],
        answerIndex: 0,
        explanation:
          "Each completed cycle doubles the number of copies: 1 becomes 2 after cycle 1, 4 after cycle 2 and 8 after cycle 3. The copies present at the start of cycle 4 are those made by the end of cycle 3, so there are 1 × 2³ = 8 copies. Sixteen is the number present once cycle 4 has finished, and 4 is the number after only two cycles.",
        hints: [
          "Write out the number of copies at the end of each completed cycle, starting from 1.",
          "Only three cycles have been completed when cycle 4 begins.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q24",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Apply paternity DNA profiling rule: every non-maternal child band must match the biological father",
        question:
          "In a paternity test using STR gel electrophoresis, a child's DNA profile displays **six** bands, labelled A to F: bands **A, C, and E** match bands in the mother's lane. Which profile identifies the child's biological father?",
        options: [
          "A male whose lane contains bands A, C, and E but none of bands B, D, or F",
          "A male whose lane matches bands B and D but completely lacks band F",
          "A male whose lane contains bands B, D, and F alongside additional uninherited bands",
          "A male whose lane shares none of its bands with any of the child's six bands",
        ],
        answerIndex: 2,
        explanation:
          "Every STR band in a child's profile must be inherited from either the mother or the biological father. Since bands A, C, and E come from the mother, the biological father MUST possess bands B, D, and F (while also carrying other uninherited alleles at those diploid loci). A man missing even one required paternal band (like F) is excluded.",
        hints: [
          "Identify which bands in the child are NOT accounted for by the mother (B, D, and F).",
          "Does a biological father need to pass every single one of his own bands to the child, or only supply every remaining non-maternal band?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q25",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Transcribe antisense (template) DNA to complementary mRNA (A→U, T→A, C→G, G→C)",
        question:
          "RNA polymerase transcribes a gene's **antisense (template) DNA strand** with the base sequence `TAC-GGA-CTT-ATC`. What is the exact base sequence of the resulting **mRNA** molecule?",
        options: [
          "ATG-CCT-GAA-TAG",
          "UAC-GGA-CUU-AUC",
          "AUG-CCU-GAA-TAG",
          "AUG-CCU-GAA-UAG",
        ],
        answerIndex: 3,
        explanation:
          "Complementary RNA base pairing against the antisense DNA template follows T→A, A→U, C→G, and G→C: TAC→AUG, GGA→CCU, CTT→GAA, and ATC→UAG, yielding AUG-CCU-GAA-UAG. Any option containing thymine (T) cannot be mRNA, and UAC-GGA-CUU-AUC mistakenly copies the antisense strand directly.",
        hints: [
          "Pair each base on the antisense DNA template with its RNA complement (T→A, A→U, C→G, G→C).",
          "Double-check that your mRNA sequence contains zero T bases (uracil replaces thymine in RNA).",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q26",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Pair mRNA codon with complementary tRNA anticodon using RNA bases (A↔U, C↔G)",
        question:
          "During translation, a ribosome positions the mRNA codon `5'-GCA-3'` (encoding alanine) inside its decoding site. Which **tRNA anticodon**, written 3'→5' so that it lines up with the codon, forms complementary hydrogen bonds with it?",
        options: [
          "CGU",
          "CGT",
          "GCA",
          "UGC",
        ],
        answerIndex: 0,
        explanation:
          "Anticodon bases on tRNA pair complementarily with mRNA codon bases using RNA base-pairing rules (G↔C, C↔G, A↔U). Thus G pairs with C, C pairs with G, and A pairs with U, giving the anticodon 3'-CGU-5' (CGT is invalid because RNA contains uracil rather than thymine). Written the other way round, 5'→3', the same anticodon would read UGC, so always check which direction a question asks for.",
        hints: [
          "Apply RNA complementary base pairing (G↔C and A↔U) to the mRNA codon GCA, base by base and in the same order: written 3'→5', the anticodon lines up with the 5'→3' codon.",
          "Eliminate any choice containing thymine (T), since tRNA is an RNA molecule.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q27",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Multiply (amino acids + 1 stop codon) × 3 bases per codon",
        question:
          "A small regulatory polypeptide consists of **52** amino acids. What is the minimum number of nucleotides in the continuous coding region of its mRNA, **including** one terminal stop codon?",
        options: [
          "156 nucleotides",
          "159 nucleotides",
          "153 nucleotides",
          "53 nucleotides",
        ],
        answerIndex: 1,
        explanation:
          "The 52 amino acids require 52 sense codons, plus 1 additional stop codon (UAA, UAG, or UGA) to terminate translation, giving 53 codons in total. Since each codon contains 3 nucleotides, minimum coding length = 53 × 3 = 159 nucleotides. Computing 52 × 3 = 156 forgets the stop codon.",
        hints: [
          "Remember to add 1 stop codon to the 52 amino-acid codons before converting codons to bases.",
          "Multiply total codons (53) by 3 nucleotides per codon.",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q28",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Link sickle-cell Glu→Val substitution to haemoglobin polymerization",
        question:
          "In sickle-cell anaemia, why does replacing a single hydrophilic **glutamic acid (Glu)** residue with hydrophobic **valine (Val)** on the surface of β-globin deform red blood cells?",
        options: [
          "Valine introduces a premature stop codon that deletes half of the haemoglobin polypeptide chain",
          "Hydrophobic valine dissolves the erythrocyte plasma membrane, releasing haemoglobin into blood plasma",
          "Exposed hydrophobic valine patches cause deoxygenated haemoglobin molecules to stick together into rigid fibres",
          "Valine binds iron irreversibly so haemoglobin can never release oxygen to respiring body tissues",
        ],
        answerIndex: 2,
        explanation:
          "Substituting non-polar, hydrophobic valine for polar glutamic acid at position 6 creates a sticky hydrophobic patch on deoxygenated HbS molecules. These molecules polymerize into rigid fibrous rods that distort biconcave red blood cells into brittle sickle shapes capable of blocking narrow capillaries.",
        hints: [
          "Contrast the polarity of glutamic acid (hydrophilic) with valine (hydrophobic) on the exterior of a soluble blood protein.",
          "How do hydrophobic patches on adjacent deoxygenated HbS molecules behave in aqueous cytoplasm?",
        ],
      },
      {
        id: "d1-d2-continuity-molecules-cells-m4-q29",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "mutations-division-cancer",
        strategy: "Explain why 3-base deletion preserves reading frame while 1- or 2-base deletion causes frameshift",
        question:
          "Inside a 150-codon gene, **Mutation P** deletes **3 consecutive nucleotides** (an entire codon) near codon 10, whereas **Mutation Q** deletes **1 nucleotide** near codon 10. Why is Mutation P usually far less destructive to the finished protein than Mutation Q?",
        options: [
          "Removing 3 nucleotides triggers DNA polymerase to replace the lost codon with a synonymous triplet automatically",
          "A 1-nucleotide deletion alters only codon 10, whereas a 3-nucleotide deletion shifts every downstream codon",
          "Ribosomes skip over 1-nucleotide deletions without changing amino acids, whereas 3-nucleotide deletions halt translation",
          "Removing 3 nucleotides omits one amino acid while keeping the downstream triplet reading frame intact, whereas removing 1 shifts every downstream codon",
        ],
        answerIndex: 3,
        explanation:
          "Because the genetic code is read in non-overlapping triplets, deleting an exact multiple of 3 bases removes one amino acid but preserves the original reading frame for codons 11–150. Deleting 1 base causes a **frameshift** that alters almost every downstream codon and often introduces a premature stop codon.",
        hints: [
          "Remember that ribosomes read mRNA strictly three bases at a time without overlapping.",
          "Compare how codons 11 through 150 are grouped after removing 3 bases versus removing 1 base.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: D2.1–D2.2 Mitosis, Meiosis, Cell-Cycle Control & Epigenetics (20 MCQs)
  // answerIndex sequence: [2, 0, 3, 1, 0, 3, 2, 1, 3, 0, 1, 2, 0, 2, 3, 1, 2, 0, 3, 1]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m5",
    title: "MCQ Paper 5 · D2.1–D2.2 Mitosis, Meiosis, Checkpoints & Epigenetics",
    level: "HL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "mutations-division-cancer",
        strategy: "Interphase G₁ and G₂ roles",
        question:
          "Which cellular events occur primarily during the **G₁** and **G₂** phases of interphase prior to nuclear division?",
        options: [
          "Synapsis of homologous bivalents, crossing over at chiasmata, and equatorial alignment",
          "Breakdown of the nuclear envelope, centromere division, and inward cleavage furrow pinching",
          "Cell growth, organelle synthesis, protein production, and repair checks before division",
          "Reduction of chromosome number from diploid to haploid followed by gamete fertilization",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish interphase preparation (G₁, S, G₂) from active nuclear division (M phase).",
        ],
        explanation:
          "During G₁ and G₂ of interphase, cells increase cytoplasmic volume, synthesize new organelles and enzymes, and complete growth and DNA-repair preparations flanking S-phase DNA replication. Students often mistake interphase for a 'resting' phase or confuse it with mitotic events such as nuclear envelope breakdown.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Functional purpose of prophase supercoiling",
        question:
          "During **Prophase** of mitosis, why must extended interphase chromatin supercoil tightly around histones into compact visible chromosomes?",
        options: [
          "Compact chromosomes can be moved cleanly by spindle microtubules without tangling or snapping DNA",
          "Tight supercoiling exposes promoters so RNA polymerase doubles mRNA transcription during mitosis",
          "Supercoiling triggers semi-conservative DNA replication so each chromosome forms a second chromatid",
          "Compact chromosomes fuse directly with Golgi vesicles to assemble a new cellulose cell plate",
        ],
        answerIndex: 0,
        hints: [
          "Imagine trying to sort 46 metres-long tangled threads into two boxes without winding them into neat spools first.",
        ],
        explanation:
          "Histone-assisted supercoiling condenses fragile, metres-long chromatin threads into sturdy, discrete chromosomes so spindle microtubules can segregate sister chromatids accurately without shearing DNA. A common misconception is claiming that DNA replication or peak transcription happens during prophase—replication already finished in S phase, and condensed chromosomes are transcriptionally silent.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "mutations-division-cancer",
        strategy: "Metaphase I bivalents vs mitotic metaphase",
        question:
          "Under a light microscope, how can an observer reliably distinguish **Metaphase I of meiosis** from **Metaphase of mitosis** in a diploid cell?",
        options: [
          "Spindle fibres attach to the nuclear envelope in Metaphase I, whereas they attach to centromeres in mitosis",
          "Chromosomes carry single chromatids in Metaphase I, whereas mitotic chromosomes carry two chromatids",
          "Only half of the cell's chromosomes condense in Metaphase I, whereas all condense during mitosis",
          "Homologous chromosomes align side-by-side in paired bivalents at the equator in Metaphase I rather than singly",
        ],
        answerIndex: 3,
        hints: [
          "Compare how chromosomes arrange along the equator: one single file versus double-file homologous pairs.",
          "In both stages, has S-phase DNA replication already produced two sister chromatids per chromosome?",
        ],
        explanation:
          "In Metaphase I of meiosis, homologous chromosomes remain synapsed as paired bivalents aligned side-by-side along the equator (allowing random orientation), whereas in mitotic metaphase individual chromosomes line up singly in one file. Students frequently confuse chromatid count—chromosomes contain two sister chromatids in both stages.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Mitotic exponential population doubling",
        question:
          "A cell culture starts with **50** synchronized diploid fibroblasts that complete **4** consecutive rounds of mitosis with no cell death. How many genetically identical diploid cells are present afterward?",
        options: [
          "400 cells",
          "800 cells",
          "200 cells",
          "1600 cells",
        ],
        answerIndex: 1,
        hints: [
          "Each round of mitosis doubles the number of cells: {{N = N_0 * 2^k}}.",
          "Substitute {{N_0 = 50}} and {{k = 4}} to compute {{50 * 2^4}}.",
        ],
        explanation:
          "Using mitotic growth {{N = N_0 * 2^k}}, substitute {{N_0 = 50}} and {{k = 4}}: {{50 * 2^4 = 50 * 16 = 800}} diploid cells. Selecting 200 cells falls into the linear multiplication trap ({{50 * 4}}), while 400 cells undercounts by one division round ({{50 * 2^3}}).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Mitotic index denominator trap",
        question:
          "A biologist scores an epithelial slide and counts **176** cells in interphase, **10** in prophase, **6** in metaphase, **5** in anaphase, and **3** in telophase. What is the **mitotic index** of this tissue?",
        options: [
          "0.12 (12%)",
          "0.14 (13.6%)",
          "0.88 (88%)",
          "0.07 (7%)",
        ],
        answerIndex: 0,
        hints: [
          "First sum all mitotic stages (P + M + A + T) to find the numerator.",
          "Remember that total cells observed equals interphase PLUS mitotic cells!",
        ],
        explanation:
          "Mitotic cells = {{10 + 6 + 5 + 3 = 24}}, and total cells observed = {{176 + 24 = 200}}, giving {{MI = 24 / 200 = 0.12}} (12%). Choosing 0.14 (13.6%) commits the classic exam error of dividing 24 by interphase cells alone (176) instead of total cells, while 0.88 is the interphase proportion.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mutations-division-cancer",
        strategy: "Centromere rule in mitotic anaphase",
        question:
          "A diploid somatic cell with {{2n = 18}} chromosomes completes S phase and enters **Anaphase of mitosis** after centromeres split, before cytokinesis occurs. How many individual **chromosomes** exist inside this dividing cell at that instant?",
        options: [
          "9 chromosomes (9 moving toward each pole)",
          "18 chromosomes (9 moving toward each pole)",
          "72 chromosomes (36 moving toward each pole)",
          "36 chromosomes (18 moving toward each pole)",
        ],
        answerIndex: 3,
        hints: [
          "Count centromeres to count chromosomes! How many chromatids are present after S phase in a {{2n = 18}} cell?",
          "Once centromeres split in Anaphase, each former sister chromatid becomes an independent daughter chromosome.",
        ],
        explanation:
          "After S phase, the 18 chromosomes comprise 36 sister chromatids. The instant centromeres divide in mitotic Anaphase, each separated chromatid counts as an independent chromosome—so temporarily, prior to cytokinesis, the single cell contains 36 chromosomes (18 pulled to each pole). Students often mistakenly quote 18 chromosomes (9 per pole), confusing mitosis with haploid meiosis.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Evolutionary necessity of reduction division",
        question:
          "If gametes in a sexually reproducing animal were produced by **mitosis** instead of **meiosis**, what would happen to somatic chromosome number across successive generations?",
        options: [
          "Chromosome number would halve at every fertilization until gametes lacked nuclear DNA completely",
          "Chromosome number would stay constant at 2n while crossing over generated four identical gametes",
          "Chromosome number would double at every fertilization event (2n → 4n → 8n), disrupting development",
          "Somatic cells would lose all homologous pairs and divide strictly via unequal cytokinesis",
        ],
        answerIndex: 2,
        hints: [
          "Trace fertilization if a diploid (2n) egg fused with a diploid (2n) sperm.",
          "Why is meiosis called a reduction division?",
        ],
        explanation:
          "Meiosis halves chromosome number from diploid (2n) to haploid (n) so fertilization restores 2n. If mitosis produced 2n gametes instead, fusion would yield 4n offspring, then 8n, doubling chromosome number every generation and causing catastrophic genetic imbalance. A common trap is confusing halving during meiosis with halving during fertilization.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mutations-division-cancer",
        strategy: "Anaphase I vs Anaphase II non-disjunction",
        question:
          "During spermatogenesis in a diploid primary spermatocyte ({{2n}}), **non-disjunction** of one pair of sister chromatids occurs during **Anaphase II** while Meiosis I proceeded normally. What chromosome counts do the **four** resulting sperm carry?",
        options: [
          "Two (n + 1) sperm and two (n − 1) sperm, with zero normal haploid sperm formed",
          "Two normal haploid (n) sperm, one (n + 1) sperm, and one (n − 1) sperm",
          "Four identical (n + 1) sperm because the extra chromatid replicates during Telophase II",
          "Three normal haploid (n) sperm and one diploid (2n) sperm carrying all homologous pairs",
        ],
        answerIndex: 1,
        hints: [
          "If Meiosis I went normally, both secondary spermatocytes start Meiosis II with the normal haploid count (n).",
          "Only ONE of the two secondary spermatocytes experiences non-disjunction in Anaphase II; what happens to the other one?",
        ],
        explanation:
          "When non-disjunction happens in Anaphase II inside one secondary spermatocyte, that cell produces one (n + 1) and one (n − 1) sperm, while the unaffected secondary spermatocyte divides normally to form two normal haploid (n) sperm. Selecting two (n + 1) and two (n − 1) sperm is the classic trap—that outcome occurs when non-disjunction happens earlier in Anaphase I.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Maternal age & trisomy 21 link",
        question:
          "Epidemiological studies confirm that the incidence of **Down syndrome (trisomy 21)** rises sharply with increasing **maternal age**. What cellular factor best accounts for this correlation?",
        options: [
          "Older mothers accumulate somatic skin mutations that replace chromosome 21 inside embryos",
          "Crossing over ceases after age 35, forcing oocytes to retain all 46 diploid chromosomes",
          "DNA polymerase III loses 5'→3' directionality in older cells, duplicating chromosome 21 twice",
          "Primary oocytes remain arrested in Prophase I for decades, raising the risk of meiotic non-disjunction",
        ],
        answerIndex: 3,
        hints: [
          "Recall how long human primary oocytes sit paused in Meiosis I prior to ovulation.",
          "Which meiotic error directly creates an n + 1 egg carrying two copies of chromosome 21?",
        ],
        explanation:
          "Human primary oocytes enter Prophase I before birth and remain arrested for decades; age-related weakening of chromosomal cohesion and spindle fidelity raises the likelihood of non-disjunction of chromosome 21 during meiosis. Students often mistakenly blame somatic mutations (which are never passed to eggs) or extra DNA replication cycles.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "mutations-division-cancer",
        strategy: "Cyclin D, E, A, B phase peaks",
        question:
          "In the rhythmic eukaryotic **cyclin–CDK** cycle, which cyclin accumulates through G₂ to reach a sharp peak at the **G₂/M checkpoint**, authorizing entry into mitosis before rapid degradation?",
        options: [
          "Cyclin B",
          "Cyclin D",
          "Cyclin E",
          "Cyclin A",
        ],
        answerIndex: 0,
        hints: [
          "Sequence the four cyclins across the cell cycle from G₁ through S and G₂ into M: D → E → A → B.",
          "Which cyclin drives the final push past the G₂/M checkpoint into mitosis?",
        ],
        explanation:
          "Cyclin B builds up during G₂ and binds its partner CDK to form the mitotic complex that phosphorylates targets driving nuclear envelope breakdown and chromosome condensation at the G₂/M checkpoint before being rapidly degraded in mitosis. Cyclin D operates across G₁, Cyclin E peaks at the G₁/S transition, and Cyclin A rises across S and early G₂.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "p53 DNA-damage checkpoint arrest",
        question:
          "When ionizing radiation inflicts severe double-strand DNA breaks inside a G₁ somatic cell, how does functional **p53** protein (encoded by the tumour suppressor gene *TP53*) protect the organism?",
        options: [
          "It boosts Cyclin B–CDK phosphorylation so the damaged cell finishes mitosis before DNA breaks worsen",
          "It halts the cell cycle at the G₁/S checkpoint for DNA repair, or initiates apoptosis if damage is irreparable",
          "It converts proto-oncogenes into oncogenes to replace broken chromatids via homologous crossing over",
          "It tags intact chromosomes with ubiquitin so proteasomes destroy the nucleus before S phase starts",
        ],
        answerIndex: 1,
        hints: [
          "Classify *TP53* as a proto-oncogene or a tumour suppressor gene.",
          "What are the two protective actions a tumour suppressor triggers when DNA is badly damaged?",
        ],
        explanation:
          "Functional p53 acts as a crucial cell-cycle brake: upon detecting DNA damage, it arrests progression before S phase so repair enzymes can fix the lesions, or triggers programmed cell death (apoptosis) if repair fails, preventing propagation of mutated cells. A common trap is confusing tumour suppressor arrest with oncogene-driven acceleration.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Dominant oncogene vs recessive tumour suppressor",
        question:
          "Why does a gain-of-function mutation in just **one** allele of a **proto-oncogene** often promote excessive mitosis, whereas a **tumour suppressor gene** typically requires loss-of-function mutations in **both** alleles?",
        options: [
          "Proto-oncogenes sit exclusively on haploid sex chromosomes, while tumour suppressors sit on autosomes",
          "One mutated tumour suppressor allele automatically methylates every proto-oncogene in the nucleus",
          "One hyperactive oncogene allele drives division dominantly, whereas one intact suppressor allele still supplies brakes",
          "Proto-oncogenes are replicated twice every S phase, whereas tumour suppressors replicate only during meiosis",
        ],
        answerIndex: 2,
        hints: [
          "Use the car analogy: having ONE accelerator pedal stuck to the floor speeds up the car, whereas two independent brake circuits still work if only one fails.",
          "If a cell has one mutated *TP53* allele and one normal *TP53* allele, can it still synthesize functional p53 protein?",
        ],
        explanation:
          "A single gain-of-function mutation turns a proto-oncogene into a dominantly acting oncogene that constitutively pushes the cell cycle forward. In contrast, a single surviving normal allele of a tumour suppressor gene usually produces enough functional braking protein to preserve checkpoint control until both alleles are inactivated (two-hit loss). Students often wrongly assume both gene classes require two mutated alleles.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Silencer–repressor transcriptional inhibition",
        question:
          "What happens to transcription of a eukaryotic gene when specific **repressor proteins** bind to its regulatory **silencer** DNA sequence?",
        options: [
          "Transcription declines or halts because repressors block assembly or activity of the RNA polymerase complex",
          "Transcription surges because silencers loop DNA to deliver extra activators straight to the promoter",
          "Spliceosomes excise the silencer permanently from nuclear DNA, creating an irreversible deletion",
          "Cytosolic polysomes accelerate translation of that gene while nuclear transcription stays unchanged",
        ],
        answerIndex: 0,
        hints: [
          "Contrast the roles of enhancers + activators with silencers + repressors.",
          "Do transcriptional repressors alter DNA sequence or RNA polymerase recruitment?",
        ],
        explanation:
          "Silencers are cis-regulatory DNA elements that bind repressor transcription factors, inhibiting recruitment or progression of RNA polymerase at the promoter and reducing mRNA synthesis without mutating the DNA sequence. A frequent trap is swapping silencers with enhancers (which bind activators to boost transcription).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Histone methylation nuance vs DNA methylation",
        question:
          "Which statement accurately contrasts **histone tail methylation** with **DNA methylation** and **histone tail acetylation** in eukaryotic epigenetics?",
        options: [
          "Histone tail methylation mutates cytosine bases permanently, whereas acetylation acts only in bacteria",
          "Both DNA methylation and histone tail methylation always activate transcription by opening euchromatin",
          "Histone tail methylation can either activate or repress depending on the residue tagged, whereas DNA methylation silences and histone acetylation activates",
          "Histone tail acetylation silences promoters in heterochromatin, whereas histone methylation always activates genes",
        ],
        answerIndex: 2,
        hints: [
          "Check the key HL nuance: does attaching methyl groups to *histone amino acid tails* always behave identically to methylating *DNA cytosines*?",
          "Recall the clear rule: DNA methylation silences; histone acetylation activates; histone methylation is residue-dependent.",
        ],
        explanation:
          "While DNA cytosine methylation consistently silences promoters (heterochromatin) and histone lysine acetylation consistently opens euchromatin to activate transcription, histone tail methylation can either activate or repress transcription depending on which specific amino acid residue is methylated. Overgeneralizing that histone methylation always silences genes is a well-known IB HL exam mistake.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Embryonic epigenetic reprogramming purpose",
        question:
          "Why are the vast majority of parental DNA methylation and histone tags **erased (reprogrammed)** during gametogenesis and early embryonic development?",
        options: [
          "To eliminate all germ-line DNA base mutations accumulated by both parents before fertilization",
          "To prevent homologous chromosomes from forming chiasmata during Meiosis I crossing over",
          "To force every specialized adult organ to translate the exact same identical set of proteins",
          "To restore totipotency in the zygote so embryonic cells can differentiate into every specialized lineage",
        ],
        answerIndex: 3,
        hints: [
          "A mature sperm or egg already carries highly specialized epigenetic tags—can an embryo develop properly if those adult tags stay locked in place?",
          "Connect genome-wide tag erasure to zygote totipotency.",
        ],
        explanation:
          "Erasing most parental epigenetic marks (reprogramming) resets the zygote's chromatin to a totipotent state capable of generating every specialized tissue lineage in the embryo, leaving only rare loci such as imprinted genes untouched. Students often mistakenly claim reprogramming repairs permanent DNA sequence mutations—epigenetic erasure only removes reversible chemical tags.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Dutch Hunger Winter epigenetic epidemiology",
        question:
          "Long-term follow-ups of adults conceived during the **1944–1945 Dutch Hunger Winter** revealed altered DNA methylation at the growth-regulating *IGF2* locus and elevated metabolic disease risk six decades later. What biological principle does this evidence illustrate?",
        options: [
          "Maternal starvation causes targeted base substitutions inside the *IGF2* exons of embryonic DNA",
          "Severe prenatal environmental stress can stably reshape the fetal epigenome and adult disease risk without mutating DNA",
          "Epigenetic marks formed during early pregnancy are always completely erased by mitotic division before birth",
          "Malnutrition directly induces maternal non-disjunction of chromosome 21 inside adult liver cells",
        ],
        answerIndex: 1,
        hints: [
          "Did prenatal famine change the nucleotide letters of *IGF2*, or the chemical tags regulating its expression?",
          "Notice that altered methylation was still measurable 60 years later after countless somatic mitoses.",
        ],
        explanation:
          "The Dutch Hunger Winter cohort provides landmark human evidence that prenatal environmental stressors (severe famine) alter DNA methylation patterns at metabolic/growth genes such as *IGF2*, persisting via mitotic maintenance into late adulthood and affecting health without altering DNA base sequences. A common misconception is confusing environmentally shifted methylation with permanent base mutations.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Epigenetic pharmacology (DNMT inhibitor)",
        question:
          "In a dividing lymphoma cell line, a tumour suppressor gene with zero base mutations is silenced by heavy promoter CpG methylation. What molecular outcome is predicted if these cells are treated with a **DNA methyltransferase (DNMT) inhibitor**?",
        options: [
          "Promoter cytosines are excised permanently from chromosomes, generating a lethal frameshift mutation",
          "Histone acetyl groups are stripped off lysine tails, compacting chromatin into tighter heterochromatin",
          "Newly replicated daughter strands fail to receive methyl tags, chromatin relaxes, and suppressor transcription resumes",
          "Cyclin B–CDK complexes lock the lymphoma cells permanently in Metaphase I of meiosis",
        ],
        answerIndex: 2,
        hints: [
          "What is the normal role of DNA methyltransferase after S-phase replication during somatic mitosis?",
          "If methyl tags are no longer copied onto newly made strands across divisions, what happens to promoter silencing?",
        ],
        explanation:
          "Inhibiting DNA methyltransferase prevents copying of cytosine methyl tags onto newly synthesized strands after DNA replication; over successive cell cycles, promoter methylation drops, chromatin opens into euchromatin, and transcription of the intact tumour suppressor gene resumes. Students sometimes confuse DNMT inhibitors with HDAC activators that would tighten heterochromatin instead.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "mutations-division-cancer",
        strategy: "Random orientation across BOTH parents",
        question:
          "A diploid plant has {{2n = 8}} chromosomes, and every homologous pair is heterozygous. Ignoring crossing over, how many genetically distinct chromosome combinations can form in a **fertilized zygote** through random orientation in both parents plus random fertilization?",
        options: [
          "256 combinations",
          "16 combinations",
          "32 combinations",
          "64 combinations",
        ],
        answerIndex: 0,
        hints: [
          "First find the haploid number {{n = 8 / 2 = 4}} and calculate distinct gamete combinations per parent ({{2^4}}).",
          "Multiply the possible pollen combinations by the possible ovule combinations ({{2^4 * 2^4}}).",
        ],
        explanation:
          "With {{2n = 8}}, each parent has {{n = 4}} homologous pairs, generating {{2^4 = 16}} distinct gamete combinations via Metaphase I random orientation. Combining an independent ovule and pollen grain yields {{16 * 16 = 256}} ({{2^8}}) possible zygote combinations. Choosing 16 counts only one parent's gametes, while choosing 32 mistakenly adds ({{16 + 16}}) instead of multiplying.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Comparative CpG methylation analysis",
        question:
          "Sequencing **50** CpG sites in the promoter of a detoxification gene shows **9** methylated cytosines in liver cells and **42** methylated cytosines in brain cells. Which statement correctly summarizes both percentages and transcriptional states?",
        options: [
          "Liver is 18% methylated with silenced transcription; brain is 84% methylated with active transcription",
          "Liver is 9% methylated with active transcription; brain is 42% methylated with silenced transcription",
          "Liver is 82% methylated with active transcription; brain is 16% methylated with silenced transcription",
          "Liver is 18% methylated with active transcription; brain is 84% methylated with silenced transcription",
        ],
        answerIndex: 3,
        hints: [
          "Convert counts out of 50 into percentages by multiplying each count by 2 ({{(9 / 50) * 100}} and {{(42 / 50) * 100}}).",
          "Recall whether HIGH promoter methylation turns a gene ON or OFF.",
        ],
        explanation:
          "In liver tissue, {{(9 / 50) * 100 = 18}}% of promoter CpG sites are methylated (low methylation → open chromatin → active transcription). In brain tissue, {{(42 / 50) * 100 = 84}}% are methylated (heavy methylation → heterochromatin → silenced transcription). Common errors include treating raw counts out of 50 as percentages (9% vs 42%) or reversing the silencing effect of DNA methylation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "mutations-division-cancer",
        strategy: "Clinical mitotic index & invasiveness",
        question:
          "Two skin biopsies are compared: Sample P has a **mitotic index of 0.04** with intact tissue boundaries, whereas Sample Q has a **mitotic index of 0.36** with cells breaching the basement membrane into local blood vessels. What is the strongest clinical conclusion?",
        options: [
          "Sample P is metastasizing rapidly because a lower mitotic index indicates faster S-phase synthesis",
          "Sample Q shows uncontrolled proliferation and tissue invasion typical of a malignant tumour risking metastasis",
          "Sample Q is an encapsulated benign mass because malignant cancer cells arrest permanently in interphase",
          "Sample Q represents normal meiotic division replacing worn-out diploid epidermal keratinocytes",
        ],
        answerIndex: 1,
        hints: [
          "Compare the ninefold jump in mitotic index (4% vs 36%) together with entry into blood vessels.",
          "What defines malignancy as distinct from benign hyperplasia?",
        ],
        explanation:
          "A dramatically elevated mitotic index (36% vs 4%) indicates loss of cell-cycle checkpoint control, and breaching tissue boundaries to enter blood vessels is the hallmark of a malignant tumour capable of seeding secondary tumours (metastasis). Students sometimes misread a low mitotic index as faster growth or forget that benign tumours remain encapsulated and non-invasive.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: D2.3 Water Potential & Cross-Topic Theme D Synthesis (20 MCQs)
  // answerIndex sequence: [0, 2, 1, 3, 2, 0, 3, 1, 0, 3, 2, 1, 3, 0, 2, 1, 3, 2, 0, 1]
  // ===========================================================================
  {
    id: "d1-d2-continuity-molecules-cells-m6",
    title: "MCQ Paper 6 · D2.3 Water Potential & Cross-Topic Theme D Synthesis",
    level: "HL",
    questions: [
      {
        id: "d1-d2-continuity-molecules-cells-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Osmotically active particle count",
        question:
          "Why does a `0.15 mol dm⁻³` **NaCl** solution have roughly **twice** the osmolarity (`~0.30 osmol dm⁻³`) of a `0.15 mol dm⁻³` **sucrose** solution?",
        options: [
          "Each NaCl unit dissociates into two osmotically active ions (Na⁺ and Cl⁻), whereas sucrose stays one molecule",
          "Sodium chloride has twice the molar mass of sucrose, pulling water twice as strongly across bilayers",
          "Sucrose diffuses freely through aquaporins, whereas sodium ions remain trapped inside cellulose walls",
          "Chloride ions hydrolyse water molecules into hydrogen gas, doubling hydrostatic pressure inside open beakers",
        ],
        answerIndex: 0,
        hints: [
          "Osmolarity counts total dissolved solute *particles* per litre—compare ionic NaCl with covalent sucrose in water.",
        ],
        explanation:
          "Osmolarity depends on total osmotically active solute particles per litre. Because ionic NaCl dissociates into two separate ions (Na⁺ and Cl⁻) in water whereas covalent sucrose remains one uncharged molecule, `0.15 mol dm⁻³` NaCl yields ~`0.30 osmol dm⁻³`. A common misconception is assuming equal molarities always produce equal osmolarities regardless of ionic dissociation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Controlled osmosis practical technique",
        question:
          "During a potato-cylinder osmolarity investigation, why must every cylinder be **blotted gently with paper towel** before measuring both its initial and final mass?",
        options: [
          "To squeeze vacuolar water out of parenchyma cells before immersion in sucrose solutions",
          "To abrade the cellulose cell wall so dissolved sucrose can enter the cytoplasm freely",
          "To remove adhering surface liquid that would distort mass readings and mask true osmotic change",
          "To heat the potato tissue uniformly so aquaporin channels open at identical temperatures",
        ],
        answerIndex: 2,
        hints: [
          "Think about the droplets of bathing sucrose solution clinging to the outside of a freshly removed wet cylinder.",
        ],
        explanation:
          "Gently blotting removes external surface droplets without crushing cells so the balance records genuine internal mass change due to osmotic water gain or loss. Pressing too hard (squeezing vacuolar sap out) or skipping blotting entirely introduces major systematic error in `%Δm` measurements.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Normalizing initial tissue mass",
        question:
          "When analysing potato cylinders soaked across a sucrose serial dilution, why do biologists plot **percentage change in mass (`%Δm`)** rather than raw change in mass (g)?",
        options: [
          "Because raw mass change cannot carry a negative sign when water leaves plant cells into hypertonic sucrose",
          "Because small unavoidable variations in starting cylinder mass are standardized for fair comparison",
          "Because multiplying by 100 converts molar sucrose concentration directly into pressure potential in kPa",
          "Because dividing by final mass automatically cancels random electronic balance uncertainty",
        ],
        answerIndex: 1,
        hints: [
          "Compare a 3.8 g potato strip gaining 0.38 g with a 1.9 g strip gaining 0.19 g.",
          "Remember also which mass belongs in the denominator of `%Δm`!",
        ],
        explanation:
          "Even when cut with a cork borer and ruler, cylinders have slightly different starting masses; expressing change as {{((m_f - m_i) / m_i) * 100}}% normalizes for initial mass so osmotic responses can be compared fairly across concentrations. Notice the distractor trap referencing 'dividing by final mass'—always divide by *initial* mass ({{m_i}}).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Mass gain %Δm and tonicity sign",
        question:
          "A blotted carrot cylinder with initial mass **4.50 g** is immersed in a sucrose solution for 60 minutes, reaching a final mass of **4.86 g**. What is its percentage change in mass, and how is the external solution classified?",
        options: [
          "+7.4%; the external sucrose solution was hypotonic to the carrot cells",
          "+8.0%; the external sucrose solution was hypertonic to the carrot cells",
          "−8.0%; the external sucrose solution was isotonic to the carrot cells",
          "+8.0%; the external sucrose solution was hypotonic to the carrot cells",
        ],
        answerIndex: 3,
        hints: [
          "Compute {{((4.86 - 4.50) / 4.50) * 100}} using initial mass (4.50 g) in the denominator.",
          "If the carrot tissue gained water and swelled, did the external bath have lower (hypotonic) or higher (hypertonic) solute concentration?",
        ],
        explanation:
          "Mass gained = {{4.86 - 4.50 = +0.36}} g, so {{%Δm = (0.36 / 4.50) * 100 = +8.0}}%. Net water uptake confirms the external solution had a lower solute concentration (higher water potential), making it hypotonic. Selecting +7.4% commits the classic mistake of dividing by final mass (4.86 g), while calling the bath hypertonic reverses tonicity definitions.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Rearranging Ψ = Ψ_s + Ψ_p for Ψ_p",
        question:
          "A turgid stomatal guard cell has a total water potential {{Ψ = -290}} kPa and a solute potential {{Ψ_s = -840}} kPa. What is its internal **pressure potential ({{Ψ_p}})**?",
        options: [
          "−550 kPa",
          "−1130 kPa",
          "+550 kPa",
          "+1130 kPa",
        ],
        answerIndex: 2,
        hints: [
          "Substitute both given numbers carefully into {{Ψ = Ψ_s + Ψ_p}}.",
          "Solve {{-290 = -840 + Ψ_p}} by adding 840 to both sides.",
        ],
        explanation:
          "Rearranging {{Ψ = Ψ_s + Ψ_p}} gives {{Ψ_p = Ψ - Ψ_s = -290 - (-840) = +550}} kPa. In a turgid cell, inward wall pressure is positive and raises total water potential closer to zero. Choosing −1130 kPa wrongly adds both negative values instead of subtracting {{Ψ_s}}, while −550 kPa flips the sign of wall turgor.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Rearranging Ψ = Ψ_s + Ψ_p for Ψ_s",
        question:
          "A root hair cell at equilibrium with moist soil has a total water potential {{Ψ = -180}} kPa and a turgor pressure potential {{Ψ_p = +340}} kPa. What is the cell's **solute potential ({{Ψ_s}})**?",
        options: [
          "−520 kPa",
          "−160 kPa",
          "+160 kPa",
          "+520 kPa",
        ],
        answerIndex: 0,
        hints: [
          "Remember that solute potential ({{Ψ_s}}) is ALWAYS zero or negative!",
          "Solve {{-180 = Ψ_s + 340}} by subtracting 340 from both sides.",
        ],
        explanation:
          "From {{Ψ = Ψ_s + Ψ_p}}, solving {{-180 = Ψ_s + 340}} yields {{Ψ_s = -180 - 340 = -520}} kPa. Positive values (+160 kPa or +520 kPa) violate the fundamental rule that dissolved solutes always make {{Ψ_s <= 0}}, while −160 kPa comes from taking the difference between 340 and 180 and wrongly keeping a negative sign (adding +340 onto −180 actually gives +160 kPa).",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "water-potential-osmosis",
        strategy: "Multi-cell Ψ gradient vs Ψ_s trap",
        question:
          "Three adjacent root parenchyma cells have the following components: **Cell 1** ({{Ψ_s = -500}} kPa, {{Ψ_p = +300}} kPa), **Cell 2** ({{Ψ_s = -750}} kPa, {{Ψ_p = +400}} kPa), and **Cell 3** ({{Ψ_s = -600}} kPa, {{Ψ_p = +100}} kPa). Along which sequence does **net passive water flow** occur?",
        options: [
          "Cell 3 → Cell 2 → Cell 1",
          "Cell 1 → Cell 2 and Cell 3 → Cell 2",
          "Cell 2 → Cell 3 → Cell 1",
          "Cell 1 → Cell 2 → Cell 3",
        ],
        answerIndex: 3,
        hints: [
          "Calculate TOTAL water potential ({{Ψ = Ψ_s + Ψ_p}}) for every cell—never predict flow from {{Ψ_s}} alone!",
          "Rank the three total {{Ψ}} values from highest (closest to 0) to lowest (most negative).",
        ],
        explanation:
          "Total water potentials are Cell 1 = {{-500 + 300 = -200}} kPa, Cell 2 = {{-750 + 400 = -350}} kPa, and Cell 3 = {{-600 + 100 = -500}} kPa. Because {{−200 > −350 > −500}}, water moves passively from Cell 1 → Cell 2 → Cell 3. A classic trap is looking only at solute potential (seeing Cell 2 has −750 kPa) and wrongly predicting flow into Cell 2 from both sides.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "water-potential-osmosis",
        strategy: "Halophyte osmotic adjustment in seawater",
        question:
          "Salt-marsh seawater has a water potential near **−2500 kPa** (−2.5 MPa). How do coastal **halophyte** plants (such as mangroves and glasswort) maintain passive net water uptake into their roots?",
        options: [
          "By pumping water molecules actively against the gradient using ATP-driven aquaporin pumps",
          "By actively concentrating solutes in root vacuoles so root water potential stays below −2500 kPa",
          "By raising root turgor pressure to +2500 kPa so wall pressure pulls seawater across the epidermis",
          "By maintaining root cell water potential near 0 kPa so dissolved salt diffuses rapidly out to sea",
        ],
        answerIndex: 1,
        hints: [
          "Can cells actively pump water directly, or must osmosis ALWAYS follow a water potential gradient?",
          "To keep water flowing passively from −2500 kPa seawater into root cells, how negative must root {{Ψ}} become?",
        ],
        explanation:
          "Because osmosis is strictly passive (aquaporins never pump water with ATP), halophytes actively pump ions into root vacuoles (and build up organic solutes in the cytoplasm) to make {{Ψ_s}} and total {{Ψ}} even more negative than −2500 kPa, preserving a downhill water potential gradient from seawater into the roots. Raising positive {{Ψ_p}} would instead push water *out* of the roots.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "water-potential-osmosis",
        strategy: "Plasmolysis threshold test (Ψ_p = 0)",
        question:
          "A turgid plant cell ({{Ψ_s = -600}} kPa, {{Ψ_p = +350}} kPa) is placed into an open beaker of sucrose solution with {{Ψ_s = -850}} kPa ({{Ψ_p = 0}} kPa). What happens to the cell as it approaches equilibrium?",
        options: [
          "Net water exits until {{Ψ_p}} falls to 0 kPa and the protoplast pulls away from the cell wall (plasmolysis)",
          "Net water exits until equilibrium is reached at {{Ψ_p = +250}} kPa, leaving the cell partially turgid",
          "Net water enters the cell because −850 has a greater numerical magnitude than −250 kPa",
          "Net water movement stops immediately once external open-beaker pressure rises to +350 kPa",
        ],
        answerIndex: 0,
        hints: [
          "Compute initial cell water potential ({{-600 + 350 = -250}} kPa) and compare with external {{Ψ = -850}} kPa.",
          "Even when {{Ψ_p}} drops all the way to 0 kPa (giving {{Ψ = -600}} kPa), is the cell yet in equilibrium with −850 kPa?",
        ],
        explanation:
          "Initial cell water potential (−250 kPa) is far higher than the open beaker (−850 kPa), so net water exits rapidly. Even once {{Ψ_p}} falls to 0 kPa (incipient plasmolysis at −600 kPa), {{−600 > −850}}, so water keeps leaving until the protoplast detaches from the wall (plasmolysis) and vacuole concentration rises to match −850 kPa. A common trap is solving {{-850 = -600 + Ψ_p}} and ignoring that {{Ψ_p}} cannot become negative inside a plasmolysing parenchyma cell.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Negative pressure potential arithmetic in xylem",
        question:
          "Inside a xylem vessel of a transpiring oak tree, dilute sap has a solute potential {{Ψ_s = -80}} kPa while transpirational pull generates a negative pressure potential {{Ψ_p = -1420}} kPa. What is the total water potential (**Ψ**) of the xylem sap?",
        options: [
          "−1340 kPa",
          "+1340 kPa",
          "+1500 kPa",
          "−1500 kPa",
        ],
        answerIndex: 3,
        hints: [
          "In xylem under tension, BOTH {{Ψ_s}} and {{Ψ_p}} are negative.",
          "Substitute into {{Ψ = Ψ_s + Ψ_p = -80 + (-1420)}}.",
        ],
        explanation:
          "Adding both negative components via {{Ψ = Ψ_s + Ψ_p}} gives {{-80 + (-1420) = -1500}} kPa (−1.50 MPa), creating a steep pull drawing water up from soil and roots. Choosing −1340 kPa mistakenly adds +80 or treats one component as positive as in a turgid leaf cell.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Reverse-transcribing mRNA to antisense DNA",
        question:
          "A mature mRNA coding segment reads `5'-AUG-CCG-UUC-UAA-3'`. Which **antisense (template) DNA strand** was transcribed by RNA polymerase to produce this mRNA?",
        options: [
          "`5'-ATG-CCG-TTC-TAA-3'`",
          "`3'-UAC-GGC-AAG-AUU-5'`",
          "`3'-TAC-GGC-AAG-ATT-5'`",
          "`5'-TAC-GGC-AAG-ATT-3'`",
        ],
        answerIndex: 2,
        hints: [
          "The antisense template runs antiparallel (`3'→5'`) to the `5'→3'` mRNA transcript.",
          "Pair every mRNA base with its DNA complement (`A→T`, `U→A`, `C→G`, `G→C`) and verify there are NO uracils (U) in DNA.",
        ],
        explanation:
          "RNA polymerase synthesizes `5'→3'` mRNA by reading an antiparallel `3'→5'` antisense DNA template. Pairing `5'-AUG-CCG-UUC-UAA-3'` with DNA complements (`A→T`, `U→A`, `C→G`, `G→C`) yields `3'-TAC-GGC-AAG-ATT-5'`. Writing `5'-ATG-CCG-TTC-TAA-3'` gives the sense (coding) strand instead, `3'-UAC-GGC-AAG-AUU-5'` illegally includes U in DNA, and `5'-TAC-GGC-AAG-ATT-3'` reverses strand polarity.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Deoxy-haemoglobin hydrophobic aggregation",
        question:
          "In people homozygous for the sickle-cell β-globin allele, why do red blood cells distort into rigid sickles most severely inside low-oxygen capillary beds?",
        options: [
          "Active organs produce hypotonic plasma that causes red blood cells to swell and rupture into crescents",
          "Oxygen unloading exposes hydrophobic valine patches on deoxy-haemoglobin, causing molecules to form rigid fibres",
          "Low oxygen triggers rapid somatic mutations converting glutamic acid codons into premature stop codons",
          "Deoxygenated capillaries activate mitotic spindles inside red blood cells, pulling membranes into crescents",
        ],
        answerIndex: 1,
        hints: [
          "Recall how replacing hydrophilic glutamic acid with hydrophobic valine alters β-globin's surface.",
          "Does mutant haemoglobin polymerize more strongly when oxygenated or deoxygenated?",
        ],
        explanation:
          "When oxygen is released in active capillary beds, conformational changes expose the abnormal hydrophobic valine patch at position 6 of mutant β-globin, causing deoxy-haemoglobin tetramers to stick together into rigid insoluble fibres that bend erythrocytes into capillary-blocking sickles. Students sometimes misattribute sickling to osmotic lysis or live somatic mutation.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "mutations-division-cancer",
        strategy: "Ploidy + arrangement phase diagnosis",
        question:
          "A dividing cell from a diploid organism ({{2n = 14}}) is viewed under a microscope: exactly **7** chromosomes—each still composed of **2 sister chromatids**—are aligned singly along the cell equator. Which nuclear division stage is shown?",
        options: [
          "Metaphase of mitosis",
          "Metaphase I of meiosis",
          "Anaphase II of meiosis",
          "Metaphase II of meiosis",
        ],
        answerIndex: 3,
        hints: [
          "Compare the chromosome count observed (7) with the species' diploid count (14): is this cell currently diploid (2n) or haploid (n)?",
          "Chromosomes lined up singly at the equator with sister chromatids still joined point to which metaphase?",
        ],
        explanation:
          "Having 7 chromosomes when {{2n = 14}} proves the cell is already haploid (n = 7), ruling out both mitotic metaphase (14 chromosomes singly) and Metaphase I (7 homologous bivalents = 14 chromosomes). Because sister chromatids are still joined and aligned singly on the equator rather than separating to poles, the stage is Metaphase II of meiosis.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "RNA polymerase vs DNA polymerase III",
        question:
          "How does **RNA polymerase** during transcription differ fundamentally from **DNA polymerase III** during DNA replication?",
        options: [
          "RNA polymerase starts directly at a promoter using rNTPs without a primer; DNA Pol III needs a primer and uses dNTPs",
          "RNA polymerase synthesizes strands in the 3'→5' direction; DNA Pol III synthesizes strictly in the 5'→3' direction",
          "RNA polymerase copies both strands of every gene simultaneously; DNA Pol III copies only the antisense strand",
          "RNA polymerase requires helicase and DNA ligase to seal RNA Okazaki fragments; DNA Pol III works alone",
        ],
        answerIndex: 0,
        hints: [
          "Compare primer requirements and nucleotide substrates (rNTPs vs dNTPs) between transcription and replication.",
          "Remember that BOTH polymerases strictly extend new chains in the 5'→3' direction!",
        ],
        explanation:
          "Both RNA polymerase and DNA polymerase III synthesize nucleic acids strictly 5'→3', but RNA polymerase binds a promoter and initiates RNA synthesis from scratch using ribonucleoside triphosphates (rNTPs) without needing an RNA primer, whereas DNA polymerase III requires a pre-existing 3'-OH primer and uses deoxyribonucleoside triphosphates (dNTPs). Claiming RNA polymerase runs 3'→5' is a frequent exam trap.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Coordinated chromatin activation switch",
        question:
          "In a quiescent stem cell, a tissue-specific gene lies tightly coiled around unacetylated histones with heavily methylated promoter cytosines. Which coordinated epigenetic shift activates this gene during differentiation?",
        options: [
          "Further promoter cytosine methylation plus histone deacetylation exposes positive lysines that recruit RNA polymerase",
          "Proteasomes digest the methylated promoter DNA while spliceosomes translate histones directly into enzymes",
          "Promoter CpG demethylation coupled with histone tail acetylation relaxes nucleosomes into open euchromatin",
          "Substitution of promoter cytosines with thymine blocks repressors while compacting DNA into heterochromatin",
        ],
        answerIndex: 2,
        hints: [
          "What must happen to silencing methyl tags on CpG islands AND to positive charges on histone lysine tails to open chromatin?",
          "Match open, transcriptionally active chromatin with euchromatin.",
        ],
        explanation:
          "Switching a silenced locus ON requires reversing both repressive features: removing methyl groups from promoter CpG cytosines and acetylating positively charged histone lysine tails weakens electrostatic attraction to negatively charged DNA, opening heterochromatin into accessible euchromatin for transcription factors and RNA polymerase. Replacing cytosines with thymine would be a permanent genetic mutation, not epigenetics.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "mutations-division-cancer",
        strategy: "Conserved genes vs non-coding divergence",
        question:
          "Comparing vertebrate and insect genomes reveals extreme sequence stability across **rRNA genes** and developmental ***HOX* genes**, contrasted with rapid base divergence across non-coding intergenic spacers. What evolutionary mechanism explains this difference?",
        options: [
          "DNA polymerase III restricts 3'→5' proofreading strictly to rRNA and *HOX* genes while ignoring spacers",
          "Purifying selection eliminates harmful mutations in vital rRNA and *HOX* genes, whereas neutral spacer mutations persist",
          "Ionizing radiation and chemical mutagens cannot physically damage chromatin containing developmental *HOX* loci",
          "Intergenic spacers undergo mitotic crossing over every cycle, whereas *HOX* genes bypass S-phase replication",
        ],
        answerIndex: 1,
        hints: [
          "Which mutations are more likely to be passed on for millions of years: those that damage a vital gene product, or those in a spacer with no known job?",
          "Recall how purifying selection preserves essential conserved genes such as histones, rRNA, and *HOX*.",
        ],
        explanation:
          "Mutations arise randomly across the entire genome, but changes in indispensable sequences like rRNA and *HOX* genes almost always disrupt translation or embryonic body patterning and are removed by purifying selection; neutral mutations in non-coding spacers rarely impair fitness and therefore accumulate over time. The IB guide also gives a second hypothesis, that conserved sequences mutate at a slower rate, but proofreading is not reserved for vital genes and no gene is immune to mutagens.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "water-potential-osmosis",
        strategy: "Linear x-intercept interpolation for osmolarity",
        question:
          "In a beetroot osmolarity assay, cylinders soaked in `0.15 mol dm⁻³` sucrose gain **+12.0%** mass, whereas cylinders soaked in `0.45 mol dm⁻³` sucrose lose **−6.0%** mass. Assuming linearity between these points, what is the tissue's estimated **isotonic sucrose concentration**?",
        options: [
          "`0.30 mol dm⁻³`",
          "`0.25 mol dm⁻³`",
          "`0.40 mol dm⁻³`",
          "`0.35 mol dm⁻³`",
        ],
        answerIndex: 3,
        hints: [
          "Find the rate of change (gradient): {{(-6.0 - 12.0) / (0.45 - 0.15) = -18.0 / 0.30 = -60}} % per mol dm⁻³.",
          "Calculate how far concentration must rise above `0.15 mol dm⁻³` for `%Δm` to drop from `+12.0%` down to `0%`.",
        ],
        explanation:
          "The linear gradient is {{(-6.0 - 12.0) / (0.45 - 0.15) = -60}} % per mol dm⁻³. Dropping by 12.0% from `0.15 mol dm⁻³` to the 0% x-intercept requires {{12.0 / 60 = 0.20}} mol dm⁻³, giving {{0.15 + 0.20 = 0.35}} mol dm⁻³. Choosing `0.30 mol dm⁻³` falls into the midpoint trap ({{(0.15 + 0.45) / 2}}), which ignores that `+12.0%` is twice as far from zero as `−6.0%`.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "dna-replication-protein-synthesis",
        strategy: "Polypeptide length → minimum mRNA bases",
        question:
          "A newly translated polypeptide consists of **180** amino acids (prior to any post-translational cleavage). What is the **minimum number of nucleotides** required in the mature mRNA coding region, including both the `AUG` start codon and one terminal stop codon?",
        options: [
          "540 nucleotides",
          "537 nucleotides",
          "543 nucleotides",
          "60 nucleotides",
        ],
        answerIndex: 2,
        hints: [
          "Count how many total triplets are needed: 180 amino-acid coding codons PLUS 1 terminal stop codon.",
          "Multiply the total number of codons (181) by 3 nucleotides per codon.",
        ],
        explanation:
          "Each of the 180 amino acids requires one 3-base codon (including `AUG` for the initial Met), and termination requires 1 additional stop codon that adds no amino acid: {{(180 + 1) * 3 = 181 * 3 = 543}} nucleotides. Selecting 540 forgets the non-coding terminal stop codon, while 537 subtracts a codon instead of adding one.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "mutations-division-cancer",
        strategy: "Spindle checkpoint pharmacology",
        question:
          "An anticancer drug inhibits the shortening and disassembly of **spindle microtubules** inside rapidly proliferating tumour cells. At which cell-cycle transition will treated cells arrest?",
        options: [
          "The M (spindle) checkpoint between Metaphase and Anaphase, blocking sister chromatid separation",
          "The G₁/S checkpoint prior to S phase, preventing helicase from unwinding double-stranded DNA",
          "Telophase after nuclear envelopes reform, preventing Golgi vesicles from building an animal cell plate",
          "Prophase I of meiosis, halting crossing over between non-sister chromatids inside tumour cells",
        ],
        answerIndex: 0,
        hints: [
          "At which mitotic phase do shortening spindle microtubules pull sister chromatids apart?",
          "Recall the three major checkpoints in the HL guide: G₁/S, G₂/M, and M (spindle).",
        ],
        explanation:
          "Spindle microtubules align chromosomes at Metaphase and shorten to pull sister chromatids apart in Anaphase; disrupting microtubule dynamics halts dividing tumour cells at the M (spindle) checkpoint before Anaphase separation. Students sometimes wrongly associate spindle drugs with S-phase replication (G₁/S) or attribute a plant cell plate to animal tumour cells.",
      },
      {
        id: "d1-d2-continuity-molecules-cells-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "gene-expression-epigenetics-hl",
        strategy: "Genetic mutation vs reversible epigenetic silencing",
        question:
          "Two cancer patients both lack a functional tumour suppressor protein: Patient X carries a **nonsense mutation** in exon 2, whereas Patient Y carries an intact coding sequence silenced by **promoter CpG hypermethylation**. Why can an epigenetic inhibitor drug potentially restore functional protein in Patient Y but **not** in Patient X?",
        options: [
          "Epigenetic drugs deploy Cas9 endonuclease to excise premature stop codons only when promoters lack methyl tags",
          "Epigenetic marks are reversible without altering DNA sequence, so relaxing chromatin restores Patient Y's intact gene, whereas Patient X's stop codon remains in DNA",
          "Promoter hypermethylation occurs strictly inside somatic tissues, whereas nonsense mutations occur solely inside germ-line gametes",
          "Histone acetylation chemically repairs base substitutions in Patient Y while halting ribosomal translation in Patient X",
        ],
        answerIndex: 1,
        hints: [
          "Compare the underlying DNA base sequence of the tumour suppressor gene in Patient X versus Patient Y.",
          "If a drug opens chromatin and boosts transcription in Patient X, what defective mRNA will still be translated?",
        ],
        explanation:
          "Because Patient Y's gene still contains an intact nucleotide sequence masked only by reversible epigenetic tags, reversing methylation or boosting histone acetylation restores full-length protein synthesis. In Patient X, however, opening chromatin merely transcribes more mRNA carrying the permanent exon-2 premature stop codon, still yielding a truncated non-functional protein. Confusing reversible chromatin switching with covalent DNA sequence repair is a key conceptual trap.",
      },
    ],
  },
];
