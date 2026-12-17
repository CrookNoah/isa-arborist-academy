import type { Question } from '../../types'

export const TREE_BIOLOGY_QUESTIONS: Question[] = [
  {
    "id": "bio-01",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "CODIT Walls",
    "stem": "In Dr. Alex Shigo’s CODIT model, which wall is the STRONGEST overall and prevents decay from spreading outward into new wood formed after wounding?",
    "options": [
      "Wall 1 (plugging of vertical xylem vessels and tracheids)",
      "Wall 4 (the barrier zone formed by the cambium)",
      "Wall 2 (latewood cells at annual growth ring boundaries)",
      "Wall 3 (living ray parenchyma cells resisting spread)"
    ],
    "correctIndex": 1,
    "explanation": "Wall 4 (the Barrier Zone) is chemically and anatomically distinct tissue formed by the cambium after injury. It is the strongest CODIT wall, isolating old decayed wood from new outer sapwood.",
    "reference": "Study Guide Ch. 1 • CODIT"
  },
  {
    "id": "bio-02",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "CODIT Walls",
    "stem": "Which CODIT wall is the WEAKEST, explaining why wood decay columns typically spread fastest vertically up and down a trunk?",
    "options": [
      "Wall 1",
      "Wall 4",
      "Wall 2",
      "Wall 3"
    ],
    "correctIndex": 0,
    "explanation": "Wall 1 resists vertical movement by plugging vascular conduits with tyloses or gums, and is the weakest of the four CODIT walls.",
    "reference": "Study Guide Ch. 1 • CODIT"
  },
  {
    "id": "bio-03",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Vascular Cambium",
    "stem": "What tissues does the vascular cambium produce during secondary (diameter) growth?",
    "options": [
      "Stomata to the outside and ray parenchyma to the inside",
      "Phloem to the inside and functional xylem to the outside",
      "Xylem to the inside and phloem to the outside",
      "Outer bark to the inside and heartwood to the outside"
    ],
    "correctIndex": 2,
    "explanation": "The vascular cambium is a thin meristematic sheath that divides to form new xylem (wood) inward and new phloem (inner bark) outward each season.",
    "reference": "Study Guide Ch. 1 • Tree Anatomy"
  },
  {
    "id": "bio-04",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Reaction Wood",
    "stem": "A leaning red oak (an angiosperm) and a leaning eastern white pine (a gymnosperm) both develop reaction wood to right themselves. Where and what type of reaction wood forms in each?",
    "options": [
      "Oak forms compression wood on the lower side; pine forms tension wood on the upper side",
      "Both species form tension wood along the lower side to push the trunk upright",
      "Oak forms tension wood on the upper side; pine forms compression wood on the lower side",
      "Both species form compression wood along the upper side to pull the trunk upright"
    ],
    "correctIndex": 2,
    "explanation": "Hardwoods (angiosperms) form TENSION wood on the UPPER side of leaning stems to pull them upright; conifers (gymnosperms) form COMPRESSION wood on the LOWER side to push them upright.",
    "reference": "Study Guide Ch. 1 • Reaction Wood"
  },
  {
    "id": "bio-05",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Phloem Function",
    "stem": "Girdling a tree trunk completely through the bark and inner bark (phloem) without cutting deeply into the sapwood eventually kills the tree primarily because:",
    "options": [
      "Bark lenticels can no longer absorb atmospheric carbon dioxide for the stem",
      "Loss of outer periderm eliminates structural tensile strength overnight",
      "Water and mineral transport upward through the xylem ceases immediately",
      "Photosynthates from the leaves can no longer move downward to the roots"
    ],
    "correctIndex": 3,
    "explanation": "Phloem conducts carbohydrates downward from source (leaves) to sink (roots). When severed around the entire circumference, roots starve and die, eventually ending water uptake.",
    "reference": "Study Guide Ch. 1 • Vascular Transport"
  },
  {
    "id": "bio-06",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Symplast vs. Apoplast",
    "stem": "The interconnected network of LIVING cells inside a tree (including phloem, cambium, and ray parenchyma) is known as the:",
    "options": [
      "Periderm",
      "Apoplast",
      "Symplast",
      "Tracheid matrix"
    ],
    "correctIndex": 2,
    "explanation": "The symplast is the living cellular network responsible for storage, defense, and carbohydrate transport; the apoplast is the non-living water-conducting framework (xylem vessels/tracheids and cell walls).",
    "reference": "Study Guide Ch. 1 • Anatomy"
  },
  {
    "id": "bio-07",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Ray Parenchyma",
    "stem": "What are the two primary functions of wood RAYS in a tree trunk?",
    "options": [
      "Vertical water conduction upward and seasonal outer bark shedding",
      "Resisting vertical decay spread by plugging vessels (CODIT Wall 1)",
      "Light-driven photosynthesis and daytime stomatal gas exchange",
      "Radial transport of carbohydrates across rings and starch storage"
    ],
    "correctIndex": 3,
    "explanation": "Rays are living parenchyma sheets running radially across growth rings; they transport carbohydrates laterally, store energy, and form CODIT Wall 3 (resisting tangential decay spread).",
    "reference": "Study Guide Ch. 1 • Wood Anatomy"
  },
  {
    "id": "bio-08",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Gas Exchange",
    "stem": "Which microscopic leaf structures regulate gas exchange and water vapor loss, and what cells control their opening and closing?",
    "options": [
      "Tyloses controlled by vessel elements",
      "Lenticels controlled by cork cells",
      "Petioles controlled by abscission cells",
      "Stomata controlled by guard cells"
    ],
    "correctIndex": 3,
    "explanation": "Stomata (mostly on lower leaf surfaces) allow CO₂ in and O₂/water vapor out; pairs of guard cells expand or shrink based on turgor pressure (and abscisic acid) to open or close them.",
    "reference": "Study Guide Ch. 1 • Leaf Physiology"
  },
  {
    "id": "bio-09",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Hormones",
    "stem": "Which plant hormone is synthesized primarily in shoot tips, moves downward to suppress lateral bud growth (apical dominance), and stimulates root initiation?",
    "options": [
      "Cytokinin",
      "Abscisic acid",
      "Auxin",
      "Ethylene"
    ],
    "correctIndex": 2,
    "explanation": "Auxin (indoleacetic acid) is produced in apical shoot tips and suppresses lateral buds below it (apical dominance) while promoting root growth. Cytokinins are made in roots and stimulate shoots.",
    "reference": "Study Guide Ch. 1 • Plant Hormones"
  },
  {
    "id": "bio-10",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Crown Architecture",
    "stem": "Trees such as spruces, pines, and sweetgums that maintain a strong single central leader with conical form exhibit which growth habit?",
    "options": [
      "Decurrent",
      "Fastigiate",
      "Weeping",
      "Excurrent"
    ],
    "correctIndex": 3,
    "explanation": "Excurrent trees have strong apical control producing a dominant central leader. Decurrent trees (oaks, elms, maples) lose apical control as they mature, creating broad, spreading crowns.",
    "reference": "Study Guide Ch. 1 • Tree Form"
  },
  {
    "id": "bio-11",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Monocot Biology",
    "stem": "Why do climbing spikes cause permanent, non-closing wounds on palm trunks?",
    "options": [
      "Palms lack a vascular cambium and cannot form woundwood or Wall 4",
      "Palms compartmentalize trunk wounds only during active summer growth",
      "Spikes sever the central pith, which is the palm’s sole water conduit",
      "Palms lack lignin in their vascular bundles, preventing callus closure"
    ],
    "correctIndex": 0,
    "explanation": "Palms have scattered vascular bundles and no vascular cambium; they do not form annual growth rings, woundwood, or Wall 4 barriers.",
    "reference": "Study Guide Ch. 1 • Monocots"
  },
  {
    "id": "bio-12",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Root System Distribution",
    "stem": "In a typical mature urban shade tree, where are the vast majority of fine absorbing roots located?",
    "options": [
      "Three to six feet deep directly beneath the trunk as a dominant taproot",
      "In the top 6 to 12 inches of soil, extending 2–3× beyond the dripline",
      "Strictly inside the canopy dripline at a uniform depth of 24–36 inches",
      "Evenly distributed throughout the soil profile down to 10–15 feet deep"
    ],
    "correctIndex": 1,
    "explanation": "Absorbing roots require abundant oxygen and moisture, concentrating in the top 12 inches of soil and spreading far beyond the dripline.",
    "reference": "Study Guide Ch. 1 • Root Systems"
  },
  {
    "id": "bio-13",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Photosynthesis vs. Respiration",
    "stem": "Which statement accurately compares photosynthesis and cellular respiration in trees?",
    "options": [
      "Trees halt cellular respiration during winter dormancy until budbreak returns",
      "Photosynthesis makes glucose using light; respiration uses O₂ day and night",
      "Photosynthesis runs continuously in roots; respiration occurs only in sunlit leaves",
      "Respiration releases oxygen as a byproduct while photosynthesis consumes oxygen"
    ],
    "correctIndex": 1,
    "explanation": "Every living cell (including roots and dormant winter cambium) respires continuously using oxygen to convert sugars into usable energy.",
    "reference": "Study Guide Ch. 1 • Physiology"
  },
  {
    "id": "bio-14",
    "domainId": "tree-biology",
    "difficulty": "hard",
    "topic": "Ring-Porous vs. Diffuse-Porous",
    "stem": "Ring-porous hardwoods (such as red oak and elm) are particularly vulnerable to vascular wilt fungi because:",
    "options": [
      "They lack functional stomata along the lower epidermis of mature leaves",
      "They rely heavily on the outermost ring of large earlywood vessels for water",
      "Their sapwood lacks ray parenchyma needed to form CODIT Wall 3 barriers",
      "They conduct water exclusively through narrow tracheids without vessel pits"
    ],
    "correctIndex": 1,
    "explanation": "Ring-porous species conduct most of their water through large spring earlywood vessels in the outermost annual ring; when fungi/tyloses plug those vessels, rapid crown wilting ensues.",
    "reference": "Study Guide Ch. 1 • Xylem Anatomy"
  },
  {
    "id": "bio-15",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Osmosis & Salt Damage",
    "stem": "How does excessive de-icing salt or over-fertilization in the root zone injure tree roots via osmosis?",
    "options": [
      "Excess chloride converts stored root starch into insoluble cellulose",
      "High soil solutes lower water potential, pulling water out of root cells",
      "High sodium concentrations force excess water into roots until cells rupture",
      "Dissolved salts directly neutralize chlorophyll inside cortical root cells"
    ],
    "correctIndex": 1,
    "explanation": "Water moves by osmosis from higher water potential to lower water potential. High salt concentration makes soil water potential lower than root cells, preventing uptake or drawing water out.",
    "reference": "Study Guide Ch. 1 • Water Relations"
  },
  {
    "id": "bio-16",
    "domainId": "tree-biology",
    "difficulty": "foundational",
    "topic": "Bark Gas Exchange",
    "stem": "Small raised openings in the bark of branches and trunks (especially prominent on cherries and birches) that permit gas exchange are called:",
    "options": [
      "Mycorrhizae",
      "Stomata",
      "Lenticels",
      "Nodes"
    ],
    "correctIndex": 2,
    "explanation": "Lenticels are porous openings in the periderm (bark) allowing oxygen to diffuse into living inner bark and cambial tissues.",
    "reference": "Study Guide Ch. 1 • Bark Anatomy"
  },
  {
    "id": "bio-17",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Autumn Leaf Drop",
    "stem": "What specialized cellular layer forms at the base of a deciduous leaf petiole in autumn to enable controlled leaf drop and seal off the scar?",
    "options": [
      "Apical meristem",
      "Abscission zone",
      "Cortex sheath",
      "Vascular cambium"
    ],
    "correctIndex": 1,
    "explanation": "Triggered by shorter days and cooler temperatures, the abscission zone develops a separation layer and protective corky scar before the leaf detaches.",
    "reference": "Study Guide Ch. 1 • Leaf Abscission"
  },
  {
    "id": "bio-18",
    "domainId": "tree-biology",
    "difficulty": "hard",
    "topic": "Heartwood vs. Sapwood",
    "stem": "Which statement correctly distinguishes heartwood from sapwood?",
    "options": [
      "Heartwood is living, actively conducting outer wood; sapwood is dead inner wood",
      "Sapwood conducts water with living parenchyma; heartwood is non-conducting inner wood",
      "Heartwood transports sugars downward from leaves while sapwood moves water upward",
      "Sapwood forms only in young trees and converts completely to heartwood at maturity"
    ],
    "correctIndex": 1,
    "explanation": "As sapwood ages inward, living parenchyma cells die and deposit phenolic extractives/resins, forming non-conducting heartwood that provides structural support and natural decay resistance.",
    "reference": "Study Guide Ch. 1 • Wood Structure"
  },
  {
    "id": "bio-19",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Conifer Water Conduction",
    "stem": "Conifers (gymnosperms) lack wide vessel elements and instead conduct water vertically primarily through narrower, overlapping cells called:",
    "options": [
      "Sieve tube elements",
      "Tracheids",
      "Companion cells",
      "Guard cells"
    ],
    "correctIndex": 1,
    "explanation": "Gymnosperms rely on tracheids for both water conduction and structural support; angiosperms possess both tracheids/fibers and wider, open-ended vessels.",
    "reference": "Study Guide Ch. 1 • Xylem Cells"
  },
  {
    "id": "bio-20",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Drought Hormone",
    "stem": "During severe water stress, which plant hormone signals leaf guard cells to close stomata to conserve water?",
    "options": [
      "Cytokinin",
      "Abscisic acid (ABA)",
      "Gibberellin",
      "Auxin"
    ],
    "correctIndex": 1,
    "explanation": "Abscisic acid (ABA) is produced under drought stress and triggers guard cells to lose turgor and close stomata, sharply reducing transpiration.",
    "reference": "Study Guide Ch. 1 • Stress Physiology"
  },
  {
    "id": "bio-21",
    "domainId": "tree-biology",
    "difficulty": "hard",
    "topic": "Meristems",
    "stem": "Primary growth (increase in shoot and root LENGTH) is driven by which type of meristem?",
    "options": [
      "Vascular cambium (lateral meristem)",
      "Intercalary ray parenchyma cells",
      "Apical meristems at shoot and root tips",
      "Cork cambium (phellogen layer)"
    ],
    "correctIndex": 2,
    "explanation": "Apical meristems produce primary elongation growth at shoot/root tips; lateral meristems (vascular cambium and cork cambium) produce secondary radial/diameter growth.",
    "reference": "Study Guide Ch. 1 • Growth & Meristems"
  },
  {
    "id": "bio-22",
    "domainId": "tree-biology",
    "difficulty": "exam",
    "topic": "Transpiration Pull",
    "stem": "What primary physical force pulls water upward hundreds of feet from roots to canopy leaves in tall trees?",
    "options": [
      "Positive root pressure generated by active mineral uptake in fine roots",
      "Capillary rise through wide non-living heartwood vessels in the trunk",
      "Active osmotic pumping driven by living sieve-tube cells in the phloem",
      "Transpirational pull (cohesion-tension) driven by stomatal evaporation"
    ],
    "correctIndex": 3,
    "explanation": "As water evaporates from stomata during transpiration, negative pressure (tension) pulls an unbroken cohesive column of water molecules upward through xylem conduits.",
    "reference": "Study Guide Ch. 1 • Water Transport"
  }
]
