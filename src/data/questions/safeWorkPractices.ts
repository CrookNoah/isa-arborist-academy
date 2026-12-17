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
      "Pull on the victim’s climbing line from the ground to lower them safely",
      "Throw an access line over the victim’s tie-in union to begin an ascent",
      "Assess the scene for electrical and structural hazards before approaching",
      "Ascend rapidly on spurs to reach and stabilize the victim’s airway"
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
      "Manual screw-gate locking with a threaded sleeve and knurled barrel",
      "Single-action spring-loaded wire gate rated to 5,000 lb major axis",
      "Keylock twist-gate requiring one continuous quarter-turn to open",
      "Self-closing, self-double-locking (two consecutive actions)"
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
      "Use two independent points of attachment unless it poses a greater hazard",
      "Use a single stationary climbing line anchored to a basal friction device",
      "Attach the saw lanyard directly to the climber’s primary climbing bridge",
      "Operate a top-handle saw one-handed whenever making cuts above shoulder height"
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
      "The lower quadrant of the guide bar nose near the tip",
      "The bottom edge of the guide bar near the bumper spikes",
      "The upper quadrant of the guide bar tip (nose)",
      "The middle section of the top edge of the guide bar"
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
      "Safe to contact briefly while wearing Class 0 rubber insulating gloves",
      "As a bare, energized conductor—weatherproofing is not insulation",
      "Safe to clear with dry fiberglass pole pruners rated for tree work",
      "De-energized once the homeowner shuts off the main service breaker"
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
      "Move rapidly out of the drop zone using long, brisk strides to limit exposure time",
      "Shuffle away keeping both feet together (or hop with feet together)",
      "Drop low to the pavement on hands and knees to distribute body contact",
      "Step carefully onto dry organic mulch or raised tree roots to break contact"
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
      "Feed brush butt-end first from the side of the chute and step away",
      "Feed brush tip-end first from the side so foliage cushions the rollers",
      "Stand directly behind the feed table to maintain two-handed control",
      "Use a short fiberglass push pole to advance small twigs past the curtain"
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
      "Notch depth up to 1/3 DBH; hinge thickness about 5–10% DBH",
      "Notch depth 1/5 DBH; hinge thickness approximately 20–25% DBH",
      "Notch depth 1/2 DBH; hinge thickness approximately 15–20% DBH",
      "Notch depth 2/3 DBH; hinge severed completely once the stem commits"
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
      "Permitted only for light rigging loads under 500 pounds with a 10:1 factor",
      "Prohibited—climbing lines must never be used as rigging lines",
      "Permitted if the line passes a visual and tactile sheath inspection afterward",
      "Permitted when used exclusively with a smooth bollard friction device"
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
      "Standardized hand signals only, since chainsaw and chipper noise masks speech",
      "Climber calls \"Stand Clear!\" and waits for an audible \"All Clear!\" before cutting",
      "Climber calls \"Headache!\" as the back cut finishes so ground crew looks up",
      "Ground crew maintains eye contact and gives a thumbs-up once brush is cleared"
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
      "To prevent accidentally descending off the tail end of the line",
      "To create a secure attachment point for a chainsaw or handsaw lanyard",
      "To reduce core-to-sheath slippage during long, rapid mechanical descents",
      "To serve as a backup friction hitch below the primary climbing device"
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
      "Internal frictional heating generated while tying and dressing the knot",
      "Accelerated ultraviolet degradation trapped inside the knot bight",
      "Tight bend radii that unevenly load outer versus inner rope fibers",
      "Compression of protective wax coatings along the outer polyester sheath"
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
      "Carrying a running chainsaw by the front handle with the bar pointed forward",
      "Drop-starting a lightweight top-handle saw when working on uneven terrain",
      "Engaging the chain brake whenever taking more than two steps with a running saw",
      "Refueling a hot chainsaw on a wood chip pile while keeping the engine at idle"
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
      "Before each job and whenever site conditions or work plans change",
      "At the start of each workweek and whenever a new crew member joins",
      "Only when rigging operations exceed the 10:1 working load limit",
      "Only when working within 10 feet of energized overhead conductors"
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
      "Non-qualified arborists may work within 6 feet using tested fiberglass poles",
      "It decreases to 3 feet 6 inches when wearing Class E head and foot protection",
      "It increases above 10 feet (to 11 feet for 50.1–72.5 kV)",
      "It remains fixed at 10 feet radially for all voltages below 138 kV"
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
      "Class C (Conductive — no voltage rating)",
      "Class A (General impact — 600 V)",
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
      "Around the upper reinforced lip of the fiberglass bucket",
      "To the manufacturer-approved anchor on the boom or bucket",
      "To the structural outrigger frame on the utility truck bed",
      "To a sound, load-bearing branch directly above the bucket"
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
      "During routine crown cleaning on thick-barked mature oaks and pines",
      "On tall palms where smooth trunks prevent setting a friction saver",
      "During crown reduction when branches are spaced more than 8 feet apart",
      "During removals, aerial rescues, or when no other safe access exists"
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
      "It increases the rigging rope’s tensile strength by widening the bend radius",
      "It allows the climber to lower heavy sections without a ground worker",
      "It provides smooth, controlled friction without damaging bark or glazing ropes",
      "It eliminates dynamic shock loads on the overhead rigging block and anchor"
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
      "Directly along the intended fall path to watch for hang-ups",
      "45 degrees to the rear on either side (135° from the fall line)",
      "Directly behind the stump (180° opposite the intended fall line)",
      "90 degrees perpendicular to the lean on both sides of the trunk"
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
      "Friction hitches cannot be used without a certified mechanical ascender",
      "The basal anchor reduces load on the tie-in union by half compared to MRS",
      "The tie-in union sees ~2× climber weight and needs a rescue-capable base anchor",
      "A throwline must remain attached to the basal anchor during the entire climb"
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
      "Persistent thirst and mild dizziness after dragging brush in direct sun",
      "Cool, clammy skin with heavy sweating and moderate lower-leg fatigue",
      "Confusion, altered mental state, slurred speech, or hot flushed skin",
      "Profuse sweating accompanied by painful forearm and calf muscle cramps"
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
      "It causes uneven sheath wear and voids the climbing line warranty",
      "It increases dynamic rope elongation during work-positioning slips",
      "It binds the locking sleeve so the gate cannot close automatically",
      "Minor-axis strength is drastically lower and gate loading can force it open"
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
      "Remove the rope from climbing service immediately (or shorten/retire it)",
      "Restrict the rope to low-elevation pruning climbs under 25 feet in height",
      "Whip and tape the glazed section tightly so friction hitches bypass it",
      "Soak the glazed section in mild rope detergent to restore sheath flexibility"
    ],
    "correctIndex": 0,
    "explanation": "Damaged life-support ropes showing melted/glazed fibers, cuts, or core damage must be removed from climbing service immediately.",
    "reference": "ANSI Z133 • Equipment Inspection"
  }
]
