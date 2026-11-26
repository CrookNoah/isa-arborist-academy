import React, { useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Keyboard,
  Layers,
  RotateCcw,
  Sparkles,
  Sparkle,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP } from '../data/domains'
import { FLASHCARDS } from '../data/flashcards'
import { useProgress } from '../store/useProgress'
import type { DomainId } from '../types'

export const Flashcards: React.FC = () => {
  const { progress, rateFlashcard } = useProgress()
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all')
  const [queueMode, setQueueMode] = useState<'due' | 'all'>('due')
  const [flipped, setFlipped] = useState(false)
  const [sessionReviewed, setSessionReviewed] = useState(0)
  const [cardIndex, setCardIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [swipeDelta, setSwipeDelta] = useState(0)

  const filteredCards = useMemo(() => {
    const now = Date.now()
    return FLASHCARDS.filter((c) => {
      if (domainFilter !== 'all' && c.domainId !== domainFilter) return false
      if (queueMode === 'due') {
        const st = progress.flashcardStates[c.id]
        return !st || st.nextReviewAt <= now
      }
      return true
    })
  }, [domainFilter, queueMode, progress.flashcardStates])

  const currentCard = filteredCards[cardIndex % Math.max(1, filteredCards.length)]

  const masteredCount = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      const st = progress.flashcardStates[c.id]
      return st && st.interval >= 6
    }).length
  }, [progress.flashcardStates])

  const dueCount = useMemo(() => {
    const now = Date.now()
    return FLASHCARDS.filter((c) => {
      const st = progress.flashcardStates[c.id]
      return !st || st.nextReviewAt <= now
    }).length
  }, [progress.flashcardStates])

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!currentCard) return
    rateFlashcard(currentCard.id, rating)
    setSessionReviewed((n) => n + 1)
    setFlipped(false)
    if (queueMode === 'all') {
      setCardIndex((i) => (i + 1) % Math.max(1, filteredCards.length))
    } else {
      setCardIndex(0)
    }
  }

  // Keyboard shortcuts: Space to flip, 1-4 to rate when flipped
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return
      }
      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        handleRate(Number(e.key) as 1 | 2 | 3 | 4)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const currentState = currentCard ? progress.flashcardStates[currentCard.id] : undefined

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <Layers className="w-7 h-7 text-emerald-700 dark:text-emerald-400" />
            SM-2 Spaced Repetition Deck
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            100 high-yield ISA terminology, standards, and field-number cards scheduled intelligently.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono-code">
          <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900">
            Due: <strong className="text-amber-700 dark:text-amber-400">{dueCount}</strong>
          </div>
          <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900">
            Mastered: <strong className="text-emerald-700 dark:text-emerald-400">{masteredCount}/{FLASHCARDS.length}</strong>
          </div>
          <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#13201A] border border-slate-200 dark:border-emerald-900">
            Today: <strong>{sessionReviewed}</strong>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setQueueMode('due')
              setCardIndex(0)
              setFlipped(false)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              queueMode === 'due'
                ? 'bg-[#1B4332] text-white'
                : 'bg-slate-100 dark:bg-[#0D1612] text-slate-600 dark:text-slate-300'
            }`}
          >
            Due Queue ({dueCount})
          </button>
          <button
            onClick={() => {
              setQueueMode('all')
              setCardIndex(0)
              setFlipped(false)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              queueMode === 'all'
                ? 'bg-[#1B4332] text-white'
                : 'bg-slate-100 dark:bg-[#0D1612] text-slate-600 dark:text-slate-300'
            }`}
          >
            Browse All ({FLASHCARDS.length})
          </button>
        </div>

        <select
          value={domainFilter}
          onChange={(e) => {
            setDomainFilter(e.target.value as DomainId | 'all')
            setCardIndex(0)
            setFlipped(false)
          }}
          className="rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900 px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="all">All 10 ISA Domains</option>
          {DOMAINS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.number}. {d.name} ({d.weight}%)
            </option>
          ))}
        </select>
      </div>

      {/* Card Stage */}
      {!currentCard ? (
        <div className="rounded-3xl bg-white dark:bg-[#13201A] border border-emerald-200 dark:border-emerald-800 p-12 text-center space-y-4 shadow-sm">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h2 className="font-display text-2xl font-bold">All caught up for now!</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            You have zero flashcards due in this filter. Switch to <strong>Browse All</strong> to cram extra cards or move over to Practice Quizzes.
          </p>
          <button
            onClick={() => setQueueMode('all')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Review All Cards
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>
              Card <strong>{(cardIndex % filteredCards.length) + 1}</strong> of{' '}
              <strong>{filteredCards.length}</strong> in queue
            </span>
            <span className="flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              Space = Flip • Keys 1–4 = Rate
            </span>
          </div>

          {/* 3D Flip Card (Tap to Flip • Swipe Left=Again / Right=Good when flipped) */}
          <div
            onClick={() => {
              if (Math.abs(swipeDelta) < 10) setFlipped((f) => !f)
            }}
            onTouchStart={(e) => {
              setTouchStartX(e.touches[0].clientX)
              setSwipeDelta(0)
            }}
            onTouchMove={(e) => {
              if (touchStartX === null) return
              setSwipeDelta(e.touches[0].clientX - touchStartX)
            }}
            onTouchEnd={() => {
              if (flipped && Math.abs(swipeDelta) > 75) {
                handleRate(swipeDelta > 0 ? 3 : 1)
              }
              setTouchStartX(null)
              setSwipeDelta(0)
            }}
            style={{
              transform: flipped && swipeDelta !== 0 ? `translateX(${Math.max(-90, Math.min(90, swipeDelta * 0.6))}px)` : undefined,
            }}
            className="perspective-1000 cursor-pointer select-none touch-pan-y transition-transform"
          >
            <div
              className={`relative min-h-[320px] sm:min-h-[350px] w-full transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-[#13201A] border-2 border-slate-200/90 dark:border-emerald-900/80 p-7 sm:p-10 shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: DOMAIN_MAP[currentCard.domainId].color }}
                  >
                    {DOMAIN_MAP[currentCard.domainId].shortName}
                  </span>
                  <span className="text-xs font-mono-code text-slate-400">
                    {currentCard.tag}
                  </span>
                </div>

                <div className="my-auto py-6 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-3">
                    Active Recall Question
                  </div>
                  <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#14231B] dark:text-white">
                    {currentCard.front}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100 dark:border-emerald-900/50">
                  <span>
                    {currentState
                      ? `Interval: ${currentState.interval < 1 ? '<1d' : `${currentState.interval}d`} • Ease ${currentState.easeFactor}`
                      : 'New Card'}
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Click card or press Space to reveal →
                  </span>
                </div>
              </div>

              {/* BACK */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#143326] to-[#1B4332] text-white border-2 border-emerald-500/40 p-7 sm:p-10 shadow-xl flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-emerald-200">
                    ISA Exam Answer
                  </span>
                  <span className="text-xs font-mono-code text-emerald-300/80">
                    {currentCard.tag}
                  </span>
                </div>

                <div className="my-auto py-4 text-center space-y-4">
                  <p className="text-lg sm:text-xl font-medium leading-relaxed text-white">
                    {currentCard.back}
                  </p>
                  {currentCard.memoryHook && (
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400/20 border border-amber-300/35 text-xs text-amber-200">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        <strong>Memory Cue:</strong> {currentCard.memoryHook}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-center text-xs text-emerald-200/75 pt-2 border-t border-white/10">
                  Rate how easily you recalled this below to optimize your SM-2 review interval
                </div>
              </div>
            </div>
          </div>

          {/* SM-2 Rating Buttons */}
          {flipped ? (
            <div className="grid grid-cols-4 gap-2.5">
              {(
                [
                  { r: 1, label: 'Again', sub: '~15 min', cls: 'bg-rose-600 hover:bg-rose-500 text-white' },
                  { r: 2, label: 'Hard', sub: '1–3 days', cls: 'bg-amber-600 hover:bg-amber-500 text-white' },
                  { r: 3, label: 'Good', sub: '1–6+ days', cls: 'bg-emerald-700 hover:bg-emerald-600 text-white' },
                  { r: 4, label: 'Easy', sub: '4–10+ days', cls: 'bg-sky-700 hover:bg-sky-600 text-white' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.r}
                  onClick={() => handleRate(btn.r)}
                  className={`py-3 px-2 rounded-2xl font-bold text-sm transition shadow-sm cursor-pointer flex flex-col items-center ${btn.cls}`}
                >
                  <span>
                    [{btn.r}] {btn.label}
                  </span>
                  <span className="text-[11px] font-normal opacity-85">{btn.sub}</span>
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={() => setFlipped(true)}
              className="w-full py-3.5 rounded-2xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-sm transition shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkle className="w-4 h-4" />
              Show Answer (Space)
            </button>
          )}
        </div>
      )}
    </div>
  )
}
