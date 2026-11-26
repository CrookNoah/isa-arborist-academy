import React, { useState } from 'react'
import {
  Calculator,
  CheckCircle2,
  FlaskConical,
  RefreshCw,
  ShieldAlert,
  TreePine,
  XCircle,
  Zap,
} from 'lucide-react'
import { TraqMatrixInteractive } from './diagrams/InteractiveDiagrams'

type LabTool = 'npk' | 'tpz' | 'z133' | 'traq'

interface NpkProblem {
  rateN: number // lb N / 1000 sq ft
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
    prompt: 'Non-qualified arborist Minimum Approach Distance (MAD) for an energized 13.8 kV line:',
    options: ['2 ft 3 in', '5 ft', '10 ft (3.05 m)', '20 ft'],
    answer: 2,
    note: 'ANSI Z133 Table 1: 10 ft minimum for all voltages ≤ 50 kV.',
  },
  {
    prompt: 'Minimum Breaking Strength (MBS) of an arborist climbing line & lanyard when new:',
    options: ['3,500 lb', '5,000 lb', '5,400 lb (24.02 kN)', '8,000 lb'],
    answer: 2,
    note: 'Cordage/lines = 5,400 lb; carabiners/snaps = 5,000 lb.',
  },
  {
    prompt: 'Minimum tensile strength of a life-support carabiner along its major axis:',
    options: ['2,500 lb', '5,000 lb (22.24 kN)', '5,400 lb', '10,000 lb'],
    answer: 1,
    note: 'Must also be self-closing and self-double-locking (≥ 2 consecutive deliberate actions).',
  },
  {
    prompt: 'Non-qualified arborist MAD for a 72.5 kV high-voltage transmission line:',
    options: ['10 ft 0 in', '11 ft 0 in (3.35 m)', '3 ft 6 in', '6 ft 0 in'],
    answer: 1,
    note: 'Above 50 kV, Table 1 MAD scales up (~4 in per 10 kV) → 11 ft for 50.1–72.5 kV.',
  },
  {
    prompt: 'Maximum working elongation allowed for a climbing line under a 540 lb load:',
    options: ['2%', '7%', '15%', '25%'],
    answer: 1,
    note: 'ANSI Z133 caps climbing line working elongation at 7% at 540 lb.',
  },
]

