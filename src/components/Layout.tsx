import React, { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  FlaskConical,
  Target,
  Award,
  ClipboardCheck,
  Trees,
  Flame,
  Sun,
  Moon,
  Menu,
  X,
  Calendar,
  Smartphone,
  Share,
  Download,
} from 'lucide-react'
import type { NavTab } from '../types'
import { useProgress } from '../store/useProgress'
import { ISA_PASSING_SCORE } from '../data/domains'
import { FLASHCARDS } from '../data/flashcards'

interface LayoutProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  examInProgress?: boolean
  children: React.ReactNode
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const NAV_ITEMS: {
  id: NavTab
  label: string
  mobileLabel: string
  sub: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'dashboard', label: 'Command Center', mobileLabel: 'Home', sub: 'Roadmap & Readiness', icon: LayoutDashboard },
  { id: 'study', label: 'Study Guide', mobileLabel: 'Study', sub: '10 Official Domains', icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards (SM-2)', mobileLabel: 'Cards', sub: 'Spaced Repetition', icon: Layers },
  { id: 'practice', label: 'Practice Quizzes', mobileLabel: 'Quiz', sub: '200-Q Adaptive Bank', icon: Target },
  { id: 'exam', label: 'Exam Simulator', mobileLabel: 'Exam', sub: '100-Q & Real 200-Q', icon: Award },
  { id: 'lab', label: 'Field & Exam Lab', mobileLabel: 'Lab', sub: 'Math, TRAQ, MADs', icon: FlaskConical },
  { id: 'tracker', label: 'Cert & Analytics', mobileLabel: 'Track', sub: 'History & Checklist', icon: ClipboardCheck },
]

