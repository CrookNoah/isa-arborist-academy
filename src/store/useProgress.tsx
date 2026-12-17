import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { DOMAINS, ISA_PASSING_SCORE } from '../data/domains'
import { playClearanceChime, playPenaltyKlaxon } from '../services/alertEngine'
import {
  addLocalDays,
  buildDailyProofString,
  computeDailyQuota,
  computeEarnedRank,
  computeThreeFactorReadiness,
  diffLocalDays,
  getDaysRemaining,
  localDateStr,
  runMidnightPenaltyAudit,
} from '../services/sprintEngine'
import type {
  AttemptRecord,
  CommutePrefs,
  DailyLogEntry,
  DailyQuota,
  DomainId,
  DomainMastery,
  SM2CardState,
  ThreeFactorReadiness,
  UserProgress,
} from '../types'

const STORAGE_KEY_V2 = 'arborcert-studio-progress-v2'
const STORAGE_KEY_V1 = 'arborcert-studio-progress-v1'
const DEFAULT_SPRINT_DAYS = 50

function createDefaultProgress(today: string = localDateStr()): UserProgress {
  return {
    examDate: addLocalDays(today, DEFAULT_SPRINT_DAYS),
    darkMode: false,
    completedChapters: [],
    completedRoadmapIds: [],
    completedChecklistIds: [],
    domainNotes: {},
    flashcardStates: {},
    questionStats: {},
    attempts: [],
    studyStreakDays: 1,
    bestStreakDays: 1,
    lastStudyDate: today,
    ceuHoursLogged: 0,
    sprint: {
      startDate: today,
      targetDays: DEFAULT_SPRINT_DAYS,
      strictMode: true,
      harshAlerts: true,
    },
    penalty: {
      lockoutActive: false,
      questionDebt: 0,
      flashcardDebt: 0,
      missedDaysCount: 0,
      lastAuditDate: today,
    },
    rank: 'Groundhand',
    dailyLogs: {},
    commutePrefs: {
      autoAdvance: true,
      playbackRate: 1.0,
    },
  }
}

function normalizeProgress(
  parsed: Partial<UserProgress> | null | undefined
): UserProgress {
  const today = localDateStr()
  const base = createDefaultProgress(today)
  if (!parsed || typeof parsed !== 'object') return base

  const streak =
    typeof parsed.studyStreakDays === 'number'
      ? parsed.studyStreakDays
      : base.studyStreakDays
  const bestStreak = Math.max(
    streak,
    typeof parsed.bestStreakDays === 'number' ? parsed.bestStreakDays : streak
  )

  return {
    ...base,
    ...parsed,
    bestStreakDays: bestStreak,
    sprint: {
      ...base.sprint,
      ...(parsed.sprint ?? {}),
    },
    penalty: {
      ...base.penalty,
      ...(parsed.penalty ?? {}),
      lastAuditDate:
        parsed.penalty?.lastAuditDate || parsed.lastStudyDate || today,
    },
    rank: parsed.rank ?? base.rank,
    dailyLogs: parsed.dailyLogs ?? {},
    commutePrefs: {
      ...base.commutePrefs,
      ...(parsed.commutePrefs ?? {}),
    },
  }
}

function loadProgress(): UserProgress {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2)
    if (rawV2) {
      return normalizeProgress(JSON.parse(rawV2) as Partial<UserProgress>)
    }
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1)
    if (rawV1) {
      const migrated = normalizeProgress(
        JSON.parse(rawV1) as Partial<UserProgress>
      )
      try {
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(migrated))
      } catch {
        // ignore storage quota errors during migration
      }
      return migrated
    }
    return createDefaultProgress()
  } catch {
    return createDefaultProgress()
  }
}

function emptyDailyLog(date: string): DailyLogEntry {
  return {
    date,
    questionsAnswered: 0,
    questionsCorrect: 0,
    flashcardsReviewed: 0,
    audioSeconds: 0,
    quotaMet: false,
  }
}

