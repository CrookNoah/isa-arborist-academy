import type { Question } from '../../types'

export const TREE_RISK_QUESTIONS: Question[] = [
  {
    "id": "tr-01",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "TRAQ Fundamentals",
    "stem": "Under the ISA Tree Risk Assessment Qualification (TRAQ) framework, which two essential components must BOTH be present for tree risk to exist?",
    "options": [
      "A tree or tree part with potential to fail and a target that could be struck",
      "A structural defect in the main stem with prior limb failure",
      "An active wood-decay fungal fruiting body and a trunk lean exceeding 15 degrees",
      "A mature crown taller than 40 feet and documented exposure to seasonal storm winds"
    ],
    "correctIndex": 0,
    "explanation": "Risk requires both likelihood of failure/impact and a target (people, property, or activities). Without a target within striking distance, there is no risk.",
    "reference": "ANSI A300 Clause 13 • ISA TRAQ"
  },
  {
    "id": "tr-02",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "TRAQ Levels of Assessment",
    "stem": "A thorough 360-degree ground-based visual inspection of a tree’s crown, trunk, root flare, and site using binoculars and a sounding mallet is classified as which level of Tree Risk Assessment?",
    "options": [
      "Level 2 (Basic)",
      "Level 3 (Advanced)",
      "Level 1 (Limited Visual)",
      "Level 2 (Walk-By Visual)"
    ],
    "correctIndex": 0,
    "explanation": "Level 1 is a limited visual drive-by/walk-by; Level 2 is a 360° basic ground assessment with simple tools; Level 3 uses advanced diagnostics (climbing, resistograph, sonic tomography, pull tests).",
    "reference": "ANSI A300 Clause 13 • Levels of Assessment"
  },
  {
    "id": "tr-03",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "TRAQ Matrix 1 & Matrix 2",
    "stem": "Using the ISA TRAQ matrices: a large dead limb has an IMMINENT likelihood of failure, a HIGH likelihood of impacting a busy sidewalk, and SEVERE consequences. What is the resulting Risk Rating?",
    "options": [
      "Low",
      "Moderate",
      "Extreme",
      "High"
    ],
    "correctIndex": 2,
    "explanation": "Matrix 1: Imminent × High = Very Likely. Matrix 2: Very Likely × Severe = Extreme Risk, requiring immediate access restriction or mitigation.",
    "reference": "ISA BMP: Tree Risk Assessment • Matrix 1 & 2"
  },
  {
    "id": "tr-04",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "TRAQ Matrix Calculation",
    "stem": "Using TRAQ Matrix 1 and Matrix 2: a limb has a PROBABLE likelihood of failure, a MEDIUM likelihood of impact, and SIGNIFICANT consequences. What is the final Risk Rating?",
    "options": [
      "Moderate",
      "High",
      "Low",
      "Extreme"
    ],
    "correctIndex": 0,
    "explanation": "Matrix 1: Probable × Medium = Somewhat Likely. Matrix 2: Somewhat Likely × Significant = Moderate Risk.",
    "reference": "ISA BMP: Tree Risk Assessment • Matrix 1 & 2"
  },
  {
    "id": "tr-05",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "Cabling Two-Thirds Rule",
    "stem": "According to ANSI A300 Clause 7 (Supplemental Support Systems), where should a support cable ideally be installed along codominant stems?",
    "options": [
      "Approximately two-thirds of the distance from the union to the branch tips",
      "Approximately one-half of the distance from the union to the outer crown tips",
      "Approximately one-third of the distance from the union to the branch tips",
      "Approximately three-quarters of the distance from the base to the crown apex"
    ],
    "correctIndex": 0,
    "explanation": "Installing a cable ~2/3 of the distance from the weak union to the crown tips provides optimal mechanical leverage while still anchoring into wood of adequate diameter.",
    "reference": "ANSI A300 Clause 7 • Cabling"
  },
  {
    "id": "tr-06",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Decay Fungi Types",
    "stem": "Which type of wood decay fungus primarily degrades CELLULOSE, leaving behind darkened, cubical, brittle wood that can snap suddenly with little bending?",
    "options": [
      "Soft rot",
      "Sapwood rot",
      "Brown rot",
      "White rot"
    ],
    "correctIndex": 2,
    "explanation": "Brown rot destroys cellulose while leaving lignin behind, producing dry, brown, cubically cracked brittle wood prone to sudden catastrophic snap. White rot degrades both lignin and cellulose (pale, stringy).",
    "reference": "Study Guide Ch. 8 • Wood Decay"
  },
  {
    "id": "tr-07",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "EHS Cable Termination",
    "stem": "How must Extra High Strength (EHS) 7-strand steel cable be terminated onto a heavy-duty thimble?",
    "options": [
      "Preformed dead-end grips (tree grips)",
      "Three-wrap hand-twisted eye splice",
      "Double U-bolt wire rope clips torqued to spec",
      "Swaged aluminum compression sleeves"
    ],
    "correctIndex": 0,
    "explanation": "EHS steel cable is too stiff and strong to bend by hand into an eye splice; it MUST be terminated using matching preformed dead-end grips and heavy-duty thimbles.",
    "reference": "ANSI A300 Clause 7 • Cabling Hardware"
  },
  {
    "id": "tr-08",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Lag Hooks vs. Through-Hardware",
    "stem": "When is it INAPPROPRIATE to install lag hooks (J-lags) as cabling anchors?",
    "options": [
      "In sound 6-inch diameter oak limbs supporting moderate crown weight",
      "When anchoring 7-strand common-grade steel cable in dense hardwood",
      "When installed into a pilot hole drilled 1/16 inch smaller than the lag",
      "In decayed wood, soft-wooded species, or limbs over 8–10 inches"
    ],
    "correctIndex": 3,
    "explanation": "Lag hooks rely solely on thread friction in wood and pull out easily in decayed wood or oversized heavy limbs—use through-hardware (eye bolts or amon-eye nuts with heavy round washers) instead.",
    "reference": "ANSI A300 Clause 7 • Anchoring Hardware"
  },
  {
    "id": "tr-09",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "Bracing + Cabling Rule",
    "stem": "When rigid threaded steel bracing rods are installed through a split codominant union, what additional support system should ALWAYS be installed?",
    "options": [
      "Subsurface root-plate guying opposite the split union",
      "A second set of threaded rods at the root flare base",
      "A heavy steel collar band bolted around the union",
      "One or more support cables installed higher in the crown"
    ],
    "correctIndex": 3,
    "explanation": "Bracing resists twisting and shearing at the crotch, while cabling higher up (~2/3 rule) absorbs spreading leverage forces so the split does not pry apart around the rigid rod.",
    "reference": "ANSI A300 Clause 7 • Bracing"
  },
  {
    "id": "tr-10",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "Included Bark",
    "stem": "Why is a V-shaped codominant union containing included bark structurally weaker than a wide U-shaped branch union?",
    "options": [
      "Trapped bark prevents wood fibers from interlocking and acts like a wedge",
      "Narrow unions lack sapwood vessels, restricting water transport",
      "Compressed bark tissue accelerates brown rot colonization along the main trunk",
      "Vertical stem alignment eliminates reaction wood formation along the outer flare"
    ],
    "correctIndex": 0,
    "explanation": "Without overlapping trunk-and-branch wood collars, included bark separates the stems internally and creates high splitting stress under wind or ice loads.",
    "reference": "Study Guide Ch. 8 • Structural Defects"
  },
  {
    "id": "tr-11",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Root Plate Failure Signs",
    "stem": "After a heavy windstorm, an arborist notices freshly lifted soil and cracked turf on the side OPPOSITE a maple tree’s lean. What does this indicate?",
    "options": [
      "Active root plate movement and imminent whole-tree windthrow",
      "Normal seasonal radial expansion of shallow lateral buttress roots",
      "Historical phototropic lean that has stabilized over several seasons",
      "Frost heave displacement caused by rapid soil moisture saturation"
    ],
    "correctIndex": 0,
    "explanation": "Heaving/mounding soil opposite the lean and freshly cracked soil indicate root plate lifting and imminent whole-tree failure.",
    "reference": "Study Guide Ch. 8 • Root Stability"
  },
  {
    "id": "tr-12",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Target Mitigation",
    "stem": "A historic, high-value bur oak in a park has a moderate-risk decayed limb hanging over a movable wooden picnic table. Which mitigation option preserves the tree at the lowest cost while immediately reducing risk?",
    "options": [
      "Relocate the picnic table outside the limb's drop zone",
      "Install a rigid through-bolt brace across the limb",
      "Remove the entire bur oak to eliminate site risk",
      "Apply deep root fertilization to build woundwood"
    ],
    "correctIndex": 0,
    "explanation": "Target mitigation—moving a movable target or rerouting a trail—eliminates or greatly reduces likelihood of impact without harming a valuable tree.",
    "reference": "ISA TRAQ • Risk Mitigation"
  },
  {
    "id": "tr-13",
    "domainId": "tree-risk",
    "difficulty": "hard",
    "topic": "Lightning Protection (Clause 8)",
    "stem": "According to ANSI A300 Clause 8, where should the ground rod of a tree lightning protection system be installed?",
    "options": [
      "At least 8 feet deep and 10 feet from the trunk, outside the root flare",
      "At least 4 feet deep and 3 feet from the trunk, directly within the root flare",
      "Driven 6 feet deep at the drip line and bonded to nearby metallic irrigation lines",
      "Buried horizontally 18 inches deep in a radial trench extending beneath the mulch"
    ],
    "correctIndex": 0,
    "explanation": "Placing the copper ground rod ≥ 10 ft from the trunk (outside the root flare) and ≥ 8 ft deep safely dissipates the electrical charge away from major structural roots.",
    "reference": "ANSI A300 Clause 8 • Lightning Protection"
  },
  {
    "id": "tr-14",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Dynamic Cabling",
    "stem": "What is a primary biological advantage of installing a dynamic (synthetic rope) cabling system instead of a static steel cable?",
    "options": [
      "Dynamic cables eliminate the need for periodic inspection over a 25-year service life",
      "Dynamic cables offer higher tensile strength than EHS steel",
      "Dynamic cables prevent all lateral branch sway so included bark unions can fuse",
      "Dynamic cables allow normal sway to stimulate reaction wood without drilling"
    ],
    "correctIndex": 3,
    "explanation": "Non-invasive synthetic dynamic cables allow slight movement so stems continue building adaptive reaction wood while catching extreme gusts; they do degrade in UV and require routine inspection.",
    "reference": "ANSI A300 Clause 7 • Dynamic Support Systems"
  },
  {
    "id": "tr-15",
    "domainId": "tree-risk",
    "difficulty": "hard",
    "topic": "Advanced Decay Testing",
    "stem": "Which Level 3 advanced assessment tool maps internal trunk decay cross-sections non-invasively by measuring sound-wave travel speed across multiple sensors around the bark?",
    "options": [
      "Sonic tomograph",
      "Resistance micro-drill",
      "Increment borer",
      "Static pull-test inclinometer"
    ],
    "correctIndex": 0,
    "explanation": "Sonic tomography uses acoustic waves between sensors to map internal wood density and cavities with minimal bark wounding (resistograph micro-drills measure mechanical drill resistance along one path).",
    "reference": "Study Guide Ch. 8 • Level 3 Assessment"
  },
  {
    "id": "tr-16",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Pilot Hole Sizing",
    "stem": "When drilling holes for cabling hardware, how do pilot-hole sizes differ for a through-bolt (eye bolt) versus a lag hook?",
    "options": [
      "Through-bolts are drilled 1/16 to 1/8 inch smaller; lag hooks are drilled 1/16 to 1/8 inch larger",
      "Through-bolts are drilled to exact bolt diameter; lag hooks are driven directly without a pilot hole",
      "Through-bolts are drilled 1/16 to 1/8 inch larger; lag hooks are 1/16 to 1/8 inch smaller",
      "Both through-bolts and lag hooks are drilled 1/4 inch smaller than the rated hardware diameter"
    ],
    "correctIndex": 2,
    "explanation": "Through-bolts must slide cleanly through the limb without splitting wood (+1/16 to 1/8\"); lag hooks need wood bite for threads (-1/16 to 1/8\").",
    "reference": "ISA BMP: Tree Support Systems • Hardware Installation"
  },
  {
    "id": "tr-17",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Response Growth",
    "stem": "An arborist observes pronounced vertical ribs or thickened bulging wood (\"bottle butt\" or lion’s ear ribs) along a tree trunk. What does this adaptive growth signify?",
    "options": [
      "Localized cambial necrosis following a winter frost crack or lightning strike",
      "Vigorous primary stem elongation indicating an absence of internal defects",
      "Abnormal phloem proliferation caused by systemic vascular wilt infection",
      "Compensatory wood added where mechanical stress or internal decay concentrates"
    ],
    "correctIndex": 3,
    "explanation": "Response (adaptive) growth is wood deposited specifically where mechanical loads concentrate—an important visual cue prompting closer inspection for internal decay or cracks.",
    "reference": "Study Guide Ch. 8 • Visual Tree Assessment"
  },
  {
    "id": "tr-18",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Fungal Fruiting Bodies",
    "stem": "Discovering perennial bracket fungi (conks, such as Ganoderma) growing at the base of a mature tree generally indicates:",
    "options": [
      "Superficial saprophytic colonization restricted strictly to dead outer bark",
      "Well-established internal decay inside the lower trunk or root buttresses",
      "Active ectomycorrhizal symbiosis improving nutrient uptake along the flare",
      "Early-stage fungal infection that can be halted by excising the fruiting body"
    ],
    "correctIndex": 1,
    "explanation": "Fruiting bodies (conks/mushrooms) are the reproductive stage emerging AFTER fungal mycelium has extensively colonized and decayed interior wood.",
    "reference": "Study Guide Ch. 8 • Decay Indicators"
  },
  {
    "id": "tr-19",
    "domainId": "tree-risk",
    "difficulty": "hard",
    "topic": "Cavity Filling",
    "stem": "How does modern arboriculture view filling hollow tree cavities with concrete or foam?",
    "options": [
      "Recommended for basal cavities when combined with a waterproof seal coat",
      "Effective for arresting brown rot progression by excluding oxygen from decay",
      "Specified by ANSI A300 for structural cavities exceeding 30% of trunk diameter",
      "Not recommended—fillers fail to restore strength and risk breaching CODIT Wall 4"
    ],
    "correctIndex": 3,
    "explanation": "Cavity filling is an outdated practice; cleaning out decay often breaches CODIT Wall 4, and concrete does not bond flexurally with living wood.",
    "reference": "Study Guide Ch. 8 • Cavity Management"
  },
  {
    "id": "tr-20",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Multiple Cable Spacing",
    "stem": "When two cables must be anchored on the same limb in a multi-stem tree, what is the minimum recommended vertical separation between anchor points?",
    "options": [
      "Attach both cables to a single heavy-duty eye bolt rated for combined load",
      "Space anchors at least 4 inches apart horizontally around the limb perimeter",
      "Space anchors at least 6 feet apart vertically along the primary scaffold",
      "At least 12 inches (30 cm) or the limb diameter, whichever is greater"
    ],
    "correctIndex": 3,
    "explanation": "Never attach two cables to one piece of hardware (or crowd holes too closely)—space hardware at least 12 inches (or limb diameter) apart vertically to avoid creating a shear/split plane.",
    "reference": "ANSI A300 Clause 7 • Cable Configuration"
  },
  {
    "id": "tr-21",
    "domainId": "tree-risk",
    "difficulty": "exam",
    "topic": "Self-Corrected Lean",
    "stem": "A mature tree leans 20 degrees at the base, but its upper trunk curves smoothly back upright (\"sweep\" or phototropic correction) and the soil around the roots is flat and undisturbed. Compared to a newly leaning tree with lifted soil, this indicates:",
    "options": [
      "Progressive root plate failure requiring emergency structural removal",
      "Active basal decay undermining the tension-side structural root flare",
      "Severe stem-girdling roots restricting downward assimilate transport",
      "A historical lean stabilized by adaptive reaction wood and root growth"
    ],
    "correctIndex": 3,
    "explanation": "Self-corrected (\"sweep\") lean with stable soil shows past adaptation via reaction wood and counterbalancing roots, carrying far lower failure likelihood than a sudden progressive lean.",
    "reference": "Study Guide Ch. 8 • Assessing Lean"
  },
  {
    "id": "tr-22",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "Risk Communication",
    "stem": "After completing a Tree Risk Assessment and installing a support cable, what must the arborist communicate to the tree owner?",
    "options": [
      "Once woundwood seals the hardware, the system requires no further inspection",
      "Proper installation reduces limb failure probability to zero during storms",
      "The cabling warranty transfers full storm-damage liability to the contractor",
      "Risk is reduced but never eliminated, and periodic re-inspection is needed"
    ],
    "correctIndex": 3,
    "explanation": "Trees are living, dynamic organisms—residual risk always remains, and ANSI A300 Clause 7 mandates documenting periodic inspection intervals for all support systems.",
    "reference": "ANSI A300 Clauses 7 & 13 • Risk Communication"
  }
]
