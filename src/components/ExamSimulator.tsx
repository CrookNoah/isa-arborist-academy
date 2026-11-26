import React, { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Grid3X3,
  ShieldCheck,
  Strikethrough,
  XCircle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import { buildProportionalExam } from '../data/questions'
import { useProgress } from '../store/useProgress'
import type { AttemptRecord, DomainId, DomainScoreBreakdown, Question } from '../types'

interface ExamSimulatorProps {
  onExamActiveChange: (active: boolean) => void
}

function formatTimer(sec: number): string {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({ onExamActiveChange }) => {
  const { recordAttempt, recordQuestionAnswer } = useProgress()

  const [mode, setMode] = useState<'idle' | 'running' | 'review' | 'results'>('idle')
  const [examType, setExamType] = useState<'mock-100' | 'simulated-200'>('simulated-200')
  const [questions, setQuestions] = useState<Question[]>([])
  const [pretestIds, setPretestIds] = useState<Set<string>>(new Set())
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [struck, setStruck] = useState<Record<string, number[]>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [totalDuration, setTotalDuration] = useState(0)
  const [showNavigator, setShowNavigator] = useState(false)
  const [navFilter, setNavFilter] = useState<'all' | 'unanswered' | 'flagged'>('all')
  const [result, setResult] = useState<AttemptRecord | null>(null)
  const [reviewMissedOnly, setReviewMissedOnly] = useState(true)

  useEffect(() => {
    onExamActiveChange(mode === 'running' || mode === 'review')
    return () => onExamActiveChange(false)
  }, [mode, onExamActiveChange])

  // Strict countdown timer
  useEffect(() => {
    if (mode !== 'running' && mode !== 'review') return
    if (secondsLeft <= 0) {
      submitExam()
      return
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [mode, secondsLeft])

  const startExam = (type: 'mock-100' | 'simulated-200') => {
    const count = type === 'simulated-200' ? 200 : 100
    const duration = type === 'simulated-200' ? 210 * 60 : 105 * 60 // 3.5h or 1h45m
    const examQs = buildProportionalExam(count)

    // Pick 20 hidden unlabeled pretest items for the real 200-Q simulation
    const pretest = new Set<string>()
    if (type === 'simulated-200') {
      const indices = new Set<number>()
      while (indices.size < 20 && indices.size < examQs.length) {
        indices.add(Math.floor(Math.random() * examQs.length))
      }
      indices.forEach((idx) => pretest.add(examQs[idx].id))
    }

    setExamType(type)
    setQuestions(examQs)
    setPretestIds(pretest)
    setCurrentIdx(0)
    setAnswers({})
    setFlagged(new Set())
    setStruck({})
    setSecondsLeft(duration)
    setTotalDuration(duration)
    setShowNavigator(false)
    setResult(null)
    setMode('running')
  }

  const submitExam = () => {
    let rawCorrect = 0
    let scoredCorrect = 0
    let scoredTotal = 0
    const missed: string[] = []
    const byDom: Record<string, { correct: number; total: number }> = {}

    for (const q of questions) {
      const ans = answers[q.id]
      const ok = ans === q.correctIndex
      if (ans !== undefined) recordQuestionAnswer(q.id, ok)
      if (ok) rawCorrect += 1
      else missed.push(q.id)

      const isPretest = pretestIds.has(q.id)
      if (!isPretest) {
        scoredTotal += 1
        if (ok) scoredCorrect += 1
      }

      if (!byDom[q.domainId]) byDom[q.domainId] = { correct: 0, total: 0 }
      byDom[q.domainId].total += 1
      if (ok) byDom[q.domainId].correct += 1
    }

    const domainBreakdown: DomainScoreBreakdown[] = DOMAINS.map((d) => {
      const st = byDom[d.id] ?? { correct: 0, total: 0 }
      return {
        domainId: d.id,
        correct: st.correct,
        total: st.total,
        percent: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      }
    })

    const rawPercent = Math.round((rawCorrect / Math.max(1, questions.length)) * 100)
    const scoredPercent =
      scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : rawPercent

    const attempt: AttemptRecord = {
      id: `exam-${Date.now()}`,
      mode: examType,
      date: Date.now(),
      durationSeconds: Math.max(1, totalDuration - secondsLeft),
      totalQuestions: questions.length,
      correctCount: rawCorrect,
      rawPercent,
      scoredPercent,
      passed: scoredPercent >= ISA_PASSING_SCORE,
      domainBreakdown,
      missedQuestionIds: missed,
    }

    recordAttempt(attempt)
    setResult(attempt)
    setMode('results')
  }

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(qId)) next.delete(qId)
      else next.add(qId)
      return next
    })
  }

  const toggleStrike = (qId: string, optIdx: number) => {
    setStruck((prev) => {
      const list = prev[qId] ?? []
      return {
        ...prev,
        [qId]: list.includes(optIdx) ? list.filter((x) => x !== optIdx) : [...list, optIdx],
      }
    })
  }

  const answeredCount = Object.keys(answers).length
  const unansweredCount = questions.length - answeredCount

  const reviewQuestions = useMemo(() => {
    if (!result) return []
    return reviewMissedOnly
      ? questions.filter((q) => result.missedQuestionIds.includes(q.id))
      : questions
  }, [questions, result, reviewMissedOnly])

  // 1. LAUNCH LOBBY
  if (mode === 'idle') {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <Award className="w-7 h-7 text-amber-600 dark:text-amber-400" />
            Mock Tests &amp; Simulated Real ISA Exam
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Replicate the exact Pearson VUE test-center interface: strict countdown timer, distractor strikethrough, review flags, and proportional 10-domain scoring.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Half-Length Mock */}
          <div className="rounded-3xl bg-white dark:bg-[#13201A] border border-slate-200/90 dark:border-emerald-900/70 p-7 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">
                Stamina Builder • Weeks 3–4
              </span>
              <h2 className="font-display text-2xl font-bold">Half-Length Mock Exam</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                100 proportionally weighted questions mirroring all 10 official ISA domains in half the time. Ideal for mid-program benchmarking.
              </p>
              <div className="grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612]">
                  <div className="font-mono-code font-bold text-lg">100</div>
                  <div className="text-[11px] text-slate-500">Questions</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612]">
                  <div className="font-mono-code font-bold text-lg">1h 45m</div>
                  <div className="text-[11px] text-slate-500">Time Limit</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612]">
                  <div className="font-mono-code font-bold text-lg">76%</div>
                  <div className="text-[11px] text-slate-500">Pass Mark</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => startExam('mock-100')}
              className="w-full py-3.5 rounded-2xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-sm transition cursor-pointer shadow-md"
            >
              Start 100-Question Mock Exam
            </button>
          </div>

          {/* Full Simulated Real ISA Exam */}
          <div className="rounded-3xl bg-gradient-to-br from-[#143326] to-[#1D4836] text-white border border-emerald-500/30 p-7 shadow-xl flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-300/30">
                Authentic Pearson VUE Simulation • Weeks 5–6
              </span>
              <h2 className="font-display text-2xl font-bold">
                Full Simulated Real ISA Exam
              </h2>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                Exact official blueprint: <strong>200 unique questions</strong> across all 10 domains (30 Safety, 28 Pruning, 22 Biology, 22 Risk, 18 ID, 18 Planting, 18 Diagnosis, 18 Construction, 14 Soil, 12 Urban), <strong>3 hours 30 minutes</strong>, and <strong>20 unlabeled pretest items</strong> (180 scored).
              </p>
              <div className="grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                  <div className="font-mono-code font-bold text-lg text-amber-300">200</div>
                  <div className="text-[11px] text-emerald-200">180 + 20 Pretest</div>
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                  <div className="font-mono-code font-bold text-lg text-amber-300">3h 30m</div>
                  <div className="text-[11px] text-emerald-200">Strict Timer</div>
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                  <div className="font-mono-code font-bold text-lg text-amber-300">76%</div>
                  <div className="text-[11px] text-emerald-200">Scaled Pass</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => startExam('simulated-200')}
              className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm transition cursor-pointer shadow-lg"
            >
              Launch Full 200-Question Simulated Real Exam
            </button>
          </div>
        </div>

        {/* Official Blueprint Verification Card */}
        <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 shadow-sm">
          <div className="flex items-center gap-2 font-bold text-sm mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            Exact Domain Distribution Inside Simulated Exam
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {DOMAINS.map((d) => (
              <div
                key={d.id}
                className="p-2.5 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200/60 dark:border-emerald-900/40"
              >
                <div className="font-semibold truncate">{d.shortName}</div>
                <div className="font-mono-code text-emerald-800 dark:text-emerald-400 font-bold mt-0.5">
                  {d.weight}% ({d.examQuestions} Qs)
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    )
  }

  // 2. PRE-SUBMIT REVIEW SCREEN
  if (mode === 'review') {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-[#142F23] text-white px-5 py-3.5 flex items-center justify-between shadow-md">
          <div className="font-bold text-sm">
            Pearson VUE Exam Review Screen • {examType === 'simulated-200' ? '200-Q Real Simulation' : '100-Q Mock'}
          </div>
          <div className="flex items-center gap-2 font-mono-code text-sm bg-black/30 px-3 py-1 rounded-lg">
            <Clock className="w-4 h-4 text-amber-300" />
            {formatTimer(secondsLeft)}
          </div>
        </header>

        <div className="max-w-5xl w-full mx-auto p-6 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold">Review Before Final Submission</h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
                <div className="font-mono-code text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  {answeredCount}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Answered</div>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
                <div className="font-mono-code text-2xl font-bold text-rose-700 dark:text-rose-400">
                  {unansweredCount}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Unanswered</div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
                <div className="font-mono-code text-2xl font-bold text-amber-700 dark:text-amber-400">
                  {flagged.size}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Flagged for Review</div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 text-xs flex items-center gap-2 text-amber-950 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                There is NO penalty for guessing on the ISA exam! Never leave any of your {unansweredCount} unanswered questions blank.
              </div>
            )}

            <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-16 gap-1.5 max-h-[340px] overflow-y-auto p-1">
              {questions.map((q, idx) => {
                const isAns = answers[q.id] !== undefined
                const isFlg = flagged.has(q.id)
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIdx(idx)
                      setMode('running')
                    }}
                    className={`h-9 rounded-lg text-xs font-mono-code font-bold border transition cursor-pointer relative ${
                      isFlg
                        ? 'bg-amber-100 border-amber-500 text-amber-950'
                        : isAns
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-[#0D1612] border-slate-300 dark:border-emerald-900 text-slate-500'
                    }`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-3 border-t border-slate-100 dark:border-emerald-900">
              <button
                onClick={() => setMode('running')}
                className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-emerald-950 font-bold text-sm cursor-pointer"
              >
                ← Return to Exam
              </button>
              <button
                onClick={submitExam}
                className="px-6 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-sm shadow-md cursor-pointer"
              >
                Submit Final Exam &amp; Grade Now
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 3. POST-EXAM DIAGNOSTIC REPORT
  if (mode === 'results' && result) {
    const avgSec = Math.round(result.durationSeconds / Math.max(1, result.totalQuestions))
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div
          className={`rounded-3xl p-7 text-white shadow-xl ${
            result.passed
              ? 'bg-gradient-to-br from-[#143326] to-[#1E563F]'
              : 'bg-gradient-to-br from-[#4C1D24] to-[#7F1D1D]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15">
                {result.passed ? 'OFFICIAL RESULT: PASS ✓' : 'OFFICIAL RESULT: DID NOT PASS'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Scored Result: {result.scoredPercent}%
              </h2>
              <p className="text-sm opacity-90">
                ISA Passing Requirement: <strong>76%</strong> • Raw Total: {result.correctCount}/{result.totalQuestions} ({result.rawPercent}%)
                {examType === 'simulated-200' && ' • 180 scored items + 20 excluded pretest items'}
              </p>
            </div>

            <div className="text-right space-y-1 font-mono-code text-xs bg-black/25 p-4 rounded-2xl">
              <div>Time Used: {formatTimer(result.durationSeconds)}</div>
              <div>Avg Pace: {avgSec} sec / question</div>
              <div>Missed Items: {result.missedQuestionIds.length}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <button
              onClick={() => setMode('idle')}
              className="px-4 py-2.5 rounded-xl bg-white text-[#14231B] font-bold text-sm cursor-pointer"
            >
              Return to Exam Lobby
            </button>
          </div>
        </div>

        {/* 10-Domain Official Score Report */}
        <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-xl font-bold">
            Domain-by-Domain Diagnostic Score Report
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.domainBreakdown.map((b) => {
              const d = DOMAIN_MAP[b.domainId]
              const ok = b.percent >= ISA_PASSING_SCORE
              return (
                <div
                  key={b.domainId}
                  className="p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200/70 dark:border-emerald-900/50 space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span>
                      {d.number}. {d.name} ({d.weight}%)
                    </span>
                    <span className={ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600'}>
                      {b.percent}% ({b.correct}/{b.total})
                    </span>
                  </div>
                  <div className="relative h-2 rounded-full bg-slate-200 dark:bg-emerald-950 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${b.percent}%`,
                        backgroundColor: ok ? '#10B981' : '#E11D48',
                      }}
                    />
                    <div className="absolute top-0 bottom-0 w-px bg-slate-500" style={{ left: '76%' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Detailed Question Review */}
        <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold">
              Item Review ({reviewQuestions.length} Questions)
            </h3>
            <div className="flex gap-1.5">
              <button
                onClick={() => setReviewMissedOnly(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  reviewMissedOnly ? 'bg-rose-700 text-white' : 'bg-slate-100 dark:bg-[#0D1612]'
                }`}
              >
                Missed Only ({result.missedQuestionIds.length})
              </button>
              <button
                onClick={() => setReviewMissedOnly(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  !reviewMissedOnly ? 'bg-[#1B4332] text-white' : 'bg-slate-100 dark:bg-[#0D1612]'
                }`}
              >
                All Items ({questions.length})
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
            {reviewQuestions.map((q) => {
              const userAns = answers[q.id]
              const isCorrect = userAns === q.correctIndex
              const isPre = pretestIds.has(q.id)
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900 space-y-2 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">
                      {DOMAIN_MAP[q.domainId].shortName} • {q.reference}
                    </span>
                    <div className="flex items-center gap-2">
                      {isPre && (
                        <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-mono-code">
                          Unscored Pretest Item
                        </span>
                      )}
                      {isCorrect ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="text-rose-600 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />{' '}
                          {userAns === undefined ? 'Unanswered' : 'Incorrect'}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="font-semibold">{q.stem}</p>
                  {!isCorrect && userAns !== undefined && (
                    <div className="text-xs text-rose-700 dark:text-rose-300">
                      Your answer: {q.options[userAns]}
                    </div>
                  )}
                  <div className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">
                    Correct answer: {q.options[q.correctIndex]}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    )
  }

  // 4. ACTIVE PEARSON VUE TEST-CENTER RUNNER
  const q = questions[currentIdx]
  const isFlagged = flagged.has(q.id)
  const struckList = struck[q.id] ?? []
  const lowTime = secondsLeft < 600 // < 10 min warning

  return (
    <div className="min-h-screen flex flex-col">
      {/* Authentic Test-Center Top Bar */}
      <header className="sticky top-0 z-30 bg-[#142F23] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm tracking-tight">
            ISA Certified Arborist® — {examType === 'simulated-200' ? 'Real Exam Simulation' : 'Mock Exam'}
          </span>
          <span className="hidden sm:inline text-xs font-mono-code px-2.5 py-0.5 rounded bg-white/15">
            Item {currentIdx + 1} / {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`flex items-center gap-1.5 font-mono-code text-sm font-bold px-3 py-1.5 rounded-lg ${
              lowTime ? 'bg-rose-600 animate-pulse' : 'bg-black/30 text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(secondsLeft)}
          </div>

          <button
            onClick={() => toggleFlag(q.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              isFlagged ? 'bg-amber-400 text-[#14231B]' : 'bg-white/15 hover:bg-white/25'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            {isFlagged ? 'Flagged' : 'Flag'}
          </button>

          <button
            onClick={() => setShowNavigator((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Navigator ({answeredCount}/{questions.length})
          </button>

          <button
            onClick={() => setMode('review')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-[#14231B] cursor-pointer"
          >
            Review &amp; End
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-24 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Question Area */}
        <div className={`${showNavigator ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-5`}>
          <div className="rounded-3xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-5 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono-code font-semibold">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span>Right-click or click strike icon to eliminate choices</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
              {q.stem}
            </h2>

            <div className="space-y-3">
              {q.options.map((opt, i) => {
                const selected = answers[q.id] === i
                const isStruck = struckList.includes(i)
                return (
                  <div
                    key={i}
                    onContextMenu={(e) => {
                      e.preventDefault()
                      toggleStrike(q.id, i)
                    }}
                    className={`flex items-center gap-2 rounded-2xl border p-4 transition ${
                      selected
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-[#1B4332] ring-2 ring-emerald-500/40'
                        : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900 hover:border-emerald-500'
                    }`}
                  >
                    <button
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                      className="flex-1 flex items-start gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono-code font-bold shrink-0 ${
                          selected
                            ? 'bg-[#1B4332] text-white'
                            : 'bg-white dark:bg-[#13201A] border border-slate-300 dark:border-emerald-800'
                        }`}
                      >
                        {['A', 'B', 'C', 'D'][i]}
                      </span>
                      <span
                        className={`text-sm sm:text-base leading-relaxed pt-0.5 ${
                          isStruck ? 'line-through opacity-45' : ''
                        }`}
                      >
                        {opt}
                      </span>
                    </button>
                    <button
                      onClick={() => toggleStrike(q.id, i)}
                      title="Strike through option"
                      className={`p-1.5 rounded-lg cursor-pointer ${
                        isStruck
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:bg-slate-200 dark:hover:bg-emerald-900'
                      }`}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="hidden sm:flex items-center justify-between pt-4 border-t border-slate-100 dark:border-emerald-900">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0D1612] font-bold text-sm disabled:opacity-40 cursor-pointer"
              >
                ← Previous
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="px-6 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-sm cursor-pointer"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={() => setMode('review')}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm cursor-pointer"
                >
                  Go to Review Screen →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Mobile Thumb Navigation Bar during Exam */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#0B1410]/95 backdrop-blur-md border-t border-slate-200 dark:border-emerald-900 px-4 py-2.5 pb-safe flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
          <button
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-[#13201A] font-bold text-sm disabled:opacity-40 cursor-pointer"
          >
            ← Prev
          </button>
          {currentIdx < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="flex-[1.5] py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm cursor-pointer"
            >
              Next ({currentIdx + 2}/{questions.length}) →
            </button>
          ) : (
            <button
              onClick={() => setMode('review')}
              className="flex-[1.5] py-3 rounded-xl bg-amber-500 text-[#14231B] font-bold text-sm cursor-pointer"
            >
              Review &amp; Submit →
            </button>
          )}
        </div>

        {/* Slide-In Question Palette */}
        {showNavigator && (
          <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-4 shadow-sm space-y-3">
            <div className="flex gap-1 text-[11px]">
              {(
                [
                  ['all', `All (${questions.length})`],
                  ['unanswered', `Blank (${unansweredCount})`],
                  ['flagged', `Flag (${flagged.size})`],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => setNavFilter(k)}
                  className={`flex-1 py-1.5 rounded-lg font-bold cursor-pointer ${
                    navFilter === k
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-slate-100 dark:bg-[#0D1612] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-6 gap-1.5 max-h-[55vh] overflow-y-auto pr-1">
              {questions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined
                const isFlg = flagged.has(item.id)
                if (navFilter === 'unanswered' && isAns) return null
                if (navFilter === 'flagged' && !isFlg) return null
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg text-xs font-mono-code font-bold border cursor-pointer ${
                      idx === currentIdx
                        ? 'ring-2 ring-slate-900 dark:ring-white bg-sky-600 text-white border-sky-600'
                        : isFlg
                        ? 'bg-amber-100 border-amber-500 text-amber-950'
                        : isAns
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900 text-slate-500'
                    }`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
