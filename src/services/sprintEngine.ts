import { DOMAINS, DOMAIN_MAP, ISA_PASSING_SCORE } from '../data/domains'
import type {
  ArboristRank,
  DailyLogEntry,
  DailyQuota,
  DomainId,
  DomainMastery,
  Question,
  SprintConfig,
  SprintPhase,
  ThreeFactorReadiness,
  UserProgress,
} from '../types'

export const ARBORIST_RANKS: readonly ArboristRank[] = [
  'Groundhand',
  'Brush Dragger',
  'Apprentice Climber',
  'Lead Climber',
  'Crew Foreman',
  'ISA Candidate',
] as const

const BASE_DAILY_QUESTIONS = 20
const BASE_DAILY_FLASHCARDS = 25
const BASE_DAILY_AUDIO_MIN = 15
const MAX_AUDIT_DAYS = 5
const MAX_QUESTION_DEBT = 120
const MAX_FLASHCARD_DEBT = 100
const STALE_THRESHOLD_MS = 14 * 24 * 60 * 60 * 1000

// Domains sorted by ISA exam weight descending (Safety 15%, Pruning 14%, Biology 11%, Risk 11%, ...)
const WEIGHTED_DOMAINS = [...DOMAINS].sort((a, b) => b.weight - a.weight)

/**
 * Formats a Date as local YYYY-MM-DD (avoids UTC rollover bugs from toISOString()).
 */
export function localDateStr(d: Date = new Date()): string {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Parses a local YYYY-MM-DD string into a local-midnight Date.
 */
function parseLocalDate(dateStr: string): Date {
  const parts = dateStr.split('-').map(Number)
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }
  return new Date(parts[0], parts[1] - 1, parts[2])
}

/**
 * Adds a signed integer number of calendar days to a local YYYY-MM-DD date string.
 */
export function addLocalDays(dateStr: string, days: number): string {
  const d = parseLocalDate(dateStr)
  d.setDate(d.getDate() + days)
  return localDateStr(d)
}

/**
 * Signed whole-day difference (toDate - fromDate) using local calendar dates (DST-safe).
 */
export function diffLocalDays(fromDateStr: string, toDateStr: string): number {
  const a = parseLocalDate(fromDateStr)
  const b = parseLocalDate(toDateStr)
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())
  return Math.round((utcB - utcA) / 86400000)
}

/**
 * Returns the 1-indexed sprint day clamped to [1, sprint.targetDays] (default 1..50).
 */
export function getSprintDay(sprint: SprintConfig, today: Date = new Date()): number {
  const targetDays = Math.max(1, sprint.targetDays || 50)
  const diff = diffLocalDays(sprint.startDate, localDateStr(today))
  return Math.max(1, Math.min(targetDays, diff + 1))
}

/**
 * Returns whole days remaining until examDate (if supplied) or the end of the 50-day sprint.
 */
export function getDaysRemaining(
  sprint: SprintConfig,
  examDate?: string,
  today: Date = new Date()
): number {
  const targetDays = Math.max(1, sprint.targetDays || 50)
  const endDate = examDate || addLocalDays(sprint.startDate, targetDays)
  return Math.max(0, diffLocalDays(localDateStr(today), endDate))
}

/**
 * Maps sprint day (1..50) to its 4-phase training block.
 */
export function getSprintPhase(day: number): SprintPhase {
  if (day <= 20) return 'foundation'
  if (day <= 35) return 'consolidation'
  if (day <= 46) return 'simulation'
  return 'taper'
}

/**
 * Demotes an ArboristRank by `steps` tiers (floor: 'Groundhand').
 */
export function demoteRank(current: ArboristRank, steps: number): ArboristRank {
  const idx = ARBORIST_RANKS.indexOf(current)
  const safeIdx = idx === -1 ? 0 : idx
  return ARBORIST_RANKS[Math.max(0, safeIdx - Math.max(0, steps))]
}

/**
 * Computes the rank earned from streak, completed chapters, readiness, and passing 200-Q sims.
 * Used for upward promotion (never overrides an active lockout demotion until lockout clears).
 */
