import React, { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Bot,
  Calendar,
  CheckCircle2,
  Circle,
  Compass,
  FlaskConical,
  Layers,
  ShieldCheck,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE, SIX_WEEK_ROADMAP } from '../data/domains'
import { FLASHCARDS } from '../data/flashcards'
import { ALL_QUESTIONS } from '../data/questions'
import { useProgress } from '../store/useProgress'
import { TodaysMission } from './TodaysMission'
import type { DomainId, NavTab } from '../types'

interface DashboardProps {
  onNavigate: (
    tab: NavTab,
    options?: {
      domainId?: DomainId
      quickQuizMode?: string
      questionCount?: number
    }
  ) => void
  onLaunchTruckMode: (domainId?: DomainId) => void
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  onLaunchTruckMode,
}) => {
  const {
    progress,
    readinessScore,
    isExamReady,
    threeFactorReadiness,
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
      (new Date(progress.examDate + 'T09:00:00').getTime() - Date.now()) / 86400000
    )
  )

  const factorsMetCount =
    (threeFactorReadiness.weightedReady ? 1 : 0) +
    (threeFactorReadiness.tier12FloorMet ? 1 : 0) +
    (threeFactorReadiness.hasPassing200Sim ? 1 : 0)

  return (
    <div className="space-y-6">
      {/* 50-Day Sprint Mission / Penalty Box Takeover */}
      <TodaysMission
        onNavigate={onNavigate}
        onLaunchTruckMode={onLaunchTruckMode}
      />

      {/* Technical Manual Masthead & Readiness Ledger */}
      <section className="rounded-xl bg-[#163828] dark:bg-[#121D17] text-[#E6EFE9] border border-[#0F291D] dark:border-[#1F3329] p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3.5">
            <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-md bg-[#0F291D] dark:bg-[#0C1310] border border-[#2C5642] dark:border-[#1F3329] text-[11px] font-mono-code font-semibold text-[#C8DDD2]">
              <Compass className="w-3.5 h-3.5 text-[#D97706]" />
              <span>ISA CERTIFIED ARBORIST® TECHNICAL MANUAL · ANSI A300 (2023) &amp; Z133</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Certification Command &amp; Readiness Ledger
            </h1>

            <p className="text-[#C8DDD2] text-sm sm:text-base max-w-2xl leading-relaxed">
              Official blueprint: <strong className="font-mono-code text-white">200 items</strong> (<span className="font-mono-code">180</span> scored + <span className="font-mono-code">20</span> pretest) across <span className="font-mono-code">10</span> weighted domains in <strong className="font-mono-code text-white">3h 30m</strong>. Minimum passing threshold: <strong className="font-mono-code text-[#FCD34D]">76%</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('practice', { quickQuizMode: 'diagnostic' })}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm transition cursor-pointer"
              >
                <Target className="w-4 h-4" />
                20-Q Diagnostic
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F4F2EC] hover:bg-white text-[#163828] font-bold text-sm transition cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Form A / B Exam Simulator
              </button>
              <button
                type="button"
                onClick={() => onNavigate('study', { domainId: topFocusDomain.id })}
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0F291D] hover:bg-[#0A1D14] text-[#E6EFE9] font-semibold text-sm border border-[#2C5642] transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#D97706]" />
                Priority Domain: {topFocusDomain.shortName}
              </button>
            </div>
          </div>

          {/* Readiness Specification Card */}
          <div className="lg:col-span-4 rounded-xl bg-[#0F291D] dark:bg-[#0C1310] border border-[#2C5642] dark:border-[#1F3329] p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#A7C4B5]">
                Weighted Readiness
              </span>
              <span
                className={`text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-md border ${
                  isExamReady
                    ? 'bg-[#15803D]/30 border-[#22C55E]/50 text-[#86EFAC]'
                    : 'bg-[#B45309]/25 border-[#D97706]/50 text-[#FCD34D]'
                }`}
              >
                {isExamReady ? 'PASS THRESHOLD MET' : 'IN TRAINING'}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-code tabular-nums text-4xl sm:text-5xl font-bold leading-none text-white">
                {readinessScore}%
              </span>
              <span className="text-xs font-mono-code tabular-nums text-[#A7C4B5]">
                Pass Mark: <strong className="text-white">{ISA_PASSING_SCORE}%</strong>
              </span>
            </div>

            <div className="relative h-2.5 rounded-sm bg-black/40 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  isExamReady ? 'bg-[#22C55E]' : 'bg-[#D97706]'
                }`}
                style={{ width: `${Math.max(3, readinessScore)}%` }}
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white"
                style={{ left: `${ISA_PASSING_SCORE}%` }}
                title="76% ISA Passing Score"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <label
                htmlFor="target-exam-date"
                className="flex items-center gap-1.5 text-[#C8DDD2] font-medium"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                Exam Date:
              </label>
              <input
                id="target-exam-date"
                type="date"
                value={progress.examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="min-h-[36px] bg-[#163828] dark:bg-[#121D17] border border-[#2C5642] dark:border-[#1F3329] rounded-lg px-2.5 py-1 text-xs font-mono-code tabular-nums text-white"
              />
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono-code tabular-nums text-[#A7C4B5]">
              <span>{daysUntilExam}d remaining</span>
              <span>{progress.completedChapters.length}/10 chapters</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Factor 76% ISA Readiness Gate */}
      <section
        aria-label="3-Factor 76% Readiness Gauge"
        className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-4 sm:p-5 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#163828] dark:text-[#86EFAC]" />
            <h2 className="font-display text-base sm:text-lg font-bold">
              3-Factor 76% Exam Readiness Gate
            </h2>
          </div>
          <span
            className={`text-[11px] font-mono-code tabular-nums font-bold px-2.5 py-1 rounded-md border ${
              threeFactorReadiness.allFactorsMet
                ? 'bg-[#15803D]/15 border-[#15803D]/40 text-[#15803D] dark:text-[#86EFAC]'
                : 'bg-[#B45309]/15 border-[#B45309]/40 text-[#B45309] dark:text-[#FCD34D]'
            }`}
          >
            {threeFactorReadiness.allFactorsMet
              ? '3/3 GATES CLEARED · READY TO SIT'
              : `${factorsMetCount}/3 GATES MET`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Factor 1: Weighted >= 76% */}
          <div
            className={`rounded-lg border p-3.5 space-y-1.5 ${
              threeFactorReadiness.weightedReady
                ? 'bg-[#15803D]/8 border-[#15803D]/40'
                : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#4A5950] dark:text-[#98ADA2]">
                1. Weighted Score
              </span>
              {threeFactorReadiness.weightedReady ? (
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-[#9F1239] dark:text-[#FDA4AF] shrink-0" />
              )}
            </div>
            <div className="font-mono-code tabular-nums text-xl font-bold text-[#14231B] dark:text-white">
              {threeFactorReadiness.weightedScore}%{' '}
              <span className="text-xs font-normal text-[#4A5950] dark:text-[#98ADA2]">
                / ≥{ISA_PASSING_SCORE}%
              </span>
            </div>
            <div className="h-1.5 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
              <div
                className={`h-full transition-all ${
                  threeFactorReadiness.weightedReady ? 'bg-[#15803D]' : 'bg-[#B45309]'
                }`}
                style={{ width: `${Math.min(100, Math.max(2, threeFactorReadiness.weightedScore))}%` }}
              />
            </div>
          </div>

          {/* Factor 2: Tier 1-2 Floor >= 70% */}
          <div
            className={`rounded-lg border p-3.5 space-y-1.5 ${
              threeFactorReadiness.tier12FloorMet
                ? 'bg-[#15803D]/8 border-[#15803D]/40'
                : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#4A5950] dark:text-[#98ADA2]">
                2. Tier 1–2 Floor (≥70%)
              </span>
              {threeFactorReadiness.tier12FloorMet ? (
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-[#9F1239] dark:text-[#FDA4AF] shrink-0" />
              )}
            </div>
            <div className="font-mono-code tabular-nums text-xl font-bold text-[#14231B] dark:text-white">
              {threeFactorReadiness.tier12FloorMet
                ? 'ALL 8 ≥70%'
                : `${threeFactorReadiness.weakTier12Domains.length} BELOW 70%`}
            </div>
            <p className="text-[11px] text-[#4A5950] dark:text-[#98ADA2] truncate">
              {threeFactorReadiness.tier12FloorMet
                ? 'No high-weight domain (≥9%) below floor'
                : `Fix: ${threeFactorReadiness.weakTier12Domains
                    .slice(0, 3)
                    .map((id) => DOMAIN_MAP[id]?.shortName ?? id)
                    .join(', ')}${
                    threeFactorReadiness.weakTier12Domains.length > 3 ? '…' : ''
                  }`}
            </p>
          </div>

          {/* Factor 3: Passing 200-Q Sim >= 1 */}
          <div
            className={`rounded-lg border p-3.5 space-y-1.5 ${
              threeFactorReadiness.hasPassing200Sim
                ? 'bg-[#15803D]/8 border-[#15803D]/40'
                : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#4A5950] dark:text-[#98ADA2]">
                3. Full 200-Q Sim Pass
              </span>
              {threeFactorReadiness.hasPassing200Sim ? (
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-[#9F1239] dark:text-[#FDA4AF] shrink-0" />
              )}
            </div>
            <div className="font-mono-code tabular-nums text-xl font-bold text-[#14231B] dark:text-white">
              {threeFactorReadiness.passing200SimCount}{' '}
              <span className="text-xs font-normal text-[#4A5950] dark:text-[#98ADA2]">
                / ≥1 PASS
              </span>
            </div>
            <p className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">
              {threeFactorReadiness.hasPassing200Sim
                ? 'Full-length 3h 30m stamina verified'
                : 'Complete & pass at least one 200-Q sim'}
            </p>
          </div>
        </div>
      </section>

      {/* Primary Module Strip (5 Crisp Cards including v2 Field Manual & AI Coach) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('flashcards')}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] dark:hover:border-[#86EFAC]/50 transition cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <Layers className="w-4 h-4 text-[#163828] dark:text-[#86EFAC]" />
            <span className="text-[11px] font-mono-code tabular-nums font-bold px-2 py-0.5 rounded-md bg-[#B45309]/15 text-[#B45309] dark:text-[#FCD34D]">
              {dueFlashcards} due
            </span>
          </div>
          <div className="font-bold text-sm">SM-2 Flashcards</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5 font-mono-code tabular-nums">
            {FLASHCARDS.length} active recall cards
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reference')}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] dark:hover:border-[#86EFAC]/50 transition cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <BookMarked className="w-4 h-4 text-[#B45309] dark:text-[#FCD34D]" />
            <span className="text-[11px] font-mono-code font-bold text-[#163828] dark:text-[#86EFAC]">
              ATLAS + A300
            </span>
          </div>
          <div className="font-bold text-sm">Field Manual</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5">
            Species, pests &amp; ISA glossary
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tutor')}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] dark:hover:border-[#86EFAC]/50 transition cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <Bot className="w-4 h-4 text-[#163828] dark:text-[#86EFAC]" />
            <span className="text-[11px] font-mono-code font-bold text-[#B45309] dark:text-[#FCD34D]">
              BYOK / LOCAL
            </span>
          </div>
          <div className="font-bold text-sm">AI Arborist Coach</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5">
            Job-site scenarios &amp; tutor
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('lab')}
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] dark:hover:border-[#86EFAC]/50 transition cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <FlaskConical className="w-4 h-4 text-[#B45309] dark:text-[#FCD34D]" />
            <span className="text-[11px] font-mono-code tabular-nums font-bold text-[#4A5950] dark:text-[#98ADA2]">
              6 Simulators
            </span>
          </div>
          <div className="font-bold text-sm">Field &amp; Math Lab</div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5">
            NPK, Rigging, Soil, TPZ, TRAQ
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigate('practice', {
              quickQuizMode: missedQuestionIds.length > 0 ? 'missed' : 'weakest',
            })
          }
          className="text-left p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] hover:border-[#163828] dark:hover:border-[#86EFAC]/50 transition cursor-pointer sm:col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-4 h-4 text-[#991B1B] dark:text-[#FCA5A5]" />
            <span className="text-[11px] font-mono-code tabular-nums font-bold text-[#4A5950] dark:text-[#98ADA2]">
              {overallAccuracy !== null ? `${overallAccuracy}% avg` : `${ALL_QUESTIONS.length} Qs`}
            </span>
          </div>
          <div className="font-bold text-sm">
            {missedQuestionIds.length > 0
              ? `Drill ${missedQuestionIds.length} Missed Qs`
              : 'Weakest Domain Drill'}
          </div>
          <div className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-0.5 font-mono-code tabular-nums">
            {totalAnswered} answered
          </div>
        </button>
      </section>

      {/* Two-Column Body: 10 Official Exam Domains + 6-Week Study Plan */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* 10 Official Exam Domains */}
        <section className="xl:col-span-7 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#D8D5CA] dark:border-[#1F3329]">
            <div>
              <h2 className="font-display text-xl font-bold">
                10 Official ISA Exam Domains
              </h2>
              <p className="text-xs text-[#4A5950] dark:text-[#98ADA2]">
                Ordered by Pearson VUE exam weight — select any domain to open its technical chapter.
              </p>
            </div>
            <span className="text-xs font-mono-code tabular-nums px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] font-bold">
              Pass = 76%
            </span>
          </div>

          <div className="space-y-2.5">
            {DOMAINS.map((d) => {
              const m = domainMastery[d.id]
              const score = m.accuracy ?? 0
              const isWeak = m.accuracy !== null && m.accuracy < ISA_PASSING_SCORE
              const isStrong = m.accuracy !== null && m.accuracy >= ISA_PASSING_SCORE

              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onNavigate('study', { domainId: d.id })}
                  className="w-full text-left group p-3 rounded-lg border border-[#D8D5CA] dark:border-[#1F3329] bg-[#FAF9F5] dark:bg-[#0C1310] hover:border-[#163828] dark:hover:border-[#86EFAC]/60 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-code tabular-nums text-xs font-bold px-1.5 py-0.5 rounded bg-[#163828] text-white shrink-0">
                        D{d.number}
                      </span>
                      <span className="font-bold text-sm truncate group-hover:text-[#163828] dark:group-hover:text-[#86EFAC]">
                        {d.name}
                      </span>
                      {m.chapterDone && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#15803D] shrink-0"
                          aria-label="Study chapter complete"
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-[11px] font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                        {d.weight}% ({d.examQuestions} Qs)
                      </span>
                      <span
                        className={`text-xs font-mono-code tabular-nums font-bold min-w-[44px] text-right ${
                          isStrong
                            ? 'text-[#15803D] dark:text-[#86EFAC]'
                            : isWeak
                            ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
                            : 'text-[#4A5950]'
                        }`}
                      >
                        {m.accuracy !== null ? `${m.accuracy}%` : '—'}
                      </span>
                    </div>
                  </div>
                  <div className="relative h-1.5 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${m.accuracy !== null ? score : m.chapterDone ? 18 : 0}%`,
                        backgroundColor: isStrong
                          ? '#15803D'
                          : isWeak
                          ? '#B91C1C'
                          : '#163828',
                      }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-px bg-[#14231B]/50 dark:bg-white/50"
                      style={{ left: '76%' }}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* Interactive 6-Week Study Schedule */}
        <section className="xl:col-span-5 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D8D5CA] dark:border-[#1F3329]">
            <div>
              <h2 className="font-display text-xl font-bold">6-Week Field Schedule</h2>
              <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] font-mono-code tabular-nums">
                {roadmapDoneCount}/{SIX_WEEK_ROADMAP.length} milestones complete
              </p>
            </div>
            <span className="text-xs font-mono-code tabular-nums font-bold px-2.5 py-1 rounded-md bg-[#163828] text-white">
              {roadmapPct}%
            </span>
          </div>

          {/* Week Selector */}
          <div
            role="tablist"
            aria-label="Study plan weeks"
            className="grid grid-cols-6 gap-1.5 mb-4"
          >
            {[1, 2, 3, 4, 5, 6].map((wk) => {
              const wkTasks = SIX_WEEK_ROADMAP.filter((t) => t.week === wk)
              const wkDone = wkTasks.every((t) =>
                progress.completedRoadmapIds.includes(t.id)
              )
              return (
                <button
                  key={wk}
                  type="button"
                  role="tab"
                  aria-selected={selectedWeek === wk}
                  onClick={() => setSelectedWeek(wk)}
                  className={`min-h-[40px] rounded-lg text-xs font-mono-code font-bold border transition cursor-pointer ${
                    selectedWeek === wk
                      ? 'bg-[#163828] text-white border-[#163828]'
                      : wkDone
                      ? 'bg-[#15803D]/15 text-[#15803D] dark:text-[#86EFAC] border-[#15803D]/40'
                      : 'bg-[#F4F2EC] dark:bg-[#0C1310] text-[#4A5950] dark:text-[#98ADA2] border-[#D8D5CA] dark:border-[#1F3329]'
                  }`}
                >
                  W{wk}
                </button>
              )
            })}
          </div>

          <div className="space-y-2.5 flex-1">
            {SIX_WEEK_ROADMAP.filter((t) => t.week === selectedWeek).map((task) => {
              const done = progress.completedRoadmapIds.includes(task.id)
              return (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-lg border transition ${
                    done
                      ? 'bg-[#15803D]/10 border-[#15803D]/35'
                      : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleRoadmapTask(task.id)}
                      className="min-w-[32px] min-h-[32px] flex items-center justify-center shrink-0 cursor-pointer text-[#163828] dark:text-[#86EFAC]"
                      aria-label={`Mark ${task.title} as ${done ? 'incomplete' : 'complete'}`}
                      aria-pressed={done}
                    >
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#4A5950]" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-bold ${
                          done ? 'line-through text-[#4A5950]' : ''
                        }`}
                      >
                        {task.title}
                      </div>
                      <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] mt-1 leading-relaxed">
                        {task.description}
                      </p>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="text-[11px] font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2]">
                          ~{task.estimatedMinutes} min
                        </span>
                        {task.actionTab && (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(task.actionTab!, {
                                domainId: task.domainIds?.[0],
                              })
                            }
                            className="min-h-[32px] px-2 inline-flex items-center gap-1 text-xs font-bold text-[#163828] dark:text-[#86EFAC] hover:underline cursor-pointer"
                          >
                            Open Module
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
