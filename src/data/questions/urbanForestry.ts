import type { Question } from '../../types'

export const URBAN_FORESTRY_QUESTIONS: Question[] = [
  {
    "id": "uf-01",
    "domainId": "urban-forestry",
    "difficulty": "foundational",
    "topic": "Species Diversity (10-20-30)",
    "stem": "According to the widely cited 10-20-30 urban forestry diversity guideline, a community’s tree population should contain no more than:",
    "options": [
      "10% of any single species, 20% of any single genus, and 30% of any single botanical family",
      "10% native trees, 20% conifers, 30% evergreens",
      "10% young trees, 20% mature trees, 30% old trees",
      "10% street trees, 20% park trees, 30% private trees"
    ],
    "correctIndex": 0,
    "explanation": "The 10-20-30 rule (Frank Santamour) protects urban forests from devastating monoculture pest wipeouts such as Dutch Elm Disease or Emerald Ash Borer.",
    "reference": "Study Guide Ch. 14 • Urban Forest Diversity"
  },
  {
    "id": "uf-02",
    "domainId": "urban-forestry",
    "difficulty": "foundational",
    "topic": "Standards vs. BMPs vs. Specifications",
    "stem": "How do ANSI A300 Standards, ISA Best Management Practices (BMPs), and Project Specifications relate to one another?",
    "options": [
      "BMPs are mandatory federal criminal statutes",
      "Standards establish consensus performance rules; BMPs explain how to apply those standards; Specifications are detailed, job-specific contract requirements",
      "Specifications replace ANSI standards in court",
      "They are legally identical terms"
    ],
    "correctIndex": 1,
    "explanation": "ANSI A300 sets the industry consensus benchmark, ISA BMPs serve as practical how-to companion guides, and Specifications translate them into enforceable contract terms for a particular project.",
    "reference": "Study Guide Ch. 14 • Standards & Specifications"
  },
  {
    "id": "uf-03",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "Energy Conservation Placement",
    "stem": "To maximize summer air-conditioning savings while still permitting passive winter solar heating in the Northern Hemisphere, where should deciduous shade trees be planted relative to a home?",
    "options": [
      "Directly on the north side only",
      "On the WEST and EAST sides of the building",
      "Directly over the roof chimney",
      "Evergreens densely planted on the south side"
    ],
    "correctIndex": 1,
    "explanation": "Deciduous trees on the west (hottest afternoon sun) and east sides shade windows and walls in summer, then drop leaves in winter so low southern/winter sun warms the home.",
    "reference": "Study Guide Ch. 14 • Ecosystem Services"
  },
  {
    "id": "uf-04",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "CTLA Tree Valuation",
    "stem": "Which tree appraisal method from the CTLA Guide for Plant Appraisal is used to value a large mature shade tree that exceeds commercially available nursery replacement size?",
    "options": [
      "Firewood cord pricing",
      "Timber board-foot scaling",
      "The Trunk Formula Technique (adjusting base replacement cost by species, condition, and location ratings)",
      "Simple soil volume pricing"
    ],
    "correctIndex": 2,
    "explanation": "When a tree is too large for direct nursery replacement, appraisers use the CTLA Trunk Formula Technique, scaling from trunk cross-sectional area and depreciating by functional/external limitations (species, condition, location).",
    "reference": "Study Guide Ch. 14 • Tree Appraisal"
  },
  {
    "id": "uf-05",
    "domainId": "urban-forestry",
    "difficulty": "foundational",
    "topic": "Proactive vs. Reactive Management",
    "stem": "Why do municipal urban forestry programs strive to transition from reactive (\"crisis/request-driven\") pruning to proactive cyclical pruning?",
    "options": [
      "Cyclical pruning lowers long-term cost per tree, corrects structural defects early, improves canopy health, and reduces storm damage and liability",
      "Cyclical pruning eliminates the need for any tree budget",
      "Reactive pruning is illegal in all cities",
      "Cyclical pruning removes every street tree every 5 years"
    ],
    "correctIndex": 0,
    "explanation": "Scheduled cyclical maintenance catches defects while branches are small and inexpensive to prune, preventing costly emergency storm removals and public safety hazards.",
    "reference": "Study Guide Ch. 14 • Program Management"
  },
  {
    "id": "uf-06",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "Stormwater Management",
    "stem": "How do urban tree canopies directly reduce municipal stormwater infrastructure costs?",
    "options": [
      "By intercepting rainfall on leaves/bark, slowing peak runoff velocity, increasing soil infiltration through root channels, and filtering pollutants",
      "By heating rainwater until it boils off streets",
      "By replacing concrete storm sewers completely with hollowed trunks",
      "By preventing rainfall from reaching groundwater"
    ],
    "correctIndex": 0,
    "explanation": "Canopy interception and root-enhanced infiltration lower peak storm flows, reduce combined-sewer overflows, and recharge groundwater.",
    "reference": "Study Guide Ch. 14 • Green Infrastructure"
  },
  {
    "id": "uf-07",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "Tree Inventories",
    "stem": "A mid-sized city wants a quick, budget-friendly statistical estimate of its total street-tree canopy composition and maintenance backlog without inspecting every single tree. Which inventory type fits best?",
    "options": [
      "Citizen complaint log only",
      "Complete (100%) GIS inventory",
      "Sample inventory (randomly selected blocks/plots extrapolated statistically)",
      "Aerial photograph only without field checks"
    ],
    "correctIndex": 2,
    "explanation": "A statistical sample inventory quickly estimates overall population structure and budget needs at low cost, whereas a complete inventory maps every individual public tree for day-to-day work orders.",
    "reference": "Study Guide Ch. 14 • Tree Inventories"
  },
  {
    "id": "uf-08",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "Tree Ordinances",
    "stem": "What is the primary function of a municipal Tree Preservation Ordinance?",
    "options": [
      "To require homeowners to top trees over 30 feet",
      "To set chainsaw retail prices",
      "To establish legal authority, a tree board/city forester role, and enforceable standards protecting public (and sometimes protected private/heritage) trees during development and maintenance",
      "To prohibit planting any deciduous trees"
    ],
    "correctIndex": 2,
    "explanation": "Tree ordinances translate community canopy goals into enforceable municipal law—defining public tree authority, permitting, protection zones, and replacement mitigation.",
    "reference": "Study Guide Ch. 14 • Policy & Ordinances"
  },
  {
    "id": "uf-09",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "Urban Heat Island Mitigation",
    "stem": "Through which TWO physical mechanisms do urban trees cool paved city neighborhoods (\"urban heat island\" reduction)?",
    "options": [
      "Releasing cold sap onto sidewalks",
      "Direct solar shading of surfaces AND evaporative cooling via leaf transpiration (evapotranspiration)",
      "Wind blocking and root respiration",
      "Absorbing nitrogen gas and reflecting sound waves"
    ],
    "correctIndex": 1,
    "explanation": "Canopy shade keeps asphalt/roofs dramatically cooler, while evapotranspiration converts sensible heat into latent heat as water vapor leaves stomata.",
    "reference": "Study Guide Ch. 14 • Environmental Benefits"
  },
  {
    "id": "uf-10",
    "domainId": "urban-forestry",
    "difficulty": "exam",
    "topic": "i-Tree & Ecosystem Valuation",
    "stem": "Why do urban foresters use peer-reviewed modeling tools such as USDA Forest Service i-Tree?",
    "options": [
      "To replace field TRAQ risk inspections",
      "To identify underground utility gas pipes",
      "To sharpen chainsaws automatically",
      "To quantify urban forest ecosystem services (stormwater, energy, carbon, air quality) in measurable economic dollar values for municipal budgeting and advocacy"
    ],
    "correctIndex": 3,
    "explanation": "Translating canopy benefits into concrete dollar return-on-investment helps justify tree planting and maintenance budgets to city councils and stakeholders.",
    "reference": "Study Guide Ch. 14 • Benefit Quantification"
  },
  {
    "id": "uf-11",
    "domainId": "urban-forestry",
    "difficulty": "hard",
    "topic": "Risk Management Policy",
    "stem": "In a municipal Urban Forest Risk Management Policy, why does a city prioritize inspection zones (e.g., high-occupancy parks, schools, arterial streets inspected more frequently than low-use trails)?",
    "options": [
      "To guarantee zero tree failures citywide",
      "Because low-use trails have no trees",
      "To allocate limited inspection and mitigation budgets reasonably based on target occupancy and potential consequence—demonstrating reasonable standard of care",
      "Because ANSI A300 prohibits inspecting quiet streets"
    ],
    "correctIndex": 2,
    "explanation": "A documented, risk-prioritized inspection policy focuses finite municipal resources on high-target zones first, improving public safety and demonstrating a reasonable standard of care.",
    "reference": "Study Guide Ch. 14 • Municipal Risk Policy"
  },
  {
    "id": "uf-12",
    "domainId": "urban-forestry",
    "difficulty": "foundational",
    "topic": "Winter Windbreaks",
    "stem": "In cold northern climates, planting a dense evergreen windbreak on which side of a building best reduces winter heating energy losses from prevailing winter winds?",
    "options": [
      "Only along the east patio",
      "The direct south window wall",
      "The windward side (typically North and Northwest in North America)",
      "Inside the garage"
    ],
    "correctIndex": 2,
    "explanation": "Evergreen windbreaks positioned on the prevailing winter windward (typically N/NW) side slow freezing wind infiltration and reduce heating fuel demand.",
    "reference": "Study Guide Ch. 14 • Energy Benefits"
  }
]