export function computeEarnedRank(
  progress: UserProgress,
  readiness: ThreeFactorReadiness
): ArboristRank {
  if (progress.penalty.lockoutActive) return progress.rank
  const currentIdx = Math.max(0, ARBORIST_RANKS.indexOf(progress.rank))
  const totalQs = Object.values(progress.questionStats).reduce(
    (sum, s) => sum + s.attempts,
    0
  )

  let earnedIdx = 0
  if (progress.studyStreakDays >= 2 || totalQs >= 25) earnedIdx = 1 // Brush Dragger
  if (
    progress.studyStreakDays >= 5 ||
    (progress.completedChapters.length >= 3 && totalQs >= 75)
  ) {
    earnedIdx = 2 // Apprentice Climber
  }
  if (
    progress.studyStreakDays >= 12 ||
    (progress.completedChapters.length >= 6 && readiness.weightedScore >= 60)
  ) {
    earnedIdx = 3 // Lead Climber
  }
  if (
    readiness.weightedScore >= 72 &&
    progress.completedChapters.length >= 8 &&
    progress.studyStreakDays >= 18
  ) {
    earnedIdx = 4 // Crew Foreman
  }
  if (readiness.allFactorsMet) {
    earnedIdx = 5 // ISA Candidate
  }

  return ARBORIST_RANKS[Math.max(currentIdx, earnedIdx)]
}

/**
 * Ranks domains by highest ROI deficit: (100 - effectiveScore) * ISA weight.
 */
function getWeakestDomainIds(
  domainMastery: Record<DomainId, DomainMastery>
): DomainId[] {
  return [...WEIGHTED_DOMAINS]
    .sort((a, b) => {
      const ma = domainMastery[a.id]
      const mb = domainMastery[b.id]
      const scoreA = ma?.accuracy ?? (ma?.chapterDone ? 35 : 0)
      const scoreB = mb?.accuracy ?? (mb?.chapterDone ? 35 : 0)
      const deficitA = (100 - scoreA) * a.weight
      const deficitB = (100 - scoreB) * b.weight
      return deficitB - deficitA
    })
    .map((d) => d.id)
}

/**
 * Computes weighted readiness score from domainMastery.
 */
function computeWeightedScore(
  domainMastery: Record<DomainId, DomainMastery>
): number {
  const sum = Object.values(domainMastery).reduce(
    (acc, m) => acc + (m?.readinessContribution ?? 0),
    0
  )
  return Math.min(100, Math.round(sum))
}

/**
 * Computes today's DailyQuota based on the 50-day sprint schedule, domain weights, and pace.
 *
 * Schedule:
 * - Days 1–20  (foundation):    10 domains in ISA weight order (Safety 15%, Pruning 14%, Biology 11%, Risk 11% first), 2 days/domain.
 * - Days 21–35 (consolidation): Top 2 weakest ROI domains.
 * - Days 36–46 (simulation):    Form A / Form B 200-Q simulations + weakest domain repair.
 * - Days 47–50 (taper):         Light review taper to arrive sharp on exam day.
 *
 * Base quota: 20 Qs + 25 cards + 15 min audio; scales up to 35–40 Qs if behind pace.
 */
