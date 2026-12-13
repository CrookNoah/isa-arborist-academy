import React, { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  FastForward,
  Headphones,
  ListMusic,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Crosshair,
} from 'lucide-react'
import type { AudioBlock } from './ReadAlongText'

interface NarratorBarProps {
  domainNumber: number
  domainName: string
  voiceLabel: string
  isPlaying: boolean
  isLoading: boolean
  error: string | null
  currentTimeSec: number
  durationSec: number
  playbackRate: number
  autoScroll: boolean
  autoAdvance: boolean
  activeBlock?: AudioBlock
  onTogglePlay: () => void
  onSeekSec: (sec: number) => void
  onSkipSec: (delta: number) => void
  onJumpSection: (dir: -1 | 1) => void
  onCycleSpeed: () => void
  onToggleAutoScroll: () => void
  onToggleAutoAdvance: () => void
}

function fmt(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  domainNumber,
  domainName,
  voiceLabel,
  isPlaying,
  isLoading,
  error,
  currentTimeSec,
  durationSec,
  playbackRate,
  autoScroll,
  autoAdvance,
  onTogglePlay,
  onSeekSec,
  onSkipSec,
  onJumpSection,
  onCycleSpeed,
  onToggleAutoScroll,
  onToggleAutoAdvance,
}) => {
  const [minimized, setMinimized] = useState(false)
  const pct = durationSec > 0 ? Math.min(100, (currentTimeSec / durationSec) * 100) : 0

  return (
    <div className="fixed left-3 right-3 bottom-[74px] lg:bottom-5 lg:left-auto lg:right-6 lg:w-[440px] z-35 pointer-events-auto">
      <div className="rounded-2xl bg-[#112A1F]/96 dark:bg-[#0A1610]/96 text-white backdrop-blur-md border border-emerald-400/25 shadow-2xl shadow-black/35 overflow-hidden">
        {/* Top Interactive Progress Scrubber */}
        <div
          onClick={(e) => {
            if (!durationSec) return
            const rect = e.currentTarget.getBoundingClientRect()
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
            onSeekSec(ratio * durationSec)
          }}
          className="h-2 w-full bg-white/15 cursor-pointer relative group"
          title="Tap or click to scrub"
        >
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>

        {minimized ? (
          /* Compact Single-Row Mini Pill */
          <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
            <button
              onClick={onTogglePlay}
              disabled={isLoading || Boolean(error)}
              aria-label={isPlaying ? 'Pause narrator' : 'Play narrator'}
              className="w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-300 text-[#14231B] flex items-center justify-center shrink-0 shadow cursor-pointer active:scale-95 transition"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>

            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold truncate">
                D{domainNumber}: {domainName}
              </div>
              <div className="text-[11px] font-mono-code text-emerald-300/90">
                {fmt(currentTimeSec)} / {fmt(durationSec)} • {playbackRate}×
              </div>
            </div>

            <button
              onClick={() => setMinimized(false)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              aria-label="Expand narrator controls"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Full Advanced Studio Player */
          <div className="p-3.5 sm:p-4 space-y-3">
            {/* Title & Collapse Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                  <Headphones className={`w-4 h-4 text-emerald-300 ${isPlaying ? 'animate-pulse' : ''}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">
                    Domain {domainNumber}: {domainName}
                  </div>
                  <div className="text-[10px] text-emerald-300/80 flex items-center gap-1.5">
                    <span>{voiceLabel}</span>
                    <span>•</span>
                    <span className="font-mono-code">
                      {fmt(currentTimeSec)} / {fmt(durationSec)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setMinimized(true)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 cursor-pointer"
                aria-label="Minimize player"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="text-[11px] text-amber-300 bg-amber-500/15 border border-amber-400/30 rounded-lg px-2.5 py-1.5">
                {error}
              </div>
            )}

            {/* Main Transport Controls — Big Thumb Targets */}
            <div className="flex items-center justify-between gap-1.5">
              <button
                onClick={() => onJumpSection(-1)}
                title="Previous section"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSkipSec(-10)}
                title="Back 10 seconds"
                className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition cursor-pointer flex items-center gap-1 text-xs font-mono-code font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                10
              </button>

              <button
                onClick={onTogglePlay}
                disabled={isLoading || Boolean(error)}
                aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
                className="w-13 h-13 rounded-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-[#14231B] flex items-center justify-center shadow-lg shadow-amber-500/20 active:scale-95 transition cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={() => onSkipSec(10)}
                title="Forward 10 seconds"
                className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition cursor-pointer flex items-center gap-1 text-xs font-mono-code font-bold"
              >
                10
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onJumpSection(1)}
                title="Next section"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Smart Controls Row: Speed, Auto-Scroll, Auto-Next Chapter */}
            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              <button
                onClick={onCycleSpeed}
                className="py-1.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-mono-code font-bold flex items-center justify-center gap-1 cursor-pointer"
              >
                <FastForward className="w-3.5 h-3.5 text-amber-300" />
                {playbackRate.toFixed(playbackRate % 1 === 0 ? 1 : 2)}×
              </button>

              <button
                onClick={onToggleAutoScroll}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 border transition cursor-pointer ${
                  autoScroll
                    ? 'bg-emerald-500/25 border-emerald-400/40 text-emerald-200'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                <Crosshair className="w-3.5 h-3.5" />
                Follow {autoScroll ? 'ON' : 'OFF'}
              </button>

              <button
                onClick={onToggleAutoAdvance}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 border transition cursor-pointer ${
                  autoAdvance
                    ? 'bg-amber-400/20 border-amber-300/40 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                <ListMusic className="w-3.5 h-3.5" />
                Auto-Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
