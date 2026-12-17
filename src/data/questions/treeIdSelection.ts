import type { Question } from '../../types'

export const TREE_ID_SELECTION_QUESTIONS: Question[] = [
  {
    "id": "id-01",
    "domainId": "tree-id-selection",
    "difficulty": "foundational",
    "topic": "Leaf & Bud Arrangement",
    "stem": "Which group of trees ALL share OPPOSITE leaf and bud arrangement (remembered by MADCapHorse)?",
    "options": [
      "Oak, Elm, Birch, Black Cherry",
      "Pine, Spruce, Sweetgum, Tulip Poplar",
      "Hickory, Walnut, Beech, American Sycamore",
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
      "Leaflets consistently exhibit entire margins whereas simple leaves are serrate",
      "Simple leaves attach directly to woody twigs without a distinct petiole stalk",
      "Compound leaves always drop individual leaflets simultaneously in autumn",
      "An axillary bud sits at the base of the leaf petiole, never at a leaflet base"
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
      "Acer Rubrum 'october glory' (capitalized epithet, italicized lowercase cultivar)",
      "Acer rubrum 'October Glory' (italicized binomial, upright single-quoted cultivar)",
      "ACER RUBRUM \"October Glory\" (uppercase binomial, upright double-quoted cultivar)",
      "acer rubrum (October Glory) (lowercase binomial, cultivar enclosed in parentheses)"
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
      "Average annual peak summer afternoon heat index",
      "Average annual extreme minimum winter temperature",
      "Average frost-free growing season length in days",
      "Average annual precipitation and winter snowpack"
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
      "They are genetically identical clones from one parent cultivar",
      "They belong to the same botanical Family and share closely related traits",
      "They can freely interbreed to produce fertile offspring",
      "They share the same species epithet across separate Orders"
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
      "Insufficient annual applications of granular nitrogen fertilizer",
      "Excessive shading from adjacent multistory commercial buildings",
      "Elevated winter soil temperatures from underground steam lines",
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
      "A vegetatively propagated patented cultivar",
      "A naturally occurring botanical variety restricted to one region",
      "A grafted rootstock combination engineered for alkaline urban soils"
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
      "White oaks retain evergreen foliage year-round; red oaks are strictly deciduous",
      "White oaks bear pinnately compound leaves; red oaks bear simple lobed leaves",
      "White oaks have opposite bud arrangement; red oaks have alternate bud arrangement",
      "White oaks have rounded, bristle-free lobes; red oaks have bristle-tipped lobes"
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
      "By grouping specimens alphabetically by botanical family and regional hardiness zone",
      "By comparing twig anatomy against a single matrix of bark texture and mature height",
      "By using sequential paired contrasting choices (couplets) to narrow to a species",
      "By ranking observed leaf, bud, and fruit traits on a weighted numerical scoring scale"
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
      "The tree failed to undergo seasonal acclimation before the sudden freeze",
      "The container substrate lacked native ectomycorrhizae",
      "The species' genetic cold-hardiness rating shifts downward after transplanting",
      "Late-season root pruning depleted stored starch reserves needed for dormancy"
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
      "Rapid early caliper growth paired with shallow, aggressive surface buttress roots",
      "High salt, heat, and drought tolerance with an upright or high-clearance crown",
      "Dense, low-branching evergreen foliage extending down to ground level for screening",
      "Prolific annual fruit production paired with broad, weeping lateral scaffold limbs"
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
