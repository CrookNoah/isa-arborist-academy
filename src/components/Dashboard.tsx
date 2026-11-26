import React, { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  FlaskConical,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE, SIX_WEEK_ROADMAP } from '../data/domains'
import { FLASHCARDS } from '../data/flashcards'
import { useProgress } from '../store/useProgress'
import type { DomainId, NavTab } from '../types'

interface DashboardProps {
  onNavigate: (tab: NavTab, options?: { domainId?: DomainId; quickQuizMode?: string }) => void
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const {
    progress,
    readinessScore,
    isExamReady,
    domainMastery,
    weakestDomains,
    missedQuestionIds,
    setExamDate,
    toggleRoadmapTask,
  } = useProgress()

  const [selectedWeek, setSelectedWeek] = useState<number>(1)

  const topFocusDomain = DOMAIN_MAP[weakestDomains[0]]
  const dueFlashcards = FLASHCARDS.filter((c) => {
    const st = progress.flashcardStates[c.id]
    return !st || st.nextReviewAt <= Date.now()
  }).length

  const totalAnswered = Object.values(progress.questionStats).reduce(
    (s, q) => s + q.attempts,
    0
  )
  const totalCorrect = Object.values(progress.questionStats).reduce(
    (s, q) => s + q.correct,
    0
  )
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null

  const roadmapDoneCount = progress.completedRoadmapIds.length
  const roadmapPct = Math.round((roadmapDoneCount / SIX_WEEK_ROADMAP.length) * 100)

