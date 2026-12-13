import type { Question } from '../../types'

export const TREE_RISK_QUESTIONS: Question[] = [
  {
    "id": "tr-01",
    "domainId": "tree-risk",
    "difficulty": "foundational",
    "topic": "TRAQ Fundamentals",
    "stem": "Under the ISA Tree Risk Assessment Qualification (TRAQ) framework, which two essential components must BOTH be present for tree risk to exist?",
    "options": [
      "A tree/part with potential to fail AND a target that could be struck",
      "A fungal conk and a leaning trunk",
      "An insurance policy and a municipal ordinance",
      "A tree taller than 40 feet and high wind"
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
      "Level 4 (Forensic)",
      "Level 1 (Limited Visual)"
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
      "Approximately two-thirds of the distance from the crotch to the branch tips",
      "At the very outermost twig tips",
      "Approximately one-third of the distance from the crotch to the branch tips",
      "Right at the crotch union"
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
      "Powdery mildew",
      "Sooty mold",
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
      "Standard U-bolt cable clamps only",
      "Square knot with wire ties",
      "Hand-wrapped eye splice"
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
      "In sound 6-inch diameter oak limbs",
      "When installing 7-strand common-grade cable",
      "When drilling a pilot hole slightly smaller than the lag diameter",
      "In decayed wood, soft-wooded species, or limbs larger than ~8–10 inches in diameter"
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
      "Guy wires staked to the ground",
      "A copper lightning ground rod",
      "A concrete cavity fill",
      "One or more support cables higher in the crown above the union"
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
      "Trapped bark prevents wood fibers from interlocking and acts like a wedge forcing the stems apart as they grow",
      "U-shaped unions lack a branch collar",
      "Included bark prevents sunlight from reaching the trunk",
      "Included bark attracts emerald ash borer"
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
      "Active root plate movement and imminent risk of whole-tree windthrow",
      "Normal seasonal root expansion",
      "Long-term historical self-corrected lean",
      "Beneficial mycorrhizal fruiting"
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
      "Move the picnic table outside the drop zone (target mitigation)",
      "Fertilize the tree heavily with nitrogen",
      "Remove the entire historic oak immediately",
      "Fill the hollow limb with expanding polyurethane foam"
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
      "Driven at least 8 feet deep (where soil permits), at least 10 feet away from the trunk outside the primary root flare",
      "Driven directly into the root flare touching the trunk",
      "Connected directly to the nearest house water pipe",
      "Buried horizontally 6 inches deep under the mulch ring"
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
      "Dynamic cables stop internal decay fungi",
      "Dynamic cables last permanently for 50+ years without inspection",
      "Dynamic cables can hold twice the load of EHS steel",
      "Dynamic cables permit natural branch sway under normal winds, stimulating ongoing reaction wood growth, and require no drilling"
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
      "Soil penetrometer",
      "Increment borer",
      "Clinometer"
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
      "Through-bolts are drilled smaller; lag hooks are drilled larger",
      "Neither requires a pilot hole",
      "Through-bolts are drilled slightly LARGER (1/16 to 1/8\"); lag hooks are drilled slightly SMALLER (1/16 to 1/8\") than the lag diameter",
      "Both are drilled 1/4 inch smaller than hardware diameter"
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
      "Damage caused by lightning strikes",
      "The tree is completely free of internal defects",
      "Severe iron deficiency",
      "The tree is sensing elevated mechanical stress or internal decay and adding extra wood to compensate"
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
      "Recent herbicide drift",
      "Well-established internal decay already present inside the lower trunk or root buttresses",
      "Healthy symbiotic mycorrhizal colonization",
      "A surface-only bark blemish that can be scraped off and cured"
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
      "Recommended to double trunk bending strength",
      "Effective at stopping brown rot fungi",
      "Required by ANSI A300 for cavities larger than 6 inches",
      "Generally NOT recommended—fillers do not restore strength, can trap moisture, damage CODIT Wall 4 during cleaning, and create chainsaw hazards later"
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
      "Anchor both cables to the same single lag hook",
      "2 inches",
      "6 feet minimum",
      "At least 12 inches (30 cm) or at least the diameter of the limb, whichever is greater"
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
      "Active root girdling",
      "Imminent failure within 24 hours",
      "Severe lightning injury",
      "A historical lean that the tree has long since adapted to with reaction wood and stabilizing root growth"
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
      "The cable never needs maintenance once woundwood covers the washer",
      "The cable makes the tree 100% safe and storm-proof permanently",
      "The arborist assumes lifetime financial liability for weather events",
      "Risk has been reduced but NEVER eliminated, and the support system requires periodic re-inspection"
    ],
    "correctIndex": 3,
    "explanation": "Trees are living, dynamic organisms—residual risk always remains, and ANSI A300 Clause 7 mandates documenting periodic inspection intervals for all support systems.",
    "reference": "ANSI A300 Clauses 7 & 13 • Risk Communication"
  }
]
