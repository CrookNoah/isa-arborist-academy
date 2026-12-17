import React, { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Bot,
  CheckCircle2,
  Compass,
  Crosshair,
  Play,
  RotateCcw,
  ShieldAlert,
  Strikethrough,
  Target,
  XCircle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import {
  ALL_QUESTIONS,
  buildProportionalExam,
  shuffleArray,
  shuffleQuestionOptions,
} from '../data/questions'
import { playClearanceChime, playWrongBuzz } from '../services/alertEngine'
import { selectSniperQuestions } from '../services/sprintEngine'
import { useProgress } from '../store/useProgress'
import type {
  AITutorSeed,
  AttemptRecord,
  Difficulty,
  DomainId,
  DomainScoreBreakdown,
  ExamForm,
  Question,
} from '../types'

interface PracticeQuizProps {
  presetDomain?: DomainId
  presetMode?: string
  presetCount?: number
  onClearPreset: () => void
  onAskTutor?: (seed: AITutorSeed) => void
}

function buildQuestionTutorSeed(q: Question, chosenIdx?: number): AITutorSeed {
  const userChoice =
    chosenIdx !== undefined ? q.options[chosenIdx] : 'No option selected'
  return {
    title: `${DOMAIN_MAP[q.domainId].shortName}: ${q.topic}`,
    domainId: q.domainId,
    prompt: [
      'Explain why the official ISA Certified Arborist answer is right and break down any common crew/field-habit trap:',
      `Question: ${q.stem}`,
      `My Choice: ${userChoice}`,
      `Correct ISA Answer: ${q.options[q.correctIndex]}`,
      `Standard / Reference: ${q.reference}`,
      `Key Explanation: ${q.explanation}`,
    ].join('\n'),
  }
}

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({
  presetDomain,
  presetMode,
  presetCount,
  onClearPreset,
  onAskTutor,
}) => {
  const {
    progress,
    weakestDomains,
    missedQuestionIds,
    recordQuestionAnswer,
    toggleQuestionFlag,
    recordAttempt,
    getTodayLog,
    getTodayQuota,
  } = useProgress()

  // Setup state
  const [selectedDomains, setSelectedDomains] = useState<DomainId[]>(
    DOMAINS.map((d) => d.id)
  )
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [poolForm, setPoolForm] = useState<ExamForm>('mixed')
  const [questionCount, setQuestionCount] = useState<number>(15)
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true)

  // Active quiz state
  const [activeQuestions, setActiveQuestions] = useState<Question[] | null>(null)
  const [quizLabel, setQuizLabel] = useState<string>('Custom Practice Drill')
  const [quizModeType, setQuizModeType] = useState<'practice' | 'diagnostic'>('practice')
  const [isPenaltyDrill, setIsPenaltyDrill] = useState<boolean>(false)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [struck, setStruck] = useState<Record<string, number[]>>({})
  const [startedAt, setStartedAt] = useState<number>(Date.now())
  const [finishedAttempt, setFinishedAttempt] = useState<AttemptRecord | null>(null)

  const launchQuiz = (
    questions: Question[],
    label: string,
    modeType: 'practice' | 'diagnostic' = 'practice',
    penaltyDrill = false
  ) => {
    if (questions.length === 0) return
    if (penaltyDrill) {
      setInstantFeedback(true)
    }
    setActiveQuestions(questions.map(shuffleQuestionOptions))
    setQuizLabel(label)
    setQuizModeType(modeType)
    setIsPenaltyDrill(penaltyDrill)
    setIndex(0)
    setAnswers({})
    setStruck({})
    setStartedAt(Date.now())
    setFinishedAttempt(null)
  }

  const buildPenaltyQuestions = (requestedCount?: number): Question[] => {
    const targetCount = Math.max(
      5,
      requestedCount ?? progress.penalty.questionDebt ?? 10
    )
    const missedPool = shuffleArray(
      ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id))
    )
    const picked: Question[] = [...missedPool.slice(0, targetCount)]
    const pickedIds = new Set(picked.map((q) => q.id))

    if (picked.length < targetCount) {
      const topWeak = weakestDomains.slice(0, 3)
      const weakPool = ALL_QUESTIONS.filter(
        (q) => topWeak.includes(q.domainId) && !pickedIds.has(q.id)
      )
      const weakSelected = selectSniperQuestions(
        targetCount - picked.length,
        progress,
        weakPool
      )
      for (const q of weakSelected) {
        if (!pickedIds.has(q.id)) {
          picked.push(q)
          pickedIds.add(q.id)
        }
      }
    }

    if (picked.length < targetCount) {
      const remainingPool = ALL_QUESTIONS.filter((q) => !pickedIds.has(q.id))
      const extras = selectSniperQuestions(
        targetCount - picked.length,
        progress,
        remainingPool
      )
      picked.push(...extras)
    }

    return picked
  }

  useEffect(() => {
    if (!presetMode && !presetDomain) return

    if (presetMode === 'penalty-drill') {
      const qs = buildPenaltyQuestions(presetCount)
      launchQuiz(
        qs,
        `Penalty Box Drill (${qs.length} Qs · Pay Down Debt)`,
        'practice',
        true
      )
      onClearPreset()
    } else if (presetMode === 'sniper') {
      const count = Math.max(5, presetCount ?? 15)
      const qs = selectSniperQuestions(count, progress, ALL_QUESTIONS)
      launchQuiz(qs, `Weakness Sniper (${qs.length} Qs)`)
      onClearPreset()
    } else if (presetMode === 'mission') {
      const quota = getTodayQuota()
      const todayLog = getTodayLog()
      const remainingDaily = Math.max(
        5,
        quota.questionsTarget - todayLog.questionsAnswered
      )
      const targetCount = Math.max(1, presetCount ?? remainingDaily)
      const focusList: DomainId[] = presetDomain
        ? [presetDomain]
        : quota.focusDomains.length > 0
        ? quota.focusDomains
        : [weakestDomains[0]]
      const focusPool = ALL_QUESTIONS.filter((q) =>
        focusList.includes(q.domainId)
      )
      let qs = selectSniperQuestions(targetCount, progress, focusPool)
      if (qs.length < targetCount) {
        const used = new Set(qs.map((q) => q.id))
        const topUp = selectSniperQuestions(
          targetCount - qs.length,
          progress,
          ALL_QUESTIONS.filter((q) => !used.has(q.id))
        )
        qs = [...qs, ...topUp]
      }
      const focusNames = focusList
        .map((id) => DOMAIN_MAP[id]?.shortName ?? id)
        .join(' + ')
      launchQuiz(qs, `Daily Mission (${qs.length} Qs · ${focusNames})`)
      onClearPreset()
    } else if (presetDomain) {
      const pool = shuffleArray(
        ALL_QUESTIONS.filter((q) => q.domainId === presetDomain)
      )
      const qs =
        presetCount && presetCount > 0 ? pool.slice(0, presetCount) : pool
      launchQuiz(
        qs,
        `Domain Mastery: ${DOMAIN_MAP[presetDomain].name} (${qs.length} Qs)`
      )
      onClearPreset()
    } else if (presetMode === 'diagnostic') {
      const diagSize: 20 | 50 | 100 | 200 =
        presetCount === 50 || presetCount === 100 || presetCount === 200
          ? presetCount
          : 20
      launchQuiz(
        buildProportionalExam(diagSize, 'mixed'),
        `Baseline Diagnostic (${diagSize} Proportional Qs)`,
        'diagnostic'
      )
      onClearPreset()
    } else if (presetMode === 'missed' && missedQuestionIds.length > 0) {
      const pool = shuffleArray(
        ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id))
      )
      const qs =
        presetCount && presetCount > 0 ? pool.slice(0, presetCount) : pool
      launchQuiz(qs, `Missed Question Vault (${qs.length} Qs)`)
      onClearPreset()
    } else if (presetMode === 'weakest') {
      const top3 = weakestDomains.slice(0, 3)
      const count = presetCount && presetCount > 0 ? presetCount : 20
      const qs = shuffleArray(
        ALL_QUESTIONS.filter((q) => top3.includes(q.domainId))
      ).slice(0, count)
      launchQuiz(qs, `Priority Weakest Domains Drill (${qs.length} Qs)`)
      onClearPreset()
    }
  }, [presetDomain, presetMode, presetCount])

  const toggleDomain = (id: DomainId) => {
    setSelectedDomains((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const availablePool = ALL_QUESTIONS.filter(
    (q) =>
      selectedDomains.includes(q.domainId) &&
      (difficulty === 'all' || q.difficulty === difficulty) &&
      (poolForm === 'mixed' || (q.form ?? 'A') === poolForm)
  )

  const handleStartCustom = () => {
    const qs = shuffleArray(availablePool).slice(
      0,
      Math.min(questionCount, availablePool.length)
    )
    launchQuiz(qs, `Custom Drill (${qs.length} Qs)`)
  }

  const toggleStrike = (qId: string, optIdx: number) => {
    setStruck((prev) => {
      const list = prev[qId] ?? []
      return {
        ...prev,
        [qId]: list.includes(optIdx)
          ? list.filter((i) => i !== optIdx)
          : [...list, optIdx],
      }
    })
  }

  const handleSelectOption = (q: Question, optIdx: number) => {
    if (instantFeedback && answers[q.id] !== undefined) return
    const isCorrect = optIdx === q.correctIndex
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
    if (instantFeedback) {
      if (isPenaltyDrill) {
        if (!isCorrect && progress.sprint.harshAlerts) {
          playWrongBuzz(true)
        } else if (isCorrect && progress.penalty.questionDebt === 1) {
          playClearanceChime()
        }
      }
      recordQuestionAnswer(q.id, isCorrect)
    }
  }

  const finishQuiz = () => {
    if (!activeQuestions) return
    let correctCount = 0
    const missed: string[] = []
    const byDom: Record<string, { correct: number; total: number }> = {}

    for (const q of activeQuestions) {
      const ans = answers[q.id]
      const ok = ans === q.correctIndex
      if (!instantFeedback && ans !== undefined) {
        recordQuestionAnswer(q.id, ok)
      }
      if (ok) correctCount += 1
      else missed.push(q.id)

      if (!byDom[q.domainId]) byDom[q.domainId] = { correct: 0, total: 0 }
      byDom[q.domainId].total += 1
      if (ok) byDom[q.domainId].correct += 1
    }

    const domainBreakdown: DomainScoreBreakdown[] = Object.entries(byDom).map(
      ([domainId, stats]) => ({
        domainId: domainId as DomainId,
        correct: stats.correct,
        total: stats.total,
        percent: Math.round((stats.correct / stats.total) * 100),
      })
    )

    const pct = Math.round((correctCount / activeQuestions.length) * 100)
    const attempt: AttemptRecord = {
      id: `att-${Date.now()}`,
      mode: quizModeType,
      examForm: poolForm,
      date: Date.now(),
      durationSeconds: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
      totalQuestions: activeQuestions.length,
      correctCount,
      rawPercent: pct,
      scoredPercent: pct,
      passed: pct >= ISA_PASSING_SCORE,
      domainBreakdown,
      missedQuestionIds: missed,
    }
    recordAttempt(attempt)
    setFinishedAttempt(attempt)
  }

  // SUMMARY VIEW
  if (finishedAttempt && activeQuestions) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-6 sm:p-7 text-center space-y-4">
          <span
            className={`inline-flex px-3 py-1 rounded-md text-xs font-mono-code font-bold uppercase tracking-wider ${
              finishedAttempt.passed
                ? 'bg-[#15803D]/15 text-[#15803D] dark:text-[#86EFAC]'
                : 'bg-[#B45309]/15 text-[#B45309] dark:text-[#FCD34D]'
            }`}
          >
            {finishedAttempt.passed
              ? 'PASS THRESHOLD MET (≥76%)'
              : 'BELOW 76% TARGET — REVIEW ITEMS'}
          </span>
          <h2 className="font-mono-code tabular-nums text-4xl font-bold">
            {finishedAttempt.rawPercent}%{' '}
            <span className="text-lg font-normal text-[#4A5950] dark:text-[#98ADA2]">
              ({finishedAttempt.correctCount}/{finishedAttempt.totalQuestions})
            </span>
          </h2>
          <p className="text-sm font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
            {quizLabel} · {Math.floor(finishedAttempt.durationSeconds / 60)}m{' '}
            {finishedAttempt.durationSeconds % 60}s
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            {isPenaltyDrill && progress.penalty.questionDebt > 0 && (
              <button
                type="button"
                onClick={() => {
                  const nextQs = buildPenaltyQuestions(progress.penalty.questionDebt)
                  launchQuiz(
                    nextQs,
                    `Penalty Box Drill (${nextQs.length} Qs · Pay Down Debt)`,
                    'practice',
                    true
                  )
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white font-mono-code font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                Continue Penalty Drill ({progress.penalty.questionDebt} Qs Owed)
              </button>
            )}
            {finishedAttempt.missedQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const missedQs = activeQuestions.filter((q) =>
                    finishedAttempt.missedQuestionIds.includes(q.id)
                  )
                  launchQuiz(
                    missedQs,
                    `Retry Missed (${missedQs.length} Qs)`,
                    'practice',
                    isPenaltyDrill
                  )
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retry {finishedAttempt.missedQuestionIds.length} Missed Items
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveQuestions(null)
                setFinishedAttempt(null)
                setIsPenaltyDrill(false)
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm cursor-pointer"
            >
              Return to Practice Studio
            </button>
          </div>
        </div>

        {/* Per-domain breakdown */}
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-3">
          <h3 className="font-display text-lg font-bold">Domain Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {finishedAttempt.domainBreakdown.map((b) => (
              <div
                key={b.domainId}
                className="p-3 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] flex items-center justify-between text-sm"
              >
                <span className="font-semibold truncate pr-2">
                  {DOMAIN_MAP[b.domainId].shortName}
                </span>
                <span
                  className={`font-mono-code tabular-nums font-bold ${
                    b.percent >= ISA_PASSING_SCORE
                      ? 'text-[#15803D] dark:text-[#86EFAC]'
                      : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                  }`}
                >
                  {b.percent}% ({b.correct}/{b.total})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Item-by-Item Explanation Review + Ask AI Coach Why */}
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-3.5">
          <h3 className="font-display text-lg font-bold">
            Session Item Review ({activeQuestions.length} Questions)
          </h3>
          <div className="space-y-3">
            {activeQuestions.map((q, idx) => {
              const userAns = answers[q.id]
              const ok = userAns === q.correctIndex
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-2 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-code font-bold text-[#163828] dark:text-[#86EFAC]">
                      Q{idx + 1} · {DOMAIN_MAP[q.domainId].shortName} · {q.reference}
                    </span>
                    <span
                      className={`font-mono-code font-bold flex items-center gap-1 ${
                        ok
                          ? 'text-[#15803D] dark:text-[#86EFAC]'
                          : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                      }`}
                    >
                      {ok ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />{' '}
                          {userAns === undefined ? 'Unanswered' : 'Missed'}
                        </>
                      )}
                    </span>
                  </div>
                  <p className="font-semibold">{q.stem}</p>
                  {!ok && userAns !== undefined && (
                    <div className="text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                      Your answer: {q.options[userAns]}
                    </div>
                  )}
                  <div className="text-xs font-bold text-[#15803D] dark:text-[#86EFAC]">
                    Official Answer: {q.options[q.correctIndex]}
                  </div>
                  <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
                    {q.explanation}
                  </p>
                  {onAskTutor && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onAskTutor(buildQuestionTutorSeed(q, userAns))}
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
        </div>
      </div>
    )
  }

  // ACTIVE QUIZ RUNNER
  if (activeQuestions) {
    const q = activeQuestions[index]
    const chosen = answers[q.id]
    const showExplain = instantFeedback && chosen !== undefined
    const isFlagged = Boolean(progress.questionStats[q.id]?.flagged)
    const struckList = struck[q.id] ?? []

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div
              className={`text-xs font-mono-code font-bold uppercase tracking-wider ${
                isPenaltyDrill
                  ? 'text-[#9F1239] dark:text-[#FDA4AF]'
                  : 'text-[#B45309] dark:text-[#FCD34D]'
              }`}
            >
              {quizLabel}
            </div>
            <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] font-mono-code tabular-nums">
              Item {index + 1} / {activeQuestions.length} · {DOMAIN_MAP[q.domainId].name} ({q.difficulty})
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(isPenaltyDrill || progress.penalty.lockoutActive) && (
              <span
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold border ${
                  progress.penalty.questionDebt > 0
                    ? 'bg-[#7F1D1D] border-[#9F1239] text-white'
                    : 'bg-[#15803D]/15 border-[#15803D]/40 text-[#15803D] dark:text-[#86EFAC]'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                {progress.penalty.questionDebt > 0
                  ? `Q-DEBT: ${progress.penalty.questionDebt} LEFT`
                  : 'Q-DEBT CLEARED'}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleQuestionFlag(q.id)}
              aria-pressed={isFlagged}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                isFlagged
                  ? 'bg-[#B45309] border-[#B45309] text-white'
                  : 'bg-[#FFFFFF] dark:bg-[#121D17] border-[#D8D5CA] dark:border-[#1F3329]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isFlagged ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveQuestions(null)
                setIsPenaltyDrill(false)
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 rounded-sm bg-[#D8D5CA] dark:bg-[#1F3329] overflow-hidden">
          <div
            className="h-full bg-[#163828] dark:bg-[#86EFAC] transition-all"
            style={{ width: `${((index + 1) / activeQuestions.length) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#4A5950] dark:text-[#98ADA2]">
            <span className="font-mono-code">
              {q.topic}
              {q.form ? ` · Form ${q.form}` : ''}
            </span>
            <span className="hidden sm:inline">Use strike button to cross out distractors</span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
            {q.stem}
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt, i) => {
              const letter = ['A', 'B', 'C', 'D'][i]
              const isSelected = chosen === i
              const isRight = i === q.correctIndex
              const isStruck = struckList.includes(i)

              let cardCls =
                'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828]'
              if (showExplain) {
                if (isRight) {
                  cardCls = 'bg-[#15803D]/12 border-[#15803D] ring-1 ring-[#15803D]'
                } else if (isSelected) {
                  cardCls = 'bg-[#991B1B]/12 border-[#991B1B]'
                } else {
                  cardCls = 'opacity-60 border-[#D8D5CA] dark:border-[#1F3329]'
                }
              } else if (isSelected) {
                cardCls = 'bg-[#163828]/10 dark:bg-[#1F3329] border-[#163828] dark:border-[#86EFAC]'
              }

              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-lg border p-3 transition ${cardCls}`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectOption(q, i)}
                    className="flex-1 min-h-[40px] flex items-start gap-3 text-left cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-md bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] flex items-center justify-center text-xs font-mono-code font-bold shrink-0">
                      {letter}
                    </span>
                    <span
                      className={`text-sm leading-relaxed pt-0.5 ${
                        isStruck ? 'line-through opacity-45' : ''
                      }`}
                    >
                      {opt}
                    </span>
                  </button>
                  {!showExplain && (
                    <button
                      type="button"
                      onClick={() => toggleStrike(q.id, i)}
                      aria-label={`Strikethrough option ${letter}`}
                      aria-pressed={isStruck}
                      className={`min-w-[36px] min-h-[36px] rounded-md flex items-center justify-center cursor-pointer transition ${
                        isStruck
                          ? 'bg-[#14231B] text-white'
                          : 'text-[#4A5950] hover:bg-[#E5E1D6] dark:hover:bg-[#1F3329]'
                      }`}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>
                  )}
                  {showExplain && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                  )}
                  {showExplain && isSelected && !isRight && (
                    <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0" />
                  )}
                </div>
              )
            })}
          </div>

          {showExplain && (
            <div className="rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#163828]/35 dark:border-[#1F3329] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#163828] dark:text-[#86EFAC]">
                  {chosen === q.correctIndex ? '✓ VERIFIED' : '✕ FIELD TRAP REVIEW'} ·{' '}
                  {q.reference}
                </div>
                {onAskTutor && (
                  <button
                    type="button"
                    onClick={() => onAskTutor(buildQuestionTutorSeed(q, chosen))}
                    className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#163828] hover:bg-[#0F291D] text-white text-xs font-bold cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5 text-[#FCD34D]" />
                    Ask AI Coach Why
                  </button>
                )}
              </div>
              <p className="text-sm leading-relaxed text-[#14231B] dark:text-[#E6EFE9]">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] disabled:opacity-40 cursor-pointer"
            >
              ← Previous
            </button>

            {index < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setIndex((i) => i + 1)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white text-sm font-bold cursor-pointer"
              >
                Next Item
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishQuiz}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-bold cursor-pointer"
              >
                Score Session
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // STUDIO SETUP VIEW
  return (
    <div className="space-y-6">
      <header>
        <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
          ADAPTIVE QUESTION DRILLS · {ALL_QUESTIONS.length}-ITEM BANK
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
          <Target className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
          Practice Quiz Studio
        </h1>
        <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
          Build targeted drills across our {ALL_QUESTIONS.length}-question Form A + Form B bank with instant ANSI/ISA references.
        </p>
      </header>

      {/* Preset Launchers */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => {
            const qs = selectSniperQuestions(15, progress, ALL_QUESTIONS)
            launchQuiz(qs, `Weakness Sniper (${qs.length} Qs)`)
          }}
          className="text-left p-4 rounded-xl bg-[#9F1239] text-white hover:bg-[#881337] border border-[#7F1D1D] transition cursor-pointer space-y-1.5"
        >
          <Crosshair className="w-5 h-5 text-[#FFE4E6]" />
          <div className="font-bold text-sm">Weakness Sniper (15 Qs)</div>
          <div className="text-xs text-[#FECDD3]">
            Prioritizes missed, flagged &amp; stale high-weight items
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            launchQuiz(
              buildProportionalExam(20, 'mixed'),
              'Baseline Diagnostic (20 Proportional Qs)',
              'diagnostic'
            )
          }
          className="text-left p-4 rounded-xl bg-[#163828] text-white hover:bg-[#0F291D] border border-[#0F291D] transition cursor-pointer space-y-1.5"
        >
          <Compass className="w-5 h-5 text-[#FCD34D]" />
          <div className="font-bold text-sm">20-Q Proportional Diagnostic</div>
          <div className="text-xs text-[#C8DDD2]">
            Weighted sample across all 10 ISA domains
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            const top3 = weakestDomains.slice(0, 3)
            const qs = shuffleArray(
              ALL_QUESTIONS.filter((q) => top3.includes(q.domainId))
            ).slice(0, 20)
            launchQuiz(qs, 'Priority Weakest Domains (20 Qs)')
          }}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] transition cursor-pointer space-y-1.5"
        >
          <Target className="w-5 h-5 text-[#991B1B] dark:text-[#FCA5A5]" />
          <div className="font-bold text-sm">Weakest Domains Focus</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
            Targets your 3 lowest high-weight domains
          </div>
        </button>

        <button
          type="button"
          disabled={missedQuestionIds.length === 0}
          onClick={() => {
            const qs = shuffleArray(
              ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id))
            )
            launchQuiz(qs, `Missed Question Vault (${qs.length} Qs)`)
          }}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] disabled:opacity-50 transition cursor-pointer space-y-1.5"
        >
          <RotateCcw className="w-5 h-5 text-[#B45309] dark:text-[#FCD34D]" />
          <div className="font-bold text-sm font-mono-code tabular-nums">
            Missed Vault ({missedQuestionIds.length})
          </div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
            Clear previously missed questions
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            const qs = shuffleArray(
              ALL_QUESTIONS.filter((q) => q.difficulty === 'hard')
            ).slice(0, 15)
            launchQuiz(qs, 'Hard / Field-Habit Traps (15 Qs)')
          }}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] transition cursor-pointer space-y-1.5"
        >
          <AlertTriangle className="w-5 h-5 text-[#B45309] dark:text-[#FCD34D]" />
          <div className="font-bold text-sm">Hard Field-Trap Sprint</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
            15 high-difficulty scenario &amp; edge-case items
          </div>
        </button>
      </section>

      {/* Custom Builder */}
      <section className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold">Custom Drill Specification</h2>
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedDomains(DOMAINS.map((d) => d.id))}
              className="text-[#163828] dark:text-[#86EFAC] font-bold hover:underline cursor-pointer"
            >
              Select All 10
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setSelectedDomains([])}
              className="text-[#4A5950] dark:text-[#98ADA2] hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {DOMAINS.map((d) => {
            const checked = selectedDomains.includes(d.id)
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={checked}
                onClick={() => toggleDomain(d.id)}
                className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                  checked
                    ? 'bg-[#163828]/10 dark:bg-[#1F3329] border-[#163828] dark:border-[#86EFAC]/60 text-[#14231B] dark:text-[#E6EFE9]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
                }`}
              >
                <div className="text-xs font-bold truncate">
                  {d.number}. {d.shortName}
                </div>
                <div className="text-[11px] font-mono-code tabular-nums opacity-80 mt-0.5">
                  {d.weight}% · {d.examQuestions} Qs/form
                </div>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[#D8D5CA] dark:border-[#1F3329]">
          <div>
            <label htmlFor="quiz-form-pool" className="block text-xs font-bold mb-1.5">
              Question Form Pool
            </label>
            <select
              id="quiz-form-pool"
              value={poolForm}
              onChange={(e) => setPoolForm(e.target.value as ExamForm)}
              className="w-full min-h-[42px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-sm"
            >
              <option value="mixed">Combined Pool (Forms A + B)</option>
              <option value="A">Form A Only (200 Qs)</option>
              <option value="B">Form B Only (200 Qs)</option>
            </select>
          </div>

          <div>
            <label htmlFor="quiz-difficulty" className="block text-xs font-bold mb-1.5">
              Difficulty Tier
            </label>
            <select
              id="quiz-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
              className="w-full min-h-[42px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-sm"
            >
              <option value="all">All Tiers</option>
              <option value="foundational">Foundational</option>
              <option value="exam">Standard Exam Level</option>
              <option value="hard">Hard / Field Trap</option>
            </select>
          </div>

          <div>
            <label htmlFor="quiz-count" className="block text-xs font-bold mb-1.5">
              Length (Pool:{' '}
              <span className="font-mono-code tabular-nums">{availablePool.length}</span>)
            </label>
            <select
              id="quiz-count"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full min-h-[42px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-sm font-mono-code tabular-nums"
            >
              {[10, 15, 25, 40, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n} Questions
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold mb-1.5">Explanation Mode</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setInstantFeedback(true)}
                className={`min-h-[42px] py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                  instantFeedback
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                Instant Tutor
              </button>
              <button
                type="button"
                onClick={() => setInstantFeedback(false)}
                className={`min-h-[42px] py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                  !instantFeedback
                    ? 'bg-[#163828] text-white border-[#163828]'
                    : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                }`}
              >
                End-Only
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={availablePool.length === 0}
          onClick={handleStartCustom}
          className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] disabled:opacity-40 text-white font-bold text-sm transition cursor-pointer"
        >
          <Play className="w-4 h-4" />
          Launch Custom Drill ({Math.min(questionCount, availablePool.length)} Qs)
        </button>
      </section>
    </div>
  )
}
