import type { Question } from '../../types'

export const TREES_CONSTRUCTION_QUESTIONS: Question[] = [
  {
    "id": "tc-01",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "Project Planning Phase",
    "stem": "When is the MOST effective time to involve a Certified Arborist in a land development or building construction project?",
    "options": [
      "Two years after occupancy when trees begin to die",
      "Right after the excavator finishes digging utility trenches",
      "After grading and foundation pouring are complete",
      "During the initial design and planning phase—before layouts, utility corridors, and grading plans are finalized"
    ],
    "correctIndex": 3,
    "explanation": "Early involvement during design allows buildings, driveways, and utilities to be routed around high-value trees and establishes enforceable Tree Protection Zones before mobilization.",
    "reference": "ANSI A300 Clause 9 • Site Planning"
  },
  {
    "id": "tc-02",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "TPZ Calculation",
    "stem": "Using the standard ISA baseline multiplier of 1 foot of Tree Protection Zone (TPZ) radius per inch of DBH, what is the minimum TPZ radius for a healthy 24-inch DBH oak?",
    "options": [
      "48 feet radius (96 feet diameter)",
      "12 feet radius (24 feet diameter)",
      "6 feet radius (12 feet diameter)",
      "24 feet radius (48 feet diameter)"
    ],
    "correctIndex": 3,
    "explanation": "Standard baseline TPZ radius = 1 ft × DBH (in inches) = 24 feet radius (48-foot diameter circle), adjusted up to 1.5× for mature sensitive species or down to 0.5× for young tolerant species.",
    "reference": "ANSI A300 Clause 9 • Tree Protection Zone"
  },
  {
    "id": "tc-03",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "Tunneling vs. Trenching",
    "stem": "A new underground water main must cross through the Tree Protection Zone of a prized 30-inch bur oak. Which installation method minimizes root damage?",
    "options": [
      "Directional boring / tunneling underneath the root zone (at least 24–36 inches deep)",
      "Routing the trench in a complete circle around the trunk",
      "Open-cut trenching straight across 4 feet from the trunk with a backhoe",
      "Blasting a shallow trench with compressed air and leaving roots exposed for a week"
    ],
    "correctIndex": 0,
    "explanation": "Because most absorbing roots occupy the top 12–18 inches of soil, directional boring/tunneling beneath the root zone avoids severing up to 40%+ of the tree’s roots.",
    "reference": "ANSI A300 Clause 9 • Utility Installation"
  },
  {
    "id": "tc-04",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Fill Soil Impacts",
    "stem": "Why can adding just 6 inches of compacted clay fill soil over a mature tree’s root zone prove fatal?",
    "options": [
      "It causes leaves to fall off the same afternoon",
      "Fill soil instantly freezes the sapwood",
      "It drastically reduces oxygen (O₂) diffusion to shallow absorbing roots and traps carbon dioxide (CO₂) and excess moisture, suffocating the root system",
      "It provides too many nutrients at once"
    ],
    "correctIndex": 2,
    "explanation": "Roots are living respiring tissues that require steady gas exchange through soil macropores. Heavy fill suffocates fine roots, often causing slow decline 2–5 years later.",
    "reference": "Study Guide Ch. 13 • Grade Changes"
  },
  {
    "id": "tc-05",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Lowering the Grade (Cutting)",
    "stem": "What are the two immediate primary impacts of lowering the soil grade (cutting soil away) inside a tree’s root zone?",
    "options": [
      "Higher soil pH and instant leaf scorch from shade",
      "Improved CODIT Wall 4 strength",
      "Direct severing of shallow absorbing/structural roots (destabilizing the tree) AND removal of fertile organic topsoil",
      "Increased topsoil fertility and deeper taproots"
    ],
    "correctIndex": 2,
    "explanation": "Grade cuts slice away both vital water-absorbing roots and structural anchoring buttress roots while exposing infertile subsoil.",
    "reference": "Study Guide Ch. 13 • Grade Changes"
  },
  {
    "id": "tc-06",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Compaction Mitigation Mats",
    "stem": "Heavy construction trucks MUST temporarily cross a narrow edge of a preserved tree’s root zone for two weeks. What temporary ground protection best minimizes soil compaction?",
    "options": [
      "Driving faster so tires spend less time on the soil",
      "Laying 6 to 12 inches of coarse wood-chip mulch topped with interlocking plywood or steel/composite load-distributing mats",
      "Watering the soil daily so it stays muddy and soft",
      "Spreading 2 inches of fine builders sand"
    ],
    "correctIndex": 1,
    "explanation": "A thick bed (6–12\") of coarse wood chips topped by bridging mats spreads axle weight across a wide footprint, protecting underlying soil macropores from collapsing. (Wet soils compact far WORSE than dry soils!)",
    "reference": "ANSI A300 Clause 9 • Root Protection"
  },
  {
    "id": "tc-07",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Post-Construction Fertilization",
    "stem": "A mature maple recently lost 35% of its root zone to driveway construction. Should the arborist apply a high-rate, quick-release nitrogen fertilizer to help it recover quickly?",
    "options": [
      "Yes—high nitrogen immediately regrows severed structural roots",
      "Yes—apply double the normal rate directly on the cut roots",
      "No—quick-release nitrogen increases soil salt stress and stimulates excess top shoot growth that the damaged root system cannot support with water",
      "Only if applied during a drought without irrigation"
    ],
    "correctIndex": 2,
    "explanation": "Root-damaged trees need water, aeration, and mulch—NOT quick-release nitrogen, which draws energy away from root/defense allocation and pushes water-demanding foliage.",
    "reference": "Study Guide Ch. 13 • Post-Construction Care"
  },
  {
    "id": "tc-08",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "TPZ Fencing Requirements",
    "stem": "When should Tree Protection Zone (TPZ) fencing be erected on a construction site, and what activities are prohibited inside it?",
    "options": [
      "Erected only during final landscaping",
      "Painted only with spray paint on the grass",
      "Erected BEFORE any site clearing/grading starts; NO equipment traffic, grading, trenching, material storage, or concrete washout permitted inside",
      "Erected after land clearing; material storage is fine if trucks stay out"
    ],
    "correctIndex": 2,
    "explanation": "Sturdy, signed barrier fencing must be installed prior to demolition/clearing and strictly enforced as an off-limits zone throughout the entire project.",
    "reference": "ANSI A300 Clause 9 • TPZ Fencing"
  },
  {
    "id": "tc-09",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Concrete Washout Hazard",
    "stem": "Why is dumping leftover concrete mixer washout water inside or uphill of a Tree Protection Zone severely damaging to trees?",
    "options": [
      "Concrete slurry is highly ALKALINE (raises soil pH dramatically), seals soil pores into an impervious crust, and causes severe micronutrient lockup and root burn",
      "It softens bedrock under roots",
      "Concrete attracts carpenter ants",
      "Concrete makes soil too acidic (pH 3.5)"
    ],
    "correctIndex": 0,
    "explanation": "Lime-rich concrete washout spikes soil pH (often >9–11), forms a cement-like crust blocking water/oxygen infiltration, and chemically burns fine roots.",
    "reference": "Study Guide Ch. 13 • Site Contaminants"
  },
  {
    "id": "tc-10",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Proper Root Pruning",
    "stem": "When excavation must inevitably encroach near a tree’s root zone, how should roots along the cut line be handled?",
    "options": [
      "Coat cut root ends with asphalt roof tar",
      "Burn the cut root tips with a torch",
      "Expose roots cleanly (e.g., with an air spade) ahead of the backhoe and make clean, sharp cuts with saws or loppers, then keep exposed soil faces moist",
      "Rip and tear them rapidly with backhoe teeth to save labor"
    ],
    "correctIndex": 2,
    "explanation": "Clean cuts compartmentalize much faster and regenerate new roots readily, whereas ragged torn/shattered roots from excavator buckets invite extensive decay back toward the trunk.",
    "reference": "ANSI A300 Clause 12 • Root Management"
  },
  {
    "id": "tc-11",
    "domainId": "trees-construction",
    "difficulty": "hard",
    "topic": "Species Sensitivity Multiplier",
    "stem": "You must set a Tree Protection Zone for a mature, construction-sensitive American beech (Fagus grandifolia) with a 20-inch DBH. Which TPZ multiplier is MOST appropriate?",
    "options": [
      "0.25 ft per inch DBH (5 ft radius)",
      "1.25 to 1.5 ft per inch DBH (25 to 30 ft radius)",
      "0.5 ft per inch DBH (10 ft radius)",
      "Only 3 feet out from the trunk flare"
    ],
    "correctIndex": 1,
    "explanation": "Mature and construction-sensitive species (like American beech, white oak, sugar maple, tulip poplar) require larger multipliers—typically 1.25 to 1.5 ft radius per inch of DBH.",
    "reference": "ISA BMP: Managing Trees During Construction • TPZ Multipliers"
  },
  {
    "id": "tc-12",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Tree Wells & Fill Myths",
    "stem": "A developer plans to add 3 feet of soil grade fill across a lot and proposes building a 4-foot-wide stone \"tree well\" just around a mature oak’s trunk to save it. What is the arborist’s accurate assessment?",
    "options": [
      "A small trunk well completely protects the tree’s entire root system",
      "A small trunk well only keeps fill off the trunk bark—it does NOT supply oxygen to the outer 80%+ of absorbing roots smothered under the fill",
      "Tree wells double root growth",
      "Fill soil has no effect on oaks if the trunk stays dry"
    ],
    "correctIndex": 1,
    "explanation": "Most absorbing roots lie far outside a small trunk well. Without avoiding fill inside the TPZ (or installing an engineered full-root-zone aeration/retaining wall system), the tree will still suffocate.",
    "reference": "Study Guide Ch. 13 • Grade Change Mitigation"
  },
  {
    "id": "tc-13",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Radial Trenching / Vertical Mulching",
    "stem": "Which post-construction remediation technique uses a compressed-air excavation tool to cut narrow spoke-like trenches outward from near the trunk without severing roots, then backfills them with compost and topsoil?",
    "options": [
      "Deep root injection with salt water",
      "Radial trenching (air-spade soil remediation)",
      "Girdle trenching",
      "Subsoil blasting"
    ],
    "correctIndex": 1,
    "explanation": "Radial trenching breaks up compacted soil in spoke channels parallel to outward root growth (minimizing root severing) and introduces oxygenated organic backfill to stimulate new root regeneration.",
    "reference": "Study Guide Ch. 13 • Soil Remediation"
  },
  {
    "id": "tc-14",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Structural Root Stability Zone",
    "stem": "Severing major structural buttress roots on one side within how many trunk diameters of the stem significantly elevates the risk of immediate whole-tree windthrow?",
    "options": [
      "Cutting one side of roots never affects stability",
      "Within 3 to 5 times the trunk diameter (DBH)",
      "Beyond 25 times the trunk diameter",
      "Only within 6 inches of the bark"
    ],
    "correctIndex": 1,
    "explanation": "The Root Plate / Structural Root Zone generally extends ~3–5× trunk diameter from the stem; severing structural roots inside this zone critically compromises mechanical anchorage.",
    "reference": "ANSI A300 Clause 12 • Root Severing & Stability"
  },
  {
    "id": "tc-15",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "Tree Preservation Decisions",
    "stem": "During a pre-construction inventory, you evaluate an overmature, hollow, leaning silver maple situated right where a new house footing is planned. What is often the wisest recommendation?",
    "options": [
      "Top the silver maple by 50% and hope it survives",
      "Ignore it until after the roof is built",
      "Recommend pre-construction removal and replanting appropriate new trees after construction, focusing preservation budget on healthy high-value trees",
      "Spend $20,000 trying to preserve it regardless of severe structural defects"
    ],
    "correctIndex": 2,
    "explanation": "Effective tree preservation prioritizes healthy, structurally sound, tolerant species—removing hazardous or doomed trees BEFORE construction is far safer and less costly than removing them after a house is built.",
    "reference": "Study Guide Ch. 13 • Selecting Trees to Preserve"
  },
  {
    "id": "tc-16",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Delayed Construction Decline",
    "stem": "Why do homeowners often fail to connect construction damage with a tree’s death?",
    "options": [
      "Construction damage only happens in winter",
      "Mature trees live off stored starch reserves for several years, so severe symptoms and death often appear 3 to 7+ years after construction ends",
      "Trees recover completely within 30 days of soil compaction",
      "Construction only kills seedlings, never mature trees"
    ],
    "correctIndex": 1,
    "explanation": "Large trees draw down stored carbohydrates over multiple growing seasons, masking root suffocation or severing until years after the builders have left.",
    "reference": "Study Guide Ch. 13 • Construction Injury"
  },
  {
    "id": "tc-17",
    "domainId": "trees-construction",
    "difficulty": "hard",
    "topic": "Bridging / Pier Foundations",
    "stem": "When a walkway or deck must cross close to a high-value tree’s root system, which engineering design best protects roots from excavation and compaction?",
    "options": [
      "Compacting the native soil to 98% Proctor density first",
      "Building a raised pier-and-beam (bridging) foundation or permeable paver walkway laid over an unexcavated aggregate base above grade",
      "Pouring a 12-inch deep continuous concrete strip footing through the roots",
      "Removing all roots down to 24 inches deep"
    ],
    "correctIndex": 1,
    "explanation": "Bridging piers placed strategically between major roots (located via air excavation) or above-grade permeable surfaces preserve soil aeration and root integrity.",
    "reference": "ANSI A300 Clause 9 • Engineering Alternatives"
  },
  {
    "id": "tc-18",
    "domainId": "trees-construction",
    "difficulty": "exam",
    "topic": "Pre-Construction Pruning",
    "stem": "What type of pruning is commonly performed on preserved trees BEFORE construction equipment arrives on site?",
    "options": [
      "Clearance pruning of low limbs along designated access routes and removal of deadwood/broken hazards so equipment does not rip branches",
      "Heavy crown thinning (40% live foliage removal)",
      "Topping the crown to reduce height by half",
      "Flushing all lower branches into the trunk"
    ],
    "correctIndex": 0,
    "explanation": "Selective clearance pruning ahead of machinery prevents heavy trucks from snapping and tearing bark down limbs along approved haul routes.",
    "reference": "ANSI A300 Clause 9 • Pre-Construction Care"
  }
]
