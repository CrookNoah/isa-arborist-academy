import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react'

/* ============================================================================
   1. CODIT TRUNK & WOODY STEM ANATOMY CUTAWAY (FIG. 3.1)
   ============================================================================ */
type CoditKey =
  | 'wall1'
  | 'wall2'
  | 'wall3'
  | 'wall4'
  | 'woundwood'
  | 'cambium'
  | 'phloem'
  | 'xylem'

const CODIT_INFO: Record<
  CoditKey,
  {
    code: string
    title: string
    zone: string
    strength?: string
    detail: string
    examRule: string
  }
> = {
  wall1: {
    code: 'WALL 1',
    title: 'Vertical Vessel & Tracheid Plugging',
    zone: 'Part 1 Reaction Zone (Pre-existing Tissue)',
    strength: 'Weakest Barrier',
    detail:
      'Resists longitudinal (up-and-down) spread of pathogens by plugging xylem vessels and tracheids with tyloses, gums, suberin, and oxidized phenolics above and below the wound.',
    examRule:
      'Wall 1 is the most easily breached wall—decay columns always elongate farthest vertically along the stem axis.',
  },
  wall2: {
    code: 'WALL 2',
    title: 'Annual Ring Latewood Boundary',
    zone: 'Part 1 Reaction Zone (Pre-existing Tissue)',
    strength: 'Moderate-Weak Barrier',
    detail:
      'Dense, thick-walled, small-lumen latewood fibers formed at the end of each growing season resist inward (centripetal) spread of decay toward the pith.',
    examRule:
      'Continuous around the growth ring circumference except where interrupted by radial ray sheets.',
  },
  wall3: {
    code: 'WALL 3',
    title: 'Radial Ray Parenchyma Sheets',
    zone: 'Part 1 Reaction Zone (Pre-existing Tissue)',
    strength: 'Strongest Pre-Existing Wall',
    detail:
      'Discontinuous radial sheets of living parenchyma cells loaded with starch that convert into antimicrobial phenolic compounds to halt lateral (tangential) spread.',
    examRule:
      'Confines decay into pie-shaped wedges between rays. Dual exam role: radial carbohydrate storage + CODIT Wall 3.',
  },
  wall4: {
    code: 'WALL 4',
    title: 'Post-Wound Barrier Zone',
    zone: 'Part 2 Barrier Zone (Formed After Injury)',
    strength: 'Strongest Biological Wall',
    detail:
      'Anatomically and chemically distinct suberized parenchyma layer laid down by the surviving vascular cambium after wounding, separating all pre-existing wood from newly formed outer wood.',
    examRule:
      'Biologically strongest against decay spread outward, yet structurally weak in shear—often fractures into internal ring/cup shakes.',
  },
  woundwood: {
    code: 'CLOSURE',
    title: 'Woundwood Roll (Differentiated Callus)',
    zone: 'Post-Wound Meristematic Closure',
    strength: 'Mechanical Reinforcement',
    detail:
      'Undifferentiated callus cells at wound margins rapidly lignify into dense, swirling woundwood ribs ("ram’s horns") that roll over the exposed face to restore structural continuity.',
    examRule:
      'Trees compartmentalize and seal over wounds—they do NOT "heal" or regenerate replaced xylem cells.',
  },
  cambium: {
    code: 'MERISTEM',
    title: 'Vascular Cambium',
    zone: 'Lateral Secondary Meristem',
    detail:
      'Thin cylinder of dividing initials generating secondary xylem (wood) to the inside and secondary phloem (inner bark) to the outside.',
    examRule:
      'Palms (monocots) lack a vascular cambium—they have scattered vascular bundles, zero annual rings, and cannot form Wall 4.',
  },
  phloem: {
    code: 'SYMPLAST',
    title: 'Inner Bark (Secondary Phloem) & Rhytidome',
    zone: 'Sieve-Tube Translocation Layer',
    detail:
      'Living inner bark conducts photosynthates (sucrose) from source leaves to root and meristem sinks; outer fissured rhytidome (periderm) insulates against impact and desiccation.',
    examRule:
      'Trunk girdling severs phloem first—starving the root system of carbohydrates before upper foliage wilts.',
  },
  xylem: {
    code: 'APOPLAST',
    title: 'Sapwood & Heartwood Core',
    zone: 'Axial Water Conduction & Structural Core',
    detail:
      'Outer pale sapwood conducts water/minerals upward via transpirational pull and stores starch in axial/ray parenchyma; inner dark heartwood is non-conducting and infiltrated with decay-resisting extractives.',
    examRule:
      'Ring-porous hardwoods (oaks, elms, ash) rely heavily on the outermost 1–2 earlywood rings—making them ultra-sensitive to vascular wilts.',
  },
}

