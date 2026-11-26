import type { StudyChapter } from '../types'

export const STUDY_CHAPTERS: StudyChapter[] = [
  {
    domainId: 'safe-work-practices',
    standardsBadge: 'ANSI Z133 • OSHA 29 CFR 1910.269 • 15% of Exam (30 Qs)',
    overview:
      'Safe Work Practices is the single highest-weighted domain on the ISA Certified Arborist® exam. Questions draw directly from ANSI Z133 safety rules, electrical hazard recognition, climbing/rigging gear ratings, chainsaw operations, chipper safety, and emergency aerial rescue.',
    keyNumbers: [
      { label: 'Climbing Rope MBS', value: '5,400 lb', context: '24.02 kN min breaking strength; 1/2" (12.7 mm) standard MRS (7/16" with rules)' },
      { label: 'Carabiner / Hardware MBS', value: '5,000 lb', context: '22.24 kN major axis; must be self-closing & self-double-locking' },
      { label: 'Non-Qualified MAD', value: '10 ft', context: 'Minimum Approach Distance for ≤50 kV (ANSI Z133 Table 1)' },
      { label: 'Cycles / Elongation', value: '≤ 7%', context: 'Max climbing line working elongation at 540 lb load' },
      { label: 'Felling Hinge Width', value: '80% DBH', context: 'Hinge thickness ~5–10% DBH; notch depth ≤ 1/3 trunk diameter' },
      { label: 'Work Zone Drop', value: '2× Tree Ht', context: 'Minimum clear felling/drop zone radius during tree felling' },
    ],
    sections: [
      {
        title: 'Electrical Hazards & Minimum Approach Distances (ANSI Z133)',
        summary:
          'Electrocution is a leading cause of arborist fatalities. Always assume every overhead and underground conductor is energized unless verified de-energized and grounded by the utility.',
        keyPoints: [
          'Non-qualified arborists (general tree care) must maintain at least 10 ft (3.05 m) radial clearance from energized conductors up to 50 kV (Table 1). Above 50 kV, add 4 inches per 10 kV (e.g., 11 ft for 50.1–72.5 kV).',
          'Qualified line-clearance arborists use Table 3 (e.g., ~2 ft 3 in for 5.1–15 kV at sea level) and require specialized electrical hazard training, insulated tools, and dielectric aerial lifts.',
          'Indirect contact (wet wood, conductive pruning poles, aluminum ladders, or a felled limb bridging a conductor) is just as lethal as direct contact.',
          'Step potential and touch potential: if a line drops, shuffle away with feet together or hop—never take wide strides—and keep bystanders clear.',
        ],
        fieldTrap: {
          habit: 'Treating insulated-looking weatherproof drop wires as "safe" to touch.',
          examAnswer: 'Weatherproof covering on service drops is NOT electrical insulation—treat all conductors as bare and energized.',
        },
      },
      {
        title: 'Climbing Systems, Knots & Hardware Ratings',
        summary:
          'ANSI Z133 governs life-support equipment specs, inspection, and two-point tie-in practices when operating a chainsaw aloft.',
        keyPoints: [
          'All climbing lines, lanyards, split-tails, and prusik loops must have a minimum breaking strength (MBS) of 5,400 lb (24.02 kN).',
          'Carabiners and snaps used for life support must have 5,000 lb (22.24 kN) MBS, be self-closing and self-double-locking (requiring at least two consecutive deliberate actions to open), and never be side-loaded.',
          'Arborists must be tied in and secured with a second point of attachment (lanyard) whenever operating a chainsaw in a tree unless the employer demonstrates a greater hazard.',
          'MRS (Moving Rope System / DdRT) creates a 2:1 mechanical advantage during ascent with dynamic friction at the tie-in point; SRS (Stationary Rope System / SRT) requires a dedicated rescue plan and base-anchor or canopy-anchor inspection.',
          'Common exam knots: Blake’s hitch (friction hitch), Bowline / Running Bowline (rigging/secure loop), Clove hitch (often backed up with half hitches), Figure-8 stopper knot (end of climbing line), Cow hitch (securing rigging blocks).',
        ],
        fieldTrap: {
          habit: 'Using rigging ropes for climbing when a climbing line is short or dirty.',
          examAnswer: 'Climbing lines must NEVER be used as rigging/lowering lines—rigging shock-loads fibers and compromises life safety.',
        },
      },
      {
        title: 'Chainsaw, Chipper, Rigging & Aerial Rescue Protocols',
        summary:
          'Job briefings, PPE, safe cutting mechanics, and pre-planned rescue procedures are required before any work begins.',
        keyPoints: [
          'Mandatory chainsaw PPE: ANSI Z89.1 hard hat, Z87.1 eye protection, hearing protection, chainsaw-protective legwear (chaps/pants — required on ground; optional aloft under Z133 but widely encouraged), and sturdy boots.',
          'Never drop-start a chainsaw. Engage the chain brake when taking more than two steps with a running saw or climbing.',
          'Avoid cutting with the upper quadrant of the bar tip (the kickback zone).',
          'Brush chipper safety: feed butt-end first from the side (never stand directly behind the infeed chute), never wear loose clothing or gauntlet gloves, and push short pieces with a wooden paddle—never hands or feet.',
          'Rigging physics: dynamic shock-loading multiplies peak forces dramatically. Redirecting a rigging line 180° through a pulley/block roughly doubles the load on the anchor block (minus friction). Working Load Limit (WLL) = Tensile Strength ÷ Design Factor (typically 5:1 to 10:1 depending on cycles/rigging).',
          'Aerial Rescue: First assess the scene for electrical or structural hazards! Call EMS before climbing if alone or assign a ground worker to call 911 immediately.',
        ],
      },
    ],
    examTips: [
      'When a question asks what you should do FIRST in an emergency/aerial rescue, the correct answer is always "assess the scene for hazards (especially electrical)" before approaching.',
      'Memorize 5,400 lb (rope/cordage) vs. 5,000 lb (carabiners/snaps) and 10 ft (non-qualified MAD ≤50 kV)—these numbers appear almost every exam.',
      'Job briefing must happen daily before work begins and whenever site conditions change.',
    ],
  },
  {
    domainId: 'pruning',
    standardsBadge: 'ANSI A300 Clause 5 (2023) • 14% of Exam (28 Qs)',
    overview:
      'Pruning is the #2 weighted domain. Expect heavy testing on ANSI A300 Clause 5 terminology, proper cut placement relative to the branch bark ridge and branch collar, structural pruning of young trees, palm pruning, and avoiding topping or lion’s tailing.',
    diagramType: 'pruning',
    keyNumbers: [
      { label: 'Max Live Foliage', value: '≤ 25%', context: 'General rule of thumb max live crown removed in a single growing season (less for mature/stressed trees)' },
      { label: 'Reduction Cut Ratio', value: '≥ 1/3', context: 'Remaining lateral branch should be at least 1/3 the diameter of the removed stem' },
      { label: 'Scaffold Spacing', value: '≥ 18 in', context: 'Vertical spacing for permanent scaffold limbs on large shade trees' },
      { label: 'Branch-to-Trunk Ratio', value: '< 1/2', context: 'Keep permanent lateral branches less than half the trunk diameter to prevent included bark' },
      { label: 'Palm Frond Cut Limit', value: 'Above 9–3', context: 'Never prune live palm fronds above the horizontal plane (9 and 3 o’clock)' },
      { label: 'Live Crown Ratio', value: '≥ 60%', context: 'Ideal minimum live crown ratio for young/developing trees (at least 1/2 to 2/3 of total height)' },
    ],
    sections: [
      {
        title: 'Branch Anatomy & Proper Cut Placement',
        summary:
          'Trees do not "heal" wounds; they compartmentalize them. Proper cut placement preserves the Branch Protection Zone (BPZ) inside the branch collar.',
        keyPoints: [
          'Make a branch removal cut just outside the Branch Bark Ridge (BBR) and Branch Collar—never flush with the trunk and never leaving a long stub.',
          'Flush cuts remove the branch collar, destroy the Branch Protection Zone, create oversized wounds, and accelerate trunk decay.',
          'Use the 3-cut method on limbs too heavy to hold by hand: (1) undercut 1–2 ft out to prevent bark tearing, (2) top cut slightly farther out to drop weight, (3) final clean cut just outside the collar.',
          'Wound dressings/pruning paints are NOT recommended—they do not prevent decay and can trap moisture or inhibit callusing (sole exception: fresh oak/elm wounds during high-vector season for Oak Wilt or Dutch Elm Disease).',
        ],
        fieldTrap: {
          habit: 'Making a flat "flush cut" so the trunk looks smooth and clean.',
          examAnswer: 'Flush cuts are a severe ANSI A300 violation. Always preserve the swollen branch collar so woundwood forms a clean concentric donut.',
        },
      },
      {
        title: 'ANSI A300 Clause 5 Cut Types & Pruning Objectives',
        summary:
          'ANSI A300 (2023 Clause 5) mandates specifying clear pruning objectives (e.g., risk reduction, clearance, structural improvement) and the exact cut types used.',
        keyPoints: [
          'Branch Removal Cut (thinning cut): removes a branch back to its point of origin on a larger parent stem.',
          'Reduction Cut (subordination cut): shortens a stem back to a lateral branch large enough to assume the terminal role (at least 1/3 the diameter of the cut stem).',
          'Heading Cut: cuts a stem back to a stub, bud, or lateral too small (<1/3) to assume dominance. Acceptable ONLY in specialized cases like pollarding, espalier, or restoring storm-damaged stubs—otherwise topping is unacceptable.',
          'Lion’s Tailing (over-thinning interior foliage): shifts weight and wind sail to branch tips, increases sunscald, sprouts watersprouts, and raises breakage risk.',
          'Structural Pruning (young trees): establish a single dominant central leader, suppress competing codominant stems early with reduction cuts, select well-spaced scaffold branches with wide U-shaped attachments.',
        ],
        fieldTrap: {
          habit: 'Using "crown thinning" to mean stripping out all inner suckers and sprouts.',
          examAnswer: 'Stripping interior foliage creates lion’s tailing! Proper thinning selectively removes outer/crowded branches to maintain even foliage distribution across the outer 2/3 of limbs.',
        },
      },
      {
        title: 'Timing, Growth Regulators & Palm Pruning',
        summary:
          'When you prune affects flowering, sap flow ("bleeding"), disease transmission, and energy reserves.',
        keyPoints: [
          'Best time for most structural/heavy pruning: dormant season (late winter/early spring) when stored carbohydrates are high and branch structure is visible.',
          'Spring-flowering trees (bloom on old wood, e.g., dogwood, redbud, magnolia): prune shortly AFTER bloom. Summer-flowering trees (bloom on new wood, e.g., crape myrtle): prune in late winter/dormant season.',
          'Avoid pruning during leaf expansion (spring flush) when stored energy reserves are lowest, or during active Oak Wilt / Dutch Elm Disease vector flights.',
          'Palms (monocots): never remove fronds above the 9-to-3 horizontal line ("hurricane cutting" weakens trunks and starves palms of potassium). Never use climbing spikes on live palms (wounds never compartmentalize).',
          'Plant Growth Regulators (PGRs like paclobutrazol): inhibit gibberellin synthesis to reduce shoot elongation, thicken leaves, and improve stress tolerance.',
        ],
      },
    ],
    examTips: [
      'Always distinguish a Reduction Cut (back to a lateral ≥ 1/3 diameter) from a Heading Cut / Topping (back to a stub or tiny lateral).',
      'Watch for "pollarding" vs. "topping": Pollarding is a formal, repeated training system started on young trees creating permanent pollard heads; topping is indiscriminate heading of mature limbs.',
      'Remember the Oak Wilt exception for wound paint—it is a classic ISA trick question.',
    ],
  },
  {
    domainId: 'tree-biology',
    standardsBadge: 'Study Guide Ch. 1 • 11% of Exam (22 Qs)',
    overview:
      'Tree Biology is the scientific foundation of everything else on the exam. You must understand vascular anatomy, wood growth, CODIT compartmentalization, photosynthesis/respiration, hormonal control, and root physiology.',
    diagramType: 'codit',
    keyNumbers: [
      { label: 'CODIT Strongest Wall', value: 'Wall 4', context: 'Barrier zone formed by cambium after wounding; resists outward spread into new wood' },
      { label: 'CODIT Weakest Wall', value: 'Wall 1', context: 'Plugs vertical xylem vessels; decay spreads fastest vertically' },
      { label: 'Absorbing Roots Depth', value: 'Top 12 in', context: 'Most fine absorbing roots lie in the upper 6–12 inches of oxygenated soil' },
      { label: 'Root Spread Radius', value: '2–3× Drip', context: 'Lateral roots commonly extend 2 to 3 times beyond the canopy dripline' },
      { label: 'Apical Hormone', value: 'Auxin', context: 'Produced in shoot tips; suppresses lateral buds and stimulates root initiation' },
      { label: 'Gas Exchange Pores', value: 'Stomata / Lenticels', context: 'Stomata in leaves (guard cells); lenticels in bark' },
    ],
    sections: [
      {
        title: 'Tree Anatomy: Meristems, Bark, Cambium, Phloem & Xylem',
        summary:
          'Primary growth (elongation) occurs at apical meristems; secondary growth (diameter/girth) occurs at lateral meristems (vascular cambium and cork cambium).',
        keyPoints: [
          'Xylem (wood/sapwood): conducts water and dissolved minerals UPWARD from roots; provides structural support and carbohydrate storage. Composed of vessels (hardwoods/angiosperms) or tracheids (conifers/gymnosperms).',
          'Phloem (inner bark): conducts photosynthates (sugars) primarily DOWNWARD (source to sink) through living sieve cells / sieve tube elements. Much thinner than xylem.',
          'Vascular Cambium: thin meristematic sheath between xylem and phloem that produces new xylem to the INSIDE and new phloem to the OUTSIDE each growing season.',
          'Rays: radial sheets of living parenchyma cells that transport carbohydrates laterally across growth rings and store starch.',
          'Symplast = living network of connected cells (phloem, cambium, parenchyma, rays); Apoplast = non-living water-conducting framework (xylem vessels/tracheids and cell walls).',
          'Heartwood vs. Sapwood: Sapwood is active, outer conducting xylem; heartwood is older, inner non-conducting wood darkened by extractives for decay resistance.',
        ],
        fieldTrap: {
          habit: 'Thinking trees have a deep carrot-like taproot going as deep as the tree is tall.',
          examAnswer: 'Most mature urban trees lose their taproot early. Over 80–90% of absorbing roots are shallow (top 12 inches) and spread 2–3× wider than the crown!',
        },
      },
      {
        title: 'CODIT — Compartmentalization of Decay in Trees',
        summary:
          'Developed by Dr. Alex Shigo, CODIT explains how trees wall off decay rather than healing damaged wood.',
        keyPoints: [
          'Wall 1 (Weakest): resists VERTICAL spread by plugging xylem vessels with tyloses or gums.',
          'Wall 2 (Moderately weak): resists INWARD (radial) spread via dense latewood at annual growth ring boundaries.',
          'Wall 3 (Strongest pre-existing wall): resists LATERAL (tangential) spread via living ray cells.',
          'Wall 4 (Strongest overall — "Barrier Zone"): chemically and anatomically distinct new tissue formed by the cambium AFTER wounding; prevents decay from spreading outward into newly formed wood (can cause ring shakes).',
          'Walls 1, 2, and 3 are the Reaction Zone (pre-existing wood); Wall 4 is the Barrier Zone (new growth).',
        ],
      },
      {
        title: 'Physiology: Photosynthesis, Transpiration, Hormones & Reaction Wood',
        summary:
          'Trees convert sunlight, CO₂, and water into sugars (photosynthesis) and burn those sugars with O₂ to fuel growth and defense (respiration).',
        keyPoints: [
          'Transpiration: water evaporates through leaf stomata (regulated by guard cells), pulling water up the xylem column via cohesion-tension and cooling leaves.',
          'Osmosis: water moves across root cell membranes from higher water potential (moist soil) to lower water potential (roots). High soil salts reverse osmosis and cause root burn!',
          'Apical Dominance (current season) vs. Apical Control (multi-year crown form): Excurrent trees (spruce, pine, sweetgum) maintain strong central leaders; Decurrent trees (oak, elm, maple) develop broad spreading crowns.',
          'Hormones: Auxin (shoot tips → suppresses lateral buds, encourages roots); Cytokinin (roots → promotes shoot/bud growth); Abscisic acid (closes stomata during drought); Gibberellin (cell elongation).',
          'Reaction Wood: Angiosperms (hardwoods) form TENSION wood on the UPPER side of a leaning stem; Gymnosperms (conifers) form COMPRESSION wood on the LOWER side.',
        ],
      },
    ],
    examTips: [
      'Memorize Reaction Wood with a quick cue: "Angiosperms pull from ABOVE (Tension); Conifers push from BELOW (Compression)."',
      'Xylem is INSIDE the cambium and moves water UP ("Xylem goes hi-lem"); Phloem is OUTSIDE and flows food DOWN ("Phloem flows down").',
      'Monocots (palms) have scattered vascular bundles and NO vascular cambium—so they do not grow in girth with annual rings and cannot form Wall 4.',
    ],
  },
  {
    domainId: 'tree-risk',
    standardsBadge: 'ANSI A300 Clauses 7, 8 & 13 • ISA TRAQ • 11% of Exam (22 Qs)',
    overview:
      'Tree Risk combines the ISA TRAQ qualitative risk framework, structural defect recognition, wood decay detection, and supplemental support systems (cabling, bracing, guying, and lightning protection).',
    diagramType: 'traq',
    keyNumbers: [
      { label: 'Cabling Placement', value: '2/3 Rule', context: 'Install cable ~2/3 of the distance from weak crotch to branch tips' },
      { label: 'Eye Bolt Drill Size', value: '+1/16 to 1/8"', context: 'Through-bolts drilled slightly oversized; lag hooks drilled 1/16–1/8" SMALLER than lag diameter' },
      { label: 'Cable Separation', value: '≥ 12 in', context: 'Minimum vertical distance between multiple cables on the same limb (or ≥ limb diameter)' },
      { label: 'Decay Shell Threshold', value: '< 30% t/R', context: 'Sound outer wood wall (t) less than ~30% of radius (R) increases failure concern (varies by crown/cavity opening)' },
      { label: 'TRAQ Risk Levels', value: '4 Ratings', context: 'Low, Moderate, High, Extreme (from Matrix 1 + Matrix 2)' },
      { label: 'Assessment Levels', value: 'Level 1, 2, 3', context: '1: Limited Visual (walk/drive-by); 2: Basic (360° ground); 3: Advanced (aerial/tomography/resistograph)' },
    ],
    sections: [
      {
        title: 'ISA TRAQ Methodology & The Two Risk Matrices',
        summary:
          'Risk requires BOTH a tree defect/likelihood of failure AND a target. Zero target = zero risk (though still a hazard potential).',
        keyPoints: [
          'Level 1 (Limited Visual): rapid drive-by or walk-by assessment to spot obvious imminent hazards.',
          'Level 2 (Basic Assessment): thorough 360-degree ground inspection of crown, trunk, root collar, and site using simple tools (binoculars, sounding mallet, probe).',
          'Level 3 (Advanced Assessment): specialized tools/techniques—aerial climbing inspection, resistograph micro-drilling, sonic tomography, root collar excavation, or static pull testing.',
          'Matrix 1 combines Likelihood of Failure (Improbable, Possible, Probable, Imminent) × Likelihood of Impacting Target (Very Low, Low, Medium, High) → Likelihood of Failure & Impact (Unlikely, Somewhat Likely, Likely, Very Likely).',
          'Matrix 2 combines Matrix 1 output × Consequences of Failure (Negligible, Minor, Significant, Severe) → Final Risk Rating (Low, Moderate, High, Extreme).',
          'Target mitigation (moving a picnic bench or closing a trail) is often the cheapest, lowest-impact risk mitigation option!',
        ],
      },
      {
        title: 'Structural Defects & Wood Decay Recognition',
        summary:
          'Know which defects represent high mechanical load weaknesses and how fungi degrade wood strength.',
        keyPoints: [
          'Codominant stems with INCLUDED BARK lack overlapping wood fibers and branch collars, creating one of the most common structural failure points.',
          'Root plate instability indicators: heaving soil mounds opposite the lean, freshly cracked soil, severed buttress roots, or sudden progressive lean (vs. old corrected "sweep" lean).',
          'Response growth (adaptive growth / ribs / bulging) indicates the tree is detecting and compensating for internal stress or decay.',
          'Decay fungi types: White rot degrades lignin AND cellulose (wood becomes pale, fibrous/stringy); Brown rot degrades cellulose leaving brown, brittle, cubical blocks (high brittle-snap risk); Soft rot occurs in wet/low-oxygen conditions.',
          'Fruiting bodies (conks/mushrooms) indicate advanced internal decay already present inside the wood.',
        ],
      },
      {
        title: 'Cabling, Bracing, Guying & Lightning Protection (ANSI A300 Clauses 7 & 8)',
        summary:
          'Supplemental support systems reduce risk—they NEVER eliminate it and require periodic inspection.',
        keyPoints: [
          'Static steel cables (7-strand common grade or EHS—Extra High Strength): EHS is stronger but stiffer and requires dead-end grips (cannot be eye-spliced by hand like 7-strand common grade).',
          'Dynamic cables (synthetic woven rope, e.g., Cobra): allow natural branch sway to encourage continued reaction wood formation while catching extreme gusts.',
          'Install cables ~2/3 distance from weak union to branch tips. Never wrap cable directly around a limb (girdles it); use eye bolts, through-bolts, or lag hooks (lag hooks only in sound wood ≤ 8–10" limb diameter, never in decayed wood!).',
          'Bracing rods (threaded steel rods) are installed through split/weak unions to resist twisting and shearing—ALWAYS pair bracing with a cable installed higher in the crown!',
          'Lightning protection (Clause 8): copper air terminal near crown top, copper conductor run down trunk (minimum 8" bend radius, fastened with standoffs), connected to ground rod ≥ 8 ft deep at least 10 ft from trunk (outside root flare) in moist soil.',
        ],
        fieldTrap: {
          habit: 'Using lag hooks on a large 14-inch decayed limb because it is faster than drilling all the way through.',
          examAnswer: 'Never install lag hooks in decayed wood or oversized limbs! Use through-hardware (eye bolts or amon-eye nuts with heavy-duty round washers) whenever wood is decayed or diameter exceeds ~8–10 inches.',
        },
      },
    ],
    examTips: [
      'Remember: No target = No risk! If a dead tree stands deep in a fenced-off wilderness area with zero occupancy, its TRAQ risk rating is effectively None/Low.',
      'Extra High Strength (EHS) cable MUST be terminated with dead-end grips (preformed wraps), NOT eye splices.',
      'Brown rot = cubical, brittle (destroys cellulose). White rot = fibrous, stringy (destroys lignin & cellulose).',
    ],
  },
  {
    domainId: 'tree-id-selection',
    standardsBadge: 'Study Guide Ch. 2 & 6 • 9% of Exam (18 Qs)',
    overview:
      'Covers plant taxonomy, binomial nomenclature, leaf and twig morphology, dichotomous keys, hardiness zones, and matching the right tree species to urban site constraints.',
    keyNumbers: [
      { label: 'Opposite Mnemonic', value: 'MADCapHorse', context: 'Maple, Ash, Dogwood, Caprifoliaceae (viburnum), Horsechestnut/Buckeye' },
      { label: 'Taxonomy Order', value: 'K-P-C-O-F-G-S', context: 'Kingdom, Phylum, Class, Order, Family, Genus, Specific Epithet' },
      { label: 'USDA Zone Step', value: '10 °F / 5 °F', context: 'Each USDA Hardiness Zone spans 10 °F avg annual extreme min temp (a/b subzones = 5 °F)' },
      { label: 'Under-Wire Height', value: '≤ 25 ft', context: 'Mature height limit for small utility-compatible trees planted beneath overhead power lines' },
    ],
    sections: [
      {
        title: 'Taxonomy & Binomial Nomenclature',
        summary:
          'Scientific names prevent confusion across regions and tell you genetic relatedness (and often shared pests or site tolerances).',
        keyPoints: [
          'Binomial format: Genus (capitalized) + specific epithet (lowercase), both italicized (or underlined when handwritten): e.g., Quercus rubra.',
          'Cultivar ("cultivated variety"): propagated clonally for specific traits, written in single quotes, NOT italicized, capitalized: Acer rubrum \'October Glory\'.',
          'Variety (botanical): naturally occurring variant, written after "var." in lowercase italics: Gleditsia triacanthos var. inermis.',
          'Hybrid: denoted with an "×" (e.g., Platanus × acerifolia — London planetree).',
          'Angiosperms (flowering plants, enclosed seeds — mostly broadleaf deciduous) vs. Gymnosperms (naked seeds in cones — conifers like pines, spruces, firs, plus Ginkgo).',
        ],
      },
      {
        title: 'Morphology & Diagnostic Identification Traits',
        summary:
          'When identifying an unknown tree, inspect arrangement first, then leaf composition, margins, venation, buds, bark, and fruit.',
        keyPoints: [
          'Leaf/Bud Arrangement: Opposite (paired across stem — MADCapHorse), Alternate (staggered — oaks, elms, birches, cherries), or Whorled (3+ per node — catalpa).',
          'Simple vs. Compound leaves: Look for the AXILLARY BUD at the base of the petiole! Leaflets of a compound leaf (pinnate, bipinnate, palmate) do NOT have buds at their bases.',
          'Leaf Margins: Entire (smooth), Serrate (saw-toothed), Doubly serrate (elm/birch), Dentate (outward teeth), Crenate (rounded), Lobed (oaks/maples).',
          'Conifer Needles: Pines (Pinus) grow in fascicles/bundles (2, 3, or 5 needles — White pine = 5 letters = 5 needles!); Spruces (Picea) have sharp square needles on woody pegs; Firs (Abies) have flat soft needles leaving round suction-cup scars.',
          'Winter ID: relies on opposite/alternate buds, terminal bud clusters (oaks), leaf scars, bundle scars, lenticels (cherries/birches), and chambered pith (walnut/hackberry).',
        ],
      },
      {
        title: 'Site Analysis & Right Tree, Right Place Selection',
        summary:
          'Choosing an adapted species prevents 80% of future maintenance, pest, and infrastructure conflicts.',
        keyPoints: [
          'Assess above-ground constraints: overhead utility lines (select mature height ≤ 25 ft), building setbacks, sight lines, street lights, wind exposure, reflected heat.',
          'Assess below-ground constraints: soil volume (adequate root space is #1 urban limiter), soil pH (pin oak & red maple suffer iron/manganese chlorosis in high-pH alkaline soils!), drainage, compaction, de-icing salts, underground utilities.',
          'Acclimation vs. Hardiness: USDA Hardiness Zones measure cold tolerance only—also evaluate heat zones, drought tolerance, and urban air pollution tolerance.',
          'Biodiversity Rule (10-20-30 Guideline): Urban forest should contain no more than 10% of any one species, 20% of any one genus, and 30% of any one family to prevent catastrophic pest wipeouts (like EAB or Dutch Elm Disease).',
        ],
      },
    ],
    examTips: [
      'If a question asks how to tell a leaflet from a simple leaf, the answer is ALWAYS "check for a bud in the axil at the base of the petiole."',
      'Pin oak (Quercus palustris) in alkaline soil = classic ISA exam question for iron chlorosis (interveinal yellowing on new leaves).',
      'Know cultivar formatting: Genus capitalized, epithet lowercase, both italic; \'Cultivar\' in single quotes, upright.',
    ],
  },
  {
    domainId: 'installation-establishment',
    standardsBadge: 'ANSI A300 Clause 10 • ANSI Z60.1 • 9% of Exam (18 Qs)',
    overview:
      'Proper planting depth, root-ball preparation, mulching, watering, and early care make or break tree survival. Planting too deep is one of the #1 preventable causes of urban tree decline.',
    keyNumbers: [
      { label: 'Hole Width', value: '2–3× Ball', context: 'Dig planting hole 2–3 times wider than root ball with sloped sides' },
      { label: 'Hole Depth', value: 'No Deeper', context: 'Dig no deeper than root ball; place trunk flare at or 1–2" ABOVE finished grade' },
      { label: 'Mulch Depth', value: '2–4 in', context: 'Wide organic mulch ring ("donut"), kept 2–4" off trunk bark—NO mulch volcanoes' },
      { label: 'B&B Ball Sizing', value: '10–12 in/cal', context: 'ANSI Z60.1 standard: ~10–12" root ball diameter per inch of trunk caliper' },
      { label: 'Stake Removal', value: '≤ 1 Year', context: 'Stake ONLY when necessary; allow trunk sway; remove ties within 1 growing season' },
      { label: 'Root Ball Loss', value: 'Up to 95%', context: 'Field-dug B&B trees can lose up to 90–95% of absorbing roots at harvest' },
    ],
    sections: [
      {
        title: 'Nursery Stock Types & Quality Inspection (ANSI Z60.1)',
        summary:
          'Compare Bare-Root, Containerized/Container-Grown, and Balled & Burlapped (B&B) stock, and inspect for defects before planting.',
        keyPoints: [
          'Bare-root: lightweight, inexpensive, easy to inspect roots, must be planted dormant and kept moist at all times.',
          'Container-grown: extended planting season, lightweight, but high risk of circling/pot-bound/stem-girdling roots—MUST shave, score, or tease outer circling roots before planting.',
          'Balled & Burlapped (B&B): handle by the root ball (NEVER lift by the trunk!). Remove ALL twine/rope from the trunk, and remove wire basket and burlap from at least the top 1/3 to 1/2 of the root ball (completely remove synthetic/treated burlap).',
          'Check for trunk flare burial in the nursery ball—excavate excess soil on top of the root ball until the first structural roots (root flare) are clearly visible!',
        ],
      },
      {
        title: 'Planting Technique, Backfill & Mulching',
        summary:
          'Roots need oxygen and loose surrounding soil to expand rapidly out of the planting pit.',
        keyPoints: [
          'Set the root ball on firm, UNDISTURBED soil at the bottom of the hole so it does not settle below grade.',
          'Backfill with native site soil (generally DO NOT heavily amend backfill—creates a "bathtub" or textural interface that keeps roots trapped inside the hole).',
          'Water in during backfill to eliminate air pockets—do not stomp soil heavily when wet (causes compaction).',
          'Apply 2–4 inches of coarse organic mulch (wood chips) extending as far out as practical, pulling mulch back from the trunk flare.',
          'Mulch benefits: moderates soil temperature, conserves moisture, suppresses turf competition, prevents mower/string-trimmer damage, improves soil organic matter and structure over time.',
        ],
        fieldTrap: {
          habit: 'Digging a deep hole, adding rich compost/potting mix at the bottom, and pruning 30% of the crown to "compensate for root loss."',
          examAnswer: 'NEVER dig deeper than the root ball, avoid heavy backfill amendments, and DO NOT heavily prune at planting! Leave healthy foliage to produce auxins and sugars that drive new root regeneration (prune only dead, broken, or rubbing limbs at planting).',
        },
      },
      {
        title: 'Staking, Irrigation & Establishment Care',
        summary:
          'Establishment typically takes ~1 year per inch of trunk caliper in temperate climates.',
        keyPoints: [
          'Only stake trees if site conditions demand it (windy sites, bare-root, top-heavy crown, vandalism protection). Use wide, flexible ties placed low on the trunk so the upper trunk sways—sway stimulates trunk taper and root development!',
          'Remove stakes and ties within 1 year to prevent trunk girdling and weak taper.',
          'Irrigation is the single most critical post-planting factor: water frequently on the root ball during establishment (light frequent water initially, transitioning to deeper, less frequent watering over a widening zone).',
          'Transplant shock: characterized by reduced twig growth, small/scorched leaves, and crown dieback while roots re-establish.',
        ],
      },
    ],
    examTips: [
      'Always answer "do NOT prune healthy live crown to compensate for root loss at planting"—that is an outdated myth explicitly tested on the ISA exam.',
      'Girdling roots + buried root flare = flat-sided trunk ("telephone pole" look) going straight into the ground without flare.',
      'Tree wraps are generally discouraged unless specifically needed for thin-barked species against sunscald/frost cracks—and must be removed promptly.',
    ],
  },
  {
    domainId: 'diagnosis-treatment',
    standardsBadge: 'ANSI A300 Clause 14 • PHC & IPM • 9% of Exam (18 Qs)',
    overview:
      'Diagnosis requires systematic detective work—separating abiotic site stress from biotic pests/pathogens, distinguishing signs from symptoms, and applying Plant Health Care (PHC) and Integrated Pest Management (IPM).',
    keyNumbers: [
      { label: 'Disease Triangle', value: '3 Factors', context: 'Susceptible Host + Virulent Pathogen + Favorable Environment' },
      { label: 'Abiotic Share', value: '70–90%', context: 'Vast majority of urban tree problems originate from abiotic/site stress' },
      { label: 'Diagnostic Step 1', value: 'ID the Plant', context: 'Always positively identify the tree species FIRST to narrow host-specific issues' },
      { label: 'PHC Core Focus', value: 'Proactive', context: 'Plant Health Care emphasizes holistic tree vitality and prevention over reactive spraying' },
    ],
    sections: [
      {
        title: 'Systematic Diagnosis: Signs vs. Symptoms & Biotic vs. Abiotic',
        summary:
          'Never jump to a pesticide prescription before identifying the tree, inspecting the whole site, and checking patterns.',
        keyPoints: [
          'Step 1: Accurately identify the tree species (many pests/diseases are host-specific). Step 2: Look for patterns across the site and across species.',
          'Abiotic disorders (non-living: drought, road salt, herbicide drift, freeze, grade change, nutrient deficiency) often appear UNIFORMLY across a tree or affect MULTIPLE UNRELATED SPECIES at the same time, and do not spread over time.',
          'Biotic disorders (living: fungi, bacteria, viruses, insects, nematodes) typically show RANDOM or patchy progression, spread over time, and are usually HOST-SPECIFIC (e.g., Emerald Ash Borer only attacks Fraxinus).',
          'SIGN = physical evidence of the causal agent itself (conks, mycelial fans, insect frass, exit holes, egg masses, honeydew/sooty mold, bacterial ooze).',
          'SYMPTOM = the tree’s visible reaction/response (chlorosis, wilting, leaf scorch, dieback, galls, witches’ broom, cankers).',
        ],
        fieldTrap: {
          habit: 'Seeing bark beetles or borers and immediately blaming them as the primary cause of death.',
          examAnswer: 'Most borers and bark beetles are SECONDARY pests attacking trees already weakened by abiotic stress (drought, root injury, planting depth). Treat the underlying stress, not just the insect!',
        },
      },
      {
        title: 'Major Insect Guilds & Pathogen Groups',
        summary:
          'Understanding feeding damage and pathogen biology guides accurate diagnosis and treatment timing.',
        keyPoints: [
          'Chewing insects (caterpillars, beetles, sawflies): cause defoliation, skeletonizing, notched leaves, or galleries under bark (borers like Emerald Ash Borer make serpentine S-shaped galleries and D-shaped exit holes).',
          'Piercing-sucking insects (aphids, scales, adelgids, spider mites, lace bugs): cause stippling, chlorosis, curling, and excrete sticky HONEYDEW → grows black SOOTY MOLD (cosmetic fungus, not parasitic!).',
          'Vascular Wilts (Oak Wilt, Dutch Elm Disease, Verticillium Wilt): fungi plug xylem vessels causing rapid flagging/wilting and dark vascular streaking in sapwood; can spread via root grafts or insect vectors.',
          'Bacteria (e.g., Fire Blight — Erwinia amylovora on Rosaceae): causes shepherd’s crook shoot tips, blackened scorched leaves, and bacterial ooze.',
          'Fungal leaf spots/anthracnose: favored by cool, wet springs; mostly aesthetic on healthy mature trees.',
          'Allelopathy: chemical inhibition of one plant by another (classic example: juglone from Black Walnut, Juglans nigra).',
        ],
      },
      {
        title: 'Plant Health Care (PHC) & Integrated Pest Management (IPM)',
        summary:
          'PHC is a proactive, holistic ecosystem approach; IPM uses monitoring and action thresholds to combine control tactics responsibly.',
        keyPoints: [
          'Action Threshold: pest population level at which treatment is warranted to prevent unacceptable aesthetic, economic, or health damage.',
          'Control Hierarchy: Cultural (watering, mulching, right species) → Mechanical/Physical (pruning out tents, barriers, water jets) → Biological (predators, parasitoids, Bt bacterium) → Chemical (biorational/selective before broad-spectrum).',
          'Biorational pesticides: insecticidal soaps, horticultural oils (suffocate soft-bodied pests/eggs), Bacillus thuringiensis (Bt — targets specific larvae), neem/azadirachtin. Less impact on beneficials.',
          'Systemic insecticides/fungicides (trunk injection, soil drench): move inside vascular system (xylem) to target borers/sucking pests with minimal drift; avoid excessive trunk-injection wounding.',
          'Pest Resurgence & Secondary Pest Outbreak: broad-spectrum sprays kill natural predators, allowing target or minor pests (like spider mites) to explode afterward.',
        ],
      },
    ],
    examTips: [
      'Signs vs. Symptoms is guaranteed to show up: Conks, frass, webs, egg masses = SIGNS. Wilting, chlorosis, scorch, cankers = SYMPTOMS.',
      'Sooty mold grows on insect honeydew—you manage it by controlling the piercing-sucking insects (aphids/scale), NOT by spraying a fungicide!',
      'D-shaped exit holes + S-shaped larval galleries in Fraxinus = Emerald Ash Borer (Agrilus planipennis).',
    ],
  },
  {
    domainId: 'trees-construction',
    standardsBadge: 'ANSI A300 Clauses 9 & 12 • 9% of Exam (18 Qs)',
    overview:
      'Construction damage is often invisible at first, causing slow decline 3–7 years later. ISA heavily tests Tree Protection Zone (TPZ) design, grade changes, trenching vs. tunneling, and pre-construction planning.',
    keyNumbers: [
      { label: 'TPZ Baseline Formula', value: '1 ft / in DBH', context: 'Standard minimum TPZ radius = 1 ft per inch of trunk diameter (DBH)' },
      { label: 'Species Multiplier', value: '0.5 – 1.5×', context: '0.5× (young tolerant) to 1.5× (mature/sensitive species like beech or white oak)' },
      { label: 'Max Root Severing', value: 'Avoid < 3–5× DBH', context: 'Cutting structural roots within 3–5× trunk diameter radius risks immediate windthrow' },
      { label: 'Protective Mulch', value: '6–12 in', context: 'Temporary thick coarse wood-chip buffer + plywood/steel plates if vehicle crossing is unavoidable' },
    ],
    sections: [
      {
        title: 'Pre-Construction Planning & Tree Protection Zones (TPZ)',
        summary:
          'The arborist should be involved during the DESIGN/PLANNING phase—before grading plans are finalized or bulldozers arrive.',
        keyPoints: [
          'TPZ (Tree Protection Zone) is the fenced-off area around a tree where NO grading, trenching, material storage, concrete washout, or equipment traffic is allowed.',
          'TPZ Radius = DBH (inches) × Species/Age Multiplier (0.5 to 1.5 ft/in DBH; 1.0 ft/in DBH is the standard baseline). Alternative quick visual: dripline or beyond.',
          'Install sturdy, clearly signed fencing (chain-link or high-visibility anchored fencing) BEFORE site clearing starts and maintain it until final landscaping.',
          'Evaluate trees for preservation based on species tolerance, age/vigor, structural soundness, and site suitability—sometimes removing a poor tree before construction is smarter than saving a doomed hazard.',
        ],
      },
      {
        title: 'Soil Compaction, Grade Changes & Utility Installation',
        summary:
          'Compaction and fill soil suffocate roots by destroying macropores and cutting off oxygen diffusion.',
        keyPoints: [
          'Adding fill soil over roots smothers absorbing roots by reducing O₂ and trapping CO₂/moisture. Even a few inches of clay fill can kill sensitive mature trees.',
          'Lowering the grade (cutting) directly severs the shallow absorbing and structural root system and strips away fertile topsoil.',
          'Utility Installation: TUNNELING (directional boring beneath roots, ideally ≥ 24–36" deep) is far superior to open TRENCHING through the TPZ.',
          'If roots must be cut: use an air excavation tool (AirSpade) to expose roots and make clean pruning cuts with sharp saws/loppers—NEVER tear/shred roots with a backhoe bucket.',
          'Mitigating unavoidable equipment access: lay 6–12 inches of coarse wood-chip mulch topped with interlocking mats/plywood to disperse axle load and minimize compaction.',
        ],
        fieldTrap: {
          habit: 'Building a small stone "tree well" right around the trunk and dumping 2 feet of fill soil over the rest of the root zone.',
          examAnswer: 'A small trunk well only keeps fill off the bark—it does NOT save the outer absorbing roots! Full aeration systems (gravel blanket + perforated vent pipes) are complex and often fail; avoiding grade changes inside the TPZ is always preferred.',
        },
      },
      {
        title: 'Post-Construction Remediation & Care',
        summary:
          'Trees stressed by construction need water, oxygen, and soil rehabilitation—NOT heavy nitrogen fertilizer.',
        keyPoints: [
          'Vertical mulching, radial trenching (air-spading trenches filled with compost/topsoil), and soil fracturing help restore aeration to compacted soils.',
          'Irrigate deeply during dry periods and maintain organic mulch over the root zone.',
          'DO NOT aggressively fertilize newly root-damaged construction trees with quick-release nitrogen—high salts worsen water stress and force excess shoot growth the damaged roots cannot support.',
          'Monitor for 3–5+ years for delayed decline, secondary borers, and root-plate instability.',
        ],
      },
    ],
    examTips: [
      'When asked "When is the best time to involve an arborist in a construction project?", the answer is ALWAYS "During the initial design/planning phase."',
      'Tunneling/boring under roots beats open trenching every single time on the exam.',
      'Avoid quick-release nitrogen fertilization on trees that just suffered major root loss!',
    ],
  },
  {
    domainId: 'soil-management',
    standardsBadge: 'ANSI A300 Clause 6 • Study Guide Ch. 3–5 • 7% of Exam (14 Qs)',
    overview:
      'Soil Management covers physical, chemical, and biological soil properties, water movement, mycorrhizae, essential nutrients, and fertilizer calculations.',
    keyNumbers: [
      { label: 'Ideal Soil Volume', value: '50 / 25 / 25', context: '50% solids (45% mineral, 5% organic) + 25% water + 25% air pore space' },
      { label: 'Ideal Soil pH', value: '6.0 – 6.5', context: 'Slightly acidic range where most essential nutrients are maximally available' },
      { label: 'pH Scale Factor', value: '10× per Unit', context: 'Logarithmic scale: pH 5.0 is 10× more acidic than 6.0 and 100× more acidic than 7.0' },
      { label: 'Slow-Release N Rate', value: '2–4 lb / 1k ft²', context: 'Typical slow-release actual nitrogen rate per 1,000 sq ft (≤ 1–2 lb for quick-release)' },
      { label: 'Macronutrients', value: 'N-P-K (+Ca,Mg,S)', context: 'Primary: Nitrogen, Phosphorus, Potassium; Secondary: Calcium, Magnesium, Sulfur' },
      { label: 'Water Movement', value: 'Field Capacity', context: 'Water remaining after gravitational water drains; PWP = permanent wilting point' },
    ],
    sections: [
      {
        title: 'Soil Physical Properties & Horizons',
        summary:
          'Soil texture (sand/silt/clay percentages) is permanent; soil structure (aggregation of particles into peds) can be improved—or destroyed by compaction.',
        keyPoints: [
          'Soil Horizons: O (organic litter), A (topsoil—dark, fertile, highest root & microbial activity), E (eluviation/leached zone), B (subsoil—accumulated clay/minerals), C (parent material), R (bedrock). Urban soils are often severely disturbed/missing O & A horizons.',
          'Texture: Sand (largest particles, large macropores, fast drainage, low water/nutrient holding), Silt (medium), Clay (smallest particles, tiny micropores, slow drainage, high water & CEC). Loam is a balanced blend.',
          'Macropores hold AIR and drain gravitational water; Micropores hold AVAILABLE WATER via capillary action. Compaction collapses macropores first, suffocating roots!',
          'Bulk Density: mass of dry soil per unit volume. High bulk density = compacted soil = root growth restricted.',
        ],
      },
      {
        title: 'Soil Chemistry: pH, CEC & Essential Nutrients',
        summary:
          'Soil pH governs nutrient solubility; Cation Exchange Capacity (CEC) measures the soil’s ability to hold positively charged nutrient ions.',
        keyPoints: [
          'Cation Exchange Capacity (CEC): clay and organic matter carry NEGATIVE electrical charges that attract and hold positive cations (Ca²⁺, Mg²⁺, K⁺, NH₄⁺). High clay/organic matter = high CEC = more fertile & higher buffering capacity.',
          'pH effects: High pH (>7.5, alkaline) locks up micronutrients like Iron (Fe) and Manganese (Mn) → interveinal chlorosis on acid-loving trees (pin oak, red maple, river birch). Raise acidic pH with LIME; lower alkaline pH with elemental SULFUR (temporary in calcareous soils).',
          'Complete fertilizer contains all three primary macronutrients (N-P-K). Fertilizer analysis (e.g., 20-5-10) = % Nitrogen (N) – % Phosphate (P₂O₅) – % Potash (K₂O) by weight.',
          'Fertilizer Math Formula: Pounds of Product Needed = (Desired lb N per 1,000 ft² × Area in 1,000s of ft²) ÷ (% N as decimal).',
          'Example: Apply 3 lb N/1,000 ft² over 2,000 ft² using 20-5-10 → Total N = 3 × 2 = 6 lb N → Product = 6 ÷ 0.20 = 30 lb of fertilizer.',
        ],
        fieldTrap: {
          habit: 'Fertilize every stressed tree every spring as a cure-all.',
          examAnswer: 'Always base fertilization on a SOIL or FOLIAR TEST and a clear objective! Never fertilize drought-stressed or newly root-severed trees without water, and prefer slow-release nitrogen (≥50% WIN — water-insoluble nitrogen) to avoid salt burn and leaching.',
        },
      },
      {
        title: 'Soil Biology & Water Management',
        summary:
          'Healthy soil is alive—the rhizosphere (zone immediately around roots) teems with beneficial microbes.',
        keyPoints: [
          'Mycorrhizae: symbiotic relationship between beneficial fungi and tree roots—fungi dramatically increase water and phosphorus/mineral absorption; tree supplies carbohydrates to the fungi.',
          'Water states: Saturation (all pores full of water, zero air) → Gravitational water drains → Field Capacity (ideal: macropores have air, micropores hold water) → Permanent Wilting Point (remaining water held too tightly for roots).',
          'Infiltration rate (water entering surface) vs. Percolation rate (water moving down through profile). Perform a percolation test in suspect urban sites before planting.',
          'Irrigation best practice: deep, infrequent watering encourages deep, resilient root systems (shallow frequent watering creates weak surface roots).',
          'Antitranspirants: coatings sprayed on leaves to temporarily reduce water loss—use sparingly as they also reduce photosynthesis and gas exchange.',
        ],
      },
    ],
    examTips: [
      'Practice the N-P-K math formula in the Interactive Lab until you can do it in 20 seconds—there are almost always 1–3 fertilizer math questions!',
      'Remember: Clay & organic matter have NEGATIVE charges, so they hold POSITIVE cations (high CEC).',
      'Buffering capacity = resistance to change in pH (high clay/OM soils require far more lime or sulfur to shift pH than sandy soils).',
    ],
  },
  {
    domainId: 'urban-forestry',
    standardsBadge: 'Study Guide Ch. 14 • CTLA Valuation • 6% of Exam (12 Qs)',
    overview:
      'Urban Forestry zooms out from individual tree care to community-wide canopy management, ecosystem services, municipal tree ordinances, inventories, risk policies, and appraisal methods.',
    keyNumbers: [
      { label: 'Diversity Rule', value: '10-20-30', context: 'Max 10% single species, 20% single genus, 30% single family in an urban forest' },
      { label: 'CTLA Valuation', value: 'Trunk Formula', context: 'Council of Tree & Landscape Appraisers method for large trees beyond nursery replacement size' },
      { label: 'Inventory Types', value: '3 Modes', context: 'Sample (statistical), Partial (street/park focus), Complete (100% GIS-mapped)' },
      { label: 'Stormwater Benefit', value: 'Interception', context: 'Canopy slows rainfall, reduces peak runoff, filters pollutants, recharges groundwater' },
    ],
    sections: [
      {
        title: 'Urban Forest Benefits & Green Infrastructure',
        summary:
          'Urban trees are measurable municipal infrastructure providing environmental, economic, and social returns that exceed maintenance costs.',
        keyPoints: [
          'Environmental benefits: stormwater runoff interception, urban heat island reduction (shading + evapotranspiration), air pollutant capture (PM₂.₅, O₃, NO₂), carbon sequestration, wildlife habitat.',
          'Economic benefits: lower summer cooling costs (shade on west/east sides) and winter windbreak heating savings (evergreens on windward/north-northwest sides), higher residential property values, longer asphalt pavement life.',
          'Social/Health benefits: stress reduction, faster hospital recovery, calmer traffic speeds, stronger neighborhood cohesion.',
          'Tools like i-Tree quantify ecosystem services in dollar values for municipal budget proposals.',
        ],
      },
      {
        title: 'Management Plans, Inventories & Municipal Ordinances',
        summary:
          'Effective urban forestry shifts municipalities from reactive crisis calls to proactive cyclical maintenance.',
        keyPoints: [
          'Tree Inventory: collects species, DBH, condition, location (GIS), maintenance needs, and risk ratings. Drives budget planning, pruning cycles, and pest response.',
          'Urban Forest Management Plan (UFMP): strategic long-term document setting canopy cover goals, species diversity targets, maintenance schedules, funding, and emergency storm response.',
          'Tree Ordinances: legal regulations protecting public (street/park) trees and sometimes private heritage/specimen trees—establish a Tree Board, permit requirements, and mitigation/replacement standards.',
          'Specifications vs. Standards: Standards (ANSI A300) set the industry consensus benchmark; Specifications are detailed, legally binding contract instructions written for a specific job/bid.',
          'Tree Valuation (CTLA Guide for Plant Appraisal): Replacement Cost Method (for transplantable sizes) vs. Trunk Formula Technique (adjusts base cost by species, condition, and location factors for large trees).',
        ],
      },
    ],
    examTips: [
      'Standards (ANSI A300) vs. BMPs (ISA Best Management Practices — how to apply standards) vs. Specifications (contract-specific instructions) is a frequent exam distinction!',
      'To maximize summer shade energy savings in the Northern Hemisphere, plant deciduous trees on the WEST and EAST sides of a building (blocks summer sun, lets winter sun through after leaf drop).',
      'Proactive cyclical pruning is more cost-effective and reduces storm liability compared to reactive on-demand pruning.',
    ],
  },
]
