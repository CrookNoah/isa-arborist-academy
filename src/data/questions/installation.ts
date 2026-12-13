import type { Question } from '../../types'

export const INSTALLATION_QUESTIONS: Question[] = [
  {
    "id": "ie-01",
    "domainId": "installation-establishment",
    "difficulty": "foundational",
    "topic": "Planting Depth & Root Flare",
    "stem": "When planting a balled-and-burlapped (B&B) shade tree in a typical urban clay-loam soil, where should the trunk (root) flare be positioned?",
    "options": [
      "6 inches below grade inside a deep saucer pit",
      "2 to 4 inches below finished soil grade to stabilize the trunk",
      "Exactly level with the top of the burlap regardless of where the first structural roots sit",
      "At or 1 to 2 inches ABOVE finished soil grade, resting on firm undisturbed soil"
    ],
    "correctIndex": 3,
    "explanation": "Planting too deeply suffocates roots and causes stem-girdling roots and basal collar rot. Always locate the true root flare and position it at or slightly above finished grade on firm undisturbed soil.",
    "reference": "ANSI A300 Clause 10 • Planting Depth"
  },
  {
    "id": "ie-02",
    "domainId": "installation-establishment",
    "difficulty": "foundational",
    "topic": "Planting Hole Width",
    "stem": "How wide should a tree planting hole be excavated relative to the root ball diameter?",
    "options": [
      "Twice as deep as the root ball and narrow at the top",
      "Exactly the same width as the root ball for a snug fit",
      "2 to 3 times wider than the root ball, with sloped sides",
      "6 inches wider on each side with vertical glazed walls"
    ],
    "correctIndex": 2,
    "explanation": "A wide, saucer-shaped planting hole (2–3× root ball width) loosens surrounding soil so horizontal roots can rapidly colonize outward where soil oxygen is highest.",
    "reference": "ANSI A300 Clause 10 • Excavation"
  },
  {
    "id": "ie-03",
    "domainId": "installation-establishment",
    "difficulty": "foundational",
    "topic": "Mulching Best Practices",
    "stem": "Which mulching specification complies with ISA Best Management Practices for a newly planted tree?",
    "options": [
      "Fresh uncomposted grass clippings packed 5 inches thick around the collar",
      "6 to 8 inches deep piled tightly against the trunk bark (\"volcano mulching\")",
      "1 inch of black plastic weed barrier topped with river rock touching the bark",
      "2 to 4 inches deep in a wide ring, pulled 2 to 4 inches back from the trunk flare"
    ],
    "correctIndex": 3,
    "explanation": "A 2–4 inch layer of coarse organic mulch kept off the trunk bark conserves moisture, moderates temperature, prevents mower injury, and avoids bark rot and rodent chewing caused by mulch volcanoes.",
    "reference": "Study Guide Ch. 6 • Mulching"
  },
  {
    "id": "ie-04",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Pruning at Planting",
    "stem": "A landscaper suggests pruning 30% of the healthy live crown off a newly planted B&B oak to \"compensate for root loss.\" What does modern ISA research recommend?",
    "options": [
      "Top the central leader by 3 feet",
      "Strip all lower temporary branches immediately",
      "Prune 30–40% of live branches immediately to reduce transpiration",
      "Do NOT prune healthy live foliage at planting; remove only dead, broken, or rubbing branches so leaves produce sugars and auxins needed for root regeneration"
    ],
    "correctIndex": 3,
    "explanation": "Compensatory crown pruning at planting is an outdated myth. Retaining healthy foliage fuels photosynthesis and auxin transport downward to drive rapid new root growth.",
    "reference": "Study Guide Ch. 6 • Post-Planting Pruning"
  },
  {
    "id": "ie-05",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "B&B Packaging Removal",
    "stem": "After positioning a B&B tree in the planting hole, what packaging materials should be removed before final backfilling?",
    "options": [
      "Cut only the top tag and leave the nylon twine tied around the trunk",
      "Remove all soil from the B&B ball to convert it into bare-root stock",
      "Remove all twine/rope from the trunk, remove wire basket and natural burlap from at least the top 1/3 to 1/2 of the ball, and remove all synthetic burlap completely",
      "Leave all twine, wire, and synthetic burlap intact so the ball holds together"
    ],
    "correctIndex": 2,
    "explanation": "Twine left around the trunk will girdle and kill the tree; synthetic burlap never rots and blocks roots; removing the upper 1/3–1/2 of wire and natural burlap lets shallow lateral roots expand freely.",
    "reference": "ANSI A300 Clause 10 • B&B Planting"
  },
  {
    "id": "ie-06",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Container Stock Root Defects",
    "stem": "When removing a 15-gallon tree from a plastic nursery container, you find dense circling roots wrapping around the outside of the root mass. What must you do before planting?",
    "options": [
      "Shave, slice, or tease out the circling outer roots and cut any stem-girdling roots so new roots grow radially outward",
      "Plant the tree 4 inches deeper to hide the circling roots",
      "Plant it untouched so roots are not shocked",
      "Coat the circling roots with rooting hormone and leave them coiled"
    ],
    "correctIndex": 0,
    "explanation": "Uncorrected circling container roots continue coiling as they thicken, eventually becoming fatal stem-girdling roots 5–15 years later. Box-cutting/shaving outer circling roots redirects radial growth.",
    "reference": "Study Guide Ch. 6 • Container-Grown Stock"
  },
  {
    "id": "ie-07",
    "domainId": "installation-establishment",
    "difficulty": "foundational",
    "topic": "Staking & Guying",
    "stem": "If a newly planted tree requires staking due to strong site winds, how should it be staked and when should stakes be removed?",
    "options": [
      "Wrap black electrical tape tightly around the trunk to anchor guy wires",
      "Tie rigidly with bare wire high in the crown and leave permanently for 5 years",
      "Drive a single stake straight through the center of the root ball",
      "Use wide, flexible ties placed low on the trunk allowing gentle sway, and remove within 1 growing season (≤ 1 year)"
    ],
    "correctIndex": 3,
    "explanation": "Allowing the upper trunk to flex in the wind stimulates reaction wood, strong trunk taper, and faster root anchoring. Removing ties within 1 year prevents trunk girdling.",
    "reference": "ANSI A300 Clause 10 • Staking"
  },
  {
    "id": "ie-08",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Backfill Amendments",
    "stem": "Why does ISA guidance generally advise backfilling a planting hole with native excavated site soil rather than heavily amending the hole with rich peat or potting mix?",
    "options": [
      "Amending backfill makes the tree grow too fast",
      "Native soil is always higher in nitrogen than compost",
      "Compost is toxic to tree roots",
      "Heavily amended backfill creates a sharp textural interface (\"bathtub effect\") that alters water movement and discourages roots from growing into native soil"
    ],
    "correctIndex": 3,
    "explanation": "A sharp texture difference between amended pit soil and surrounding clay/silt creates drainage discontinuities (perched water or dry interface) and keeps roots circling inside the pit.",
    "reference": "Study Guide Ch. 6 • Backfilling"
  },
  {
    "id": "ie-09",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "ANSI Z60.1 Root Ball Sizing",
    "stem": "According to ANSI Z60.1 (American Standard for Nursery Stock), approximately how wide should the root ball diameter of a field-dug B&B shade tree be per inch of trunk caliper?",
    "options": [
      "24 inches per inch of caliper",
      "10 to 12 inches per inch of caliper",
      "4 to 6 inches per inch of caliper",
      "Root ball size is independent of trunk caliper"
    ],
    "correctIndex": 1,
    "explanation": "ANSI Z60.1 standardizes B&B root ball width at roughly 10–12 inches of ball diameter per inch of trunk caliper (e.g., a 2-inch caliper tree should have at least a 24-inch root ball).",
    "reference": "ANSI Z60.1 • Nursery Stock Standards"
  },
  {
    "id": "ie-10",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "B&B Handling",
    "stem": "How should a heavy B&B tree ALWAYS be lifted and moved on site?",
    "options": [
      "By supporting the root ball from underneath (never lifting by the trunk)",
      "By wrapping a nylon strap tightly around the lower trunk",
      "By rolling the trunk across gravel",
      "By grabbing the main scaffold limbs"
    ],
    "correctIndex": 0,
    "explanation": "Lifting by the trunk strips bark and tears fragile roots loose inside the root ball, dramatically reducing survival.",
    "reference": "Study Guide Ch. 6 • Handling & Transport"
  },
  {
    "id": "ie-11",
    "domainId": "installation-establishment",
    "difficulty": "foundational",
    "topic": "Bare-Root Stock",
    "stem": "What is the single most critical handling requirement for bare-root nursery trees between digging and planting?",
    "options": [
      "Keep roots cool, shaded, and continuously moist while the tree is dormant",
      "Dip roots in undiluted liquid nitrogen fertilizer",
      "Plant only in mid-July when soil is warmest",
      "Keep roots completely dry so fungi do not grow"
    ],
    "correctIndex": 0,
    "explanation": "Exposed fine roots desiccate and die within minutes of drying sun or wind; bare-root stock must be kept dormant, cool, and moist until planted.",
    "reference": "Study Guide Ch. 6 • Bare-Root Planting"
  },
  {
    "id": "ie-12",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Establishment Timeline",
    "stem": "In temperate climates, approximately how long does it take a newly transplanted tree to regenerate a balanced root system and become fully established?",
    "options": [
      "2 to 3 weeks",
      "1 growing season regardless of size",
      "Approximately 1 year per inch of trunk caliper",
      "10 years per inch of trunk caliper"
    ],
    "correctIndex": 2,
    "explanation": "A useful rule of thumb in temperate regions is roughly 1 year per inch of caliper (faster in warm southern climates with year-round root growth).",
    "reference": "Study Guide Ch. 6 • Establishment"
  },
  {
    "id": "ie-13",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Post-Planting Irrigation",
    "stem": "What is the SINGLE most important maintenance factor determining survival of a newly planted tree during its first two growing seasons?",
    "options": [
      "Consistent, adequate irrigation targeting the root ball and expanding root zone",
      "Wrapping the trunk with white vinyl spiral guards",
      "Spraying antitranspirants every week",
      "Monthly heavy nitrogen fertilization"
    ],
    "correctIndex": 0,
    "explanation": "Up to 90–95% of absorbing roots are lost during B&B harvesting; keeping the root ball consistently moist (without waterlogging) is vital until new roots grow into surrounding soil.",
    "reference": "Study Guide Ch. 6 • Post-Planting Care"
  },
  {
    "id": "ie-14",
    "domainId": "installation-establishment",
    "difficulty": "hard",
    "topic": "Glazed Planting Walls",
    "stem": "When digging a planting pit in wet clay soil with a smooth-bladed spade or mechanical tree auger, what hazard can occur along the pit sidewalls and how is it corrected?",
    "options": [
      "Excessive macropores; stomp walls firmly",
      "Glazing (compacted, slick sidewalls) that impedes water drainage and root penetration; scarify/roughen the walls with a fork or shovel before backfilling",
      "Soil acidification; add sulfur to walls",
      "Loss of bedrock; line walls with gravel"
    ],
    "correctIndex": 1,
    "explanation": "Augers and spades smear wet clay into impervious glazed walls that deflect roots back into the hole; roughening (scarifying) the sides breaks that barrier.",
    "reference": "Study Guide Ch. 6 • Site Preparation"
  },
  {
    "id": "ie-15",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Stem-Girdling Root Symptoms",
    "stem": "A 10-year-old maple has a straight trunk entering the ground like a telephone pole with no visible root flare, a flat side at the base, and early red fall color. What is the most likely underlying problem?",
    "options": [
      "Beneficial root grafting",
      "Excessive potassium fertilization",
      "Deep planting and/or stem-girdling roots compressing the phloem and xylem at the trunk base",
      "Lightning strike damage"
    ],
    "correctIndex": 2,
    "explanation": "A flat-sided base without root flare plus premature autumn coloration and crown dieback are textbook indicators of deep planting and stem-girdling roots.",
    "reference": "Study Guide Ch. 6 • Girdling Roots"
  },
  {
    "id": "ie-16",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Tree Wraps",
    "stem": "What does current ISA research say about routinely wrapping the trunks of all newly planted trees with paper or plastic wraps?",
    "options": [
      "Not routinely recommended—wraps can trap moisture, harbor insects/decay, and girdle trunks if forgotten; use only temporarily for specific sunscald or animal-protection needs",
      "Eliminates the need for mulch",
      "Doubles radial trunk growth",
      "Mandatory on every species for at least 3 years"
    ],
    "correctIndex": 0,
    "explanation": "Routine trunk wrapping offers few benefits and often harms bark when left on too long; use selectively (e.g., winter sunscald on thin-barked maples or rodent/deer guards) and remove promptly.",
    "reference": "Study Guide Ch. 6 • Trunk Protection"
  },
  {
    "id": "ie-17",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Transplanting Large Trees",
    "stem": "When planning to transplant a mature landscape tree using a tree spade, what advance preparation helps encourage compact fibrous root growth inside the future root ball?",
    "options": [
      "Withholding all water for 6 months prior",
      "Heavy topping 2 weeks before moving",
      "Injecting paclobutrazol the day of the move",
      "Root pruning cleanly around the perimeter of the future root ball one to two growing seasons in advance"
    ],
    "correctIndex": 3,
    "explanation": "Advance root pruning cuts long lateral roots inside the future ball line, stimulating dense new fibrous absorbing roots close to the trunk before digging.",
    "reference": "ANSI A300 Clause 10 • Transplanting"
  },
  {
    "id": "ie-18",
    "domainId": "installation-establishment",
    "difficulty": "exam",
    "topic": "Palm Transplanting",
    "stem": "Unlike broadleaf trees, why are mature palms often successfully transplanted with relatively small root balls during warm summer months?",
    "options": [
      "Palms do not require water to survive",
      "Palms regenerate adventitious roots directly from the root initiation zone at the trunk base fastest in warm soils",
      "Palms store all roots inside their fronds",
      "Palms have deep taproots that never get cut"
    ],
    "correctIndex": 1,
    "explanation": "Many palms regenerate brand-new adventitious roots from the root initiation zone at the base of the trunk—and warm soil temperatures accelerate this root regeneration.",
    "reference": "Study Guide Ch. 6 • Palm Installation"
  }
]