export function computeDailyQuota(
  progress: UserProgress,
  domainMastery: Record<DomainId, DomainMastery>,
  daysRemaining?: number,
  today: Date = new Date()
): DailyQuota {
  const date = localDateStr(today)
  const sprintDay = getSprintDay(progress.sprint, today)
  const phase = getSprintPhase(sprintDay)
  const remaining =
    daysRemaining !== undefined
      ? Math.max(0, daysRemaining)
      : getDaysRemaining(progress.sprint, progress.examDate, today)

  const weightedScore = computeWeightedScore(domainMastery)
  const weakest = getWeakestDomainIds(domainMastery)

  // Determine pace status relative to expected readiness curve
  const expectedScore = Math.min(ISA_PASSING_SCORE, Math.round((sprintDay / 42) * ISA_PASSING_SCORE))
  const expectedChapters = Math.min(DOMAINS.length, Math.floor((sprintDay - 1) / 2))
  const scoreLag = expectedScore - weightedScore
  const chapterLag =
    phase === 'foundation'
      ? expectedChapters - progress.completedChapters.length
      : 0

  let paceStatus: DailyQuota['paceStatus'] = 'on-track'
  if (
    (remaining <= 14 && weightedScore < 65) ||
    scoreLag >= 22 ||
    progress.penalty.missedDaysCount >= 3 ||
    chapterLag >= 3
  ) {
    paceStatus = 'critical'
  } else if (
    scoreLag >= 10 ||
    chapterLag >= 2 ||
    (remaining <= 25 && weightedScore < 55)
  ) {
    paceStatus = 'behind'
  }

  let focusDomains: DomainId[]
  let questionsTarget = BASE_DAILY_QUESTIONS
  let flashcardsTarget = BASE_DAILY_FLASHCARDS
  let audioMinutesTarget = BASE_DAILY_AUDIO_MIN
  let simulationRecommended: DailyQuota['simulationRecommended'] = null
  let summary = ''

  if (phase === 'foundation') {
    const domainIdx = Math.min(
      WEIGHTED_DOMAINS.length - 1,
      Math.floor((sprintDay - 1) / 2)
    )
    const primary = WEIGHTED_DOMAINS[domainIdx]
    const dayInBlock = ((sprintDay - 1) % 2) + 1
    focusDomains = [primary.id]
    summary = `Foundation D${sprintDay}/50 · ${primary.shortName} (${primary.weight}% weight, Day ${dayInBlock}/2)`
  } else if (phase === 'consolidation') {
    focusDomains = weakest.slice(0, 2)
    const names = focusDomains
      .map((id) => DOMAIN_MAP[id]?.shortName ?? id)
      .join(' + ')
    if (sprintDay === 25 || sprintDay === 32) {
      simulationRecommended = 'mock-100'
    }
    summary = `Consolidation D${sprintDay}/50 · Attack weakest ROI: ${names}`
  } else if (phase === 'simulation') {
    focusDomains = weakest.slice(0, 2)
    if (sprintDay === 36 || sprintDay === 42) {
      simulationRecommended = 'simulated-200-A'
      summary = `Simulation D${sprintDay}/50 · Sit Full 200-Q Exam (Form A) + missed item repair`
    } else if (sprintDay === 39 || sprintDay === 45) {
      simulationRecommended = 'simulated-200-B'
      summary = `Simulation D${sprintDay}/50 · Sit Full 200-Q Exam (Form B) + missed item repair`
    } else {
      const names = focusDomains
        .map((id) => DOMAIN_MAP[id]?.shortName ?? id)
        .join(' + ')
      summary = `Simulation D${sprintDay}/50 · Post-exam repair on ${names}`
    }
  } else {
    // Taper (Days 47–50)
    focusDomains = weakest.slice(0, 2)
    questionsTarget = 15
    flashcardsTarget = 20
    audioMinutesTarget = 10
    summary = `Exam Taper D${sprintDay}/50 · Light high-yield polish & rest (${remaining}d left)`
  }

  // Scale up daily workload when behind pace (except taper stays controlled)
  if (phase !== 'taper') {
    if (paceStatus === 'behind') {
      questionsTarget = 35
      flashcardsTarget = 30
      audioMinutesTarget = 20
    } else if (paceStatus === 'critical') {
      questionsTarget = 40
      flashcardsTarget = 35
      audioMinutesTarget = 20
    }
  } else if (paceStatus === 'critical') {
    questionsTarget = 20
    flashcardsTarget = 25
    audioMinutesTarget = 15
  }

  return {
    date,
    sprintDay,
    phase,
    focusDomains,
    questionsTarget,
    flashcardsTarget,
    audioMinutesTarget,
    simulationRecommended,
    paceStatus,
    summary,
  }
}

export interface MidnightAuditResult {
  progress: UserProgress
  penaltyApplied: boolean
  missedDays: number
}

