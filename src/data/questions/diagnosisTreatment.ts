import type { Question } from '../../types'

export const DIAGNOSIS_TREATMENT_QUESTIONS: Question[] = [
  {
    "id": "dt-01",
    "domainId": "diagnosis-treatment",
    "difficulty": "foundational",
    "topic": "Systematic Diagnosis",
    "stem": "What should ALWAYS be the VERY FIRST step when diagnosing an unfamiliar tree health problem on a client’s property?",
    "options": [
      "Prune out all yellowed branches",
      "Collect a soil pH sample and leave the site",
      "Apply a broad-spectrum systemic insecticide immediately",
      "Accurately identify the tree species so you know its normal traits and host-specific disorders"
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
      "Marginal leaf scorch",
      "Interveinal leaf chlorosis",
      "Fungal conks (fruiting bodies) and insect frass/exit holes",
      "Crown dieback and wilting"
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
      "Emerald ash borer infestation",
      "An abiotic disorder (such as winter de-icing salt spray or herbicide/site injury)",
      "A host-specific fungal vascular wilt",
      "Bacterial fire blight"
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
      "Identify and manage the piercing-sucking insects (such as aphids or scale) producing the honeydew that the non-parasitic sooty mold grows on",
      "Remove the tree immediately because it has oak wilt",
      "Fertilize heavily with quick-release nitrogen",
      "Spray a heavy systemic fungicide to kill the parasitic black fungus"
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
      "Insects, drought, and wind",
      "Compaction, high pH, and mulch",
      "Sun, soil, and fertilizer"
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
      "Asian longhorned beetle (round exit holes)",
      "Spongy moth caterpillar",
      "Emerald ash borer (Agrilus planipennis)",
      "Bronze birch borer"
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
      "Bark beetles are almost always the sole primary cause on vigorous pines",
      "Only spraying the foliage with fungicide will save the tree",
      "Most bark beetles and borers are SECONDARY pests that colonize trees already weakened by underlying abiotic stress",
      "Bark beetles are beneficial decomposers that help live sapwood"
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
      "By dissolving the outer bark into sawdust",
      "By raising soil pH above 9.0",
      "By chewing holes completely through the leaf blades",
      "By colonizing xylem vessels and triggering host tyloses/gums that plug water transport, causing rapid wilting and death"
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
      "Powdery mildew",
      "Verticillium wilt",
      "Anthracnose",
      "Fire blight (Erwinia amylovora, a bacterial disease)"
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
      "PHC applies calendar-based cover sprays every 14 days regardless of pest presence",
      "PHC focuses solely on eliminating 100% of every insect on a property",
      "PHC bans all pruning and soil care",
      "PHC is a holistic, proactive program focused on maintaining overall tree vitality and preventing stress, using targeted interventions only when needed"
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
      "The exact day of the year insects hatch",
      "The pest population or injury level at which management intervention is warranted to prevent unacceptable aesthetic, economic, or health damage",
      "The point at which a tree is already dead",
      "The legal maximum pesticide label rate"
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
      "Allelopathy",
      "Secondary pest outbreak (natural predators were killed, allowing mites—which are arachnids—to rebound unchecked)",
      "Biological magnification",
      "Chlorosis reversal"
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
      "By physical contact—suffocating insects/eggs (oils) or disrupting cell membranes (soaps) with minimal residual harm to beneficials",
      "By persisting in soil for 3 years as systemic neurotoxins",
      "By acting as synthetic plant hormones",
      "By sterilizing the tree’s xylem vessels"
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
      "Phenology predicts wind speed for spraying",
      "GDD measures rainfall totals only",
      "Insect and plant development rates depend on accumulated heat energy, so GDD and phenology accurately predict vulnerable pest life stages (like scale crawlers) even in early or late springs",
      "Calendar dates are illegal under pesticide labels"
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
      "Anthracnose leaf spot",
      "Spider mite stippling",
      "Iron deficiency"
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
      "They cause massive airborne spray drift",
      "Each injection site creates a physical wound into the cambium and sapwood that can accumulate decay or bark cracking if overused or improperly placed",
      "They cannot control boring insects",
      "They only work on dead trees"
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
      "Wood-decay fungi",
      "Adult wood-boring beetles",
      "Spider mites and aphids",
      "Caterpillars (larvae of Lepidoptera moths and butterflies)"
    ],
    "correctIndex": 3,
    "explanation": "Btk is a naturally occurring soil bacterium producing proteins toxic specifically to feeding caterpillar larvae (e.g., tent caterpillars, cankerworms, spongy moth) while remaining harmless to mammals, birds, and bees.",
    "reference": "Study Guide Ch. 9 • Biological Control"
  }
]
