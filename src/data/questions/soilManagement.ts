import type { Question } from '../../types'

export const SOIL_MANAGEMENT_QUESTIONS: Question[] = [
  {
    "id": "sm-01",
    "domainId": "soil-management",
    "difficulty": "foundational",
    "topic": "Ideal Soil Composition",
    "stem": "An ideal loam soil for healthy tree root growth consists of approximately what volume percentages?",
    "options": [
      "80% mineral solids, 10% water, 10% air",
      "25% solid material, 50% water, 25% organic matter",
      "50% sand, 50% clay, 0% air",
      "50% solid material (45% mineral, 5% organic), 25% water, and 25% air pore space"
    ],
    "correctIndex": 3,
    "explanation": "Ideal soil is roughly half solid space (45% mineral + 5% organic matter) and half pore space—evenly split between water-holding micropores (25%) and air-filled macropores (25%).",
    "reference": "Study Guide Ch. 3 • Soil Physical Properties"
  },
  {
    "id": "sm-02",
    "domainId": "soil-management",
    "difficulty": "foundational",
    "topic": "Soil pH Range",
    "stem": "Within what soil pH range are most essential macro- and micronutrients maximally available to the majority of landscape trees?",
    "options": [
      "8.0 to 8.5 (strongly alkaline)",
      "6.0 to 6.5 (slightly acidic)",
      "4.0 to 4.5",
      "9.0 to 9.5"
    ],
    "correctIndex": 1,
    "explanation": "Most trees thrive in slightly acidic soils (pH 6.0–6.5), where both macronutrients and micronutrients (like iron and manganese) remain soluble.",
    "reference": "Study Guide Ch. 3 • Soil pH"
  },
  {
    "id": "sm-03",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "N-P-K Fertilizer Math",
    "stem": "You need to apply 3 pounds of actual Nitrogen per 1,000 sq ft across a 4,000 sq ft root zone using a 20-5-10 slow-release fertilizer. How many total pounds of fertilizer product are required?",
    "options": [
      "12 pounds",
      "30 pounds",
      "60 pounds",
      "120 pounds"
    ],
    "correctIndex": 2,
    "explanation": "Total actual N needed = 3 lb × (4,000 ÷ 1,000) = 12 lb N. Since 20-5-10 is 20% N (0.20), total fertilizer = 12 ÷ 0.20 = 60 pounds of product.",
    "reference": "ANSI A300 Clause 6 • Fertilizer Calculations"
  },
  {
    "id": "sm-04",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Cation Exchange Capacity (CEC)",
    "stem": "Why do soils rich in clay and organic matter typically have a higher Cation Exchange Capacity (CEC) than pure sandy soils?",
    "options": [
      "Clay and organic matter particles carry abundant NEGATIVE surface charges that attract and hold positively charged nutrient ions (cations)",
      "Sand particles are too small to hold water",
      "Clay eliminates soil pores completely",
      "Organic matter carries strong positive charges"
    ],
    "correctIndex": 0,
    "explanation": "Negative sites on clay minerals and humus bind essential positively charged cations (Ca²⁺, Mg²⁺, K⁺, NH₄⁺), preventing nutrient leaching and increasing fertility and pH buffering capacity.",
    "reference": "Study Guide Ch. 3 • Soil Chemistry"
  },
  {
    "id": "sm-05",
    "domainId": "soil-management",
    "difficulty": "foundational",
    "topic": "Texture vs. Structure",
    "stem": "Which statement correctly distinguishes soil TEXTURE from soil STRUCTURE?",
    "options": [
      "Texture is the relative proportion of sand, silt, and clay (inherent); structure is how those particles aggregate into peds (easily damaged by compaction)",
      "Texture is easily improved by tilling; structure cannot be changed",
      "Texture refers only to organic mulch; structure refers to bedrock",
      "They are exact synonyms"
    ],
    "correctIndex": 0,
    "explanation": "Soil texture is a permanent mineral ratio, whereas soil structure (aggregation creating vital macropores) can be destroyed by wet-soil compaction or improved with organic mulch and biological activity.",
    "reference": "Study Guide Ch. 3 • Soil Physics"
  },
  {
    "id": "sm-06",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Adjusting Soil pH",
    "stem": "Which soil amendment is used to RAISE soil pH (make overly acidic soil less acidic), and which is used to LOWER soil pH (make alkaline soil more acidic)?",
    "options": [
      "Nitrogen raises pH; potassium lowers pH",
      "Sand raises pH; clay lowers pH",
      "Lime raises pH; elemental sulfur lowers pH",
      "Sulfur raises pH; lime lowers pH"
    ],
    "correctIndex": 2,
    "explanation": "Agricultural lime (calcium/magnesium carbonate) neutralizes acidity to raise pH; elemental sulfur (oxidized by soil bacteria into sulfuric acid) lowers pH—though lowering pH in calcareous soils is often temporary.",
    "reference": "Study Guide Ch. 3 • Modifying Soil pH"
  },
  {
    "id": "sm-07",
    "domainId": "soil-management",
    "difficulty": "foundational",
    "topic": "Mycorrhizae",
    "stem": "What is the mutually beneficial (symbiotic) exchange that occurs between mycorrhizal fungi and tree roots?",
    "options": [
      "Fungi harden the bark against borers while the tree gives them oxygen",
      "Fungi vastly increase water and mineral (especially phosphorus) absorption for the tree; the tree supplies carbohydrates (sugars) to the fungi",
      "Mycorrhizae decay heartwood to produce hollow stems",
      "Fungi kill soil bacteria while the tree provides nitrogen gas"
    ],
    "correctIndex": 1,
    "explanation": "Mycorrhizal fungal hyphae act as microscopic root extensions, dramatically boosting nutrient/water uptake in exchange for photosynthates from the host tree.",
    "reference": "Study Guide Ch. 3 • Soil Biology"
  },
  {
    "id": "sm-08",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Soil Water States",
    "stem": "After a heavy rain saturates a well-drained loam soil and gravitational water finishes draining away, the soil reaches:",
    "options": [
      "Permanent wilting point",
      "Hydrophobic crusting",
      "Complete desiccation",
      "Field capacity (ideal state: micropores hold available water, macropores hold air)"
    ],
    "correctIndex": 3,
    "explanation": "Field capacity is the optimal moisture balance where excess gravitational water has drained from macropores (restoring oxygen) while capillary water fills micropores for root uptake.",
    "reference": "Study Guide Ch. 4 • Soil Water Relations"
  },
  {
    "id": "sm-09",
    "domainId": "soil-management",
    "difficulty": "hard",
    "topic": "Logarithmic pH Scale",
    "stem": "Because the pH scale is logarithmic, how much more acidic is a soil with pH 5.0 compared to a neutral soil with pH 7.0?",
    "options": [
      "2 times more acidic",
      "1,000 times more acidic",
      "100 times more acidic",
      "20 times more acidic"
    ],
    "correctIndex": 2,
    "explanation": "Each whole pH unit represents a 10-fold change in hydrogen ion concentration: 2 pH units (7.0 down to 5.0) = 10 × 10 = 100 times more acidic.",
    "reference": "Study Guide Ch. 3 • pH Scale"
  },
  {
    "id": "sm-10",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Soil Compaction Effects",
    "stem": "When heavy foot traffic or machinery compacts a landscape soil, which physical change happens FIRST and harms roots most severely?",
    "options": [
      "Large macropores collapse, sharply reducing soil aeration (O₂), water infiltration, and root penetration while increasing bulk density",
      "Soil pH drops to 2.0",
      "Bulk density decreases and soil gets fluffier",
      "Soil texture changes from clay to sand"
    ],
    "correctIndex": 0,
    "explanation": "Compaction crushes large air-conducting macropores first, spiking bulk density, starving roots of oxygen, and causing surface runoff/ponding.",
    "reference": "Study Guide Ch. 3 • Compaction"
  },
  {
    "id": "sm-11",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Slow-Release vs. Quick-Release Fertilizers",
    "stem": "Under ANSI A300 Clause 6, why are slow-release nitrogen fertilizers (containing ≥ 50% Water-Insoluble Nitrogen / WIN) generally preferred over quick-release fertilizers for urban trees?",
    "options": [
      "They have a lower salt index (less root burn), reduce groundwater nitrate leaching, and release nutrients steadily over a longer period",
      "Slow-release fertilizers sterilize weed seeds",
      "Quick-release fertilizers do not dissolve in water",
      "Slow-release fertilizers cost less per pound of nitrogen"
    ],
    "correctIndex": 0,
    "explanation": "Slow-release nitrogen minimizes fertilizer salt burn, prevents excess flush of tender pest-prone shoots, and reduces environmental runoff/leaching.",
    "reference": "ANSI A300 Clause 6 • Fertilization"
  },
  {
    "id": "sm-12",
    "domainId": "soil-management",
    "difficulty": "foundational",
    "topic": "Soil Horizons",
    "stem": "In a natural undisturbed forest soil profile, which mineral soil horizon lies directly beneath the organic (O) layer and contains the richest blend of humus, fine roots, and biological activity?",
    "options": [
      "R horizon (bedrock)",
      "B horizon (subsoil)",
      "C horizon (parent material)",
      "A horizon (topsoil)"
    ],
    "correctIndex": 3,
    "explanation": "The A horizon (topsoil) is dark, organically enriched, and biologically active—and is frequently stripped away or buried on urban construction sites.",
    "reference": "Study Guide Ch. 3 • Soil Profiles"
  },
  {
    "id": "sm-13",
    "domainId": "soil-management",
    "difficulty": "exam",
    "topic": "Irrigation Best Practices",
    "stem": "For established landscape trees during extended dry periods, which irrigation strategy promotes the healthiest, most drought-resilient root system?",
    "options": [
      "Shallow 5-minute daily lawn-sprinkler runs",
      "Deep, infrequent soaking across the broad root zone (wetting top 8–12 inches) followed by drying toward field capacity",
      "Flooding the root zone continuously every day",
      "Spraying water directly onto the trunk bark at noon"
    ],
    "correctIndex": 1,
    "explanation": "Deep, infrequent irrigation moistens the full absorbing root zone and encourages deeper, resilient roots while allowing soil oxygen to replenish between waterings.",
    "reference": "Study Guide Ch. 4 • Irrigation"
  },
  {
    "id": "sm-14",
    "domainId": "soil-management",
    "difficulty": "hard",
    "topic": "Fertilizer Math #2",
    "stem": "You want to apply 2 lb actual N per 1,000 sq ft to a 2,500 sq ft bed using a 10-10-10 complete fertilizer. How many pounds of 10-10-10 are needed?",
    "options": [
      "100 pounds",
      "25 pounds",
      "50 pounds",
      "5 pounds"
    ],
    "correctIndex": 2,
    "explanation": "Total actual N needed = 2 lb × (2,500 ÷ 1,000) = 5 lb N. At 10% N (0.10), product needed = 5 ÷ 0.10 = 50 pounds of 10-10-10.",
    "reference": "ANSI A300 Clause 6 • Fertilizer Math"
  }
]