/**
 * Pure midnight accountability audit.
 * Checks missed days since penalty.lastAuditDate (capped at 5 days):
 * - Applies +25% compounding tax to missed questions (cap 120) and missed flashcards (cap 100)
 * - Resets studyStreakDays = 0
 * - Demotes rank 1 tier per missed day (floor 'Groundhand')
 * - Sets lockoutActive = true when strictMode is enabled and debt > 0
 */
export function runMidnightPenaltyAudit(
  progress: UserProgress,
  domainMastery: Record<DomainId, DomainMastery>,
  today: Date = new Date()
): MidnightAuditResult {
  const todayKey = localDateStr(today)
  const lastAudit =
    progress.penalty?.lastAuditDate || progress.lastStudyDate || todayKey
  const daysSince = diffLocalDays(lastAudit, todayKey)

  if (daysSince <= 0) {
    return { progress, penaltyApplied: false, missedDays: 0 }
  }

  const daysToAudit = Math.min(MAX_AUDIT_DAYS, daysSince)
  const startOffset = daysSince - daysToAudit

  let qDebt = progress.penalty.questionDebt
  let cDebt = progress.penalty.flashcardDebt
  let missedDays = 0

  // Reference daily target for missed-day shortfall calculation
  const refQuota = computeDailyQuota(progress, domainMastery, undefined, today)
  const requiredQ = Math.min(BASE_DAILY_QUESTIONS, refQuota.questionsTarget)
  const requiredC = Math.min(BASE_DAILY_FLASHCARDS, refQuota.flashcardsTarget)

  for (let i = startOffset; i < daysSince; i++) {
    const auditedDate = addLocalDays(lastAudit, i)
    // Never audit today (today is still in progress)
    if (auditedDate >= todayKey) continue

    const log = progress.dailyLogs[auditedDate]
    const met = Boolean(
      log &&
        (log.quotaMet ||
          (log.questionsAnswered >= requiredQ &&
            log.flashcardsReviewed >= requiredC))
    )

    if (!met) {
      missedDays += 1
      const missedQ = Math.max(0, requiredQ - (log?.questionsAnswered ?? 0))
      const missedC = Math.max(0, requiredC - (log?.flashcardsReviewed ?? 0))
      qDebt = Math.min(MAX_QUESTION_DEBT, Math.round((qDebt + missedQ) * 1.25))
      cDebt = Math.min(MAX_FLASHCARD_DEBT, Math.round((cDebt + missedC) * 1.25))
    }
  }

  if (missedDays === 0) {
    return {
      progress: {
        ...progress,
        penalty: {
          ...progress.penalty,
          lastAuditDate: todayKey,
        },
      },
      penaltyApplied: false,
      missedDays: 0,
    }
  }

  const nextRank = demoteRank(progress.rank, missedDays)
  const lockoutActive = progress.sprint.strictMode
    ? qDebt > 0 || cDebt > 0
    : progress.penalty.lockoutActive

  const demotionReason =
    missedDays === 1
      ? `Missed daily quota on ${addLocalDays(todayKey, -1)} (+25% compounding debt)`
      : `Missed ${missedDays} sprint days since ${lastAudit} (+25% compounding debt)`

  return {
    progress: {
      ...progress,
      studyStreakDays: 0,
      rank: nextRank,
      penalty: {
        lockoutActive,
        questionDebt: qDebt,
        flashcardDebt: cDebt,
        missedDaysCount: progress.penalty.missedDaysCount + missedDays,
        lastAuditDate: todayKey,
        demotionReason,
      },
    },
    penaltyApplied: true,
    missedDays,
  }
}

/**
 * Sniper question selector prioritizing highest-value items:
 * - Missed (<70% accuracy & <2 consecutive correct): +50
 * - Flagged: +35
 * - Unseen weighted by domain weight: +25 * (weight / 15)
 * - Stale (>14 days since lastSeen): +15
 * - Mastered (>=2 attempts, >=85% accuracy, >=2 consecutive correct): -40
 */