export function calculateSM2(
  prev: SM2CardState | undefined,
  rating: 1 | 2 | 3 | 4
): SM2CardState {
  // Rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000
  let repetitions = prev?.repetitions ?? 0
  let interval = prev?.interval ?? 0
  let easeFactor = prev?.easeFactor ?? 2.5

  if (rating === 1) {
    repetitions = 0
    interval = 0.01 // ~15 minutes for immediate re-queue
    easeFactor = Math.max(1.3, easeFactor - 0.2)
  } else {
    const quality = rating === 2 ? 3 : rating === 3 ? 4 : 5
    if (repetitions === 0) {
      interval = rating === 2 ? 1 : rating === 3 ? 1 : 4
    } else if (repetitions === 1) {
      interval = rating === 2 ? 3 : rating === 3 ? 6 : 10
    } else {
      const mult =
        rating === 2 ? 1.2 : rating === 4 ? easeFactor * 1.3 : easeFactor
      interval = Math.max(1, Math.round(interval * mult))
    }
    repetitions += 1
    easeFactor = Math.max(
      1.3,
      easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    )
  }

  return {
    interval,
    repetitions,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewAt: now + interval * dayMs,
    lastRating: rating,
  }
}

interface ProgressContextValue {
  progress: UserProgress
  readinessScore: number
  isExamReady: boolean
  threeFactorReadiness: ThreeFactorReadiness
  domainMastery: Record<DomainId, DomainMastery>
  weakestDomains: DomainId[]
  missedQuestionIds: string[]
  setExamDate: (date: string) => void
  toggleDarkMode: () => void
  toggleChapterComplete: (domainId: DomainId) => void
  toggleRoadmapTask: (taskId: string) => void
  toggleChecklistItem: (itemId: string) => void
  saveDomainNote: (domainId: DomainId, note: string) => void
  rateFlashcard: (cardId: string, rating: 1 | 2 | 3 | 4) => void
  recordQuestionAnswer: (questionId: string, isCorrect: boolean) => void
  toggleQuestionFlag: (questionId: string) => void
  recordAttempt: (attempt: AttemptRecord) => void
  setCeuHours: (hours: number) => void
  logAudioSeconds: (secs: number) => void
  toggleStrictMode: () => void
  toggleHarshAlerts: () => void
  resetSprintStart: (startDate?: string) => void
  getTodayLog: () => DailyLogEntry
  getTodayQuota: () => DailyQuota
  getDailyProof: () => string
  updateCommutePrefs: (patch: Partial<CommutePrefs>) => void
  clearPenaltyForTesting: () => void
  exportProgressJSON: () => string
  importProgressJSON: (json: string) => boolean
  resetProgress: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function buildDomainMastery(
  questionStats: UserProgress['questionStats'],
  completedChapters: DomainId[],
  allQuestionDomains: Record<string, DomainId>
): Record<DomainId, DomainMastery> {
  const statsByDomain: Record<DomainId, { attempts: number; correct: number }> = {
    'safe-work-practices': { attempts: 0, correct: 0 },
    pruning: { attempts: 0, correct: 0 },
    'tree-biology': { attempts: 0, correct: 0 },
    'tree-risk': { attempts: 0, correct: 0 },
    'tree-id-selection': { attempts: 0, correct: 0 },
    'installation-establishment': { attempts: 0, correct: 0 },
    'diagnosis-treatment': { attempts: 0, correct: 0 },
    'trees-construction': { attempts: 0, correct: 0 },
    'soil-management': { attempts: 0, correct: 0 },
    'urban-forestry': { attempts: 0, correct: 0 },
  }

  for (const [qId, stat] of Object.entries(questionStats)) {
    const dom = allQuestionDomains[qId]
    if (dom && statsByDomain[dom]) {
      statsByDomain[dom].attempts += stat.attempts
      statsByDomain[dom].correct += stat.correct
    }
  }

  const result = {} as Record<DomainId, DomainMastery>
  for (const d of DOMAINS) {
    const s = statsByDomain[d.id]
    const chapterDone = completedChapters.includes(d.id)
    const rawAccuracy =
      s.attempts > 0 ? Math.round((s.correct / s.attempts) * 100) : null
    // Confidence-weight accuracy when attempts < 10 so 1/1 does not show 100% readiness
    const accuracy =
      rawAccuracy !== null
        ? s.attempts < 10
          ? Math.round(rawAccuracy * (0.4 + 0.6 * (s.attempts / 10)))
          : rawAccuracy
        : null

    // Blend quiz accuracy (85%) + chapter study completion (15%) for realistic readiness
    const effectivePct =
      accuracy !== null
        ? Math.round(accuracy * 0.85 + (chapterDone ? 15 : 0))
        : chapterDone
        ? 20
        : 0

    result[d.id] = {
      domainId: d.id,
      accuracy,
      rawAccuracy,
      attempted: s.attempts,
      correct: s.correct,
      chapterDone,
      readinessContribution: (effectivePct * d.weight) / 100,
    }
  }
  return result
}

export const ProgressProvider: React.FC<{
  children: React.ReactNode
  allQuestionDomains: Record<string, DomainId>
}> = ({ children, allQuestionDomains }) => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(progress))
    } catch {
      // ignore storage quota errors
    }
  }, [progress])

  useEffect(() => {
    if (progress.darkMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark-canopy')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark-canopy')
    }
  }, [progress.darkMode])

  const domainMastery = useMemo(
    () =>
      buildDomainMastery(
        progress.questionStats,
        progress.completedChapters,
        allQuestionDomains
      ),
    [progress.questionStats, progress.completedChapters, allQuestionDomains]
  )

  const domainMasteryRef = useRef(domainMastery)
  domainMasteryRef.current = domainMastery

  // Run midnight penalty audit on mount and whenever the tab returns to foreground
  useEffect(() => {
    const runAudit = () => {
      setProgress((prev) => {
        const res = runMidnightPenaltyAudit(prev, domainMasteryRef.current)
        if (!res.penaltyApplied && res.progress === prev) return prev
        if (res.penaltyApplied && res.progress.sprint.harshAlerts) {
          playPenaltyKlaxon(true)
        }
        return res.progress
      })
    }

    runAudit()

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        runAudit()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  const touchActivity = useCallback((prev: UserProgress): Partial<UserProgress> => {
    const today = localDateStr()
    if (prev.lastStudyDate === today) {
      return {
        bestStreakDays: Math.max(prev.bestStreakDays, prev.studyStreakDays),
      }
    }
    const diffDays = diffLocalDays(prev.lastStudyDate, today)
    const nextStreak = diffDays === 1 ? prev.studyStreakDays + 1 : 1
    return {
      lastStudyDate: today,
      studyStreakDays: nextStreak,
      bestStreakDays: Math.max(prev.bestStreakDays, nextStreak),
    }
  }, [])

  const readinessScore = useMemo(() => {
    const sum = Object.values(domainMastery).reduce(
      (acc, m) => acc + m.readinessContribution,
      0
    )
    return Math.min(100, Math.round(sum))
  }, [domainMastery])

  const threeFactorReadiness = useMemo(
    () => computeThreeFactorReadiness(progress, domainMastery),
    [progress, domainMastery]
  )

  const weakestDomains = useMemo(() => {
    // Prioritize domains with low score AND high exam weight (ROI)
    return [...DOMAINS]
      .sort((a, b) => {
        const ma = domainMastery[a.id]
        const mb = domainMastery[b.id]
        const scoreA = ma.accuracy ?? (ma.chapterDone ? 35 : 0)
        const scoreB = mb.accuracy ?? (mb.chapterDone ? 35 : 0)
        const deficitA = (100 - scoreA) * a.weight
        const deficitB = (100 - scoreB) * b.weight
        return deficitB - deficitA
      })
      .map((d) => d.id)
  }, [domainMastery])

  const missedQuestionIds = useMemo(() => {
    return Object.entries(progress.questionStats)
      .filter(([, s]) => {
        if (s.attempts <= 0) return false
        // Cleared once user achieves 2 consecutive correct answers or >= 70% overall
        if ((s.consecutiveCorrect ?? 0) >= 2) return false
        return s.correct / s.attempts < 0.7
      })
      .map(([id]) => id)
  }, [progress.questionStats])

  const getTodayLog = useCallback((): DailyLogEntry => {
    const today = localDateStr()
    return progress.dailyLogs[today] ?? emptyDailyLog(today)
  }, [progress.dailyLogs])

  const getTodayQuota = useCallback((): DailyQuota => {
    const daysRemaining = getDaysRemaining(progress.sprint, progress.examDate)
    return computeDailyQuota(progress, domainMastery, daysRemaining)
  }, [progress, domainMastery])

  const getDailyProof = useCallback((): string => {
    const todayLog = getTodayLog()
    const quota = getTodayQuota()
    return buildDailyProofString(progress, todayLog, quota, threeFactorReadiness)
  }, [progress, getTodayLog, getTodayQuota, threeFactorReadiness])

  const value: ProgressContextValue = {
    progress,
    readinessScore,
    isExamReady: readinessScore >= ISA_PASSING_SCORE,
    threeFactorReadiness,
    domainMastery,
    weakestDomains,
    missedQuestionIds,
    setExamDate: (examDate) => setProgress((p) => ({ ...p, examDate })),
    toggleDarkMode: () => setProgress((p) => ({ ...p, darkMode: !p.darkMode })),
    toggleChapterComplete: (domainId) =>
      setProgress((p) => {
        const exists = p.completedChapters.includes(domainId)
        const completedChapters = exists
          ? p.completedChapters.filter((d) => d !== domainId)
          : [...p.completedChapters, domainId]
        const next: UserProgress = {
          ...p,
          ...touchActivity(p),
          completedChapters,
        }
        const nextMastery = buildDomainMastery(
          next.questionStats,
          next.completedChapters,
          allQuestionDomains
        )
        const nextReadiness = computeThreeFactorReadiness(next, nextMastery)
        return {
          ...next,
          rank: computeEarnedRank(next, nextReadiness),
        }
      }),
    toggleRoadmapTask: (taskId) =>
      setProgress((p) => {
        const exists = p.completedRoadmapIds.includes(taskId)
        return {
          ...p,
          ...touchActivity(p),
          completedRoadmapIds: exists
            ? p.completedRoadmapIds.filter((id) => id !== taskId)
            : [...p.completedRoadmapIds, taskId],
        }
      }),
    toggleChecklistItem: (itemId) =>
      setProgress((p) => {
        const exists = p.completedChecklistIds.includes(itemId)
        return {
          ...p,
          completedChecklistIds: exists
            ? p.completedChecklistIds.filter((id) => id !== itemId)
            : [...p.completedChecklistIds, itemId],
        }
      }),
    saveDomainNote: (domainId, note) =>
      setProgress((p) => ({
        ...p,
        domainNotes: { ...p.domainNotes, [domainId]: note },
      })),
    rateFlashcard: (cardId, rating) =>
      setProgress((p) => {
        const today = localDateStr()
        const prevLog = p.dailyLogs[today] ?? emptyDailyLog(today)
        const nextFlashcardCount = prevLog.flashcardsReviewed + 1

        let nextPenalty = p.penalty
        let penaltyClearedNow = false
        if (p.penalty.lockoutActive && rating >= 2 && p.penalty.flashcardDebt > 0) {
          const remainingCardDebt = Math.max(0, p.penalty.flashcardDebt - 1)
          const unlocked = remainingCardDebt === 0 && p.penalty.questionDebt === 0
          penaltyClearedNow = unlocked
          nextPenalty = {
            ...p.penalty,
            flashcardDebt: remainingCardDebt,
            lockoutActive: !unlocked,
            demotionReason: unlocked ? undefined : p.penalty.demotionReason,
          }
        }

        const quota = computeDailyQuota(p, domainMasteryRef.current)
        const quotaMet =
          prevLog.quotaMet ||
          (prevLog.questionsAnswered >= quota.questionsTarget &&
            nextFlashcardCount >= quota.flashcardsTarget)

        const nextLog: DailyLogEntry = {
          ...prevLog,
          flashcardsReviewed: nextFlashcardCount,
          quotaMet,
          penaltyCleared: prevLog.penaltyCleared || penaltyClearedNow || undefined,
        }

        if (penaltyClearedNow || (!prevLog.quotaMet && quotaMet)) {
          playClearanceChime()
        }

        return {
          ...p,
          ...touchActivity(p),
          flashcardStates: {
            ...p.flashcardStates,
            [cardId]: calculateSM2(p.flashcardStates[cardId], rating),
          },
          penalty: nextPenalty,
          dailyLogs: {
            ...p.dailyLogs,
            [today]: nextLog,
          },
        }
      }),
    recordQuestionAnswer: (questionId, isCorrect) =>
      setProgress((p) => {
        const today = localDateStr()
        const prevStat = p.questionStats[questionId] ?? {
          attempts: 0,
          correct: 0,
          lastSeen: 0,
          consecutiveCorrect: 0,
        }
        const nextQuestionStats: UserProgress['questionStats'] = {
          ...p.questionStats,
          [questionId]: {
            ...prevStat,
            attempts: prevStat.attempts + 1,
            correct: prevStat.correct + (isCorrect ? 1 : 0),
            lastSeen: Date.now(),
            consecutiveCorrect: isCorrect
              ? (prevStat.consecutiveCorrect ?? 0) + 1
              : 0,
          },
        }

        const prevLog = p.dailyLogs[today] ?? emptyDailyLog(today)
        const nextAnswered = prevLog.questionsAnswered + 1
        const nextCorrect = prevLog.questionsCorrect + (isCorrect ? 1 : 0)

        let nextPenalty = p.penalty
        let penaltyClearedNow = false
        if (p.penalty.lockoutActive && isCorrect && p.penalty.questionDebt > 0) {
          const remainingQDebt = Math.max(0, p.penalty.questionDebt - 1)
          const unlocked = remainingQDebt === 0 && p.penalty.flashcardDebt === 0
          penaltyClearedNow = unlocked
          nextPenalty = {
            ...p.penalty,
            questionDebt: remainingQDebt,
            lockoutActive: !unlocked,
            demotionReason: unlocked ? undefined : p.penalty.demotionReason,
          }
        }

        const nextMastery = buildDomainMastery(
          nextQuestionStats,
          p.completedChapters,
          allQuestionDomains
        )
        const quota = computeDailyQuota(p, nextMastery)
        const quotaMet =
          prevLog.quotaMet ||
          (nextAnswered >= quota.questionsTarget &&
            prevLog.flashcardsReviewed >= quota.flashcardsTarget)

        const nextLog: DailyLogEntry = {
          ...prevLog,
          questionsAnswered: nextAnswered,
          questionsCorrect: nextCorrect,
          quotaMet,
          penaltyCleared: prevLog.penaltyCleared || penaltyClearedNow || undefined,
        }

        if (penaltyClearedNow || (!prevLog.quotaMet && quotaMet)) {
          playClearanceChime()
        }

        const next: UserProgress = {
          ...p,
          ...touchActivity(p),
          questionStats: nextQuestionStats,
          penalty: nextPenalty,
          dailyLogs: {
            ...p.dailyLogs,
            [today]: nextLog,
          },
        }
        const nextReadiness = computeThreeFactorReadiness(next, nextMastery)
        return {
          ...next,
          rank: computeEarnedRank(next, nextReadiness),
        }
      }),
    toggleQuestionFlag: (questionId) =>
      setProgress((p) => {
        const prev = p.questionStats[questionId] ?? {
          attempts: 0,
          correct: 0,
          lastSeen: Date.now(),
        }
        return {
          ...p,
          questionStats: {
            ...p.questionStats,
            [questionId]: { ...prev, flagged: !prev.flagged },
          },
        }
      }),
    recordAttempt: (attempt) =>
      setProgress((p) => {
        const today = localDateStr()
        const prevLog = p.dailyLogs[today] ?? emptyDailyLog(today)
        const nextAttempts = [attempt, ...p.attempts].slice(0, 50)
        const nextLog: DailyLogEntry = {
          ...prevLog,
          simCompletedId:
            attempt.mode === 'simulated-200'
              ? attempt.id
              : prevLog.simCompletedId,
        }
        const next: UserProgress = {
          ...p,
          ...touchActivity(p),
          attempts: nextAttempts,
          dailyLogs: {
            ...p.dailyLogs,
            [today]: nextLog,
          },
        }
        const nextReadiness = computeThreeFactorReadiness(
          next,
          domainMasteryRef.current
        )
        return {
          ...next,
          rank: computeEarnedRank(next, nextReadiness),
        }
      }),
    setCeuHours: (ceuHoursLogged) =>
      setProgress((p) => ({
        ...p,
        ceuHoursLogged: Math.max(0, Math.min(60, ceuHoursLogged)),
      })),
    logAudioSeconds: (secs) => {
      if (!Number.isFinite(secs) || secs <= 0) return
      const delta = Math.round(secs)
      setProgress((p) => {
        const today = localDateStr()
        const prevLog = p.dailyLogs[today] ?? emptyDailyLog(today)
        return {
          ...p,
          ...touchActivity(p),
          dailyLogs: {
            ...p.dailyLogs,
            [today]: {
              ...prevLog,
              audioSeconds: prevLog.audioSeconds + delta,
            },
          },
        }
      })
    },
    toggleStrictMode: () =>
      setProgress((p) => ({
        ...p,
        sprint: {
          ...p.sprint,
          strictMode: !p.sprint.strictMode,
        },
      })),
    toggleHarshAlerts: () =>
      setProgress((p) => ({
        ...p,
        sprint: {
          ...p.sprint,
          harshAlerts: !p.sprint.harshAlerts,
        },
      })),
    resetSprintStart: (startDate) =>
      setProgress((p) => {
        const start = startDate || localDateStr()
        return {
          ...p,
          examDate: addLocalDays(start, p.sprint.targetDays || DEFAULT_SPRINT_DAYS),
          sprint: {
            ...p.sprint,
            startDate: start,
          },
          penalty: {
            ...p.penalty,
            lastAuditDate: start,
          },
        }
      }),
    getTodayLog,
    getTodayQuota,
    getDailyProof,
    updateCommutePrefs: (patch) =>
      setProgress((p) => ({
        ...p,
        commutePrefs: {
          ...p.commutePrefs,
          ...patch,
        },
      })),
    clearPenaltyForTesting: () =>
      setProgress((p) => ({
        ...p,
        penalty: {
          ...p.penalty,
          lockoutActive: false,
          questionDebt: 0,
          flashcardDebt: 0,
          demotionReason: undefined,
          lastAuditDate: localDateStr(),
        },
      })),
    exportProgressJSON: () => JSON.stringify(progress, null, 2),
    importProgressJSON: (json) => {
      try {
        const parsed = JSON.parse(json) as Partial<UserProgress>
        if (!parsed || typeof parsed !== 'object') return false
        setProgress(normalizeProgress(parsed))
        return true
      } catch {
        return false
      }
    },
    resetProgress: () => setProgress(createDefaultProgress()),
  }

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
