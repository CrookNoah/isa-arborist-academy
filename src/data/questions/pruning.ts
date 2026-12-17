import type { Question } from '../../types'

export const PRUNING_QUESTIONS: Question[] = [
  {
    "id": "pr-01",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Proper Cut Placement",
    "stem": "Where should the final cut be made when removing a living branch back to the trunk?",
    "options": [
      "Six inches out from the trunk to keep decay away from the parent stem",
      "Just outside the branch bark ridge and branch collar without a stub",
      "Flush with the trunk bark so the cut surface is completely flat",
      "At a 45-degree downward angle straight through the branch collar"
    ],
    "correctIndex": 1,
    "explanation": "Cutting just outside the branch bark ridge (BBR) and branch collar preserves the chemical and anatomical Branch Protection Zone (BPZ), enabling rapid concentric woundwood closure.",
    "reference": "ANSI A300 Clause 5 • Branch Removal Cut"
  },
  {
    "id": "pr-02",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Reduction vs. Heading Cuts",
    "stem": "To qualify as a proper Reduction Cut under ANSI A300, the remaining lateral branch should generally be at least what fraction of the diameter of the stem being removed?",
    "options": [
      "Equal to or larger than the removed stem",
      "At least 1/2 the diameter of the removed stem",
      "At least 1/10 the diameter of the removed stem",
      "At least 1/3 the diameter of the removed stem"
    ],
    "correctIndex": 3,
    "explanation": "The 1/3 rule ensures the remaining lateral is large enough to assume apical dominance and supply enough foliage to keep the junction alive and compartmentalize the cut.",
    "reference": "ANSI A300 Clause 5 • Pruning Cuts"
  },
  {
    "id": "pr-03",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Live Foliage Removal Limit",
    "stem": "As a general ISA guideline, what is the maximum percentage of live foliage that should be removed from a healthy, young-to-medium-aged tree in a single growing season?",
    "options": [
      "50%",
      "25%",
      "10%",
      "40%"
    ],
    "correctIndex": 1,
    "explanation": "Removing more than 25% of live foliage in a single season depletes carbohydrate reserves, triggers vigorous watersprouts, and stresses the root system (older/stressed trees should receive much less, ~5–10%).",
    "reference": "Study Guide Ch. 7 • Pruning Dose"
  },
  {
    "id": "pr-04",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Flush Cuts",
    "stem": "Why are flush cuts harmful to long-term tree health and structure?",
    "options": [
      "They immediately cut total canopy photosynthesis by more than half",
      "They leave excessive dead heartwood protruding outside the collar",
      "They stimulate excessive root suckering and suppress apical buds",
      "They remove the branch collar and BPZ, enlarging wounds and decay"
    ],
    "correctIndex": 3,
    "explanation": "Flush cutting slices straight into trunk xylem and destroys the branch collar’s defense zone, allowing decay columns to enter the main trunk rapidly.",
    "reference": "Study Guide Ch. 7 • Wound Response"
  },
  {
    "id": "pr-05",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Three-Cut Method",
    "stem": "What is the primary purpose of the FIRST cut (undercut) in the three-cut branch removal method?",
    "options": [
      "To stimulate concentric callus and woundwood growth on the underside",
      "To prevent bark from tearing down the trunk when the limb falls",
      "To steer the falling limb laterally away from nearby structures",
      "To establish the final clean cut angle outside the branch collar"
    ],
    "correctIndex": 1,
    "explanation": "An undercut ~1/4 to 1/3 through the underside of the branch stops bark from ripping down the parent trunk as the limb drops during the second (top) cut.",
    "reference": "Study Guide Ch. 7 • Proper Pruning Technique"
  },
  {
    "id": "pr-06",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Wound Dressings",
    "stem": "In which situation does ISA guidance support applying a thin coat of wound dressing immediately after a pruning cut?",
    "options": [
      "On every live pruning cut larger than 2 inches in diameter on hardwoods",
      "To seal open trunk cavities and heartwood decay on mature silver maples",
      "Whenever pruning maples or birches in late winter to halt sap bleeding",
      "On fresh cuts on susceptible oaks during Oak Wilt beetle flight season"
    ],
    "correctIndex": 3,
    "explanation": "Wound paints generally do NOT stop decay and are discouraged, EXCEPT to mask sap odors that attract insect vectors of Oak Wilt (and occasionally Dutch Elm Disease) during active vector months.",
    "reference": "Study Guide Ch. 7 • Wound Dressings"
  },
  {
    "id": "pr-07",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Lion’s Tailing",
    "stem": "A crew removes almost all interior and lower branches along a mature oak’s limbs, leaving dense tufts of leaves only at the branch tips. What is this unacceptable practice called, and what risk does it create?",
    "options": [
      "Crown thinning; reduces wind resistance across the outer canopy perimeter",
      "Crown restoration; redirects vigor toward terminal shoots after storm damage",
      "Lion’s tailing; increases end-weight leverage, sunscald, and breakage risk",
      "Subordination; reduces competing lateral growth to strengthen the leader"
    ],
    "correctIndex": 2,
    "explanation": "Lion’s tailing shifts mass and wind sail to the ends of long bare limbs, eliminating interior dampening foliage and dramatically raising limb breakage and sunscald risk.",
    "reference": "ANSI A300 Clause 5 • Unacceptable Practices"
  },
  {
    "id": "pr-08",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Palm Pruning",
    "stem": "Under ANSI A300 Clause 5, how high up on the canopy may live green fronds be pruned on a mature palm?",
    "options": [
      "All fronds except the central spear leaf and two supporting fronds",
      "Up to the 10 and 2 o’clock positions to reduce hurricane wind sail",
      "Up to 75% of all mature green fronds during a single annual cycle",
      "Never above the horizontal plane (the 9 and 3 o’clock positions)"
    ],
    "correctIndex": 3,
    "explanation": "Removing live fronds above 9 and 3 o’clock (\"over-pruning\" / \"hurricane cutting\") strips vital potassium reserves, weakens trunk caliper (\"penciling\"), and increases wind failure.",
    "reference": "ANSI A300 Clause 5 (2023) • Palm Pruning"
  },
  {
    "id": "pr-09",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Structural Pruning",
    "stem": "What is the primary goal of structural pruning on young shade trees?",
    "options": [
      "Developing a symmetrical, rounded outer canopy outline during establishment",
      "Raising all lower limbs to 12 feet of clearance immediately after planting",
      "Establishing a dominant leader and well-spaced permanent scaffold branches",
      "Removing interior foliage to maximize sunlight penetration to turf below"
    ],
    "correctIndex": 2,
    "explanation": "Early structural pruning develops a single dominant leader, suppresses competing codominant stems via subordination (reduction cuts), and spaces scaffolds vertically/radially.",
    "reference": "Study Guide Ch. 7 • Structural Pruning"
  },
  {
    "id": "pr-10",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Subordination Pruning",
    "stem": "A young red maple has a competing codominant stem nearly the same size as the main leader. What is the BEST structural pruning action?",
    "options": [
      "Head both competing stems at equal height to balance crown symmetry",
      "Subordinate the competing stem with reduction cuts so the leader dominates",
      "Install a dynamic support cable immediately on the 3-inch caliper union",
      "Remove the entire competing stem at its collar in a single pruning visit"
    ],
    "correctIndex": 1,
    "explanation": "Subordination shortens a competing stem with reduction cuts to slow its diameter growth relative to the chosen leader, avoiding a massive wound while correcting structure over time.",
    "reference": "Study Guide Ch. 7 • Subordination"
  },
  {
    "id": "pr-11",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Pruning Timing",
    "stem": "When is the ideal time to prune spring-flowering ornamental trees (such as flowering dogwood or eastern redbud) to preserve maximum spring bloom?",
    "options": [
      "Shortly after the spring flowers fade",
      "During late-winter dormancy before budbreak",
      "During mid-summer after terminal buds set",
      "In late autumn immediately after leaf drop"
    ],
    "correctIndex": 0,
    "explanation": "Spring bloomers form next year’s flower buds during the previous summer/fall (\"old wood\"). Pruning right after bloom preserves the current show and allows new flower buds to form for next spring.",
    "reference": "Study Guide Ch. 7 • Pruning Timing"
  },
  {
    "id": "pr-12",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Branch-to-Trunk Aspect Ratio",
    "stem": "To maintain strong branch unions and prevent included bark, permanent scaffold branches should be kept smaller than what proportion of the parent trunk diameter?",
    "options": [
      "Less than 1/10 (10%) of the parent trunk diameter",
      "At least 3/4 (75%) of the parent trunk diameter",
      "Approximately equal to the parent trunk diameter",
      "Less than 1/2 (50%) of the parent trunk diameter"
    ],
    "correctIndex": 3,
    "explanation": "Branches less than half the trunk’s diameter develop strong overlapping trunk-and-branch wood collars. Branches exceeding 50% behave like weak codominant stems.",
    "reference": "Study Guide Ch. 7 • Aspect Ratio"
  },
  {
    "id": "pr-13",
    "domainId": "pruning",
    "difficulty": "hard",
    "topic": "Topping Consequences",
    "stem": "Which outcome is a direct biological consequence of topping a mature shade tree?",
    "options": [
      "Enhanced CODIT Wall 4 compartmentalization across the remaining main limbs",
      "Weakly attached watersprouts, extensive decay, and carbohydrate depletion",
      "Sustained reduction in canopy wind sail for 15–20 years with minimal regrowth",
      "Permanent height reduction accompanied by thicker, stronger branch collars"
    ],
    "correctIndex": 1,
    "explanation": "Topping strips stored energy factories (leaves), leaves large unsealable stubs prone to decay, and triggers dense, weakly attached watersprouts that rapidly regrow taller and more hazardous.",
    "reference": "ANSI A300 Clause 5 • Topping"
  },
  {
    "id": "pr-14",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Temporary Branches",
    "stem": "Why should arborists retain selected small \"temporary\" branches along the lower trunk of a young tree for its first several years?",
    "options": [
      "They suppress surface root expansion near sidewalks and curb cuts",
      "They build trunk caliper and taper while shading bark from sunscald",
      "They are retained permanently to form the lowest scaffold limbs",
      "They restrict upward water flow so the central leader slows down"
    ],
    "correctIndex": 1,
    "explanation": "Lower temporary branches nourish the lower stem, build strong trunk taper, protect thin bark from sunscald, and can be kept short and cleanly removed before exceeding ~2 inches.",
    "reference": "Study Guide Ch. 7 • Young Tree Training"
  },
  {
    "id": "pr-15",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Pollarding vs. Topping",
    "stem": "What makes formal Pollarding an acceptable specialty pruning system whereas Topping is unacceptable?",
    "options": [
      "Pollarding removes 75% of mature scaffold limbs on a 10-year cycle",
      "Pollarding is restricted to conifers that regenerate from bare wood",
      "Pollarding starts young, cutting new shoots back to permanent knuckles",
      "Pollarding seals every large heading cut with wound dressing immediately"
    ],
    "correctIndex": 2,
    "explanation": "Pollarding is an intentional, annual or biennial training cycle started early in a tree’s life, cutting back only young shoots to knobby pollard knuckles that efficiently compartmentalize small cuts.",
    "reference": "ANSI A300 Clause 5 • Specialty Pruning"
  },
  {
    "id": "pr-16",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Live Crown Ratio",
    "stem": "When raising the crown of a street tree for vehicle clearance, arborists generally aim to maintain a Live Crown Ratio (LCR) of at least:",
    "options": [
      "80% to 90% of total tree height",
      "50% to 66% of total tree height",
      "20% to 25% of total tree height",
      "30% to 35% of total tree height"
    ],
    "correctIndex": 1,
    "explanation": "Keeping at least 50–60% of the tree’s height in live foliage preserves photosynthetic capacity, trunk taper, and wind stability. Over-raising creates tall, spindly, weak trunks.",
    "reference": "Study Guide Ch. 7 • Crown Raising"
  },
  {
    "id": "pr-17",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Sap Bleeding",
    "stem": "A homeowner panics when a maple pruned in late February drips clear sap heavily from pruning cuts. What is the accurate arboricultural explanation?",
    "options": [
      "The cuts severed active phloem and halted downward sugar transport",
      "The tree will desiccate unless the cuts are sealed with wound paint",
      "The tree has bacterial wetwood and requires immediate removal",
      "Sap bleeding is largely cosmetic and rarely harms a healthy tree"
    ],
    "correctIndex": 3,
    "explanation": "Heavy spring sap flow (\"bleeding\") in maples, birches, and walnuts looks alarming but does not harm healthy trees. Pruning in full summer or early winter avoids the cosmetic drip.",
    "reference": "Study Guide Ch. 7 • Pruning Timing"
  },
  {
    "id": "pr-18",
    "domainId": "pruning",
    "difficulty": "hard",
    "topic": "Utility Directional Pruning",
    "stem": "Which utility pruning technique directs future branch growth AWAY from energized conductors while preserving tree health?",
    "options": [
      "Directional pruning back to laterals growing away from the conductors",
      "Rounding over by shearing the entire outer crown into a uniform dome",
      "Stubbing all encroaching branches 10 feet from the wire regardless of nodes",
      "Removing every branch on the utility side flush with the main trunk"
    ],
    "correctIndex": 0,
    "explanation": "Directional (natural/drop-crotch) pruning removes branches growing toward conductors using proper removal/reduction cuts back to laterals oriented away from the lines, reducing fast vertical regrowth.",
    "reference": "ANSI A300 Clause 5 • Utility Pruning"
  },
  {
    "id": "pr-19",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Watersprouts vs. Suckers",
    "stem": "Vigorous upright shoots emerging directly from the roots or trunk base below the graft union are properly termed:",
    "options": [
      "Suckers",
      "Watersprouts",
      "Codominant leaders",
      "Scaffold limbs"
    ],
    "correctIndex": 0,
    "explanation": "Suckers originate from roots or rootstock below the graft union; watersprouts are epicormic shoots emerging along the trunk or upper branches.",
    "reference": "Study Guide Ch. 7 • Terminology"
  },
  {
    "id": "pr-20",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Dead Branch Removal",
    "stem": "When removing a dead branch that already has a raised ring of living woundwood/collar growing out around its base, where should you place the pruning cut?",
    "options": [
      "Leave a 6- to 12-inch dead stub outside the living woundwood ring",
      "Cut just outside the living collar ring without injuring live tissue",
      "Cut flush through the raised collar ring to expose fresh cambium",
      "Excavate the dead heartwood pocket inside the collar before cutting"
    ],
    "correctIndex": 1,
    "explanation": "The living collar around a dead stub is actively compartmentalizing and sealing off the dead tissue; cutting into that living tissue re-opens the wound and breaches the defense barrier.",
    "reference": "Study Guide Ch. 7 • Deadwood Removal"
  },
  {
    "id": "pr-21",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Pruning Specifications (ANSI A300)",
    "stem": "Under ANSI A300 Clause 5 (2023), what MUST be clearly defined before writing a pruning specification?",
    "options": [
      "Pruning objectives, pruning system/cut types, and size/location criteria",
      "Estimated crew labor hours, equipment list, and brush disposal method",
      "Specific chainsaw bar lengths, climbing systems, and aerial lift models",
      "A written wind-load rating guaranteeing zero limb failure in storms"
    ],
    "correctIndex": 0,
    "explanation": "ANSI A300 requires clear objectives (e.g., risk mitigation, clearance, structural improvement) along with cut types, size limits, and location—not vague wording like \"trim tree.\"",
    "reference": "ANSI A300 Clause 5 (2023) • Specifications"
  },
  {
    "id": "pr-22",
    "domainId": "pruning",
    "difficulty": "hard",
    "topic": "Plant Growth Regulators (PGRs)",
    "stem": "How does the commonly used tree growth regulator paclobutrazol affect treated trees?",
    "options": [
      "Chemically kills terminal meristems like a systemic contact herbicide",
      "Stimulates auxin synthesis to accelerate vertical apical dominance",
      "Inhibits gibberellin synthesis, slowing shoot growth and thickening leaves",
      "Suppresses mycorrhizal fungi in the root zone to limit water uptake"
    ],
    "correctIndex": 2,
    "explanation": "Paclobutrazol blocks gibberellin biosynthesis, shortening internode elongation (extending utility pruning cycles) while redirecting resources toward darker/thicker leaves and fine roots.",
    "reference": "Study Guide Ch. 7 • Growth Regulators"
  },
  {
    "id": "pr-23",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Worst Time to Prune",
    "stem": "Physiologically, which seasonal stage is generally the WORST time to perform heavy live-crown pruning on deciduous trees?",
    "options": [
      "Spring leaf expansion, when stored carbohydrate reserves are lowest",
      "Late winter during full dormancy while soils remain frozen",
      "Mid-summer after the current season’s foliage has fully matured",
      "Late autumn immediately after leaf abscission and dormancy onset"
    ],
    "correctIndex": 0,
    "explanation": "Trees expend massive stored starches to push out new leaves in spring; removing foliage right during flush depletes energy reserves before those new leaves pay back carbohydrates.",
    "reference": "Study Guide Ch. 7 • Pruning Timing"
  },
  {
    "id": "pr-24",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Restoration Pruning",
    "stem": "A mature maple was severely topped five years ago and now has clusters of dense, weakly attached watersprouts. What pruning approach is recommended?",
    "options": [
      "Remove all epicormic sprouts completely during a single dormant visit",
      "Head all watersprouts back to the original topping cuts to limit height",
      "Crown restoration over multiple cycles, thinning and subordinating sprouts",
      "Crown raising to remove lower scaffolds and shift vigor to the upper crown"
    ],
    "correctIndex": 2,
    "explanation": "Crown restoration gradually selects the strongest, best-positioned sprouts to become permanent limbs while subordinating or removing competing sprouts over multiple years.",
    "reference": "ANSI A300 Clause 5 • Crown Restoration"
  },
  {
    "id": "pr-25",
    "domainId": "pruning",
    "difficulty": "foundational",
    "topic": "Espalier",
    "stem": "What specialty pruning system trains a tree or shrub to grow flat against a wall, fence, or trellis in a formal geometric pattern?",
    "options": [
      "Coppicing",
      "Espalier",
      "Topiary",
      "Pollarding"
    ],
    "correctIndex": 1,
    "explanation": "Espalier trains woody plants into a two-dimensional plane along a support structure using regular heading, thinning, and tying.",
    "reference": "Study Guide Ch. 7 • Specialty Pruning"
  },
  {
    "id": "pr-26",
    "domainId": "pruning",
    "difficulty": "hard",
    "topic": "Codominant Stem Cut Angle",
    "stem": "When removing one stem of a tight codominant union with included bark (where no clear branch collar exists), how should you determine the proper cut angle?",
    "options": [
      "Bisect the angle between the BBR and a line perpendicular to the stem",
      "Cut horizontally straight across the union just above the included bark seam",
      "Leave a permanent 18-inch stub above the union to prevent trunk decay spread",
      "Angle the cut steeply downward through the included bark seam to drain water"
    ],
    "correctIndex": 0,
    "explanation": "When no visible collar exists on codominant stems, start just outside the branch bark ridge and angle downward/outward roughly bisecting the angle between the BBR and a line perpendicular to the removed stem—avoiding cutting down into the remaining trunk.",
    "reference": "Study Guide Ch. 7 • Cut Placement"
  },
  {
    "id": "pr-27",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Callus vs. Woundwood",
    "stem": "Which statement accurately describes wound closure following a proper pruning cut?",
    "options": [
      "Woundwood only develops when asphalt or latex pruning sealant is applied",
      "Exposed xylem cells inside the cut face regenerate into functional sapwood",
      "New outer bark grows outward directly from the exposed central heartwood",
      "Callus forms first, then differentiates into woundwood that rolls inward"
    ],
    "correctIndex": 3,
    "explanation": "Trees do not heal damaged wood—the cambium around the wound perimeter generates callus that differentiates into woody woundwood, gradually rolling over and sealing the cut.",
    "reference": "Study Guide Ch. 7 • Wound Closure"
  },
  {
    "id": "pr-28",
    "domainId": "pruning",
    "difficulty": "exam",
    "topic": "Conifer Pruning",
    "stem": "Why should heading cuts generally be avoided back into leafless, older wood of most pines, spruces, and firs?",
    "options": [
      "It converts lower compression wood into weaker tension wood along the limb",
      "Most conifers respond with dense, weakly attached epicormic watersprouts",
      "Most conifers lack dormant buds on older bare wood and will not resprout",
      "Cutting older wood triggers toxic resin flow that kills adjacent needles"
    ],
    "correctIndex": 2,
    "explanation": "Most conifers (except yews and a few others) have few dormant buds on older leafless wood, so heading back past green needles leaves permanent bare stubs.",
    "reference": "Study Guide Ch. 7 • Pruning Conifers"
  }
]
