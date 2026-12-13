import type { StudyChapter } from '../types'

export const STUDY_CHAPTERS: StudyChapter[] = [
  {
    domainId: 'safe-work-practices',
    standardsBadge: 'ANSI Z133 • OSHA 29 CFR 1910.269 • Study Guide Ch. 10 & 11 • 15% of Exam (30 Qs)',
    overview:
      'Safe Work Practices is the single highest-weighted domain on the ISA Certified Arborist® exam (30 of 200 questions). Questions draw directly from ANSI Z133 safety mandates: electrical Minimum Approach Distances (MAD), climbing rope and hardware ratings, arborist knots and friction hitches, rigging physics, chainsaw reactive forces, directional felling geometry, brush chipper safety, and emergency aerial rescue.',
    diagramType: 'rigging',
    keyNumbers: [
      { label: 'Climbing Rope MBS', value: '5,400 lb', context: '24.02 kN min breaking strength when new; ≥ 1/2" (12.7 mm) standard (≥ 11 mm with Z133 exception)' },
      { label: 'Hardware MBS', value: '5,000 lb', context: '22.24 kN major axis for carabiners & snaps; self-closing & self-double-locking (≥ 2 actions)' },
      { label: 'Non-Qualified MAD', value: '10 ft', context: 'Minimum Approach Distance ≤ 50 kV (ANSI Z133 Table 1); add 4 in per 10 kV above 50 kV' },
      { label: 'Block Bend Ratio', value: '≥ 4:1', context: 'Minimum sheave-to-rope diameter ratio for arborist blocks (8:1 preferred for rope life)' },
      { label: 'Design Factor (WLL)', value: '5:1 to 10:1', context: 'WLL = MBS ÷ Design Factor (5:1 static hardware; 5:1–10:1 dynamic synthetic rigging ropes)' },
      { label: 'Felling Hinge / Notch', value: '80% / ≤ 1/3', context: 'Hinge width = 80% DBH; hinge thickness = 5–10% DBH; notch depth ≤ 1/3 DBH' },
      { label: 'Rope Elongation', value: '≤ 7%', context: 'Max allowable climbing line working elongation measured under a 540 lb load' },
      { label: 'Felling Drop Zone', value: '≥ 2× Height', context: 'Minimum clear radius for non-involved workers during whole-tree felling' },
    ],
    sections: [
      {
        title: 'Electrical Hazards, Minimum Approach Distances & Step Potential (ANSI Z133)',
        summary:
          'Electrocution is a leading cause of arborist fatalities. Under ANSI Z133 and OSHA 1910.269, treat every overhead and underground wire as energized at maximum voltage until verified de-energized, tested, and visibly grounded by the utility.',
        keyPoints: [
          'Non-Qualified Arborists (general tree care) must maintain a Minimum Approach Distance (MAD) of at least 10 ft (3.05 m) radially from any energized conductor up to 50 kV (ANSI Z133 Table 1), including tools, ropes, and cut branches. Above 50 kV, add 4 inches (10 cm) per additional 10 kV (e.g., 11 ft for 50.1–72.5 kV).',
          'Qualified Line-Clearance Arborists complete documented electrical training and follow ANSI Z133 Table 3 reduced MADs (e.g., ~2 ft 3 in [0.69 m] for 5.1–15.0 kV at sea level), using fiberglass poles tested to 100 kV/ft for 5 minutes.',
          'Indirect contact is lethal: live green wood, wet ropes, aluminum ladders, and wire-core flip lines (strictly prohibited near electrical hazards) conduct electricity.',
          'Step potential and touch potential: voltage radiates outward in concentric ground rings from a downed line or energized truck. Never touch an energized vehicle from the ground, and exit an energized zone by shuffling with feet pressed together or hopping with both feet together—never take wide walking strides.',
        ],
        fieldTrap: {
          habit: 'Treating the black coating on an overhead house service drop as protective electrical insulation.',
          examAnswer: 'Weatherproof covering on service drops is UV jacketing, NOT electrical insulation. Treat all conductors as bare and energized.',
        },
      },
      {
        title: 'Climbing Systems, MRS vs. SRS & Life-Support Hardware',
        summary:
          'ANSI Z133 mandates life-support tensile strengths, double-locking connectors, daily equipment inspection, and two points of attachment whenever running a chainsaw aloft.',
        keyPoints: [
          'Climbing lines, work-positioning lanyards, split-tails, and prusik loops require ≥ 5,400 lb (24.02 kN) MBS when new and ≤ 7% elongation at 540 lb. Standard rope diameter is ≥ 1/2 in (12.7 mm), with 7/16 in (11 mm) allowed only when rated ≥ 5,400 lb and matched with employer training and compatible hardware.',
          'Life-support carabiners and snaps require ≥ 5,000 lb (22.24 kN) major-axis MBS and MUST be self-closing and self-double-locking (requiring at least two consecutive deliberate actions to open—screw-gates and non-locking gates violate Z133). Never side-load or tri-load carabiners.',
          'MRS (Moving Rope System / DdRT) provides a 2:1 mechanical advantage during ascent; friction savers protect thin cambium. SRS (Stationary Rope System / SRT) gives a 1:1 ratio with zero bark friction; basal SRS anchors double the load (~2×) on the top redirect union, requiring routing over strong primary unions around the central stem plus a dedicated rescue/lowering plan.',
          'Arborists must maintain TWO points of attachment (climbing line + lanyard) whenever operating a chainsaw aloft unless the employer demonstrates a greater hazard. Climbing spurs are permitted ONLY on removals or aerial rescues—never for pruning live trees.',
        ],
        fieldTrap: {
          habit: 'Repurposing a lightly used rigging rope as a climbing line.',
          examAnswer: 'Climbing lines must NEVER be used for rigging, and rigging lines must NEVER be used for life support—dynamic rigging loads fatigue fibers invisibly.',
        },
      },
      {
        title: 'Arborist Knots, Friction Hitches, Bends & Terminations',
        summary:
          'Knots bend fibers tightly, reducing straight-line rope MBS by 20%–50% (eye splices retain 85%–95%). Every knot must be properly tied, dressed, and set before loading.',
        keyPoints: [
          'Friction Hitches: Blake’s Hitch (open-tail: 4 wraps up over standing line, tail tucked over bridge and up through bottom 2 coils—superior to roll-prone tautline hitch); Closed eye-to-eye hitches paired with a micro-pulley slack tender include the Distel (4 wraps up, 1 below, same-side tails), Schwabisch (asymmetrical directional Prusik: 4 up, 1 down), and Valdotain Tresse (VT—upper wraps + lower braids that release smoothly after unloading). Hitch cordage must be narrower (8–10 mm heat-resistant blend) than the host climbing rope (11–13 mm) to grip.',
          'Loop & Stopper Knots: Figure-8 Stopper (prevents descending off the climbing-line tail); Bowline (non-slipping end loop that unties easily after heavy rigging—back up short tail with a half hitch/Yosemite finish); Running Bowline (bowline tied around its own standing part forming a free-sliding rigging choker that unties easily after load); Bowline on a Bight (forms dual secure loops mid-line); Midline Alpine Butterfly (symmetrical fixed loop safe for multi-directional loading or isolating damaged rope).',
          'Binding & Anchor Hitches: Clove Hitch + Two Half Hitches (secures tools or light limbs—clove hitch alone can roll out without half hitches); Cow Hitch / Girth Hitch backed up with a Better Half / half hitch (standard anchor hitch for dead-eye slings holding rigging blocks or Port-a-Wraps on any spar); Timber Hitch (≥ 5 wraps tucked back around its own loop in the lay direction, loaded against the turn—used ONLY on large, rough-barked trunks).',
          'Bends (joining two lines): Sheet Bend (joins two ropes of UNEQUAL diameter—thicker line forms the simple bight); Double Fisherman’s / Grapevine Bend (locks two equal-diameter ends into high-strength Prusik loops). Never use a square knot.',
        ],
        fieldTrap: {
          habit: 'Anchoring a dead-eye block sling with a Timber Hitch on a slender, smooth 5-inch branch.',
          examAnswer: 'A Timber Hitch needs enough circumference for at least 5 wraps against rough bark; on small or smooth limbs, use a Cow Hitch backed up with a half hitch.',
        },
      },
      {
        title: 'Rigging Physics, Blocks, Bollards, Sling Angles & Design Factors',
        summary:
          'Engineered rigging manages vector multipliers, bend ratios, and kinetic shock loads so peak force stays strictly below the weakest component’s Working Load Limit (WLL).',
        keyPoints: [
          'WLL & Bend Ratio: WLL = MBS ÷ Design Factor (typically 5:1 for static rigging hardware and 5:1–10:1 for dynamic synthetic lowering lines to preserve fatigue cycles to failure). Arborist blocks require a minimum 4:1 Bend Ratio (sheave diameter ÷ rope diameter; 8:1 preferred) to prevent fiber crushing.',
          'Pulley Redirect & Sling Angle Vectors: Redirecting a lowering line 180° over an overhead block (two parallel downward legs) applies ~2× the piece weight onto the anchor block and branch (Load + Brake Tension = ~2× load; 90° redirect = 1.41×; 120° = 1.0×). When rigging with a two-leg bridle sling, widening the interior angle spikes leg tension: 0° = 50% load per leg, 60° = 58% per leg, 120° = 100% full load on EACH leg, and 150° = ~200% load per leg! Keep bridle angles ≤ 60°–90° and never > 120°.',
          'Basal Friction & Dynamic Shock Loading: Basal bollards / Port-a-Wraps eliminate cambial burn and give ground workers predictable friction control. Butt-hitching / Negative Rigging (anchoring the block BELOW the cut piece on a spar) drops the log twice the block-to-hitch distance in free fall, generating severe shock loads (5×–10× static weight!). Minimize slack, cut smaller pieces, and let the ground worker "let it run" smoothly on the bollard to spread deceleration. Contrast Tip-tying (lifts tip away), Butt-tying (drops butt), Balanced spider-leg rigging (cradles horizontal limbs level), and Speedlining (zip-lines limbs diagonally clear of targets below).',
        ],
        fieldTrap: {
          habit: 'Taking extra wraps on a Port-a-Wrap and snubbing a heavy negative-rigged spar top to a dead stop.',
          examAnswer: 'Snubbing a falling piece dead-stop maximizes peak shock force and can snap the spar under the climber! Remove slack before cutting and let the rope run dynamically to decelerate smoothly.',
        },
      },
      {
        title: 'Chainsaw Reactive Forces, Directional Felling & Brush Chipper Safety',
        summary:
          'Preventing kickback, barber-chair trunk splits, and chipper entanglements depends on disciplined body positioning, PPE, and exact notch-and-hinge geometry.',
        keyPoints: [
          'PPE & Chainsaw Reactive Forces: Ground sawyers MUST wear ANSI Z89.1 hard hat, Z87.1 eye protection, hearing protection, boots, and chainsaw-protective chaps/pants. Never drop-start a saw; engage the chain brake when taking > 2 steps. Know the 3 reactive forces: Pull-in (bottom of bar pulls saw toward wood), Pushback (top of bar shoves saw straight back), and Rotational Kickback (upper quadrant of bar nose strikes wood, throwing bar violently upward/back toward operator). Cut compression side shallowly first, then tension side to avoid pinches.',
          'Directional Felling Geometry: Clear a drop zone ≥ 2× tree height (1.5× min if roped) and clear a 45° rear diagonal escape path. Compare Conventional (45° top cut, flat bottom), Humboldt (flat top, 45° bottom out of stump), and Open-Face Notch (70°–90° opening—preferred in arboriculture because the wide face stays open nearly to the ground, preserving hinge steering!). Notch depth = 1/5 to ≤ 1/3 DBH (no bypass overcuts); Hinge width = 80% of DBH; Hinge thickness = 5%–10% of DBH. Place back cut level with an open-face apex (or 1–2" above a conventional 45° floor). On heavy forward leaners, bore-cut behind the hinge leaving a back holding strap severed last to prevent deadly vertical "barber-chair" splitting.',
          'Brush Chipper Rules: Inspect hood latches, knives, pintle hitch, crossed safety chains, wheel chocks, and trip bar before starting. Feed brush BUTT-END FIRST from the SIDE of the infeed chute and immediately step away; never wear loose sleeves or gauntlet gloves, and push short wood with a wooden paddle or long branch—never reach past the tray.',
        ],
        fieldTrap: {
          habit: 'Sawing completely through the felling hinge on the back cut to get a stubborn tree to tip.',
          examAnswer: 'Cutting the hinge destroys all directional control and lets the tree twist or kick backward off the stump! Use plastic felling wedges or a high mechanical pull line instead.',
        },
      },
      {
        title: 'Job Briefings, Aerial Lifts & Emergency Aerial Rescue',
        summary:
          'Daily job briefings, MUTCD work-zone controls, bucket fall protection, and rehearsed rescue steps ensure rapid, safe emergency response.',
        keyPoints: [
          'Daily Job Briefing & Work Zone: The crew leader must hold a briefing before work starts daily (and whenever conditions change) covering hazards, MADs, drop zones, voice commands ("Stand clear!" → wait for "All clear!"), MUTCD traffic cones/signs, and 911 address.',
          'Aerial Lifts: Test both lower ground-override and upper bucket controls before use, verify annual dielectric testing near wires, set outriggers/wheel chocks, and wear a full-body harness with an energy-absorbing lanyard clipped strictly to the designated boom anchor—never tied to a tree or adjacent pole.',
          'Aerial Rescue Sequence: (1) STOP and ASSESS THE SCENE FOR HAZARDS—especially energized electrical conductors or failing limbs—so you never become a second victim; (2) Call out to the victim and summon 911 EMS immediately; (3) If non-energized and safe, ascend on an independent climbing system (spurs allowed in rescues!) or lower via SRS ground anchor, transfer/control the victim smoothly without shock-loading, and perform CPR/First Aid on the ground.',
        ],
        fieldTrap: {
          habit: 'Spiking immediately up the trunk the second you spot an unresponsive climber near power lines.',
          examAnswer: 'Always assess for electrical and structural hazards FIRST and summon EMS/utility shutoff—climbing an energized tree kills the rescuer.',
        },
      },
    ],
    examTips: [
      'Memorize core Z133 numbers: 5,400 lb (climbing ropes/lanyards/prusiks), 5,000 lb (carabiners/snaps + self-closing double-locking), ≤ 7% elongation at 540 lb, 10 ft MAD (non-qualified ≤ 50 kV, +4 in/10 kV above 50 kV), ≥ 4:1 block bend ratio, and 80% DBH hinge width.',
      'Vector forces: A 180° redirect over an overhead rigging block puts ~2× load weight on the anchor sling! Two bridle sling legs spread at 120° put 100% of full load tension on EACH leg.',
      'Knot matchups: Blake’s = open-tail friction hitch; Distel/Schwabisch/VT = closed eye-to-eye friction hitches with micro-pulley; Alpine Butterfly = midline multi-directional loop; Sheet Bend = joins unequal-diameter ropes; Cow Hitch = block sling on any spar.',
      'Aerial rescue order: (1) Assess scene for electrical/structural hazards → (2) Call 911/EMS → (3) Rescue safely → (4) First Aid/CPR.',
      'Open-face 70°–90° felling notch keeps the steering hinge intact to the ground; bore-cut leaving a back release strap on heavy forward leaners to prevent barber-chair splits.',
    ],
  },
  {
    domainId: 'pruning',
    standardsBadge: 'ANSI A300 Clause 5 (2023) • Study Guide Ch. 8 • 14% of Exam (28 Qs)',
    overview:
      'Pruning is the #2 weighted exam domain (28 questions). Because every cut inflicts a wound and removes photosynthetic capacity, ANSI A300 (2023 Clause 5) mandates clear objectives before cutting. Expect deep testing on branch collar anatomy, removal vs. reduction vs. heading cuts, young-tree structural subordination, mature crown dose limits, palm physiology, and plant growth regulators.',
    diagramType: 'pruning',
    keyNumbers: [
      { label: 'Max Foliage Cut', value: '≤ 25%', context: 'Max live crown removed per season on vigorous young trees (≤ 5–10% on mature/stressed trees)' },
      { label: 'Reduction Cut Ratio', value: '≥ 1/3 Diam', context: 'Remaining lateral branch must be at least 1/3 the diameter of the removed stem' },
      { label: 'Aspect Ratio', value: '< 1/2 Trunk', context: 'Keep permanent lateral branches less than half the trunk diameter at attachment' },
      { label: 'Scaffold Spacing', value: '≥ 18 in', context: 'Vertical spacing for permanent scaffold limbs on large shade trees (≥ 12" on small trees)' },
      { label: 'Live Crown Ratio', value: '≥ 60%', context: 'Retain live foliage across at least 60% (ideally 2/3) of total height for taper and vigor' },
      { label: 'Palm Frond Limit', value: '9 & 3 o’clock', context: 'Never remove live green palm fronds above the horizontal 9-to-3 plane' },
    ],
    sections: [
      {
        title: 'Branch Attachment Anatomy, 3-Cut Method & Wound Closure',
        summary:
          'Trees compartmentalize wounds rather than healing damaged wood. Proper cut placement preserves the antimicrobial Branch Protection Zone (BPZ) inside the swollen branch collar.',
        keyPoints: [
          'Overlapping Collar Anatomy: Each season, branch cambium expands first and trunk cambium wraps over it later, forming an interlocking structural wood collar beneath the raised Branch Bark Ridge (BBR).',
          'Exact Removal Cut Placement: Cut just OUTSIDE the BBR and swollen Branch Collar—never slice flush into the trunk (destroys the BPZ, creates oversized oval wounds, and accelerates trunk decay) and never leave long stubs. When removing a dead branch surrounded by a swollen living trunk collar, cut just outside the living ring without nicking live woundwood.',
          'The 3-Cut Method for Heavy Limbs: (1) Undercut 12–24 in out from the collar (~1/4–1/3 through) to stop bark tearing; (2) Top cut 1–3 in farther out to drop limb weight cleanly; (3) Final precision cut just outside the branch collar.',
          'Callus vs. Woundwood & Wound Dressings: Soft undifferentiated Callus parenchyma forms first at wound edges before lignifying into structural Woundwood. Wound paints/dressings DO NOT prevent decay and are discouraged—EXCEPT immediately sealing fresh unavoidable wounds on susceptible Oaks or Elms during active vector flight seasons to block Oak Wilt or Dutch Elm Disease.',
        ],
        fieldTrap: {
          habit: 'Making a flat flush cut parallel to the trunk so the stem looks smooth.',
          examAnswer: 'Flush cuts violate ANSI A300 by severing parent trunk vascular tissue and destroying the Branch Protection Zone. Always preserve the branch collar so woundwood forms a circular donut.',
        },
      },
      {
        title: 'ANSI A300 Clause 5 Objectives, Pruning Systems & Cut Types',
        summary:
          'ANSI A300 Clause 5 requires defining written objectives and pruning systems first, executed via three exact cut types.',
        keyPoints: [
          'Written Objectives: Risk reduction, clearance (buildings, traffic, utilities), structural development, storm restoration, health/airflow, aesthetics/vista, or flower/fruit management.',
          'Three Cut Types: (1) Branch Removal Cut (thinning cut)—removes a branch back to its origin on a larger parent stem outside the collar; (2) Reduction Cut—shortens a stem back to a live lateral branch ≥ 1/3 (ideally 1/2) the diameter of the cut stem so it assumes apical dominance; (3) Heading Cut—cuts to a stub, bud, or lateral < 1/3 diameter. Indiscriminate heading of mature limbs (Topping) causes rapid heartwood decay, sunscald, root starvation, and weakly anchored epicormic watersprouts.',
          'Defined Pruning Systems: Natural (maintains species crown form); Pollarding (specialty system started on YOUNG trees, cutting annual sprouts back to permanent starch-rich "pollard heads/knuckles" without ever cutting older wood below the head); Espalier (2D flat wall/trellis training); Topiary (geometric shearing); Pleaching (interwoven aerial hedge).',
        ],
        fieldTrap: {
          habit: 'Calling 3-foot heading stubs cut into a 45-foot mature maple "pollarding."',
          examAnswer: 'Cutting large mature branches to stubs is TOPPING. True pollarding starts on young trees and removes only annual sprouts just outside permanent pollard knuckles.',
        },
      },
      {
        title: 'Structural Pruning of Young & Developing Trees',
        summary:
          'Proactive young-tree training establishes a single dominant central leader, strong aspect ratios, and conical trunk taper while cuts remain tiny.',
        keyPoints: [
          'Central Leader & Aspect Ratio (< 1/2): Train one dominant leader through the lower 25–30 ft of shade trees. Keep lateral branches < 1/2 the trunk diameter; codominant stems approaching 1:1 lack branch collars and often trap Included Bark.',
          'Subordination via Reduction Cuts: Slow competing codominant leaders or oversized temporary limbs by reducing their length/foliage 30%–50% with reduction cuts rather than making huge trunk removal wounds all at once.',
          'Scaffold Spacing & Temporary Lower Branches: Space permanent U-shaped scaffolds radially and ≥ 18 in apart vertically on large trees (≥ 12 in on small trees). Retain subordinated temporary lower branches along young trunks to shade bark and feed lower-trunk caliper and conical TAPER, keeping Live Crown Ratio ≥ 60%.',
        ],
        fieldTrap: {
          habit: 'Limbing up a newly planted 2-inch street tree to 8 feet ("lollipopping") right away.',
          examAnswer: 'Stripping lower branches ruins Live Crown Ratio (keep ≥ 60%) and stops lower trunk taper development. Keep temporary lower branches subordinated short and raise gradually over years.',
        },
      },
      {
        title: 'Mature Crown Care, Utility Clearance & Lion’s Tailing Hazards',
        summary:
          'Mature trees have high respiration loads relative to leaf area—keep live foliage removal minimal and distributed on the outer periphery.',
        keyPoints: [
          'Foliage Limits & Operations: Never remove > 25% of live foliage in one season on vigorous young trees, and limit mature/veteran trees to ≤ 5%–10% live tissue (prioritizing Crown Cleaning of dead/broken wood, selective outer Thinning, Raising, or outer Crown Reduction).',
          'Lion’s Tailing (Interior Stripping): Stripping inner lateral foliage leaves terminal tufts at branch ends—destroying aerodynamic wind mass-damping, concentrating tip leverage (causing branch snap), exposing bark to sunscald, and triggering watersprouts.',
          'Directional Utility Pruning: Qualified line-clearance arborists use natural target reduction/removal cuts ("V-pruning" under wires, "side/L-pruning" beside wires) directing growth away from conductors rather than round-over topping.',
        ],
        fieldTrap: {
          habit: 'Gutting all small interior limbs along main scaffolds from the trunk outward to "clean out" a canopy.',
          examAnswer: 'Stripping interior foliage is Lion’s Tailing—a major ANSI A300 defect that spikes wind-whip failure and sunscald. Thin selectively on outer 1/3 crowded branch tips instead.',
        },
      },
      {
        title: 'Pruning Timing, Flowering Wood, Palm Rules & Growth Regulators',
        summary:
          'Align pruning schedules with starch reserves, disease vectors, bloom wood age, and monocot palm nutrition.',
        keyPoints: [
          'Seasonal Timing: Late-winter dormancy is ideal for structural pruning (high stored starch, clear visibility, rapid spring woundwood). Avoid heavy pruning during spring leaf expansion (annual energy low!) or during Oak Wilt / DED beetle flights. Spring sap bleeding on maples/birches is cosmetic, not harmful.',
          'Flowering Phenology: Spring bloomers (dogwood, redbud, cherry, crabapple, magnolia) bloom on OLD wood—prune right AFTER spring bloom. Summer bloomers (crape myrtle, linden) bloom on current NEW wood—prune in late winter.',
          'Palms & Plant Growth Regulators (PGRs): Palms (monocots) have one apical bud, zero cambium (never use climbing spikes!), and translocate Potassium (K) and Mg from older green fronds—never cut live fronds above the 9-and-3 horizontal plane ("hurricane cuts" cause K deficiency and trunk pencil-pointing!). Soil-applied Paclobutrazol inhibits gibberellin to slow shoot elongation while thickening cuticles and fine roots.',
        ],
        fieldTrap: {
          habit: 'Giving Sabal palmettos a "hurricane cut" down to three top fronds before storm season.',
          examAnswer: 'Removing green palm fronds above the 9-to-3 horizontal plane weakens trunks ("pencil-pointing"), induces severe potassium deficiency, and does NOT improve storm survival.',
        },
      },
    ],
    examTips: [
      'Reduction cut ≥ 1/3 rule: Shortening a stem requires cutting back to a live lateral at least 1/3 the diameter of the removed stem; smaller than 1/3 or a stub = heading cut.',
      'Spring bloomers (old wood: dogwood, redbud) → prune right AFTER bloom. Summer bloomers (new wood: crape myrtle) → prune in late-winter dormancy.',
      'Wound paint exception: Generally NEVER use wound dressings—except immediately painting unavoidable fresh oak or elm wounds during active Oak Wilt or DED vector flight months.',
      'Subordinate temporary lower branches on young trees to build conical trunk taper and maintain ≥ 60% Live Crown Ratio.',
      'Palms: Zero vascular cambium (no spikes!), single apical meristem, and never remove live green fronds above the 9-to-3 horizontal plane.',
    ],
  },
  {
    domainId: 'tree-biology',
    standardsBadge: 'Study Guide Ch. 1 • 11% of Exam (22 Qs)',
    overview:
      'Tree Biology (22 questions) is the physiological engine behind every exam domain. You must master primary vs. secondary meristems, ring-porous vs. diffuse-porous xylem, phloem source-to-sink transport, CODIT Walls 1–4, photosynthesis vs. respiration, osmosis, the five plant hormone classes, reaction wood, and mycorrhizal root architecture.',
    diagramType: 'codit',
    keyNumbers: [
      { label: 'CODIT Strongest', value: 'Wall 4', context: 'Barrier Zone formed by cambium AFTER injury; stops outward spread into new wood' },
      { label: 'CODIT Weakest', value: 'Wall 1', context: 'Plugs vertical xylem vessels with tyloses/gums; decay spreads fastest vertically' },
      { label: 'Absorbing Roots', value: 'Top 6–12 in', context: '80–90%+ of fine water-absorbing roots live in the upper foot of oxygenated soil' },
      { label: 'Root Spread', value: '2–3× Dripline', context: 'Lateral roots commonly radiate 2 to 3+ times wider than crown width' },
      { label: 'Hardwood Lean', value: 'Tension Wood', context: 'Angiosperms form tension wood on the UPPER side of leaning stems' },
      { label: 'Conifer Lean', value: 'Compression', context: 'Gymnosperms form compression wood on the LOWER side of leaning stems' },
    ],
    sections: [
      {
        title: 'Meristems, Vascular Anatomy & Wood Porosity',
        summary:
          'Apical meristems drive primary length growth at shoot/root tips, while two lateral meristems—vascular cambium and cork cambium—drive radial thickening.',
        keyPoints: [
          'Vascular & Cork Cambium: Vascular Cambium produces new Xylem (wood) to the INSIDE and new Phloem (inner bark) to the OUTSIDE. Cork Cambium (phellogen) produces waxy outer bark (periderm) perforated by Lenticels for gas exchange.',
          'Xylem & Porosity: Xylem conducts water/minerals UPWARD, supports weight, stores starch (in living parenchyma), and defends via CODIT. Conifers rely on narrow non-porous Tracheids (both conduction & support). Hardwoods use wide Vessels: Ring-porous hardwoods (oak, elm, ash) form huge spring earlywood vessels conducting almost entirely in the newest 1–2 rings (highly vulnerable to vascular wilts and EAB!), whereas Diffuse-porous hardwoods (maple, birch, beech, tulip poplar) form uniform vessels conducting across multiple rings. Outer active Sapwood ages into extractive-rich, non-conducting inner Heartwood.',
          'Phloem, Rays & Symplast/Apoplast: Living Phloem (sieve tubes + companion cells in angiosperms; sieve cells in conifers) moves sugars from sources to sinks; radial Rays move carbohydrates laterally across rings. Symplast = connected living cells (cambium, phloem, parenchyma, rays); Apoplast = non-living framework (mature xylem conduits, heartwood, outer cork). Monocots (palms) have scattered vascular bundles and NO vascular cambium.',
        ],
        fieldTrap: {
          habit: 'Assuming a trunk completely girdled by wire is healthy because its upper leaves stayed green all summer.',
          examAnswer: 'Girdling severs thin outer PHLOEM first while inner wooden XYLEM still pumps water upward—roots starve silently of downward sugar and collapse later.',
        },
      },
      {
        title: 'CODIT — Compartmentalization of Decay in Trees',
        summary:
          'Dr. Alex Shigo’s CODIT model shows how trees isolate injured xylem behind a three-wall Reaction Zone (pre-existing wood) and a fourth Barrier Zone (new post-wound wood).',
        keyPoints: [
          'Part 1 Reaction Zone (wood present at wounding): Wall 1 (WEAKEST) resists VERTICAL spread by plugging xylem vessels with Tyloses or gums/resins; Wall 2 resists INWARD radial spread at dense latewood growth-ring boundaries; Wall 3 (STRONGEST pre-existing wall) resists LATERAL/tangential spread via phenolic-rich radial ray sheets (forming pie-wedge boundaries).',
          'Part 2 Barrier Zone (formed AFTER wounding): Wall 4 is laid down by surviving cambium, separating wounded inner core wood from all newly grown outer wood. Chemically the STRONGEST wall against decay outward spread, Wall 4 is anatomically weaker mechanically—creating a shear plane prone to internal circumferential Ring Shake and radial frost/rib cracks.',
        ],
        fieldTrap: {
          habit: 'Scraping rotted wood out of a hollow trunk cavity and drilling a drain hole at the bottom.',
          examAnswer: 'Gouging cavity interiors or drilling drain holes punctures CODIT Wall 4 from inside out, letting trapped decay invade healthy outer structural sapwood!',
        },
      },
      {
        title: 'Photosynthesis, Respiration, Translocation & Carbon Allocation',
        summary:
          'Photosynthesis builds carbohydrate income in sunlit leaves, while 24/7 cellular respiration, growth, reproduction, storage, and chemical defense compete for that energy budget.',
        keyPoints: [
          'Photosynthesis vs. Respiration: Chloroplasts combine CO₂ (entering leaf Stomata) + H₂O + light → glucose + O₂. Cellular Respiration consumes glucose + O₂ day and night in EVERY living shoot and root cell—flooded or compacted anoxic soil halts root respiration, building toxic ethanol and killing absorbing roots.',
          'Source-to-Sink Phloem Flow & Allocation: Sugars move from Sources (mature leaves; spring starch parenchyma) to Sinks (new expanding spring leaves, growing roots, fruits, cambium). Heavy quick-release nitrogen forces excessive shoot growth at the expense of stored root starch and defensive phenolic compounds.',
        ],
        fieldTrap: {
          habit: 'Thinking heavy pruning "reduces stress because the tree has fewer leaves to feed."',
          examAnswer: 'Mature sunlit leaves are net sugar SOURCES (factories), not mouths! Removing live crown drains stored root and ray starch reserves.',
        },
      },
      {
        title: 'Water Relations, Plant Hormones, Crown Habit & Reaction Wood',
        summary:
          'Transpirational cohesion-tension pulls water up xylem conduits, while five hormone classes coordinate bud dominance, drought response, and asymmetrical reaction wood.',
        keyPoints: [
          'Transpiration, Osmosis & Cavitation: Guard cells regulate leaf Stomata; evaporating water pulls a cohesive xylem column upward. Water enters roots via Osmosis toward higher internal solutes—excess soil fertilizer/de-icing salts reverse osmosis ("salt burn"). Extreme drought tension snaps xylem water columns via air bubbles (Cavitation/Embolism).',
          'Five Plant Hormones: Auxin (made in shoot tips → suppresses lateral buds [apical dominance], drives phototropism, initiates roots); Cytokinin (made in root tips → stimulates lateral shoot/cell division); Gibberellin (cell elongation); Abscisic Acid / ABA (root drought signal closing stomata rapidly); Ethylene (gas driving autumn leaf abscission, fruit ripening, and wind-flex radial trunk thickening).',
          'Apical Control & Reaction Wood: Apical Dominance = single-season shoot bud suppression; Apical Control = multi-year crown architecture (strong = Excurrent cone like spruce/pine/sweetgum; weak = Decurrent broad crown like oak/elm/maple). Leaning Angiosperms (hardwoods) form upper-side TENSION wood (pulls up); leaning Gymnosperms (conifers) form lower-side COMPRESSION wood (pushes up).',
        ],
        fieldTrap: {
          habit: 'Mixing up Tension wood and Compression wood between hardwoods and conifers.',
          examAnswer: 'Hardwoods/Angiosperms pull from ABOVE (Tension wood on UPPER lean side); Conifers/Gymnosperms push from BELOW (Compression wood on LOWER lean side).',
        },
      },
      {
        title: 'Root Architecture, Mycorrhizae & Seasonal Phenology',
        summary:
          'Urban roots form a wide, shallow oxygen-seeking mat amplified by symbiotic fungi, while photoperiod cues autumn nutrient reabsorption and abscission.',
        keyPoints: [
          'Shallow Pancake Root Geometry: Mature trees rarely keep deep taproots; 80%–90%+ of fine Absorbing Roots occupy the top 6–12 inches of soil (root cap → elongation zone → absorbing root hairs) and spread laterally 2–3+ times wider than the dripline, anchored near the base by downward sinker roots.',
          'Mycorrhizae & N-Fixation: Symbiotic Mycorrhizal fungi receive tree sugars while multiplying water and Phosphorus (P) absorptive area 10×–100× (Ectomycorrhizae sheath oaks/pines/beeches/birches; Endomycorrhizae/AMF penetrate maple/ash/elm/tulip-poplar cells). Rhizobium (legumes like redbud/black locust—not honeylocust!) and Frankia (alders) fix N₂.',
          'Autumn Abscission: Shortening autumn daylength (photoperiod) and cool nights break down chlorophyll (unmasking yellow carotenoids and forming red anthocyanins), reabsorb mobile N/P/K, and seal the petiole Abscission Zone (marcescent juvenile oaks/beeches hold brown winter leaves).',
        ],
        fieldTrap: {
          habit: 'Injecting liquid root fertilizer 24 inches deep right next to the trunk collar.',
          examAnswer: '24 inches deep misses the top 6–12 inch absorbing root mat completely! Apply 6–12 inches deep from mid-canopy out past the dripline.',
        },
      },
    ],
    examTips: [
      'CODIT walls: Wall 1 = Vertical vessels/tyloses (WEAKEST); Wall 2 = Inward latewood rings; Wall 3 = Lateral ray cells (strongest pre-existing); Wall 4 = Outward new cambial Barrier Zone (STRONGEST chemically, prone to ring shake/cracks).',
      'Reaction wood: Angiosperms = UPPER Tension wood; Gymnosperms = LOWER Compression wood.',
      'Ring-porous (oak, elm, ash) conducts almost entirely in newest outer ring → rapid death from Oak Wilt, DED, or EAB. Diffuse-porous (maple, birch, beech) conducts across multiple rings.',
      'Hormones: Auxin = shoot tips (apical dominance + rooting); Cytokinin = root tips (lateral buds); ABA = closes stomata in drought; Gibberellin = internode elongation; Ethylene = leaf abscission & trunk taper.',
      'Symplast = living connected cells (phloem, cambium, rays, parenchyma); Apoplast = dead conducting/structural framework (xylem vessels/tracheids, heartwood, cork).',
    ],
  },
  {
    domainId: 'tree-risk',
    standardsBadge: 'ANSI A300 Clauses 7, 8 & 13 • ISA TRAQ • Study Guide Ch. 12 & 13 • 11% of Exam (22 Qs)',
    overview:
      'Tree Risk (22 questions) unites qualitative ISA TRAQ risk assessment (ANSI A300 Clause 13), decay biomechanics, and legal negligence principles with engineered supplemental support systems—cabling, bracing, guying, propping (Clause 7), and copper lightning protection (Clause 8).',
    diagramType: 'traq',
    keyNumbers: [
      { label: 'Cable Height Rule', value: '2/3 Distance', context: 'Install cables ~2/3 of the distance from defective union to outer branch tips' },
      { label: 'Lag Hook Limit', value: '≤ 8–10 in', context: 'Sound wood ONLY in limbs ≤ 8–10" diam; drill hole 1/16–1/8" SMALLER than lag' },
      { label: 'Through-Bolt Bore', value: '+1/16 to 1/8"', context: 'Drill 1/16–1/8" LARGER than bolt; countersink round washers NO deeper than bark' },
      { label: 'Multi-Cable Gap', value: '≥ 12 in / 1×D', context: 'Vertical offset on same limb: ≥ 12 in or 1× stem diameter (never 2 cables on 1 bolt)' },
      { label: 'Lightning Bend / Rod', value: '≥ 8 in / ≥ 10 ft', context: 'Min 8-in conductor bend radius; 8-ft ground rod driven ≥ 10 ft outside trunk flare' },
      { label: 'Shell Benchmark', value: 't/R ≥ 0.30', context: 'Sound shell thickness (t) ÷ radius (R) ~30% reference for closed circular trunks' },
    ],
    sections: [
      {
        title: 'ISA TRAQ Levels 1–3, Target Occupancy & The Two Risk Matrices',
        summary:
          'Risk requires BOTH a tree failure likelihood AND an exposed target within a specified timeframe. Without a target, risk is effectively zero.',
        keyPoints: [
          'Three Assessment Levels (ANSI A300 Clause 13): Level 1 (Limited Visual)—rapid walk-by, drive-by, or patrol survey spotting obvious hazards across populations; Level 2 (Basic)—standard 360° ground inspection using simple tools (mallet, probe, binoculars, DBH tape); Level 3 (Advanced)—climbing inspection, resistance micro-drilling (Resistograph), sonic tomography, root collar AirSpade excavation, or pull testing.',
          'Target Occupancy & Matrix 1: Classify occupancy (1 Rare, 2 Occasional, 3 Frequent, 4 Constant) within the target zone (1–1.5× height). Matrix 1 combines Likelihood of Failure [Improbable, Possible, Probable, Imminent—failure imminent even in calm weather!] × Likelihood of Impact [Very Low, Low, Medium, High] → Combined Likelihood [Unlikely, Somewhat Likely, Likely, Very Likely].',
          'Matrix 2 & Mitigation: Combines Matrix 1 Output × Consequences [Negligible, Minor, Significant, Severe] → Final Risk Rating [Low, Moderate, High, Extreme] (e.g., Somewhat Likely × Severe = Moderate; Likely × Severe = High). Mitigate via tree pruning/cabling/removal OR low-cost Target Relocation (moving a bench/rerouting a trail), always stating Residual Risk.',
        ],
        fieldTrap: {
          habit: 'Rating a rotten dead snag deep inside an inaccessible fenced swamp as "Extreme Risk."',
          examAnswer: 'Zero target occupancy means Very Low impact likelihood and Negligible consequences—yielding a LOW TRAQ risk rating regardless of imminent failure.',
        },
      },
      {
        title: 'Structural Defects, Wood Decay Modes & Shell Thickness',
        summary:
          'Recognizing included bark, progressive root heave, adaptive response growth, and brittle brown/soft rot vs. stringy white rot prevents surprise failures.',
        keyPoints: [
          'High-Risk Defects & Response Growth: Codominant V-unions with pinched Included Bark (zero interlocking wood bridge); transverse shear cracks or hazard-beam splits; severed buttress roots and fresh soil heave opposite a progressive lean (vs. self-corrected curved "sweep"); heavy sprouts on decayed topping stubs. Bulging bottle-butts and woundwood ribs represent adaptive Response Growth.',
          'White Rot vs. Brown Rot vs. Soft Rot: White Rot (Ganoderma, Armillaria) degrades both lignin and cellulose, leaving pale stringy/fibrous wood that often bulges before bending failure. Brown Rot (Laetiporus sulphureus) destroys cellulose tensile fibers, leaving brittle brown cubical blocks that snap without warning! Soft Rot (Kretzschmaria deusta charcoal crusts tucked between beech/maple/oak root flares) causes sudden ceramic-like basal snap under a green canopy.',
          'Cavity Shell Guideline: Outer cylinder rings carry most bending stiffness; closed hollow trunks generally retain adequate strength near t/R ≥ 0.30 (~30% radius sound wall), though wide cavity openings (> 1/3 circumference) sharply reduce strength.',
        ],
        fieldTrap: {
          habit: 'Ignoring small black burned-charcoal crusts down between root flares because upper bark sounds solid.',
          examAnswer: 'Black charcoal-like basal crusts indicate Kretzschmaria deusta (brittle cinder fungus), notorious for catastrophic groundline snap despite healthy green foliage.',
        },
      },
      {
        title: 'Cabling, Bracing, Guying & Propping (ANSI A300 Clause 7)',
        summary:
          'Supplemental support restricts limb spread to lower failure risk—never eliminating risk—and requires weight-reduction pruning before tensioning plus regular inspection.',
        keyPoints: [
          '2/3 Rule & Cable Types: Place cables ~2/3 of the distance from the weak union to branch tips. 7-Strand Common-Grade steel can be hand eye-spliced around a thimble; stiffer Extra High Strength (EHS) steel CANNOT be eye-spliced and MUST use preformed Dead-End Grips over heavy-duty thimbles. Dynamic Synthetic cables (e.g., hollow-braid Cobra with bark sleeves and shock inserts) need zero drilling and permit gentle sway that stimulates ongoing reaction wood (never use dynamic slack systems on ALREADY SPLIT unions!).',
          'Hardware Rules & Multi-Stem Layouts: Lag Hooks (pilot hole 1/16–1/8" SMALLER) are allowed ONLY in 100% sound wood ≤ 8–10 in diameter (never unscrew to align!). Through-Bolts / Eye Bolts / Amon-Eye Nuts (hole 1/16–1/8" LARGER, heavy round washers countersunk NO deeper than bark into cambium, threads peened) are MANDATORY in decayed limbs or stems > 8–10 in. Multi-stem layouts: Triangular (strongest 3-leader setup!), Box, Direct, or Hub-and-Spoke. Never put two cables on one bolt—offset multiple anchors ≥ 12 in or 1× limb diameter vertically.',
          'Rigid Bracing Rods: Installed through split or tight included-bark unions (staggered vertically if multiple rods are used) to resist shear/twisting—and MUST ALWAYS be paired with at least one static support cable installed higher (2/3 height) in the crown! Propping supports low heavy horizontal limbs from below.',
        ],
        fieldTrap: {
          habit: 'Bolting two threaded bracing rods through a split oak crotch without installing a cable higher in the crown.',
          examAnswer: 'ANSI A300 Clause 7 requires pairing bracing rods with an upper crown support cable—otherwise upper limbs lever apart across the rigid rod fulcrum.',
        },
      },
      {
        title: 'Tree Lightning Protection Systems (ANSI A300 Clause 8)',
        summary:
          'Listed copper conductor systems intercept strikes on high-value exposed specimen trees and channel current safely into moist earth beyond structural roots.',
        keyPoints: [
          'Air Terminals & Routing: Place copper/bronze Air Terminals within 2–3 ft of upper crown tips on main leaders, spliced into a braided copper down-conductor fastened with growth-accommodating standoffs every 3–6 ft.',
          '8-Inch Bend Radius, Bonding & Grounding: Maintain a smooth ≥ 8-inch minimum bend radius on all conductor turns (sharp kinks cause high-voltage side-arcing!) and never route upward. Bond metal tree cables and nearby underground metal pipes/wires to prevent side-flash, and clamp to an 8-ft copper-clad Ground Rod driven ≥ 10 ft outside the trunk and root flare.',
        ],
        fieldTrap: {
          habit: 'Driving the 8-foot copper lightning ground rod 18 inches from the trunk base.',
          examAnswer: 'Ground rods must sit at least 10 feet away from the trunk outside the major root flare so discharged current does not blast structural buttress roots.',
        },
      },
      {
        title: 'Legal Duty of Care, Negligence & Risk Reporting',
        summary:
          'Arborists assess and communicate risk objectively; property owners set risk tolerance and authorize mitigation.',
        keyPoints: [
          'Four Elements of Negligence: Liability requires proving ALL four: (1) Duty of Care, (2) Breach of Duty (failing to act as a reasonably prudent owner/arborist given visible defects / constructive notice), (3) Proximate Causation, and (4) Actual Measurable Harm. Unforeseeable failures of defect-free trees in extreme storms qualify as "Acts of God," whereas ignoring obvious pre-existing conks or splits breaches duty.',
          'Objective Documentation: Specify assessment level (e.g., Level 2 visual limitations), timeframe, matrix ratings, mitigation choices, and residual risk—never guarantee any living tree is "100% safe."',
        ],
        fieldTrap: {
          habit: 'Writing "Tree certified 100% safe and hazard-free" on a client inspection report.',
          examAnswer: 'Every standing tree retains residual risk in severe storms; state the exact Level 1/2/3 scope, timeframe, observed conditions, and residual risk.',
        },
      },
    ],
    examTips: [
      'TRAQ matrices: Matrix 1 = Failure × Impact → Combined Likelihood; Matrix 2 = Combined Likelihood × Consequences → Low, Moderate, High, or Extreme. Zero target = Low risk.',
      'Hardware bores: Lag hooks = 1/16–1/8" UNDERSIZED hole, sound wood ≤ 8–10" ONLY. Through-bolts = 1/16–1/8" OVERSIZED hole, mandatory in decay or > 8–10", round washers countersunk no deeper than bark.',
      'EHS steel cable = preformed dead-end grips (never hand eye-spliced). Dynamic synthetic cable = allows wind sway for reaction wood (never on already split unions).',
      'Bracing rods MUST always be accompanied by at least one upper crown cable at 2/3 height; triangular cabling is the strongest 3-stem layout.',
      'Lightning protection (Clause 8): ≥ 8-inch bend radius, bond nearby underground metal pipes, 8-ft ground rod ≥ 10 ft from trunk.',
    ],
  },
  {
    domainId: 'tree-id-selection',
    standardsBadge: 'Study Guide Ch. 2 & 6 • 9% of Exam (18 Qs)',
    overview:
      'Tree Identification and Selection (18 questions) pairs binomial nomenclature and vegetative/winter twig morphology with "Right Tree, Right Place" urban site analysis—matching mature crown size, soil volume, pH tolerance, drainage, and biodiversity targets.',
    keyNumbers: [
      { label: 'Opposite Genera', value: 'MADCapHorse', context: 'Maple, Ash, Dogwood, Caprifoliaceae (Viburnum), Horsechestnut/Buckeye (+ Dawn Redwood)' },
      { label: 'Diversity Rule', value: '10 - 20 - 30', context: 'Max 10% one species, 20% one genus, 30% one family in an urban tree population' },
      { label: 'USDA Zone Step', value: '10 °F (5 °F a/b)', context: 'Measures 30-yr average annual EXTREME MINIMUM winter temperature only' },
      { label: 'Under-Wire Height', value: '≤ 25 ft Tall', context: 'Max mature height for utility-compatible trees planted beneath power lines' },
      { label: 'White Pine Bundle', value: '5 Needles', context: 'Pinus strobus = 5 letters in W-H-I-T-E = 5 needles per fascicle (Loblolly = 3)' },
      { label: 'Taxonomic Order', value: 'K-P-C-O-F-G-S', context: 'Kingdom, Phylum, Class, Order, Family (-aceae), Genus, Specific Epithet' },
    ],
    sections: [
      {
        title: 'Plant Taxonomy & Binomial Nomenclature Rules',
        summary:
          'Scientific names eliminate regional common-name confusion and signal shared family pest susceptibilities (e.g., Rosaceae → Fire Blight; Oleaceae → EAB).',
        keyPoints: [
          'Angiosperms vs. Gymnosperms: Angiosperms bear seeds enclosed inside ovaries/fruits (Monocots = palms with parallel veins & scattered bundles; Dicots = broadleaf hardwoods). Gymnosperms bear "naked seeds" on cones or stalks (conifers + Ginkgo).',
          'Exact Formatting Rules: Binomial species = Italicized Capitalized Genus + lowercase specific epithet (Quercus alba). Cultivar (asexually cloned selection) = upright Capitalized in single quotes (Acer rubrum \'October Glory\'). Botanical Variety (wild sexual variant) = upright "var." + lowercase italic (Gleditsia triacanthos var. inermis). Interspecific Hybrid = multiplication sign "×" (Platanus × acerifolia).',
        ],
        fieldTrap: {
          habit: 'Writing Acer Rubrum "Red Sunset" in italics and double quotes on planting plans.',
          examAnswer: 'Specific epithet is always lowercase italic, and cultivars use upright text inside single quotes: Acer rubrum \'Red Sunset\'.',
        },
      },
      {
        title: 'Leaf, Conifer & Reproductive Morphology for Dichotomous Keys',
        summary:
          'Identify unknown trees systematically: node arrangement first, axillary bud check for simple vs. compound leaves, margins, needle attachment, and fruits.',
        keyPoints: [
          'Node Arrangement: Opposite (paired at node—MADCapHorse: Maple [including compound Boxelder!], Ash, Dogwood, Caprifoliaceae, Horsechestnut/Buckeye, plus Fringe tree, Katsura, Dawn Redwood); Whorled (3+ per node: Catalpa); Alternate (oaks, elms, birches, beeches, cherries, lindens, sycamores, sweetgums, walnuts).',
          'Simple vs. Compound (Axillary Bud Test): An Axillary Bud always sits where a true leaf petiole joins the woody twig—NEVER at the base of individual leaflets along a compound rachis (pinnate: ash/walnut; bipinnate: coffeetree/honeylocust; palmate: buckeye; note sycamore hides its bud inside a hollow petiole base!). Margins: entire, serrate, doubly serrate (elm/birch), dentate, crenate, lobed; asymmetrical/oblique bases mark elm, linden, and hackberry.',
          'Conifers & Plant Sex: Pines (Pinus) hold needles in Fascicles (5 = Eastern White; 3 = Loblolly/Longleaf; 2 & 3 on same twig = Shortleaf). Spruces (Picea) have sharp square single needles on rough woody pegs (sterigmata); Firs (Abies) have flat soft needles leaving round scars; Bald Cypress (Taxodium) is an alternate deciduous gymnosperm. Monoecious = both sexes on one tree (oak, pine, birch); Dioecious = separate male/female trees (plant MALE Ginkgo cultivars only to avoid foul butyric-acid female seeds!).',
        ],
        fieldTrap: {
          habit: 'Mistaking a long compound ash or walnut rachis for a woody twig with opposite simple leaves.',
          examAnswer: 'Check the base of each stalk—leaflets lack axillary buds! Only the main petiole base on the permanent twig has an axillary bud.',
        },
      },
      {
        title: 'Winter Twig Clues & White Oak vs. Red Oak Subgenera',
        summary:
          'Dormant buds, bundle scars, pith chambers, and oak subgenus traits drive year-round ID and Oak Wilt risk triage.',
        keyPoints: [
          'Winter Twigs: Check terminal bud clusters (all Quercus), valvate duck-bill buds + encircling stipule scars (Liriodendron tulip poplar), bitter-almond scratch odor + horizontal lenticels (Prunus), and Chambered Pith when sliced lengthwise (Black Walnut Juglans nigra and Hackberry Celtis!).',
          'White Oak Group vs. Red Oak Group: White Oaks (Q. alba, post oak, bur oak, chestnut oak, live oak) have rounded bristle-FREE lobes, 1-year acorns, and tyloses-plugged spring vessels slowing Oak Wilt. Red Oaks (Q. rubra, pin oak, southern red, and unlobed bristle-tipped Willow Oak Q. phellos!) have sharp BRISTLE TIPS, 2-year bitter acorns, and open vessels killed in weeks by Oak Wilt.',
        ],
        fieldTrap: {
          habit: 'Classifying unlobed Willow Oak (Quercus phellos) outside the Red Oak group.',
          examAnswer: 'Willow oak’s narrow entire leaf ends in a tiny sharp bristle tip and matures acorns in 2 years—making it a true Red Oak susceptible to Oak Wilt and alkaline iron chlorosis.',
        },
      },
      {
        title: 'Site Evaluation, Hardiness, Soil Volume & Right Tree, Right Place',
        summary:
          'Matching mature crown height, underground rooting volume, soil pH, and drainage prevents chronic stress and utility conflicts.',
        keyPoints: [
          'Overhead Wires & Climate: Plant ONLY small trees maturing ≤ 25 ft beneath power lines (redbud, trident maple, serviceberry). USDA Hardiness Zones measure 10°F bands of extreme winter cold only—in the Southeast/Upstate SC (Zone 8a), also account for summer heat zones and drought. Hardiness is genetic; Acclimation is seasonal physiological hardening.',
          'Soil Volume, pH & 10-20-30 Diversity: Uncompacted Soil Volume is the #1 urban growth limiter. Test pH first: Pin Oak, Willow Oak, Red Maple, and River Birch suffer severe Fe/Mn interveinal chlorosis above pH 7.2 (use Bur/Chinkapin Oak, Hackberry, Ginkgo, Honeylocust, or Lacebark Elm in alkaline sites; Bald Cypress or River Birch in wet sites). Cap municipal populations at 10% species, 20% genus, 30% family.',
        ],
        fieldTrap: {
          habit: 'Planting Pin Oaks or Red Maples in alkaline pH 7.8 concrete street cutouts.',
          examAnswer: 'High pH locks up iron and manganese, condemning acid-loving pin oaks and red maples to chronic interveinal chlorosis.',
        },
      },
    ],
    examTips: [
      'Axillary bud at the petiole base distinguishes a true leaf from a compound leaflet every time.',
      'Opposite arrangement = MADCapHorse + Dawn Redwood, Fringe tree, Katsura; Catalpa = Whorled; Bald Cypress = Alternate deciduous conifer.',
      'Nomenclature: Quercus rubra (italic); Acer rubrum \'October Glory\' (cultivar upright in single quotes); Gleditsia triacanthos var. inermis; Platanus × acerifolia.',
      'White oak group = rounded lobes, no bristles, 1-yr acorns, tyloses. Red oak group = bristle tips (including Willow Oak!), 2-yr acorns, rapid Oak Wilt death.',
      'Under power lines = ≤ 25 ft mature height; #1 urban growth limiter = adequate uncompacted soil volume.',
    ],
  },
  {
    domainId: 'installation-establishment',
    standardsBadge: 'ANSI A300 Clause 10 • ANSI Z60.1 • Study Guide Ch. 7 • 9% of Exam (18 Qs)',
    overview:
      'Installation and Establishment (18 questions) covers ANSI Z60.1 nursery stock standards and ANSI A300 Clause 10 planting rules: exposing buried root flares, shaving circling container roots, wide saucer pits on undisturbed pedestals, native backfill, 2–4 inch mulch donuts, low flexible staking, and root-ball irrigation.',
    keyNumbers: [
      { label: 'Hole Width', value: '2–3× Ball', context: 'Saucer-shaped pit 2–3× root ball width with sloped, scarified sides' },
      { label: 'Flare Depth', value: '0 to +2 in', context: 'Set exposed structural root flare at or 1–2" ABOVE grade on firm undisturbed soil' },
      { label: 'B&B Ball Ratio', value: '10–12 in / in', context: 'ANSI Z60.1: ~10–12 inches root-ball diameter per 1 inch trunk caliper' },
      { label: 'Caliper Height', value: '6 in (or 12 in)', context: 'Measured 6" above soil up to 4" cal; at 12" above soil if > 4" cal (DBH = 4.5 ft)' },
      { label: 'Mulch Depth', value: '2–4 in Ring', context: 'Coarse wood-chip donut pulled 2–4" clear of trunk bark—never mulch volcanoes' },
      { label: 'Stake Removal', value: '≤ 1 Year', context: 'Stake ONLY if needed with low flexible ties; remove within 1 growing season' },
    ],
    sections: [
      {
        title: 'Nursery Stock Types & ANSI Z60.1 Quality Inspection',
        summary:
          'Compare bare-root, container, and B&B harvesting trade-offs and verify trunk flare depth and caliper ratios before accepting delivery.',
        keyPoints: [
          'ANSI Z60.1 Caliper & B&B Sizing: Nursery caliper is measured 6 in above ground up to 4 in caliper, and 12 in above ground for > 4 in caliper, requiring ~10–12 in of B&B ball diameter per inch caliper. Field digging severs up to 90%–95% of absorbing roots!',
          'Stock Comparison: Bare-root is light, inexpensive, and allows 100% root inspection/pruning, but MUST be planted dormant and never allowed to dry out. Container-grown extends planting seasons but frequently hides circling/pot-bound Stem-Girdling Roots (SGRs) and fast-drying bark media. B&B carries native mineral soil but often buries the true root flare 4–8 in deep under nursery cultivation soil—always lift strictly under the ball, NEVER by the trunk!',
        ],
        fieldTrap: {
          habit: 'Hoisting a B&B tree off the truck with a choker strap wrapped around its lower trunk.',
          examAnswer: 'Lifting by the trunk tears cambial bark and snaps fine roots inside the heavy soil ball. Support strictly from underneath the root ball.',
        },
      },
      {
        title: 'Planting Pit Geometry, Root Prep, Native Backfill & Mulching (Clause 10)',
        summary:
          'Exposing buried flares, shaving pot-bound exteriors, and avoiding amended "bathtub" pits prevent delayed girdling and root hypoxia.',
        keyPoints: [
          'Call 811 & Expose True Root Flare First: Scrape excess top soil off the B&B/container ball until first-order structural roots appear, then dig a saucer-shaped pit 2–3× wider than the ball (scarifying glazed clay walls) and NO DEEPER than flare-to-base height so the ball sits on firm UNDISTURBED soil with the flare at or 1–2 in above grade.',
          'Wire, Burlap & Container Shaving: Remove ALL trunk twine, cut away at least the top 1/3–1/2 of wire baskets and natural burlap (remove 100% of synthetic/treated burlap!), and box-cut / shave the outer 1/2–1 in periphery of pot-bound container balls to stop circling SGRs.',
          'Native Backfill & 2–4" Mulch Donut: Backfill with unamended native soil (heavy pit amendments create a perched-water "bathtub" interface!). Apply 2–4 in of coarse organic mulch as wide as practical, pulled 2–4 in off trunk bark (mulch volcanoes rot bark and breed girdling roots into the mound).',
        ],
        fieldTrap: {
          habit: 'Setting the top of the nursery burlap at ground level without checking how deep the flare sits inside.',
          examAnswer: 'Nursery balls routinely bury the root flare 4–8 inches deep; always excavate down to the structural flare before measuring pit depth.',
        },
      },
      {
        title: 'Pruning at Planting, Staking Biomechanics & Trunk Protection',
        summary:
          'Leave healthy leaves intact to manufacture root-growing auxins and sugars, and allow natural upper-stem sway to build trunk taper.',
        keyPoints: [
          'No Compensatory Crown Pruning: NEVER prune 25%–30% of live foliage at planting to "balance root loss"—intact buds and leaves supply auxins and carbohydrates essential for root regeneration! Prune only dead, broken, or rubbing twigs.',
          'Low Flexible Staking (≤ 1 Year): Stake ONLY when wind, bare-root stability, or vandalism demands it. Place wide flexible straps low (~1/3–1/2 height—never wire-in-hose!) so the upper crown sways to build conical trunk taper and root anchorage, and remove within 1 growing season. Use breathable winter wraps temporarily only on thin-barked sunscald-prone trees.',
        ],
        fieldTrap: {
          habit: 'Shearing 30% of the canopy at planting and leaving rigid high wire-in-hose stakes on for three years.',
          examAnswer: 'Live crown removal stalls root regeneration, and rigid prolonged staking produces weak untapered trunks and lethal phloem girdling.',
        },
      },
      {
        title: 'Establishment Irrigation, Transplant Shock & Large-Tree Relocation',
        summary:
          'During Year 1, water directly over the root ball before roots expand across the pit wall, and stage root pruning ahead of large transplants.',
        keyPoints: [
          'Root-Ball Moisture Physics: Surrounding finer soil wicks capillary moisture OUT of coarse container/nursery balls within 24–48 hours while lawn soil 2 ft away still feels damp—irrigate directly over the root ball initially, widening outward as roots establish (~1 year per inch caliper in cool zones; faster in warm climates). Avoid quick-release N salts at planting.',
          'Relocating Established Trees: Staged root pruning 6–12 months before tree-spade or drum-lace digging stimulates dense fibrous absorbing roots inside the harvest ball.',
        ],
        fieldTrap: {
          habit: 'Counting on 10-minute daily lawn pop-up sprinklers to water newly planted 3-inch caliper trees.',
          examAnswer: 'Shallow turf sprinklers wet grass thatch without soaking the 24-inch root ball; apply slow, deep root-ball watering bags or drip soaks.',
        },
      },
    ],
    examTips: [
      'Pit rule: 2–3× ball width, sloped scarified sides, NO deeper than exposed root flare to base, firm undisturbed pedestal, flare 0–2" above grade.',
      'ANSI Z60.1 caliper: measured 6" above soil up to 4" cal (12" above for > 4" cal); B&B ball = 10–12" diameter per inch caliper.',
      'Shave/box-cut pot-bound container exteriors; remove all trunk twine, top 1/3–1/2 wire/natural burlap, and 100% synthetic burlap.',
      'NEVER prune live crown to compensate for root loss, NEVER heavily amend single-hole backfill, NEVER pile mulch volcanoes, and remove stakes ≤ 1 year.',
      'Irrigate directly over the root ball during early establishment—container media dries far faster than surrounding native backfill.',
    ],
  },
  {
    domainId: 'diagnosis-treatment',
    standardsBadge: 'ANSI A300 Clause 14 • PHC & IPM • Study Guide Ch. 15 & 16 • 9% of Exam (18 Qs)',
    overview:
      'Diagnosis and Treatment (18 questions) tests systematic plant health detective work: positive host ID first, separating abiotic site stress (70%–90% of urban cases) from biotic pests, distinguishing signs from symptoms, recognizing major national and Upstate SC borers, scales, wilts, and rots, and applying PHC/IPM thresholds.',
    keyNumbers: [
      { label: 'Abiotic Share', value: '70% – 90%', context: 'Most urban tree decline stems from non-living soil, water, depth, pH, or chemical stress' },
      { label: 'Step 1 Rule', value: 'ID the Plant', context: 'Positively identify the tree species FIRST to know normal traits & host-specific pests' },
      { label: 'Disease Triangle', value: '3 Corners', context: 'Susceptible Host + Virulent Pathogen + Favorable Environment (over Time)' },
      { label: 'GDD Baseline', value: '50 °F Base', context: 'Growing Degree Days time insect emergence far more accurately than calendar dates' },
      { label: 'EAB vs. ALB Hole', value: '1/8" D vs 3/8" O', context: 'EAB = 1/8" D-shaped exit on Ash; ALB = 3/8" round pencil hole on Maple/hardwoods' },
      { label: 'Oak Wilt Trench', value: '≥ 4–5 ft Deep', context: 'Sever root grafts BEFORE felling diseased oaks; red oaks die in weeks' },
    ],
    sections: [
      {
        title: 'Systematic Diagnosis: Host ID, Biotic vs. Abiotic & Signs vs. Symptoms',
        summary:
          'Diagnose from the ground up: identify the host species, check site history and root collar first, and separate non-infectious site patterns from contagious pathogens.',
        keyPoints: [
          'Abiotic vs. Biotic Patterns: Abiotic stressors (compaction, drought, buried flare, road salt, alkaline pH, 2,4-D/dicamba herbicide drift causing cupped epinastic leaves) hit MULTIPLE UNRELATED SPECIES simultaneously, show UNIFORM or directional symptoms, and do not spread tree-to-tree. Biotic pests/pathogens are generally HOST-SPECIFIC, patchy, and spread progressively.',
          'Signs vs. Symptoms: SIGN = physical evidence of the pest/pathogen itself (conks, white mycelial fans, black shoestring rhizomorphs, bacterial ooze, frass, pitch tubes, exit holes, ovisacs, honeydew/sooty mold). SYMPTOM = the tree’s response (chlorosis, scorch, wilting, flagging, dieback, cankers, galls, witches’ brooms, epinasty). Most borers and cankers (e.g., Biscogniauxia/Hypoxylon on droughted oaks) are SECONDARY opportunists attacking stressed trees.',
        ],
        fieldTrap: {
          habit: 'Blaming secondary bark borers or Hypoxylon fungus as the sole cause of oak death without checking root/drought history.',
          examAnswer: 'Opportunistic borers and Biscogniauxia erupt because primary abiotic drought, compaction, or root cutting collapsed tree defenses first.',
        },
      },
      {
        title: 'Wood-Boring, Bark-Engraving & Defoliating Insects (National & Southeast)',
        summary:
          'Gallery shapes, exit holes, pitch tubes, and larval proleg counts distinguish primary killers from secondary or cosmetic feeders.',
        keyPoints: [
          'Hardwood Borers: Emerald Ash Borer (Agrilus planipennis on Fraxinus) leaves 1/8" D-shaped exits, S-shaped cambial galleries, woodpecker blonding, and basal sprouts (protect high-value ashes via trunk-injected emamectin benzoate). Asian Longhorned Beetle (Anoplophora glabripennis on Acer/birch/elm/willow) bores deep heartwood with 3/8" perfectly round holes (quarantine eradication!). Bronze Birch Borer attacks stressed white birches top-down.',
          'Southern Pine Beetle (SPB) vs. Ips Engravers: SPB (Dendroctonus frontalis—Southeast/Upstate SC #1 pine killer) mass-attacks healthy dense pines in expanding spots with popcorn pitch tubes in bark crevices, S-shaped galleries, and vectored blue-stain fungus (fell infested trees + 50–100 ft green buffer ahead of front!). Ips Engravers attack individual drought/lightning-stressed pines with clean vertical Y- or H-shaped galleries.',
          'Defoliators & The Sawfly Btk Trap: Spongy Moth (buff felt egg masses, spring oak defoliator); Eastern Tent Caterpillar (spring crotch tents) vs. Fall Webworm (late-summer branch-tip webs); Bagworms (lethal to conifers in 1 stripping!). Sawfly larvae are Hymenoptera (≥ 6 pairs of prolegs vs. ≤ 5 on true caterpillars), so Lepidoptera-specific Bacillus thuringiensis kurstaki (Btk) DOES NOT kill sawflies!',
        ],
        fieldTrap: {
          habit: 'Spraying Btk biological insecticide on pine sawfly larvae.',
          examAnswer: 'Btk only works on true Lepidoptera moth/butterfly caterpillars—it completely fails on Hymenoptera sawfly larvae!',
        },
      },
      {
        title: 'Piercing-Sucking Insects, Soft vs. Armored Scales, Adelgids & Mites',
        summary:
          'Phloem-tapping pests excrete honeydew and grow sooty mold, whereas parenchyma-feeding armored scales and spider mites require distinct controls.',
        keyPoints: [
          'Soft Scales & Phloem Feeders vs. Armored Scales: Aphids, whiteflies, psyllids, and Soft Scales (tuliptree/magnolia/lecanium scale) tap Phloem, excrete sticky Honeydew colonized by non-parasitic black Sooty Mold (control the insects, NEVER spray fungicide for sooty mold!), and respond to imidacloprid soil drenches. Armored Scales (e.g., Gloomy Scale coating hot urban Red Maples, euonymus/oystershell scale) pierce parenchyma cells, produce ZERO HONEYDEW, and resist imidacloprid—treat with dormant oil, crawler-timed IGRs, or dinotefuran plus cooling mulch!',
          'Adelgids, Mites & Galls: Hemlock Woolly Adelgid forms white cottony ovisacs at hemlock needle bases. Spider Mites (8-legged arachnids causing stippling: Two-spotted = hot dry summer; Spruce spider mite = cool spring/fall!) explode into Secondary Outbreaks after broad-spectrum pyrethroid sprays kill predators. Lace bugs leave black tarry fecal spots under stippled leaves. Leaf galls are cosmetic and immune to sprays once formed.',
        ],
        fieldTrap: {
          habit: 'Spraying fungicide to cure black sooty mold on a tulip poplar or drenching imidacloprid for armored Gloomy Scale.',
          examAnswer: 'Sooty mold lives on honeydew from phloem-sucking soft scales/aphids (control the insect, not the fungus), while armored scales produce no honeydew and bypass imidacloprid.',
        },
      },
      {
        title: 'Vascular Wilts, Bacterial Scorch, Root Rots & Foliar Fungi',
        summary:
          'Distinguish root-graft and beetle-vectored vascular wilts from soil-borne Verticillium, xylem-limited bacteria, and saturated-soil oomycetes.',
        keyPoints: [
          'Three Fungal Vascular Wilts (all cause flagging + dark sapwood streaking): Oak Wilt (Bretziella fagacearum—nitidulid beetles on fresh spring wounds + 90% underground root grafts; kills red oaks in weeks; trench ≥ 4–5 ft deep BEFORE felling infected trees!); Dutch Elm Disease (Ophiostoma—elm bark beetles + root grafts; sanitation debarking + macro-infusion fungicide); Verticillium Wilt (soil-borne microsclerotia entering maple/redbud/ash roots—olive/brown streaking; NEVER replant susceptible maples, replant immune oaks, birches, dogwoods, sweetgums, or any conifer/Ginkgo!).',
          'Bacteria & Root Rots: Bacterial Leaf Scorch (Xylella fastidiosa—sharpshooter-vectored late-summer marginal scorch with bright yellow/red halo recurring annually on oaks/elms/sycamores). Fire Blight (Erwinia amylovora on Rosaceae—shepherd’s crook shoots + amber ooze; prune 8–12"+ below cankers in dry dormant weather). Armillaria Root Rot = creamy white mycelial fans under basal bark + black shoestring rhizomorphs + honey mushrooms. Phytophthora = water-mold oomycete rotting roots/bleeding cankers in compacted, poorly drained, or volcano-mulched soils. Rusts (Cedar-Apple Rust) require two alternate hosts; spring Anthracnose tracks cool wet leaf veins.',
        ],
        fieldTrap: {
          habit: 'Cutting down an Oak Wilt-infected red oak first and trenching root grafts afterward.',
          examAnswer: 'Felling an infected oak before severing root grafts pulls spores straight into neighboring healthy oaks! Trench ≥ 4–5 ft deep BEFORE felling.',
        },
      },
      {
        title: 'Plant Health Care (PHC), IPM Thresholds & Delivery Methods (Clause 14)',
        summary:
          'PHC builds proactive whole-tree vitality; IPM combines GDD monitoring and action thresholds with cultural-first, low-impact interventions.',
        keyPoints: [
          'PHC, IPM & GDD Timing: PHC is proactive and tree/client-centered; IPM manages pest populations using Action Thresholds (economic/aesthetic) and Growing Degree Days (GDD base 50°F + plant phenology indicators) rather than wasteful calendar cover sprays.',
          'Control Hierarchy & Trunk Injection Care: Cultural → Mechanical → Biological → Biorational Chemicals (oils, soaps, Btk, IGRs, neem) → Selective Systemics. Place shallow trunk micro-injections/macro-infusions cleanly into active outer sapwood on the ROOT FLARE (never deep into heartwood, and avoid annual repeated drilling wounds); rotate modes of action to prevent resistance and pest resurgence.',
        ],
        fieldTrap: {
          habit: 'Selling four blanket seasonal insecticide cover sprays across every tree in a yard regardless of scouting.',
          examAnswer: 'Routine calendar cover sprays violate IPM, wipe out beneficial predators (causing spider mite resurgence), and breed resistance.',
        },
      },
    ],
    examTips: [
      'Signs = physical agent (conks, mycelial fans, rhizomorphs, frass, D-holes, honeydew/sooty mold, ooze). Symptoms = plant reaction (chlorosis, scorch, wilt, galls, witches’ broom, herbicide epinasty).',
      'Borer ID: EAB = 1/8" D-shaped holes + S-galleries on Ash; ALB = 3/8" round holes on Maple/hardwoods; SPB = popcorn pitch tubes + S-galleries + blue-stain in healthy pine spots vs. Ips = Y/H galleries in stressed pines.',
      'Armored scales (Gloomy scale) = parenchyma feeders, NO honeydew, imidacloprid fails! Soft scales/aphids = phloem feeders, sticky honeydew + black sooty mold.',
      'Verticillium Wilt = soil microsclerotia (immune replants: ALL conifers, Ginkgo, oaks, birches). Oak Wilt = trench ≥ 4–5 ft deep BEFORE felling! BLS (Xylella) = late-summer scorch + yellow halo.',
      'Armillaria = white mycelial fans + black shoestring rhizomorphs; Phytophthora = wet-soil oomycete bleeding canker/root rot.',
    ],
  },
  {
    domainId: 'trees-construction',
    standardsBadge: 'ANSI A300 Clauses 9 & 12 • Study Guide Ch. 9 • 9% of Exam (18 Qs)',
    overview:
      'Trees and Construction (18 questions) focuses on early design-phase arborist involvement, sizing fenced Tree Protection Zones (TPZ), protecting the inner Structural Root Plate from windthrow cuts, preventing fill hypoxia and wet-soil compaction, directional boring beneath roots, and post-construction air-spade rehabilitation.',
    keyNumbers: [
      { label: 'TPZ Baseline', value: '1.0 ft / in DBH', context: 'Standard radial TPZ = 1 ft radius per 1 inch of trunk DBH' },
      { label: 'TPZ Multiplier', value: '0.5× to 1.5×', context: '0.5 ft/in (young tolerant) up to 1.25–1.5 ft/in (mature sensitive like beech/white oak)' },
      { label: 'Structural Plate', value: '3–5× Trunk Diam', context: 'Inner Structural Root Plate (SRP): cutting buttress roots here causes immediate windthrow' },
      { label: 'Haul Pad Buffer', value: '6–12 in + Mats', context: 'Geotextile + 6–12" coarse wood chips + interlocking track mats/plywood for crossings' },
      { label: 'Tunneling Depth', value: '≥ 24–36 in', context: 'Directional boring under shallow root mat avoids open-trench root amputation' },
      { label: 'Mortality Lag', value: '3 – 7 Years', context: 'Delayed decline window as stored starch depletes and secondary borers/rots invade' },
    ],
    sections: [
      {
        title: 'Planning-Phase Arborist Entry & Preservation Suitability (Clause 12)',
        summary:
          'Effective preservation starts at the conceptual Planning and Design table—before footprints, grading sheets, and utility trenches are finalized.',
        keyPoints: [
          'Six Construction Phases: Planning → Design → Pre-Construction → Construction → Landscape → Post-Construction. Engage the Certified Arborist in Phase 1/2 (Planning/Design) to write enforceable TPZ specifications and CTLA damage penalties into contracts.',
          'Preservation Suitability: Evaluate species tolerance (tolerant: willow/live/bur oak, red maple, bald cypress, honeylocust; sensitive: American beech, white oak, sugar maple, tulip poplar, dogwood), age/vigor, structural soundness, and group protection (preserve intact forest GROVES together—isolating single tall, skinny forest-interior pines or tulip poplars invites windthrow and sunscald!).',
        ],
        fieldTrap: {
          habit: 'Clearing a dense wooded lot down to one tall, spindly 85-foot forest pine right beside the new house.',
          examAnswer: 'Isolated forest-interior trees have small high crowns, poor taper, and shallow unacclimated roots prone to windthrow—preserve multi-tree groves with intact understory.',
        },
      },
      {
        title: 'Tree Protection Zones (TPZ) & Structural Root Plates',
        summary:
          'Rigid chain-link TPZ fencing installed before demolition protects both outer absorbing roots and inner structural buttress anchorage.',
        keyPoints: [
          'TPZ vs. CRZ vs. Structural Root Plate (SRP): Calculate TPZ radius = DBH (inches) × 0.5 to 1.5 ft/in species/age multiplier (e.g., 20" sensitive white oak × 1.25 = 25 ft radius). Cutting inside the inner SRP (within ~3–5× trunk diameter) destroys mechanical anchorage and risks immediate windthrow!',
          'Fencing & Prohibitions: Install rigid 4–6 ft chain-link fencing + signs BEFORE clearing starts and maintain through final landscaping. Ban parking, material storage, trenched silt fences (use surface compost socks!), and concrete/mortar washout (spikes soil pH > 11!).',
        ],
        fieldTrap: {
          habit: 'Taking down TPZ fences early so the landscape crew can rototill and trench lawn irrigation pipes up to the trunk.',
          examAnswer: 'Final landscape grading, rototilling, and irrigation trenching routinely sever shallow roots that survived house construction—keep TPZ fences up until completion.',
        },
      },
      {
        title: 'Compaction, Grade Changes (Fills/Cuts) & Tunneling vs. Trenching',
        summary:
          'Most compaction occurs in the first 3–5 equipment passes on wet soil, clay fills suffocate roots, and directional boring spares root systems.',
        keyPoints: [
          'Compaction & Haul Roads: Heavy loads crush oxygen-holding macropores and spike bulk density (worst on wet soils!). Protect unavoidable crossings with geotextile + 6–12 in coarse wood chips + interlocking track mats/plywood/steel plates.',
          'Grade Fills vs. Grade Cuts: Even 3–6 in of compacted clay fill blocks O₂ diffusion and traps CO₂, suffocating fine roots—a narrow stone "trunk well" only keeps dirt off bark while outer roots still suffocate! Avoiding grade changes via retaining walls outside the TPZ or pier-and-beam bridges beats complex gravel aeration systems. Grade cuts strip topsoil and amputate the top 12 in absorbing root mat.',
          'Directional Tunneling & Clean Root Pruning: Horizontal directional boring/tunneling ≥ 24–36 in deep beneath roots severs minimal roots compared to devastating open surface trenches. Where excavation cuts roots at a TPZ edge, expose with an AirSpade, cut cleanly with a sharp saw/loppers (never shred with a backhoe!), cover immediately with wet burlap, and backfill promptly.',
        ],
        fieldTrap: {
          habit: 'Building a 4-foot stone ring around an oak trunk and dumping 2 feet of clay fill across the rest of the yard.',
          examAnswer: 'A small trunk well does nothing to aerate the outer absorbing root mat—roots still die of hypoxia under the clay fill.',
        },
      },
      {
        title: 'Post-Construction Soil Rehabilitation & Long-Term Monitoring',
        summary:
          'Focus post-construction recovery on irrigation, wood-chip mulch, and pneumatic decompaction—never quick-release nitrogen or compensatory crown topping.',
        keyPoints: [
          'Water, Mulch & AirSpade Decompaction: Irrigate deeply, replace turf with 2–4 in coarse wood-chip mulch, and relieve compaction without cutting roots via pneumatic AirSpade Radial Trenching (narrow compost-backfilled spokes), Air Tilling, or Vertical Mulching.',
          'No Quick-Release N or Heavy Live Pruning: Never apply high-salt quick-release nitrogen fertilizer to root-damaged trees (worsens osmotic water stress and pushes water-hungry shoot flush!) and prune only dead/hazardous limbs. Monitor 3–5+ years for delayed decline, borers, Armillaria, and instability.',
        ],
        fieldTrap: {
          habit: 'Applying heavy quick-release nitrogen fertilizer in spring to "boost" an oak whose roots were trenched last fall.',
          examAnswer: 'Quick-release nitrogen burns recovering roots with salt and stimulates shoot demand that severed roots cannot supply with water.',
        },
      },
    ],
    examTips: [
      'Involve the Certified Arborist during the initial PLANNING and DESIGN phase before footprints and grading plans are set.',
      'TPZ radius = DBH (in) × 0.5 to 1.5 ft/in multiplier; cutting inside the inner 3–5× diameter Structural Root Plate risks immediate windthrow.',
      'Directional boring/tunneling ≥ 24–36" beneath roots beats open utility trenching every single time.',
      'Unavoidable access pad = geotextile + 6–12" coarse wood chips + track mats/plywood; prune exposed roots cleanly with a sharp saw after AirSpade exposure.',
      'Post-construction: water + wood-chip mulch + AirSpade radial trenching; NEVER apply quick-release high-salt N fertilizer after root loss!',
    ],
  },
  {
    domainId: 'soil-management',
    standardsBadge: 'ANSI A300 Clause 6 • Study Guide Ch. 3, 4 & 5 • 7% of Exam (14 Qs)',
    overview:
      'Soil Management (14 questions) integrates Chapters 3–5 and ANSI A300 Clause 6: horizons, texture vs. structure, the five soil water states, perched water tables, logarithmic pH, Cation Exchange Capacity (CEC), phloem-mobile vs. immobile nutrient deficiency location, iron chelate pH stability, and N-P-K / WIN slow-release fertilizer math.',
    diagramType: 'soil',
    keyNumbers: [
      { label: 'Ideal Soil Pie', value: '45 / 5 / 25 / 25', context: '45% mineral + 5% organic matter + 25% water (micropores) + 25% air (macropores)' },
      { label: 'Optimal Soil pH', value: '6.0 – 6.5', context: 'Slightly acidic range maximizing overall nutrient availability' },
      { label: 'pH Log Factor', value: '10× per Unit', context: 'pH 5.0 is 10× more acidic than 6.0 and 100× more acidic than 7.0' },
      { label: 'Slow-Release WIN', value: '≥ 50% of N', context: 'At least half of total N from slow-release/WIN; 2–4 lb actual N / 1,000 ft²' },
      { label: 'Mobile Nutrients', value: 'N, P, K, Mg', context: 'Deficiency shows FIRST on OLDER, LOWER leaves (relocated to new shoots)' },
      { label: 'Immobile Nutrients', value: 'Fe, Mn, Zn, Cu, Ca, B', context: 'Deficiency shows FIRST on YOUNGER, UPPER newest leaves & buds' },
      { label: 'Alkaline Chelate', value: 'Fe-EDDHA', context: 'Only soil iron chelate remaining stable in alkaline soils > pH 7.5 (EDTA fails > 6.5)' },
    ],
    sections: [
      {
        title: 'Soil Horizons, Texture vs. Structure, Pore Space & Bulk Density',
        summary:
          'Texture (sand/silt/clay percentages) is permanent on a site, whereas soil structure (aggregation into peds separated by macropores) is fragile and rebuildable.',
        keyPoints: [
          'Horizons & Ideal Volume: Natural profiles stratify O (organic litter), A (dark topsoil rich in absorbing roots & microbes), E (leached), B (clay/mineral subsoil), C (parent material), and R (bedrock)—often stripped/mixed with alkaline concrete rubble in urban soils. Ideal soil is 50% solids (45% mineral, 5% OM), 25% Air (Macropores), and 25% Water (Micropores).',
          'Texture vs. Structure & Bulk Density: Sand has large particles/macropores (fast drainage, low CEC); Silt is intermediate; Clay has microscopic negatively charged plates (tiny micropores, slow drainage, high water & CEC); Loam balances all three. Never mix small amounts of sand into clay (makes low-porosity concrete!). Structure (aggregation into crumb Peds) is crushed by wet compaction—raising Bulk Density (> 1.45–1.65 g/cm³) and suffocating roots—and improved by organic matter/mulch.',
        ],
        fieldTrap: {
          habit: 'Rototilling a thin layer of sand into heavy clay soil to improve drainage.',
          examAnswer: 'Minor sand additions inside clay plug pores into brick-like concrete; rebuild clay structure with coarse compost, wood-chip mulch, or raised berms.',
        },
      },
      {
        title: 'Water Management & Soil Moisture Physics (Study Guide Ch. 4)',
        summary:
          'Mastering gravitational water, field capacity, permanent wilting point, and perched water tables prevents overwatering hypoxia and gravel-sump mistakes.',
        keyPoints: [
          'Five Soil Water States: Saturation (100% pores water-filled, 0% air—causes root hypoxia/ethanol toxicity) → Gravitational Water drains freely from macropores in 24–48 hr → Field Capacity (ideal upper limit: air fills macropores, water fills micropores) → Capillary / Plant-Available Water extracted by roots (widest usable range in Loam/Silt Loam!) → Permanent Wilting Point (PWP: remaining water bound too tightly for root recovery) → vapor-bound Hygroscopic Water.',
          'Perched Water Tables, Infiltration/Percolation & Tensiometers: Placing fine loamy soil over an abrupt coarse gravel layer in a pit creates a Perched Water Table—capillary tension holds water inside upper soil until 100% saturation before crossing into gravel! Distinguish surface Infiltration Rate from subsurface Percolation Rate (24-hr perc test). Tensiometers measure matric suction directly. Irrigate deeply and infrequently, hydrozone plants, and monitor high Na⁺/Cl⁻/pH when using recycled graywater.',
        ],
        fieldTrap: {
          habit: 'Dumping 6 inches of loose gravel in the bottom of a poorly drained clay tree pit for "drainage."',
          examAnswer: 'Unconnected gravel beneath soil creates a suffocating Perched Water Table above the gravel interface! Use a daylighted French drain pipe or raised planting berm.',
        },
      },
      {
        title: 'Soil Chemistry: Logarithmic pH, Buffering, CEC & Sodic Soils',
        summary:
          'Logarithmic pH governs ion solubility, while negatively charged clay and humus colloids hold nutrient cations against leaching.',
        keyPoints: [
          'Logarithmic pH & Buffering: pH 6.0–6.5 maximizes overall nutrient uptake (pH 5.0 is 100× more acidic than 7.0). Raise acidic pH with Limestone; lower alkaline pH with Elemental Sulfur (temporary in calcareous limestone soils). High-clay/OM soils possess high Buffering Capacity, requiring far more amendment to shift pH than sand.',
          'CEC & Saline vs. Sodic Soils: Clay and humus carry NEGATIVE surface charges (high Cation Exchange Capacity, CEC) that hold positive cations (Ca²⁺, Mg²⁺, K⁺, NH₄⁺), whereas negative anions (NO₃⁻ nitrate) leach readily. Saline soils have excess soluble salts (leach with fresh water); Sodic soils have excess exchangeable Na⁺ dispersing clay structure into waterproof crusts—treat sodic clay with Gypsum (CaSO₄) to displace Na⁺ before leaching.',
        ],
        fieldTrap: {
          habit: 'Applying gypsum to raise acidic soil pH or loosen non-sodic tractor compaction.',
          examAnswer: 'Gypsum (CaSO₄) does NOT raise pH (use lime!) and only improves drainage in high-sodium sodic clays.',
        },
      },
      {
        title: 'Tree Nutrition, Deficiency Mobility & Chelate Chemistry (Study Guide Ch. 5)',
        summary:
          'Whether chlorosis hits OLDER lower leaves or YOUNGER upper leaves reveals immediately whether the deficient element is phloem-mobile or immobile.',
        keyPoints: [
          'Mobile vs. Immobile Deficiency Rule (Guaranteed Exam Topic!): Phloem-MOBILE nutrients (N, P, K, Mg) translocate out of old foliage to feed new growth, so deficiency symptoms appear FIRST on OLDER, LOWER leaves (N = uniform yellowing of old leaves; P = purplish tint; K = marginal/tip scorch on oldest leaves/palm fronds; Mg = interveinal chlorosis on older leaves). Phloem-IMMOBILE nutrients (Fe, Mn, Zn, Cu, Ca, B) cannot relocate, so symptoms appear FIRST on YOUNGER, UPPER newest leaves and shoot tips (Fe & Mn = sharp interveinal chlorosis with green veins on newest leaves in pH > 7.2; Zn = rosetting/little-leaf; B/Ca = terminal bud/root-tip dieback).',
          'Iron Chelates by Soil pH: Plain iron precipitates in alkaline soil. Match chelates strictly to pH: Fe-EDTA works ONLY ≤ pH 6.5; Fe-DTPA up to ~pH 7.5; Fe-EDDHA remains stable in high-pH alkaline/calcareous soils (> pH 7.5)!',
        ],
        fieldTrap: {
          habit: 'Applying Fe-EDTA or high-nitrogen fertilizer to an alkaline pH 7.8 Pin Oak showing interveinal chlorosis on its newest outer leaves.',
          examAnswer: 'Newest-leaf interveinal chlorosis is immobile Iron/Manganese lockup; Fe-EDTA fails above pH 6.5—use alkaline-stable Fe-EDDHA (or targeted flare micro-injection) and organic mulch.',
        },
      },
      {
        title: 'Fertilizer Math, Slow-Release WIN %, Delivery & Rhizosphere C:N (Clause 6)',
        summary:
          'Base fertilization on soil + foliar nutrient tests, preferring low-salt fertilizers with ≥ 50% slow-release Water-Insoluble Nitrogen (WIN).',
        keyPoints: [
          'N-P-K Product & WIN % Math: Label 20-5-10 = % N – % P₂O₅ – % K₂O. Product lb = (Desired lb N/1,000 ft² × Area in 1,000s ft²) ÷ Decimal % N (e.g., 3 lb N/1k × 2k ft² ÷ 0.20 = 30 lb bag). Slow-release share = (% WIN ÷ % Total N) × 100 (e.g., 30-4-8 with 18% WIN → 18 ÷ 30 = 60% slow-release N, meeting the ANSI ≥ 50% WIN target and low Salt Index < 50!). Typical rates: 2–4 lb N/1,000 ft² slow-release vs. ≤ 1–2 lb quick-release.',
          'Application & C:N Ratio: Compare surface broadcast, subsurface liquid/drill-hole soil application (6–12 in deep across active root zone bypassing turf), temporary foliar micronutrient sprays, and flare sapwood micro-injections (sparingly to limit CODIT wounds). Tilling fresh uncomposted sawdust INTO soil causes temporary microbial N tie-up, whereas 2–4 in surface wood-chip mulch NEVER starves roots of nitrogen.',
        ],
        fieldTrap: {
          habit: 'Assuming "12% WIN" on a 30-0-10 bag means 12% slow-release—or > 50% slow-release without dividing.',
          examAnswer: 'Always divide % WIN by % Total N: 12 ÷ 30 = 40% slow-release N (short of the ≥ 50% ANSI slow-release recommendation).',
        },
      },
    ],
    examTips: [
      'Mobility lock: Mobile (N, P, K, Mg) → deficiency hits OLDER lower leaves first. Immobile (Fe, Mn, Zn, Cu, Ca, B) → deficiency hits YOUNGER upper leaves/buds first.',
      'Chelate pH rule: Fe-EDTA ≤ pH 6.5; Fe-DTPA ≤ pH 7.5; Fe-EDDHA = required for alkaline soils > pH 7.5.',
      'Water states: Saturation → Gravitational drains → Field Capacity (air in macropores, water in micropores) → Capillary water → PWP → Hygroscopic. Gravel under soil = Perched Water Table!',
      'Math checks: Product lb = Total Desired lb N ÷ Decimal % N; Slow-release % = (% WIN ÷ % Total N) × 100.',
      'Clay + Organic Matter = negative charges = high CEC (holds Ca²⁺, Mg²⁺, K⁺, NH₄⁺) and high pH buffering capacity; NO₃⁻ nitrate leaches.',
    ],
  },
  {
    domainId: 'urban-forestry',
    standardsBadge: 'Study Guide Ch. 14 • CTLA Plant Appraisal (10th Ed.) • 6% of Exam (12 Qs)',
    overview:
      'Urban Forestry (12 questions) manages whole-city canopy assets: i-Tree ecosystem services, energy-saving tree placement, sample vs. complete GIS inventories, Urban Forest Management Plans (UFMPs), municipal ordinances, ANSI Standards vs. BMPs vs. Specifications, municipal risk policy zones, and CTLA Trunk Formula appraisal.',
    keyNumbers: [
      { label: 'Diversity Cap', value: '10 - 20 - 30', context: 'Max 10% single species, 20% single genus, 30% single family' },
      { label: 'Shade Placement', value: 'West & East', context: 'Deciduous shade on West (#1) & East walls; evergreen windbreaks North/Northwest' },
      { label: 'Tree City USA', value: '4 Standards', context: 'Tree Board/Dept + Ordinance + ≥ $2/capita budget + Arbor Day proclamation' },
      { label: 'Pruning Cycle', value: '4 – 7 Years', context: 'Proactive cyclical block pruning lowers storm liability & per-tree cost' },
      { label: 'CTLA Large Tree', value: 'Trunk Formula', context: 'Scales nursery Unit Tree Cost ($/in²) × Subject Area × Condition × Limitations' },
      { label: 'Trunk Area', value: '0.7854 × DBH²', context: 'Cross-sectional trunk area in square inches (π × r²)' },
    ],
    sections: [
      {
        title: 'Ecosystem Services, Green Infrastructure & i-Tree Metrics',
        summary:
          'Urban canopy appreciates in asset value over decades, delivering quantifiable stormwater, cooling, air-quality, and energy returns modeled in i-Tree.',
        keyPoints: [
          'Stormwater & Sidewalk Rooting Tech: Leaf Area Index (LAI) intercepts rain and attenuates peak runoff. Under paved plazas, CU-Structural Soil (~80% angular crushed stone skeleton + ~20% clay loam + hydrogel) or suspended modular pavement cells (Silva Cells holding uncompacted soil) support roots without pavement heaving.',
          'Energy Placement & i-Tree: Mitigate urban heat islands via shading + evapotranspiration. In the Northern Hemisphere, plant DECIDUOUS trees on WEST (priority #1) and EAST building walls for summer cooling while letting low southern winter sun warm windows (keep tall evergreens off south windows!), and place EVERGREEN windbreaks on NORTH/NORTHWEST windward sides. i-Tree Eco quantifies dollar benefits ($ stormwater, $ kWh, PM₂.₅/O₃/NO₂ removal, carbon storage vs. annual sequestration).',
        ],
        fieldTrap: {
          habit: 'Planting dense tall evergreens along the south windows of a temperate-climate house.',
          examAnswer: 'Tall evergreens on the south side block free passive winter solar heating—put deciduous shade on West/East walls and evergreen windbreaks on North/Northwest.',
        },
      },
      {
        title: 'Inventories, Urban Forest Management Plans (UFMP) & Cyclical Pruning',
        summary:
          'GIS inventories and UFMPs transition cities from expensive complaint-driven crisis calls to high-ROI cyclical block maintenance.',
        keyPoints: [
          'Three Inventory Modes: Random Sample (3%–10% plots for low-cost statistical population/i-Tree valuation), Partial/Targeted (downtown or priority corridors), and Complete 100% GIS Census (maps every street/park tree and vacant pit with DBH, condition, risk, and work orders).',
          'UFMP, Diversity & Cyclical Pruning: Track the 10-20-30 taxonomic cap plus uneven age-class recruitment (~40% young stock < 8" DBH). A 4-to-7-year Proactive Cyclical Block-Pruning schedule cuts defects while small, lowering per-tree cost and storm liability compared to reactive crisis work.',
        ],
        fieldTrap: {
          habit: 'Eliminating cyclical block pruning in favor of complaint-only reactive crew dispatch to "save budget."',
          examAnswer: 'Reactive crisis maintenance costs MORE per tree in travel time, emergency storm overtime, and liability claims while canopy health deteriorates.',
        },
      },
      {
        title: 'Ordinances, Tree City USA & Standards vs. BMPs vs. Specifications',
        summary:
          'Know how municipal ordinances, voluntary ANSI standards, ISA BMP guides, and binding contract specifications interact legally.',
        keyPoints: [
          'Ordinances & Tree City USA: Public Street/Park ordinances, private Heritage/Tree Protection development ordinances (TPZ permits & mitigation banks), and Parking-Lot Shade ordinances govern community canopy. Tree City USA requires: (1) Tree Board/Dept, (2) Ordinance, (3) ≥ $2/capita forestry budget, and (4) Arbor Day observance/proclamation. Always check cavities/crowns for protected nesting birds (Migratory Bird Treaty Act).',
          'Standards vs. BMPs vs. Specifications: ANSI A300 (performance) and Z133 (safety) are industry consensus STANDARDS ("what" shall/should be achieved—voluntary until referenced in an ordinance or contract!); ISA BMPs explain "how" to apply standards; Job Specifications are detailed, project-specific, legally binding contract instructions.',
        ],
        fieldTrap: {
          habit: 'Writing "Trim street trees neatly to industry standards" as a municipal bid specification.',
          examAnswer: 'Valid specifications must explicitly cite ANSI A300 Clause 5 and Z133, state exact pruning objectives, cut types, size limits, and debris cleanup.',
        },
      },
      {
        title: 'CTLA Plant Appraisal (10th Ed.) & Municipal Tree Risk Policy',
        summary:
          'Appraise small lost trees by Direct Replacement Cost and large specimen trees by the Trunk Formula Technique, and triage city-wide risk by occupancy zones.',
        keyPoints: [
          'CTLA Approaches & Trunk Formula Technique (TFT): Within the Cost Approach (alongside Income and Market/Sales Comparison), use Direct Replacement Cost for nursery-replaceable sizes, and TFT for large trees exceeding available nursery caliper: (1) Unit Tree Cost ($/in²) = Nursery Tree Cost ÷ Nursery Trunk Area (0.7854 × Cal²); (2) Basic Cost = Unit Cost × Subject Trunk Area at 4.5 ft DBH (0.7854 × DBH²); (3) Multiply by Condition % (health, structure, form) × Functional Limitations % (site/wire/species constraints) × External Limitations % (ordinances, regional EAB quarantine) + installation/cleanup adjustments, checked against parcel market reasonableness! Functional Replacement prices a superior adapted species in place of a flawed lost species.',
          'Municipal Tree Risk Policy: Defensibly satisfies legal Duty of Care under finite public budgets by dividing the city into Risk Inspection Zones prioritized by Target Occupancy (systematic Level 1 surveys on high-occupancy arterials/schools + Level 2/3 follow-ups and documented mitigation timelines).',
        ],
        fieldTrap: {
          habit: 'Applying the Trunk Formula Technique to appraise a destroyed 2-inch caliper ornamental redbud.',
          examAnswer: 'A 2-inch redbud is directly purchasable at nurseries—use the Direct Replacement Cost Method; reserve Trunk Formula Technique for trees larger than available nursery stock.',
        },
      },
    ],
    examTips: [
      'Hierarchy: ANSI A300 / Z133 = consensus Standards ("what"); ISA BMPs = Best Management Practices ("how"); Specifications = site-specific binding contract rules.',
      'Energy placement: Deciduous shade on WEST (#1) and EAST walls; evergreen windbreaks on NORTH/NORTHWEST; avoid tall evergreens blocking SOUTH winter sun.',
      'CTLA: Small transplantable tree = Direct Replacement Cost; Large specimen = Trunk Formula Technique (Unit $/in² × [0.7854 × DBH²] × Condition % × Functional % × External %).',
      'Proactive cyclical block pruning (4–7 yr) beats reactive crisis dispatch; 10-20-30 Rule caps species/genus/family monocultures.',
      'Tree City USA = Tree Board/Dept + Tree Ordinance + ≥ $2/capita budget + Arbor Day proclamation.',
    ],
  },
]
