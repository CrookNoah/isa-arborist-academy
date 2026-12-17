import React, { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ListMusic,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Sun,
  Truck,
  X,
} from 'lucide-react'
import { useProgress } from '../store/useProgress'
import type { DomainMeta } from '../types'

interface TruckModeOverlayProps {
  domain: DomainMeta
  domainIndex: number
  totalDomains: number
  prevDomainShortName?: string
  nextDomainShortName?: string
  isPlaying: boolean
  isLoading: boolean
  error: string | null
  currentTimeSec: number
  durationSec: number
  onPlay: () => void
  onPause: () => void
  onTogglePlay: () => void
  onSkipSec: (delta: number) => void
  onSeekSec: (sec: number) => void
  onPrevDomain: () => void
  onNextDomain: () => void
  onClose: () => void
}

const TRUCK_SPEEDS = [1.0, 1.15, 1.25, 1.5] as const

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export const TruckModeOverlay: React.FC<TruckModeOverlayProps> = ({
  domain,
  domainIndex,
  totalDomains,
  prevDomainShortName,
  nextDomainShortName,
  isPlaying,
  isLoading,
  error,
  currentTimeSec,
  durationSec,
  onPlay,
  onPause,
  onTogglePlay,
  onSkipSec,
  onSeekSec,
  onPrevDomain,
  onNextDomain,
  onClose,
}) => {
  const { progress, getTodayLog, getTodayQuota, updateCommutePrefs } = useProgress()
  const playbackRate = progress.commutePrefs.playbackRate || 1.0
  const autoAdvance = progress.commutePrefs.autoAdvance

  const todayLog = getTodayLog()
  const todayQuota = getTodayQuota()
  const targetMinutes = todayQuota.audioMinutesTarget || 15
  const loggedSeconds = todayLog.audioSeconds
  const loggedMinutes = Math.floor(loggedSeconds / 60)
  const quotaPct = Math.min(100, (loggedSeconds / (targetMinutes * 60)) * 100)
  const quotaMet = loggedSeconds >= targetMinutes * 60

  const trackPct =
    durationSec > 0 ? Math.min(100, Math.max(0, (currentTimeSec / durationSec) * 100)) : 0

  const wakeLockRef = useRef<WakeLockSentinel | null>(null)
  const [wakeLockActive, setWakeLockActive] = useState(false)

  // Lock background page scroll and allow Escape to exit
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  // Screen Wake Lock: keep S25 Ultra display awake while playing, release on pause/unmount
  useEffect(() => {
    let cancelled = false

    const releaseLock = async () => {
      const sentinel = wakeLockRef.current
      wakeLockRef.current = null
      if (sentinel && !sentinel.released) {
        try {
          await sentinel.release()
        } catch {
          // ignore release errors on unsupported webviews
        }
      }
      if (!cancelled) setWakeLockActive(false)
    }

    const requestLock = async () => {
      if (!isPlaying || !navigator.wakeLock?.request) return
      try {
        const sentinel = await navigator.wakeLock.request('screen')
        if (cancelled) {
          await sentinel.release().catch(() => {})
          return
        }
        wakeLockRef.current = sentinel
        setWakeLockActive(true)
        sentinel.addEventListener('release', () => {
          if (!cancelled) setWakeLockActive(false)
        })
      } catch {
        if (!cancelled) setWakeLockActive(false)
      }
    }

    if (isPlaying) {
      void requestLock()
    } else {
      void releaseLock()
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isPlaying) {
        void requestLock()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisibilityChange)
      void releaseLock()
    }
  }, [isPlaying])

  // Media Session metadata + Bluetooth / steering-wheel action handlers
  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const ms = navigator.mediaSession

    try {
      ms.metadata = new MediaMetadata({
        title: `Domain ${domain.number}: ${domain.name}`,
        artist: `ArborCert Studio • ${domain.weight}% Exam Weight`,
        album: 'ISA Arborist Truck Mode',
      })
      ms.playbackState = isPlaying ? 'playing' : 'paused'
    } catch {
      // ignore metadata errors on older browsers
    }

    const safeSet = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null
    ) => {
      try {
        ms.setActionHandler(action, handler)
      } catch {
        // ignore unsupported action on device
      }
    }

    safeSet('play', () => onPlay())
    safeSet('pause', () => onPause())
    safeSet('seekbackward', (details) => {
      const offset = details?.seekOffset && details.seekOffset > 0 ? details.seekOffset : 15
      onSkipSec(-offset)
    })
    safeSet('seekforward', (details) => {
      const offset = details?.seekOffset && details.seekOffset > 0 ? details.seekOffset : 15
      onSkipSec(offset)
    })
    safeSet('previoustrack', domainIndex > 0 ? () => onPrevDomain() : null)
    safeSet('nexttrack', domainIndex < totalDomains - 1 ? () => onNextDomain() : null)

    return () => {
      safeSet('previoustrack', null)
      safeSet('nexttrack', null)
    }
  }, [
    domain,
    domainIndex,
    totalDomains,
    isPlaying,
    onPlay,
    onPause,
    onSkipSec,
    onPrevDomain,
    onNextDomain,
  ])

  const hasPrev = domainIndex > 0
  const hasNext = domainIndex < totalDomains - 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Truck Mode Hands-Free Audio Player"
      className="fixed inset-0 z-50 bg-[#0C1310] text-[#F4F2EC] overflow-y-auto pt-safe pb-safe"
    >
      <div className="min-h-full max-w-xl mx-auto px-4 py-4 sm:py-6 flex flex-col justify-between gap-5">
        {/* Top Dash Header & Glove-Safe Exit Button */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code font-bold uppercase tracking-widest text-[#F4F2EC]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#163828] border border-[#2D6A4F] text-[#F4F2EC]">
                <Truck className="w-4 h-4 text-[#F59E0B]" />
                TRUCK MODE
              </span>
              <span className="font-mono-code tabular-nums text-[#98ADA2]">
                D{String(domain.number).padStart(2, '0')} / {totalDomains}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono-code uppercase tracking-wider text-[#98ADA2]">
              <span>{domain.weight}% EXAM WEIGHT</span>
              <span>•</span>
              <span>{domain.examQuestions} QS</span>
              {wakeLockActive && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-[#6EE7B7]">
                    <Sun className="w-3.5 h-3.5" />
                    AWAKE
                  </span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Truck Mode"
            className="min-h-[72px] px-5 rounded-xl bg-[#16241D] hover:bg-[#1E3128] active:scale-[0.98] border border-[#2E4B3C] text-[#F4F2EC] font-bold text-sm uppercase tracking-wider flex items-center gap-2 shrink-0 transition cursor-pointer"
          >
            <X className="w-5 h-5 text-[#F59E0B]" />
            <span>Exit</span>
          </button>
        </div>

        {/* Active Domain Readout & Scrubber */}
        <div className="rounded-2xl bg-[#121D17] border border-[#234334] p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono-code uppercase tracking-widest text-[#F59E0B] font-bold">
              Domain {domain.number} · {domain.standardsRef}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#F4F2EC]">
              {domain.name}
            </h2>
          </div>

          {error && (
            <div className="rounded-xl bg-[#B45309]/20 border border-[#B45309] px-3.5 py-2.5 text-sm font-medium text-[#FDE68A]">
              {error}
            </div>
          )}

          {/* Thick Glove-Friendly Progress Scrubber */}
          <div className="space-y-2">
            <div
              role="slider"
              aria-label="Audio playback position"
              aria-valuemin={0}
              aria-valuemax={Math.round(durationSec)}
              aria-valuenow={Math.round(currentTimeSec)}
              tabIndex={0}
              onClick={(e) => {
                if (!durationSec) return
                const rect = e.currentTarget.getBoundingClientRect()
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
                onSeekSec(ratio * durationSec)
              }}
              className="h-5 w-full rounded-lg bg-[#0C1310] border border-[#234334] overflow-hidden cursor-pointer relative"
            >
              <div
                className="h-full bg-[#B45309] transition-[width] duration-100"
                style={{ width: `${trackPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-base sm:text-lg font-mono-code tabular-nums font-bold">
              <span className="text-[#F4F2EC]">{fmtTime(currentTimeSec)}</span>
              <span className="text-xs uppercase tracking-wider text-[#98ADA2]">
                {isLoading ? 'Loading audio...' : isPlaying ? 'Playing' : 'Paused'}
              </span>
              <span className="text-[#98ADA2]">{fmtTime(durationSec)}</span>
            </div>
          </div>
        </div>

        {/* Giant Primary Transport Controls: -15s | 120px PLAY/PAUSE | +15s */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onSkipSec(-15)}
            disabled={isLoading || Boolean(error)}
            aria-label="Rewind 15 seconds"
            className="min-h-[84px] rounded-2xl bg-[#163828] hover:bg-[#1E4B36] active:scale-[0.97] disabled:opacity-40 border border-[#2B5D45] text-[#F4F2EC] flex flex-col items-center justify-center gap-1 transition cursor-pointer"
          >
            <RotateCcw className="w-7 h-7 text-[#F4F2EC]" />
            <span className="font-mono-code tabular-nums text-base font-bold">-15s</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            disabled={isLoading || Boolean(error)}
            aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
            className="w-[120px] h-[120px] rounded-full bg-[#B45309] hover:bg-[#C9610E] active:scale-[0.96] disabled:opacity-45 border-4 border-[#F4F2EC]/25 text-[#F4F2EC] flex flex-col items-center justify-center gap-1 shadow-xl transition cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-12 h-12 fill-current" />
            ) : (
              <Play className="w-12 h-12 fill-current ml-1.5" />
            )}
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest">
              {isPlaying ? 'Pause' : 'Play'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSkipSec(15)}
            disabled={isLoading || Boolean(error)}
            aria-label="Forward 15 seconds"
            className="min-h-[84px] rounded-2xl bg-[#163828] hover:bg-[#1E4B36] active:scale-[0.97] disabled:opacity-40 border border-[#2B5D45] text-[#F4F2EC] flex flex-col items-center justify-center gap-1 transition cursor-pointer"
          >
            <RotateCw className="w-7 h-7 text-[#F4F2EC]" />
            <span className="font-mono-code tabular-nums text-base font-bold">+15s</span>
          </button>
        </div>

        {/* Previous / Next Domain Giant Buttons (>= 72px) */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onPrevDomain}
            disabled={!hasPrev}
            aria-label="Previous Domain"
            className="min-h-[76px] px-4 rounded-2xl bg-[#121D17] hover:bg-[#1A2B22] active:scale-[0.98] disabled:opacity-35 border border-[#234334] text-left flex items-center gap-3 transition cursor-pointer"
          >
            <SkipBack className="w-6 h-6 text-[#F59E0B] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#98ADA2]">
                Prev Domain
              </div>
              <div className="text-sm font-bold text-[#F4F2EC] truncate">
                {prevDomainShortName ?? 'First Domain'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onNextDomain}
            disabled={!hasNext}
            aria-label="Next Domain"
            className="min-h-[76px] px-4 rounded-2xl bg-[#121D17] hover:bg-[#1A2B22] active:scale-[0.98] disabled:opacity-35 border border-[#234334] text-right flex items-center justify-end gap-3 transition cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#98ADA2]">
                Next Domain
              </div>
              <div className="text-sm font-bold text-[#F4F2EC] truncate">
                {nextDomainShortName ?? 'Final Domain'}
              </div>
            </div>
            <SkipForward className="w-6 h-6 text-[#F59E0B] shrink-0" />
          </button>
        </div>

        {/* Speed Selector (1.0x / 1.15x / 1.25x / 1.5x) >= 72px */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-code uppercase tracking-wider text-[#98ADA2]">
            <span>Playback Speed</span>
            <span className="tabular-nums text-[#F4F2EC]">
              {playbackRate.toFixed(playbackRate % 1 === 0 ? 1 : 2)}x
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {TRUCK_SPEEDS.map((rate) => {
              const active = Math.abs(playbackRate - rate) < 0.01
              const label = `${rate.toFixed(rate % 1 === 0 ? 1 : 2)}x`
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => updateCommutePrefs({ playbackRate: rate })}
                  aria-pressed={active}
                  className={`min-h-[72px] rounded-xl font-mono-code tabular-nums text-base font-bold border transition active:scale-[0.97] cursor-pointer ${
                    active
                      ? 'bg-[#B45309] text-[#F4F2EC] border-[#F4F2EC]/40'
                      : 'bg-[#121D17] hover:bg-[#192820] text-[#C8D6CE] border-[#234334]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Daily Audio Quota Bar + Auto-Advance Toggle */}
        <div className="rounded-2xl bg-[#121D17] border border-[#234334] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#98ADA2] font-bold">
              Today&apos;s Audio Quota
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-sm font-mono-code tabular-nums font-bold ${
                quotaMet ? 'text-[#6EE7B7]' : 'text-[#F4F2EC]'
              }`}
            >
              {quotaMet && <CheckCircle2 className="w-4 h-4 text-[#6EE7B7]" />}
              {loggedMinutes} / {targetMinutes} min logged
            </span>
          </div>

          <div className="h-3 w-full rounded-md bg-[#0C1310] border border-[#234334] overflow-hidden">
            <div
              className={`h-full transition-[width] duration-300 ${
                quotaMet ? 'bg-[#10B981]' : 'bg-[#B45309]'
              }`}
              style={{ width: `${quotaPct}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => updateCommutePrefs({ autoAdvance: !autoAdvance })}
            aria-pressed={autoAdvance}
            className={`min-h-[72px] w-full px-4 rounded-xl border font-bold text-sm flex items-center justify-between transition active:scale-[0.98] cursor-pointer ${
              autoAdvance
                ? 'bg-[#163828] border-[#2D6A4F] text-[#F4F2EC]'
                : 'bg-[#0C1310] border-[#234334] text-[#98ADA2]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <ListMusic className="w-5 h-5 text-[#F59E0B]" />
              <span>Auto-Advance Next Domain</span>
            </span>
            <span className="font-mono-code text-xs uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#0C1310]/60 border border-white/10">
              {autoAdvance ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
