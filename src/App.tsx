import React, { useCallback, useEffect, useRef, useState } from 'react'
import { QUESTION_DOMAIN_MAP } from './data/questions'
import { ProgressProvider, useProgress } from './store/useProgress'
import { Layout } from './components/Layout'
import { Dashboard } from './components/Dashboard'
import { StudyGuide } from './components/StudyGuide'
import { Flashcards } from './components/Flashcards'
import { FieldLab } from './components/FieldLab'
import { PracticeQuiz } from './components/PracticeQuiz'
import { ExamSimulator } from './components/ExamSimulator'
import { ReferenceManual } from './components/ReferenceManual'
import { AITutor } from './components/AITutor'
import { CertTracker } from './components/CertTracker'
import type { AITutorSeed, DomainId, NavTab } from './types'

const LOCKED_TABS: NavTab[] = ['study', 'exam', 'lab', 'tutor', 'reference']

const AppContent: React.FC = () => {
  const { progress } = useProgress()
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const [studyDomain, setStudyDomain] = useState<DomainId | undefined>(undefined)
  const [openTruckMode, setOpenTruckMode] = useState<boolean>(false)
  const [quizPresetDomain, setQuizPresetDomain] = useState<DomainId | undefined>(undefined)
  const [quizPresetMode, setQuizPresetMode] = useState<string | undefined>(undefined)
  const [quizPresetCount, setQuizPresetCount] = useState<number | undefined>(undefined)
  const [tutorSeed, setTutorSeed] = useState<AITutorSeed | null>(null)
  const [examInProgress, setExamInProgress] = useState(false)

  const isPenaltyLocked =
    progress.penalty.lockoutActive && progress.sprint.strictMode

  const activeTabRef = useRef<NavTab>(activeTab)
  activeTabRef.current = activeTab

  const examInProgressRef = useRef<boolean>(examInProgress)
  examInProgressRef.current = examInProgress

  const isPenaltyLockedRef = useRef<boolean>(isPenaltyLocked)
  isPenaltyLockedRef.current = isPenaltyLocked

  const navigateToTab = useCallback((tab: NavTab, pushHistory = true) => {
    const safeTab: NavTab =
      isPenaltyLockedRef.current && LOCKED_TABS.includes(tab)
        ? 'dashboard'
        : tab

    if (pushHistory && safeTab !== activeTabRef.current) {
      try {
        window.history.pushState({ tab: safeTab }, '')
      } catch {
        // Ignore history API restrictions
      }
    }

    setActiveTab(safeTab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Redirect to dashboard immediately if Penalty Box activates while on a locked tab
  useEffect(() => {
    if (isPenaltyLocked && LOCKED_TABS.includes(activeTab)) {
      setOpenTruckMode(false)
      setActiveTab('dashboard')
    }
  }, [isPenaltyLocked, activeTab])

  // Sync tab navigation with browser/WebView history so Android Back returns to prior tab
  // (or stays in exam when an exam is in progress) instead of exiting the APK
  useEffect(() => {
    try {
      window.history.replaceState({ tab: 'dashboard' }, '')
    } catch {
      // Ignore history API restrictions
    }

    const onPopState = (e: PopStateEvent) => {
      if (examInProgressRef.current) {
        try {
          window.history.pushState({ tab: 'exam' }, '')
        } catch {
          // Ignore
        }
        return
      }
      const stateTab = (e.state as { tab?: NavTab } | null)?.tab
      const targetTab: NavTab = stateTab ?? 'dashboard'
      const safeTab: NavTab =
        isPenaltyLockedRef.current && LOCKED_TABS.includes(targetTab)
          ? 'dashboard'
          : targetTab
      setActiveTab(safeTab)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleNavigate = (
    tab: NavTab,
    options?: {
      domainId?: DomainId
      quickQuizMode?: string
      questionCount?: number
    }
  ) => {
    if (isPenaltyLocked && LOCKED_TABS.includes(tab)) {
      navigateToTab('dashboard')
      return
    }
    if (tab === 'study' && options?.domainId) {
      setStudyDomain(options.domainId)
    }
    if (tab === 'practice') {
      setQuizPresetDomain(options?.domainId)
      setQuizPresetMode(options?.quickQuizMode)
      setQuizPresetCount(options?.questionCount)
    }
    navigateToTab(tab)
  }

  const handleLaunchTruckMode = (domainId?: DomainId) => {
    if (isPenaltyLocked) {
      navigateToTab('dashboard')
      return
    }
    if (domainId) {
      setStudyDomain(domainId)
    }
    setOpenTruckMode(true)
    navigateToTab('study')
  }

  const handleAskTutor = (seed: AITutorSeed) => {
    if (isPenaltyLocked) {
      navigateToTab('dashboard')
      return
    }
    setTutorSeed(seed)
    navigateToTab('tutor')
  }

  return (
    <Layout
      activeTab={activeTab}
      onSelectTab={(tab) => navigateToTab(tab)}
      examInProgress={examInProgress}
    >
      {activeTab === 'dashboard' && (
        <Dashboard
          onNavigate={handleNavigate}
          onLaunchTruckMode={handleLaunchTruckMode}
        />
      )}
      {activeTab === 'study' && (
        <StudyGuide
          initialDomainId={studyDomain}
          autoOpenTruckMode={openTruckMode}
          onTruckModeClosed={() => setOpenTruckMode(false)}
          onDrillDomain={(domId) => handleNavigate('practice', { domainId: domId })}
          onAskTutor={handleAskTutor}
        />
      )}
      {activeTab === 'flashcards' && <Flashcards />}
      {activeTab === 'lab' && <FieldLab />}
      {activeTab === 'practice' && (
        <PracticeQuiz
          presetDomain={quizPresetDomain}
          presetMode={quizPresetMode}
          presetCount={quizPresetCount}
          onClearPreset={() => {
            setQuizPresetDomain(undefined)
            setQuizPresetMode(undefined)
            setQuizPresetCount(undefined)
          }}
          onAskTutor={handleAskTutor}
        />
      )}
      {activeTab === 'exam' && (
        <ExamSimulator
          onExamActiveChange={setExamInProgress}
          onAskTutor={handleAskTutor}
        />
      )}
      {activeTab === 'reference' && (
        <ReferenceManual
          onAskTutor={handleAskTutor}
          onNavigateDomain={(domId) => handleNavigate('study', { domainId: domId })}
        />
      )}
      {activeTab === 'tutor' && (
        <AITutor
          seed={tutorSeed}
          onClearSeed={() => setTutorSeed(null)}
          onNavigateDomain={(domId) => handleNavigate('study', { domainId: domId })}
        />
      )}
      {activeTab === 'tracker' && <CertTracker />}
    </Layout>
  )
}

export default function App() {
  return (
    <ProgressProvider allQuestionDomains={QUESTION_DOMAIN_MAP}>
      <AppContent />
    </ProgressProvider>
  )
}
