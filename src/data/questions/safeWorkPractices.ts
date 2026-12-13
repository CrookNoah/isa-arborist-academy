import type { Question } from '../../types'

export const SAFE_WORK_PRACTICES_QUESTIONS: Question[] = [
  {
    "id": "swp-01",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Climbing Hardware MBS",
    "stem": "According to ANSI Z133, what is the minimum breaking strength (MBS) required for an arborist climbing line when new and without terminations?",
    "options": [
      "7,200 pounds (32.0 kN)",
      "5,000 pounds (22.2 kN)",
      "3,500 pounds (15.6 kN)",
      "5,400 pounds (24.0 kN)"
    ],
    "correctIndex": 3,
    "explanation": "ANSI Z133 specifies a minimum breaking strength of 5,400 lb (24.02 kN) for climbing lines, work-positioning lanyards, split-tails, and prusik cordage. Carabiners and snaps require 5,000 lb.",
    "reference": "ANSI Z133 • Climbing Equipment"
  },
  {
    "id": "swp-02",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Electrical Safety (MAD)",
    "stem": "A general tree care arborist who is NOT a qualified line-clearance arborist must maintain what Minimum Approach Distance (MAD) from an energized 13.8 kV overhead distribution conductor?",
    "options": [
      "10 feet (3.05 m)",
      "5 feet (1.52 m)",
      "15 feet (4.57 m)",
      "2 feet 3 inches (0.69 m)"
    ],
    "correctIndex": 0,
    "explanation": "Under ANSI Z133 Table 1, non-qualified arborists must stay at least 10 feet (3.05 m) radially away from energized conductors rated at 50 kV or less.",
    "reference": "ANSI Z133 Table 1 • Electrical Hazards"
  },
  {
    "id": "swp-03",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Aerial Rescue",
    "stem": "You arrive at a job site and see a fellow climber hanging unresponsive in their saddle near an overhead utility line. What is your FIRST action?",
    "options": [
      "Pull on the victim’s climbing line from the ground to lower them",
      "Throw a rescue line over the victim’s tie-in branch",
      "Assess the scene for electrical and structural hazards before approaching",
      "Immediately climb the tree using spikes to speed up rescue"
    ],
    "correctIndex": 2,
    "explanation": "In any emergency or aerial rescue, the absolute first step is scene assessment—especially checking for energized conductors—so you do not become a second victim. Summon EMS (911) immediately.",
    "reference": "Study Guide Ch. 10 & 11 • Aerial Rescue"
  },
  {
    "id": "swp-04",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Carabiners & Snaps",
    "stem": "Which gate mechanism is mandated by ANSI Z133 for carabiners used in an arborist’s climbing system?",
    "options": [
      "Manual screw-gate locking",
      "Wire-gate quickdraw carabiner",
      "Non-locking bent-gate",
      "Self-closing and self-double-locking (minimum two consecutive actions)"
    ],
    "correctIndex": 3,
    "explanation": "ANSI Z133 requires life-support carabiners and snaps to be self-closing and self-double-locking, requiring at least two consecutive deliberate actions to open, with a 5,000 lb (22.24 kN) MBS.",
    "reference": "ANSI Z133 • Connecting Devices"
  },
  {
    "id": "swp-05",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Chainsaw Operation Aloft",
    "stem": "When operating a chainsaw while working aloft in a tree, ANSI Z133 requires the climber to:",
    "options": [
      "Be tied in with two independent points of attachment (climbing line and lanyard) unless it poses a greater hazard",
      "Wear steel-toed rubber boots only",
      "Remove the chain brake to reduce weight",
      "Always use a top-handle saw one-handed for better reach"
    ],
    "correctIndex": 0,
    "explanation": "Two points of attachment (climbing line plus work-positioning lanyard) protect the climber from falling if the chainsaw accidentally severs one line. Always operate a saw with two hands whenever possible.",
    "reference": "ANSI Z133 • Chainsaw Operations Aloft"
  },
  {
    "id": "swp-06",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Rigging Physics",
    "stem": "A 400 lb branch section is lowered straight down through a rigging block directly overhead (180° rope bend) to a ground worker holding the line statically. Ignoring friction, approximately how much downward force is exerted on the rigging block and anchor branch?",
    "options": [
      "800 pounds",
      "400 pounds",
      "200 pounds",
      "1,600 pounds"
    ],
    "correctIndex": 0,
    "explanation": "A 180° redirect through a pulley doubles the static load on the anchor point (400 lb load + 400 lb line tension = 800 lb, slightly less when friction is present, and much higher if shock-loaded).",
    "reference": "Study Guide Ch. 11 • Rigging Forces"
  },
  {
    "id": "swp-07",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Chainsaw Kickback",
    "stem": "Rotational chainsaw kickback occurs most violently when which portion of the guide bar contacts solid wood or an obstruction?",
    "options": [
      "The sprocket cover near the clutch",
      "The bottom edge near the bumper spikes",
      "The upper quadrant of the guide bar tip (nose)",
      "The middle of the top edge of the bar"
    ],
    "correctIndex": 2,
    "explanation": "The upper quadrant of the bar nose is the kickback zone; moving cutters catching wood there drive the bar violently upward and back toward the operator.",
    "reference": "ANSI Z133 • Chainsaw Safety"
  },
  {
    "id": "swp-08",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Electrical Safety",
    "stem": "An overhead residential service drop has a black weatherproof covering. How must an arborist treat this conductor?",
    "options": [
      "Safe to touch while wearing leather work gloves",
      "As a bare, energized conductor—weatherproofing is NOT electrical insulation",
      "Safe to brush against with dry wooden pole pruners",
      "De-energized if the homeowner turns off the main breaker"
    ],
    "correctIndex": 1,
    "explanation": "Weatherproof coating protects the wire from moisture and abrasion, NOT workers from electrocution. Always treat every conductor as bare and energized.",
    "reference": "ANSI Z133 • Electrical Hazards"
  },
  {
    "id": "swp-09",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Step Potential",
    "stem": "During a storm cleanup, a live primary distribution wire falls onto wet pavement 15 feet from a ground worker. What is the safest way for the worker to move away?",
    "options": [
      "Sprint quickly away using long strides",
      "Shuffle away with feet kept tightly together (or hop with both feet together)",
      "Drop to hands and knees and crawl out",
      "Step carefully onto the nearby wet tree roots"
    ],
    "correctIndex": 1,
    "explanation": "Voltage radiates outward in concentric rings (ground gradient). Keeping feet tightly together minimizes step potential (voltage difference between feet) so current does not flow through the body.",
    "reference": "Study Guide Ch. 10 • Electrical Hazards"
  },
  {
    "id": "swp-10",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Wood Chipper Safety",
    "stem": "Which practice is CORRECT when feeding brush into a wood chipper according to ANSI Z133?",
    "options": [
      "Feed brush butt-end first from the side of the infeed chute and step away immediately",
      "Use a metal rake to push short twigs into the feed rollers",
      "Stand directly behind the feed table to push stubborn limbs",
      "Wear loose gauntlet cuffs so gloves slip off easily"
    ],
    "correctIndex": 0,
    "explanation": "Feeding butt-end first from the side minimizes whip hazard and keeps the operator out of the direct line of kickback. Use only a wooden push paddle for short pieces; never wear loose clothing or gauntlet gloves.",
    "reference": "ANSI Z133 • Brush Chippers"
  },
  {
    "id": "swp-11",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Tree Felling Mechanics",
    "stem": "When felling a straight, sound tree using a standard open-face notch, what is the recommended depth of the notch and thickness of the holding wood (hinge)?",
    "options": [
      "Notch depth no more than 1/3 DBH; hinge thickness approximately 5–10% DBH",
      "Notch depth 1/8 DBH; hinge width 40% DBH",
      "Notch depth 1/2 DBH; hinge thickness 25% DBH",
      "Notch depth 2/3 DBH; cut all the way through the hinge for clean release"
    ],
    "correctIndex": 0,
    "explanation": "A proper notch should not exceed 1/3 of trunk diameter, leaving a hinge ~80% of trunk diameter wide and 5–10% thick to steer the tree cleanly toward the intended lay.",
    "reference": "Study Guide Ch. 10 • Tree Felling"
  },
  {
    "id": "swp-12",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Rope Care & Separation",
    "stem": "A crew runs short on lowering ropes during a large oak removal and asks to use a spare 1/2-inch climbing line to rig down heavy logs. What does ANSI Z133 state?",
    "options": [
      "Permitted only for loads under 500 pounds",
      "Strictly prohibited—climbing lines must never be used as rigging/lowering lines",
      "Permitted if the climbing line is inspected afterward",
      "Permitted if tied with a bowline instead of a clove hitch"
    ],
    "correctIndex": 1,
    "explanation": "ANSI Z133 strictly separates life-support climbing lines from rigging lines. Shock loads, abrasion, and heat glazing from rigging can invisibly compromise a climbing rope.",
    "reference": "ANSI Z133 • Rope Usage"
  },
  {
    "id": "swp-13",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Working Load Limit",
    "stem": "A rigging rope has a tensile strength (MBS) of 10,000 pounds and the operation specifies a 10:1 design factor. What is the rope’s Working Load Limit (WLL)?",
    "options": [
      "1,000 pounds",
      "2,000 pounds",
      "5,000 pounds",
      "500 pounds"
    ],
    "correctIndex": 0,
    "explanation": "Working Load Limit (WLL) = Tensile Strength ÷ Design Factor. Here, 10,000 lb ÷ 10 = 1,000 lb. Knots, bends, and wear further reduce effective strength.",
    "reference": "Study Guide Ch. 11 • Rigging Math"
  },
  {
    "id": "swp-14",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Command & Response",
    "stem": "Before dropping a cut branch to the ground, what communication protocol must occur between the climber and ground crew?",
    "options": [
      "Hand signals only—verbal calls are too noisy",
      "The climber calls \"Stand Clear!\" and waits for an audible \"All Clear!\" response from the ground crew before cutting",
      "The climber yells \"Headache!\" and immediately finishes the cut",
      "The ground crew blows a whistle every 30 seconds"
    ],
    "correctIndex": 1,
    "explanation": "Command-and-response requires clear two-way confirmation (\"Stand Clear!\" → \"All Clear!\") before any limb or equipment is dropped into the drop zone.",
    "reference": "ANSI Z133 • Work Zone Communication"
  },
  {
    "id": "swp-15",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Climbing Knots",
    "stem": "Why should an arborist always tie a Figure-8 stopper knot in the tail end of a climbing line?",
    "options": [
      "To prevent accidentally descending off the end of the climbing line",
      "To attach a chainsaw lanyard securely",
      "To increase the tensile strength of the rope by 20%",
      "To serve as the primary friction hitch"
    ],
    "correctIndex": 0,
    "explanation": "A stopper knot (such as a Figure-8) tied in the bitter end prevents the friction hitch or mechanical descender from running off the end of the rope during descent.",
    "reference": "ANSI Z133 • Climbing Practices"
  },
  {
    "id": "swp-16",
    "domainId": "safe-work-practices",
    "difficulty": "hard",
    "topic": "Knot Strength Reduction",
    "stem": "Which factor causes knots in rigging and climbing lines to reduce rope tensile strength?",
    "options": [
      "Static electricity buildup",
      "Ultraviolet absorption inside the knot",
      "Tight bend radii that unevenly load outer vs. inner rope fibers",
      "Loss of rope lubrication"
    ],
    "correctIndex": 2,
    "explanation": "Tight bends force fibers on the outside of the curve to carry disproportionately more load while inner fibers compress, reducing rope strength by ~20–50% depending on the knot (larger bend-radius blocks/sheaves preserve strength).",
    "reference": "Study Guide Ch. 11 • Rope Mechanics"
  },
  {
    "id": "swp-17",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Chainsaw Starting & Carrying",
    "stem": "Which chainsaw handling practice complies with ANSI Z133?",
    "options": [
      "Carrying a running chainsaw by the front handle with the bar pointing forward",
      "Drop-starting a light top-handle saw to save energy",
      "Engaging the chain brake whenever taking more than two steps with a running saw",
      "Refueling a hot chainsaw immediately while keeping the engine idling"
    ],
    "correctIndex": 2,
    "explanation": "ANSI Z133 bans drop-starting and requires engaging the chain brake (or shutting off the saw) when moving more than two steps, and carrying with the bar pointed behind you if off.",
    "reference": "ANSI Z133 • Portable Power Hand Tools"
  },
  {
    "id": "swp-18",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Job Briefing",
    "stem": "According to ANSI Z133, when must a qualified arborist conduct a job briefing?",
    "options": [
      "Before the start of each job and whenever site conditions or work plans change",
      "Once per week on Monday morning",
      "Only when new employees are on the crew",
      "Only when working within 10 feet of utility lines"
    ],
    "correctIndex": 0,
    "explanation": "A daily job briefing covering hazards, work procedures, PPE, energy sources, and emergency response is mandatory before every job and whenever conditions change.",
    "reference": "ANSI Z133 • General Safety Requirements"
  },
  {
    "id": "swp-19",
    "domainId": "safe-work-practices",
    "difficulty": "hard",
    "topic": "Electrical Safety > 50 kV",
    "stem": "A non-qualified arborist encounters a high-voltage transmission line rated at 72.5 kV. What happens to their required Minimum Approach Distance compared to lines ≤ 50 kV?",
    "options": [
      "Non-qualified arborists may work within 6 feet using fiberglass poles",
      "It decreases to 3 feet 6 inches if wearing insulated boots",
      "It increases above 10 feet (to 11 feet for 50.1–72.5 kV)",
      "It stays fixed at 10 feet regardless of voltage"
    ],
    "correctIndex": 2,
    "explanation": "Above 50 kV, non-qualified MAD increases beyond 10 feet (adding roughly 4 inches per 10 kV; ANSI Z133 Table 1 specifies 11 ft 0 in for 50.1–72.5 kV).",
    "reference": "ANSI Z133 Table 1 • High Voltage MAD"
  },
  {
    "id": "swp-20",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Personal Protective Equipment",
    "stem": "Which head protection class is specifically designed to reduce exposure to high-voltage electrical shock hazards (up to 20,000 volts)?",
    "options": [
      "Class C (Conductive)",
      "Class A (Bump cap)",
      "Class G (General — 2,200 V)",
      "Class E (Electrical — 20,000 V)"
    ],
    "correctIndex": 3,
    "explanation": "ANSI Z89.1 Class E (Electrical) hard hats are proof-tested to 20,000 volts. Class C offers zero electrical protection and must NOT be worn near electrical hazards.",
    "reference": "ANSI Z89.1 / ANSI Z133 • PPE"
  },
  {
    "id": "swp-21",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Aerial Lift Safety",
    "stem": "While operating an aerial lift bucket truck, where must the operator attach their fall-arrest or fall-restraint lanyard?",
    "options": [
      "Around the upper lip of the fiberglass bucket",
      "To the manufacturer-approved anchor point on the boom or bucket",
      "To the truck’s outrigger frame",
      "To a sturdy branch directly above the bucket"
    ],
    "correctIndex": 1,
    "explanation": "Operators must clip into the designated fall-protection anchor point on the boom/bucket—never tie off to an adjacent tree or pole while standing in the bucket.",
    "reference": "ANSI Z133 • Aerial Devices"
  },
  {
    "id": "swp-22",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Climbing Spurs / Gaffs",
    "stem": "Under ISA/ANSI standards, when is it acceptable to wear climbing spurs (gaffs) while climbing a tree?",
    "options": [
      "Whenever the climber prefers faster ascent",
      "On palms to improve foothold on slick trunks",
      "During routine crown cleaning on thick-barked oaks",
      "During tree removals, aerial rescues, or when branches are more than throwline reach apart with no other safe access (primarily removals & emergencies)"
    ],
    "correctIndex": 3,
    "explanation": "Spurs inflict severe cambial wounds (and permanent decay pockets on palms). They are restricted to tree removals, emergency aerial rescues, or rare approved exceptions—never routine pruning.",
    "reference": "ANSI A300 / ANSI Z133 • Climbing Practices"
  },
  {
    "id": "swp-23",
    "domainId": "safe-work-practices",
    "difficulty": "hard",
    "topic": "Rigging Hardware & Friction",
    "stem": "Why is a Port-a-Wrap or bollard lowering device mounted at the base of a tree preferred over taking wraps directly around the tree trunk?",
    "options": [
      "It automatically doubles the rope tensile strength",
      "It eliminates the need for a ground worker",
      "It provides consistent, controlled friction without damaging bark or glazing ropes with pitch/dirt",
      "It increases shock loads on the rigging block"
    ],
    "correctIndex": 2,
    "explanation": "Dedicated friction devices offer smooth, predictable friction, protect living bark from severe abrasion, and keep ropes cleaner and cooler.",
    "reference": "Study Guide Ch. 11 • Rigging Equipment"
  },
  {
    "id": "swp-24",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Felling Escape Routes",
    "stem": "Before starting a felling cut, the sawyer should clear two escape routes oriented at approximately what angle from the intended direction of fall?",
    "options": [
      "Directly along the intended fall path",
      "45 degrees to the rear on either side (135° from the felling line)",
      "Directly behind the tree (180°)",
      "90 degrees perpendicular to the lean"
    ],
    "correctIndex": 1,
    "explanation": "Two clear 45° rear-diagonal escape paths allow the feller to retreat safely away from both the falling trunk and potential butt kickback (\"barber chair\" or bounce).",
    "reference": "Study Guide Ch. 10 • Tree Felling"
  },
  {
    "id": "swp-25",
    "domainId": "safe-work-practices",
    "difficulty": "hard",
    "topic": "Barber Chair Hazard",
    "stem": "What severe felling hazard occurs when a heavy forward-leaning tree splits vertically up the trunk during the back cut before the hinge completes?",
    "options": [
      "Compression bind",
      "Dutchman cut",
      "Widowmaker",
      "Barber chair"
    ],
    "correctIndex": 3,
    "explanation": "A \"barber chair\" happens when high tension on a heavy forward lean splits the trunk upward violently. Using a bore-cut (plunge cut) with a trigger release strap mitigates this hazard.",
    "reference": "Study Guide Ch. 10 • Felling Hazards"
  },
  {
    "id": "swp-26",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "MRS vs. SRS Climbing",
    "stem": "What is a key safety consideration when using a Stationary Rope System (SRS / SRT) anchored at the base of the tree?",
    "options": [
      "No helmet is required when climbing SRS",
      "Friction hitches cannot be used with SRS",
      "The tie-in union experiences approximately twice the climber’s weight (2:1 load on the redirect) and requires a releasable/rescue-capable base anchor",
      "It generates half the force on the tie-in crotch compared to MRS"
    ],
    "correctIndex": 2,
    "explanation": "A basal-anchored SRS line redirects ~180° over a canopy union, placing roughly 2× climber weight on that branch union (plus requiring a clear rescue plan/lowerable anchor).",
    "reference": "ANSI Z133 / Study Guide Ch. 11 • Climbing Systems"
  },
  {
    "id": "swp-27",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Heat & Ergonomics",
    "stem": "Which symptom is an urgent medical emergency indicating Heat Stroke rather than milder Heat Exhaustion?",
    "options": [
      "Mild thirst after 30 minutes of dragging brush",
      "Sweaty palms and slight fatigue",
      "Confusion, altered mental state, slurred speech, or hot dry/flushed skin",
      "Profuse sweating and mild muscle cramps"
    ],
    "correctIndex": 2,
    "explanation": "Altered mental status (confusion, delirium, collapse) is the hallmark emergency sign of heat stroke—call 911 immediately and begin rapid cooling.",
    "reference": "Study Guide Ch. 10 • Worker Safety"
  },
  {
    "id": "swp-28",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Carabiner Loading",
    "stem": "Why must a climbing carabiner NEVER be cross-loaded (tri-loaded or loaded across its minor axis/gate)?",
    "options": [
      "It voids the rope warranty",
      "It causes excessive rope elongation",
      "It prevents the gate from closing automatically",
      "Carabiners are dramatically weaker along the minor axis (often < 1/3 of major-axis strength) and gates can pop open"
    ],
    "correctIndex": 3,
    "explanation": "Carabiners achieve their 5,000 lb (22.2 kN) rating ONLY along the spine/major axis with the gate closed. Cross-loading or gate-loading severely slashes breaking strength.",
    "reference": "ANSI Z133 • Hardware Safety"
  },
  {
    "id": "swp-29",
    "domainId": "safe-work-practices",
    "difficulty": "foundational",
    "topic": "Traffic Control",
    "stem": "When tree work impacts a public roadway or sidewalk, whose guidelines govern temporary traffic control zones (cones, signs, flaggers) in the United States?",
    "options": [
      "USDA Forest Service Handbook",
      "ANSI A300 Clause 5",
      "MUTCD (Manual on Uniform Traffic Control Devices)",
      "CTLA Guide for Plant Appraisal"
    ],
    "correctIndex": 2,
    "explanation": "ANSI Z133 requires roadway work zones to comply with the Federal Highway Administration’s MUTCD (and applicable state/local traffic rules).",
    "reference": "ANSI Z133 • Worksite Traffic Control"
  },
  {
    "id": "swp-30",
    "domainId": "safe-work-practices",
    "difficulty": "exam",
    "topic": "Climbing Line Inspection",
    "stem": "During a pre-climb inspection, you find a 2-inch section of glazed, melted fibers and exposed core strands on your climbing line. What must you do?",
    "options": [
      "Immediately remove the rope from service (or shorten/retire it permanently so it cannot be used for life support)",
      "Use it only for short trees under 25 feet",
      "Wrap the section tightly with electrical tape and keep climbing",
      "Wash it in hot bleach water to soften the glaze"
    ],
    "correctIndex": 0,
    "explanation": "Damaged life-support ropes showing melted/glazed fibers, cuts, or core damage must be removed from climbing service immediately.",
    "reference": "ANSI Z133 • Equipment Inspection"
  }
]
