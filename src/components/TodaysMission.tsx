import React, { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Crosshair,
  Flame,
  Headphones,
  Layers,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { DOMAIN_MAP } from '../data/domains'
import { playPenaltyKlaxon } from '../services/alertEngine'
import { getDaysRemaining, localDateStr } from '../services/sprintEngine'
import { useProgress } from '../store/useProgress'
import type { DomainId, NavTab, SprintPhase } from '../types'

interface TodaysMissionProps {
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

const KLAXON_DATE_KEY = 'arborcert-penalty-klaxon-date-v1'

const PHASE_LABELS: Record<SprintPhase, string> = {
  foundation: 'PHASE 1 · FOUNDATION',
  consolidation: 'PHASE 2 · CONSOLIDATION',
  simulation: 'PHASE 3 · SIMULATION',
  taper: 'PHASE 4 · EXAM TAPER',
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

export const TodaysMission: React.FC<TodaysMissionProps> = ({
  onNavigate,
  onLaunchTruckMode,
}) => {
  const {
    progress,
    weakestDomains,
    getTodayLog,
    getTodayQuota,
    getDailyProof,
    toggleStrictMode,
    toggleHarshAlerts,
  } = useProgress()

  const [copiedProof, setCopiedProof] = useState(false)

  const todayLog = getTodayLog()
  const quota = getTodayQuota()
  const daysRemaining = getDaysRemaining(progress.sprint, progress.examDate)
  const isPenaltyTakeover =
    progress.penalty.lockoutActive && progress.sprint.strictMode

  const primaryFocusDomain: DomainId =
    quota.focusDomains[0] ?? weakestDomains[0] ?? 'safe-work-practices'

  // Play penalty klaxon once per day on mount when lockout is active and harsh alerts are enabled
  useEffect(() => {
    if (!isPenaltyTakeover || !progress.sprint.harshAlerts) return
    const today = localDateStr()
    try {
      const lastPlayed = localStorage.getItem(KLAXON_DATE_KEY)
      if (lastPlayed !== today) {
        localStorage.setItem(KLAXON_DATE_KEY, today)
        playPenaltyKlaxon(true)
      }
    } catch {
      playPenaltyKlaxon(true)
    }
  }, [isPenaltyTakeover, progress.sprint.harshAlerts])

  const handleCopyProof = async () => {
    const proof = getDailyProof()
    const ok = await copyTextSafe(proof)
    if (ok) {
      setCopiedProof(true)
      window.setTimeout(() => setCopiedProof(false), 2200)
    }
  }

  // HIGH-CONTRAST HAZARD CRIMSON PENALTY BOX TAKEOVER
  if (isPenaltyTakeover) {
    const qDebt = progress.penalty.questionDebt
    const cDebt = progress.penalty.flashcardDebt

    return (
      <section
        aria-label="Penalty Box Accountability Takeover"
        className="rounded-xl bg-[#7F1D1D] text-white border-2 border-[#9F1239] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-md bg-[#9F1239] border border-white/25 text-[11px] font-mono-code font-bold uppercase tracking-wider text-white">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>PENALTY BOX TAKEOVER · +25% COMPOUNDING TAX</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Accountability Lockout Active
            </h2>
            <p className="text-sm text-[#FECDD3] max-w-2xl leading-relaxed">
              {progress.penalty.demotionReason ||
                'Daily sprint quota missed. Study Guide, Exam Simulator, Field Lab, AI Coach, and Field Manual are locked until debt is paid.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono-code tabular-nums text-xs">
            <span className="px-2.5 py-1 rounded-md bg-black/30 border border-white/20 font-bold">
              DAY {quota.sprintDay}/{progress.sprint.targetDays}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-black/30 border border-white/20 font-bold">
              {daysRemaining}D LEFT
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#9F1239] border border-white/30 font-bold text-[#FFE4E6]">
              <AlertTriangle className="w-3.5 h-3.5" />
              RANK: {progress.rank.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Rank Demotion Warning Strip */}
        <div className="rounded-lg bg-black/25 border border-white/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#FFE4E6]">
            <Lock className="w-4 h-4 shrink-0 text-[#FDA4AF]" />
            <span>
              <strong>Rank Demotion Warning:</strong> Missed days reset your streak to 0 and drop your rank 1 tier per day. Clear all debt below to unlock all tabs.
            </span>
          </div>
          <span className="font-mono-code tabular-nums text-[11px] text-[#FDA4AF] font-bold">
            MISSED DAYS: {progress.penalty.missedDaysCount}
          </span>
        </div>

        {/* Debt Cards + 1-Tap Clearance Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-xl bg-[#5C1313] border border-white/20 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#FDA4AF] font-bold">
                  Question Debt (+25% Tax)
                </div>
                <div className="font-mono-code tabular-nums text-3xl font-bold text-white mt-1">
                  {qDebt}{' '}
                  <span className="text-sm font-normal text-[#FECDD3]">
                    correct Qs owed
                  </span>
                </div>
                <p className="text-xs text-[#FECDD3] mt-1">
                  Only correct answers in Penalty Drill pay down question debt.
                </p>
              </div>
              <Target className="w-5 h-5 text-[#FDA4AF] shrink-0" />
            </div>
            <button
              type="button"
              disabled={qDebt === 0}
              onClick={() =>
                onNavigate('practice', {
                  quickQuizMode: 'penalty-drill',
                  questionCount: Math.max(5, qDebt),
                })
              }
              className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F4F2EC] hover:bg-white disabled:opacity-45 text-[#7F1D1D] font-mono-code font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              {qDebt === 0 ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                  QUESTION DEBT CLEARED
                </>
              ) : (
                <>
                  CLEAR PENALTY Qs ({qDebt})
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl bg-[#5C1313] border border-white/20 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#FDA4AF] font-bold">
                  Flashcard Debt (+25% Tax)
                </div>
                <div className="font-mono-code tabular-nums text-3xl font-bold text-white mt-1">
                  {cDebt}{' '}
                  <span className="text-sm font-normal text-[#FECDD3]">
                    cards owed
                  </span>
                </div>
                <p className="text-xs text-[#FECDD3] mt-1">
                  Rate cards Hard, Good, or Easy (≥2) to pay down flashcard debt.
                </p>
              </div>
              <Layers className="w-5 h-5 text-[#FDA4AF] shrink-0" />
            </div>
            <button
              type="button"
              disabled={cDebt === 0}
              onClick={() => onNavigate('flashcards')}
              className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F4F2EC] hover:bg-white disabled:opacity-45 text-[#7F1D1D] font-mono-code font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              {cDebt === 0 ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                  CARD DEBT CLEARED
                </>
              ) : (
                <>
                  CLEAR PENALTY CARDS ({cDebt})
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/15">
          <button
            type="button"
            onClick={handleCopyProof}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 hover:bg-black/45 border border-white/20 text-xs font-mono-code font-bold text-white transition cursor-pointer"
          >
            {copiedProof ? <Check className="w-3.5 h-3.5 text-[#86EFAC]" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedProof ? 'Copied for Telegram' : 'Copy Daily Proof'}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleStrictMode}
              aria-pressed={progress.sprint.strictMode}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 hover:bg-black/45 border border-white/20 text-[11px] font-mono-code font-bold text-white cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#FDA4AF]" />
              Strict: {progress.sprint.strictMode ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={toggleHarshAlerts}
              aria-pressed={progress.sprint.harshAlerts}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 hover:bg-black/45 border border-white/20 text-[11px] font-mono-code font-bold text-white cursor-pointer"
            >
              {progress.sprint.harshAlerts ? (
                <Volume2 className="w-3.5 h-3.5 text-[#FDA4AF]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#FECDD3]" />
              )}
              Harsh Alerts: {progress.sprint.harshAlerts ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </section>
    )
  }

  // STANDARD 50-DAY MISSION HERO CARD
  const audioMin = Math.floor(todayLog.audioSeconds / 60)
  const audioPct = Math.min(
    100,
    Math.round((audioMin / Math.max(1, quota.audioMinutesTarget)) * 100)
  )
  const audioDone = audioMin >= quota.audioMinutesTarget

  const cardsPct = Math.min(
    100,
    Math.round(
      (todayLog.flashcardsReviewed / Math.max(1, quota.flashcardsTarget)) * 100
    )
  )
  const cardsDone = todayLog.flashcardsReviewed >= quota.flashcardsTarget

  const qsPct = Math.min(
    100,
    Math.round(
      (todayLog.questionsAnswered / Math.max(1, quota.questionsTarget)) * 100
    )
  )
  const qsDone = todayLog.questionsAnswered >= quota.questionsTarget
  const remainingQs = Math.max(
    5,
    quota.questionsTarget - todayLog.questionsAnswered
  )

  const allThreeDone = audioDone && cardsDone && qsDone

  let nextStepLabel = 'START NEXT STEP · WEAKNESS SNIPER (15 Qs)'
  let handleNextStep = () =>
    onNavigate('practice', { quickQuizMode: 'sniper', questionCount: 15 })

  if (!audioDone) {
    const remMin = Math.max(1, quota.audioMinutesTarget - audioMin)
    nextStepLabel = `START NEXT STEP · TRUCK AUDIO (${remMin}M LEFT)`
    handleNextStep = () => onLaunchTruckMode(primaryFocusDomain)
  } else if (!cardsDone) {
    const remCards = Math.max(1, quota.flashcardsTarget - todayLog.flashcardsReviewed)
    nextStepLabel = `START NEXT STEP · ACTIVE RECALL (${remCards} CARDS)`
    handleNextStep = () => onNavigate('flashcards')
  } else if (!qsDone) {
    const remQ = Math.max(1, quota.questionsTarget - todayLog.questionsAnswered)
    nextStepLabel = `START NEXT STEP · TARGETED QUIZ (${remQ} Qs)`
    handleNextStep = () =>
      onNavigate('practice', {
        quickQuizMode: 'mission',
        domainId: primaryFocusDomain,
        questionCount: remQ,
      })
  }

  const paceBadgeCls =
    quota.paceStatus === 'critical'
      ? 'bg-[#9F1239]/15 border-[#9F1239]/40 text-[#9F1239] dark:text-[#FDA4AF]'
      : quota.paceStatus === 'behind'
      ? 'bg-[#B45309]/15 border-[#B45309]/40 text-[#B45309] dark:text-[#FCD34D]'
      : 'bg-[#15803D]/15 border-[#15803D]/40 text-[#15803D] dark:text-[#86EFAC]'

  const paceText =
    quota.paceStatus === 'critical'
      ? 'CRITICAL PACE'
      : quota.paceStatus === 'behind'
      ? 'BEHIND PACE'
      : 'ON TRACK'

  return (
    <section
      aria-label="Today's 50-Day Sprint Mission"
      className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border-2 border-[#163828] dark:border-[#2C5642] p-5 sm:p-6 space-y-5"
    >
      {/* Top Meta Row: Day / Phase / Days Left / Rank */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#163828] text-white text-[11px] font-mono-code tabular-nums font-bold">
              DAY {quota.sprintDay} / {progress.sprint.targetDays}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[11px] font-mono-code font-bold text-[#163828] dark:text-[#86EFAC]">
              {PHASE_LABELS[quota.phase]}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] text-[11px] font-mono-code tabular-nums font-bold text-[#4A5950] dark:text-[#98ADA2]">
              {daysRemaining}D LEFT
            </span>
            <span
              className={`px-2 py-1 rounded-md border text-[11px] font-mono-code font-bold ${paceBadgeCls}`}
            >
              {paceText}
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14231B] dark:text-white">
            Today&apos;s Field Mission
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5950] dark:text-[#98ADA2]">
            {quota.summary}
          </p>
        </div>

        {/* Arborist Rank + Streak Badge */}
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-right">
            <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#4A5950] dark:text-[#98ADA2]">
              Arborist Rank
            </div>
            <div className="font-mono-code font-bold text-xs text-[#163828] dark:text-[#86EFAC] flex items-center justify-end gap-1.5 mt-0.5">
              <Award className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FCD34D]" />
              <span>{progress.rank}</span>
            </div>
          </div>
          <div className="rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-2 text-right">
            <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#4A5950] dark:text-[#98ADA2]">
              Streak
            </div>
            <div className="font-mono-code tabular-nums font-bold text-xs text-[#B45309] dark:text-[#FCD34D] flex items-center justify-end gap-1 mt-0.5">
              <Flame className="w-3.5 h-3.5" />
              <span>{progress.studyStreakDays}d</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Simulation Callout (Consolidation / Simulation Days) */}
      {quota.simulationRecommended && (
        <div className="rounded-lg bg-[#B45309]/10 border border-[#B45309]/35 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">
            <strong>Scheduled Benchmark Today:</strong>{' '}
            {quota.simulationRecommended === 'mock-100'
              ? '100-Question Half-Exam Mock'
              : quota.simulationRecommended === 'simulated-200-A'
              ? 'Full 200-Question ISA Simulation (Form A)'
              : 'Full 200-Question ISA Simulation (Form B)'}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-mono-code font-bold cursor-pointer"
          >
            Open Exam Sim
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3-Step Daily Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Step 1: Truck Audio */}
        <div
          className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
            audioDone
              ? 'bg-[#15803D]/8 border-[#15803D]/40'
              : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14231B] dark:text-white">
                {audioDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#4A5950] shrink-0" />
                )}
                1. Truck Audio
              </span>
              <span className="text-xs font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                {audioMin}/{quota.audioMinutesTarget}m
              </span>
            </div>
            <div className="h-1.5 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  audioDone ? 'bg-[#15803D]' : 'bg-[#B45309]'
                }`}
                style={{ width: `${audioPct}%` }}
              />
            </div>
            <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2] truncate">
              Focus: {DOMAIN_MAP[primaryFocusDomain]?.shortName}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onLaunchTruckMode(primaryFocusDomain)}
            className="min-h-[38px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white text-xs font-bold transition cursor-pointer"
          >
            <Headphones className="w-3.5 h-3.5 text-[#FCD34D]" />
            {audioDone ? 'Replay Truck Audio' : 'Launch Truck Audio'}
          </button>
        </div>

        {/* Step 2: Active Recall Cards */}
        <div
          className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
            cardsDone
              ? 'bg-[#15803D]/8 border-[#15803D]/40'
              : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14231B] dark:text-white">
                {cardsDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#4A5950] shrink-0" />
                )}
                2. Active Recall
              </span>
              <span className="text-xs font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                {todayLog.flashcardsReviewed}/{quota.flashcardsTarget}
              </span>
            </div>
            <div className="h-1.5 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  cardsDone ? 'bg-[#15803D]' : 'bg-[#B45309]'
                }`}
                style={{ width: `${cardsPct}%` }}
              />
            </div>
            <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2]">
              SM-2 spaced repetition deck
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('flashcards')}
            className="min-h-[38px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white text-xs font-bold transition cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#FCD34D]" />
            {cardsDone ? 'Extra Recall Cards' : 'Drill Flashcards'}
          </button>
        </div>

        {/* Step 3: Targeted Quiz Qs */}
        <div
          className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
            qsDone
              ? 'bg-[#15803D]/8 border-[#15803D]/40'
              : 'bg-[#FAF9F5] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329]'
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14231B] dark:text-white">
                {qsDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#4A5950] shrink-0" />
                )}
                3. Targeted Quiz
              </span>
              <span className="text-xs font-mono-code tabular-nums font-bold text-[#163828] dark:text-[#86EFAC]">
                {todayLog.questionsAnswered}/{quota.questionsTarget} Qs
              </span>
            </div>
            <div className="h-1.5 rounded-sm bg-[#E5E1D6] dark:bg-[#192820] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  qsDone ? 'bg-[#15803D]' : 'bg-[#B45309]'
                }`}
                style={{ width: `${qsPct}%` }}
              />
            </div>
            <div className="text-[11px] text-[#4A5950] dark:text-[#98ADA2] truncate">
              {quota.focusDomains
                .map((id) => DOMAIN_MAP[id]?.shortName ?? id)
                .join(' + ')}
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate('practice', {
                quickQuizMode: 'mission',
                domainId: primaryFocusDomain,
                questionCount: remainingQs,
              })
            }
            className="min-h-[38px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white text-xs font-bold transition cursor-pointer"
          >
            <Target className="w-3.5 h-3.5 text-[#FCD34D]" />
            {qsDone ? 'Bonus Mission Drill' : `Start ${remainingQs}-Q Drill`}
          </button>
        </div>
      </div>

      {/* Primary CTA + Utility Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#D8D5CA] dark:border-[#1F3329]">
        <button
          type="button"
          onClick={handleNextStep}
          className={`min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono-code font-bold text-xs uppercase tracking-wider text-white transition cursor-pointer ${
            allThreeDone
              ? 'bg-[#15803D] hover:bg-[#166534]'
              : 'bg-[#B45309] hover:bg-[#92400E]'
          }`}
        >
          <span>{nextStepLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onNavigate('practice', {
                quickQuizMode: 'sniper',
                questionCount: 15,
              })
            }
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] hover:border-[#163828] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-mono-code font-bold text-[#163828] dark:text-[#86EFAC] transition cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5 text-[#9F1239] dark:text-[#FDA4AF]" />
            Sniper 15
          </button>

          <button
            type="button"
            onClick={handleCopyProof}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] hover:border-[#163828] border border-[#D8D5CA] dark:border-[#1F3329] text-xs font-mono-code font-bold text-[#14231B] dark:text-[#E6EFE9] transition cursor-pointer"
          >
            {copiedProof ? (
              <Check className="w-3.5 h-3.5 text-[#15803D]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#4A5950] dark:text-[#98ADA2]" />
            )}
            {copiedProof ? 'Copied!' : 'Copy Daily Proof'}
          </button>

          <button
            type="button"
            onClick={toggleStrictMode}
            aria-pressed={progress.sprint.strictMode}
            title="Toggle Strict Mode Penalty Lockout"
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono-code font-bold transition cursor-pointer ${
              progress.sprint.strictMode
                ? 'bg-[#163828]/10 dark:bg-[#1F3329] border-[#163828] dark:border-[#86EFAC]/50 text-[#163828] dark:text-[#86EFAC]'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Strict: {progress.sprint.strictMode ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={toggleHarshAlerts}
            aria-pressed={progress.sprint.harshAlerts}
            title="Toggle Klaxon & Wrong-Answer Buzz Alerts"
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono-code font-bold transition cursor-pointer ${
              progress.sprint.harshAlerts
                ? 'bg-[#B45309]/12 border-[#B45309]/50 text-[#B45309] dark:text-[#FCD34D]'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] border-[#D8D5CA] dark:border-[#1F3329] text-[#4A5950] dark:text-[#98ADA2]'
            }`}
          >
            {progress.sprint.harshAlerts ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            Alerts: {progress.sprint.harshAlerts ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </section>
  )
}