const MOBILE_BOTTOM_TABS: NavTab[] = ['dashboard', 'study', 'flashcards', 'practice', 'exam']

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  examInProgress,
  children,
}) => {
  const { progress, readinessScore, toggleDarkMode } = useProgress()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showInstallModal, setShowInstallModal] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    setIsStandalone(standalone)

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      await deferredPrompt.userChoice
      setDeferredPrompt(null)
    } else {
      setShowInstallModal(true)
    }
  }

  const daysUntilExam = Math.max(
    0,
    Math.ceil(
      (new Date(progress.examDate + 'T09:00:00').getTime() - Date.now()) /
        86400000
    )
  )

  const dueFlashcards = FLASHCARDS.filter((c) => {
    const st = progress.flashcardStates[c.id]
    return !st || st.nextReviewAt <= Date.now()
  }).length

  if (examInProgress) {
    return (
      <div className="min-h-screen bg-[#F6F5F0] dark:bg-[#0D1612] text-[#14231B] dark:text-emerald-50">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F5F0] dark:bg-[#0D1612] text-[#14231B] dark:text-emerald-50 transition-colors">
      {/* Compact Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-2.5 pt-safe bg-[#142F23] text-white shadow-md">
        <div
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
            <Trees className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <div className="font-display font-bold text-sm leading-tight">ArborCert</div>
            <div className="text-[10px] font-mono-code text-emerald-300/90">
              {readinessScore}% ready • {daysUntilExam}d left
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {!isStandalone && (
            <button
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400 text-[#14231B] text-[11px] font-bold cursor-pointer"
              aria-label="Add to Home Screen"
            >
              <Smartphone className="w-3.5 h-3.5" />
              App
            </button>
          )}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            aria-label="Toggle theme"
          >
            {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            aria-label="More menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Desktop Sidebar & Mobile Drawer */}
      <aside
        className={`${
          mobileOpen ? 'fixed inset-0 z-50 flex' : 'hidden'
        } lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-72 shrink-0 flex-col bg-[#142F23] dark:bg-[#0B1410] text-emerald-50 border-r border-emerald-950/60`}
      >
        {/* Brand */}
        <div className="p-5 pt-safe flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-950/50">
              <Trees className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-tight text-white leading-none">
                ArborCert Studio
              </div>
              <div className="text-[11px] text-emerald-300/80 mt-1 font-medium">
                ISA Certified Arborist® Prep
              </div>
            </div>
          </div>
          {mobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-2 rounded-lg bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Live Readiness Pill */}
        <div className="px-4 pt-4">
          <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200/80">
                Exam Readiness
              </span>
              <span
                className={`text-xs font-mono-code font-bold px-2 py-0.5 rounded-full ${
                  readinessScore >= ISA_PASSING_SCORE
                    ? 'bg-emerald-400/20 text-emerald-300'
                    : 'bg-amber-400/20 text-amber-300'
                }`}
              >
                {readinessScore}% / {ISA_PASSING_SCORE}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/30 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  readinessScore >= ISA_PASSING_SCORE ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
                style={{ width: `${Math.max(4, readinessScore)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-emerald-200/75 pt-0.5">
              <span className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                {progress.studyStreakDays}-day streak
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-300" />
                {daysUntilExam}d to exam
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id)
                  setMobileOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
                  active
                    ? 'bg-emerald-500/20 text-white border border-emerald-400/35 shadow-sm'
                    : 'text-emerald-100/75 hover:bg-white/[0.06] hover:text-white border border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-emerald-300' : 'text-emerald-400/70'}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold leading-tight truncate">{item.label}</div>
                  <div className="text-[11px] text-emerald-200/60 truncate">{item.sub}</div>
                </div>
                {item.id === 'flashcards' && dueFlashcards > 0 && (
                  <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
                    {dueFlashcards}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Footer Controls */}
        <div className="p-4 pb-safe border-t border-white/10 space-y-2.5">
          {!isStandalone && (
            <button
              onClick={() => {
                setMobileOpen(false)
                handleInstallClick()
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-xs font-bold cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              Install as Phone App (Offline)
            </button>
          )}
          <div className="flex items-center justify-between text-xs text-emerald-200/70">
            <span>200 Qs • Offline PWA</span>
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              {progress.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{progress.darkMode ? 'Light' : 'Canopy'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content (extra bottom padding on mobile for thumb tab bar) */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-8">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          {children}
        </div>
      </main>

      {/* Fixed Mobile Thumb Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0B1410]/95 backdrop-blur-md border-t border-slate-200 dark:border-emerald-900/70 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto px-1 pt-1.5">
          {MOBILE_BOTTOM_TABS.map((tabId) => {
            const item = NAV_ITEMS.find((n) => n.id === tabId)!
            const Icon = item.icon
            const active = activeTab === tabId
            return (
              <button
                key={tabId}
                onClick={() => onSelectTab(tabId)}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition touch-manipulation cursor-pointer ${
                  active
                    ? 'text-[#1B4332] dark:text-emerald-300 font-bold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div
                  className={`p-1 rounded-xl transition ${
                    active ? 'bg-emerald-100 dark:bg-emerald-900/60' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] mt-0.5 leading-none">{item.mobileLabel}</span>
                {tabId === 'flashcards' && dueFlashcards > 0 && (
                  <span className="absolute top-0.5 right-3 w-2 h-2 rounded-full bg-amber-500" />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Add to Home Screen Helper Modal */}
      {showInstallModal && (
        <div
          onClick={() => setShowInstallModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-800 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#143326] text-emerald-300 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold">Install on Your Phone</h3>
              </div>
              <button
                onClick={() => setShowInstallModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-emerald-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Add <strong>ArborCert Studio</strong> to your phone’s Home Screen so it launches full-screen like a native app and caches your study guide, flashcards, and 200-question bank for <strong>offline study</strong>.
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                  <Share className="w-3.5 h-3.5" /> iPhone (Safari)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
                  <li>Open this link in <strong>Safari</strong>.</li>
                  <li>Tap the <strong>Share</strong> icon (square with upward arrow) at the bottom.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong> → <strong>Add</strong>.</li>
                </ol>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                  <Download className="w-3.5 h-3.5" /> Android (Chrome)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
                  <li>Open this link in <strong>Chrome</strong>.</li>
                  <li>Tap the <strong>⋮ menu</strong> in the top-right corner.</li>
                  <li>Tap <strong>Add to Home screen</strong> / <strong>Install app</strong>.</li>
                </ol>
              </div>
            </div>
            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
