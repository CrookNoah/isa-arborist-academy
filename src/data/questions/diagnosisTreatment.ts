import type { Question } from '../../types'

export const DIAGNOSIS_TREATMENT_QUESTIONS: Question[] = [
  {
    "id": "dt-01",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "Systematic Diagnosis",
    "stem": "What should ALWAYS be the VERY FIRST step when diagnosing an unfamiliar tree health problem on a client’s property?",
    "options": [
      "Prune out all chlorotic and declining branches to prevent secondary spread",
      "Collect a composite soil sample for pH and nutrient analysis before leaving",
      "Apply a broad-spectrum systemic insecticide to halt potential pest feeding",
      "Accurately identify the species to know its normal traits and host disorders"
    ],
    "correctIndex": 3,
    "explanation": "Positive plant identification is Step 1 of diagnosis—knowing the species tells you what is normal (e.g., variegated foliage, peeling bark) and which host-specific pests or pathogens to suspect.",
    "reference": "Study Guide Ch. 9 • Diagnostic Process"
  },
  {
    "id": "dt-02",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "Signs vs. Symptoms",
    "stem": "Which of the following observations is a SIGN of a causal agent rather than a SYMPTOM of tree stress?",
    "options": [
      "Uniform marginal leaf scorch across the outer canopy",
      "Interveinal leaf chlorosis on newly expanded foliage",
      "Fungal conks (fruiting bodies) and insect frass",
      "Progressive upper crown dieback and midday wilting"
    ],
    "correctIndex": 2,
    "explanation": "SIGNS are physical evidence of the pest or pathogen itself (conks, mycelium, insect bodies, frass, egg masses, ooze). SYMPTOMS are the tree’s visible reactions (chlorosis, wilt, scorch, cankers, dieback).",
    "reference": "Study Guide Ch. 9 • Signs and Symptoms"
  },
  {
    "id": "dt-03",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Abiotic vs. Biotic Patterns",
    "stem": "Along a residential street, maple, oak, spruce, and linden trees ALL suddenly develop uniform marginal browning on the street-facing side of their crowns, and the damage does not spread farther down the block over summer. What is the most likely category of cause?",
    "options": [
      "An introduced wood-boring insect infestation spreading along the corridor",
      "An abiotic disorder such as de-icing salt spray or chemical site injury",
      "A host-specific fungal vascular wilt transmitted through root grafts",
      "A wind-dispersed bacterial blight infecting succulent spring shoots"
    ],
    "correctIndex": 1,
    "explanation": "Uniform damage appearing simultaneously across multiple UNRELATED tree species without progressive spread is the classic hallmark of an abiotic (non-living) cause.",
    "reference": "Study Guide Ch. 9 • Abiotic Disorders"
  },
  {
    "id": "dt-04",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "Sooty Mold & Honeydew",
    "stem": "A tulip poplar’s leaves and the parked cars underneath are coated in sticky fluid and a black soot-like coating. What is the BEST management approach?",
    "options": [
      "Manage the piercing-sucking insects producing honeydew for the non-parasitic mold",
      "Apply a systemic trunk-injected fungicide to eradicate the parasitic black fungus",
      "Fertilize heavily with quick-release nitrogen to push vigorous replacement foliage",
      "Prune out all blackened branches and sanitize tools to halt vascular wilt spread"
    ],
    "correctIndex": 0,
    "explanation": "Sooty mold is a superficial, non-parasitic fungus feeding on insect honeydew. Fungicides are useless—controlling the honeydew-excreting insects solves the problem.",
    "reference": "Study Guide Ch. 9 • Sucking Insects"
  },
  {
    "id": "dt-05",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "Plant Disease Triangle",
    "stem": "Which three factors comprise the classic Plant Disease Triangle required for infectious plant disease to develop?",
    "options": [
      "A susceptible host, a virulent pathogen, and a favorable environment",
      "A weakened root system, an insect vector, and prolonged summer drought",
      "Compacted urban soil, alkaline pH levels, and excessive trunk mulching",
      "A primary defoliator, a secondary borer, and high ambient wind exposure"
    ],
    "correctIndex": 0,
    "explanation": "Infectious biotic disease requires all three sides of the triangle (susceptible host + pathogen + favorable environment) over time; breaking any one side prevents or limits disease.",
    "reference": "Study Guide Ch. 9 • Plant Pathology"
  },
  {
    "id": "dt-06",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Emerald Ash Borer",
    "stem": "Inspection of a declining green ash (Fraxinus pennsylvanica) reveals woodpecker flecking (\"blonding\"), S-shaped serpentine galleries under the bark, and 1/8-inch D-shaped exit holes. What is the causal pest?",
    "options": [
      "Asian longhorned beetle (Anoplophora glabripennis)",
      "Spongy moth caterpillar (Lymantria dispar)",
      "Emerald ash borer (Agrilus planipennis)",
      "Bronze birch borer (Agrilus anxius)"
    ],
    "correctIndex": 2,
    "explanation": "D-shaped exit holes + winding S-shaped larval galleries beneath the bark of Fraxinus species are diagnostic of Emerald Ash Borer (EAB). (Asian longhorned beetle makes large round ~3/8\" exit holes.)",
    "reference": "Study Guide Ch. 9 • Wood-Boring Insects"
  },
  {
    "id": "dt-07",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Secondary Pests",
    "stem": "A drought-stressed white pine planted in compacted fill soil is discovered to have bark beetles tunneling under its bark. How should an arborist interpret this finding?",
    "options": [
      "Bark beetles act primarily as aggressive primary killers of vigorous, healthy pines",
      "Foliar fungicide sprays will suppress the beetles and restore sapwood conductivity",
      "Most bark beetles are secondary pests colonizing trees weakened by abiotic stress",
      "Bark beetles feed strictly on dead outer bark and rarely affect live cambial tissue"
    ],
    "correctIndex": 2,
    "explanation": "Stressed trees lose resin defense and emit chemical volatiles that attract secondary borers/bark beetles. Long-term PHC must address the underlying site/water stress.",
    "reference": "Study Guide Ch. 9 • Stress & Secondary Pests"
  },
  {
    "id": "dt-08",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Vascular Wilt Diseases",
    "stem": "How do vascular wilt pathogens such as Oak Wilt (Bretziella fagacearum) and Dutch Elm Disease kill host trees so rapidly?",
    "options": [
      "By digesting outer corky bark and girdling the phloem layer at the root collar",
      "By secreting toxins into the rhizosphere that collapse fine absorbing root hairs",
      "By defoliating the entire canopy within weeks and exhausting stored starch reserves",
      "By colonizing xylem and triggering tyloses or gums that plug water transport"
    ],
    "correctIndex": 3,
    "explanation": "Vascular wilt fungi spread through xylem sapwood (and root grafts between neighboring trees), blocking water conduction and producing dark vascular streaking.",
    "reference": "Study Guide Ch. 9 • Vascular Diseases"
  },
  {
    "id": "dt-09",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Bacterial Fire Blight",
    "stem": "Shoot tips on a crabapple (Malus) suddenly turn blackened and scorched, bending downward into a characteristic \"shepherd’s crook,\" with amber droplets oozing from stem cankers in warm wet spring weather. What is the likely disease?",
    "options": [
      "Powdery mildew (Podosphaera spp.)",
      "Verticillium wilt (Verticillium dahliae)",
      "Anthracnose leaf blight (Apiognomonia spp.)",
      "Fire blight (Erwinia amylovora)"
    ],
    "correctIndex": 3,
    "explanation": "Fire blight is a destructive bacterial pathogen of Rosaceae (apple, crabapple, pear, hawthorn) featuring blackened shepherd’s-crook shoots and bacterial ooze; prune 8–12\" below visible symptoms and sanitize tools.",
    "reference": "Study Guide Ch. 9 • Bacterial Diseases"
  },
  {
    "id": "dt-10",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "PHC vs. Traditional Spraying",
    "stem": "How does Plant Health Care (PHC) differ from traditional reactive pest control?",
    "options": [
      "PHC schedules calendar-based cover sprays every 14 days to prevent pest establishment",
      "PHC aims for 100% eradication of all phytophagous insects across the managed landscape",
      "PHC prohibits all chemical pesticides and relies exclusively on mechanical pruning",
      "PHC proactively supports tree vitality and uses targeted treatments only when needed"
    ],
    "correctIndex": 3,
    "explanation": "PHC centers on the tree and its ecosystem—monitoring, improving soil/cultural vigor, and intervening selectively based on client expectations and thresholds rather than routine cover sprays.",
    "reference": "ANSI A300 Clause 14 • PHC & IPM"
  },
  {
    "id": "dt-11",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "IPM Action Threshold",
    "stem": "In Integrated Pest Management (IPM), what is an \"action threshold\"?",
    "options": [
      "The calendar date when overwintering insect eggs typically begin hatching",
      "The pest or injury level at which intervention prevents unacceptable damage",
      "The threshold of crown defoliation beyond which a mature tree cannot recover",
      "The maximum legal pesticide application rate permitted on the product label"
    ],
    "correctIndex": 1,
    "explanation": "IPM tolerates low, harmless pest levels (which sustain beneficial predators) and intervenes only when monitoring shows populations reaching the action threshold.",
    "reference": "ANSI A300 Clause 14 • IPM"
  },
  {
    "id": "dt-12",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Secondary Pest Outbreak",
    "stem": "Two weeks after a broad-spectrum contact insecticide is sprayed on an entire yard for leaf beetles, a massive spider mite explosion turns nearby spruces bronze. What ecological phenomenon occurred?",
    "options": [
      "Allelopathic suppression of spruce roots by pesticide residue in the soil",
      "Secondary pest outbreak after broad-spectrum sprays killed natural predators",
      "Biological magnification of contact insecticide concentrations in spruce needles",
      "Rapid genetic resistance developing in leaf beetle populations within two weeks"
    ],
    "correctIndex": 1,
    "explanation": "Broad-spectrum sprays wipe out natural enemies (predatory mites, lady beetles, lacewings), allowing previously minor pests like spider mites to explode in population.",
    "reference": "Study Guide Ch. 9 • Pest Management Risks"
  },
  {
    "id": "dt-13",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Biorational Controls",
    "stem": "How do horticultural oils and insecticidal soaps primarily control soft-bodied pests such as aphids, scales, and mites?",
    "options": [
      "By physical contact—suffocating pests or disrupting membranes with low residual harm",
      "By persisting in soil for multiple seasons as systemic root-absorbed neurotoxins",
      "By disrupting insect molting hormones after being translocated through the xylem",
      "By leaving a long-lasting crystalline barrier on foliage that kills chewing pests"
    ],
    "correctIndex": 0,
    "explanation": "Oils and soaps are low-impact biorational contact controls requiring thorough coverage and careful timing (avoid high temperatures/drought stress and blue-waxy conifers with oils to prevent phytotoxicity).",
    "reference": "Study Guide Ch. 9 • Biorational Pesticides"
  },
  {
    "id": "dt-14",
    "domainId": "diagnosis-treatment",
    "difficulty": "hard",
    "topic": "Phenology & Growing Degree Days",
    "stem": "Why do PHC arborists track Growing Degree Days (GDD) and plant phenology (e.g., blooming of indicator shrubs) rather than fixed calendar dates to time pest treatments?",
    "options": [
      "Growing Degree Days predict wind speed and humidity windows for minimizing spray drift",
      "Indicator plant phenology tracks cumulative soil moisture and spring rainfall totals",
      "Heat accumulation drives insect development, accurately timing vulnerable pest stages",
      "Fixed calendar schedules violate ANSI A300 Clause 14 documentation standards for IPM"
    ],
    "correctIndex": 2,
    "explanation": "Because insects are cold-blooded, their emergence tracks accumulated temperature (GDD) closely alongside local indicator plant blooms, ensuring sprays hit vulnerable stages (like exposed scale crawlers).",
    "reference": "Study Guide Ch. 9 • Monitoring & Timing"
  },
  {
    "id": "dt-15",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Herbicide Injury Symptoms",
    "stem": "New leaves on a redbud and nearby tomatoes suddenly become twisted, cupped, and distorted into narrow strap-like shapes (\"strapping\") shortly after a neighbor treats their lawn for dandelions. What is the most likely cause?",
    "options": [
      "Growth-regulator broadleaf herbicide drift or root uptake (e.g., 2,4-D or dicamba)",
      "Early-season anthracnose fungal infection triggered by cool, wet spring weather",
      "Heavy spider mite feeding stippling along the undersides of newly emerging leaves",
      "Acute interveinal iron deficiency caused by alkaline sidewalk runoff around roots"
    ],
    "correctIndex": 0,
    "explanation": "Phenoxy/auxin-mimic broadleaf lawn herbicides (2,4-D, dicamba) cause classic epinasty—curled, cupped, strap-like distorted new growth across sensitive broadleaf trees and shrubs.",
    "reference": "Study Guide Ch. 9 • Abiotic Chemical Injury"
  },
  {
    "id": "dt-16",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Allelopathy",
    "stem": "What term describes the chemical inhibition of surrounding plants by compounds released from another tree—such as juglone produced by Black Walnut (Juglans nigra)?",
    "options": [
      "Allelopathy",
      "Chlorosis",
      "Gummosis",
      "Symbiosis"
    ],
    "correctIndex": 0,
    "explanation": "Allelopathy occurs when one plant releases biochemicals (like juglone in walnut roots, hulls, and leaves) that inhibit or kill sensitive neighboring plants.",
    "reference": "Study Guide Ch. 9 • Plant Interactions"
  },
  {
    "id": "dt-17",
    "domainId": "diagnosis-treatment",
    "difficulty": "hard",
    "topic": "Trunk Injection Trade-offs",
    "stem": "Which is an important limitation/caution when using systemic trunk micro-injections repeatedly over many years?",
    "options": [
      "Injections create substantial airborne spray drift in windy residential sites",
      "Repeated injection wounds into cambium and sapwood can accumulate decay or cracks",
      "Systemic trunk injections cannot translocate effectively against wood-boring insects",
      "Injected compounds persist in soil groundwater longer than broadcast soil drenches"
    ],
    "correctIndex": 1,
    "explanation": "While trunk injections eliminate spray drift and target vascular pests effectively, repeated drilling wounds sapwood; proper root-flare placement, small ports, and judicious intervals minimize injury.",
    "reference": "Study Guide Ch. 9 • Systemic Treatments"
  },
  {
    "id": "dt-18",
    "domainId": "diagnosis-treatment",
    "difficulty": "exam",
    "topic": "Biological Control (Bt)",
    "stem": "Bacillus thuringiensis var. kurstaki (Btk) is a widely used biological control agent that specifically targets which pest group when ingested?",
    "options": [
      "Wood-decay basidiomycete fungi colonizing sapwood",
      "Adult wood-boring beetles emerging from the trunk",
      "Piercing-sucking spider mites, scales, and aphids",
      "Caterpillars (larvae of Lepidoptera moths and butterflies)"
    ],
    "correctIndex": 3,
    "explanation": "Btk is a naturally occurring soil bacterium producing proteins toxic specifically to feeding caterpillar larvae (e.g., tent caterpillars, cankerworms, spongy moth) while remaining harmless to mammals, birds, and bees.",
    "reference": "Study Guide Ch. 9 • Biological Control"
  }
]
