import type { Asset } from "./assets";

// Records taken off the site. Nothing that ships to browsers imports this file.
// To publish one again, move its record back into the list in ./assets.ts.
export const hiddenAssets: Asset[] = [
  {
    id: "her2-biparatopic-adc",
    hidden: true,
    name: "HER2 Biparatopic ADC",
    target: "HER2",
    focus: "Oncology",
    stage: "Phase 3",
    type: "Antibody-Drug Conjugate",
    description: `Next-Generation HER2 ADC:
Biparatopic design for enhanced binding, internalization, and bystander effect.
Proven Stability & Potency:
Utilizes the same TOPO-1 inhibitor DXd payload as Enhertu, but with superior serum stability.
Strong Preclinical & Clinical Data:
Demonstrates efficacy even in trastuzumab-insensitive tumors with lower free payload exposure vs. T-DXd.
Phase 3 Clinical Trials Ongoing Globally:
2L+ HER2 low breast cancer, 2L+ HER2-positive breast cancer, Platinum-resistant ovarian cancer (PROC)
Expansive Development Pipeline:
Targeting HER2-positive & HER2-low breast, gastric, ovarian, and other solid tumors.`,
  },
  {
    id: "cyp11b2-inhibitor",
    hidden: true,
    name: "CYP11B2 Inhibitor",
    target: "CYP11B2",
    focus: "Cardiovascular",
    stage: "IND Filing",
    type: "Small Molecule",
    description: `Best-in-Class Potential Inhibitor:
Highly potent and selective CYP11B2 inhibitor with superior efficacy and safety over Baxdrostat in resistant hypertension.
Superior Selectivity Profile:
16x more potent CYP11B2 inhibition and ~2.5x selectivity over CYP11B1 compared to Baxdrostat.
Favorable PK & Safety:
Excellent oral exposure, long half-life, and no off-target effects or hERG liability in preclinical studies.
Rapid IND Timeline:
FDA and NMPA IND filing planned for Q4 2025, with Phase 1 expected to begin in early 2026.
Clear Differentiation:
Targets aldosterone synthesis upstream vs mineralocorticoid receptor blockade, offering fewer hormonal side effects.
Large Market Opportunity:
Addresses a $51.6B antihypertensive market with ~10M rHTN patients globally.`,
  },
  {
    id: "enpp1-inhibitor",
    hidden: true,
    name: "ENPP1 Inhibitor",
    target: "ENPP1",
    focus: "Cardiovascular",
    stage: "IND Approved",
    type: "Small Molecule",
    description: `First-in-Class Inhibitor:
Novel ENPP1 inhibitor that enhances cardiac repair post-MI through purinergic signaling modulation.
Strong Preclinical Efficacy:
Significant improvements in EF, LVFS, and NT-proBNP in MI-induced heart failure models (rat/mouse).
High Selectivity & Safety:
Clean safety profile in >250 pharmacology targets, no CNS/cardiovascular toxicities observed.
IND-Ready in 2024:
IND submission Q4 2024, supported by robust preclinical pharmacology and GLP tox studies.
Cardiac Tissue Repair Mechanism:
Differentiated approach vs. neurohormonal antagonists—targets cardiac fibrosis and scar remodeling.
Large Market Opportunity >$24.9B HF Market:
Targets underserved post-MI HF population with high unmet need and poor survival outcomes.`,
  },
  {
    id: "atm-inhibitor",
    hidden: true,
    name: "ATM Inhibitor",
    target: "ATM",
    focus: "Oncology",
    stage: "Phase 1",
    type: "Small Molecule",
    description: `First-in-Class Opportunity:
Oral, potent, and selective ATM kinase inhibitor (IC₅₀ = 0.42 nM) with >1,000-fold selectivity over other PIKK family members.
Synergistic Radiosensitizer & Chemosensitizer:
Enhances efficacy of (1) Radiotherapy in NSCLC, glioma, and colon models;
(2) Chemotherapy (irinotecan) and PARP inhibitors; (3) EGFR-ADC (SYS6010) in NSCLC xenograft.
Robust PK, Safety & ADME:
Favorable oral bioavailability and brain penetration; No hERG liability (IC₅₀ = 2.86 µM); Clean safety in rats and dogs (MTD ≥60–100 mg/kg); No abnormal CNS, cardiovascular, or respiratory findings.
Development Status:
Ongoing Phase 1 clinical studies in multiple regions globally.
Strategic Fit:
Strategic Fit for DDR, Radiotherapy, ADC & Solid Tumor Developers.`,
  },
];