const TRAQ_SCENARIOS = [
  {
    title: 'Dead Oak Limb Over Elementary School Entrance',
    desc: 'A 10-inch dead oak limb has a wide horizontal split (Imminent failure), hangs directly over the main school walkway used all day (High impact), and could kill a student (Severe consequences).',
    expected: 'Extreme',
    breakdown: 'Matrix 1: Imminent × High = Very Likely → Matrix 2: Very Likely × Severe = Extreme Risk.',
  },
  {
    title: 'Codominant Maple Over Quiet Side Lawn',
    desc: 'Included bark codominant stem expected to fail under normal storms (Probable failure), hangs over a mowed side lawn occasionally occupied (Low impact), minor turf/shrub damage (Minor consequences).',
    expected: 'Low',
    breakdown: 'Matrix 1: Probable × Low = Unlikely → Matrix 2: Unlikely × Minor = Low Risk.',
  },
  {
    title: 'Decayed Silver Maple Over Driveway & Parked Cars',
    desc: 'Large limb with advanced decay likely to fail in normal weather (Probable failure), parked vehicles frequently present (Medium impact), would crush a vehicle (Significant consequences).',
    expected: 'Moderate',
    breakdown: 'Matrix 1: Probable × Medium = Somewhat Likely → Matrix 2: Somewhat Likely × Significant = Moderate Risk.',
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
  const calcProductLb = calcNPct > 0 ? Number((calcTotalN / (calcNPct / 100)).toFixed(1)) : 0

  const tpzRadius = Number((dbh * multiplier).toFixed(1))
  const tpzArea = Math.round(Math.PI * tpzRadius * tpzRadius)
  const structuralZone = Number(((dbh * 4) / 12).toFixed(1)) // ~4x DBH in feet

  const checkProblem = () => {
    const val = parseFloat(userGuess)
    if (isNaN(val)) return
    setGuessResult(Math.abs(val - problem.answerLb) <= 0.25 ? 'correct' : 'wrong')
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <FlaskConical className="w-7 h-7 text-amber-700 dark:text-amber-400" />
            Interactive Field &amp; Exam Lab
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Hands-on calculators and exam-problem simulators for the highest-value quantitative ISA topics.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-white dark:bg-[#13201A] p-1.5 rounded-2xl border border-slate-200 dark:border-emerald-900">
          {(
            [
              ['npk', 'N-P-K Fertilizer Math', Calculator],
              ['tpz', 'TPZ / CRZ Builder', TreePine],
              ['z133', 'ANSI Z133 MAD & Gear', Zap],
              ['traq', 'TRAQ Risk Simulator', ShieldAlert],
            ] as [LabTool, string, React.ComponentType<{ className?: string }>][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTool(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tool === id
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60'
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
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                ANSI A300 Clause 6 Formula
              </span>
              <h2 className="font-display text-xl font-bold mt-0.5">
                Interactive N-P-K Fertilizer Calculator
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Desired Nitrogen Rate (lb actual N / 1,000 ft²)</span>
                  <span className="font-mono-code text-emerald-700 dark:text-emerald-400">{calcRate} lb</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={calcRate}
                  onChange={(e) => setCalcRate(Number(e.target.value))}
                  className="w-full accent-[#1B4332]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Root Zone Application Area (sq ft)</span>
                  <span className="font-mono-code text-emerald-700 dark:text-emerald-400">
                    {calcArea.toLocaleString()} ft²
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={500}
                  value={calcArea}
                  onChange={(e) => setCalcArea(Number(e.target.value))}
                  className="w-full accent-[#1B4332]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Fertilizer Nitrogen Analysis (% N — First Number)</span>
                  <span className="font-mono-code text-emerald-700 dark:text-emerald-400">{calcNPct}% N</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={46}
                  step={1}
                  value={calcNPct}
                  onChange={(e) => setCalcNPct(Number(e.target.value))}
                  className="w-full accent-[#1B4332]"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#143326] text-white p-5 space-y-2">
              <div className="text-xs font-mono-code text-emerald-300">
                Step 1: Total Actual N = {calcRate} × ({calcArea} ÷ 1,000) = <strong>{calcTotalN} lb N</strong>
              </div>
              <div className="text-xs font-mono-code text-emerald-300">
                Step 2: Product Needed = {calcTotalN} ÷ {(calcNPct / 100).toFixed(2)} =
              </div>
              <div className="font-display text-3xl font-bold text-amber-300">
                {calcProductLb} lb of fertilizer product
              </div>
            </div>
          </section>

          {/* Auto-Generated Exam Math Problem */}
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Infinite Exam Drill
                </span>
                <h2 className="font-display text-xl font-bold mt-0.5">
                  Solve a Realistic ISA Word Problem
                </h2>
              </div>
              <button
                onClick={() => {
                  setProblem(generateNpkProblem())
                  setUserGuess('')
                  setGuessResult(null)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0D1612] hover:bg-emerald-100 text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                New Problem
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900 text-sm leading-relaxed">
              You must apply{' '}
              <strong>{problem.rateN} lb of actual nitrogen per 1,000 sq ft</strong> across a{' '}
              <strong>{problem.areaSqFt.toLocaleString()} sq ft</strong> root zone using a{' '}
              <strong className="font-mono-code">
                {problem.nPct}-{problem.pPct}-{problem.kPct}
              </strong>{' '}
              slow-release fertilizer. How many <strong>pounds of fertilizer product</strong> do you need?
            </div>

            <div className="flex gap-2">
              <input
                type="number"
                step="0.1"
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkProblem()}
                placeholder="Enter lbs of product (e.g. 60)"
                className="flex-1 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-300 dark:border-emerald-800 px-4 py-2.5 text-sm font-mono-code focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                onClick={checkProblem}
                className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-sm cursor-pointer"
              >
                Check
              </button>
            </div>

            {guessResult && (
              <div
                className={`p-4 rounded-xl border text-sm space-y-1 ${
                  guessResult === 'correct'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-900 dark:text-rose-200'
                }`}
              >
                <div className="font-bold flex items-center gap-2">
                  {guessResult === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Exact Match! ({problem.answerLb} lb)
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" />
                      Not quite — Correct answer: {problem.answerLb} lb
                    </>
                  )}
                </div>
                <p className="text-xs font-mono-code opacity-90">
                  Total N = {problem.rateN} × ({problem.areaSqFt}/1000) ={' '}
                  {(problem.rateN * problem.areaSqFt) / 1000} lb N → ÷{' '}
                  {(problem.nPct / 100).toFixed(2)} = <strong>{problem.answerLb} lb</strong>.
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 2. TPZ / CRZ BUILDER */}
      {tool === 'tpz' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                ANSI A300 Clause 9 • Construction Protection
              </span>
              <h2 className="font-display text-2xl font-bold mt-0.5">
                Tree Protection Zone (TPZ) Calculator
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Trunk Diameter at Breast Height (DBH)</span>
                  <span className="font-mono-code font-bold text-emerald-700 dark:text-emerald-400">
                    {dbh} inches
                  </span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={48}
                  step={2}
                  value={dbh}
                  onChange={(e) => setDbh(Number(e.target.value))}
                  className="w-full accent-[#1B4332]"
                />
              </div>

              <div>
                <div className="text-xs font-semibold mb-2">
                  Species &amp; Age Tolerance Multiplier (ft radius per inch DBH)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: 0.5, label: '0.5×', sub: 'Young / Tolerant' },
                    { v: 1.0, label: '1.0×', sub: 'ISA Standard Baseline' },
                    { v: 1.5, label: '1.5×', sub: 'Mature / Sensitive' },
                  ].map((opt) => (
                    <button
                      key={opt.v}
                      onClick={() => setMultiplier(opt.v)}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                        multiplier === opt.v
                          ? 'bg-[#1B4332] text-white border-[#1B4332]'
                          : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900'
                      }`}
                    >
                      <div className="font-mono-code font-bold text-sm">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">TPZ Radius</div>
                <div className="font-mono-code text-xl font-bold text-emerald-800 dark:text-emerald-300">
                  {tpzRadius} ft
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Protected Area</div>
                <div className="font-mono-code text-xl font-bold text-amber-800 dark:text-amber-300">
                  {tpzArea.toLocaleString()} ft²
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Root Plate (~4×D)</div>
                <div className="font-mono-code text-xl font-bold text-rose-800 dark:text-rose-300">
                  {structuralZone} ft
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <svg viewBox="0 0 320 260" className="w-full max-w-[320px] h-auto">
              {/* Outer TPZ Fence Circle */}
              <circle
                cx="160"
                cy="130"
                r={Math.min(110, 42 + tpzRadius * 1.1)}
                fill="#10B981"
                fillOpacity="0.12"
                stroke="#EA580C"
                strokeWidth="3"
                strokeDasharray="8 5"
              />
              {/* Structural Root Plate */}
              <circle
                cx="160"
                cy="130"
                r={Math.min(54, 18 + structuralZone * 2)}
                fill="#E11D48"
                fillOpacity="0.18"
                stroke="#E11D48"
                strokeWidth="2"
              />
              {/* Trunk */}
              <circle cx="160" cy="130" r={Math.max(8, dbh * 0.35)} fill="#78350F" />
              <line
                x1="160"
                y1="130"
                x2={160 + Math.min(110, 42 + tpzRadius * 1.1)}
                y2="130"
                stroke="#1B4332"
                strokeWidth="2"
              />
              <text x="160" y="250" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">
                Orange dashed = TPZ Fence ({tpzRadius} ft radius) • Red = Structural Root Plate
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* 3. ANSI Z133 ELECTRICAL MAD & HARDWARE DRILL */}
      {tool === 'z133' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold">
              ANSI Z133 Critical Safety Numbers Reference
            </h2>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-amber-50 dark:bg-amber-950/40">
                  <th className="p-2.5 text-left border border-slate-200 dark:border-emerald-900">Specification</th>
                  <th className="p-2.5 text-left border border-slate-200 dark:border-emerald-900">ANSI Z133 Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-emerald-900/50">
                {[
                  ['Non-Qualified MAD (≤ 50 kV)', '10 ft 0 in (3.05 m) radial minimum'],
                  ['Non-Qualified MAD (50.1–72.5 kV)', '11 ft 0 in (3.35 m)'],
                  ['Qualified Line-Clearance (5.1–15 kV)', '~2 ft 3 in (0.69 m) at sea level (Table 3)'],
                  ['Climbing Rope / Lanyard MBS', '5,400 lb (24.02 kN) new without terminations'],
                  ['Carabiner / Snap Hook MBS', '5,000 lb (22.24 kN) • self-double-locking'],
                  ['Max Climbing Line Elongation', '≤ 7% at 540 lb (2.40 kN) load'],
                  ['Felling Notch & Hinge', 'Notch ≤ 1/3 DBH; Hinge 80% W × 5–10% thick'],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td className="p-2.5 font-semibold border border-slate-200 dark:border-emerald-900">{k}</td>
                    <td className="p-2.5 font-mono-code text-emerald-800 dark:text-emerald-300 border border-slate-200 dark:border-emerald-900">
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Rapid-Fire Z133 Drill</h2>
              <span className="text-xs font-mono-code text-slate-500">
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
                    disabled={answered}
                    onClick={() => setZPicked(i)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition cursor-pointer ${
                      !answered
                        ? 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900 hover:border-emerald-500'
                        : isCorrect
                        ? 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-500 font-bold text-emerald-950 dark:text-emerald-100'
                        : isChosen
                        ? 'bg-rose-100 dark:bg-rose-900/50 border-rose-500 text-rose-950 dark:text-rose-100'
                        : 'opacity-50 border-slate-200 dark:border-emerald-900'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
            {zPicked !== null && (
              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {Z133_DRILLS[zIdx].note}
                </p>
                <button
                  onClick={() => {
                    setZPicked(null)
                    setZIdx((zIdx + 1) % Z133_DRILLS.length)
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 4. TRAQ RISK SIMULATOR + FIELD SCENARIOS */}
      {tool === 'traq' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  Applied Scenario Challenge ({scenIdx + 1}/{TRAQ_SCENARIOS.length})
                </span>
                <h2 className="font-display text-xl font-bold mt-0.5">
                  {TRAQ_SCENARIOS[scenIdx].title}
                </h2>
              </div>
              <button
                onClick={() => {
                  setScenAnswer(null)
                  setScenIdx((scenIdx + 1) % TRAQ_SCENARIOS.length)
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0D1612] text-xs font-bold cursor-pointer"
              >
                Next Scenario →
              </button>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {TRAQ_SCENARIOS[scenIdx].desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {['Low', 'Moderate', 'High', 'Extreme'].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setScenAnswer(rating)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    scenAnswer === rating
                      ? rating === TRAQ_SCENARIOS[scenIdx].expected
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-rose-600 text-white border-rose-600'
                      : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900 hover:border-emerald-500'
                  }`}
                >
                  {rating} Risk
                </button>
              ))}
            </div>
            {scenAnswer && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs">
                <strong>
                  {scenAnswer === TRAQ_SCENARIOS[scenIdx].expected
                    ? '✓ Correct!'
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
