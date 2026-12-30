export interface Asset {
  id: string;
  name: string;
  target: string;
  focus: string;
  description: string;
  stage: "Preclinical" | "IND Filing" | "IND Approved" | "Phase 1" | "Phase 3";
  type: "Antibody-Drug Conjugate" | "Small Molecule" | "Biologic" | "Antibody";
}

export const assets: Asset[] = [
  {
    id: "dll3-adc",
    name: "DLL3 ADC",
    target: "DLL3",
    focus: "Oncology",
    stage: "IND Filing",
    type: "Antibody-Drug Conjugate",
    description: `Best-in-Class Potential for SCLC & NET:
High affinity, selectivity, and internalization for superior tumor targeting.
Next-Gen Molecular Design:
Novel TOPO-1 inhibitor payload, stable cysteine conjugation, and hydrophilic cleavable linker for enhanced efficacy & safety.
Strong Preclinical Data:
Superior anti-tumor activity vs. ROVA-T, FZ-AD005, and other DLL3-ADCs, with a favorable safety profile.
Development Stage:
IND Filing submitted, and Phase I study is expected in 2025Q1.
Large Market Opportunity:
Addressing a $16.3B+ growing market with high unmet need in SCLC and neuroendocrine tumors (NET).`,
  },
  // {
  // 	id: "kif18a-inhibitor",
  // 	name: "KIF18A Inhibitor",
  // 	focus: "Oncology",
  // 	stage: "Phase 1",
  // 	type: "Small Molecule",
  // 	description: `Best-in-Class Potential:
  // Highly potent KIF18A inhibitor targeting CIN+ solid tumors, with strong efficacy and safety.
  // Oral, Once-Daily Convenience:
  // A small molecule inhibitor with a favorable PK profile and broad combinability with PARP inhibitors.
  // First-in-Human Study Underway:
  // IND approved (FDA), Phase 1 ongoing globally, first patient dosed in January 2025.
  // Strong Preclinical Data:
  // Outperforms AMG650 in tumor inhibition, selectivity, and safety, with no accumulation in repeat dosing.
  // Large Market Potential:
  // Addressing high unmet needs in CIN+ tumors, TNBC, and ovarian cancers.`,
  // },
  // {
  // 	id: "b7h3xpsma-adc",
  // 	name: "B7H3xPSMA ADC",
  // 	focus: "Oncology",
  // 	stage: "IND Filing",
  // 	type: "Antibody-Drug Conjugate",
  // 	description: `First-in-Class BsADC for mCRPC:
  // Targets B7-H3 & PSMA to maximize tumor coverage and overcome heterogeneous expression. TOPO-1 inhibitor payload.
  // Addresses High Unmet Need:
  // Designed for metastatic castration-resistant prostate cancer (mCRPC) after prior therapy failure.
  // Superior to Single-Target ADCs:
  // Outperforms PSMA and B7-H3 ADCs in tumor binding, internalization, and bystander effect.
  // Broad Potential in Solid Tumors:
  // Therapeutic relevance in SCLC, NSCLC, HNSCC, and esophageal cancers.
  // Development Stage:
  // IND-enabling studies; IND filing in October 2025.`,
  // },
  // {
  // 	id: "egfrxher2-adc",
  // 	name: "EGFRxHER2 ADC",
  // 	focus: "Oncology",
  // 	stage: "IND Filing",
  // 	type: "Antibody-Drug Conjugate",
  // 	description: `Best-in-Class Potential BsADC:
  // Targets EGFR & HER2 for enhanced tumor inhibition and overcomes resistance seen in HER2-low cancers.
  // Optimized ADC Design:
  // Stable cleavable linker, potent TOPO-1 payload, and strong bystander effect improve efficacy and safety.
  // Broad Solid Tumor Applications:
  // Urothelial, gastric, colorectal, lung, ovarian, breast, and head & neck cancers.
  // Outperforms Standard ADCs:
  // More potent than Enhertu (DS-8201) with better tumor cell binding, internalization, and bystander killing.
  // Development Stage:
  // IND-enabling studies; IND filing in October 2025.`,
  // },
  {
    id: "fra-biparatopic-adc",
    name: "FRα Biparatopic ADC",
    target: "FRα",
    focus: "Oncology",
    stage: "IND Filing",
    type: "Antibody-Drug Conjugate",
    description: `Best-in-Class Potential Biparatopic ADC:
Targets FRα+ tumors, overcoming resistance in low & medium expressors.
Biparatopic ADC Advantage:
Dual-epitope binding enhances internalization and tumor targeting vs. conventional FRα ADCs.
Stronger Than ELAHERE (IMGN853):
Improved tumor cell binding, internalization, and broader efficacy across ovarian, endometrial, breast, and lung cancers.
Superior Payload & Stability:
Potent TOPO-1 inhibitor, stable linker, and strong bystander effect for maximum impact.
Development Stage:
IND-enabling studies; IND filing in November 2025.`,
  },
  // {
  // 	id: "pd1-agonist-mab",
  // 	name: "PD-1 Agonist mAb",
  // 	focus: "Immunology",
  // 	stage: "Phase 1",
  // 	type: "Antibody",
  // 	description: `Best-in-Class Potential Antibody:
  // Highly potent PD-1 agonist antibody designed to inhibit and deplete pathogenic T cells in autoimmune diseases.
  // Multi-Mechanism of Action:
  // Selective depletion of PD-1^high^ T cells + functional agonism of PD-1+ pathogenic T cells.
  // Early Human Validation:
  // Phase 1 in progress (Global); favorable safety, tolerability, and full PD-1^high^ cell engagement confirmed.
  // Broad Indication Potential:
  // RA, SLE, UC, pSS, AD—multiple autoimmune diseases with large unmet needs.
  // Robust Preclinical Data:
  // Efficacy in RA, SLE, UC, pSS mouse models with no Treg depletion or serious toxicity.`,
  // },
  {
    id: "b7h3-adc",
    name: "B7-H3 ADC",
    target: "B7-H3",
    focus: "Oncology",
    stage: "Phase 1",
    type: "Antibody-Drug Conjugate",
    description: `Promising Clinical Efficacy:
50% ORR in SCLC, including 1 CR; 10/24 patients with >30% tumor shrinkage; PRs observed at 4 & 6 mg/kg dose groups.

Favorable Safety Profile:
Most treatment-related adverse events (TRAE) were Grade 1 or 2, per CTCAE v5.0; No unexpected toxicities observed.

Best-in-Class Potential:
B7-H3 overexpressed in multiple solid tumors (SCLC, NSCLC, prostate, HNSCC, esophagus, sarcoma).

Differentiated Design:
Site-specific conjugation (DAR 6), Fc-silenced, potent TOPO-1 inhibitor (JS-1), bystander effect linker.

Next-Gen Molecular Design:
Novel TOPO-1 inhibitor payload (JS-1) with higher potency than DXd. Linker is connected to the free sulfhydryls of reduced interchain disulfide bonds.

Preclinical Advantages:
Outperforms DS-7300a in vitro & in vivo (LUAD, LUSC, EC). Strong dose-dependent tumor regression across CDX models.`,
  },
  {
    id: "kat6-inhibitor",
    name: "KAT6 Inhibitor",
    target: "KAT6A / KAT6B",
    focus: "Oncology",
    stage: "Phase 1",
    type: "Small Molecule",
    description: `Best-in-Class Potential Inhibitor:
Highly selective oral KAT6A/6B inhibitor with superior preclinical anti-tumor activity and broader therapeutic window compared with Pfizer's PF-07248144.
Superior Selectivity & Potency:
Stronger inhibitory activity, longer target residence time, and excellent selectivity profile with no meaningful off-target activity across 44 safety targets and 400 kinases.
Rapid Clinical Development Timeline:
FDA IND cleared in April 2026 and China IND approved in May 2026, with Phase 1 monotherapy and combination studies initiating in 2026.
Clear Differentiation:
Potential to overcome endocrine and fulvestrant resistance in HR+/HER2− breast cancer with strong rationale for combination use with SERDs and CDK4/6 inhibitors.
Large Market Opportunity:
Targets the rapidly growing HR+/HER2− metastatic breast cancer market, including patients progressing after endocrine therapy and CDK4/6 inhibitors, representing a significant unmet need in precision oncology.`,
  },
  {
    id: "egfr-adc",
    name: "EGFR-ADC",
    target: "EGFR",
    focus: "Oncology",
    stage: "Phase 3",
    type: "Antibody-Drug Conjugate",
    description: `Best-in-Class Opportunity:
EGFR widely expressed in NSCLC and multiple solid tumors (EGFRwt, EGFRmut, ESCC, NPC, breast, SCLC).
Differentiated Design:
Optimized DAR4 ADC with potent topoisomerase I inhibitor payload; favorable PK and therapeutic index.
Favorable Safety Profile:
No ≥G3 ILD events; lower stomatitis, hematologic AEs vs competitor ADCs (Dato-Dxd, BL-B01D1).
Next-Gen Clinical Profile:
Superior efficacy vs other EGFR ADCs; ORR >55% in EGFRwt NSCLC with 100% DCR; durable responses across tumors.
Regulatory Momentum:
3 FDA Fast Track & 1 Breakthrough (CDE) designation; FDA-endorsed accelerated approval in NSCLC (2L EGFRwt, 3L EGFRmut).
Promising Clinical Development:
Two pivotal global MRCTs starting Q4 2025; >1000 patients enrolled; launch expected 2027 (China) / 2028 (US/EU).`,
  },
];