  const daysUntilExam = Math.max(
    0,
    Math.ceil(
      (new Date(progress.examDate + 'T09:00:00').getTime() - Date.now()) /
        86400000
    )
  )

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#143326] via-[#1B4332] to-[#234E3C] text-white p-6 sm:p-8 shadow-xl shadow-emerald-950/15">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Field-to-Certified 6-Week Program • ANSI A300 (2023) &amp; Z133 Aligned
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              ISA Certified Arborist® Command Center
            </h1>
            <p className="text-emerald-100/85 text-sm sm:text-base max-w-2xl leading-relaxed">
              Your exam consists of <strong>200 multiple-choice questions</strong> (180 scored + 20 pretest) across 10 weighted domains in <strong>3.5 hours</strong>. Score <strong>76%+</strong> to earn your credential.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() => onNavigate('practice', { quickQuizMode: 'diagnostic' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm transition shadow-md cursor-pointer"
              >
                <Target className="w-4 h-4" />
                Start 20-Q Diagnostic
              </button>
              <button
                onClick={() => onNavigate('exam')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Launch Simulated Real Exam
              </button>
              <button
                onClick={() => onNavigate('study', { domainId: topFocusDomain.id })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-950/75 text-emerald-100 font-semibold text-sm border border-emerald-400/25 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Study High-ROI: {topFocusDomain.shortName}
              </button>
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="lg:col-span-4 rounded-2xl bg-black/25 border border-white/15 p-5 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                Weighted Readiness
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  isExamReady
                    ? 'bg-emerald-400 text-emerald-950'
                    : 'bg-amber-400/25 text-amber-200 border border-amber-300/40'
                }`}
              >
                {isExamReady ? 'PASS READY' : 'BUILDING'}
              </span>
            </div>

            <div className="flex items-end gap-3">
              <span className="font-display text-5xl font-bold leading-none">
                {readinessScore}%
              </span>
              <span className="text-xs text-emerald-200/80 pb-1">
                Target: <strong>{ISA_PASSING_SCORE}%+</strong>
              </span>
            </div>

            <div className="relative h-3 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  isExamReady ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-400 to-emerald-400'
                }`}
                style={{ width: `${Math.max(3, readinessScore)}%` }}
              />
              {/* 76% Pass Marker */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
                style={{ left: `${ISA_PASSING_SCORE}%` }}
                title="76% ISA Passing Score"
              />
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/10 text-xs">
              <label className="flex items-center gap-1.5 text-emerald-200/80">
                <Calendar className="w-3.5 h-3.5" />
                Target Exam:
              </label>
              <input
                type="date"
                value={progress.examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-xs font-mono-code text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>
            <div className="text-[11px] text-emerald-200/75 text-right">
              <strong>{daysUntilExam} days</strong> remaining • {progress.completedChapters.length}/10 domains studied
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          onClick={() => onNavigate('flashcards')}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 hover:border-emerald-400 transition shadow-sm group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <Layers className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200">
              {dueFlashcards} due
            </span>
          </div>
          <div className="font-semibold text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
            SM-2 Flashcards
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            100 high-yield active recall cards
          </div>
        </button>

        <button
          onClick={() => onNavigate('lab')}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 hover:border-emerald-400 transition shadow-sm group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <FlaskConical className="w-5 h-5 text-amber-700 dark:text-amber-400" />
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              4 Tools
            </span>
          </div>
          <div className="font-semibold text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
            Field &amp; Exam Lab
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            N-P-K math, TPZ, TRAQ &amp; MADs
          </div>
        </button>

        <button
          onClick={() =>
            onNavigate('practice', {
              quickQuizMode: missedQuestionIds.length > 0 ? 'missed' : 'weakest',
            })
          }
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 hover:border-emerald-400 transition shadow-sm group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-rose-700 dark:text-rose-400" />
            <span className="text-xs font-mono-code font-bold text-slate-600 dark:text-slate-300">
              {overallAccuracy !== null ? `${overallAccuracy}% avg` : 'New'}
            </span>
          </div>
          <div className="font-semibold text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
            {missedQuestionIds.length > 0
              ? `Drill ${missedQuestionIds.length} Missed Qs`
              : 'Weakest Domain Drill'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {totalAnswered} questions answered so far
          </div>
        </button>

        <button
          onClick={() => onNavigate('exam')}
          className="text-left p-4 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 hover:border-emerald-400 transition shadow-sm group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <Award className="w-5 h-5 text-indigo-700 dark:text-indigo-400" />
            <span className="text-xs font-mono-code font-bold text-slate-600 dark:text-slate-300">
              {progress.attempts.length} logged
            </span>
          </div>
          <div className="font-semibold text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
            Mock &amp; Real Exam
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Pearson VUE 200-Q / 3.5h mode
          </div>
        </button>
      </section>

      {/* Two-column Body: Domain Mastery + 6-Week Roadmap */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* 10 Official Exam Domains Breakdown */}
        <section className="xl:col-span-7 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-xl font-bold">
                10 Official ISA Exam Domains
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ordered by official exam weight — click any domain to jump straight into its study module.
              </p>
            </div>
            <span className="text-xs font-mono-code px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
              Pass = 76%
            </span>
          </div>

          <div className="space-y-3">
            {DOMAINS.map((d) => {
              const m = domainMastery[d.id]
              const score = m.accuracy ?? 0
              const isWeak = m.accuracy !== null && m.accuracy < ISA_PASSING_SCORE
              const isStrong = m.accuracy !== null && m.accuracy >= ISA_PASSING_SCORE

              return (
                <div
                  key={d.id}
                  onClick={() => onNavigate('study', { domainId: d.id })}
                  className="group p-3 rounded-xl border border-slate-200/70 dark:border-emerald-900/50 hover:border-emerald-500/60 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/30 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: d.color }}
                      />
                      <span className="font-semibold text-sm truncate group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                        {d.number}. {d.name}
                      </span>
                      {m.chapterDone && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 shrink-0"
                          aria-label="Study chapter complete"
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-[11px] font-mono-code text-slate-500 dark:text-slate-400">
                        {d.weight}% ({d.examQuestions} Qs)
                      </span>
                      <span
                        className={`text-xs font-mono-code font-bold min-w-[46px] text-right ${
                          isStrong
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : isWeak
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-slate-400'
                        }`}
                      >
                        {m.accuracy !== null ? `${m.accuracy}%` : '—'}
                      </span>
                    </div>
                  </div>
                  <div className="relative h-2 rounded-full bg-slate-100 dark:bg-[#0D1612] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${m.accuracy !== null ? score : m.chapterDone ? 18 : 0}%`,
                        backgroundColor: isStrong ? '#10B981' : isWeak ? '#E11D48' : d.color,
                      }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-px bg-slate-400/70"
                      style={{ left: '76%' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Interactive 6-Week Study Roadmap */}
        <section className="xl:col-span-5 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 sm:p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-display text-xl font-bold">6-Week Study Plan</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {roadmapDoneCount} of {SIX_WEEK_ROADMAP.length} milestones complete ({roadmapPct}%)
              </p>
            </div>
            <span className="text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">
              {roadmapPct}%
            </span>
          </div>

          {/* Week Pills */}
          <div className="grid grid-cols-6 gap-1.5 mb-4">
            {[1, 2, 3, 4, 5, 6].map((wk) => {
              const wkTasks = SIX_WEEK_ROADMAP.filter((t) => t.week === wk)
              const wkDone = wkTasks.every((t) =>
                progress.completedRoadmapIds.includes(t.id)
              )
              return (
                <button
                  key={wk}
                  onClick={() => setSelectedWeek(wk)}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer relative ${
                    selectedWeek === wk
                      ? 'bg-[#1B4332] text-white shadow-sm'
                      : wkDone
                      ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-[#0D1612] text-slate-600 dark:text-slate-400 hover:bg-emerald-50'
                  }`}
                >
                  W{wk}
                </button>
              )
            })}
          </div>

          <div className="space-y-3 flex-1">
            {SIX_WEEK_ROADMAP.filter((t) => t.week === selectedWeek).map((task) => {
              const done = progress.completedRoadmapIds.includes(task.id)
              return (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-xl border transition ${
                    done
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-slate-50/70 dark:bg-[#0D1612] border-slate-200/80 dark:border-emerald-900/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleRoadmapTask(task.id)}
                      className="mt-0.5 shrink-0 cursor-pointer text-emerald-700 dark:text-emerald-400"
                      aria-label={`Mark ${task.title} complete`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400 hover:text-emerald-600" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-semibold ${
                          done ? 'line-through text-slate-500' : ''
                        }`}
                      >
                        {task.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {task.description}
                      </p>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="text-[11px] font-mono-code text-slate-400">
                          ~{task.estimatedMinutes} min
                        </span>
                        {task.actionTab && (
                          <button
                            onClick={() =>
                              onNavigate(task.actionTab!, {
                                domainId: task.domainIds?.[0],
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                          >
                            Launch
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