export function selectSniperQuestions(
  count: number,
  progress: UserProgress,
  allQuestions: Question[],
  nowMs: number = Date.now()
): Question[] {
  if (count <= 0 || allQuestions.length === 0) return []

  const scored = allQuestions.map((q, idx) => {
    const stat = progress.questionStats[q.id]
    const weight = DOMAIN_MAP[q.domainId]?.weight ?? 9
    let score = 0

    if (!stat || stat.attempts === 0) {
      score += 25 * (weight / 15)
    } else {
      const acc = stat.correct / stat.attempts
      const streak = stat.consecutiveCorrect ?? 0
      const isMissed = acc < 0.7 && streak < 2
      const isMastered = stat.attempts >= 2 && acc >= 0.85 && streak >= 2

      if (isMissed) score += 50
      if (isMastered) score -= 40
      if (stat.lastSeen > 0 && nowMs - stat.lastSeen > STALE_THRESHOLD_MS) {
        score += 15
      }
    }

    if (stat?.flagged) {
      score += 35
    }

    return { q, score, idx }
  })

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return a.idx - b.idx
  })

  return scored.slice(0, Math.min(count, scored.length)).map((s) => s.q)
}

/**
 * Three-factor ISA Exam Readiness Gate:
 * 1. Weighted readiness score >= 76%
 * 2. No Tier 1–2 domain (weight >= 9%, Domains 1–8) below 70% accuracy
 * 3. At least 1 passing full 200-question simulated exam
 */
export function computeThreeFactorReadiness(
  progress: UserProgress,
  domainMastery: Record<DomainId, DomainMastery>
): ThreeFactorReadiness {
  const weightedScore = computeWeightedScore(domainMastery)
  const weightedReady = weightedScore >= ISA_PASSING_SCORE

  // Tier 1 (>=11%) and Tier 2 (9%) domains account for 87% of the ISA exam
  const weakTier12Domains = DOMAINS.filter((d) => d.weight >= 9)
    .filter((d) => {
      const m = domainMastery[d.id]
      return !m || m.accuracy === null || m.accuracy < 70
    })
    .map((d) => d.id)

  const tier12FloorMet = weakTier12Domains.length === 0

  const passing200SimCount = progress.attempts.filter(
    (a) => a.mode === 'simulated-200' && a.passed
  ).length
  const hasPassing200Sim = passing200SimCount >= 1

  return {
    weightedScore,
    weightedReady,
    tier12FloorMet,
    weakTier12Domains,
    hasPassing200Sim,
    passing200SimCount,
    allFactorsMet: weightedReady && tier12FloorMet && hasPassing200Sim,
  }
}

/**
 * Generates a compact single-block accountability proof string for Telegram / check-ins.
 */
export function buildDailyProofString(
  progress: UserProgress,
  todayLog: DailyLogEntry,
  quota: DailyQuota,
  readiness: ThreeFactorReadiness
): string {
  const accPct =
    todayLog.questionsAnswered > 0
      ? Math.round((todayLog.questionsCorrect / todayLog.questionsAnswered) * 100)
      : 0
  const audioMin = Math.floor(todayLog.audioSeconds / 60)
  const status = progress.penalty.lockoutActive
    ? `LOCKOUT (${progress.penalty.questionDebt}Q/${progress.penalty.flashcardDebt}C debt)`
    : todayLog.quotaMet
    ? 'QUOTA MET'
    : 'IN PROGRESS'

  const simTag = readiness.hasPassing200Sim
    ? `Sim200:${readiness.passing200SimCount} PASS`
    : 'Sim200:0/1'

  return [
    `[ISA SPRINT D${quota.sprintDay}/${progress.sprint.targetDays} · ${todayLog.date}]`,
    `Rank: ${progress.rank} | Streak: ${progress.studyStreakDays}d (Best ${progress.bestStreakDays}d)`,
    `Qs: ${todayLog.questionsAnswered}/${quota.questionsTarget} (${accPct}%) | Cards: ${todayLog.flashcardsReviewed}/${quota.flashcardsTarget} | Audio: ${audioMin}/${quota.audioMinutesTarget}m`,
    `Readiness: ${readiness.weightedScore}% | T1-2 Floor: ${readiness.tier12FloorMet ? 'OK' : `${readiness.weakTier12Domains.length} weak`} | ${simTag}`,
    `Status: ${status}`,
  ].join('\n')
}
