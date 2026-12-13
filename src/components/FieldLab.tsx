import React, { useState } from 'react'
import {
  Anchor,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Layers,
  RefreshCw,
  ShieldAlert,
  TreePine,
  XCircle,
  Zap,
} from 'lucide-react'
import {
  RiggingForcesDiagram,
  SoilProfileDiagram,
  TraqMatrixInteractive,
} from './diagrams/InteractiveDiagrams'

type LabTool = 'npk' | 'rigging' | 'soil' | 'tpz' | 'z133' | 'traq'

interface NpkProblem {
  rateN: number
  areaSqFt: number
  nPct: number
  pPct: number
  kPct: number
  answerLb: number
}

function generateNpkProblem(): NpkProblem {
  const rates = [2, 3, 4]
  const areas = [1500, 2000, 2500, 3000, 4000, 5000]
  const blends: [number, number, number][] = [
    [10, 10, 10],
    [16, 4, 8],
    [20, 5, 10],
    [24, 6, 12],
    [25, 0, 5],
    [30, 5, 10],
  ]
  const rateN = rates[Math.floor(Math.random() * rates.length)]
  const areaSqFt = areas[Math.floor(Math.random() * areas.length)]
  const [nPct, pPct, kPct] = blends[Math.floor(Math.random() * blends.length)]
  const totalN = rateN * (areaSqFt / 1000)
  const answerLb = Number((totalN / (nPct / 100)).toFixed(1))
  return { rateN, areaSqFt, nPct, pPct, kPct, answerLb }
}

const Z133_DRILLS = [
  {
    prompt:
      'Non-qualified arborist Minimum Approach Distance (MAD) for an energized 13.8 kV distribution line:',
    options: ['2 ft 3 in', '5 ft 0 in', '10 ft 0 in (3.05 m)', '20 ft 0 in'],
    answer: 2,
    note: 'ANSI Z133 Table 1: 10 ft 0 in (3.05 m) radial minimum for all voltages ≤ 50 kV.',
  },
  {
    prompt:
      'Minimum Breaking Strength (MBS) of an arborist synthetic climbing line & lanyard when new:',
    options: ['3,500 lb', '5,000 lb', '5,400 lb (24.02 kN)', '8,000 lb'],
    answer: 2,
    note: 'Cordage/climbing lines = 5,400 lb (24 kN); life-support carabiners/snaps = 5,000 lb (22.24 kN).',
  },
  {
    prompt:
      'Minimum tensile strength of a life-support carabiner along its major axis:',
    options: ['2,500 lb', '5,000 lb (22.24 kN)', '5,400 lb', '10,000 lb'],
    answer: 1,
    note: 'Must also be self-closing and self-double-locking (≥ 2 consecutive deliberate actions to open).',
  },
  {
    prompt:
      'Non-qualified arborist MAD for a 72.5 kV high-voltage sub-transmission line:',
    options: ['10 ft 0 in', '11 ft 0 in (3.35 m)', '3 ft 6 in', '6 ft 0 in'],
    answer: 1,
    note: 'Above 50 kV, MAD increases by 4 in. per 10 kV → 11 ft 0 in (3.35 m) for 50.1–72.5 kV.',
  },
  {
    prompt:
      'Maximum working elongation allowed for a synthetic climbing line under a 540 lb load:',
    options: ['2%', '7%', '15%', '25%'],
    answer: 1,
    note: 'ANSI Z133 caps synthetic climbing line elongation at ≤ 7% under a 540 lb load.',
  },
]

const TRAQ_SCENARIOS = [
  {
    title: 'Dead Oak Limb Over Elementary School Entrance',
    desc: 'A 10-inch dead oak limb has a wide horizontal shear crack (Imminent failure), hangs directly over the main school walkway occupied throughout the day (High impact), and would cause fatal injury (Severe consequences).',
    expected: 'Extreme',
    breakdown:
      'Matrix 1: Imminent × High = Very Likely → Matrix 2: Very Likely × Severe = Extreme Risk.',
  },
  {
    title: 'Codominant Maple Over Low-Occupancy Side Lawn',
    desc: 'Included-bark codominant stem expected to fail under normal storm winds (Probable failure), hangs over a side lawn rarely occupied during storms (Low impact), minor shrub damage (Minor consequences).',
    expected: 'Low',
    breakdown:
      'Matrix 1: Probable × Low = Unlikely → Matrix 2: Unlikely × Minor = Low Risk.',
  },
  {
    title: 'Decayed Silver Maple Over Residential Driveway',
    desc: 'Large limb with advanced Ganoderma decay likely to fail in normal weather (Probable failure), parked vehicles frequently present (Medium impact), would crush a vehicle (Significant consequences).',
    expected: 'Moderate',
    breakdown:
      'Matrix 1: Probable × Medium = Somewhat Likely → Matrix 2: Somewhat Likely × Significant = Moderate Risk.',
  },
]

