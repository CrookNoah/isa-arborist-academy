import React, { useEffect, useRef } from 'react'

// Compact tuple from generator: [text, whitespace, startMs, endMs]
export type AudioToken = [string, string, number, number]

export interface AudioBlock {
  id: string
  kind: string
  startMs: number
  endMs: number
  tokens: AudioToken[]
}

export interface ChapterAudioManifest {
  domainId: string
  voice: string
  durationSec: number
  blocks: AudioBlock[]
}

interface ReadAlongTextProps {
  block?: AudioBlock
  fallbackText: string
  currentTimeMs: number
  isNarratorActive: boolean
  autoScroll: boolean
  onSeekMs: (ms: number) => void
  highlightTheme?: 'light' | 'dark-card'
  className?: string
}

export const ReadAlongText: React.FC<ReadAlongTextProps> = ({
  block,
  fallbackText,
  currentTimeMs,
  isNarratorActive,
  autoScroll,
  onSeekMs,
  highlightTheme = 'light',
  className = '',
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const activeWordRef = useRef<HTMLSpanElement | null>(null)
  const wasBlockActiveRef = useRef(false)

  const isBlockActive =
    Boolean(block) &&
    isNarratorActive &&
    currentTimeMs >= (block?.startMs ?? 0) - 60 &&
    currentTimeMs <= (block?.endMs ?? -1) + 180

  // Smoothly scroll into view when the narrator enters this block (or active word moves far offscreen)
  useEffect(() => {
    if (!autoScroll || !isBlockActive) {
      wasBlockActiveRef.current = false
      return
    }

    const target = activeWordRef.current ?? containerRef.current
    if (!target) return

    if (!wasBlockActiveRef.current) {
      wasBlockActiveRef.current = true
      const rect = target.getBoundingClientRect()
      const vh = window.innerHeight
      // Only scroll if outside comfortable middle band (keeps reading calm, never jittery)
      if (rect.top < 90 || rect.bottom > vh - 190) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [isBlockActive, autoScroll])

  if (!block || !block.tokens || block.tokens.length === 0) {
    return <span className={className}>{fallbackText}</span>
  }

  // Find active token index in this block when active
  let activeIdx = -1
  if (isBlockActive) {
    const toks = block.tokens
    for (let i = 0; i < toks.length; i++) {
      const s = toks[i][2]
      const e = toks[i][3]
      if (currentTimeMs >= s && currentTimeMs <= e + 65) {
        activeIdx = i
        break
      }
      if (currentTimeMs > e) {
        activeIdx = i
      }
    }
  }

  const activeWordCls =
    highlightTheme === 'dark-card'
      ? 'bg-amber-400 text-[#0B1410] font-bold rounded-[5px] px-1 -mx-0.5 shadow-sm'
      : 'bg-amber-300 dark:bg-amber-400 text-[#14231B] dark:text-[#0B1410] font-bold rounded-[5px] px-1 -mx-0.5 shadow-xs'

  const spokenWordCls =
    highlightTheme === 'dark-card'
      ? 'text-emerald-200'
      : 'text-[#1B4332] dark:text-emerald-300'

  return (
    <span
      ref={containerRef}
      className={`${className} ${
        isBlockActive
          ? highlightTheme === 'dark-card'
            ? 'rounded-lg bg-white/10 box-decoration-clone py-0.5'
            : 'rounded-lg bg-emerald-50/90 dark:bg-emerald-950/50 box-decoration-clone py-0.5'
          : ''
      }`}
    >
      {block.tokens.map((tok, i) => {
        const [word, ws, startMs] = tok
        const isCurrent = i === activeIdx
        const isSpoken = activeIdx > -1 && i < activeIdx

        return (
          <React.Fragment key={i}>
            <span
              ref={isCurrent ? activeWordRef : undefined}
              onClick={(e) => {
                e.stopPropagation()
                onSeekMs(startMs)
              }}
              title="Tap to narrate from this word"
              className={`cursor-pointer transition-colors duration-75 hover:underline decoration-emerald-500/60 underline-offset-2 ${
                isCurrent ? activeWordCls : isSpoken ? spokenWordCls : ''
              }`}
            >
              {word}
            </span>
            {ws}
          </React.Fragment>
        )
      })}
    </span>
  )
}
