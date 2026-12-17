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
  BookMarked,
  Bot,
  ExternalLink,
  Lock,
  ShieldAlert,
} from 'lucide-react'
import type { NavTab } from '../types'
import { useProgress } from '../store/useProgress'
import { ISA_PASSING_SCORE } from '../data/domains'
import { FLASHCARDS } from '../data/flashcards'
import { ALL_QUESTIONS } from '../data/questions'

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

const APK_RELEASE_URL = 'https://github.com/CrookNoah/isa-arborist-academy/releases/latest'

export function isRunningInAndroidApk(): boolean {
  if (typeof window === 'undefined') return false
  return window.location.hostname === 'appassets.androidplatform.net'
}

const NAV_ITEMS: {
  id: NavTab
  label: string
  mobileLabel: string
  sub: string
  group: 'core' | 'tools'
  icon: React.ComponentType<{ className?: string }>
}[] = [
  {
    id: 'dashboard',
    label: 'Command Center',
    mobileLabel: 'Home',
    sub: 'Readiness & 6-Wk Plan',
    group: 'core',
    icon: LayoutDashboard,
  },
  {
    id: 'study',
    label: 'Study Guide',
    mobileLabel: 'Study',
    sub: '10 ISA Domains + Audio',
    group: 'core',
    icon: BookOpen,
  },
  {
    id: 'flashcards',
    label: 'Flashcards (SM-2)',
    mobileLabel: 'Cards',
    sub: 'Active Recall Schedule',
    group: 'core',
    icon: Layers,
  },
  {
    id: 'practice',
    label: 'Practice Studio',
    mobileLabel: 'Quiz',
    sub: 'Targeted Domain Drills',
    group: 'core',
    icon: Target,
  },
  {
    id: 'exam',
    label: 'Exam Simulator',
    mobileLabel: 'Exam',
    sub: 'Form A, Form B & Mixed',
    group: 'core',
    icon: Award,
  },
  {
    id: 'reference',
    label: 'Field Manual',
    mobileLabel: 'Manual',
    sub: 'Species, Pests & Glossary',
    group: 'tools',
    icon: BookMarked,
  },
  {
    id: 'tutor',
    label: 'AI Coach',
    mobileLabel: 'AI Coach',
    sub: 'Tutor & Field Scenarios',
    group: 'tools',
    icon: Bot,
  },
  {
    id: 'lab',
    label: 'Field & Math Lab',
    mobileLabel: 'Field Lab',
    sub: 'NPK, Rigging, Soil & TRAQ',
    group: 'tools',
    icon: FlaskConical,
  },
  {
    id: 'tracker',
    label: 'Cert & Logs',
    mobileLabel: 'Tracker',
    sub: 'History, Backup & CEUs',
    group: 'tools',
    icon: ClipboardCheck,
  },
]

