import type { Question } from '../../types'

export const TREE_ID_SELECTION_QUESTIONS: Question[] = [
  {
    "id": "id-01",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "Leaf & Bud Arrangement",
    "stem": "Which group of trees ALL share OPPOSITE leaf and bud arrangement (remembered by MADCapHorse)?",
    "options": [
      "Oak, Elm, Birch, Cherry",
      "Pine, Spruce, Oak, Sweetgum",
      "Hickory, Walnut, Beech, Sycamore",
      "Maple, Ash, Dogwood, Buckeye/Horsechestnut"
    ],
    "correctIndex": 3,
    "explanation": "MADCapHorse identifies opposite-arranged genera: Maple (Acer), Ash (Fraxinus), Dogwood (Cornus), Caprifoliaceae (Viburnum), and Horsechestnut/Buckeye (Aesculus).",
    "reference": "Study Guide Ch. 2 • Tree Identification"
  },
  {
    "id": "id-02",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "Simple vs. Compound Leaves",
    "stem": "What is the most reliable anatomical feature used to distinguish a simple leaf from an individual leaflet of a compound leaf?",
    "options": [
      "Leaflets always have smooth margins",
      "Simple leaves are always larger than leaflets",
      "Compound leaves only grow on evergreens",
      "An axillary bud is present at the base of the petiole of an entire leaf, never at the base of an individual leaflet"
    ],
    "correctIndex": 3,
    "explanation": "Check the node along the twig: an axillary bud sits in the axil of a true leaf (whether simple or compound), whereas individual leaflets along a rachis lack buds at their bases.",
    "reference": "Study Guide Ch. 2 • Leaf Morphology"
  },
  {
    "id": "id-03",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "Binomial Nomenclature",
    "stem": "Which scientific name and cultivar format is written CORRECTLY according to international botanical nomenclature?",
    "options": [
      "Acer Rubrum 'october glory'",
      "Acer rubrum 'October Glory' (with Acer rubrum italicized and cultivar upright in single quotes)",
      "ACER RUBRUM (October Glory)",
      "acer Rubrum \"October Glory\""
    ],
    "correctIndex": 1,
    "explanation": "Genus is capitalized, specific epithet is lowercase, both italicized; Cultivar names are capitalized, upright (non-italic), and enclosed in single quotation marks.",
    "reference": "Study Guide Ch. 2 • Taxonomy"
  },
  {
    "id": "id-04",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Conifer Identification",
    "stem": "An evergreen conifer has stiff, four-sided (square) single needles attached to tiny woody pegs along the twig, and cones that hang downward. Which genus is it?",
    "options": [
      "Pinus (Pine)",
      "Taxodium (Baldcypress)",
      "Abies (Fir)",
      "Picea (Spruce)"
    ],
    "correctIndex": 3,
    "explanation": "Spruces (Picea) have sharp, square needles mounted on woody pegs (sterigmata) and pendant cones. Firs (Abies) have flat soft needles with suction-cup scars and upright cones. Pines (Pinus) have needle bundles.",
    "reference": "Study Guide Ch. 2 • Conifer ID"
  },
  {
    "id": "id-05",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Alkaline Soil Selection",
    "stem": "A municipal sidewalk pit has compacted soil with a pH of 7.9. Planting which species here will MOST likely result in severe iron/manganese chlorosis?",
    "options": [
      "Honeylocust (Gleditsia triacanthos)",
      "Bur oak (Quercus macrocarpa)",
      "Pin oak (Quercus palustris)",
      "Hackberry (Celtis occidentalis)"
    ],
    "correctIndex": 2,
    "explanation": "Pin oak (and red maple/river birch) is notorious for developing severe interveinal iron chlorosis in high-pH alkaline urban soils (concrete leaching raises sidewalk pH).",
    "reference": "Study Guide Ch. 6 • Species-Site Matching"
  },
  {
    "id": "id-06",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "USDA Hardiness Zones",
    "stem": "What climate measurement defines the USDA Plant Hardiness Zone Map?",
    "options": [
      "Peak summer afternoon heat index",
      "Average annual extreme minimum winter temperature",
      "Average spring wind speed",
      "Annual total rainfall"
    ],
    "correctIndex": 1,
    "explanation": "USDA Hardiness Zones divide regions into 10 °F bands (and 5 °F a/b subzones) based on average annual extreme minimum winter temperature.",
    "reference": "Study Guide Ch. 6 • Hardiness"
  },
  {
    "id": "id-07",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "Utility-Compatible Trees",
    "stem": "When selecting trees to plant directly beneath overhead electrical distribution lines, mature tree height should generally not exceed:",
    "options": [
      "45 feet",
      "25 feet",
      "60 feet",
      "10 feet"
    ],
    "correctIndex": 1,
    "explanation": "Small ornamental species maturing at ≤ 25 feet prevent future utility conflicts, expensive line-clearance pruning, and deformed crowns.",
    "reference": "Study Guide Ch. 6 • Right Tree, Right Place"
  },
  {
    "id": "id-08",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Taxonomic Hierarchy",
    "stem": "Two trees share the same GENUS (e.g., Quercus alba and Quercus rubra) but different specific epithets. Which statement is true?",
    "options": [
      "They must be identical clones",
      "They automatically belong to the same botanical Family (Fagaceae) and share closely related characteristics",
      "They cannot grow in the same climate zone",
      "One is a conifer and one is a broadleaf"
    ],
    "correctIndex": 1,
    "explanation": "In the hierarchy Kingdom → Phylum → Class → Order → Family → Genus → Species, any two species sharing a Genus automatically share the same Family and higher ranks.",
    "reference": "Study Guide Ch. 2 • Taxonomy"
  },
  {
    "id": "id-09",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Gymnosperm Exception",
    "stem": "Which well-known urban street tree is a deciduous GYMNOSPERM with distinctive fan-shaped leaves and foul-smelling fleshy seeds on female trees?",
    "options": [
      "Ginkgo biloba (Maidenhair tree)",
      "Liquidambar styraciflua (Sweetgum)",
      "Zelkova serrata (Japanese zelkova)",
      "Tilia cordata (Littleleaf linden)"
    ],
    "correctIndex": 0,
    "explanation": "Ginkgo biloba is an ancient deciduous gymnosperm (naked seeds, not enclosed in true fruit). Male cultivars are planted in cities to avoid messy, butyric-acid smelling seeds.",
    "reference": "Study Guide Ch. 2 • Gymnosperms"
  },
  {
    "id": "id-10",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Urban Site Constraints",
    "stem": "In heavily paved downtown streetscapes, what below-ground factor is most frequently the #1 constraint limiting mature tree size and lifespan?",
    "options": [
      "Lack of synthetic fertilizer",
      "Excessive earthworm populations",
      "Too much shade from buildings",
      "Insufficient uncompacted soil volume for root growth, water, and oxygen"
    ],
    "correctIndex": 3,
    "explanation": "Inadequate uncompacted soil volume restricts root expansion and available moisture, causing premature decline—solved via structural soils, suspended pavements (Silva Cells), or shared soil trenches.",
    "reference": "Study Guide Ch. 6 • Site Analysis"
  },
  {
    "id": "id-11",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Hybrids vs. Varieties",
    "stem": "In the botanical name Platanus × acerifolia (London planetree), what does the multiplication symbol (\"×\") signify?",
    "options": [
      "An interspecific hybrid cross between two parent species",
      "A patented grafted cultivar",
      "A dwarf weeping mutation",
      "An invasive regulated species"
    ],
    "correctIndex": 0,
    "explanation": "The \"×\" denotes a hybrid (here, between American sycamore Platanus occidentalis and Oriental planetree Platanus orientalis).",
    "reference": "Study Guide Ch. 2 • Nomenclature"
  },
  {
    "id": "id-12",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Leaf Margins & Venation",
    "stem": "A leaf with a smooth, completely untoothed outer edge is described as having what type of margin?",
    "options": [
      "Serrate",
      "Doubly serrate",
      "Entire",
      "Crenate"
    ],
    "correctIndex": 2,
    "explanation": "\"Entire\" describes a smooth margin without teeth or lobes (e.g., southern magnolia, live oak, redbud). Serrate = saw-toothed; Crenate = rounded scallops.",
    "reference": "Study Guide Ch. 2 • Morphology"
  },
  {
    "id": "id-13",
    "domainId": "tree-id-selection",
    "difficulty": "hard",
    "topic": "Oak Subgroups",
    "stem": "How do leaves of the White Oak group generally differ from leaves of the Red Oak group?",
    "options": [
      "White oaks are always evergreen; red oaks are always deciduous",
      "White oaks have compound leaves; red oaks have simple leaves",
      "White oaks have opposite leaves; red oaks have alternate leaves",
      "White oaks have rounded lobes without bristle tips; red oaks have pointed lobes ending in bristle tips"
    ],
    "correctIndex": 3,
    "explanation": "White oaks (Quercus alba, Q. macrocarpa) have rounded, bristle-free lobes (and acorns maturing in 1 year); Red oaks (Q. rubra, Q. palustris) have pointed bristle-tipped lobes (and are far more rapidly killed by Oak Wilt!).",
    "reference": "Study Guide Ch. 2 • Tree ID"
  },
  {
    "id": "id-14",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Dichotomous Keys",
    "stem": "How does a dichotomous identification key work?",
    "options": [
      "By sorting trees alphabetically by common name",
      "By analyzing DNA barcodes in the field",
      "By presenting a sequence of paired, mutually exclusive contrasting choices (\"couplets\") that narrow down to a single species",
      "By matching bark color against a single chart"
    ],
    "correctIndex": 2,
    "explanation": "Dichotomous (\"divided into two\") keys offer sequential pairs of contrasting morphological statements until the plant is identified.",
    "reference": "Study Guide Ch. 2 • Identification Keys"
  },
  {
    "id": "id-15",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Acclimation vs. Hardiness",
    "stem": "A tree species is genetically rated hardy to USDA Zone 5, yet a nursery specimen shipped from a mild winter climate dies during an early November freeze in Zone 5. Why?",
    "options": [
      "The tree failed to undergo proper seasonal acclimation (hardening off) before the sudden freeze",
      "It lacked mycorrhizae in the container",
      "The USDA zone map was wrong",
      "It had too much nitrogen removed"
    ],
    "correctIndex": 0,
    "explanation": "Hardiness is genetic cold potential, while acclimation is the physiological process triggered by shortening photoperiod and cooling temperatures that prepares tissues for freezing.",
    "reference": "Study Guide Ch. 6 • Acclimation"
  },
  {
    "id": "id-16",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Functional Selection",
    "stem": "Which functional attribute is MOST important when selecting a tree for a narrow urban street median exposed to winter road de-icing salts and reflected asphalt heat?",
    "options": [
      "Shallow aggressive surface buttress roots",
      "High salt tolerance, drought/heat tolerance, and narrow upright or high-clearance crown habit",
      "Heavy fleshy fruit production",
      "Low pendulous branching down to the ground"
    ],
    "correctIndex": 1,
    "explanation": "Tough median sites demand salt, heat, and drought tolerance plus structural form that clears traffic sightlines and vehicle envelopes.",
    "reference": "Study Guide Ch. 6 • Tree Selection"
  },
  {
    "id": "id-17",
    "domainId": "tree-id-selection",
    "difficulty": "hard",
    "topic": "Whorled Leaf Arrangement",
    "stem": "When three or more leaves emerge from a single node around a twig (as in Catalpa), the leaf arrangement is termed:",
    "options": [
      "Pinnate",
      "Alternate",
      "Opposite",
      "Whorled"
    ],
    "correctIndex": 3,
    "explanation": "Whorled arrangement places 3+ leaves at the same node (e.g., Catalpa speciosa).",
    "reference": "Study Guide Ch. 2 • Leaf Arrangement"
  },
  {
    "id": "id-18",
    "domainId": "tree-id-selection",
    "difficulty": "exam",
    "topic": "Pine Needle Bundles",
    "stem": "Which native North American pine is readily identified by having soft blue-green needles grouped in bundles (fascicles) of FIVE?",
    "options": [
      "Red pine (Pinus resinosa)",
      "Scots pine (Pinus sylvestris)",
      "Austrian pine (Pinus nigra)",
      "Eastern white pine (Pinus strobus)"
    ],
    "correctIndex": 3,
    "explanation": "Easy memory cue: W-H-I-T-E has 5 letters → Eastern White Pine (Pinus strobus) has 5 needles per fascicle.",
    "reference": "Study Guide Ch. 2 • Conifer ID"
  }
]
