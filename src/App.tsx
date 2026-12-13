import React, { useState } from 'react'
import { QUESTION_DOMAIN_MAP } from './data/questions'
import { ProgressProvider } from './store/useProgress'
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

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const [studyDomain, setStudyDomain] = useState<DomainId | undefined>(undefined)
  const [quizPresetDomain, setQuizPresetDomain] = useState<DomainId | undefined>(undefined)
  const [quizPresetMode, setQuizPresetMode] = useState<string | undefined>(undefined)
  const [tutorSeed, setTutorSeed] = useState<AITutorSeed | null>(null)
  const [examInProgress, setExamInProgress] = useState(false)

  const handleNavigate = (
    tab: NavTab,
    options?: { domainId?: DomainId; quickQuizMode?: string }
  ) => {
    if (tab === 'study' && options?.domainId) {
      setStudyDomain(options.domainId)
    }
    if (tab === 'practice') {
      setQuizPresetDomain(options?.domainId)
      setQuizPresetMode(options?.quickQuizMode)
    }
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAskTutor = (seed: AITutorSeed) => {
    setTutorSeed(seed)
    setActiveTab('tutor')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Layout
      activeTab={activeTab}
      onSelectTab={(tab) => setActiveTab(tab)}
      examInProgress={examInProgress}
    >
      {activeTab === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
      {activeTab === 'study' && (
        <StudyGuide
          initialDomainId={studyDomain}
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
          onClearPreset={() => {
            setQuizPresetDomain(undefined)
            setQuizPresetMode(undefined)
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
