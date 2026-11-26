import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DOMAINS, ISA_PASSING_SCORE } from '../data/domains'
import type {
  AttemptRecord,
  DomainId,
  SM2CardState,
  UserProgress,
} from '../types'

const STORAGE_KEY = 'arborcert-studio-progress-v1'

function todayStr(): string {
  const d = new Date()
  return d.toISOString().slice(0, 10)
}

function defaultExamDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + 42) // 6 weeks from today
  return d.toISOString().slice(0, 10)
}

const DEFAULT_PROGRESS: UserProgress = {
  examDate: defaultExamDate(),
  darkMode: false,
  completedChapters: [],
  completedRoadmapIds: [],
  completedChecklistIds: [],
  domainNotes: {},
  flashcardStates: {},
  questionStats: {},
  attempts: [],
  studyStreakDays: 1,
  lastStudyDate: todayStr(),
  ceuHoursLogged: 0,
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
    }
  } catch {
    return DEFAULT_PROGRESS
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
      const mult = rating === 2 ? 1.2 : rating === 4 ? easeFactor * 1.3 : easeFactor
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

interface DomainMastery {
  domainId: DomainId
  accuracy: number | null // null if no questions attempted yet
  attempted: number
  correct: number
  chapterDone: boolean
  readinessContribution: number // weighted contribution
}

interface ProgressContextValue {
  progress: UserProgress
  readinessScore: number
  isExamReady: boolean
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
  exportProgressJSON: () => string
  importProgressJSON: (json: string) => boolean
  resetProgress: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export const ProgressProvider: React.FC<{
  children: React.ReactNode
  allQuestionDomains: Record<string, DomainId>
}> = ({ children, allQuestionDomains }) => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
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

  const touchActivity = (prev: UserProgress): Partial<UserProgress> => {
    const today = todayStr()
    if (prev.lastStudyDate === today) return {}
    const prevDate = new Date(prev.lastStudyDate + 'T00:00:00')
    const curDate = new Date(today + 'T00:00:00')
    const diffDays = Math.round((curDate.getTime() - prevDate.getTime()) / 86400000)
    return {
      lastStudyDate: today,
      studyStreakDays: diffDays === 1 ? prev.studyStreakDays + 1 : 1,
    }
  }

  const domainMastery = useMemo(() => {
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

    for (const [qId, stat] of Object.entries(progress.questionStats)) {
      const dom = allQuestionDomains[qId]
      if (dom && statsByDomain[dom]) {
        statsByDomain[dom].attempts += stat.attempts
        statsByDomain[dom].correct += stat.correct
      }
    }

    const result = {} as Record<DomainId, DomainMastery>
    for (const d of DOMAINS) {
      const s = statsByDomain[d.id]
      const chapterDone = progress.completedChapters.includes(d.id)
      const accuracy = s.attempts > 0 ? Math.round((s.correct / s.attempts) * 100) : null
      // Blend quiz accuracy (80%) + chapter study completion (20%) for realistic readiness
      const effectivePct =
        accuracy !== null
          ? Math.round(accuracy * 0.85 + (chapterDone ? 15 : 0))
          : chapterDone
          ? 20
          : 0
      result[d.id] = {
        domainId: d.id,
        accuracy,
        attempted: s.attempts,
        correct: s.correct,
        chapterDone,
        readinessContribution: (effectivePct * d.weight) / 100,
      }
    }
    return result
  }, [progress.questionStats, progress.completedChapters, allQuestionDomains])

  const readinessScore = useMemo(() => {
    const sum = Object.values(domainMastery).reduce(
      (acc, m) => acc + m.readinessContribution,
      0
    )
    return Math.min(100, Math.round(sum))
  }, [domainMastery])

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
      .filter(([, s]) => s.attempts > 0 && s.correct / s.attempts < 0.7)
      .map(([id]) => id)
  }, [progress.questionStats])

  const value: ProgressContextValue = {
    progress,
    readinessScore,
    isExamReady: readinessScore >= ISA_PASSING_SCORE,
    domainMastery,
    weakestDomains,
    missedQuestionIds,
    setExamDate: (examDate) => setProgress((p) => ({ ...p, examDate })),
    toggleDarkMode: () => setProgress((p) => ({ ...p, darkMode: !p.darkMode })),
    toggleChapterComplete: (domainId) =>
      setProgress((p) => {
        const exists = p.completedChapters.includes(domainId)
        return {
          ...p,
          ...touchActivity(p),
          completedChapters: exists
            ? p.completedChapters.filter((d) => d !== domainId)
            : [...p.completedChapters, domainId],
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
      setProgress((p) => ({
        ...p,
        ...touchActivity(p),
        flashcardStates: {
          ...p.flashcardStates,
          [cardId]: calculateSM2(p.flashcardStates[cardId], rating),
        },
      })),
    recordQuestionAnswer: (questionId, isCorrect) =>
      setProgress((p) => {
        const prev = p.questionStats[questionId] ?? {
          attempts: 0,
          correct: 0,
          lastSeen: 0,
        }
        return {
          ...p,
          ...touchActivity(p),
          questionStats: {
            ...p.questionStats,
            [questionId]: {
              ...prev,
              attempts: prev.attempts + 1,
              correct: prev.correct + (isCorrect ? 1 : 0),
              lastSeen: Date.now(),
            },
          },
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
      setProgress((p) => ({
        ...p,
        ...touchActivity(p),
        attempts: [attempt, ...p.attempts].slice(0, 50),
      })),
    setCeuHours: (ceuHoursLogged) =>
      setProgress((p) => ({ ...p, ceuHoursLogged: Math.max(0, Math.min(60, ceuHoursLogged)) })),
    exportProgressJSON: () => JSON.stringify(progress, null, 2),
    importProgressJSON: (json) => {
      try {
        const parsed = JSON.parse(json) as Partial<UserProgress>
        if (!parsed || typeof parsed !== 'object') return false
        setProgress({ ...DEFAULT_PROGRESS, ...parsed })
        return true
      } catch {
        return false
      }
    },
    resetProgress: () => setProgress(DEFAULT_PROGRESS),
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