export const FieldLab: React.FC = () => {
  const [tool, setTool] = useState<LabTool>('npk')

  // N-P-K Calculator & Drill state
  const [calcRate, setCalcRate] = useState(3)
  const [calcArea, setCalcArea] = useState(4000)
  const [calcNPct, setCalcNPct] = useState(20)
  const [problem, setProblem] = useState<NpkProblem>(generateNpkProblem)
  const [userGuess, setUserGuess] = useState('')
  const [guessResult, setGuessResult] = useState<'correct' | 'wrong' | null>(null)

  // TPZ Calculator state
  const [dbh, setDbh] = useState(24)
  const [multiplier, setMultiplier] = useState(1.0)

  // Z133 Drill state
  const [zIdx, setZIdx] = useState(0)
  const [zPicked, setZPicked] = useState<number | null>(null)

  // TRAQ Scenario state
  const [scenIdx, setScenIdx] = useState(0)
  const [scenAnswer, setScenAnswer] = useState<string | null>(null)

  const calcTotalN = Number((calcRate * (calcArea / 1000)).toFixed(2))
  const calcProductLb =
    calcNPct > 0 ? Number((calcTotalN / (calcNPct / 100)).toFixed(1)) : 0

  const tpzRadius = Number((dbh * multiplier).toFixed(1))
  const tpzArea = Math.round(Math.PI * tpzRadius * tpzRadius)
  const structuralZone = Number(((dbh * 4) / 12).toFixed(1))

  const checkProblem = () => {
    const val = parseFloat(userGuess)
    if (isNaN(val)) return
    setGuessResult(Math.abs(val - problem.answerLb) <= 0.25 ? 'correct' : 'wrong')
  }

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            QUANTITATIVE ARBORICULTURE &amp; ENGINEERING LAB
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
            <FlaskConical className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
            Field &amp; Exam Engineering Lab
          </h1>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
            Interactive calculators, rigging force vectors, soil pH lockup charts, and ISA quantitative drills.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Field lab tools"
          className="flex flex-wrap gap-1.5 bg-[#FFFFFF] dark:bg-[#121D17] p-1.5 rounded-xl border border-[#D8D5CA] dark:border-[#1F3329]"
        >
          {(
            [
              ['npk', 'N-P-K Math', Calculator],
              ['rigging', 'Rigging & Knots', Anchor],
              ['soil', 'Soil & pH Lockup', Layers],
              ['tpz', 'TPZ / CRZ Fence', TreePine],
              ['z133', 'ANSI Z133 MAD', Zap],
              ['traq', 'TRAQ Matrices', ShieldAlert],
            ] as [LabTool, string, React.ComponentType<{ className?: string }>][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tool === id}
              onClick={() => setTool(id)}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                tool === id
                  ? 'bg-[#163828] text-white'
                  : 'text-[#4A5950] dark:text-[#98ADA2] hover:bg-[#F4F2EC] dark:hover:bg-[#0C1310]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* 1. N-P-K FERTILIZER LAB */}
      {tool === 'npk' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-5">
            <div>
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                ANSI A300 CLAUSE 6 · FERTILIZATION RATE
              </span>
              <h2 className="font-display text-xl font-bold mt-0.5">
                N-P-K Product Weight Calculator
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <label htmlFor="npk-rate">
                    Target Nitrogen Rate (lb actual N / 1,000 ft²)
                  </label>
                  <span className="font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                    {calcRate} lb
                  </span>
                </div>
                <input
                  id="npk-rate"
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={calcRate}
                  onChange={(e) => setCalcRate(Number(e.target.value))}
                  className="w-full accent-[#163828]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <label htmlFor="npk-area">Root Zone Application Area (ft²)</label>
                  <span className="font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                    {calcArea.toLocaleString()} ft²
                  </span>
                </div>
                <input
                  id="npk-area"
                  type="range"
                  min={500}
                  max={10000}
                  step={500}
                  value={calcArea}
                  onChange={(e) => setCalcArea(Number(e.target.value))}
                  className="w-full accent-[#163828]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <label htmlFor="npk-analysis">
                    Bag Nitrogen Analysis (% N — First Number)
                  </label>
                  <span className="font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                    {calcNPct}% N
                  </span>
                </div>
                <input
                  id="npk-analysis"
                  type="range"
                  min={5}
                  max={46}
                  step={1}
                  value={calcNPct}
                  onChange={(e) => setCalcNPct(Number(e.target.value))}
                  className="w-full accent-[#163828]"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#163828] text-white p-5 space-y-2 border border-[#0F291D]">
              <div className="text-xs font-mono-code tabular-nums text-[#C8DDD2]">
                Step 1 · Actual N = {calcRate} × ({calcArea} ÷ 1,000) ={' '}
                <strong className="text-white">{calcTotalN} lb N</strong>
              </div>
              <div className="text-xs font-mono-code tabular-nums text-[#C8DDD2]">
                Step 2 · Bulk Product = {calcTotalN} ÷ {(calcNPct / 100).toFixed(2)} =
              </div>
              <div className="font-mono-code tabular-nums text-2xl sm:text-3xl font-bold text-[#FCD34D]">
                {calcProductLb} lb bulk fertilizer
              </div>
            </div>
          </section>

          {/* Word Problem Generator */}
          <section className="lg:col-span-6 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                  EXAM WORD-PROBLEM GENERATOR
                </span>
                <h2 className="font-display text-xl font-bold mt-0.5">
                  Calculate Bulk Product Required
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProblem(generateNpkProblem())
                  setUserGuess('')
                  setGuessResult(null)
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                New Problem
              </button>
            </div>

            <div className="p-4 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-sm leading-relaxed">
              Specify{' '}
              <strong className="font-mono-code">{problem.rateN} lb actual N / 1,000 ft²</strong>{' '}
              across a{' '}
              <strong className="font-mono-code">{problem.areaSqFt.toLocaleString()} ft²</strong>{' '}
              root zone using a{' '}
              <strong className="font-mono-code">
                {problem.nPct}-{problem.pPct}-{problem.kPct}
              </strong>{' '}
              slow-release blend (&ge;50% WIN). How many{' '}
              <strong>pounds of bulk fertilizer product</strong> must be weighed out?
            </div>

            <div className="flex gap-2">
              <label htmlFor="npk-guess-input" className="sr-only">
                Pounds of bulk fertilizer product
              </label>
              <input
                id="npk-guess-input"
                type="number"
                step="0.1"
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkProblem()}
                placeholder="lbs product (e.g. 60)"
                className="flex-1 min-h-[44px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3.5 py-2.5 text-sm font-mono-code tabular-nums"
              />
              <button
                type="button"
                onClick={checkProblem}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm cursor-pointer"
              >
                Verify
              </button>
            </div>

            {guessResult && (
              <div
                role="status"
                className={`p-4 rounded-lg border text-sm space-y-1 ${
                  guessResult === 'correct'
                    ? 'bg-[#15803D]/10 border-[#15803D]/40 text-[#14231B] dark:text-[#E6EFE9]'
                    : 'bg-[#991B1B]/10 border-[#991B1B]/40 text-[#14231B] dark:text-[#E6EFE9]'
                }`}
              >
                <div className="font-bold flex items-center gap-2">
                  {guessResult === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                      <span>Verified: {problem.answerLb} lb bulk product</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[#B91C1C]" />
                      <span>Expected: {problem.answerLb} lb bulk product</span>
                    </>
                  )}
                </div>
                <p className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                  Actual N = {problem.rateN} × ({problem.areaSqFt}/1000) ={' '}
                  {(problem.rateN * problem.areaSqFt) / 1000} lb N → ÷{' '}
                  {(problem.nPct / 100).toFixed(2)} = <strong>{problem.answerLb} lb</strong>.
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 2. RIGGING FORCES & KNOTS */}
      {tool === 'rigging' && <RiggingForcesDiagram />}

      {/* 3. SOIL PROFILE & pH NUTRIENT AVAILABILITY */}
      {tool === 'soil' && <SoilProfileDiagram />}

      {/* 4. TPZ / CRZ BUILDER */}
      {tool === 'tpz' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                ANSI A300 CLAUSE 9 · CONSTRUCTION PROTECTION
              </span>
              <h2 className="font-display text-2xl font-bold mt-0.5">
                Tree Protection Zone (TPZ) &amp; Root Plate Builder
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <label htmlFor="tpz-dbh">Trunk Diameter at Breast Height (4.5 ft)</label>
                  <span className="font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                    {dbh} in. DBH
                  </span>
                </div>
                <input
                  id="tpz-dbh"
                  type="range"
                  min={6}
                  max={48}
                  step={2}
                  value={dbh}
                  onChange={(e) => setDbh(Number(e.target.value))}
                  className="w-full accent-[#163828]"
                />
              </div>

              <div>
                <div className="text-xs font-semibold mb-2">
                  Species &amp; Maturity Multiplier (ft radius per 1 in. DBH)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: 0.5, label: '0.5×', sub: 'Young / Tolerant' },
                    { v: 1.0, label: '1.0×', sub: 'ISA Baseline Rule' },
                    { v: 1.5, label: '1.5×', sub: 'Mature / Sensitive' },
                  ].map((opt) => (
                    <button
                      key={opt.v}
                      type="button"
                      aria-pressed={multiplier === opt.v}
                      onClick={() => setMultiplier(opt.v)}
                      className={`min-h-[48px] p-2.5 rounded-lg border text-left transition cursor-pointer ${
                        multiplier === opt.v
                          ? 'bg-[#163828] text-white border-[#163828]'
                          : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                      }`}
                    >
                      <div className="font-mono-code tabular-nums font-bold text-sm">
                        {opt.label}
                      </div>
                      <div className="text-[11px] opacity-85">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">TPZ Radius</div>
                <div className="font-mono-code tabular-nums text-xl font-bold text-[#163828] dark:text-[#86EFAC]">
                  {tpzRadius} ft
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">Fenced Area</div>
                <div className="font-mono-code tabular-nums text-xl font-bold text-[#B45309] dark:text-[#FCD34D]">
                  {tpzArea.toLocaleString()} ft²
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">Root Plate</div>
                <div className="font-mono-code tabular-nums text-xl font-bold text-[#991B1B] dark:text-[#FCA5A5]">
                  {structuralZone} ft
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center bg-[#FAF9F5] dark:bg-[#090F0C] rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] p-4">
            <svg
              viewBox="0 0 340 264"
              className="w-full max-w-[340px] h-auto"
              role="img"
              aria-label={`Architectural plan view showing ${tpzRadius} foot TPZ perimeter fence and ${structuralZone} foot structural root plate`}
            >
              {/* Outer TPZ Perimeter Fence */}
              <circle
                cx="170"
                cy="126"
                r={Math.min(108, 42 + tpzRadius * 1.05)}
                fill="#163828"
                fillOpacity="0.1"
                stroke="#B45309"
                strokeWidth="2.5"
                strokeDasharray="7 4"
              />
              {/* Structural Root Plate (No-Cut Zone) */}
              <circle
                cx="170"
                cy="126"
                r={Math.min(54, 18 + structuralZone * 2)}
                fill="#991B1B"
                fillOpacity="0.16"
                stroke="#991B1B"
                strokeWidth="2"
              />
              {/* Buttress Root Flare Star + Trunk */}
              <path
                d="M 170 108 L 175 121 L 188 126 L 175 131 L 170 144 L 165 131 L 152 126 L 165 121 Z"
                fill="#5C3A21"
              />
              <circle cx="170" cy="126" r={Math.max(7, dbh * 0.3)} fill="#3E2817" />
              {/* Dimension Radius Line */}
              <line
                x1="170"
                y1="126"
                x2={170 + Math.min(108, 42 + tpzRadius * 1.05)}
                y2="126"
                stroke="#163828"
                strokeWidth="2"
              />
              <text
                x="170"
                y="252"
                textAnchor="middle"
                fill="#4A5950"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                TPZ Fence = {tpzRadius} ft · Structural Plate = {structuralZone} ft
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* 5. ANSI Z133 ELECTRICAL MAD & HARDWARE DRILL */}
      {tool === 'z133' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">
              ANSI Z133 Safety Specifications Table
            </h2>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-[#F4F2EC] dark:bg-[#0C1310]">
                  <th className="p-2.5 text-left border border-[#D8D5CA] dark:border-[#1F3329]">
                    Parameter
                  </th>
                  <th className="p-2.5 text-left border border-[#D8D5CA] dark:border-[#1F3329]">
                    Mandatory ANSI Z133 Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Non-Qualified MAD (≤ 50 kV)', '10 ft 0 in (3.05 m) radial minimum'],
                  ['Non-Qualified MAD (50.1–72.5 kV)', '11 ft 0 in (3.35 m)'],
                  ['Qualified Line-Clearance (5.1–15 kV)', '2 ft 3 in (0.69 m) sea-level Table 3'],
                  ['Climbing Rope / Lanyard MBS', '5,400 lb (24.02 kN) new'],
                  ['Carabiner / Snap Hook MBS', '5,000 lb (22.24 kN) · self-double-locking'],
                  ['Max Climbing Line Elongation', '≤ 7% at 540 lb (2.40 kN) load'],
                  ['Felling Notch & Hinge Spec', 'Notch ≤ 1/3 DBH; Hinge 80% W × 5–10% D'],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td className="p-2.5 font-semibold border border-[#D8D5CA] dark:border-[#1F3329]">
                      {k}
                    </td>
                    <td className="p-2.5 font-mono-code tabular-nums text-[#163828] dark:text-[#86EFAC] border border-[#D8D5CA] dark:border-[#1F3329]">
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="lg:col-span-6 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Rapid-Fire Z133 Check</h2>
              <span className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                {zIdx + 1} / {Z133_DRILLS.length}
              </span>
            </div>
            <p className="text-sm font-semibold leading-relaxed">
              {Z133_DRILLS[zIdx].prompt}
            </p>
            <div className="space-y-2">
              {Z133_DRILLS[zIdx].options.map((opt, i) => {
                const answered = zPicked !== null
                const isCorrect = i === Z133_DRILLS[zIdx].answer
                const isChosen = i === zPicked
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => setZPicked(i)}
                    className={`w-full min-h-[44px] text-left px-4 py-2.5 rounded-lg border text-sm font-mono-code tabular-nums transition cursor-pointer ${
                      !answered
                        ? 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
                        : isCorrect
                        ? 'bg-[#15803D]/15 border-[#15803D] font-bold text-[#14231B] dark:text-[#E6EFE9]'
                        : isChosen
                        ? 'bg-[#991B1B]/15 border-[#991B1B] text-[#14231B] dark:text-[#E6EFE9]'
                        : 'opacity-50 border-[#D8D5CA] dark:border-[#1F3329]'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
            {zPicked !== null && (
              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
                  {Z133_DRILLS[zIdx].note}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setZPicked(null)
                    setZIdx((zIdx + 1) % Z133_DRILLS.length)
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#163828] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  Next Item →
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 6. TRAQ RISK SIMULATOR + FIELD SCENARIOS */}
      {tool === 'traq' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                  APPLIED TRAQ SCENARIO ({scenIdx + 1}/{TRAQ_SCENARIOS.length})
                </span>
                <h2 className="font-display text-xl font-bold mt-0.5">
                  {TRAQ_SCENARIOS[scenIdx].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setScenAnswer(null)
                  setScenIdx((scenIdx + 1) % TRAQ_SCENARIOS.length)
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-bold cursor-pointer"
              >
                Next Scenario →
              </button>
            </div>
            <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
              {TRAQ_SCENARIOS[scenIdx].desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {['Low', 'Moderate', 'High', 'Extreme'].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setScenAnswer(rating)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    scenAnswer === rating
                      ? rating === TRAQ_SCENARIOS[scenIdx].expected
                        ? 'bg-[#15803D] text-white border-[#15803D]'
                        : 'bg-[#991B1B] text-white border-[#991B1B]'
                      : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
                  }`}
                >
                  {rating} Risk
                </button>
              ))}
            </div>
            {scenAnswer && (
              <div
                role="status"
                className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-xs"
              >
                <strong>
                  {scenAnswer === TRAQ_SCENARIOS[scenIdx].expected
                    ? '✓ Verified.'
                    : `Expected: ${TRAQ_SCENARIOS[scenIdx].expected} Risk.`}
                </strong>{' '}
                {TRAQ_SCENARIOS[scenIdx].breakdown}
              </div>
            )}
          </div>

          <TraqMatrixInteractive />
        </div>
      )}
    </div>
  )
}
