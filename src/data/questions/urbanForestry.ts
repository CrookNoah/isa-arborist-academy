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
      "10% of any single botanical family, 20% of any single genus, and 30% of any single cultivar",
      "10% newly planted trees, 20% mature canopy trees, and 30% overmature or senescent trees",
      "10% non-native cultivars, 20% evergreen conifers, and 30% broadleaf deciduous street trees"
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
      "Standards are federal regulations; BMPs are municipal ordinances; Specifications are optional field guidelines",
      "Standards set consensus performance rules; BMPs explain how to apply them; Specifications set contract terms",
      "BMPs establish legal performance baselines; Standards give field instructions; Specifications set safety rules",
      "Specifications establish national industry standards; ANSI A300 and ISA BMPs are interchangeable reference guides"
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
      "Along the north and northeast exposures of the building",
      "On the west and east sides of the building",
      "Directly along the south foundation wall in a dense row",
      "Only on the northwest corner to block afternoon sun"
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
      "Direct Replacement Cost Method using local wholesale nursery list prices",
      "Income Capitalization Method based on projected timber and biomass yield",
      "Trunk Formula Technique adjusting base cost by species, condition, and location",
      "Sales Comparison Approach matching recent municipal street-tree bids"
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
      "It lowers long-term cost per tree, corrects defects early, improves canopy health, and reduces storm liability",
      "It eliminates the need for municipal tree inventories by pruning every public tree on an identical annual cycle",
      "It shifts pruning liability to adjacent property owners while deferring structural cuts until trees reach maturity",
      "It focuses crew budgets exclusively on emergency storm clearances and high-priority citizen service requests"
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
      "By intercepting rainfall on leaves and bark, slowing peak runoff, increasing infiltration, and filtering pollutants",
      "By diverting roof downspouts into tree pits and storing standing storm runoff above the root flare for weeks",
      "By compacting parkway soils with root growth so sheet flow runs off rapidly before saturating street subgrades",
      "By absorbing nearly all storm rainfall directly through bark lenticels before it reaches the ground surface"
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
      "Complete (100%) GIS-mapped street-tree inventory",
      "Windshield survey based solely on citizen service requests",
      "Sample inventory of randomly selected blocks or plots",
      "Remote aerial canopy mapping without field verification"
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
      "To standardize private arborist billing rates and require city licensing for all residential lawn care companies",
      "To mandate that developers replace every removed mature tree with an equal number of ornamental shrubs on site",
      "To establish legal authority, a city forester role, and enforceable standards protecting community trees",
      "To transfer maintenance responsibility for all public right-of-way street trees onto utility companies"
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
      "Blocking winter windchill and absorbing ambient carbon dioxide through trunk lenticels",
      "Direct solar shading of surfaces and evaporative cooling via leaf transpiration",
      "Reflecting infrared radiation from dark bark and cooling soil via root respiration",
      "Increasing pavement albedo with fallen leaf litter and raising night humidity levels"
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
      "To replace on-site Level 2 and Level 3 TRAQ tree risk assessments during municipal safety inspections",
      "To generate automated GIS maps of underground gas, water, and fiber-optic utility corridors",
      "To diagnose vascular wilt pathogens and prescribe specific trunk-injection fungicide dosages",
      "To quantify ecosystem services (stormwater, energy, carbon, air quality) in dollar values for budgeting"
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
      "To guarantee zero limb or whole-tree failures across the entire municipal tree population each year",
      "To comply with ANSI A300 rules that prohibit municipalities from inspecting natural-area park trails",
      "To allocate limited budgets by target occupancy and consequence, demonstrating a reasonable standard of care",
      "To concentrate pruning on young street trees while deferring inspections of mature park specimens"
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
      "Along the south and southeast walls to block winter drafts",
      "Along the east patio to intercept early morning cold air",
      "On the windward side, typically north and northwest",
      "On the leeward side, typically south and southwest"
    ],
    "correctIndex": 2,
    "explanation": "Evergreen windbreaks positioned on the prevailing winter windward (typically N/NW) side slow freezing wind infiltration and reduce heating fuel demand.",
    "reference": "Study Guide Ch. 14 • Energy Benefits"
  }
]
