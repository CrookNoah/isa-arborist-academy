import React, { useState } from 'react'
import { Info, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react'

/* =========================================================
   1. INTERACTIVE TREE TRUNK & CODIT WALLS 1-4 EXPLORER
   ========================================================= */
type CoditKey = 'wall1' | 'wall2' | 'wall3' | 'wall4' | 'cambium' | 'phloem' | 'xylem'

const CODIT_INFO: Record<
  CoditKey,
  { title: string; badge: string; strength?: string; detail: string; examTip: string }
> = {
  wall1: {
    title: 'CODIT Wall 1 — Vertical Plugging',
    badge: 'Reaction Zone (Pre-existing)',
    strength: 'Weakest Wall',
    detail:
      'Plugs vertical xylem vessels and tracheids above and below the wound using tyloses, gums, and resins to resist vertical spread of decay.',
    examTip: 'Because Wall 1 is the weakest wall, decay columns elongate fastest UP and DOWN the trunk.',
  },
  wall2: {
    title: 'CODIT Wall 2 — Annual Growth Rings',
    badge: 'Reaction Zone (Pre-existing)',
    strength: 'Moderately Weak',
    detail:
      'Dense, thick-walled latewood cells at the end of each annual growth ring resist INWARD (radial) spread of decay toward the center of the trunk.',
    examTip: 'Wall 2 is continuous around the trunk except where penetrated by radial ray cells.',
  },
  wall3: {
    title: 'CODIT Wall 3 — Wood Rays',
    badge: 'Reaction Zone (Pre-existing)',
    strength: 'Strongest Pre-Existing Wall',
    detail:
      'Living sheets of radial ray parenchyma cells chemically inhibit LATERAL (tangential) spread of decay around the circumference of the stem.',
    examTip: 'Rays serve double duty: radial starch storage/transport AND CODIT Wall 3 defense!',
  },
  wall4: {
    title: 'CODIT Wall 4 — The Barrier Zone',
    badge: 'New Growth (Post-Wounding)',
    strength: 'Strongest Overall Wall',
    detail:
      'Chemically and anatomically distinct new tissue formed by the vascular cambium AFTER wounding. Walls off decay from entering new outer sapwood.',
    examTip: 'Wall 4 is structurally weak against mechanical shear—can lead to internal ring shakes—but biologically the strongest decay barrier.',
  },
  cambium: {
    title: 'Vascular Cambium (Meristem)',
    badge: 'Secondary Growth Layer',
    detail:
      'Microscopic ring of dividing cells producing new XYLEM (wood) to the INSIDE and new PHLOEM (inner bark) to the OUTSIDE each season.',
    examTip: 'Monocots (palms) have NO vascular cambium—so they cannot form annual rings or CODIT Wall 4.',
  },
  phloem: {
    title: 'Phloem (Inner Bark)',
    badge: 'Symplast • Downward Flow',
    detail:
      'Thin living sheath just outside the cambium that transports photosynthates (sugars) from leaves downward to roots and growing sinks.',
    examTip: 'Complete girdling through the phloem starves the roots while water still moves upward temporarily through xylem.',
  },
  xylem: {
    title: 'Xylem (Sapwood & Heartwood)',
    badge: 'Apoplast • Upward Water',
    detail:
      'Conducts water and dissolved minerals upward from roots via vessels (hardwoods) or tracheids (conifers). Outer sapwood conducts; inner heartwood provides structural support and decay-resistant extractives.',
    examTip: 'Remember: "Xylem goes HI-lem (inside, water up); Phloem flows DOWN (outside, food down)."',
  },
}

export const CoditTrunkDiagram: React.FC = () => {
  const [selected, setSelected] = useState<CoditKey>('wall4')
  const info = CODIT_INFO[selected]

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-800/60 bg-white dark:bg-[#13201A] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Interactive Anatomy &amp; Defense Explorer
          </span>
          <h4 className="font-display text-lg font-semibold text-[#14231B] dark:text-emerald-50">
            Tree Cross-Section &amp; CODIT Walls 1–4
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['wall1', 'Wall 1'],
              ['wall2', 'Wall 2'],
              ['wall3', 'Wall 3'],
              ['wall4', 'Wall 4'],
              ['cambium', 'Cambium'],
              ['phloem', 'Phloem'],
              ['xylem', 'Xylem'],
            ] as [CoditKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selected === key
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 340 280"
            className="w-full max-w-[340px] h-auto select-none"
            role="img"
            aria-label="Interactive tree cross section showing bark, phloem, cambium, xylem, rays, and CODIT walls"
          >
            {/* Outer Bark */}
            <circle cx="170" cy="140" r="118" fill="#4A3525" stroke="#2D1E14" strokeWidth="4" />
            {/* Phloem */}
            <circle
              cx="170"
              cy="140"
              r="108"
              fill={selected === 'phloem' ? '#F59E0B' : '#9C6B3F'}
              className="cursor-pointer transition-colors"
              onClick={() => setSelected('phloem')}
            />
            {/* Vascular Cambium */}
            <circle
              cx="170"
              cy="140"
              r="100"
              fill="none"
              stroke={selected === 'cambium' ? '#10B981' : '#84CC16'}
              strokeWidth={selected === 'cambium' ? 6 : 3.5}
              className="cursor-pointer transition-all"
              onClick={() => setSelected('cambium')}
            />
            {/* Outer New Sapwood (post-wound) */}
            <circle
              cx="170"
              cy="140"
              r="96"
              fill={selected === 'xylem' ? '#FDE68A' : '#EFE2C6'}
              className="cursor-pointer transition-colors"
              onClick={() => setSelected('xylem')}
            />
            {/* Wall 4 Barrier Zone Arc */}
            <path
              d="M 170 54 A 86 86 0 0 1 256 140"
              fill="none"
              stroke={selected === 'wall4' ? '#DC2626' : '#B91C1C'}
              strokeWidth={selected === 'wall4' ? 7 : 4}
              strokeDasharray={selected === 'wall4' ? 'none' : '5 3'}
              className="cursor-pointer"
              onClick={() => setSelected('wall4')}
            />
            {/* Growth Rings (Wall 2) */}
            {[74, 58, 42].map((r) => (
              <circle
                key={r}
                cx="170"
                cy="140"
                r={r}
                fill="none"
                stroke={selected === 'wall2' ? '#2563EB' : '#C5A77B'}
                strokeWidth={selected === 'wall2' ? 3 : 1.5}
                className="cursor-pointer"
                onClick={() => setSelected('wall2')}
              />
            ))}
            {/* Heartwood */}
            <circle cx="170" cy="140" r="34" fill="#9A6B43" opacity="0.85" />
            {/* Radial Rays (Wall 3) */}
            {[0, 35, 70, 110, 150, 200, 250, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180
              const x2 = 170 + Math.cos(rad) * 95
              const y2 = 140 + Math.sin(rad) * 95
              return (
                <line
                  key={deg}
                  x1="170"
                  y1="140"
                  x2={x2}
                  y2={y2}
                  stroke={selected === 'wall3' ? '#7C3AED' : '#B8956A'}
                  strokeWidth={selected === 'wall3' ? 3 : 1.2}
                  className="cursor-pointer"
                  onClick={() => setSelected('wall3')}
                />
              )
            })}
            {/* Decay Pocket confined by Walls 2, 3, 4 */}
            <path
              d="M 192 78 A 66 66 0 0 1 236 122 L 214 128 A 45 45 0 0 0 185 98 Z"
              fill={selected === 'wall1' ? '#EA580C' : '#573620'}
              stroke="#2D1A0E"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setSelected('wall1')}
            />
            {/* Wound notch on outer bark */}
            <path
              d="M 235 66 L 246 56 L 266 78 L 254 88 Z"
              fill="#F6F5F0"
              className="dark:fill-[#13201A]"
            />
            {/* Callout Badges */}
            <g className="cursor-pointer" onClick={() => setSelected('wall4')}>
              <rect x="234" y="24" width="90" height="22" rx="6" fill="#DC2626" />
              <text x="279" y="39" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
                Wall 4 (Barrier)
              </text>
            </g>
            <g className="cursor-pointer" onClick={() => setSelected('wall1')}>
              <rect x="242" y="102" width="90" height="22" rx="6" fill="#EA580C" />
              <text x="287" y="117" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
                Wall 1 (Vertical)
              </text>
            </g>
            <g className="cursor-pointer" onClick={() => setSelected('wall3')}>
              <rect x="12" y="218" width="84" height="22" rx="6" fill="#7C3AED" />
              <text x="54" y="233" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
                Wall 3 (Rays)
              </text>
            </g>
            <g className="cursor-pointer" onClick={() => setSelected('wall2')}>
              <rect x="12" y="42" width="86" height="22" rx="6" fill="#2563EB" />
              <text x="55" y="57" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
                Wall 2 (Rings)
              </text>
            </g>
            <text x="170" y="144" textAnchor="middle" fill="#FFF7ED" fontSize="10" fontWeight="700">
              Heartwood
            </text>
            <text x="170" y="272" textAnchor="middle" fill="#64748B" fontSize="10">
              Click any ring, ray, or badge to inspect its exam role
            </text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
              {info.badge}
            </span>
            {info.strength && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200">
                {info.strength}
              </span>
            )}
          </div>
          <h5 className="font-display text-xl font-bold text-[#14231B] dark:text-white">
            {info.title}
          </h5>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {info.detail}
          </p>
          <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 p-3 flex gap-2.5">
            <Info className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-200">
              <span className="font-bold">ISA Exam Cue:</span> {info.examTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   2. INTERACTIVE PRUNING CUT ANATOMY & 3-CUT VISUALIZER
   ========================================================= */
type CutMode = 'proper' | 'flush' | 'stub' | 'threecut'

const CUT_DETAILS: Record<
  CutMode,
  { title: string; verdict: 'good' | 'bad'; summary: string; points: string[] }
> = {
  proper: {
    title: 'Proper Target Cut (Outside BBR & Branch Collar)',
    verdict: 'good',
    summary:
      'Preserves the swollen branch collar and chemical Branch Protection Zone (BPZ), allowing a tight concentric donut of woundwood to seal cleanly.',
    points: [
      'Begins just outside the Branch Bark Ridge (BBR) at the top.',
      'Angles slightly outward along the outer edge of the Branch Collar.',
      'Minimizes exposed heartwood while avoiding stem tissue injury.',
    ],
  },
  flush: {
    title: 'Flush Cut (Severe ANSI A300 Violation)',
    verdict: 'bad',
    summary:
      'Slices straight into trunk xylem and removes the Branch Protection Zone, causing oversized wounds and rapid internal trunk decay.',
    points: [
      'Destroys the collar’s natural chemical barrier.',
      'Creates a vertical wound much larger than the limb diameter.',
      'Produces uneven "horseshoe" woundwood with decay entering the main stem.',
    ],
  },
  stub: {
    title: 'Stub Cut (Improper — Leaves Dead Target Wood)',
    verdict: 'bad',
    summary:
      'Leaves excessive protruding wood beyond the collar that dies back, prevents woundwood from sealing over, and serves as a fungal entry highway.',
    points: [
      'Woundwood cannot grow out across a long dead stub.',
      'Decaying stub eventually allows fungi to bypass the collar into the trunk.',
      'Encourages messy weak epicormic sprouts on live stubs.',
    ],
  },
  threecut: {
    title: 'The 3-Cut Method (Heavy Limb Removal)',
    verdict: 'good',
    summary:
      'Prevents heavy limbs from peeling long strips of living bark down the trunk during removal.',
    points: [
      'Cut 1 (Undercut): 1–2 ft out from trunk, 1/4–1/3 through underside to halt bark tearing.',
      'Cut 2 (Top Relief Cut): Slightly farther out than Cut 1 to cleanly drop the limb’s weight.',
      'Cut 3 (Final Finish Cut): Light, controlled cut just outside the BBR and Branch Collar.',
    ],
  },
}

export const PruningCutDiagram: React.FC = () => {
  const [mode, setMode] = useState<CutMode>('proper')
  const cur = CUT_DETAILS[mode]

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-800/60 bg-white dark:bg-[#13201A] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            ANSI A300 Clause 5 Visual Trainer
          </span>
          <h4 className="font-display text-lg font-semibold text-[#14231B] dark:text-emerald-50">
            Branch Collar Anatomy &amp; Cut Comparison
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['proper', 'Proper Cut'],
              ['threecut', '3-Cut Method'],
              ['flush', 'Flush Cut (Bad)'],
              ['stub', 'Stub Cut (Bad)'],
            ] as [CutMode, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setMode(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                mode === k
                  ? k === 'flush' || k === 'stub'
                    ? 'bg-rose-700 text-white'
                    : 'bg-[#1B4332] text-white'
                  : 'bg-slate-100 dark:bg-emerald-950/60 text-slate-700 dark:text-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 flex justify-center">
          <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto">
            {/* Main Trunk */}
            <path
              d="M 55 15 L 122 15 L 122 86 Q 134 94 148 92 L 325 46 L 336 86 L 160 134 Q 138 148 126 168 L 126 228 L 55 228 Z"
              fill="#7A5638"
              stroke="#3E2817"
              strokeWidth="3"
            />
            {/* Bark texture lines */}
            <line x1="78" y1="25" x2="78" y2="218" stroke="#5D3E26" strokeWidth="2" strokeDasharray="10 8" />
            <line x1="100" y1="25" x2="100" y2="218" stroke="#5D3E26" strokeWidth="2" strokeDasharray="14 10" />

            {/* Branch Bark Ridge (BBR) */}
            <path
              d="M 122 85 Q 138 92 150 86"
              fill="none"
              stroke="#23140A"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="150" y="64" fill="#1E293B" className="dark:fill-emerald-200" fontSize="10.5" fontWeight="700">
              Branch Bark Ridge (BBR)
            </text>
            <line x1="146" y1="68" x2="138" y2="84" stroke="#64748B" strokeWidth="1.2" />

            {/* Branch Collar Highlight */}
            <path
              d="M 148 134 Q 136 146 126 162"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="156" y="178" fill="#B45309" className="dark:fill-amber-300" fontSize="10.5" fontWeight="700">
              Branch Collar (Keep Intact!)
            </text>
            <line x1="154" y1="172" x2="140" y2="150" stroke="#B45309" strokeWidth="1.2" />

            {/* Active Cut Overlay */}
            {mode === 'proper' && (
              <>
                <line x1="149" y1="78" x2="162" y2="144" stroke="#10B981" strokeWidth="4.5" strokeDasharray="7 4" />
                <rect x="180" y="102" width="118" height="24" rx="6" fill="#047857" />
                <text x="239" y="118" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                  ✓ Proper Target Cut
                </text>
              </>
            )}

            {mode === 'flush' && (
              <>
                <line x1="122" y1="68" x2="122" y2="176" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="7 4" />
                <rect x="142" y="102" width="136" height="24" rx="6" fill="#B91C1C" />
                <text x="210" y="118" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                  ✕ Flush Cut (Damages BPZ)
                </text>
              </>
            )}

            {mode === 'stub' && (
              <>
                <line x1="238" y1="54" x2="250" y2="118" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="7 4" />
                <rect x="214" y="128" width="128" height="24" rx="6" fill="#B91C1C" />
                <text x="278" y="144" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                  ✕ Long Dead Stub Left
                </text>
              </>
            )}

            {mode === 'threecut' && (
              <>
                {/* Cut 1 Undercut */}
                <line x1="226" y1="114" x2="222" y2="96" stroke="#F59E0B" strokeWidth="4" />
                <circle cx="226" cy="128" r="10" fill="#D97706" />
                <text x="226" y="132" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">1</text>

                {/* Cut 2 Top Relief Cut */}
                <line x1="256" y1="54" x2="266" y2="106" stroke="#2563EB" strokeWidth="4" strokeDasharray="5 3" />
                <circle cx="262" cy="40" r="10" fill="#2563EB" />
                <text x="262" y="44" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">2</text>

                {/* Cut 3 Final Collar Cut */}
                <line x1="149" y1="78" x2="162" y2="144" stroke="#10B981" strokeWidth="4.5" strokeDasharray="6 3" />
                <circle cx="164" cy="154" r="10" fill="#059669" />
                <text x="164" y="158" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">3</text>
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center gap-2">
            {cur.verdict === 'good' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <h5 className="font-display text-lg font-bold text-[#14231B] dark:text-white">
              {cur.title}
            </h5>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{cur.summary}</p>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {cur.points.map((pt, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-emerald-700 dark:text-emerald-400">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   3. INTERACTIVE ISA TRAQ MATRIX 1 & MATRIX 2 SIMULATOR
   ========================================================= */
type FailureLevel = 'Imminent' | 'Probable' | 'Possible' | 'Improbable'
type ImpactLevel = 'Very Low' | 'Low' | 'Medium' | 'High'
type CombinedLikelihood = 'Unlikely' | 'Somewhat Likely' | 'Likely' | 'Very Likely'
type ConsequenceLevel = 'Negligible' | 'Minor' | 'Significant' | 'Severe'
type RiskRating = 'Low' | 'Moderate' | 'High' | 'Extreme'

const FAILURE_LEVELS: FailureLevel[] = ['Imminent', 'Probable', 'Possible', 'Improbable']
const IMPACT_LEVELS: ImpactLevel[] = ['Very Low', 'Low', 'Medium', 'High']
const COMBINED_LEVELS: CombinedLikelihood[] = ['Very Likely', 'Likely', 'Somewhat Likely', 'Unlikely']
const CONSEQUENCE_LEVELS: ConsequenceLevel[] = ['Negligible', 'Minor', 'Significant', 'Severe']

const MATRIX_1: Record<FailureLevel, Record<ImpactLevel, CombinedLikelihood>> = {
  Imminent: { 'Very Low': 'Unlikely', Low: 'Somewhat Likely', Medium: 'Likely', High: 'Very Likely' },
  Probable: { 'Very Low': 'Unlikely', Low: 'Unlikely', Medium: 'Somewhat Likely', High: 'Likely' },
  Possible: { 'Very Low': 'Unlikely', Low: 'Unlikely', Medium: 'Unlikely', High: 'Somewhat Likely' },
  Improbable: { 'Very Low': 'Unlikely', Low: 'Unlikely', Medium: 'Unlikely', High: 'Unlikely' },
}

const MATRIX_2: Record<CombinedLikelihood, Record<ConsequenceLevel, RiskRating>> = {
  'Very Likely': { Negligible: 'Low', Minor: 'Moderate', Significant: 'High', Severe: 'Extreme' },
  Likely: { Negligible: 'Low', Minor: 'Moderate', Significant: 'High', Severe: 'High' },
  'Somewhat Likely': { Negligible: 'Low', Minor: 'Low', Significant: 'Moderate', Severe: 'Moderate' },
  Unlikely: { Negligible: 'Low', Minor: 'Low', Significant: 'Low', Severe: 'Low' },
}

const RISK_STYLES: Record<RiskRating, string> = {
  Low: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-900/50 dark:text-emerald-200',
  Moderate: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-900/50 dark:text-amber-200',
  High: 'bg-orange-100 text-orange-950 border-orange-400 dark:bg-orange-900/60 dark:text-orange-100',
  Extreme: 'bg-rose-600 text-white border-rose-700',
}

export const TraqMatrixInteractive: React.FC = () => {
  const [failure, setFailure] = useState<FailureLevel>('Probable')
  const [impact, setImpact] = useState<ImpactLevel>('Medium')
  const [consequence, setConsequence] = useState<ConsequenceLevel>('Significant')

  const combined = MATRIX_1[failure][impact]
  const finalRisk = MATRIX_2[combined][consequence]

  return (
    <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-white dark:bg-[#13201A] p-5 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
            ISA TRAQ Qualitative Engine (ANSI A300 Clause 13)
          </span>
          <h4 className="font-display text-lg font-semibold text-[#14231B] dark:text-white">
            Interactive Matrix 1 &amp; Matrix 2 Risk Calculator
          </h4>
        </div>
        <div
          className={`px-4 py-2 rounded-xl border font-bold text-sm flex items-center gap-2 ${RISK_STYLES[finalRisk]}`}
        >
          <ShieldAlert className="w-4 h-4" />
          Final Risk Rating: {finalRisk.toUpperCase()}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900/60">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            1. Likelihood of Failure
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {FAILURE_LEVELS.map((lv) => (
              <button
                key={lv}
                onClick={() => setFailure(lv)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                  failure === lv
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-white dark:bg-[#16241D] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-emerald-900'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900/60">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            2. Likelihood of Impacting Target
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {IMPACT_LEVELS.map((lv) => (
              <button
                key={lv}
                onClick={() => setImpact(lv)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                  impact === lv
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-white dark:bg-[#16241D] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-emerald-900'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900/60">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            3. Consequences of Failure
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CONSEQUENCE_LEVELS.map((lv) => (
              <button
                key={lv}
                onClick={() => setConsequence(lv)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                  consequence === lv
                    ? 'bg-rose-700 text-white'
                    : 'bg-white dark:bg-[#16241D] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-emerald-900'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Matrix Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="overflow-x-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Matrix 1: Failure × Impact → <span className="text-emerald-700 dark:text-emerald-400">{combined}</span>
          </div>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#0D1612]">
                <th className="p-2 text-left border border-slate-200 dark:border-emerald-900">Failure \ Impact</th>
                {IMPACT_LEVELS.map((imp) => (
                  <th key={imp} className="p-2 text-center border border-slate-200 dark:border-emerald-900">
                    {imp}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FAILURE_LEVELS.map((f) => (
                <tr key={f}>
                  <td className="p-2 font-semibold border border-slate-200 dark:border-emerald-900 bg-slate-50 dark:bg-[#0F1B15]">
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
                        className={`p-2 text-center border border-slate-200 dark:border-emerald-900 cursor-pointer transition ${
                          active
                            ? 'bg-[#1B4332] text-white font-bold ring-2 ring-emerald-400'
                            : 'hover:bg-emerald-50 dark:hover:bg-emerald-950/50'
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
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Matrix 2: Combined × Consequences → <span className="text-rose-700 dark:text-rose-400">{finalRisk}</span>
          </div>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#0D1612]">
                <th className="p-2 text-left border border-slate-200 dark:border-emerald-900">Likelihood \ Conseq.</th>
                {CONSEQUENCE_LEVELS.map((c) => (
                  <th key={c} className="p-2 text-center border border-slate-200 dark:border-emerald-900">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMBINED_LEVELS.map((comb) => (
                <tr key={comb}>
                  <td
                    className={`p-2 font-semibold border border-slate-200 dark:border-emerald-900 ${
                      comb === combined
                        ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-950 dark:text-emerald-100'
                        : 'bg-slate-50 dark:bg-[#0F1B15]'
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
                        className={`p-2 text-center border border-slate-200 dark:border-emerald-900 cursor-pointer transition ${
                          active
                            ? `${RISK_STYLES[val]} font-bold ring-2 ring-offset-1 ring-slate-900 dark:ring-white`
                            : 'opacity-80 hover:opacity-100'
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
