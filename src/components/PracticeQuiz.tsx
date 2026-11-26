import React, { useEffect, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Strikethrough,
  Target,
  XCircle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import { ALL_QUESTIONS, buildProportionalExam, shuffleArray } from '../data/questions'
import { useProgress } from '../store/useProgress'
import type { AttemptRecord, Difficulty, DomainId, DomainScoreBreakdown, Question } from '../types'

interface PracticeQuizProps {
  presetDomain?: DomainId
  presetMode?: string
  onClearPreset: () => void
}

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({
  presetDomain,
  presetMode,
  onClearPreset,
}) => {
  const {
    progress,
    weakestDomains,
    missedQuestionIds,
    recordQuestionAnswer,
    toggleQuestionFlag,
    recordAttempt,
  } = useProgress()

  // Setup state
  const [selectedDomains, setSelectedDomains] = useState<DomainId[]>(
    DOMAINS.map((d) => d.id)
  )
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [questionCount, setQuestionCount] = useState<number>(15)
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true)

  // Active quiz state
  const [activeQuestions, setActiveQuestions] = useState<Question[] | null>(null)
  const [quizLabel, setQuizLabel] = useState<string>('Custom Practice Quiz')
  const [quizModeType, setQuizModeType] = useState<'practice' | 'diagnostic'>('practice')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [struck, setStruck] = useState<Record<string, number[]>>({})
  const [startedAt, setStartedAt] = useState<number>(Date.now())
  const [finishedAttempt, setFinishedAttempt] = useState<AttemptRecord | null>(null)

  const launchQuiz = (
    questions: Question[],
    label: string,
    modeType: 'practice' | 'diagnostic' = 'practice'
  ) => {
    if (questions.length === 0) return
    setActiveQuestions(questions)
    setQuizLabel(label)
    setQuizModeType(modeType)
    setIndex(0)
    setAnswers({})
    setStruck({})
    setStartedAt(Date.now())
    setFinishedAttempt(null)
  }

  useEffect(() => {
    if (presetDomain) {
      const qs = shuffleArray(ALL_QUESTIONS.filter((q) => q.domainId === presetDomain))
      launchQuiz(qs, `Domain Mastery: ${DOMAIN_MAP[presetDomain].name}`)
      onClearPreset()
    } else if (presetMode === 'diagnostic') {
      launchQuiz(buildProportionalExam(20), 'Baseline Diagnostic (20 Proportional Qs)', 'diagnostic')
      onClearPreset()
    } else if (presetMode === 'missed' && missedQuestionIds.length > 0) {
      const qs = shuffleArray(ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id)))
      launchQuiz(qs, `Missed Question Vault (${qs.length} Qs)`)
      onClearPreset()
    } else if (presetMode === 'weakest') {
      const top3 = weakestDomains.slice(0, 3)
      const qs = shuffleArray(ALL_QUESTIONS.filter((q) => top3.includes(q.domainId))).slice(0, 20)
      launchQuiz(qs, 'High-ROI Weakest Domains Drill (20 Qs)')
      onClearPreset()
    }
  }, [presetDomain, presetMode])

  const toggleDomain = (id: DomainId) => {
    setSelectedDomains((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const availablePool = ALL_QUESTIONS.filter(
    (q) =>
      selectedDomains.includes(q.domainId) &&
      (difficulty === 'all' || q.difficulty === difficulty)
  )

  const handleStartCustom = () => {
    const qs = shuffleArray(availablePool).slice(0, Math.min(questionCount, availablePool.length))
    launchQuiz(qs, `Custom Drill (${qs.length} Qs)`)
  }

  const toggleStrike = (qId: string, optIdx: number) => {
    setStruck((prev) => {
      const list = prev[qId] ?? []
      return {
        ...prev,
        [qId]: list.includes(optIdx) ? list.filter((i) => i !== optIdx) : [...list, optIdx],
      }
    })
  }

  const handleSelectOption = (q: Question, optIdx: number) => {
    if (instantFeedback && answers[q.id] !== undefined) return
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
    if (instantFeedback) {
      recordQuestionAnswer(q.id, optIdx === q.correctIndex)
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
        <div className="rounded-3xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-7 shadow-md text-center space-y-4">
          <span
            className={`inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              finishedAttempt.passed
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                : 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
            }`}
          >
            {finishedAttempt.passed ? 'Above 76% Pass Threshold ✓' : 'Below 76% Target — Keep Drilling'}
          </span>
          <h2 className="font-display text-4xl font-bold">
            {finishedAttempt.rawPercent}%{' '}
            <span className="text-lg font-sans font-normal text-slate-500">
              ({finishedAttempt.correctCount}/{finishedAttempt.totalQuestions})
            </span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {quizLabel} • Completed in {Math.floor(finishedAttempt.durationSeconds / 60)}m{' '}
            {finishedAttempt.durationSeconds % 60}s
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            {finishedAttempt.missedQuestionIds.length > 0 && (
              <button
                onClick={() => {
                  const missedQs = activeQuestions.filter((q) =>
                    finishedAttempt.missedQuestionIds.includes(q.id)
                  )
                  launchQuiz(missedQs, `Retry Missed (${missedQs.length} Qs)`)
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Drill {finishedAttempt.missedQuestionIds.length} Missed Questions
              </button>
            )}
            <button
              onClick={() => {
                setActiveQuestions(null)
                setFinishedAttempt(null)
              }}
              className="px-4 py-2.5 rounded-xl bg-[#1B4332] text-white font-bold text-sm cursor-pointer"
            >
              Back to Quiz Studio
            </button>
          </div>
        </div>

        {/* Per-domain breakdown */}
        <div className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 p-6 space-y-3">
          <h3 className="font-display text-lg font-bold">Domain Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {finishedAttempt.domainBreakdown.map((b) => (
              <div
                key={b.domainId}
                className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] flex items-center justify-between text-sm"
              >
                <span className="font-semibold truncate pr-2">
                  {DOMAIN_MAP[b.domainId].shortName}
                </span>
                <span
                  className={`font-mono-code font-bold ${
                    b.percent >= ISA_PASSING_SCORE
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {b.percent}% ({b.correct}/{b.total})
                </span>
              </div>
            ))}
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
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {quizLabel}
            </div>
            <div className="text-xs text-slate-500 font-mono-code">
              Question {index + 1} of {activeQuestions.length} • {DOMAIN_MAP[q.domainId].name} ({q.difficulty})
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleQuestionFlag(q.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                isFlagged
                  ? 'bg-amber-100 border-amber-400 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                  : 'bg-white dark:bg-[#13201A] border-slate-200 dark:border-emerald-900'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isFlagged ? 'Saved' : 'Bookmark'}
            </button>
            <button
              onClick={() => setActiveQuestions(null)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-emerald-950 cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 rounded-full bg-slate-200 dark:bg-emerald-950 overflow-hidden">
          <div
            className="h-full bg-[#1B4332] dark:bg-emerald-400 transition-all"
            style={{ width: `${((index + 1) / activeQuestions.length) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="rounded-3xl bg-white dark:bg-[#13201A] border border-slate-200/90 dark:border-emerald-900/70 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono-code">{q.topic}</span>
            <span className="hidden sm:inline">Tip: Click strike icon to cross out distractors</span>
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
                'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900/70 hover:border-emerald-500'
              if (showExplain) {
                if (isRight) {
                  cardCls =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500'
                } else if (isSelected) {
                  cardCls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500'
                } else {
                  cardCls = 'opacity-60 border-slate-200 dark:border-emerald-900/50'
                }
              } else if (isSelected) {
                cardCls = 'bg-emerald-50 dark:bg-emerald-950/60 border-[#1B4332] ring-2 ring-emerald-500/40'
              }

              return (
                <div key={i} className={`flex items-center gap-2 rounded-2xl border p-3.5 transition ${cardCls}`}>
                  <button
                    onClick={() => handleSelectOption(q, i)}
                    className="flex-1 flex items-start gap-3 text-left cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#13201A] border border-slate-300 dark:border-emerald-800 flex items-center justify-center text-xs font-mono-code font-bold shrink-0">
                      {letter}
                    </span>
                    <span
                      className={`text-sm leading-relaxed pt-0.5 ${
                        isStruck ? 'line-through opacity-50' : ''
                      }`}
                    >
                      {opt}
                    </span>
                  </button>
                  {!showExplain && (
                    <button
                      onClick={() => toggleStrike(q.id, i)}
                      title="Strikethrough distractor"
                      className={`p-1.5 rounded-lg cursor-pointer transition ${
                        isStruck
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:bg-slate-200 dark:hover:bg-emerald-900'
                      }`}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>
                  )}
                  {showExplain && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {showExplain && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                </div>
              )
            })}
          </div>

          {showExplain && (
            <div className="rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {chosen === q.correctIndex ? '✓ Correct Explanation' : 'Explanation'} • {q.reference}
              </div>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-emerald-50">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0D1612] disabled:opacity-40 cursor-pointer"
            >
              ← Previous
            </button>

            {index < activeQuestions.length - 1 ? (
              <button
                onClick={() => setIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-bold cursor-pointer"
              >
                Next Question
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={finishQuiz}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] text-sm font-bold cursor-pointer"
              >
                Finish &amp; View Score Report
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
        <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Target className="w-7 h-7 text-emerald-700 dark:text-emerald-400" />
          Practice Quiz Studio
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Build targeted drills across our 200-question ISA bank with instant ANSI/Study Guide explanations.
        </p>
      </header>

      {/* Smart Presets */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          onClick={() =>
            launchQuiz(buildProportionalExam(20), 'Baseline Diagnostic (20 Proportional Qs)', 'diagnostic')
          }
          className="text-left p-4 rounded-2xl bg-[#143326] text-white hover:bg-[#1B4332] transition shadow-sm cursor-pointer space-y-1.5"
        >
          <Sparkles className="w-5 h-5 text-amber-300" />
          <div className="font-bold text-sm">20-Q Diagnostic Baseline</div>
          <div className="text-xs text-emerald-200/80">
            Proportional sample across all 10 ISA domains
          </div>
        </button>

        <button
          onClick={() => {
            const top3 = weakestDomains.slice(0, 3)
            const qs = shuffleArray(ALL_QUESTIONS.filter((q) => top3.includes(q.domainId))).slice(0, 20)
            launchQuiz(qs, 'High-ROI Weakest Domains (20 Qs)')
          }}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 hover:border-emerald-500 transition shadow-sm cursor-pointer space-y-1.5"
        >
          <Target className="w-5 h-5 text-rose-600" />
          <div className="font-bold text-sm">Weakest Domains Focus</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Auto-targets your lowest high-weight domains
          </div>
        </button>

        <button
          disabled={missedQuestionIds.length === 0}
          onClick={() => {
            const qs = shuffleArray(ALL_QUESTIONS.filter((q) => missedQuestionIds.includes(q.id)))
            launchQuiz(qs, `Missed Question Vault (${qs.length} Qs)`)
          }}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 hover:border-emerald-500 disabled:opacity-50 transition shadow-sm cursor-pointer space-y-1.5"
        >
          <RotateCcw className="w-5 h-5 text-amber-600" />
          <div className="font-bold text-sm">
            Missed Questions ({missedQuestionIds.length})
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Clear questions you previously missed
          </div>
        </button>

        <button
          onClick={() => {
            const qs = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'hard')).slice(0, 15)
            launchQuiz(qs, 'Hard / Tricky ISA Exam Traps (15 Qs)')
          }}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900 hover:border-emerald-500 transition shadow-sm cursor-pointer space-y-1.5"
        >
          <Play className="w-5 h-5 text-indigo-600" />
          <div className="font-bold text-sm">Hard / Tricky Traps Sprint</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            15 high-difficulty scenario &amp; edge-case items
          </div>
        </button>
      </section>

      {/* Custom Builder */}
      <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold">Custom Quiz Builder</h2>
          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setSelectedDomains(DOMAINS.map((d) => d.id))}
              className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
            >
              Select All
            </button>
            <span>•</span>
            <button
              onClick={() => setSelectedDomains([])}
              className="text-slate-500 hover:underline cursor-pointer"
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
                onClick={() => toggleDomain(d.id)}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                    : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900 text-slate-500'
                }`}
              >
                <div className="text-xs font-bold truncate">
                  {d.number}. {d.shortName}
                </div>
                <div className="text-[11px] font-mono-code opacity-75 mt-0.5">
                  {d.weight}% • {d.examQuestions} Qs
                </div>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-emerald-900/50">
          <div>
            <label className="block text-xs font-bold mb-1.5">Difficulty Filter</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
              className="w-full rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900 px-3 py-2 text-sm"
            >
              <option value="all">All Difficulties</option>
              <option value="foundational">Foundational</option>
              <option value="exam">Standard Exam Level</option>
              <option value="hard">Hard / Tricky</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">
              Question Count (Max available: {availablePool.length})
            </label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900 px-3 py-2 text-sm"
            >
              {[10, 15, 25, 40, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n} Questions
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">Feedback Style</label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setInstantFeedback(true)}
                className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  instantFeedback
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900'
                }`}
              >
                Instant Tutor
              </button>
              <button
                onClick={() => setInstantFeedback(false)}
                className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  !instantFeedback
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-[#F6F5F0] dark:bg-[#0D1612] border-slate-200 dark:border-emerald-900'
                }`}
              >
                End-Only
              </button>
            </div>
          </div>
        </div>

        <button
          disabled={availablePool.length === 0}
          onClick={handleStartCustom}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B4332] hover:bg-[#143326] disabled:opacity-40 text-white font-bold text-sm shadow-md transition cursor-pointer"
        >
          <Play className="w-4 h-4" />
          Start Custom Quiz ({Math.min(questionCount, availablePool.length)} Questions)
        </button>
      </section>
    </div>
  )
}
