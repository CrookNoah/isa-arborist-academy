import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Award,
  Bot,
  CheckCircle2,
  Clock,
  Flag,
  Gauge,
  Grid3X3,
  Play,
  ShieldCheck,
  Strikethrough,
  Trash2,
  XCircle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import { ALL_QUESTIONS, buildProportionalExam } from '../data/questions'
import { useProgress } from '../store/useProgress'
import type {
  ActiveExamSnapshot,
  AITutorSeed,
  AttemptRecord,
  DomainScoreBreakdown,
  ExamForm,
  Question,
} from '../types'

const ACTIVE_EXAM_STORAGE_KEY = 'arborcert-active-exam-v1'
const TARGET_MIN_PER_QUESTION = 1.05

const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
)

function loadActiveExamSnapshot(): ActiveExamSnapshot | null {
  try {
    const raw = localStorage.getItem(ACTIVE_EXAM_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ActiveExamSnapshot>
    if (
      !parsed ||
      !Array.isArray(parsed.questionIds) ||
      parsed.questionIds.length === 0 ||
      typeof parsed.secondsLeft !== 'number' ||
      parsed.secondsLeft <= 0
    ) {
      return null
    }
    const validIds = parsed.questionIds.filter((id) => Boolean(QUESTION_BY_ID[id]))
    if (validIds.length === 0) return null
    return {
      examType: parsed.examType === 'mock-100' ? 'mock-100' : 'simulated-200',
      selectedForm:
        parsed.selectedForm === 'B' || parsed.selectedForm === 'mixed'
          ? parsed.selectedForm
          : 'A',
      questionIds: validIds,
      pretestIds: Array.isArray(parsed.pretestIds) ? parsed.pretestIds : [],
      currentIdx: Math.max(
        0,
        Math.min(validIds.length - 1, parsed.currentIdx ?? 0)
      ),
      answers: parsed.answers ?? {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      struck: parsed.struck ?? {},
      secondsLeft: parsed.secondsLeft,
      totalDuration:
        typeof parsed.totalDuration === 'number' && parsed.totalDuration > 0
          ? parsed.totalDuration
          : parsed.examType === 'mock-100'
          ? 105 * 60
          : 210 * 60,
      savedAt: parsed.savedAt ?? Date.now(),
    }
  } catch {
    return null
  }
}

function saveActiveExamSnapshot(snapshot: ActiveExamSnapshot): void {
  try {
    localStorage.setItem(ACTIVE_EXAM_STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // ignore storage quota errors
  }
}

function clearActiveExamSnapshot(): void {
  try {
    localStorage.removeItem(ACTIVE_EXAM_STORAGE_KEY)
  } catch {
    // ignore
  }
}

interface ExamSimulatorProps {
  onExamActiveChange: (active: boolean) => void
  onAskTutor?: (seed: AITutorSeed) => void
}

function formatTimer(sec: number): string {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function buildExamTutorSeed(q: Question, userAns?: number): AITutorSeed {
  const chosenLabel =
    userAns !== undefined ? q.options[userAns] : 'Left blank / unanswered'
  return {
    title: `${DOMAIN_MAP[q.domainId].shortName}: ${q.topic}`,
    domainId: q.domainId,
    prompt: [
      'Break down this simulated ISA Certified Arborist exam question and contrast any field-habit distractor with the official textbook/ANSI rule:',
      `Question: ${q.stem}`,
      `My Exam Answer: ${chosenLabel}`,
      `Official Correct Answer: ${q.options[q.correctIndex]}`,
      `Reference: ${q.reference}`,
      `Explanation: ${q.explanation}`,
    ].join('\n'),
  }
}

const EXAM_FORM_OPTIONS: {
  id: ExamForm
  title: string
  badge: string
  desc: string
}[] = [
  {
    id: 'A',
    title: 'Form A — 200 Qs',
    badge: 'STANDARD BLUEPRINT A',
    desc: 'Fixed non-overlapping Form A pool matching exact 30/28/22/22/18/18/18/18/14/12 ISA domain quotas.',
  },
  {
    id: 'B',
    title: 'Form B — 200 Qs',
    badge: 'ALTERNATE BLUEPRINT B',
    desc: '200 brand-new parallel scenario questions with zero item overlap against Form A.',
  },
  {
    id: 'mixed',
    title: 'Mixed Adaptive Pool — 400 Qs',
    badge: 'COMBINED 400-Q POOL',
    desc: 'Draws proportionally across the entire 400-question Form A + Form B bank for high-variety retakes.',
  },
]

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  onExamActiveChange,
  onAskTutor,
}) => {
  const { recordAttempt, recordQuestionAnswer } = useProgress()

  const [mode, setMode] = useState<'idle' | 'running' | 'review' | 'results'>('idle')
  const [selectedForm, setSelectedForm] = useState<ExamForm>('A')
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
  const [savedSnapshot, setSavedSnapshot] = useState<ActiveExamSnapshot | null>(() =>
    loadActiveExamSnapshot()
  )

  useEffect(() => {
    onExamActiveChange(mode === 'running' || mode === 'review')
    return () => onExamActiveChange(false)
  }, [mode, onExamActiveChange])

  // Ref to latest secondsLeft for snapshot persistence without churning effects every second
  const secondsLeftRef = useRef(secondsLeft)
  secondsLeftRef.current = secondsLeft

  const submitExam = useCallback(() => {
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
      examForm: selectedForm,
      date: Date.now(),
      durationSeconds: Math.max(1, totalDuration - secondsLeftRef.current),
      totalQuestions: questions.length,
      correctCount: rawCorrect,
      rawPercent,
      scoredPercent,
      passed: scoredPercent >= ISA_PASSING_SCORE,
      domainBreakdown,
      missedQuestionIds: missed,
    }

    clearActiveExamSnapshot()
    setSavedSnapshot(null)
    recordAttempt(attempt)
    setResult(attempt)
    setMode('results')
  }, [
    questions,
    answers,
    pretestIds,
    examType,
    selectedForm,
    totalDuration,
    recordAttempt,
    recordQuestionAnswer,
  ])

  const submitExamRef = useRef(submitExam)
  submitExamRef.current = submitExam

  // Timer interval: depends ONLY on [mode] to avoid per-second teardown/recreation churn
  useEffect(() => {
    if (mode !== 'running' && mode !== 'review') return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [mode])

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if ((mode === 'running' || mode === 'review') && secondsLeft === 0 && questions.length > 0) {
      submitExamRef.current()
    }
  }, [mode, secondsLeft, questions.length])

  // Persist active exam snapshot on every answer, flag, strike, or question navigation
  const persistCurrentExam = useCallback(() => {
    if (mode !== 'running' && mode !== 'review') return
    if (questions.length === 0) return
    saveActiveExamSnapshot({
      examType,
      selectedForm,
      questionIds: questions.map((q) => q.id),
      pretestIds: Array.from(pretestIds),
      currentIdx,
      answers,
      flaggedIds: Array.from(flagged),
      struck,
      secondsLeft: secondsLeftRef.current,
      totalDuration,
      savedAt: Date.now(),
    })
  }, [
    mode,
    questions,
    examType,
    selectedForm,
    pretestIds,
    currentIdx,
    answers,
    flagged,
    struck,
    totalDuration,
  ])

  useEffect(() => {
    persistCurrentExam()
  }, [persistCurrentExam])

  // Periodic + beforeunload clock snapshot while exam is active
  const persistRef = useRef(persistCurrentExam)
  persistRef.current = persistCurrentExam
  useEffect(() => {
    if (mode !== 'running' && mode !== 'review') return
    const id = window.setInterval(() => persistRef.current(), 10000)
    const onBeforeUnload = () => persistRef.current()
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => {
      window.clearInterval(id)
      window.removeEventListener('beforeunload', onBeforeUnload)
    }
  }, [mode])

  const startExam = (type: 'mock-100' | 'simulated-200') => {
    const count = type === 'simulated-200' ? 200 : 100
    const duration = type === 'simulated-200' ? 210 * 60 : 105 * 60
    const examQs = buildProportionalExam(count, selectedForm)

    const pretest = new Set<string>()
    if (type === 'simulated-200') {
      const indices = new Set<number>()
      while (indices.size < 20 && indices.size < examQs.length) {
        indices.add(Math.floor(Math.random() * examQs.length))
      }
      indices.forEach((idx) => pretest.add(examQs[idx].id))
    }

    clearActiveExamSnapshot()
    setSavedSnapshot(null)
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

  const resumeSavedExam = () => {
    if (!savedSnapshot) return
    const restoredQs = savedSnapshot.questionIds
      .map((id) => QUESTION_BY_ID[id])
      .filter((q): q is Question => Boolean(q))
    if (restoredQs.length === 0) {
      clearActiveExamSnapshot()
      setSavedSnapshot(null)
      return
    }
    setExamType(savedSnapshot.examType)
    setSelectedForm(savedSnapshot.selectedForm)
    setQuestions(restoredQs)
    setPretestIds(new Set(savedSnapshot.pretestIds))
    setCurrentIdx(Math.min(savedSnapshot.currentIdx, restoredQs.length - 1))
    setAnswers(savedSnapshot.answers)
    setFlagged(new Set(savedSnapshot.flaggedIds))
    setStruck(savedSnapshot.struck)
    setSecondsLeft(savedSnapshot.secondsLeft)
    setTotalDuration(savedSnapshot.totalDuration)
    setShowNavigator(false)
    setResult(null)
    setSavedSnapshot(null)
    setMode('running')
  }

  const discardSavedExam = () => {
    clearActiveExamSnapshot()
    setSavedSnapshot(null)
  }

  const toggleFlag = useCallback((qId: string) => {
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(qId)) next.delete(qId)
      else next.add(qId)
      return next
    })
  }, [])

  const toggleStrike = (qId: string, optIdx: number) => {
    setStruck((prev) => {
      const list = prev[qId] ?? []
      return {
        ...prev,
        [qId]: list.includes(optIdx)
          ? list.filter((x) => x !== optIdx)
          : [...list, optIdx],
      }
    })
  }

  // Keyboard shortcuts during active exam: 1-4 answer, F flag, ArrowLeft/ArrowRight nav
  useEffect(() => {
    if (mode !== 'running' || questions.length === 0) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return
      }
      const activeQ = questions[currentIdx]
      if (!activeQ) return

      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        const optIdx = Number(e.key) - 1
        setAnswers((prev) => ({ ...prev, [activeQ.id]: optIdx }))
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        toggleFlag(activeQ.id)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentIdx((i) => Math.max(0, i - 1))
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode, questions, currentIdx, toggleFlag])

  const answeredCount = Object.keys(answers).length
  const unansweredCount = questions.length - answeredCount

  const reviewQuestions = useMemo(() => {
    if (!result) return []
    return reviewMissedOnly
      ? questions.filter((q) => result.missedQuestionIds.includes(q.id))
      : questions
  }, [questions, result, reviewMissedOnly])

  const formALength = ALL_QUESTIONS.filter((q) => (q.form ?? 'A') === 'A').length
  const formBLength = ALL_QUESTIONS.filter((q) => q.form === 'B').length

  // 1. LAUNCH LOBBY
  if (mode === 'idle') {
    return (
      <div className="space-y-6">
        <header>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            PEARSON VUE TESTING ENVIRONMENT · {ALL_QUESTIONS.length}-ITEM MASTER BANK
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
            <Award className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
            ISA Exam Simulator (Forms A, B &amp; Adaptive)
          </h1>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
            Strict countdown timer, distractor strikethrough, item review flags, and 180-scored / 20-pretest official domain grading.
          </p>
        </header>

        {/* Resume / Discard Interrupted Exam Banner */}
        {savedSnapshot && (
          <section
            role="region"
            aria-label="In-progress exam recovery"
            className="rounded-xl bg-[#B45309]/12 dark:bg-[#B45309]/20 border border-[#B45309]/50 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
                SAVED EXAM SESSION DETECTED
              </div>
              <div className="font-display font-bold text-base sm:text-lg">
                {savedSnapshot.examType === 'simulated-200'
                  ? 'Full 200-Question Exam'
                  : '100-Question Mock'}{' '}
                · Form {savedSnapshot.selectedForm.toUpperCase()}
              </div>
              <div className="text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#C8DDD2]">
                Answered {Object.keys(savedSnapshot.answers).length}/
                {savedSnapshot.questionIds.length} · Clock left:{' '}
                {formatTimer(savedSnapshot.secondsLeft)} · Flagged:{' '}
                {savedSnapshot.flaggedIds.length}
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={resumeSavedExam}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Resume Exam
              </button>
              <button
                type="button"
                onClick={discardSavedExam}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#991B1B] text-[#991B1B] dark:text-[#FCA5A5] font-bold text-xs cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Discard
              </button>
            </div>
          </section>
        )}

        {/* Exam Form Selector */}
        <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold">
                1. Select Examination Form
              </h2>
              <p className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
                Choose between two distinct 200-question forms or draw proportionally from the combined pool.
              </p>
            </div>
            <span className="text-xs font-mono-code tabular-nums px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
              Form A: {formALength} · Form B: {formBLength}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Exam Form Selector"
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {EXAM_FORM_OPTIONS.map((opt) => {
              const active = selectedForm === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedForm(opt.id)}
                  className={`text-left p-4 rounded-xl border transition cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-[#163828] text-white border-[#163828]'
                      : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded ${
                        active
                          ? 'bg-[#B45309] text-white'
                          : 'bg-[#FFFFFF] dark:bg-[#121D17] text-[#B45309] dark:text-[#FCD34D] border border-[#D8D5CA] dark:border-[#1F3329]'
                      }`}
                    >
                      {opt.badge}
                    </span>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#86EFAC]" />}
                  </div>
                  <div className="font-display font-bold text-base">{opt.title}</div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? 'text-[#C8DDD2]' : 'text-[#4A5950] dark:text-[#98ADA2]'
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        {/* Exam Mode Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Half-Length Mock */}
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex px-2.5 py-1 rounded-md text-[11px] font-mono-code font-bold bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[#163828] dark:text-[#86EFAC]">
                HALF-LENGTH BENCHMARK · WEEKS 3–4
              </span>
              <h2 className="font-display text-2xl font-bold">
                100-Question Proportional Mock
              </h2>
              <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                100 proportionally weighted items drawn from{' '}
                <strong>
                  {selectedForm === 'mixed'
                    ? 'Mixed 400-Q Pool'
                    : `Form ${selectedForm}`}
                </strong>{' '}
                across all 10 official ISA domains in 1 hour 45 minutes.
              </p>
              <div className="grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                  <div className="font-mono-code tabular-nums font-bold text-lg">100</div>
                  <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">Items</div>
                </div>
                <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                  <div className="font-mono-code tabular-nums font-bold text-lg">1h 45m</div>
                  <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">Timer</div>
                </div>
                <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                  <div className="font-mono-code tabular-nums font-bold text-lg">76%</div>
                  <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">Pass Mark</div>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startExam('mock-100')}
              className="w-full min-h-[48px] py-3 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm transition cursor-pointer"
            >
              Launch 100-Q Mock ({selectedForm === 'mixed' ? 'Mixed Pool' : `Form ${selectedForm}`})
            </button>
          </div>

          {/* Full Simulated Real ISA Exam */}
          <div className="rounded-xl bg-[#163828] text-white border border-[#0F291D] p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex px-2.5 py-1 rounded-md text-[11px] font-mono-code font-bold bg-[#0F291D] text-[#FCD34D] border border-[#2C5642]">
                OFFICIAL PEARSON VUE BLUEPRINT · WEEKS 5–6
              </span>
              <h2 className="font-display text-2xl font-bold">
                Full 200-Question Simulated ISA Exam
              </h2>
              <p className="text-sm text-[#C8DDD2] leading-relaxed">
                Exact test-day specification from{' '}
                <strong className="text-white">
                  {selectedForm === 'mixed'
                    ? 'Mixed 400-Q Pool'
                    : `Form ${selectedForm}`}
                </strong>
                : 30 Safety, 28 Pruning, 22 Biology, 22 Risk, 18 ID, 18 Installation, 18 Diagnosis, 18 Construction, 14 Soil, 12 Urban — <strong>3h 30m</strong>, 180 scored + 20 unlabeled pretest items.
              </p>
              <div className="grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="p-3 rounded-lg bg-[#0F291D] border border-[#2C5642]">
                  <div className="font-mono-code tabular-nums font-bold text-lg text-[#FCD34D]">
                    200
                  </div>
                  <div className="text-[11px] text-[#C8DDD2]">180 + 20 Pre</div>
                </div>
                <div className="p-3 rounded-lg bg-[#0F291D] border border-[#2C5642]">
                  <div className="font-mono-code tabular-nums font-bold text-lg text-[#FCD34D]">
                    3h 30m
                  </div>
                  <div className="text-[11px] text-[#C8DDD2]">Strict Clock</div>
                </div>
                <div className="p-3 rounded-lg bg-[#0F291D] border border-[#2C5642]">
                  <div className="font-mono-code tabular-nums font-bold text-lg text-[#FCD34D]">
                    76%
                  </div>
                  <div className="text-[11px] text-[#C8DDD2]">Scaled Pass</div>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startExam('simulated-200')}
              className="w-full min-h-[48px] py-3 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm transition cursor-pointer"
            >
              Launch Full 200-Q Exam ({selectedForm === 'mixed' ? 'Mixed Pool' : `Form ${selectedForm}`})
            </button>
          </div>
        </div>

        {/* Official Blueprint Verification Ledger */}
        <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5">
          <div className="flex items-center gap-2 font-bold text-sm mb-3">
            <ShieldCheck className="w-4 h-4 text-[#163828] dark:text-[#86EFAC]" />
            Official 200-Item Domain Quota Distribution
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {DOMAINS.map((d) => (
              <div
                key={d.id}
                className="p-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]"
              >
                <div className="font-semibold truncate">
                  {d.number}. {d.shortName}
                </div>
                <div className="font-mono-code tabular-nums text-[#163828] dark:text-[#86EFAC] font-bold mt-0.5">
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
        <header className="sticky top-0 z-30 bg-[#163828] text-white px-5 py-3 flex items-center justify-between border-b border-[#0F291D]">
          <div className="font-bold text-sm font-mono-code">
            EXAM REVIEW · {examType === 'simulated-200' ? '200-Q' : '100-Q'} · FORM{' '}
            {selectedForm.toUpperCase()}
          </div>
          <div className="flex items-center gap-2 font-mono-code tabular-nums text-sm bg-[#0F291D] px-3 py-1.5 rounded-lg border border-[#2C5642]">
            <Clock className="w-4 h-4 text-[#FCD34D]" />
            {formatTimer(secondsLeft)}
          </div>
        </header>

        <div className="max-w-5xl w-full mx-auto p-5 sm:p-6 space-y-6">
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold">
              Pre-Submission Item Audit
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="font-mono-code tabular-nums text-2xl font-bold text-[#15803D] dark:text-[#86EFAC]">
                  {answeredCount}
                </div>
                <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">Answered</div>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="font-mono-code tabular-nums text-2xl font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                  {unansweredCount}
                </div>
                <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">Unanswered</div>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]">
                <div className="font-mono-code tabular-nums text-2xl font-bold text-[#B45309] dark:text-[#FCD34D]">
                  {flagged.size}
                </div>
                <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">Flagged</div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="p-3.5 rounded-lg bg-[#B45309]/12 border border-[#B45309]/40 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0" />
                <span>
                  ISA scoring carries <strong>zero penalty for guessing</strong>. Complete all{' '}
                  <strong className="font-mono-code">{unansweredCount}</strong> blank items before submitting.
                </span>
              </div>
            )}

            <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-16 gap-1.5 max-h-[340px] overflow-y-auto p-1">
              {questions.map((q, idx) => {
                const isAns = answers[q.id] !== undefined
                const isFlg = flagged.has(q.id)
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx)
                      setMode('running')
                    }}
                    className={`h-9 rounded-md text-xs font-mono-code tabular-nums font-bold border transition cursor-pointer ${
                      isFlg
                        ? 'bg-[#B45309] border-[#B45309] text-white'
                        : isAns
                        ? 'bg-[#163828] text-white border-[#163828]'
                        : 'bg-[#FFFFFF] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-3 border-t border-[#D8D5CA] dark:border-[#1F3329]">
              <button
                type="button"
                onClick={() => setMode('running')}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] font-bold text-sm cursor-pointer"
              >
                ← Return to Items
              </button>
              <button
                type="button"
                onClick={submitExam}
                className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm cursor-pointer"
              >
                Submit Final Exam &amp; Score
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 3. POST-EXAM DIAGNOSTIC REPORT
  if (mode === 'results' && result) {
    const avgSec = Math.round(
      result.durationSeconds / Math.max(1, result.totalQuestions)
    )
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div
          className={`rounded-xl p-6 sm:p-7 text-white border ${
            result.passed
              ? 'bg-[#163828] border-[#0F291D]'
              : 'bg-[#7F1D1D] border-[#450A0A]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-mono-code font-bold uppercase tracking-wider bg-black/25">
                {result.passed ? 'OFFICIAL RESULT: PASS ✓' : 'OFFICIAL RESULT: BELOW 76%'} · FORM{' '}
                {(result.examForm ?? selectedForm).toUpperCase()}
              </span>
              <h2 className="font-mono-code tabular-nums text-3xl sm:text-4xl font-bold">
                Scored Result: {result.scoredPercent}%
              </h2>
              <p className="text-sm opacity-90 font-mono-code tabular-nums">
                Pass Mark: 76% · Raw: {result.correctCount}/{result.totalQuestions} (
                {result.rawPercent}%)
                {examType === 'simulated-200' && ' · 180 scored + 20 pretest'}
              </p>
            </div>

            <div className="text-right space-y-1 font-mono-code tabular-nums text-xs bg-black/25 p-4 rounded-lg border border-white/15">
              <div>Elapsed: {formatTimer(result.durationSeconds)}</div>
              <div>Pace: {avgSec}s / item</div>
              <div>Missed: {result.missedQuestionIds.length} items</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => setMode('idle')}
              className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#F4F2EC] text-[#14231B] font-bold text-sm cursor-pointer"
            >
              Return to Exam Lobby
            </button>
          </div>
        </div>

        {/* 10-Domain Official Score Report */}
        <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-xl font-bold">
            10-Domain Diagnostic Score Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.domainBreakdown.map((b) => {
              const d = DOMAIN_MAP[b.domainId]
              const ok = b.percent >= ISA_PASSING_SCORE
              return (
                <div
                  key={b.domainId}
                  className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-bold gap-2">
                    <span className="truncate">
                      {d.number}. {d.name} ({d.weight}%)
                    </span>
                    <span
                      className={`font-mono-code tabular-nums shrink-0 ${
                        ok
                          ? 'text-[#15803D] dark:text-[#86EFAC]'
                          : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                      }`}
                    >
                      {b.percent}% ({b.correct}/{b.total})
                    </span>
                  </div>
                  <div className="relative h-2 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
                    <div
                      className="h-full"
                      style={{
                        width: `${b.percent}%`,
                        backgroundColor: ok ? '#15803D' : '#B91C1C',
                      }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-px bg-[#14231B]/60 dark:bg-white/60"
                      style={{ left: '76%' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Detailed Question Review + Ask AI Coach Why */}
        <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold">
              Item Explanation Ledger ({reviewQuestions.length})
            </h3>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setReviewMissedOnly(true)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold cursor-pointer ${
                  reviewMissedOnly
                    ? 'bg-[#991B1B] text-white'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                Missed ({result.missedQuestionIds.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewMissedOnly(false)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold cursor-pointer ${
                  !reviewMissedOnly
                    ? 'bg-[#163828] text-white'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                All ({questions.length})
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {reviewQuestions.map((q) => {
              const userAns = answers[q.id]
              const isCorrect = userAns === q.correctIndex
              const isPre = pretestIds.has(q.id)
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-2 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-code font-bold text-[#163828] dark:text-[#86EFAC]">
                      {DOMAIN_MAP[q.domainId].shortName} · {q.reference}
                      {q.form ? ` · Form ${q.form}` : ''}
                    </span>
                    <div className="flex items-center gap-2">
                      {isPre && (
                        <span className="px-2 py-0.5 rounded bg-[#E5E1D6] dark:bg-[#1F3329] text-[10px] font-mono-code">
                          Unscored Pretest
                        </span>
                      )}
                      {isCorrect ? (
                        <span className="text-[#15803D] dark:text-[#86EFAC] font-mono-code font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="text-[#B91C1C] dark:text-[#FCA5A5] font-mono-code font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />{' '}
                          {userAns === undefined ? 'Unanswered' : 'Incorrect'}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="font-semibold">{q.stem}</p>
                  {!isCorrect && userAns !== undefined && (
                    <div className="text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                      Your answer: {q.options[userAns]}
                    </div>
                  )}
                  <div className="text-xs text-[#15803D] dark:text-[#86EFAC] font-bold">
                    Official Answer: {q.options[q.correctIndex]}
                  </div>
                  <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                    {q.explanation}
                  </p>
                  {onAskTutor && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onAskTutor(buildExamTutorSeed(q, userAns))}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white text-xs font-bold cursor-pointer"
                      >
                        <Bot className="w-3.5 h-3.5 text-[#FCD34D]" />
                        Ask AI Coach Why
                      </button>
                    </div>
                  )}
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
  const lowTime = secondsLeft < 600
  const elapsedMinutes = Math.max(0, totalDuration - secondsLeft) / 60
  const paceMinPerQ = answeredCount > 0 ? elapsedMinutes / answeredCount : null
  const overPace =
    paceMinPerQ !== null && paceMinPerQ > TARGET_MIN_PER_QUESTION

  return (
    <div className="min-h-screen flex flex-col">
      {/* Test-Center Top Bar */}
      <header className="sticky top-0 z-30 bg-[#163828] text-white px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#0F291D]">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm tracking-tight">
            ISA Exam — Form {selectedForm.toUpperCase()}
          </span>
          <span className="hidden sm:inline text-xs font-mono-code tabular-nums px-2.5 py-0.5 rounded-md bg-[#0F291D] border border-[#2C5642]">
            Item {currentIdx + 1} / {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            title={`Current pacing vs ${TARGET_MIN_PER_QUESTION.toFixed(2)} min/Q ISA target`}
            className={`hidden md:flex items-center gap-1.5 font-mono-code tabular-nums text-xs font-bold px-2.5 py-1.5 rounded-lg border ${
              overPace
                ? 'bg-[#991B1B]/80 border-[#FCA5A5]/40 text-white'
                : 'bg-[#0F291D] border-[#2C5642] text-[#86EFAC]'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            {paceMinPerQ !== null ? `${paceMinPerQ.toFixed(2)}` : '--'} /{' '}
            {TARGET_MIN_PER_QUESTION.toFixed(2)}m/Q
          </div>

          <div
            className={`flex items-center gap-1.5 font-mono-code tabular-nums text-sm font-bold px-3 py-1.5 rounded-lg ${
              lowTime
                ? 'bg-[#991B1B] animate-pulse'
                : 'bg-[#0F291D] text-[#FCD34D] border border-[#2C5642]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(secondsLeft)}
          </div>

          <button
            type="button"
            onClick={() => toggleFlag(q.id)}
            aria-pressed={isFlagged}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              isFlagged
                ? 'bg-[#B45309] text-white'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            {isFlagged ? 'Flagged' : 'Flag'}
          </button>

          <button
            type="button"
            onClick={() => setShowNavigator((s) => !s)}
            aria-expanded={showNavigator}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            {answeredCount}/{questions.length}
          </button>

          <button
            type="button"
            onClick={() => setMode('review')}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#B45309] hover:bg-[#92400E] text-white cursor-pointer"
          >
            Review &amp; End
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-24 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Question Area */}
        <div
          className={`${showNavigator ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-5`}
        >
          <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5950] dark:text-[#98ADA2]">
              <span className="font-mono-code tabular-nums font-bold">
                ITEM {currentIdx + 1} OF {questions.length}
              </span>
              <span className="font-mono-code text-[11px]">
                Keys 1–4 Answer · F Flag · ←/→ Nav · Right-click Strike
              </span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
              {q.stem}
            </h2>

            <div className="space-y-2.5">
              {q.options.map((opt, i) => {
                const letter = ['A', 'B', 'C', 'D'][i]
                const selected = answers[q.id] === i
                const isStruck = struckList.includes(i)
                return (
                  <div
                    key={i}
                    onContextMenu={(e) => {
                      e.preventDefault()
                      toggleStrike(q.id, i)
                    }}
                    className={`flex items-center gap-2 rounded-lg border p-3.5 transition ${
                      selected
                        ? 'bg-[#163828]/10 dark:bg-[#1F3329] border-[#163828] dark:border-[#86EFAC]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                      className="flex-1 min-h-[42px] flex items-start gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-mono-code font-bold shrink-0 ${
                          selected
                            ? 'bg-[#163828] text-white'
                            : 'bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329]'
                        }`}
                      >
                        {letter}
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
                      type="button"
                      onClick={() => toggleStrike(q.id, i)}
                      aria-label={`Strikethrough option ${letter}`}
                      aria-pressed={isStruck}
                      className={`min-w-[36px] min-h-[36px] rounded-md flex items-center justify-center cursor-pointer ${
                        isStruck
                          ? 'bg-[#14231B] text-white'
                          : 'text-[#4A5950] hover:bg-[#E5E1D6] dark:hover:bg-[#1F3329]'
                      }`}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="hidden sm:flex items-center justify-between pt-4 border-t border-[#D8D5CA] dark:border-[#1F3329]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] font-bold text-sm disabled:opacity-40 cursor-pointer"
              >
                ← Previous
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm cursor-pointer"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMode('review')}
                  className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm cursor-pointer"
                >
                  Open Review Screen →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Mobile Thumb Navigation Bar during Exam */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFFFF] dark:bg-[#0E1713] border-t border-[#D8D5CA] dark:border-[#1F3329] px-4 py-2.5 pb-safe flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="flex-1 min-h-[46px] py-2.5 rounded-lg bg-[#F4F2EC] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] font-bold text-sm disabled:opacity-40 cursor-pointer"
          >
            ← Prev
          </button>
          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="flex-[1.5] min-h-[46px] py-2.5 rounded-lg bg-[#163828] text-white font-mono-code tabular-nums font-bold text-sm cursor-pointer"
            >
              Next ({currentIdx + 2}/{questions.length}) →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMode('review')}
              className="flex-[1.5] min-h-[46px] py-2.5 rounded-lg bg-[#B45309] text-white font-bold text-sm cursor-pointer"
            >
              Review &amp; Submit →
            </button>
          )}
        </div>

        {/* Question Navigator Palette */}
        {showNavigator && (
          <aside className="lg:col-span-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 space-y-3">
            <div className="flex gap-1 text-[11px] font-mono-code tabular-nums">
              {(
                [
                  ['all', `All (${questions.length})`],
                  ['unanswered', `Blank (${unansweredCount})`],
                  ['flagged', `Flag (${flagged.size})`],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setNavFilter(k)}
                  className={`flex-1 min-h-[34px] py-1.5 rounded-md font-bold cursor-pointer ${
                    navFilter === k
                      ? 'bg-[#163828] text-white'
                      : 'bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329]'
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
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-md text-xs font-mono-code tabular-nums font-bold border cursor-pointer ${
                      idx === currentIdx
                        ? 'bg-[#B45309] text-white border-[#B45309] ring-2 ring-[#14231B] dark:ring-white'
                        : isFlg
                        ? 'bg-[#B45309]/20 border-[#B45309] text-[#B45309] dark:text-[#FCD34D]'
                        : isAns
                        ? 'bg-[#163828] text-white border-[#163828]'
                        : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950]'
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
