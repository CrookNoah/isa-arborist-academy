import type { DomainId } from '../types'

export interface CheatSheetTable {
  heading: string
  columns: string[]
  rows: string[][]
}

export interface CheatSheetFormula {
  label: string
  equation: string
  workedExample: string
}

export interface CheatSheetTrap {
  trap: string
  rule: string
}

export interface CheatSheet {
  id: string
  code: string
  title: string
  shortTitle: string
  standardsBadge: string
  domainId: DomainId
  summary: string
  keyMetrics: { label: string; value: string }[]
  tables: CheatSheetTable[]
  formulas?: CheatSheetFormula[]
  examTraps: CheatSheetTrap[]
  drillPrompt: string
}

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'codit-walls',
    code: 'REF-01',
    title: 'CODIT Walls 1–4 & Wound Compartmentalization',
    shortTitle: 'CODIT Walls 1–4',
    standardsBadge: 'Study Guide Ch. 1 & Ch. 8 · ANSI A300 Clause 5',
    domainId: 'tree-biology',
    summary:
      'Dr. Alex Shigo’s Compartmentalization of Decay in Trees (CODIT) model explains why trees wall off decay rather than "healing" damaged wood cells. Know the 3 pre-wound Reaction Zone walls vs. the post-wound Barrier Zone.',
    keyMetrics: [
      { label: 'Weakest Wall', value: 'Wall 1 (Vertical)' },
      { label: 'Strongest Pre-Wound', value: 'Wall 3 (Lateral)' },
      { label: 'Strongest Overall', value: 'Wall 4 (Barrier)' },
      { label: 'Ring Shake Plane', value: 'Wall 4 Shear Seam' },
    ],
    tables: [
      {
        heading: 'The 4 CODIT Walls — Anatomy, Direction & Strength Rank',
        columns: ['Wall', 'Zone & Timing', 'Direction Blocked', 'Anatomical Mechanism', 'Strength & Exam Cue'],
        rows: [
          [
            'Wall 1',
            'Reaction Zone (pre-wound)',
            'Vertical (axial up/down)',
            'Plugs xylem vessels/tracheids with tyloses, gums, resins & suberin',
            'WEAKEST wall — decay spreads fastest vertically along conductive vessels (especially Red Oaks with sparse tyloses).',
          ],
          [
            'Wall 2',
            'Reaction Zone (pre-wound)',
            'Inward (radial toward pith)',
            'Dense, thick-walled latewood cells at annual growth-ring boundaries',
            '2nd weakest — continuous ring barrier except where pierced by radial rays.',
          ],
          [
            'Wall 3',
            'Reaction Zone (pre-wound)',
            'Lateral (tangential side-to-side)',
            'Phenolic-rich radial ray parenchyma sheets forming pie-wedge stops',
            'STRONGEST pre-existing wall — limits decay to narrow radial wedges inside old wood.',
          ],
          [
            'Wall 4',
            'Barrier Zone (POST-wound)',
            'Outward (into new sapwood)',
            'Specialized suberin/phenol-rich layer laid down by surviving vascular cambium',
            'STRONGEST chemically (protects all future wood), but structurally weak mechanically → circumferential Ring Shake & frost cracks.',
          ],
        ],
      },
      {
        heading: 'Branch Protection Zone (BPZ), Callus & Woundwood',
        columns: ['Structure', 'Location & Role', 'Pruning Rule'],
        rows: [
          [
            'Branch Protection Zone (BPZ)',
            'Cone-shaped antimicrobial phenolic zone inside a subordinate branch collar',
            'Cut JUST OUTSIDE the BBR and branch collar; flush cuts breach the BPZ and invite trunk decay.',
          ],
          [
            'Callus vs. Woundwood',
            'Callus = initial unlignified parenchyma mass; Woundwood = lignified structural ribs rolling over wound',
            'Circular "donut" woundwood = proper cut. Never paint/tar wounds (traps moisture, impairs callus) or carve woundwood rolls.',
          ],
          [
            'Palms (Monocots)',
            'Scattered closed vascular bundles; ZERO vascular cambium, ZERO secondary growth',
            'NO CODIT wall closure! Climbing gaff/spike wounds on live palms are permanent decay entry points.',
          ],
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Saying trees "heal" pruning wounds or applying asphalt/tar wound dressing to seal out fungi.',
        rule: 'Trees compartmentalize—they never regenerate dead xylem. Wound dressings do NOT stop decay (only thin shellac/latex paint is used immediately on fresh Oak cuts in active Oak Wilt zones to block nitidulid beetles).',
      },
      {
        trap: 'Confusing Wall 3 and Wall 4 as "strongest".',
        rule: 'Wall 3 is the strongest PRE-EXISTING (Reaction Zone) wall; Wall 4 is the strongest OVERALL wall chemically, formed AFTER wounding by the cambium.',
      },
    ],
    drillPrompt:
      'Quiz me with 3 tricky ISA exam scenarios testing CODIT Walls 1–4, Ring Shake, tyloses in White vs. Red Oaks, and the Branch Protection Zone.',
  },
  {
    id: 'ansi-z133-2026',
    code: 'REF-02',
    title: 'ANSI Z133-2026 Safety, 4 Electrical Levels, MADs & MBS',
    shortTitle: 'ANSI Z133-2026 Safety',
    standardsBadge: 'ANSI Z133-2026 (Eff. May 27, 2026) · OSHA 1910.269',
    domainId: 'safe-work-practices',
    summary:
      'Safe Work Practices is the #1 weighted ISA exam domain (15% / 30 Qs). ANSI Z133-2026 (effective May 27, 2026) replaces legacy "incidental line clearance" with 4 formal Electrical Qualification Levels (L1–L4).',
    keyMetrics: [
      { label: 'L1 / L2 MAD (≤ 50 kV)', value: '10 ft 0 in' },
      { label: 'Over 50 kV Adder', value: '+4 in / 10 kV' },
      { label: 'Climb Line MBS', value: '≥ 5,400 lb' },
      { label: 'Carabiner MBS', value: '≥ 5,000 lb' },
    ],
    tables: [
      {
        heading: 'ANSI Z133-2026 — 4 Electrical Qualification Levels (Effective May 27, 2026)',
        columns: ['Level', 'Classification', 'Training & Supervision', 'Permitted Electrical Clearance'],
        rows: [
          [
            'Level 1 (L1)',
            'Unqualified Arborist',
            'General tree care worker without specialized electrical qualification',
            'Strict ≥ 10 ft 0 in MAD (≤ 50 kV) + 4 in per 10 kV above 50 kV; includes all tools, ropes & cut limbs.',
          ],
          [
            'Level 2 (L2)',
            'Electrical Hazard Awareness',
            'Documented training in electrical hazard recognition, voltage identification & emergency response (EHAP)',
            'Maintains ≥ 10 ft 0 in MAD (≤ 50 kV); recognizes & avoids electrical hazards but does NOT enter utility MADs.',
          ],
          [
            'Level 3 (L3)',
            'Qualified Line-Clearance Trainee',
            'Enrolled in documented line-clearance qualification; MUST work under direct supervision of an L4',
            'May work inside 10 ft down to voltage-specific qualified MADs ONLY under direct L4 supervision.',
          ],
          [
            'Level 4 (L4)',
            'Qualified Line-Clearance Arborist',
            'Full documented utility electrical qualification, dielectric tools & OSHA 1910.269 compliance',
            'Permitted voltage-specific reduced MADs (e.g., 2 ft 3 in [0.69 m] for 5.1–15.0 kV at sea level).',
          ],
        ],
      },
      {
        heading: 'Non-Negotiable ANSI Z133 Hardware, Climbing & Felling Numbers',
        columns: ['Standard Requirement', 'Exact Specification', 'Critical Field / Exam Rule'],
        rows: [
          [
            'Climbing Line & Lanyard',
            '≥ 5,400 lb (24.02 kN) MBS; ≥ 1/2 in (12.7 mm) or ≥ 11 mm w/ Z133 exception',
            'Max ≤ 7% elongation at 540 lb; never use climbing lines for rigging.',
          ],
          [
            'Carabiners & Snaps',
            '≥ 5,000 lb (22.24 kN) major-axis MBS',
            'MUST be self-closing & self-double-locking (≥ 2 consecutive deliberate actions). No screw-gates; never side- or tri-load.',
          ],
          [
            'Chainsaw Aloft & Ground PPE',
            '2 points of attachment aloft; chaps/pants + helmet + Z87.1 eyes + hearing on ground',
            'Mesh face shield alone does NOT replace Z87.1 safety glasses. Never drop-start a chainsaw.',
          ],
          [
            'Directional Felling Geometry',
            'Drop zone ≥ 2× tree height; Open-face notch 70°–90° (≤ 1/3 DBH)',
            'Hinge = 80% DBH width × 5–10% DBH thickness; clear 45° rear escape path before starting back cut.',
          ],
          [
            'Aerial Rescue & Step/Touch Potential',
            'Trained rescuer + gear on site for aloft work; inspect for power first',
            'STOP & verify zero electrical contact before touching tree, climber, or truck. Shuffle/hop with BOTH FEET TOGETHER to escape energized ground.',
          ],
        ],
      },
    ],
    formulas: [
      {
        label: 'Non-Qualified MAD Over 50 kV',
        equation: 'MAD (ft) = 10 ft + [(kV − 50) ÷ 10] × 4 in (round fractions of 10 kV UP)',
        workedExample:
          '230 kV transmission line: (230 − 50) ÷ 10 = 18 increments × 4 in = 72 in (6 ft) → 10 ft + 6 ft = 16 ft 0 in minimum clearance.',
      },
    ],
    examTraps: [
      {
        trap: 'Assuming an ISA Certified Arborist credential qualifies you to work inside 10 ft of a 12 kV distribution line.',
        rule: 'ISA certification does NOT confer electrical qualification. Under ANSI Z133-2026, only documented L4 (or directly supervised L3) line-clearance arborists may work inside 10 ft.',
      },
      {
        trap: 'Wearing a climbing saddle, lanyard, or gauntlet gloves while feeding a brush chipper.',
        rule: 'ANSI Z133 strictly prohibits saddles, lanyards, loose clothing, jewelry, and gauntlet cuffs at the chipper—feed from the side and turn away immediately.',
      },
    ],
    drillPrompt:
      'Give me 3 high-difficulty ISA Safe Work Practices questions covering ANSI Z133-2026 Electrical Qualification Levels L1–L4, MAD math over 50 kV, and climbing MBS limits.',
  },
  {
    id: 'ansi-a300-2023',
    code: 'REF-03',
    title: 'ANSI A300-2023 Clauses 5–15 & Hard Exam Numbers',
    shortTitle: 'ANSI A300-2023 Clauses',
    standardsBadge: 'ANSI A300-2023 Consolidated Standard (Clauses 1–15)',
    domainId: 'pruning',
    summary:
      'In 2023, ANSI A300 consolidated legacy Parts 1–10 into unified Clauses 1–15. Memorize the exact Clause-to-Topic mapping and hard numerical thresholds—swapped Clause 9 vs. Clause 12 and Clause 13 (TRAQ) are frequent pitfalls.',
    keyMetrics: [
      { label: 'Max Live Crown Cut', value: '≤ 25% / season' },
      { label: 'Reduction Lateral', value: '≥ 1/3 stem dia.' },
      { label: 'Cable Placement', value: '2/3 union→top' },
      { label: 'Normative Verbs', value: 'SHALL / SHOULD' },
    ],
    tables: [
      {
        heading: 'Consolidated ANSI A300-2023 Clause Map (Clauses 5–15)',
        columns: ['Clause', 'Official Scope', 'Hard Numbers & Mandatory Rules'],
        rows: [
          [
            'Clause 5',
            'Pruning (former Part 1)',
            'Written objectives first; cut outside BBR/collar; reduction lateral ≥ 1/3 cut stem; ≤ 25% live crown/season; live crown ratio ≥ 60–66%; palms ≥ 9 & 3 o’clock.',
          ],
          [
            'Clause 6',
            'Soil Management & Fertilization (former Part 2)',
            'Prescription based on soil/foliar lab tests; 2–4 lb actual N / 1,000 ft²; ≥ 50% slow-release WIN; air tillage/mulch for compaction.',
          ],
          [
            'Clause 7',
            'Supplemental Support Systems (former Part 3)',
            'Install cable 2/3 from weak union to crown top; 1 cable/union (triangular for 3 stems); lags only in sound wood ≤ 8–10 in; washers flush on sapwood (no deeper than bark); pair brace rods with upper cable.',
          ],
          [
            'Clause 8',
            'Lightning Protection Systems (former Part 4)',
            'Copper air terminals near outer tips; down-conductor bend radius ≥ 8 in (never > 90°); bond metal cables/pipes; 8-ft ground rod ≥ 10 ft from trunk flare.',
          ],
          [
            'Clause 9',
            'Site Development, Construction & TPZ (former Part 5)',
            '6 phases (Planning→Design→Pre-Const→Const→Landscape→Post); fenced TPZ 0.5–1.5 ft/in DBH (1.0 baseline) BEFORE mobilization; SRP 3–5× DBH; bore ≥ 24–36 in deep.',
          ],
          [
            'Clause 10',
            'Planting & Transplanting (former Part 6)',
            'Root flare at or 1–2 in above grade on undisturbed pedestal; saucer pit 2–3× ball width; B&B ball 10–12 in/in caliper (Z60.1); 2–4 in mulch off bark; remove flexible stakes ≤ 1 yr.',
          ],
          [
            'Clause 11',
            'Integrated Vegetation Management / IVM (former Part 7)',
            'Utility ROW wire-zone / border-zone management establishing stable low-growing shrub/forb plant communities.',
          ],
          [
            'Clause 12',
            'Root Management (former Part 8)',
            'Pneumatic air excavation for root collars/utilities; sever roots cleanly with sharp saws/loppers (never rip with excavator buckets); irrigate promptly.',
          ],
          [
            'Clause 13',
            'Tree Risk Assessment / TRAQ (former Part 9)',
            'Target + Timeframe + Level 1 (Limited Visual), Level 2 (360° Ground Basic), or Level 3 (Advanced). Matrix 1 (Failure × Impact) → Matrix 2 (Combined × Consequences). Zero target = Low risk.',
          ],
          [
            'Clause 14',
            'Integrated Pest Management / IPM (former Part 10)',
            'Scout/monitor → Sign vs. Symptom ID → Action Thresholds → cultural, mechanical & biological controls before targeted low-impact pesticides.',
          ],
          [
            'Clause 15',
            'Industry Definitions',
            'Authoritative consolidated definitions across Clauses 1–14. "SHALL" = mandatory requirement; "SHOULD" = advisory recommendation.',
          ],
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Confusing Standards (ANSI A300), BMPs (ISA), and Job Specifications.',
        rule: 'ANSI A300 Standards = "WHAT" shall/should be achieved (consensus, voluntary until cited in contract/ordinance); ISA BMPs = "HOW" to execute; Specifications = legally binding, site-specific contract rules.',
      },
      {
        trap: 'Swapping Clause 9 (Construction/TPZ) with Clause 12 (Root Management) or citing Clause 9 for TRAQ.',
        rule: 'In ANSI A300-2023, Clause 9 = Construction/TPZ, Clause 12 = Root Management, and Clause 13 = Tree Risk Assessment (TRAQ).',
      },
    ],
    drillPrompt:
      'Test me on ANSI A300-2023 Clauses 5–15 with 4 rapid-fire questions mixing Pruning (Clause 5), Support (Clause 7), Construction (Clause 9), Root Mgmt (Clause 12), and TRAQ (Clause 13).',
  },
  {
    id: 'soils-ph-cec-npk',
    code: 'REF-04',
    title: 'Soils, pH, CEC & NPK Fertilizer Math + Worked Examples',
    shortTitle: 'Soils, pH, CEC & NPK Math',
    standardsBadge: 'Study Guide Ch. 3, 4 & 5 · ANSI A300 Clause 6',
    domainId: 'soil-management',
    summary:
      'Master soil pore balance, moisture states, logarithmic pH, nutrient mobility diagnostics, and exact fertilizer / WIN slow-release math for both Soil Management (7%) and Diagnosis (9%).',
    keyMetrics: [
      { label: 'Ideal Pore Balance', value: '50% Solid / 25% Air / 25% H₂O' },
      { label: 'Optimal Tree pH', value: '6.0 – 6.5' },
      { label: 'Standard N Rate', value: '2–4 lb N / 1,000 ft²' },
      { label: 'Slow-Release WIN', value: '≥ 50% of Total N' },
    ],
    tables: [
      {
        heading: 'Soil Water States & Nutrient Mobility Diagnostics',
        columns: ['Concept', 'Key States / Elements', 'Diagnostic Exam Rule'],
        rows: [
          [
            'Soil Water Continuum',
            'Saturation → Gravitational → Field Capacity → Capillary → PWP (−15 bar) → Hygroscopic',
            'Capillary water (Field Capacity to PWP) is plant-available. Perched water tables form where fine soil overlays coarse gravel!',
          ],
          [
            'Logarithmic Soil pH',
            'Each 1.0 pH unit = 10× H⁺ change (pH 5.0 = 100× more acidic than pH 7.0)',
            'High pH (> 7.2) locks up Fe & Mn. Use Fe-EDDHA (stable to pH 9.0); standard Fe-EDTA fails above pH 6.5–7.0.',
          ],
          [
            'CEC & Soil Texture',
            'Negatively charged clay + humus bind cations (Ca²⁺, Mg²⁺, K⁺, NH₄⁺)',
            'Texture (Sand/Silt/Clay %) is permanent; Structure (aggregates/macropores) is ruined by wet compaction. Nitrate (NO₃⁻) is negative and leaches easily!',
          ],
          [
            'Mobile Nutrients',
            'N, P, K, Mg (Nitrogen, Phosphorus, Potassium, Magnesium)',
            'Translocated to new shoots → deficiency chlorosis appears on OLDER LOWER leaves first.',
          ],
          [
            'Immobile Nutrients',
            'Fe, Mn, Zn, Cu, Ca, B (Iron, Manganese, Zinc, Copper, Calcium, Boron)',
            'Locked in older tissues → interveinal chlorosis appears on YOUNGER UPPER leaves first.',
          ],
        ],
      },
    ],
    formulas: [
      {
        label: '1. Fertilizer Product Needed (lb)',
        equation: 'lb Product = (Target lb N per 1,000 ft² × [Area ft² ÷ 1,000]) ÷ (% N as decimal)',
        workedExample:
          'Fertilize a 3,000 ft² root zone at 2 lb actual N / 1,000 ft² using 20-0-0 fertilizer: Needed N = 2 × 3 = 6 lb N → 6 ÷ 0.20 = 30 lb of 20-0-0 product.',
      },
      {
        label: '2. Slow-Release Nitrogen (WIN %) Check',
        equation: '% Slow-Release N = (Guaranteed % WIN ÷ Guaranteed % Total N) × 100',
        workedExample:
          'Bag analysis 24-0-6 with 14.4% WIN: (14.4 ÷ 24) × 100 = 60% slow-release N → PASSES ANSI A300 Clause 6 (≥ 50% WIN target).',
      },
      {
        label: '3. Circular Root-Zone Area (ft²)',
        equation: 'Area = π × r²  (3.1416 × radius²)',
        workedExample:
          '20 ft dripline radius: 3.1416 × 20² = 3.1416 × 400 = 1,256.6 ft² (≈ 1.26 thousand ft²).',
      },
    ],
    examTraps: [
      {
        trap: 'Adding a 4-inch gravel drainage layer at the bottom of a clay planting pit.',
        rule: 'Gravel under fine clay/loam creates a PERCHED WATER TABLE—capillary water will not enter coarse gravel until the upper fine soil is 100% saturated, drowning roots.',
      },
      {
        trap: 'Applying quick-release high-salt complete fertilizer (e.g., 10-10-10) to newly planted or drought-stressed trees.',
        rule: 'High salt index reverses osmosis (root burn) and drives water-hungry shoot flush. ANSI A300 Clause 6 favors slow-release N-only only when objectives & lab tests justify it.',
      },
    ],
    drillPrompt:
      'Give me 3 ISA exam math & soil chemistry problems testing NPK lb-product calculation, WIN % calculation, Fe-EDDHA vs Fe-EDTA, and mobile vs. immobile leaf chlorosis.',
  },
  {
    id: 'rigging-forces-wll',
    code: 'REF-05',
    title: 'Rigging Forces, WLL, Design Factors & 2× Block Angle Math',
    shortTitle: 'Rigging & 2× Block Math',
    standardsBadge: 'ISA Rigging BMP · ANSI Z133 · Study Guide Ch. 15',
    domainId: 'safe-work-practices',
    summary:
      'Every rigging system is rated strictly by its WEAKEST LINK. Understand how Working Load Limit (WLL), knot efficiency, bend ratio, and 180° overhead block redirects multiply anchor forces.',
    keyMetrics: [
      { label: 'Rigging Design Factor', value: '5:1 to 10:1' },
      { label: '180° Block Multiplier', value: '2.0 × Load' },
      { label: '90° Block Multiplier', value: '1.41 × Load' },
      { label: 'Min Sheave Bend Ratio', value: '≥ 4:1 (8:1 opt.)' },
    ],
    tables: [
      {
        heading: 'Overhead Rigging Block Angle Multipliers (Static Anchor Force)',
        columns: ['Included Angle Between Rope Legs', 'Rigging Geometry', 'Multiplier on Anchor', 'Force for 400 lb Log'],
        rows: [
          ['0° (180° full redirect)', 'Vertical drop straight down parallel to load leg', '2.00 × W', '800 lb (static, before shock!)'],
          ['60° between legs', 'Tight angled redirect', '1.73 × W', '692 lb'],
          ['90° between legs', 'Right-angle horizontal-to-vertical redirect', '1.41 × W', '564 lb'],
          ['120° between legs', 'Wide obtuse redirect', '1.00 × W', '400 lb'],
          ['180° (straight line)', 'No deflection / straight pull', '0.00 × W', '0 lb lateral anchor load'],
        ],
      },
      {
        heading: 'Knot Efficiency, Bend Ratios & Dynamic Shock Controls',
        columns: ['Component / Factor', 'Typical Retention / Spec', 'Critical Rigging Rule'],
        rows: [
          [
            'Spliced Eye vs. Knots',
            'Eye splice ≈ 90–95%; Bowline ≈ 70–75%; Clove hitch ≈ 60–75%',
            'Knots cut rope MBS by 20%–50%! Always apply knot reduction BEFORE or alongside Design Factor.',
          ],
          [
            'Arborist Block Bend Ratio',
            'Sheave diameter ≥ 4× rope diameter (e.g., 2 in sheave for 1/2 in rope)',
            'Tight bends crush inner fibers and over-stretch outer fibers, slashing rope strength.',
          ],
          [
            'Butt-Hitching (Negative Rigging)',
            'Block anchored BELOW the cut on the same stem',
            'Free-fall acceleration generates 5–10× peak shock forces—let the log RUN smoothly on a Port-a-Wrap/bollard!',
          ],
          [
            'Friction Device (Port-a-Wrap)',
            'Trunk-mounted bollard with Cow Hitch / Timber Hitch dead-eye sling',
            'Absorbs deceleration energy at ground level, protecting upper anchor limbs and avoiding rope glazing.',
          ],
        ],
      },
    ],
    formulas: [
      {
        label: '1. Working Load Limit (WLL)',
        equation: 'WLL = MBS ÷ Design Factor  (DF = 5:1 static/controlled; 10:1 dynamic/life-safety)',
        workedExample:
          '1/2 in double-braid rigging line with 10,000 lb MBS and DF 5:1 → WLL = 10,000 ÷ 5 = 2,000 lb (with a 25% knot loss: 7,500 ÷ 5 = 1,500 lb effective WLL).',
      },
      {
        label: '2. Overhead Block Anchor Load (180° Redirect)',
        equation: 'Anchor Force = (Load Weight × 2.0) + Dynamic Deceleration + Friction',
        workedExample:
          'Lowering a 400 lb oak section straight down through an overhead block: static anchor load = 400 × 2 = 800 lb. If snubbed abruptly (3× dynamic peak), anchor force spikes to ~2,400 lb!',
      },
    ],
    examTraps: [
      {
        trap: 'Snubbing a falling butt-hitched top dead-stop on the Port-a-Wrap so it does not hit a fence.',
        rule: 'Abruptly stopping a falling log multiplies peak force severalfold and can snap the rigging sling, block, or stem—let the piece run smoothly to extend stopping distance and cut peak force.',
      },
      {
        trap: 'Using MBS (Minimum Breaking Strength) as your safe working limit.',
        rule: 'MBS is the lab failure load of brand-new unknotted gear. Field loads must stay strictly below WLL (MBS ÷ DF) of the WEAKEST component in the chain.',
      },
    ],
    drillPrompt:
      'Quiz me with 3 ISA rigging physics questions covering WLL with knot efficiency, 180° vs. 90° block redirect multipliers, and letting negative-rigged wood run.',
  },
  {
    id: 'upstate-sc-trees-pests',
    code: 'REF-06',
    title: 'Upstate SC / Piedmont Trees & Pests (USDA Zone 7b–8a)',
    shortTitle: 'Upstate SC Trees & Pests',
    standardsBadge: 'Piedmont Red Clay Ultisols · Zone 7b–8a · Study Guide Ch. 2 & 11',
    domainId: 'tree-id-selection',
    summary:
      'Field-ready reference for Greenville / Spartanburg / Upstate SC working arborists: acidic compacted red clay Ultisols, concrete-alkalized urban beds, key Piedmont species, and regional killer pests/pathogens.',
    keyMetrics: [
      { label: 'Hardiness Zone', value: 'USDA 7b – 8a' },
      { label: 'Native Soil Order', value: 'Red Clay Ultisol' },
      { label: 'Native Soil pH', value: '4.8 – 5.8 (Acidic)' },
      { label: 'Urban Curb pH', value: '7.2 – 8.2 (Concrete)' },
    ],
    tables: [
      {
        heading: 'High-Yield Upstate SC & Southeast Tree Species',
        columns: ['Species (Binomial)', 'Arrangement & Key ID', 'Soil / pH & Regional Exam Notes'],
        rows: [
          [
            'Willow Oak (Quercus phellos)',
            'Alternate; narrow willow-like bristle-tipped leaves (Red Oak group)',
            'Premier Piedmont street tree; tolerates clay compaction but develops severe Fe/Mn chlorosis near alkaline concrete (> pH 7.0) and Bacterial Leaf Scorch.',
          ],
          [
            'White Oak (Quercus alba)',
            'Alternate; rounded, bristle-free lobes; light gray plated bark',
            'Abundant tyloses (slower Oak Wilt spread than Red Oaks); EXTREMELY construction-sensitive—require 1.25–1.5 ft/in DBH TPZ.',
          ],
          [
            'Loblolly Pine (Pinus taeda)',
            'Needles in bundles of 3 (6–9 in); blocky reddish-brown bark',
            'Dominant SC Piedmont pine; drought/compaction triggers Southern Pine Beetle (S-galleries) and Ips engraver beetles (I/Y/H galleries).',
          ],
          [
            'Red Maple (Acer rubrum)',
            'Opposite (MADCapHorse "M"); 3–5 serrated lobes; red petioles/buds',
            'Tolerates wet compacted clay; develops acute included-bark codominant stems, Stem-Girdling Roots, and Gloomy Scale in hot urban islands.',
          ],
          [
            'Tulip Poplar (Liriodendron tulipifera)',
            'Alternate; 4-lobed "cat-face" leaf; duck-bill terminal bud',
            'Fast-growing, weak-wooded in storms; construction-sensitive; heavy Tuliptree Scale (soft scale → copious honeydew + black sooty mold).',
          ],
          [
            'Crape Myrtle (Lagerstroemia indica)',
            'Sub-opposite/alternate; smooth exfoliating bark; summer panicles',
            'Never top ("crape murder" = weak sprouts + decay); monitor for Crape Myrtle Bark Scale (white felt sacs that bleed PINK when crushed + sooty mold).',
          ],
          [
            'Eastern Hemlock (Tsuga canadensis)',
            'Flat 2-ranked short needles with 2 white stomatal bands below',
            'Upstate SC Blue Ridge/foothills cool coves; decimated by Hemlock Woolly Adelgid (white cottony ovisacs at needle bases—treat with Dinotefuran/Imidacloprid).',
          ],
        ],
      },
      {
        heading: 'Priority Upstate SC & National Diagnostic Pests / Pathogens',
        columns: ['Agent', 'Primary Hosts', 'Diagnostic SIGN vs. SYMPTOM & Exam Rule'],
        rows: [
          [
            'Southern Pine Beetle (Dendroctonus frontalis)',
            'Loblolly, Shortleaf, Virginia Pine',
            'SIGN: Popcorn-sized pitch tubes in bark crevices + winding S-shaped galleries under bark. Outbreaks kill healthy stressed stands—sanitation cut-and-remove.',
          ],
          [
            'Ips Engraver Beetles (Ips spp.)',
            'Drought- or lightning-stressed Pines',
            'SIGN: Reddish boring dust (few pitch tubes) + I-, Y-, or H-shaped vertical galleries. Secondary opportunistic pest—fix stress/drought first.',
          ],
          [
            'Emerald Ash Borer (Agrilus planipennis)',
            'All North American Ash (Fraxinus)',
            'SIGN: 1/8-in D-shaped exit holes + S-shaped serpentine galleries + woodpecker blonding. Trunk-inject Emamectin Benzoate every 2–3 yrs (< 30–50% loss); brittle wood hazard aloft.',
          ],
          [
            'Bacterial Leaf Scorch (Xylella fastidiosa)',
            'Pin, Willow, Red, Bur Oaks; Elm; Sycamore',
            'SYMPTOM: Late-summer marginal brown scorch bordered by bright YELLOW halo advancing inward; recurs worse annually (sharpshooter vector). No cure—ELISA test + irrigation/mulch.',
          ],
          [
            'Crape Myrtle Bark Scale (Acanthococcus lagerstroemiae)',
            'Crape Myrtle',
            'SIGN: White felt-like sacs in branch crotches bleeding PINK fluid when squished + heavy black sooty mold. Treat with dormant oil + soil Dinotefuran/Imidacloprid post-bloom (protect bees!).',
          ],
          [
            'Ganoderma & Armillaria Butt Rot',
            'Oaks, Maples, Palms, stressed hardwoods',
            'SIGN: Reddish varnished shelf conk (Ganoderma) or white mycelial fans + black shoestring rhizomorphs (Armillaria) at root flare = severe structural white rot (immediate TRAQ eval).',
          ],
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Amending a planting hole in Upstate SC red clay with 50% peat moss or pine bark.',
        rule: 'Heavy organic backfill inside dense red clay creates a "bathtub effect" (water pools in the pit, roots refuse to cross into native clay). Dig a wide 2–3× saucer pit and backfill with NATIVE soil!',
      },
      {
        trap: 'Applying soil systemic neonicotinoids (Imidacloprid/Dinotefuran) while Crape Myrtles are in full summer bloom.',
        rule: 'Pollinator label law & IPM rule: NEVER apply systemic neonicotinoids during bloom when bees forage; apply after petal drop or in early spring/fall per label.',
      },
    ],
    drillPrompt:
      'Give me 3 Upstate SC / Piedmont field diagnosis scenarios covering Willow Oak pH chlorosis vs. Bacterial Leaf Scorch, Southern Pine Beetle vs. Ips galleries, and red clay planting pitfalls.',
  },
]