const BARK_PLATES = Array.from({ length: 28 }, (_, i) => {
  const a1 = (i / 28) * Math.PI * 2
  const a2 = ((i + 0.82) / 28) * Math.PI * 2
  // Leave upper-right wound sector open between -52 deg and -10 deg
  const deg = ((a1 * 180) / Math.PI + 360) % 360
  if (deg > 304 && deg < 350) return null
  const rInner = 114
  const rOuter = i % 2 === 0 ? 125 : 122
  const cx = 185
  const cy = 152
  const x1 = cx + Math.cos(a1) * rInner
  const y1 = cy + Math.sin(a1) * rInner
  const x2 = cx + Math.cos(a1 + 0.02) * rOuter
  const y2 = cy + Math.sin(a1 + 0.02) * rOuter
  const x3 = cx + Math.cos(a2 - 0.02) * rOuter
  const y3 = cy + Math.sin(a2 - 0.02) * rOuter
  const x4 = cx + Math.cos(a2) * rInner
  const y4 = cy + Math.sin(a2) * rInner
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x4.toFixed(1)} ${y4.toFixed(1)} Z`
}).filter(Boolean) as string[]

const RAY_ANGLES = [0, 24, 48, 72, 96, 120, 145, 170, 195, 220, 245, 270, 298, 354]

export const CoditTrunkDiagram: React.FC = () => {
  const [selected, setSelected] = useState<CoditKey>('wall4')
  const info = CODIT_INFO[selected]

  return (
    <div className="rounded-xl border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FFFFFF] dark:bg-[#121D17] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 mb-4 border-b border-[#D8D5CA] dark:border-[#1F3329]">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            FIG. 3.1 · WOODY STEM ANATOMY &amp; CODIT MODEL (SHIGO)
          </div>
          <h3 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
            Transverse &amp; Axial Stem Cutaway — Walls 1–4
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Stem anatomy and CODIT layers"
          className="flex flex-wrap gap-1"
        >
          {(
            [
              ['wall1', 'Wall 1'],
              ['wall2', 'Wall 2'],
              ['wall3', 'Wall 3'],
              ['wall4', 'Wall 4'],
              ['woundwood', 'Woundwood'],
              ['cambium', 'Cambium'],
              ['phloem', 'Phloem'],
              ['xylem', 'Sap/Heartwood'],
            ] as [CoditKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected === key}
              onClick={() => setSelected(key)}
              className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                selected === key
                  ? 'bg-[#163828] text-white border-[#163828] dark:bg-[#E6EFE9] dark:text-[#0C1310]'
                  : 'bg-[#F4F2EC] dark:bg-[#0C1310] text-[#14231B] dark:text-[#E6EFE9] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 flex justify-center bg-[#FAF9F5] dark:bg-[#090F0C] rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] p-3">
          <svg
            viewBox="0 0 430 304"
            className="w-full max-w-[430px] h-auto select-none"
            role="img"
            aria-label="Detailed botanical cross section of woody stem showing fissured rhytidome bark, phloem, vascular cambium, earlywood pores, latewood rings, radial ray sheets, heartwood, woundwood roll, and CODIT walls 1 through 4"
          >
            {/* Fissured Outer Bark (Rhytidome Plates) */}
            <circle cx="185" cy="152" r="117" fill="#3C281A" />
            {BARK_PLATES.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="#4E3524"
                stroke="#26170E"
                strokeWidth="1.2"
              />
            ))}

            {/* Inner Bark / Phloem (stopped at wound gap 306..348 deg) */}
            <circle
              cx="185"
              cy="152"
              r="112"
              fill={selected === 'phloem' ? '#D97706' : '#8D5B34'}
              stroke="#5A381E"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setSelected('phloem')}
            />

            {/* Vascular Cambium Ring */}
            <circle
              cx="185"
              cy="152"
              r="105"
              fill="#EFE5CE"
              stroke={selected === 'cambium' ? '#15803D' : '#65A30D'}
              strokeWidth={selected === 'cambium' ? 4.5 : 2.5}
              className="cursor-pointer"
              onClick={() => setSelected('cambium')}
            />

            {/* Conducting Sapwood Base */}
            <circle
              cx="185"
              cy="152"
              r="102"
              fill={selected === 'xylem' ? '#F5E6C4' : '#EDE0C4'}
              className="cursor-pointer"
              onClick={() => setSelected('xylem')}
            />

            {/* Annual Growth Rings: Earlywood Pores + Latewood Bands (CODIT Wall 2) */}
            {[88, 73, 58, 44].map((r) => (
              <g
                key={r}
                className="cursor-pointer"
                onClick={() => setSelected('wall2')}
              >
                <circle
                  cx="185"
                  cy="152"
                  r={r}
                  fill="none"
                  stroke={selected === 'wall2' ? '#1D4ED8' : '#B69668'}
                  strokeWidth={selected === 'wall2' ? 2.8 : 1.5}
                />
                {/* Ring-porous earlywood vessel pores just outside each ring */}
                {Array.from({ length: 20 }, (_, k) => {
                  const ang = (k / 20) * Math.PI * 2 + r * 0.03
                  return (
                    <circle
                      key={k}
                      cx={185 + Math.cos(ang) * (r + 3.2)}
                      cy={152 + Math.sin(ang) * (r + 3.2)}
                      r="1.15"
                      fill={selected === 'wall2' ? '#1E40AF' : '#9C7A4C'}
                      opacity="0.75"
                    />
                  )
                })}
              </g>
            ))}

            {/* Non-conducting Extractive Heartwood Core + Pith */}
            <circle
              cx="185"
              cy="152"
              r="34"
              fill="#8B5A36"
              stroke="#6B4226"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setSelected('xylem')}
            />
            <circle cx="185" cy="152" r="4" fill="#4A2C18" />

            {/* Radial Ray Parenchyma Sheets (CODIT Wall 3) */}
            {RAY_ANGLES.map((deg) => {
              const rad = (deg * Math.PI) / 180
              const x1 = 185 + Math.cos(rad) * 10
              const y1 = 152 + Math.sin(rad) * 10
              const x2 = 185 + Math.cos(rad) * 104
              const y2 = 152 + Math.sin(rad) * 104
              const isBoundaryRay = deg === 298 || deg === 354
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    selected === 'wall3'
                      ? '#B45309'
                      : isBoundaryRay
                      ? '#7C2D12'
                      : '#B39164'
                  }
                  strokeWidth={selected === 'wall3' ? 2.8 : isBoundaryRay ? 2.2 : 1}
                  className="cursor-pointer"
                  onClick={() => setSelected('wall3')}
                />
              )
            })}

            {/* Compartmentalized Decay Wedge (confined inward by Wall 2 r=58, laterally by Wall 3 rays 298° & 354°, outward by Wall 4 r=88) */}
            <path
              d="M 212.2 100.8 A 58 58 0 0 1 242.7 145.9 L 272.5 142.8 A 88 88 0 0 0 226.3 74.3 Z"
              fill={selected === 'wall1' ? '#B45309' : '#5C3A21'}
              stroke="#2D180A"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setSelected('wall1')}
            />

            {/* Wall 4 Post-Wound Barrier Zone Ring (at r=88 separating pre-wound rings from new post-wound outer sapwood ring 88..102) */}
            <circle
              cx="185"
              cy="152"
              r="88"
              fill="none"
              stroke={selected === 'wall4' ? '#B91C1C' : '#991B1B'}
              strokeWidth={selected === 'wall4' ? 4.5 : 2.5}
              strokeDasharray={selected === 'wall4' ? 'none' : '5 2.5'}
              className="cursor-pointer"
              onClick={() => setSelected('wall4')}
            />

            {/* Open Bark Wound Face & Curling Woundwood ("Ram's Horn") Ribs */}
            <path
              d="M 244 51 L 296 130 L 273 142 A 88 88 0 0 0 226 74 Z"
              fill="#FAF9F5"
            />
            {/* Upper & Lower Curling Woundwood Rolls */}
            <g
              className="cursor-pointer"
              onClick={() => setSelected('woundwood')}
            >
              <path
                d="M 222 57 Q 243 52 246 70 Q 244 82 230 77 Q 221 72 222 57 Z"
                fill={selected === 'woundwood' ? '#15803D' : '#8B5E34'}
                stroke="#2D1B0E"
                strokeWidth="1.8"
              />
              <path
                d="M 294 128 Q 302 142 282 148 Q 270 148 273 137 Q 282 132 294 128 Z"
                fill={selected === 'woundwood' ? '#15803D' : '#8B5E34'}
                stroke="#2D1B0E"
                strokeWidth="1.8"
              />
            </g>

            {/* Right-Side Axial Cutaway Inset for Wall 1 (Vertical Vessel Plugging) */}
            <g
              transform="translate(324, 34)"
              className="cursor-pointer"
              onClick={() => setSelected('wall1')}
            >
              <rect
                x="0"
                y="0"
                width="94"
                height="228"
                rx="6"
                fill="#F4F2EC"
                stroke={selected === 'wall1' ? '#B45309' : '#B8B3A6'}
                strokeWidth={selected === 'wall1' ? 2.2 : 1.2}
              />
              <text
                x="47"
                y="16"
                textAnchor="middle"
                fill="#14231B"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                AXIAL SECTION
              </text>
              {/* Longitudinal wood fibers */}
              <rect x="14" y="26" width="12" height="184" fill="#4E3524" />
              <rect x="26" y="26" width="54" height="184" fill="#EDE0C4" stroke="#C5B496" />
              {[36, 46, 56, 66].map((lx) => (
                <line
                  key={lx}
                  x1={lx}
                  y1="26"
                  x2={lx}
                  y2="210"
                  stroke="#C4A87A"
                  strokeWidth="0.9"
                  strokeDasharray="3 3"
                />
              ))}
              {/* Vertical Discolored Column + Upper/Lower Tyloses Plugs (Wall 1) */}
              <path
                d="M 30 98 L 52 54 L 66 98 L 66 138 L 52 184 L 30 138 Z"
                fill={selected === 'wall1' ? '#D97706' : '#6B4226'}
                opacity="0.88"
              />
              {/* Tyloses plug bars */}
              <line x1="34" y1="68" x2="62" y2="68" stroke="#991B1B" strokeWidth="2.5" />
              <line x1="34" y1="168" x2="62" y2="168" stroke="#991B1B" strokeWidth="2.5" />
              <text x="47" y="47" textAnchor="middle" fill="#991B1B" fontSize="8" fontWeight="700">
                ↑ WALL 1 PLUG
              </text>
              <text x="47" y="199" textAnchor="middle" fill="#991B1B" fontSize="8" fontWeight="700">
                ↓ WALL 1 PLUG
              </text>
              <text x="47" y="221" textAnchor="middle" fill="#4A5950" fontSize="7.5">
                Tyloses &amp; Gums
              </text>
            </g>

            {/* Technical Leader Callouts on Stem */}
            <g className="cursor-pointer" onClick={() => setSelected('wall4')}>
              <line x1="205" y1="65" x2="218" y2="22" stroke="#991B1B" strokeWidth="1.2" />
              <rect x="164" y="6" width="106" height="18" rx="3" fill="#991B1B" />
              <text x="217" y="18" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="700">
                WALL 4 · BARRIER ZONE
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelected('wall2')}>
              <line x1="126" y1="108" x2="72" y2="34" stroke="#1E40AF" strokeWidth="1.2" />
              <rect x="10" y="18" width="102" height="18" rx="3" fill="#1E3A8A" />
              <text x="61" y="30" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="700">
                WALL 2 · LATEWOOD
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelected('wall3')}>
              <line x1="128" y1="196" x2="76" y2="266" stroke="#B45309" strokeWidth="1.2" />
              <rect x="10" y="264" width="108" height="18" rx="3" fill="#B45309" />
              <text x="64" y="276" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="700">
                WALL 3 · RAY SHEETS
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelected('woundwood')}>
              <rect x="208" y="264" width="108" height="18" rx="3" fill="#163828" />
              <text x="262" y="276" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="700">
                WOUNDWOOD ROLL
              </text>
              <line x1="278" y1="264" x2="285" y2="149" stroke="#163828" strokeWidth="1.2" strokeDasharray="3 2" />
            </g>

            <text x="185" y="155" textAnchor="middle" fill="#FFF7ED" fontSize="8.5" fontWeight="700">
              HEARTWOOD
            </text>
          </svg>
        </div>

        {/* Specification Readout Panel */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-code font-bold bg-[#163828] text-white">
              {info.code}
            </span>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]">
              {info.zone}
            </span>
            {info.strength && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#B45309]/15 text-[#B45309] dark:text-[#FCD34D]">
                {info.strength}
              </span>
            )}
          </div>

          <h4 className="font-display text-xl font-bold text-[#14231B] dark:text-[#E6EFE9]">
            {info.title}
          </h4>

          <p className="text-sm leading-relaxed text-[#14231B]/90 dark:text-[#E6EFE9]/90">
            {info.detail}
          </p>

          <div className="rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#B45309]/40 p-3 flex gap-2.5">
            <Info className="w-4 h-4 text-[#B45309] dark:text-[#FCD34D] shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-[#14231B] dark:text-[#E6EFE9]">
              <strong className="text-[#B45309] dark:text-[#FCD34D]">ISA Exam Rule:</strong>{' '}
              {info.examRule}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   2. LONGITUDINAL PRUNING UNION & FIBER GRAIN DIAGRAM (FIG. 2.1)
   ============================================================================ */
type PruningView = 'collar' | 'included' | 'threecut' | 'reduction'

const PRUNING_SPECS: Record<
  PruningView,
  {
    code: string
    title: string
    verdict: 'standard' | 'defect'
    summary: string
    rules: string[]
  }
> = {
  collar: {
    code: 'ANSI A300 CL. 5 · REMOVAL CUT',
    title: 'Overlapping Collar Fibers & Target Cut Plane',
    verdict: 'standard',
    summary:
      'In a sound U-to-angled branch union, annual branch xylem fibers develop first and are overlapped later in the season by downward-flowing trunk xylem rings—forming an interlocking mechanical saddle (the Branch Collar) and a chemical Branch Protection Zone (BPZ).',
    rules: [
      'Target Cut A–B starts just outside the Branch Bark Ridge (BBR) and exits along the outer margin of the swollen Branch Collar.',
      'Flush Cut slices behind A–B into parent trunk fibers, breaching the BPZ and opening main-stem decay.',
      'Stub Cut leaves dead wood past B that delays woundwood closure and funnels fungi inward.',
    ],
  },
  included: {
    code: 'STRUCTURAL DEFECT · CODOMINANT UNION',
    title: 'V-Shaped Union with Included Bark Seam',
    verdict: 'defect',
    summary:
      'Equal-diameter codominant stems grow pressed together, rolling bark inward between them ("included bark") with zero overlapping collar saddle fibers and high splitting leverage.',
    rules: [
      'No Branch Collar exists—subordinate one stem early via reduction cuts or install supplemental support (Clause 7).',
      'Look for pith-to-pith union, absent BBR (inward seam instead of raised ridge), and bulging "ears" at the union base.',
      'Never flush-cut into the remaining codominant stem’s load-bearing wall.',
    ],
  },
  threecut: {
    code: 'HEAVY LIMB PROTOCOL',
    title: 'Three-Cut Kerf Sequence (Bark-Tear Prevention)',
    verdict: 'standard',
    summary:
      'Longitudinal bark and cambial fibers strip downward easily under tension if a heavy limb is top-cut in one pass. The 3-cut kerf method severs bottom fibers first.',
    rules: [
      'Kerf 1 (Undercut): 12–24 in. (30–60 cm) out from collar, cut upward 1/4–1/3 limb diameter.',
      'Kerf 2 (Top Drop Cut): 1–2 in. outward from Kerf 1 (or directly above) until limb releases cleanly without tearing bark past Kerf 1.',
      'Kerf 3 (Finish Cut): Controlled final target cut just outside BBR and Branch Collar.',
    ],
  },
  reduction: {
    code: 'CROWN REDUCTION · 1/3 LATERAL RULE',
    title: 'Reduction Cut to Lateral (≥ 1/3 Parent Diameter)',
    verdict: 'standard',
    summary:
      'Shortens a stem or leader back to a live lateral branch large enough to assume apical dominance, sustain carbohydrate transport, and compartmentalize the cut.',
    rules: [
      'Remaining lateral MUST be at least 1/3 the diameter of the stem section being removed (ANSI A300 Clause 5).',
      'Cut angle bisects the angle between the Branch Bark Ridge and an imaginary line perpendicular to the stem being removed.',
      'Cutting to a tiny twig (< 1/3 diameter) or internode is a Heading / Topping cut—an ISA exam violation on mature shade trees.',
    ],
  },
}

export const PruningCutDiagram: React.FC = () => {
  const [view, setView] = useState<PruningView>('collar')
  const spec = PRUNING_SPECS[view]

  return (
    <div className="rounded-xl border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FFFFFF] dark:bg-[#121D17] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 mb-4 border-b border-[#D8D5CA] dark:border-[#1F3329]">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            FIG. 2.1 · LONGITUDINAL WOOD-GRAIN &amp; UNION MECHANICS
          </div>
          <h3 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
            Collar Fiber Overlap, Included Bark &amp; Cut Geometry
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Pruning union diagrams"
          className="flex flex-wrap gap-1"
        >
          {(
            [
              ['collar', 'Collar & Cut Planes'],
              ['included', 'Included Bark (V-Union)'],
              ['threecut', '3-Cut Kerf Sequence'],
              ['reduction', '1/3 Lateral Reduction'],
            ] as [PruningView, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                view === id
                  ? id === 'included'
                    ? 'bg-[#991B1B] text-white border-[#991B1B]'
                    : 'bg-[#163828] text-white border-[#163828] dark:bg-[#E6EFE9] dark:text-[#0C1310]'
                  : 'bg-[#F4F2EC] dark:bg-[#0C1310] text-[#14231B] dark:text-[#E6EFE9] border-[#D8D5CA] dark:border-[#1F3329]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 flex justify-center bg-[#FAF9F5] dark:bg-[#090F0C] rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] p-3">
          <svg
            viewBox="0 0 420 264"
            className="w-full max-w-[420px] h-auto select-none"
            role="img"
            aria-label={`Longitudinal wood grain diagram illustrating ${spec.title}`}
          >
            {(view === 'collar' || view === 'threecut') && (
              <>
                {/* Longitudinal Trunk & Branch Silhouette */}
                <path
                  d="M 48 16 L 136 16 L 136 92 Q 150 98 166 90 L 386 34 L 398 84 L 182 142 Q 154 156 140 182 L 140 248 L 48 248 Z"
                  fill="#EFE3C8"
                  stroke="#3E2817"
                  strokeWidth="4"
                />
                {/* Outer Bark Margins */}
                <line x1="48" y1="16" x2="48" y2="248" stroke="#3E2817" strokeWidth="7" />
                <path
                  d="M 136 16 L 136 92 M 166 90 L 386 34 M 398 84 L 182 142 Q 154 156 140 182 L 140 248"
                  fill="none"
                  stroke="#3E2817"
                  strokeWidth="6"
                />

                {/* Vertical Trunk Wood-Grain Fibers Wrapping Over Branch Base */}
                {[64, 78, 92, 106, 120].map((x) => (
                  <path
                    key={x}
                    d={`M ${x} 20 L ${x} 118 Q ${x + 12} 145 ${x + 2} 175 L ${x} 244`}
                    fill="none"
                    stroke="#B99A6E"
                    strokeWidth="1.3"
                  />
                ))}

                {/* Branch Wood-Grain Fibers Locking Into Trunk Saddle */}
                {[0, 10, 20, 30].map((dy) => (
                  <path
                    key={dy}
                    d={`M 110 ${152 + dy * 0.6} Q 138 ${126 + dy * 0.7} 176 ${104 + dy * 0.9} L 388 ${48 + dy}`}
                    fill="none"
                    stroke="#9F7A49"
                    strokeWidth="1.3"
                  />
                ))}

                {/* Internal Chemical Branch Protection Zone (BPZ Cone) */}
                <path
                  d="M 138 94 L 166 144 L 116 162 Z"
                  fill="#15803D"
                  fillOpacity="0.18"
                  stroke="#15803D"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />

                {/* Raised Branch Bark Ridge (BBR) */}
                <path
                  d="M 134 90 Q 146 104 158 118"
                  fill="none"
                  stroke="#24150B"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />

                {view === 'collar' ? (
                  <>
                    {/* Flush Cut Plane (Red Violation) */}
                    <line
                      x1="136"
                      y1="72"
                      x2="138"
                      y2="196"
                      stroke="#B91C1C"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />
                    <text x="86" y="68" fill="#B91C1C" fontSize="9.5" fontWeight="700">
                      ✕ FLUSH CUT
                    </text>

                    {/* Proper Target Cut A-B (Forest Green) */}
                    <line
                      x1="158"
                      y1="76"
                      x2="178"
                      y2="156"
                      stroke="#15803D"
                      strokeWidth="4"
                    />
                    <circle cx="158" cy="76" r="4" fill="#15803D" />
                    <circle cx="178" cy="156" r="4" fill="#15803D" />
                    <text x="155" y="66" fill="#15803D" fontSize="10" fontWeight="700">
                      A (Outside BBR)
                    </text>
                    <text x="166" y="175" fill="#15803D" fontSize="10" fontWeight="700">
                      B (Collar Margin)
                    </text>

                    {/* Stub Cut Plane (Amber/Red Violation) */}
                    <line
                      x1="280"
                      y1="48"
                      x2="294"
                      y2="122"
                      stroke="#B45309"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />
                    <text x="268" y="138" fill="#B45309" fontSize="9.5" fontWeight="700">
                      ✕ STUB CUT
                    </text>

                    <text x="70" y="198" fill="#163828" fontSize="8.5" fontWeight="700">
                      BPZ Barrier Cone
                    </text>
                  </>
                ) : (
                  <>
                    {/* 3-Cut Kerf Sequence */}
                    {/* Kerf 1: Undercut */}
                    <path d="M 264 121 L 259 100" stroke="#B45309" strokeWidth="4.5" />
                    <circle cx="266" cy="142" r="11" fill="#B45309" />
                    <text x="266" y="146" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">
                      1
                    </text>
                    <text x="266" y="164" textAnchor="middle" fill="#B45309" fontSize="9" fontWeight="700">
                      Undercut (1/3)
                    </text>

                    {/* Kerf 2: Top Drop Cut */}
                    <line
                      x1="292"
                      y1="56"
                      x2="304"
                      y2="110"
                      stroke="#1D4ED8"
                      strokeWidth="3.5"
                      strokeDasharray="5 3"
                    />
                    <circle cx="290" cy="36" r="11" fill="#1D4ED8" />
                    <text x="290" y="40" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">
                      2
                    </text>
                    <text x="348" y="39" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontWeight="700">
                      Top Drop Cut
                    </text>

                    {/* Kerf 3: Final Collar Cut */}
                    <line
                      x1="158"
                      y1="76"
                      x2="178"
                      y2="156"
                      stroke="#15803D"
                      strokeWidth="4"
                    />
                    <circle cx="180" cy="176" r="11" fill="#15803D" />
                    <text x="180" y="180" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">
                      3
                    </text>
                    <text x="186" y="200" fill="#15803D" fontSize="9" fontWeight="700">
                      Final Collar Cut
                    </text>
                  </>
                )}
              </>
            )}

            {view === 'included' && (
              <>
                {/* Codominant V-Shaped Stem Cutaway with Included Bark Seam */}
                <path
                  d="M 102 22 L 158 22 L 208 118 L 258 22 L 314 22 L 254 156 L 254 246 L 162 246 L 162 156 Z"
                  fill="#EFE3C8"
                  stroke="#3E2817"
                  strokeWidth="5"
                />
                {/* Parallel non-interlocking fiber grain lines */}
                {[118, 132, 146].map((lx, i) => (
                  <path
                    key={lx}
                    d={`M ${lx} 26 L ${172 + i * 11} 138 L ${172 + i * 11} 242`}
                    fill="none"
                    stroke="#B59467"
                    strokeWidth="1.3"
                  />
                ))}
                {[270, 284, 298].map((rx, i) => (
                  <path
                    key={rx}
                    d={`M ${rx} 26 L ${222 + i * 11} 138 L ${222 + i * 11} 242`}
                    fill="none"
                    stroke="#B59467"
                    strokeWidth="1.3"
                  />
                ))}
                {/* Pinched Included Bark Seam Trap */}
                <path
                  d="M 208 116 L 205 188 L 211 188 Z"
                  fill="#29170B"
                  stroke="#991B1B"
                  strokeWidth="2"
                />
                {/* Outward Splitting Force Arrows */}
                <path d="M 145 70 L 95 70" stroke="#991B1B" strokeWidth="3" />
                <polygon points="95,64 82,70 95,76" fill="#991B1B" />
                <path d="M 271 70 L 321 70" stroke="#991B1B" strokeWidth="3" />
                <polygon points="321,64 334,70 321,76" fill="#991B1B" />

                <rect x="132" y="198" width="152" height="22" rx="4" fill="#991B1B" />
                <text x="208" y="213" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">
                  INCLUDED BARK · NO COLLAR
                </text>
                <text x="208" y="258" textAnchor="middle" fill="#4A5950" fontSize="9">
                  Zero interlocking saddle fibers — high storm tear-out hazard
                </text>
              </>
            )}

            {view === 'reduction' && (
              <>
                {/* Parent Stem (D = 6") Reduced to Upright Lateral (>= 1/3 D = 2.5") */}
                <path
                  d="M 150 248 L 150 132 L 94 24 L 146 24 L 184 106 L 296 36 L 314 66 L 208 136 L 208 248 Z"
                  fill="#EFE3C8"
                  stroke="#3E2817"
                  strokeWidth="4.5"
                />
                {/* Removed Parent Leader (faded upper-left above cut) */}
                <path
                  d="M 94 24 L 146 24 L 181 100 L 147 124 Z"
                  fill="#D6CFC0"
                  fillOpacity="0.65"
                />
                {/* BBR line at crotch */}
                <line x1="184" y1="106" x2="174" y2="128" stroke="#24150B" strokeWidth="4" />
                {/* Imaginary Perpendicular Reference Line */}
                <line
                  x1="138"
                  y1="132"
                  x2="196"
                  y2="98"
                  stroke="#64748B"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                {/* Bisecting Reduction Cut Plane */}
                <line
                  x1="142"
                  y1="120"
                  x2="188"
                  y2="104"
                  stroke="#15803D"
                  strokeWidth="4"
                />
                {/* Diameter Dimension Callouts */}
                <line x1="150" y1="212" x2="208" y2="212" stroke="#163828" strokeWidth="2" />
                <text x="179" y="227" textAnchor="middle" fill="#163828" fontSize="10" fontWeight="700" fontFamily="monospace">
                  Parent D
                </text>

                <line x1="255" y1="62" x2="273" y2="92" stroke="#B45309" strokeWidth="2" />
                <rect x="242" y="102" width="154" height="22" rx="4" fill="#163828" />
                <text x="319" y="117" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                  LATERAL ≥ 1/3 PARENT D
                </text>

                <text x="72" y="64" fill="#991B1B" fontSize="9.5" fontWeight="700">
                  Removed Leader
                </text>
                <text x="54" y="144" fill="#15803D" fontSize="9" fontWeight="700">
                  Bisects BBR &amp; 90° plane
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-mono-code font-bold ${
                spec.verdict === 'standard'
                  ? 'bg-[#163828] text-white'
                  : 'bg-[#991B1B] text-white'
              }`}
            >
              {spec.code}
            </span>
          </div>

          <div className="flex items-start gap-2">
            {spec.verdict === 'standard' ? (
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
            )}
            <h4 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
              {spec.title}
            </h4>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[#4A5950] dark:text-[#98ADA2]">
            {spec.summary}
          </p>

          <ul className="space-y-2 text-xs text-[#14231B] dark:text-[#E6EFE9]">
            {spec.rules.map((r, idx) => (
              <li
                key={idx}
                className="p-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] leading-relaxed"
              >
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   3. RIGGING BLOCK VECTOR MECHANICS & KNOT QUICK-SHEET (FIG. 1.2)
   ============================================================================ */
const ARBORIST_KNOT_TABLE = [
  {
    name: "Blake's Hitch",
    category: 'Climbing Hitch (4-wrap)',
    use: 'Traditional closed/split-tail friction hitch on 16-strand line; always back up with figure-8 stopper.',
  },
  {
    name: 'Distel / Schwabisch / VT',
    category: 'Eye-to-Eye Friction Hitch',
    use: 'High-efficiency micro-pulley tending hitches (Valdotain Tresse = braid below wraps for SRS/MRS).',
  },
  {
    name: 'Bowline + Yosemite Tie-Off',
    category: 'Anchor / Termination Loop',
    use: 'Non-jamming loop under heavy load; requires stopper/Yosemite finish against cyclic slack shake-out.',
  },
  {
    name: 'Running Bowline',
    category: 'Choking Rigging Loop',
    use: 'Remote aloft choking tie-off around limbs; slides tight under load and unties easily on the ground.',
  },
  {
    name: 'Clove Hitch + 2 Half Hitches',
    category: 'Limb Sending / Mid-Tie',
    use: 'Secures tools or light rigging; midline clove alone can roll/slip without two half-hitch backups.',
  },
  {
    name: 'Cow Hitch vs. Timber Hitch',
    category: 'Basal / Dead-Eye Sling Anchor',
    use: 'Cow hitch (girth hitch with half-hitch tuck) or 5+ wrap Timber hitch secures Port-a-Wrap / block slings.',
  },
  {
    name: 'Alpine Butterfly',
    category: 'Midline Isolation Loop',
    use: 'True bidirectional midline loop; isolates damaged rope sections or creates midline rigging clip-in.',
  },
]

export const RiggingForcesDiagram: React.FC = () => {
  // redirectAngle: 180° = full overhead turnaround (parallel downward legs -> 2.00x W)
  // 0° = straight pass-through with zero deflection (0.00x W on redirect pulley)
  const [redirectAngle, setRedirectAngle] = useState<number>(180)
  const [loadLb, setLoadLb] = useState<number>(500)
  const [showKnots, setShowKnots] = useState<boolean>(false)

  const multiplier = 2 * Math.cos(((180 - redirectAngle) / 2) * (Math.PI / 180))
  const includedRopeAngle = 180 - redirectAngle
  const anchorForceLb = Math.round(loadLb * multiplier)
  const requiredMbs5to1 = anchorForceLb * 5

  // Geometry for interactive pulley SVG:
  // Block center at (225, 76). Load leg hangs straight down at 90 deg (to 225, 198).
  // Control/Lead leg exits at angle = 90 + includedRopeAngle deg from positive X?
  // When redirectAngle = 180 (included = 0), control leg also goes straight down (parallel) to basal bollard!
  // Let's offset parallel legs slightly by 14px over the sheave radius so both legs are distinct.
  const sheaveCx = 225
  const sheaveCy = 78
  const sheaveR = 16
  // Load leg fixed vertical downward on right side of sheave
  const loadX = sheaveCx + sheaveR
  // Control leg exits at includedRopeAngle counterclockwise/leftward from vertical downward (PI/2 + rad)
  const incRad = (includedRopeAngle * Math.PI) / 180
  const ctrlAngle = Math.PI / 2 + incRad
  const ctrlStartX = sheaveCx - Math.cos(incRad) * sheaveR
  const ctrlStartY = sheaveCy + Math.sin(incRad) * sheaveR
  const ctrlEndX = ctrlStartX + Math.cos(ctrlAngle) * 116
  const ctrlEndY = ctrlStartY + Math.sin(ctrlAngle) * 116

  // Resultant vector bisects the two legs: angle = PI/2 + incRad / 2
  const resAngle = Math.PI / 2 + incRad / 2
  const resLen = 22 + multiplier * 28
  const resEndX = sheaveCx + Math.cos(resAngle) * resLen
  const resEndY = sheaveCy + Math.sin(resAngle) * resLen

  return (
    <div className="rounded-xl border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FFFFFF] dark:bg-[#121D17] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#D8D5CA] dark:border-[#1F3329]">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            FIG. 1.2 · ARBORIST RIGGING VECTOR MECHANICS &amp; ANSI Z133 WLL
          </div>
          <h3 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
            Overhead Block Redirect Force Multiplier &amp; Friction Hitches
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowKnots((s) => !s)}
          className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] bg-[#F4F2EC] dark:bg-[#0C1310] text-xs font-bold text-[#163828] dark:text-[#86EFAC] cursor-pointer"
        >
          {showKnots ? 'Hide Knot & Hitch Table' : 'Show Knot & Hitch Quick-Sheet'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Interactive Vector SVG */}
        <div className="lg:col-span-7 flex justify-center bg-[#FAF9F5] dark:bg-[#090F0C] rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] p-3">
          <svg
            viewBox="0 0 420 258"
            className="w-full max-w-[420px] h-auto select-none"
            role="img"
            aria-label={`Rigging block vector diagram at ${redirectAngle} degree redirect showing ${multiplier.toFixed(2)}x anchor force`}
          >
            {/* Ground Line */}
            <line x1="16" y1="236" x2="404" y2="236" stroke="#8C8577" strokeWidth="2" />

            {/* Tree Stem & Overhead Rigging Limb */}
            <path
              d="M 118 236 L 122 22 L 154 22 L 154 52 L 244 42 L 246 58 L 156 72 L 160 236 Z"
              fill="#6D4C33"
              stroke="#3A2516"
              strokeWidth="2.5"
            />
            {/* Basal Port-a-Wrap / Bollard */}
            <rect x="148" y="188" width="22" height="24" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <text x="98" y="203" textAnchor="end" fill="#4A5950" fontSize="9" fontWeight="700">
              Basal Bollard
            </text>

            {/* Dead-Eye Sling + Arborist Block */}
            <line x1="225" y1="48" x2="225" y2="62" stroke="#B45309" strokeWidth="4" />
            <circle cx={sheaveCx} cy={sheaveCy} r={sheaveR} fill="#E2E8F0" stroke="#1E293B" strokeWidth="3" />
            <circle cx={sheaveCx} cy={sheaveCy} r="4.5" fill="#1E293B" />

            {/* Load Line (Vertical Right Leg = Tension W) */}
            <line
              x1={loadX}
              y1={sheaveCy}
              x2={loadX}
              y2="184"
              stroke="#163828"
              strokeWidth="3"
            />
            {/* Rigged Log Load W */}
            <g transform={`translate(${loadX - 24}, 184)`}>
              <rect x="0" y="0" width="48" height="30" rx="4" fill="#8B5E34" stroke="#3E2817" strokeWidth="2" />
              <text x="24" y="18" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700" fontFamily="monospace">
                {loadLb} lb
              </text>
            </g>
            <text x={loadX + 30} y="142" fill="#163828" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              Load = 1.0W
            </text>

            {/* Control / Lead Line (Tension = W ignoring friction) */}
            <line
              x1={ctrlStartX}
              y1={ctrlStartY}
              x2={ctrlEndX}
              y2={ctrlEndY}
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 3"
            />
            <text
              x={Math.max(20, ctrlEndX - 10)}
              y={Math.max(24, Math.min(226, ctrlEndY + 14))}
              fill="#1D4ED8"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              Lead Tension = 1.0W
            </text>

            {/* Anchor Reaction Resultant Vector R */}
            {multiplier > 0.05 && (
              <g>
                <line
                  x1={sheaveCx}
                  y1={sheaveCy}
                  x2={resEndX}
                  y2={resEndY}
                  stroke="#B91C1C"
                  strokeWidth="4"
                />
                <circle cx={resEndX} cy={resEndY} r="4.5" fill="#B91C1C" />
              </g>
            )}

            {/* Vector Formula Callout Plate */}
            <rect x="256" y="16" width="152" height="66" rx="6" fill="#163828" />
            <text x="332" y="34" textAnchor="middle" fill="#A7C4B5" fontSize="8.5" fontWeight="700" fontFamily="monospace">
              ANCHOR REACTION FORCE
            </text>
            <text x="332" y="54" textAnchor="middle" fill="#FCD34D" fontSize="15" fontWeight="700" fontFamily="monospace">
              {multiplier.toFixed(2)}× W = {anchorForceLb.toLocaleString()} lb
            </text>
            <text x="332" y="71" textAnchor="middle" fill="#E6EFE9" fontSize="8.5" fontFamily="monospace">
              Redirect {redirectAngle}° · Leg ∠ {includedRopeAngle}°
            </text>

            <text x="290" y="250" textAnchor="middle" fill="#4A5950" fontSize="8.5" fontFamily="monospace">
              Sheave Bend Ratio ≥ 4:1 · Design Factor ≥ 5:1
            </text>
          </svg>
        </div>

        {/* Interactive Rigging Sliders & Spec Readout */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <label htmlFor="redirect-angle-slider">
                  Rope Redirect / Turnaround Angle
                </label>
                <span className="font-mono-code tabular-nums text-[#B45309] dark:text-[#FCD34D]">
                  {redirectAngle}° redirect ({includedRopeAngle}° between legs)
                </span>
              </div>
              <input
                id="redirect-angle-slider"
                type="range"
                min={0}
                max={180}
                step={5}
                value={redirectAngle}
                onChange={(e) => setRedirectAngle(Number(e.target.value))}
                className="w-full accent-[#163828]"
              />
              <div className="flex justify-between text-[10px] font-mono-code text-[#4A5950] dark:text-[#98ADA2] mt-1">
                <span>0° (0.00×)</span>
                <span>60° (1.00×)</span>
                <span>90° (1.41×)</span>
                <span>120° (1.73×)</span>
                <span>180° (2.00×)</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold mb-1.5">Piece Weight (Static Load W)</span>
              <div className="grid grid-cols-4 gap-1.5">
                {[250, 500, 750, 1000].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setLoadLb(w)}
                    className={`min-h-[36px] rounded-lg text-xs font-mono-code tabular-nums font-bold border cursor-pointer ${
                      loadLb === w
                        ? 'bg-[#163828] text-white border-[#163828]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                    }`}
                  >
                    {w} lb
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
              <div className="text-[10px] font-mono-code uppercase text-[#4A5950] dark:text-[#98ADA2]">
                Resultant Multiplier
              </div>
              <div className="font-mono-code tabular-nums text-lg font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                {multiplier.toFixed(2)}× W
              </div>
              <div className="text-[10px] font-mono-code text-[#4A5950] dark:text-[#98ADA2]">
                2·cos((180−{redirectAngle})/2)
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
              <div className="text-[10px] font-mono-code uppercase text-[#4A5950] dark:text-[#98ADA2]">
                Min Block MBS (5:1 DF)
              </div>
              <div className="font-mono-code tabular-nums text-lg font-bold text-[#163828] dark:text-[#86EFAC]">
                {requiredMbs5to1.toLocaleString()} lb
              </div>
              <div className="text-[10px] font-mono-code text-[#4A5950] dark:text-[#98ADA2]">
                WLL = MBS ÷ 5
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#4A5950] dark:text-[#98ADA2]">
            <strong className="text-[#14231B] dark:text-[#E6EFE9]">Exam Trap:</strong> Putting the friction device at the base (Port-a-Wrap) instead of natural-crotch lowering adds lead-line tension equal to W, <strong>doubling</strong> tie-in anchor load to <span className="font-mono-code">2W</span> at a 180° turnaround!
          </p>
        </div>
      </div>

      {/* Collapsible Arborist Hitch & Knot Quick-Reference Table */}
      {showKnots && (
        <div className="overflow-x-auto pt-2 border-t border-[#D8D5CA] dark:border-[#1F3329]">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-[#F4F2EC] dark:bg-[#0C1310] text-left">
                <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
                  Knot / Friction Hitch
                </th>
                <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
                  Classification
                </th>
                <th className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
                  Primary ISA Exam &amp; Field Application
                </th>
              </tr>
            </thead>
            <tbody>
              {ARBORIST_KNOT_TABLE.map((k) => (
                <tr key={k.name}>
                  <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-bold whitespace-nowrap">
                    {k.name}
                  </td>
                  <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] font-mono-code text-[#B45309] dark:text-[#FCD34D] whitespace-nowrap">
                    {k.category}
                  </td>
                  <td className="p-2.5 border border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]">
                    {k.use}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   4. SOIL HORIZON PROFILE (O-A-E-B-C-R vs URBAN) & pH LOCKUP (FIG. 9.1)
   ============================================================================ */
type HorizonId = 'O' | 'A' | 'E' | 'B' | 'C' | 'R'

const HORIZON_DATA: Record<
  HorizonId,
  {
    name: string
    depth: string
    color: string
    forestNote: string
    urbanImpact: string
  }
> = {
  O: {
    name: 'O Horizon — Organic Litter & Humus',
    depth: '0–2 in.',
    color: '#3B2818',
    forestNote:
      'Decomposing leaves, bark, mycorrhizal hyphae, and biological nutrient cycling buffer soil temperature and moisture.',
    urbanImpact:
      'Raked bare or replaced by turfgrass competition; restore with 2–4 in. organic woodchip mulch ring (clear of root flare!).',
  },
  A: {
    name: 'A Horizon — Biomantle Topsoil',
    depth: '2–12 in.',
    color: '#5B422C',
    forestNote:
      'Highest organic matter, macropore oxygen (≥ 10–15% O2), CEC, and 80%+ of non-woody fine absorbing roots.',
    urbanImpact:
      'Stripped during grading and compacted to ≥ 1.60 g/cm³ bulk density, crushing macropores and halting root respiration.',
  },
  E: {
    name: 'E Horizon — Zone of Eluviation (Leaching)',
    depth: '12–18 in.',
    color: '#A5957D',
    forestNote:
      'Pale mineral horizon in mature forest soils where clay, iron, and aluminum oxides leach downward (eluviate = EXIT).',
    urbanImpact:
      'Completely absent in disturbed urban fill; sharp gravel-over-clay interfaces create hypoxic perched water tables.',
  },
  B: {
    name: 'B Horizon — Subsoil (Zone of Illuviation)',
    depth: '18–36 in.',
    color: '#8F5B38',
    forestNote:
      'Accumulates leached clays, silicate minerals, and iron/aluminum oxides (illuviate = IN); anchors deeper oblique sinker roots.',
    urbanImpact:
      'Often exposed at surface after cut-grading; dense Piedmont red clay restricts percolation and deep root penetration.',
  },
  C: {
    name: 'C Horizon — Weathered Parent Material',
    depth: '36–60 in.',
    color: '#8D8475',
    forestNote:
      'Unconsolidated weathered saprolite/regolith with minimal biological activity, setting baseline mineral pH and texture.',
    urbanImpact:
      'In urban pockets, replaced by alkaline concrete rubble (CaCO3 leaching raises pH > 7.5, locking up Fe and Mn).',
  },
  R: {
    name: 'R Horizon — Unweathered Bedrock',
    depth: '60+ in.',
    color: '#4B5563',
    forestNote: 'Consolidated granite, limestone, or sandstone bedrock base.',
    urbanImpact: 'Subgrade pavement base or underground utility concrete vaults.',
  },
}

function getNutrientAvailability(ph: number): {
  symbol: string
  label: string
  mobility: 'Mobile' | 'Immobile'
  pct: number
  lockupNote?: string
}[] {
  const clamp = (v: number) => Math.max(12, Math.min(100, Math.round(v)))
  return [
    {
      symbol: 'N',
      label: 'Nitrogen (Older-leaf chlorosis)',
      mobility: 'Mobile',
      pct: clamp(100 - Math.pow(Math.max(0, 6.0 - ph) * 20, 1.2) - Math.max(0, ph - 7.8) * 28),
    },
    {
      symbol: 'P',
      label: 'Phosphorus (Dual acid/alkaline tie-up)',
      mobility: 'Mobile',
      pct: clamp(100 - Math.abs(ph - 6.5) * 42),
    },
    {
      symbol: 'K',
      label: 'Potassium & Mg (Older-leaf margin/chlorosis)',
      mobility: 'Mobile',
      pct: clamp(ph < 6.0 ? 45 + (ph - 4.5) * 36 : 96),
    },
    {
      symbol: 'Fe',
      label: 'Iron — Young-Leaf Interveinal Chlorosis',
      mobility: 'Immobile',
      pct: clamp(ph <= 6.2 ? 98 : 98 - (ph - 6.2) * 46),
      lockupNote: ph > 7.2 ? 'LOCKED UP (>7.2)' : undefined,
    },
    {
      symbol: 'Mn',
      label: 'Manganese — Young-Leaf Chlorosis (Red Maple)',
      mobility: 'Immobile',
      pct: clamp(ph <= 6.3 ? 96 : 96 - (ph - 6.3) * 45),
      lockupNote: ph > 7.2 ? 'LOCKED UP (>7.2)' : undefined,
    },
  ]
}

export const SoilProfileDiagram: React.FC = () => {
  const [selectedHorizon, setSelectedHorizon] = useState<HorizonId>('A')
  const [profileMode, setProfileMode] = useState<'compare' | 'urban'>('compare')
  const [ph, setPh] = useState<number>(7.6)

  const hInfo = HORIZON_DATA[selectedHorizon]
  const nutrients = getNutrientAvailability(ph)
  const alkalineLockup = ph > 7.2

  return (
    <div className="rounded-xl border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FFFFFF] dark:bg-[#121D17] p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#D8D5CA] dark:border-[#1F3329]">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            FIG. 9.1 · PEDOLOGY HORIZONS &amp; pH NUTRIENT AVAILABILITY
          </div>
          <h3 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
            O–A–E–B–C–R Forest vs. Urban Soil Profile &amp; Fe/Mn Alkaline Lockup
          </h3>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setProfileMode('compare')}
            className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
              profileMode === 'compare'
                ? 'bg-[#163828] text-white border-[#163828]'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            Forest vs. Urban Split
          </button>
          <button
            type="button"
            onClick={() => setProfileMode('urban')}
            className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
              profileMode === 'urban'
                ? 'bg-[#B45309] text-white border-[#B45309]'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            Perched Water Interface
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive O-A-E-B-C-R SVG Cross-Section */}
        <div className="lg:col-span-6 space-y-3">
          <div className="bg-[#FAF9F5] dark:bg-[#090F0C] rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] p-3">
            <svg
              viewBox="0 0 380 250"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Soil horizon cross section comparing intact O A E B C R forest profile against compacted urban fill"
            >
              {/* Column Headers */}
              <text x="102" y="15" textAnchor="middle" fill="#163828" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                NATURAL FOREST SOIL
              </text>
              <text x="278" y="15" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                {profileMode === 'urban' ? 'PERCHED WATER TABLE' : 'COMPACTED URBAN FILL'}
              </text>

              {/* Left Column: Intact O-A-E-B-C-R Forest Horizons */}
              {(
                [
                  { id: 'O' as HorizonId, y: 24, h: 18, label: 'O · Litter/Humus (0–2")' },
                  { id: 'A' as HorizonId, y: 42, h: 42, label: 'A · Topsoil / Fine Roots' },
                  { id: 'E' as HorizonId, y: 84, h: 28, label: 'E · Eluvial Leached' },
                  { id: 'B' as HorizonId, y: 112, h: 52, label: 'B · Illuvial Subsoil' },
                  { id: 'C' as HorizonId, y: 164, h: 42, label: 'C · Parent Regolith' },
                  { id: 'R' as HorizonId, y: 206, h: 32, label: 'R · Bedrock' },
                ] as const
              ).map((hz) => {
                const active = selectedHorizon === hz.id
                return (
                  <g
                    key={hz.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedHorizon(hz.id)}
                  >
                    <rect
                      x="18"
                      y={hz.y}
                      width="168"
                      height={hz.h}
                      fill={HORIZON_DATA[hz.id].color}
                      stroke={active ? '#F59E0B' : '#FAF9F5'}
                      strokeWidth={active ? 2.5 : 1}
                    />
                    <text
                      x="26"
                      y={hz.y + hz.h / 2 + 3.5}
                      fill="#FFF"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {hz.label}
                    </text>
                  </g>
                )
              })}
              {/* Dense Fine Root Network in Forest O/A Horizon */}
              <path
                d="M 150 24 Q 144 48 126 58 M 150 32 Q 162 56 174 68 M 146 44 Q 138 72 148 96"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="1.6"
              />

              {/* Right Column: Urban Disturbed Profile */}
              {/* Traffic Crust (No O/E, Compacted Fill) */}
              <rect x="196" y="24" width="166" height="22" fill="#64748B" />
              <text x="204" y="38" fill="#FFF" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                Compacted Crust (1.68 g/cm³)
              </text>

              <rect x="196" y="46" width="166" height="58" fill="#78716C" />
              {/* Concrete rubble inclusions */}
              <polygon points="214,62 232,58 228,74 210,72" fill="#CBD5E1" />
              <polygon points="312,72 334,68 330,86 308,82" fill="#CBD5E1" />
              <text x="204" y="96" fill="#FEF3C7" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                Alkaline Fill (CaCO₃ pH 7.8)
              </text>

              {profileMode === 'urban' ? (
                <>
                  {/* Perched Water Table above coarse gravel / clay interface */}
                  <rect x="196" y="104" width="166" height="24" fill="#0284C7" fillOpacity="0.85" />
                  <text x="279" y="119" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                    PERCHED WATER SATURATION
                  </text>
                  <rect x="196" y="128" width="166" height="40" fill="#A8A29E" />
                  <text x="279" y="151" textAnchor="middle" fill="#1E293B" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                    Coarse Gravel Layer (Trap!)
                  </text>
                </>
              ) : (
                <>
                  <rect x="196" y="104" width="166" height="64" fill="#7C4D30" />
                  <text x="204" y="138" fill="#FFF" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                    Cut/Graded Dense Clay Subsoil
                  </text>
                </>
              )}

              <rect x="196" y="168" width="166" height="70" fill="#4B5563" />
              <text x="204" y="206" fill="#E2E8F0" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                Subbase / Impervious Pan
              </text>
            </svg>
          </div>

          <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-1.5 text-xs">
            <div className="flex items-center justify-between font-bold">
              <span>{hInfo.name}</span>
              <span className="font-mono-code text-[#B45309] dark:text-[#FCD34D]">
                {hInfo.depth}
              </span>
            </div>
            <p className="text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
              <strong className="text-[#163828] dark:text-[#86EFAC]">Forest:</strong>{' '}
              {hInfo.forestNote}
            </p>
            <p className="text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
              <strong className="text-[#991B1B] dark:text-[#FCA5A5]">Urban Site:</strong>{' '}
              {hInfo.urbanImpact}
            </p>
          </div>
        </div>

        {/* Right: Interactive pH 4.5-8.5 Nutrient Availability & Fe/Mn Lockup */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="soil-ph-slider">Soil Reaction (pH 4.5 – 8.5)</label>
              <span
                className={`px-2 py-0.5 rounded-md font-mono-code tabular-nums ${
                  alkalineLockup
                    ? 'bg-[#991B1B] text-white'
                    : ph >= 6.0 && ph <= 6.8
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#B45309] text-white'
                }`}
              >
                pH {ph.toFixed(1)}{' '}
                {alkalineLockup
                  ? '· ALKALINE Fe/Mn LOCKUP'
                  : ph >= 6.0 && ph <= 6.8
                  ? '· OPTIMAL RANGE'
                  : '· STRONGLY ACIDIC'}
              </span>
            </div>
            <input
              id="soil-ph-slider"
              type="range"
              min={4.5}
              max={8.5}
              step={0.1}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full accent-[#163828]"
            />
            <div className="flex justify-between text-[10px] font-mono-code text-[#4A5950] dark:text-[#98ADA2]">
              <span>4.5 Acidic</span>
              <span>6.0–6.5 Ideal</span>
              <span>7.0 Neutral</span>
              <span>7.2+ Fe/Mn Lockup</span>
              <span>8.5 Alkaline</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {nutrients.map((n) => {
              const locked = Boolean(n.lockupNote)
              return (
                <div key={n.symbol} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">
                      <span className="font-mono-code font-bold mr-1.5">{n.symbol}</span>
                      {n.label}
                    </span>
                    <span className="font-mono-code tabular-nums text-[11px] font-bold">
                      {locked ? (
                        <span className="text-[#B91C1C] dark:text-[#FCA5A5]">
                          {n.lockupNote} ({n.pct}%)
                        </span>
                      ) : (
                        <span className="text-[#4A5950] dark:text-[#98ADA2]">
                          {n.mobility} · {n.pct}%
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-sm bg-[#ECE9DF] dark:bg-[#090F0C] border border-[#D8D5CA] dark:border-[#1F3329] overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        locked || n.pct < 45
                          ? 'bg-[#B91C1C]'
                          : n.pct < 70
                          ? 'bg-[#B45309]'
                          : 'bg-[#15803D]'
                      }`}
                      style={{ width: `${n.pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="p-3 rounded-lg border border-[#B45309]/40 bg-[#F4F2EC] dark:bg-[#0C1310] text-xs leading-relaxed">
            <strong className="text-[#B45309] dark:text-[#FCD34D]">
              Diagnostic Mobility Rule:
            </strong>{' '}
            Above <strong>pH 7.2</strong>, Iron (Fe) and Manganese (Mn) precipitate into insoluble oxides. Because Fe &amp; Mn are <strong>phloem-immobile</strong>, interveinal chlorosis appears on <strong>YOUNGEST outer leaves first</strong> (Pin Oak, Willow Oak, Red Maple). Above pH 7.2, specify <strong>Fe-EDDHA</strong> chelate (EDTA breaks down above pH 6.5) or elemental sulfur to acidify soil.
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   5. HIGH-CONTRAST ISA TRAQ MATRIX 1 & MATRIX 2 EVALUATOR (FIG. 4.1)
   ============================================================================ */
type FailureLevel = 'Imminent' | 'Probable' | 'Possible' | 'Improbable'
type ImpactLevel = 'Very Low' | 'Low' | 'Medium' | 'High'
type CombinedLikelihood = 'Unlikely' | 'Somewhat Likely' | 'Likely' | 'Very Likely'
type ConsequenceLevel = 'Negligible' | 'Minor' | 'Significant' | 'Severe'
type RiskRating = 'Low' | 'Moderate' | 'High' | 'Extreme'

const FAILURE_LEVELS: FailureLevel[] = ['Imminent', 'Probable', 'Possible', 'Improbable']
const IMPACT_LEVELS: ImpactLevel[] = ['Very Low', 'Low', 'Medium', 'High']
const COMBINED_LEVELS: CombinedLikelihood[] = [
  'Very Likely',
  'Likely',
  'Somewhat Likely',
  'Unlikely',
]
const CONSEQUENCE_LEVELS: ConsequenceLevel[] = [
  'Negligible',
  'Minor',
  'Significant',
  'Severe',
]

const MATRIX_1: Record<FailureLevel, Record<ImpactLevel, CombinedLikelihood>> = {
  Imminent: {
    'Very Low': 'Unlikely',
    Low: 'Somewhat Likely',
    Medium: 'Likely',
    High: 'Very Likely',
  },
  Probable: {
    'Very Low': 'Unlikely',
    Low: 'Unlikely',
    Medium: 'Somewhat Likely',
    High: 'Likely',
  },
  Possible: {
    'Very Low': 'Unlikely',
    Low: 'Unlikely',
    Medium: 'Unlikely',
    High: 'Somewhat Likely',
  },
  Improbable: {
    'Very Low': 'Unlikely',
    Low: 'Unlikely',
    Medium: 'Unlikely',
    High: 'Unlikely',
  },
}

const MATRIX_2: Record<CombinedLikelihood, Record<ConsequenceLevel, RiskRating>> = {
  'Very Likely': {
    Negligible: 'Low',
    Minor: 'Moderate',
    Significant: 'High',
    Severe: 'Extreme',
  },
  Likely: {
    Negligible: 'Low',
    Minor: 'Moderate',
    Significant: 'High',
    Severe: 'High',
  },
  'Somewhat Likely': {
    Negligible: 'Low',
    Minor: 'Low',
    Significant: 'Moderate',
    Severe: 'Moderate',
  },
  Unlikely: {
    Negligible: 'Low',
    Minor: 'Low',
    Significant: 'Low',
    Severe: 'Low',
  },
}

const RISK_BADGE: Record<RiskRating, string> = {
  Low: 'bg-[#15803D] text-white border-[#166534]',
  Moderate: 'bg-[#B45309] text-white border-[#92400E]',
  High: 'bg-[#C2410C] text-white border-[#9A3412]',
  Extreme: 'bg-[#991B1B] text-white border-[#7F1D1D]',
}

export const TraqMatrixInteractive: React.FC = () => {
  const [failure, setFailure] = useState<FailureLevel>('Probable')
  const [impact, setImpact] = useState<ImpactLevel>('Medium')
  const [consequence, setConsequence] = useState<ConsequenceLevel>('Significant')

  const combined = MATRIX_1[failure][impact]
  const finalRisk = MATRIX_2[combined][consequence]

  return (
    <div className="rounded-xl border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FFFFFF] dark:bg-[#121D17] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#D8D5CA] dark:border-[#1F3329]">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            FIG. 4.1 · ISA TRAQ QUALITATIVE MATRICES (ANSI A300 CLAUSE 13)
          </div>
          <h3 className="font-display text-lg font-bold text-[#14231B] dark:text-[#E6EFE9]">
            Matrix 1 &amp; Matrix 2 Risk Evaluator
          </h3>
        </div>
        <div
          className={`px-3.5 py-2 rounded-lg border font-mono-code font-bold text-xs flex items-center gap-2 ${RISK_BADGE[finalRisk]}`}
        >
          <ShieldAlert className="w-4 h-4" />
          RATING: {finalRisk.toUpperCase()}
        </div>
      </div>

      {/* Factor Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
          <div className="text-[11px] font-mono-code font-bold uppercase text-[#4A5950] dark:text-[#98ADA2] mb-2">
            1. Likelihood of Failure
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {FAILURE_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                aria-pressed={failure === lv}
                onClick={() => setFailure(lv)}
                className={`min-h-[36px] px-2 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition ${
                  failure === lv
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#FFFFFF] dark:bg-[#121D17] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
          <div className="text-[11px] font-mono-code font-bold uppercase text-[#4A5950] dark:text-[#98ADA2] mb-2">
            2. Likelihood of Impact
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {IMPACT_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                aria-pressed={impact === lv}
                onClick={() => setImpact(lv)}
                className={`min-h-[36px] px-2 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition ${
                  impact === lv
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#FFFFFF] dark:bg-[#121D17] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
          <div className="text-[11px] font-mono-code font-bold uppercase text-[#4A5950] dark:text-[#98ADA2] mb-2">
            3. Consequences of Failure
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CONSEQUENCE_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                aria-pressed={consequence === lv}
                onClick={() => setConsequence(lv)}
                className={`min-h-[36px] px-2 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition ${
                  consequence === lv
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-[#FFFFFF] dark:bg-[#121D17] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Matrix 1 & Matrix 2 Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="overflow-x-auto">
          <div className="text-[11px] font-mono-code font-bold uppercase text-[#4A5950] dark:text-[#98ADA2] mb-1.5">
            Matrix 1: {failure} × {impact} →{' '}
            <span className="text-[#163828] dark:text-[#86EFAC]">{combined}</span>
          </div>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-[#F4F2EC] dark:bg-[#0C1310]">
                <th className="p-2 text-left border border-[#D8D5CA] dark:border-[#1F3329]">
                  Failure \ Impact
                </th>
                {IMPACT_LEVELS.map((imp) => (
                  <th
                    key={imp}
                    className="p-2 text-center border border-[#D8D5CA] dark:border-[#1F3329]"
                  >
                    {imp}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FAILURE_LEVELS.map((f) => (
                <tr key={f}>
                  <td className="p-2 font-bold border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FAF9F5] dark:bg-[#090F0C]">
                    {f}
                  </td>
                  {IMPACT_LEVELS.map((imp) => {
                    const active = f === failure && imp === impact
                    return (
                      <td
                        key={imp}
                        onClick={() => {
                          setFailure(f)
                          setImpact(imp)
                        }}
                        className={`p-2 text-center border border-[#D8D5CA] dark:border-[#1F3329] cursor-pointer transition ${
                          active
                            ? 'bg-[#163828] text-white font-bold'
                            : 'hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
                        }`}
                      >
                        {MATRIX_1[f][imp]}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto">
          <div className="text-[11px] font-mono-code font-bold uppercase text-[#4A5950] dark:text-[#98ADA2] mb-1.5">
            Matrix 2: {combined} × {consequence} →{' '}
            <span className="text-[#B45309] dark:text-[#FCD34D]">{finalRisk}</span>
          </div>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-[#F4F2EC] dark:bg-[#0C1310]">
                <th className="p-2 text-left border border-[#D8D5CA] dark:border-[#1F3329]">
                  Combined \ Conseq.
                </th>
                {CONSEQUENCE_LEVELS.map((c) => (
                  <th
                    key={c}
                    className="p-2 text-center border border-[#D8D5CA] dark:border-[#1F3329]"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMBINED_LEVELS.map((comb) => (
                <tr key={comb}>
                  <td
                    className={`p-2 font-bold border border-[#D8D5CA] dark:border-[#1F3329] ${
                      comb === combined
                        ? 'bg-[#163828]/10 dark:bg-[#1F3329] text-[#163828] dark:text-[#86EFAC]'
                        : 'bg-[#FAF9F5] dark:bg-[#090F0C]'
                    }`}
                  >
                    {comb}
                  </td>
                  {CONSEQUENCE_LEVELS.map((c) => {
                    const val = MATRIX_2[comb][c]
                    const active = comb === combined && c === consequence
                    return (
                      <td
                        key={c}
                        onClick={() => setConsequence(c)}
                        className={`p-2 text-center border border-[#D8D5CA] dark:border-[#1F3329] cursor-pointer transition ${
                          active
                            ? `${RISK_BADGE[val]} font-bold`
                            : 'hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
                        }`}
                      >
                        {val}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