const MOBILE_BOTTOM_TABS: NavTab[] = ['dashboard', 'study', 'flashcards', 'practice', 'exam']
const MOBILE_TOOL_TABS: NavTab[] = ['reference', 'tutor', 'lab', 'tracker']
const LOCKED_TABS: NavTab[] = ['study', 'exam', 'lab', 'tutor', 'reference']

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
  const [isNativeApk, setIsNativeApk] = useState(false)

  useEffect(() => {
    const nativeApk = isRunningInAndroidApk()
    setIsNativeApk(nativeApk)

    const standalone =
      nativeApk ||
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

  useEffect(() => {
    if (!mobileOpen && !showInstallModal) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setShowInstallModal(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen, showInstallModal])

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
      (new Date(progress.examDate + 'T09:00:00').getTime() - Date.now()) / 86400000
    )
  )

  const dueFlashcards = FLASHCARDS.filter((c) => {
    const st = progress.flashcardStates[c.id]
    return !st || st.nextReviewAt <= Date.now()
  }).length

  if (examInProgress) {
    return (
      <div className="min-h-screen bg-[#F4F2EC] dark:bg-[#0C1310] text-[#14231B] dark:text-[#E6EFE9]">
        {children}
      </div>
    )
  }

  const isToolTabActive = MOBILE_TOOL_TABS.includes(activeTab)
  const isPenaltyLocked =
    progress.penalty.lockoutActive && progress.sprint.strictMode
  const isTabLocked = (tab: NavTab) =>
    isPenaltyLocked && LOCKED_TABS.includes(tab)
  const penaltyBannerText = `PENALTY BOX ACTIVE: ${progress.penalty.questionDebt} Qs · ${progress.penalty.flashcardDebt} CARDS OWED (+25% TAX)`

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F4F2EC] dark:bg-[#0C1310] text-[#14231B] dark:text-[#E6EFE9] transition-colors">
      {/* Compact Mobile Top Header + Quick Tools Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#163828] dark:bg-[#0C1310] text-white border-b border-[#0F291D] dark:border-[#1F3329]">
        {isPenaltyLocked && (
          <div
            role="alert"
            className="bg-[#7F1D1D] border-b border-[#9F1239] px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] font-mono-code tabular-nums font-bold text-white"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <ShieldAlert className="w-3.5 h-3.5 text-[#FDA4AF] shrink-0" />
              <span className="truncate">{penaltyBannerText}</span>
            </div>
            {activeTab !== 'dashboard' && (
              <button
                type="button"
                onClick={() => onSelectTab('dashboard')}
                className="shrink-0 px-2 py-0.5 rounded bg-[#9F1239] border border-white/25 text-[10px] uppercase cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        )}
        <div className="flex items-center justify-between px-3.5 py-2 pt-safe">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center gap-2.5 text-left min-h-[44px] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0F291D] border border-[#2A533F] flex items-center justify-center">
              <Trees className="w-4 h-4 text-[#D97706]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm leading-tight tracking-tight">
                ArborCert Manual
              </div>
              <div className="text-[11px] font-mono-code tabular-nums text-[#B7CEC2]">
                {readinessScore}% ready · {daysUntilExam}d left
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-w-[44px] min-h-[44px] rounded-lg bg-white/10 hover:bg-white/15 flex items-center justify-center cursor-pointer"
              aria-label={progress.darkMode ? 'Switch to archival paper light mode' : 'Switch to dark canopy mode'}
            >
              {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Open Tools and Reference Menu"
              className={`min-h-[44px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                mobileOpen || isToolTabActive
                  ? 'bg-[#B45309] border-[#D97706] text-white'
                  : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Tools</span>
            </button>
          </div>
        </div>

        {/* Crisp 4-Tool Quick Pill Bar (Field Manual, AI Coach, Field Lab, Tracker) */}
        <div
          role="navigation"
          aria-label="Field tools quick access"
          className="grid grid-cols-4 gap-1 px-2.5 pb-2 border-t border-white/10 pt-1.5 bg-[#122E21] dark:bg-[#090F0C]"
        >
          {MOBILE_TOOL_TABS.map((tabId) => {
            const item = NAV_ITEMS.find((n) => n.id === tabId)!
            const Icon = item.icon
            const active = activeTab === tabId
            const locked = isTabLocked(tabId)
            return (
              <button
                key={tabId}
                type="button"
                disabled={locked}
                aria-disabled={locked}
                title={locked ? 'Locked during Penalty Box — clear debt first' : undefined}
                onClick={() => {
                  if (!locked) onSelectTab(tabId)
                }}
                className={`min-h-[36px] px-2 py-1 rounded-md text-[11px] font-semibold flex items-center justify-center gap-1.5 transition ${
                  locked
                    ? 'opacity-45 cursor-not-allowed text-[#9BB8A9]'
                    : active
                    ? 'bg-[#F4F2EC] text-[#163828] font-bold cursor-pointer'
                    : 'text-[#C8DDD2] hover:bg-white/10 cursor-pointer'
                }`}
              >
                {locked ? (
                  <Lock className="w-3 h-3 shrink-0 text-[#FDA4AF]" />
                ) : (
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{item.mobileLabel}</span>
              </button>
            )
          })}
        </div>
      </header>

      {/* Mobile Tools Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/60"
          aria-hidden="true"
        />
      )}

      {/* Desktop Technical Sidebar & Mobile Tools Sheet */}
      <aside
        aria-label="Primary navigation"
        className={`${
          mobileOpen ? 'fixed inset-y-0 right-0 w-80 max-w-[90vw] z-50 flex' : 'hidden'
        } lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-72 shrink-0 flex-col bg-[#163828] dark:bg-[#0E1713] text-[#E6EFE9] border-l lg:border-l-0 lg:border-r border-[#0F291D] dark:border-[#1F3329]`}
      >
        {/* Brand Masthead */}
        <div className="px-4 py-4 pt-safe flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0F291D] border border-[#2C5642] flex items-center justify-center">
              <Trees className="w-5 h-5 text-[#D97706]" />
            </div>
            <div>
              <div className="font-display font-bold text-base tracking-tight text-white leading-none">
                ArborCert Studio
              </div>
              <div className="text-[11px] font-mono-code text-[#A7C4B5] mt-1">
                ISA FIELD MANUAL · REV 2026
              </div>
            </div>
          </div>
          {mobileOpen && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Live Readiness Specification Box */}
        <div className="px-3.5 pt-3.5">
          <div className="rounded-xl bg-[#0F291D] dark:bg-[#121D17] border border-[#264B39] dark:border-[#1F3329] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#A7C4B5]">
                Readiness Index
              </span>
              <span
                className={`text-xs font-mono-code tabular-nums font-bold px-2 py-0.5 rounded-md border ${
                  readinessScore >= ISA_PASSING_SCORE
                    ? 'bg-[#15803D]/25 border-[#22C55E]/40 text-[#86EFAC]'
                    : 'bg-[#B45309]/25 border-[#D97706]/40 text-[#FCD34D]'
                }`}
              >
                {readinessScore}% / {ISA_PASSING_SCORE}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-sm bg-black/40 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  readinessScore >= ISA_PASSING_SCORE ? 'bg-[#22C55E]' : 'bg-[#D97706]'
                }`}
                style={{ width: `${Math.max(4, readinessScore)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-code tabular-nums text-[#B7CEC2] pt-0.5">
              <span className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#D97706]" />
                {progress.studyStreakDays}d streak
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#A7C4B5]" />
                T−{daysUntilExam}d
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-3.5 space-y-4">
          <div className="space-y-1">
            <div className="px-2.5 pb-1 text-[10px] font-mono-code font-bold uppercase tracking-widest text-[#8BAE9C]">
              Core Curriculum
            </div>
            {NAV_ITEMS.filter((i) => i.group === 'core').map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              const locked = isTabLocked(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={locked}
                  aria-disabled={locked}
                  title={locked ? 'Locked during Penalty Box — clear debt first' : undefined}
                  onClick={() => {
                    if (locked) return
                    onSelectTab(item.id)
                    setMobileOpen(false)
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-left transition border ${
                    locked
                      ? 'opacity-45 cursor-not-allowed text-[#9BB8A9] border-transparent'
                      : active
                      ? 'bg-[#F4F2EC] text-[#163828] border-[#D8D5CA] font-semibold cursor-pointer'
                      : 'text-[#D6E6DD] hover:bg-white/[0.06] hover:text-white border-transparent cursor-pointer'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      locked
                        ? 'text-[#9BB8A9]'
                        : active
                        ? 'text-[#163828]'
                        : 'text-[#8BAE9C]'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">{item.label}</div>
                    <div
                      className={`text-[11px] truncate ${
                        active ? 'text-[#4A5950]' : 'text-[#9BB8A9]'
                      }`}
                    >
                      {locked ? 'Locked · Clear penalty debt' : item.sub}
                    </div>
                  </div>
                  {locked ? (
                    <Lock className="w-3.5 h-3.5 text-[#FDA4AF] shrink-0" />
                  ) : (
                    item.id === 'flashcards' && dueFlashcards > 0 && (
                      <span
                        className={`text-[11px] font-mono-code tabular-nums font-bold px-1.5 py-0.5 rounded-md ${
                          active
                            ? 'bg-[#B45309] text-white'
                            : 'bg-[#B45309]/30 text-[#FCD34D] border border-[#D97706]/40'
                        }`}
                      >
                        {dueFlashcards}
                      </span>
                    )
                  )}
                </button>
              )
            })}
          </div>

          <div className="space-y-1">
            <div className="px-2.5 pb-1 text-[10px] font-mono-code font-bold uppercase tracking-widest text-[#8BAE9C]">
              Field Reference &amp; Tools
            </div>
            {NAV_ITEMS.filter((i) => i.group === 'tools').map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              const locked = isTabLocked(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={locked}
                  aria-disabled={locked}
                  title={locked ? 'Locked during Penalty Box — clear debt first' : undefined}
                  onClick={() => {
                    if (locked) return
                    onSelectTab(item.id)
                    setMobileOpen(false)
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-left transition border ${
                    locked
                      ? 'opacity-45 cursor-not-allowed text-[#9BB8A9] border-transparent'
                      : active
                      ? 'bg-[#F4F2EC] text-[#163828] border-[#D8D5CA] font-semibold cursor-pointer'
                      : 'text-[#D6E6DD] hover:bg-white/[0.06] hover:text-white border-transparent cursor-pointer'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      locked
                        ? 'text-[#9BB8A9]'
                        : active
                        ? 'text-[#B45309]'
                        : 'text-[#D97706]'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">{item.label}</div>
                    <div
                      className={`text-[11px] truncate ${
                        active ? 'text-[#4A5950]' : 'text-[#9BB8A9]'
                      }`}
                    >
                      {locked ? 'Locked · Clear penalty debt' : item.sub}
                    </div>
                  </div>
                  {locked && <Lock className="w-3.5 h-3.5 text-[#FDA4AF] shrink-0" />}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Footer Controls + Native Android APK Download Card (Browser Only) */}
        <div className="p-3.5 pb-safe border-t border-white/10 space-y-2.5">
          {!isNativeApk && (
            <div className="rounded-xl bg-[#0F291D] dark:bg-[#121D17] border border-[#2C5642] dark:border-[#1F3329] p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    Native Android APK
                  </div>
                  <p className="text-[11px] text-[#A7C4B5] leading-snug mt-0.5">
                    100% offline build with bundled Kokoro neural read-along audio.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={APK_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition"
                >
                  <span>Download APK</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {!isStandalone && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      handleInstallClick()
                    }}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#E6EFE9] cursor-pointer"
                    title="Add Web App to iOS / Desktop Home Screen"
                  >
                    PWA
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-[11px] font-mono-code tabular-nums text-[#A7C4B5]">
            <span>{ALL_QUESTIONS.length} Qs · ANSI A300-23</span>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-h-[36px] flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-white transition cursor-pointer"
            >
              {progress.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{progress.darkMode ? 'Paper' : 'Canopy'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-10">
        {isPenaltyLocked && (
          <div
            role="alert"
            className="hidden lg:flex sticky top-0 z-30 bg-[#7F1D1D] border-b-2 border-[#9F1239] px-6 py-2.5 items-center justify-between gap-3 text-xs font-mono-code tabular-nums font-bold text-white"
          >
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#FDA4AF] shrink-0" />
              <span>{penaltyBannerText}</span>
            </div>
            <div className="flex items-center gap-2">
              {activeTab !== 'dashboard' && (
                <button
                  type="button"
                  onClick={() => onSelectTab('dashboard')}
                  className="px-2.5 py-1 rounded-md bg-[#9F1239] hover:bg-[#881337] border border-white/25 text-[11px] uppercase cursor-pointer"
                >
                  Return to Penalty Box
                </button>
              )}
            </div>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          {children}
        </div>
      </main>

      {/* Fixed Mobile 5-Tab Primary Thumb Bar */}
      <nav
        aria-label="Primary mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFFFF] dark:bg-[#0E1713] border-t border-[#D8D5CA] dark:border-[#1F3329] pb-safe"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto px-1 pt-1">
          {MOBILE_BOTTOM_TABS.map((tabId) => {
            const item = NAV_ITEMS.find((n) => n.id === tabId)!
            const Icon = item.icon
            const active = activeTab === tabId
            const locked = isTabLocked(tabId)
            return (
              <button
                key={tabId}
                type="button"
                disabled={locked}
                aria-disabled={locked}
                onClick={() => {
                  if (!locked) onSelectTab(tabId)
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative min-h-[48px] flex flex-col items-center justify-center py-1 rounded-lg transition touch-manipulation ${
                  locked
                    ? 'opacity-40 cursor-not-allowed text-[#4A5950] dark:text-[#98ADA2]'
                    : active
                    ? 'text-[#163828] dark:text-[#86EFAC] font-bold cursor-pointer'
                    : 'text-[#4A5950] dark:text-[#98ADA2] cursor-pointer'
                }`}
              >
                <div
                  className={`px-2.5 py-0.5 rounded-md transition ${
                    active && !locked ? 'bg-[#163828]/10 dark:bg-[#1F3329]' : ''
                  }`}
                >
                  {locked ? (
                    <Lock className="w-4 h-4 text-[#9F1239] dark:text-[#FDA4AF]" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-[10px] mt-0.5 leading-none">{item.mobileLabel}</span>
                {!locked && tabId === 'flashcards' && dueFlashcards > 0 && (
                  <span
                    className="absolute top-1 right-3 w-2 h-2 rounded-full bg-[#B45309]"
                    aria-label={`${dueFlashcards} flashcards due`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Add to Home Screen Helper Modal (Browser Only) */}
      {showInstallModal && !isNativeApk && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-dialog-title"
          onClick={() => setShowInstallModal(false)}
          className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-6 shadow-lg space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#163828] text-white flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h2 id="install-dialog-title" className="font-display text-lg font-bold">
                  Offline Field Installation
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                aria-label="Close installation instructions"
                className="min-w-[40px] min-h-[40px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#4A5950] dark:text-[#98ADA2] leading-relaxed">
              Install <strong>ArborCert Studio</strong> for offline field study. On Android, we recommend the signed native APK so all 10 chapters of Kokoro neural narration run offline without browser cache eviction.
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-2">
                <div className="font-bold flex items-center justify-between text-[#163828] dark:text-[#86EFAC]">
                  <span className="flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5" /> Android Native Package (.apk)
                  </span>
                  <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded-md bg-[#B45309]/15 text-[#B45309] dark:text-[#FCD34D]">
                    RECOMMENDED
                  </span>
                </div>
                <p className="text-[#4A5950] dark:text-[#98ADA2]">
                  Self-contained Android package (`com.seasonedtree.arborcert`) with bundled neural audio and JSON backup support.
                </p>
                <a
                  href={APK_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-bold transition"
                >
                  <span>Download Latest Android APK</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-[#163828] dark:text-[#86EFAC]">
                  <Share className="w-3.5 h-3.5" /> iPhone / iPad (Safari PWA)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[#4A5950] dark:text-[#98ADA2]">
                  <li>Open this page in <strong>Safari</strong>.</li>
                  <li>Tap <strong>Share</strong>, then select <strong>Add to Home Screen</strong>.</li>
                </ol>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInstallModal(false)}
              className="w-full min-h-[44px] py-2.5 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
