import type { Question } from '../../types'

export const TREES_CONSTRUCTION_QUESTIONS: Question[] = [
  {
    "id": "tc-01",
    "domainId": "trees-construction",
    "difficulty": "foundational",
    "topic": "Project Planning Phase",
    "stem": "When is the MOST effective time to involve a Certified Arborist in a land development or building construction project?",
    "options": [
      "Immediately after rough site clearing and demolition, once building footprints and access roads are staked on the ground",
      "Right before utility trenching and foundation excavation begin, so root pruning can be scheduled around heavy equipment",
      "During the final landscape installation phase, when soil remediation and post-construction pruning can be scoped together",
      "During initial site design and planning, before building layouts, utility corridors, and grading plans are finalized"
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
      "18 feet radius (36 feet diameter)",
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
      "Directional boring or tunneling beneath the primary root zone at least 24 to 36 inches deep",
      "Open-cut trenching along the dripline perimeter with a narrow chain trencher and immediate backfilling",
      "Excavating a shallow 12-inch open trench through the root zone and wrapping severed roots in wet burlap",
      "Rerouting an open trench straight past the trunk flare at 4 feet out to shorten the total linear footage"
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
      "It raises soil pH above 8.5 immediately, locking up iron and manganese and causing rapid chlorosis",
      "It insulates the upper soil horizon, preventing winter dormancy chill requirements from being met",
      "It restricts oxygen diffusion to shallow absorbing roots and traps carbon dioxide and excess moisture",
      "It leaches excess nitrogen and phosphorus into the subsoil, stimulating unsustainable shoot growth"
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
      "Rapid elevation of soil pH in exposed subsoil and sudden sunscald injury to the upper canopy foliage",
      "Compaction of the deeper C horizon and accelerated breakdown of mycorrhizal networks from UV exposure",
      "Severing shallow absorbing and structural roots while removing the fertile organic topsoil layer",
      "Increased subsoil drainage rates that cause immediate drought wilt and reduced lateral branch taper"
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
      "Irrigating the crossing lane daily to keep the soil pliable and reduce tire shear on surface roots",
      "Spreading 6 to 12 inches of coarse wood-chip mulch topped with interlocking plywood or composite mats",
      "Applying a 2-inch leveling layer of fine washed builder's sand compacted with a plate tamper before traffic",
      "Installing landscape fabric covered with 3 inches of pea gravel and restricting trucks to low speeds"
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
      "Yes—high nitrogen stimulates rapid adventitious root regeneration along the severed excavation face",
      "Yes—applying a double rate of quick-release nitrogen offsets the lost nutrient uptake area immediately",
      "No—it elevates soil salt stress and drives excess shoot growth the damaged roots cannot support",
      "Only if paired with deep-root injection at high pressure to force nutrients past compacted soil layers"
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
      "Installed after rough grading is finished; heavy machinery is prohibited, though temporary material staging is allowed",
      "Installed before foundation pouring begins; excavation is prohibited, while lightweight utility trenching is permitted",
      "Installed before any site clearing or grading; no equipment, grading, trenching, storage, or washout is permitted",
      "Installed during final site landscaping; foot traffic and topsoil stockpiling are permitted outside the dripline"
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
      "It is highly alkaline, seals soil pores into an impervious crust, and causes micronutrient lockup and root burn",
      "It sharply lowers soil pH below 4.5, mobilizing toxic aluminum ions and dissolving beneficial mycorrhizal fungi",
      "It introduces petroleum-based curing solvents that translocate into the xylem and trigger vascular wilt",
      "It chelates soil calcium and magnesium, causing clay particles to disperse and collapse subsurface drainage"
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
      "Sever roots quickly with a sharp excavator bucket, then seal all cut faces with asphalt-based wound dressing",
      "Leave torn roots intact along the trench wall and backfill immediately with coarse gravel to promote aeration",
      "Expose roots cleanly ahead of excavation, make sharp cuts with saws or loppers, and keep the cut face moist",
      "Excavate 12 inches past the final grade line, strip bark from exposed roots, and apply a slow-release fertilizer"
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
      "0.5 to 0.75 ft per inch DBH (10 to 15 ft radius)",
      "1.25 to 1.5 ft per inch DBH (25 to 30 ft radius)",
      "0.75 to 1.0 ft per inch DBH (15 to 20 ft radius)",
      "0.25 to 0.5 ft per inch DBH (5 to 10 ft radius)"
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
      "A stone trunk well adequately ventilates the entire root system as long as perforated drain tile is placed at its base",
      "It only keeps fill off the trunk bark and fails to supply oxygen to the outer absorbing roots buried under the fill",
      "It prevents stem girdling roots from forming, while the oak's deep taproot compensates for buried lateral roots",
      "It is effective for white and red oaks provided the fill soil is sandy loam and compacted in 6-inch lifts"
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
      "Vertical mulching with auger-drilled grid holes",
      "Radial trenching (air-spade soil remediation)",
      "Subsoil fracturing with pressurized liquid injection",
      "Perimeter root-collar excavation and soil replacement"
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
      "Within 1 to 2 times the trunk diameter (DBH)",
      "Within 3 to 5 times the trunk diameter (DBH)",
      "Within 8 to 10 times the trunk diameter (DBH)",
      "Within 12 to 15 times the trunk diameter (DBH)"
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
      "Install steel cabling and a reduced TPZ around the trunk, then monitor for decline after construction ends",
      "Perform a 35% crown reduction and root-prune the footing side to shift the center of gravity away from the house",
      "Recommend pre-construction removal and post-construction replanting, focusing preservation funds on healthy trees",
      "Retain the tree through framing to provide jobsite shade, then reassess its stability during final landscaping"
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
      "Construction injuries mainly affect dormant winter buds, so canopy thinning is mistaken for late spring frost",
      "Mature trees draw on stored starch reserves for years, so severe decline often appears 3 to 7+ years later",
      "Compacted soils temporarily boost moisture retention, producing lush initial growth that masks root rot",
      "Root severing only causes visible symptoms after a secondary fungal pathogen colonizes the upper crown"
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
      "Excavating 8 inches of topsoil, compacting the subgrade to 95% Proctor density, and pouring a reinforced slab",
      "Using a raised pier-and-beam bridging foundation or permeable pavers set on an unexcavated aggregate base",
      "Installing a continuous 12-inch-deep concrete strip footing lined with root barrier fabric along both sides",
      "Cutting all surface roots cleanly to a 10-inch depth and backfilling with structural soil before paving"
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
      "Selective clearance pruning along access routes and removal of deadwood or broken limbs to prevent tearing",
      "Heavy crown thinning removing 35% to 40% of live foliage to offset anticipated water loss from root cutting",
      "Crown reduction across the entire upper canopy to lower wind sail before nearby windbreak trees are cleared",
      "Raising the entire canopy symmetrically to 16 feet on all sides so grading equipment can pass beneath"
    ],
    "correctIndex": 0,
    "explanation": "Selective clearance pruning ahead of machinery prevents heavy trucks from snapping and tearing bark down limbs along approved haul routes.",
    "reference": "ANSI A300 Clause 9 • Pre-Construction Care"
  }
]
