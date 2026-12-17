import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  CheckCircle2,
  Eye,
  Keyboard,
  Layers,
  RotateCcw,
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
  const [requeueIds, setRequeueIds] = useState<string[]>([])
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [swipeDelta, setSwipeDelta] = useState(0)

  const filteredCards = useMemo(() => {
    const now = Date.now()
    const requeueSet = new Set(requeueIds)

    if (queueMode === 'all') {
      return FLASHCARDS.filter(
        (c) => domainFilter === 'all' || c.domainId === domainFilter
      )
    }

    const regularDue: typeof FLASHCARDS = []
    const requeuedMap = new Map<string, (typeof FLASHCARDS)[number]>()

    for (const c of FLASHCARDS) {
      if (domainFilter !== 'all' && c.domainId !== domainFilter) continue
      if (requeueSet.has(c.id)) {
        requeuedMap.set(c.id, c)
        continue
      }
      const st = progress.flashcardStates[c.id]
      if (!st || st.nextReviewAt <= now) {
        regularDue.push(c)
      }
    }

    // Resurface 'Again' cards in-session after a short buffer (or immediately if queue is small)
    const orderedRequeued = requeueIds
      .map((id) => requeuedMap.get(id))
      .filter((c): c is (typeof FLASHCARDS)[number] => Boolean(c))

    if (orderedRequeued.length === 0) return regularDue
    if (regularDue.length <= 2) return [...regularDue, ...orderedRequeued]

    // Interleave the oldest requeued card after 2 regular due cards so it resurfaces promptly
    return [
      ...regularDue.slice(0, 2),
      orderedRequeued[0],
      ...regularDue.slice(2),
      ...orderedRequeued.slice(1),
    ]
  }, [domainFilter, queueMode, progress.flashcardStates, requeueIds])

  const currentCard = filteredCards[cardIndex % Math.max(1, filteredCards.length)]
  const isRequeuedCard = currentCard ? requeueIds.includes(currentCard.id) : false

  const masteredCount = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      const st = progress.flashcardStates[c.id]
      return st && st.interval >= 6
    }).length
  }, [progress.flashcardStates])

  const dueCount = useMemo(() => {
    const now = Date.now()
    const requeueSet = new Set(requeueIds)
    return FLASHCARDS.filter((c) => {
      if (requeueSet.has(c.id)) return true
      const st = progress.flashcardStates[c.id]
      return !st || st.nextReviewAt <= now
    }).length
  }, [progress.flashcardStates, requeueIds])

  const handleRate = useCallback(
    (rating: 1 | 2 | 3 | 4) => {
      if (!currentCard) return
      rateFlashcard(currentCard.id, rating)
      setSessionReviewed((n) => n + 1)
      setFlipped(false)

      if (rating === 1) {
        // Keep 'Again' cards in an in-session re-queue (moved to back) so they resurface this session
        setRequeueIds((prev) => [
          ...prev.filter((id) => id !== currentCard.id),
          currentCard.id,
        ])
      } else {
        setRequeueIds((prev) => prev.filter((id) => id !== currentCard.id))
      }

      if (queueMode === 'all') {
        setCardIndex((i) => (i + 1) % Math.max(1, filteredCards.length))
      } else {
        setCardIndex(0)
      }
    },
    [currentCard, rateFlashcard, queueMode, filteredCards.length]
  )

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
  }, [flipped, handleRate])

  const currentState = currentCard ? progress.flashcardStates[currentCard.id] : undefined

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D]">
            ACTIVE RECALL · SUPERMEMO-2 INTERVAL ENGINE
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5 mt-0.5">
            <Layers className="w-7 h-7 text-[#163828] dark:text-[#86EFAC]" />
            SM-2 Technical Flashcards
          </h1>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] mt-1">
            {FLASHCARDS.length} high-yield ISA standards, knots, nutrient mobility rules, and ANSI specifications.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code tabular-nums">
          <div className="px-3 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329]">
            Due: <strong className="text-[#B45309] dark:text-[#FCD34D]">{dueCount}</strong>
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329]">
            Mastered:{' '}
            <strong className="text-[#15803D] dark:text-[#86EFAC]">
              {masteredCount}/{FLASHCARDS.length}
            </strong>
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329]">
            Session: <strong>{sessionReviewed}</strong>
          </div>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQueueMode('due')
              setCardIndex(0)
              setFlipped(false)
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold transition cursor-pointer ${
              queueMode === 'due'
                ? 'bg-[#163828] text-white'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] text-[#4A5950] dark:text-[#98ADA2] border border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            Due Queue ({dueCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setQueueMode('all')
              setCardIndex(0)
              setFlipped(false)
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-mono-code tabular-nums font-bold transition cursor-pointer ${
              queueMode === 'all'
                ? 'bg-[#163828] text-white'
                : 'bg-[#F4F2EC] dark:bg-[#0C1310] text-[#4A5950] dark:text-[#98ADA2] border border-[#D8D5CA] dark:border-[#1F3329]'
            }`}
          >
            Full Deck ({FLASHCARDS.length})
          </button>
        </div>

        <div>
          <label htmlFor="flashcard-domain-select" className="sr-only">
            Filter flashcards by ISA domain
          </label>
          <select
            id="flashcard-domain-select"
            value={domainFilter}
            onChange={(e) => {
              setDomainFilter(e.target.value as DomainId | 'all')
              setCardIndex(0)
              setFlipped(false)
            }}
            className="min-h-[40px] rounded-lg bg-[#F4F2EC] dark:bg-[#0C1310] border border-[#D8D5CA] dark:border-[#1F3329] px-3 py-1.5 text-xs font-semibold"
          >
            <option value="all">All 10 ISA Domains</option>
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.number}. {d.name} ({d.weight}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Card Stage */}
      {!currentCard ? (
        <div
          role="status"
          className="rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-10 text-center space-y-4"
        >
          <CheckCircle2 className="w-12 h-12 text-[#15803D] mx-auto" />
          <h2 className="font-display text-2xl font-bold">Due Queue Complete</h2>
          <p className="text-sm text-[#4A5950] dark:text-[#98ADA2] max-w-md mx-auto">
            Zero cards remain due in this domain filter. Switch to <strong>Full Deck</strong> for extra review or test yourself in Practice Studio.
          </p>
          <button
            type="button"
            onClick={() => setQueueMode('all')}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#163828] text-white text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Browse Full Deck
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2] px-1">
            <span className="flex items-center gap-2">
              <span>
                CARD {(cardIndex % filteredCards.length) + 1} / {filteredCards.length}
              </span>
              {isRequeuedCard && (
                <span className="px-2 py-0.5 rounded bg-[#991B1B]/15 text-[#991B1B] dark:text-[#FCA5A5] font-bold">
                  Re-queued
                </span>
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              Space = Flip · Keys 1–4 = Rate
            </span>
          </div>

          {/* 3D Archival Index Card */}
          <div
            role="button"
            tabIndex={0}
            aria-label={
              flipped
                ? 'Flashcard answer side. Activate to flip back to prompt.'
                : 'Flashcard prompt side. Activate to reveal ISA exam answer.'
            }
            onClick={() => {
              if (Math.abs(swipeDelta) < 10) setFlipped((f) => !f)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f)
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
              transform:
                flipped && swipeDelta !== 0
                  ? `translateX(${Math.max(-90, Math.min(90, swipeDelta * 0.6))}px)`
                  : undefined,
            }}
            className="perspective-1000 cursor-pointer select-none touch-pan-y transition-transform"
          >
            <div
              className={`relative min-h-[320px] sm:min-h-[340px] w-full transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="absolute inset-0 backface-hidden rounded-xl bg-[#FFFFFF] dark:bg-[#121D17] border border-[#D8D5CA] dark:border-[#1F3329] p-6 sm:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D8D5CA] dark:border-[#1F3329]">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono-code font-bold bg-[#163828] text-white">
                    D{DOMAIN_MAP[currentCard.domainId].number} ·{' '}
                    {DOMAIN_MAP[currentCard.domainId].shortName}
                  </span>
                  <span className="text-xs font-mono-code text-[#4A5950] dark:text-[#98ADA2]">
                    {currentCard.tag}
                  </span>
                </div>

                <div className="my-auto py-6 text-center">
                  <div className="text-[11px] font-mono-code font-bold uppercase tracking-widest text-[#B45309] dark:text-[#FCD34D] mb-3">
                    FIELD RECALL PROMPT
                  </div>
                  <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#14231B] dark:text-[#E6EFE9]">
                    {currentCard.front}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono-code tabular-nums text-[#4A5950] dark:text-[#98ADA2] pt-3 border-t border-[#D8D5CA] dark:border-[#1F3329]">
                  <span>
                    {currentState
                      ? `Interval: ${currentState.interval < 1 ? '<1d' : `${currentState.interval}d`} · EF ${currentState.easeFactor}`
                      : 'Unseen Card'}
                  </span>
                  <span className="font-sans font-bold text-[#163828] dark:text-[#86EFAC]">
                    Tap or Space to flip →
                  </span>
                </div>
              </div>

              {/* BACK */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl bg-[#163828] text-[#E6EFE9] border border-[#2C5642] p-6 sm:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono-code font-bold bg-[#0F291D] text-[#FCD34D] border border-[#2C5642]">
                    OFFICIAL ISA EXAM SPECIFICATION
                  </span>
                  <span className="text-xs font-mono-code text-[#A7C4B5]">
                    {currentCard.tag}
                  </span>
                </div>

                <div className="my-auto py-4 text-center space-y-4">
                  <p className="text-base sm:text-xl font-medium leading-relaxed text-white">
                    {currentCard.back}
                  </p>
                  {currentCard.memoryHook && (
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F291D] border border-[#D97706]/40 text-xs text-[#FCD34D] text-left">
                      <Bookmark className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        <strong>Field Mnemonic:</strong> {currentCard.memoryHook}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-center text-xs text-[#A7C4B5] pt-2 border-t border-white/15">
                  Select recall rating below (1–4) to schedule next SM-2 review
                </div>
              </div>
            </div>
          </div>

          {/* SM-2 Rating Controls */}
          {flipped ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  {
                    r: 1,
                    label: 'Again',
                    sub: '~15 min',
                    cls: 'bg-[#991B1B] hover:bg-[#7F1D1D] text-white',
                  },
                  {
                    r: 2,
                    label: 'Hard',
                    sub: '1–3 days',
                    cls: 'bg-[#B45309] hover:bg-[#92400E] text-white',
                  },
                  {
                    r: 3,
                    label: 'Good',
                    sub: '1–6+ days',
                    cls: 'bg-[#163828] hover:bg-[#0F291D] text-white',
                  },
                  {
                    r: 4,
                    label: 'Easy',
                    sub: '4–10+ days',
                    cls: 'bg-[#15803D] hover:bg-[#166534] text-white',
                  },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.r}
                  type="button"
                  onClick={() => handleRate(btn.r)}
                  className={`min-h-[52px] py-2.5 px-3 rounded-lg font-bold text-sm transition cursor-pointer flex flex-col items-center justify-center ${btn.cls}`}
                >
                  <span className="font-mono-code">
                    [{btn.r}] {btn.label}
                  </span>
                  <span className="text-[11px] font-mono-code font-normal opacity-85">
                    {btn.sub}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full min-h-[48px] py-3 rounded-lg bg-[#163828] hover:bg-[#0F291D] text-white font-bold text-sm transition cursor-pointer flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Reveal Specification (Space)
            </button>
          )}
        </div>
      )}
    </div>
  )
}
