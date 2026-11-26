export type DomainId =
  | 'safe-work-practices'
  | 'pruning'
  | 'tree-biology'
  | 'tree-risk'
  | 'tree-id-selection'
  | 'installation-establishment'
  | 'diagnosis-treatment'
  | 'trees-construction'
  | 'soil-management'
  | 'urban-forestry'

export type NavTab =
  | 'dashboard'
  | 'study'
  | 'flashcards'
  | 'lab'
  | 'practice'
  | 'exam'
  | 'tracker'

export type Difficulty = 'foundational' | 'exam' | 'hard'

export interface DomainMeta {
  id: DomainId
  number: number
  name: string
  shortName: string
  weight: number // Percentage (sums to 100)
  examQuestions: number // Exact questions out of 200
  color: string
  bgSoft: string
  borderSoft: string
  standardsRef: string
  tagline: string
  studyHours: string
}

export interface StudySection {
  title: string
  summary: string
  keyPoints: string[]
  fieldTrap?: {
    habit: string
    examAnswer: string
  }
}

export interface KeyNumber {
  label: string
  value: string
  context: string
}

export interface StudyChapter {
  domainId: DomainId
  overview: string
  standardsBadge: string
  keyNumbers: KeyNumber[]
  sections: StudySection[]
  diagramType?: 'codit' | 'pruning' | 'traq' | null
  examTips: string[]
}

export interface Flashcard {
  id: string
  domainId: DomainId
  front: string
  back: string
  tag: string
  memoryHook?: string
}

export interface SM2CardState {
  interval: number // days
  repetitions: number
  easeFactor: number
  nextReviewAt: number // epoch ms
  lastRating?: 1 | 2 | 3 | 4
}

export interface Question {
  id: string
  domainId: DomainId
  difficulty: Difficulty
  stem: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
  reference: string
  topic: string
}

export interface DomainScoreBreakdown {
  domainId: DomainId
  correct: number
  total: number
  percent: number
}

export interface AttemptRecord {
  id: string
  mode: 'practice' | 'diagnostic' | 'mock-100' | 'simulated-200'
  date: number
  durationSeconds: number
  totalQuestions: number
  correctCount: number
  rawPercent: number
  scoredPercent: number // 180 scored items for simulated-200, or weighted score
  passed: boolean
  domainBreakdown: DomainScoreBreakdown[]
  missedQuestionIds: string[]
}

export interface RoadmapTask {
  id: string
  week: number
  title: string
  description: string
  domainIds?: DomainId[]
  actionTab?: NavTab
  estimatedMinutes: number
}

export interface ChecklistItem {
  id: string
  category: 'eligibility' | 'registration' | 'exam-day' | 'recertification'
  title: string
  detail: string
}

export interface UserProgress {
  examDate: string // YYYY-MM-DD
  darkMode: boolean
  completedChapters: DomainId[]
  completedRoadmapIds: string[]
  completedChecklistIds: string[]
  domainNotes: Partial<Record<DomainId, string>>
  flashcardStates: Record<string, SM2CardState>
  questionStats: Record<
    string,
    { attempts: number; correct: number; lastSeen: number; flagged?: boolean }
  >
  attempts: AttemptRecord[]
  studyStreakDays: number
  lastStudyDate: string // YYYY-MM-DD
  ceuHoursLogged: number
}
