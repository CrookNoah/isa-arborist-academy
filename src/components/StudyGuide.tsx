import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Bot,
  CheckCircle2,
  Headphones,
  Lightbulb,
  NotebookPen,
  Pause,
  Play,
  PlayCircle,
  ShieldCheck,
  Truck,
  Volume2,
} from 'lucide-react'
import { DOMAINS, DOMAIN_MAP } from '../data/domains'
import { STUDY_CHAPTERS } from '../data/studyGuide'
import { useProgress } from '../store/useProgress'
import type { AITutorSeed, DomainId } from '../types'
import {
  CoditTrunkDiagram,
  PruningCutDiagram,
  RiggingForcesDiagram,
  SoilProfileDiagram,
  TraqMatrixInteractive,
} from './diagrams/InteractiveDiagrams'
import { NarratorBar } from './NarratorBar'
import {
  ReadAlongText,
  type AudioBlock,
  type ChapterAudioManifest,
} from './ReadAlongText'
import { TruckModeOverlay } from './TruckModeOverlay'

interface StudyGuideProps {
  initialDomainId?: DomainId
  onDrillDomain: (domainId: DomainId) => void
  onAskTutor?: (seed: AITutorSeed) => void
  autoOpenTruckMode?: boolean
  onTruckModeClosed?: () => void
}

const SPEEDS = [0.85, 1.0, 1.15, 1.25, 1.5, 1.75, 2.0]
const AUDIO_POS_KEY = 'arborcert-audio-positions-v1'

function loadSavedPositions(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(AUDIO_POS_KEY) || '{}')
  } catch {
    return {}
  }
}

function savePosition(domainId: string, sec: number) {
  try {
    const cur = loadSavedPositions()
    cur[domainId] = Math.floor(sec)
    localStorage.setItem(AUDIO_POS_KEY, JSON.stringify(cur))
  } catch {
    // ignore storage errors
  }
}

export const StudyGuide: React.FC<StudyGuideProps> = ({
  initialDomainId,
  onDrillDomain,
  onAskTutor,
  autoOpenTruckMode,
  onTruckModeClosed,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>(
    initialDomainId ?? 'safe-work-practices'
  )
  const {
    progress,
    domainMastery,
    toggleChapterComplete,
    saveDomainNote,
    logAudioSeconds,
    updateCommutePrefs,
  } = useProgress()

  // Narrator Audio Engine state (shared with TruckModeOverlay)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const [manifest, setManifest] = useState<ChapterAudioManifest | null>(null)
  const [audioLoading, setAudioLoading] = useState(false)
  const [audioError, setAudioError] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTimeSec, setCurrentTimeSec] = useState(0)
  const [durationSec, setDurationSec] = useState(0)
  const [autoScroll, setAutoScroll] = useState(true)
  const [narratorEnabled, setNarratorEnabled] = useState(true)
  const [truckModeOpen, setTruckModeOpen] = useState(Boolean(autoOpenTruckMode))
  const pendingAutoPlayRef = useRef(false)
  const playedSecAccRef = useRef(0)

  const playbackRate = progress.commutePrefs.playbackRate || 1.0
  const autoAdvance = progress.commutePrefs.autoAdvance
  const playbackRateRef = useRef(playbackRate)
  playbackRateRef.current = playbackRate

  const logAudioSecondsRef = useRef(logAudioSeconds)
  logAudioSecondsRef.current = logAudioSeconds

  useEffect(() => {
    if (initialDomainId) setSelectedDomain(initialDomainId)
  }, [initialDomainId])

  useEffect(() => {
    if (autoOpenTruckMode) {
      setTruckModeOpen(true)
    }
  }, [autoOpenTruckMode])

  const handleCloseTruckMode = useCallback(() => {
    setTruckModeOpen(false)
    onTruckModeClosed?.()
  }, [onTruckModeClosed])

  const domain = DOMAIN_MAP[selectedDomain]
  const chapter =
    STUDY_CHAPTERS.find((c) => c.domainId === selectedDomain) ?? STUDY_CHAPTERS[0]
  const isCompleted = progress.completedChapters.includes(selectedDomain)
  const mastery = domainMastery[selectedDomain]
  const note = progress.domainNotes[selectedDomain] ?? ''

  // Map blockId -> AudioBlock for instant O(1) lookup
  const blockMap = useMemo(() => {
    const map: Record<string, AudioBlock> = {}
    if (manifest) {
      for (const b of manifest.blocks) map[b.id] = b
    }
    return map
  }, [manifest])

  // Load chapter audio manifest + audio element whenever selectedDomain changes
  useEffect(() => {
    let cancelled = false
    setAudioLoading(true)
    setAudioError(null)
    setIsPlaying(false)

    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.src = `./audio/${selectedDomain}.mp3`
      audio.load()
    }

    fetch(`./audio/${selectedDomain}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Audio narration file not available yet')
        return res.json() as Promise<ChapterAudioManifest>
      })
      .then((data) => {
        if (cancelled) return
        setManifest(data)
        setDurationSec(data.durationSec)
        const saved = loadSavedPositions()[selectedDomain] ?? 0
        const startPos = saved > 3 && saved < data.durationSec - 5 ? saved : 0
        setCurrentTimeSec(startPos)
        if (audioRef.current) {
          audioRef.current.currentTime = startPos
          audioRef.current.playbackRate = playbackRateRef.current
          if (pendingAutoPlayRef.current) {
            pendingAutoPlayRef.current = false
            audioRef.current.play().catch(() => {})
          }
        }
        setAudioLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setManifest(null)
        setAudioError('Could not load neural audio for this chapter.')
        setAudioLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [selectedDomain])

  // Sync playbackRate changes immediately
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
    }
  }, [playbackRate])

  // 60fps requestAnimationFrame loop for buttery-smooth karaoke word highlight
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      return
    }
    let lastSave = 0
    const tick = () => {
      const a = audioRef.current
      if (a) {
        setCurrentTimeSec(a.currentTime)
        const now = performance.now()
        if (now - lastSave > 2000) {
          savePosition(selectedDomain, a.currentTime)
          lastSave = now
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isPlaying, selectedDomain])

  // Track active playback time (every 15s while !audio.paused) for daily audio quota
  useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => {
      const a = audioRef.current
      if (!a || a.paused || a.ended) return
      playedSecAccRef.current += 1
      if (playedSecAccRef.current >= 15) {
        playedSecAccRef.current -= 15
        logAudioSecondsRef.current(15)
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [isPlaying])

  // Media Session API for Lock Screen & Bluetooth controls (TruckModeOverlay owns this when open)
  useEffect(() => {
    if (truckModeOpen || !('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `Domain ${domain.number}: ${domain.name}`,
      artist: 'ArborCert Studio — ISA Certified Arborist',
      album: 'Kokoro Neural Read-Along',
    })
    navigator.mediaSession.setActionHandler('play', () => {
      audioRef.current?.play().catch(() => {})
    })
    navigator.mediaSession.setActionHandler('pause', () => {
      audioRef.current?.pause()
    })
    navigator.mediaSession.setActionHandler('seekbackward', () => {
      if (audioRef.current) {
        audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10)
        setCurrentTimeSec(audioRef.current.currentTime)
      }
    })
    navigator.mediaSession.setActionHandler('seekforward', () => {
      if (audioRef.current) {
        audioRef.current.currentTime = Math.min(
          audioRef.current.duration || durationSec,
          audioRef.current.currentTime + 10
        )
        setCurrentTimeSec(audioRef.current.currentTime)
      }
    })
  }, [domain, durationSec, truckModeOpen])

  const handlePlay = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    setNarratorEnabled(true)
    a.playbackRate = playbackRateRef.current
    a.play().catch(() => {
      setAudioError('Tap Play again to start audio on this device.')
    })
  }, [])

  const handlePause = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    a.pause()
    savePosition(selectedDomain, a.currentTime)
  }, [selectedDomain])

  const handleTogglePlay = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) {
      handlePlay()
    } else {
      handlePause()
    }
  }, [handlePlay, handlePause])

  const handleSeekMs = useCallback(
    (ms: number) => {
      const a = audioRef.current
      if (!a) return
      const sec = Math.max(0, ms / 1000)
      a.currentTime = sec
      setCurrentTimeSec(sec)
      setNarratorEnabled(true)
      a.playbackRate = playbackRate
      a.play().catch(() => {})
    },
    [playbackRate]
  )

  const handleSeekSec = useCallback((sec: number) => {
    const a = audioRef.current
    if (!a) return
    const clamped = Math.max(0, Math.min(durationSec || a.duration || 0, sec))
    a.currentTime = clamped
    setCurrentTimeSec(clamped)
    savePosition(selectedDomain, clamped)
  }, [durationSec, selectedDomain])

  const handleSkipSec = useCallback(
    (delta: number) => {
      const a = audioRef.current
      if (!a) return
      handleSeekSec(a.currentTime + delta)
    },
    [handleSeekSec]
  )

  const handleJumpSection = useCallback(
    (dir: -1 | 1) => {
      if (!manifest) return
      const sectionBlocks = manifest.blocks.filter(
        (b) => b.kind === 'title' || b.kind === 'section-title'
      )
      const nowMs = currentTimeSec * 1000
      if (dir === 1) {
        const next = sectionBlocks.find((b) => b.startMs > nowMs + 400)
        if (next) handleSeekMs(next.startMs)
      } else {
        const prevs = sectionBlocks.filter((b) => b.startMs < nowMs - 1200)
        const prev = prevs[prevs.length - 1] ?? sectionBlocks[0]
        if (prev) handleSeekMs(prev.startMs)
      }
    },
    [manifest, currentTimeSec, handleSeekMs]
  )

  const handleCycleSpeed = useCallback(() => {
    const cur = playbackRateRef.current
    const idx = SPEEDS.findIndex((s) => Math.abs(s - cur) < 0.01)
    const next = SPEEDS[(idx + 1) % SPEEDS.length]
    updateCommutePrefs({ playbackRate: next })
  }, [updateCommutePrefs])

  const handleStepDomain = useCallback(
    (dir: -1 | 1) => {
      const idx = DOMAINS.findIndex((d) => d.id === selectedDomain)
      const nextIdx = idx + dir
      if (nextIdx < 0 || nextIdx >= DOMAINS.length) return
      if (audioRef.current && !audioRef.current.paused) {
        pendingAutoPlayRef.current = true
      }
      const nextId = DOMAINS[nextIdx].id
      setSelectedDomain(nextId)
      updateCommutePrefs({ lastDomainId: nextId })
    },
    [selectedDomain, updateCommutePrefs]
  )

  const handleEnded = () => {
    setIsPlaying(false)
    savePosition(selectedDomain, 0)
    if (autoAdvance) {
      const idx = DOMAINS.findIndex((d) => d.id === selectedDomain)
      if (idx >= 0 && idx < DOMAINS.length - 1) {
        pendingAutoPlayRef.current = true
        const nextId = DOMAINS[idx + 1].id
        setSelectedDomain(nextId)
        updateCommutePrefs({ lastDomainId: nextId })
      }
    }
  }

  const currentTimeMs = Math.round(currentTimeSec * 1000)
  const isNarratorActive = narratorEnabled && (isPlaying || currentTimeSec > 0.1)

  const activeBlock = useMemo(() => {
    if (!manifest || !isNarratorActive) return undefined
    return manifest.blocks.find(
      (b) => currentTimeMs >= b.startMs - 50 && currentTimeMs <= b.endMs + 150
    )
  }, [manifest, isNarratorActive, currentTimeMs])

  const formattedDuration = durationSec
    ? `${Math.floor(durationSec / 60)}m ${Math.round(durationSec % 60)}s`
    : ''

  const domainIndex = DOMAINS.findIndex((d) => d.id === selectedDomain)
  const prevDomain = domainIndex > 0 ? DOMAINS[domainIndex - 1] : undefined
  const nextDomain =
    domainIndex >= 0 && domainIndex < DOMAINS.length - 1
      ? DOMAINS[domainIndex + 1]
      : undefined

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-40 lg:pb-24">
      {/* Hidden Native HTML5 Audio Element */}
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration
          if (d && isFinite(d)) setDurationSec(d)
        }}
      />

      {/* Domain Selector Rail */}
      <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-3 shadow-sm lg:sticky lg:top-6">
        <div className="px-2 py-2 flex items-center justify-between border-b border-slate-100 dark:border-emerald-900/50 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            All 10 ISA Domains
          </span>
          <span className="text-xs font-mono-code font-bold text-emerald-700 dark:text-emerald-400">
            {progress.completedChapters.length}/10
          </span>
        </div>
        <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible lg:max-h-[65vh] lg:overflow-y-auto pb-1 lg:pb-0 lg:pr-1">
          {DOMAINS.map((d) => {
            const active = d.id === selectedDomain
            const done = progress.completedChapters.includes(d.id)
            const acc = domainMastery[d.id].accuracy
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDomain(d.id)}
                className={`shrink-0 lg:shrink lg:w-full text-left px-3 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2.5 ${
                  active
                    ? 'bg-[#1B4332] text-white shadow-sm'
                    : 'bg-[#F6F5F0] lg:bg-transparent dark:bg-[#0D1612] lg:dark:bg-transparent hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 text-slate-800 dark:text-emerald-100'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#6EE7B7' : d.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">
                    {d.number}. {d.shortName}
                  </div>
                  <div
                    className={`text-[11px] font-mono-code ${
                      active ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {d.weight}% • {acc !== null ? `${acc}% acc` : `${d.examQuestions} Qs`}
                  </div>
                </div>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-emerald-300' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </aside>

      {/* Main Chapter Content with Live Word-by-Word Read-Along */}
      <article className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* Chapter Header */}
        <header className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <BookOpen className="w-3.5 h-3.5" />
              {chapter.standardsBadge}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTruckModeOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0C1310] hover:bg-[#163828] text-[#F4F2EC] border border-[#B45309]/80 text-xs font-bold transition cursor-pointer"
              >
                <Truck className="w-4 h-4 text-[#F59E0B]" />
                Truck Mode
              </button>
              <button
                onClick={() => toggleChapterComplete(selectedDomain)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-[#0D1612] text-slate-700 dark:text-slate-200 hover:bg-emerald-100 border border-slate-200 dark:border-emerald-800'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Studied ✓' : 'Mark Studied'}
              </button>
              <button
                onClick={() => onDrillDomain(selectedDomain)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                Drill {domain.examQuestions} Qs
              </button>
              {onAskTutor && (
                <button
                  onClick={() =>
                    onAskTutor({
                      title: `Domain ${domain.number}: ${domain.name}`,
                      domainId: selectedDomain,
                      prompt: `Quiz me with a realistic field scenario on Domain ${domain.number} (${domain.name}, ${domain.weight}% exam weight) and highlight the top ANSI/ISA exam traps experienced crew arborists fall for.`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#163828] hover:bg-[#1E4B36] text-white text-xs font-bold transition cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  AI Drill
                </button>
              )}
            </div>
          </div>

          {/* Read-Along Hero Launch Bar */}
          <div className="rounded-2xl bg-gradient-to-r from-[#143326] to-[#1F513B] text-white p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={handleTogglePlay}
                disabled={audioLoading || Boolean(audioError)}
                className="w-11 h-11 rounded-full bg-amber-400 hover:bg-amber-300 text-[#14231B] flex items-center justify-center shrink-0 shadow-md active:scale-95 transition cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <div className="text-sm font-bold flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>Studio Read-Along Narrator</span>
                </div>
                <div className="text-xs text-emerald-200/85">
                  {audioLoading
                    ? 'Loading neural word sync...'
                    : `Kokoro Neural Voice • ${formattedDuration} • Tap any word below to jump`}
                </div>
              </div>
            </div>
            <span className="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-white/15 text-emerald-100">
              Live Word Highlighting
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              <ReadAlongText
                block={blockMap['header']}
                fallbackText={`Domain ${domain.number}: ${domain.name}`}
                currentTimeMs={currentTimeMs}
                isNarratorActive={isNarratorActive}
                autoScroll={autoScroll}
                onSeekMs={handleSeekMs}
              />
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              <ReadAlongText
                block={blockMap['overview']}
                fallbackText={chapter.overview}
                currentTimeMs={currentTimeMs}
                isNarratorActive={isNarratorActive}
                autoScroll={autoScroll}
                onSeekMs={handleSeekMs}
              />
            </p>
          </div>

          {mastery.accuracy !== null && (
            <div className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
              Your current quiz accuracy in this domain:{' '}
              <strong
                className={
                  mastery.accuracy >= 76
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }
              >
                {mastery.accuracy}%
              </strong>{' '}
              ({mastery.correct}/{mastery.attempted} answers)
            </div>
          )}

          {/* High-Yield Key Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {chapter.keyNumbers.map((kn, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200/80 dark:border-emerald-900/50"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {kn.label}
                </div>
                <div className="font-mono-code text-lg font-bold text-[#1B4332] dark:text-emerald-300 mt-0.5">
                  {kn.value}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                  {kn.context}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Embedded Interactive Diagram where applicable */}
        {chapter.diagramType === 'codit' && <CoditTrunkDiagram />}
        {chapter.diagramType === 'pruning' && <PruningCutDiagram />}
        {chapter.diagramType === 'traq' && <TraqMatrixInteractive />}
        {chapter.diagramType === 'rigging' && <RiggingForcesDiagram />}
        {chapter.diagramType === 'soil' && <SoilProfileDiagram />}

        {/* Deep-Dive Sections with Synchronized Word Highlighting */}
        {chapter.sections.map((sec, idx) => {
          const secTitleBlock = blockMap[`sec-${idx}-title`]
          return (
            <section
              key={idx}
              className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h2 className="font-display text-xl font-bold text-[#14231B] dark:text-white leading-snug">
                    <ReadAlongText
                      block={secTitleBlock}
                      fallbackText={`${idx + 1}. ${sec.title}`}
                      currentTimeMs={currentTimeMs}
                      isNarratorActive={isNarratorActive}
                      autoScroll={autoScroll}
                      onSeekMs={handleSeekMs}
                    />
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    <ReadAlongText
                      block={blockMap[`sec-${idx}-summary`]}
                      fallbackText={sec.summary}
                      currentTimeMs={currentTimeMs}
                      isNarratorActive={isNarratorActive}
                      autoScroll={autoScroll}
                      onSeekMs={handleSeekMs}
                    />
                  </p>
                </div>
                {secTitleBlock && (
                  <button
                    onClick={() => handleSeekMs(secTitleBlock.startMs)}
                    title="Narrate from this section"
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Read</span>
                  </button>
                )}
              </div>

              <ul className="space-y-3">
                {sec.keyPoints.map((pt, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                    <ReadAlongText
                      block={blockMap[`sec-${idx}-pt-${i}`]}
                      fallbackText={pt}
                      currentTimeMs={currentTimeMs}
                      isNarratorActive={isNarratorActive}
                      autoScroll={autoScroll}
                      onSeekMs={handleSeekMs}
                    />
                  </li>
                ))}
              </ul>

              {sec.fieldTrap && (
                <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/35 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4" />
                    Field Habit vs. ISA Exam Answer
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
                    <div className="p-2.5 rounded-lg bg-white/70 dark:bg-black/20 text-rose-950 dark:text-rose-200">
                      <ReadAlongText
                        block={blockMap[`sec-${idx}-trap-habit`]}
                        fallbackText={`Common Field Trap: ${sec.fieldTrap.habit}`}
                        currentTimeMs={currentTimeMs}
                        isNarratorActive={isNarratorActive}
                        autoScroll={autoScroll}
                        onSeekMs={handleSeekMs}
                      />
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-900/10 dark:bg-emerald-900/30 text-emerald-950 dark:text-emerald-100">
                      <ReadAlongText
                        block={blockMap[`sec-${idx}-trap-exam`]}
                        fallbackText={`ISA Exam Answer: ${sec.fieldTrap.examAnswer}`}
                        currentTimeMs={currentTimeMs}
                        isNarratorActive={isNarratorActive}
                        autoScroll={autoScroll}
                        onSeekMs={handleSeekMs}
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          )
        })}

        {/* High-Yield Exam Tips */}
        <section className="rounded-2xl bg-[#143326] text-emerald-50 p-6 shadow-md space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <ReadAlongText
                block={blockMap['tips-heading']}
                fallbackText={`High-Yield Exam Takeaways — ${domain.shortName}`}
                currentTimeMs={currentTimeMs}
                isNarratorActive={isNarratorActive}
                autoScroll={autoScroll}
                onSeekMs={handleSeekMs}
                highlightTheme="dark-card"
              />
            </div>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-emerald-100/95 leading-relaxed">
            {chapter.examTips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-amber-300 font-bold">→</span>
                <ReadAlongText
                  block={blockMap[`tip-${i}`]}
                  fallbackText={tip}
                  currentTimeMs={currentTimeMs}
                  isNarratorActive={isNarratorActive}
                  autoScroll={autoScroll}
                  onSeekMs={handleSeekMs}
                  highlightTheme="dark-card"
                />
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button
              onClick={() => onDrillDomain(selectedDomain)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#14231B] font-bold text-sm transition cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Test Yourself on {domain.name} Now
            </button>
          </div>
        </section>

        {/* Personal Domain Study Notes */}
        <section className="rounded-2xl bg-white dark:bg-[#13201A] border border-slate-200/80 dark:border-emerald-900/60 p-5 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="domain-notes"
              className="flex items-center gap-2 text-sm font-bold text-[#14231B] dark:text-white"
            >
              <NotebookPen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Personal Study Notes ({domain.shortName})
            </label>
            <span className="text-[11px] text-slate-400">Auto-saved locally</span>
          </div>
          <textarea
            id="domain-notes"
            value={note}
            onChange={(e) => saveDomainNote(selectedDomain, e.target.value)}
            rows={4}
            placeholder="Jot down tricky terms, species examples from your local region, or formulas you want to review before exam day..."
            className="w-full rounded-xl bg-[#F6F5F0] dark:bg-[#0D1612] border border-slate-200 dark:border-emerald-900/60 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </section>
      </article>

      {/* Sticky Floating Read-Along Audio Controller */}
      {!truckModeOpen && (
        <NarratorBar
          domainNumber={domain.number}
          domainName={domain.shortName}
          voiceLabel={manifest?.voice ?? 'Kokoro Neural (Heart)'}
          isPlaying={isPlaying}
          isLoading={audioLoading}
          error={audioError}
          currentTimeSec={currentTimeSec}
          durationSec={durationSec}
          playbackRate={playbackRate}
          autoScroll={autoScroll}
          autoAdvance={autoAdvance}
          activeBlock={activeBlock}
          onTogglePlay={handleTogglePlay}
          onSeekSec={handleSeekSec}
          onSkipSec={handleSkipSec}
          onJumpSection={handleJumpSection}
          onCycleSpeed={handleCycleSpeed}
          onToggleAutoScroll={() => setAutoScroll((v) => !v)}
          onToggleAutoAdvance={() => updateCommutePrefs({ autoAdvance: !autoAdvance })}
        />
      )}

      {/* Full-Screen Hands-Free Truck / Commute Mode Overlay (shared audio engine) */}
      {truckModeOpen && (
        <TruckModeOverlay
          domain={domain}
          domainIndex={domainIndex}
          totalDomains={DOMAINS.length}
          prevDomainShortName={prevDomain?.shortName}
          nextDomainShortName={nextDomain?.shortName}
          isPlaying={isPlaying}
          isLoading={audioLoading}
          error={audioError}
          currentTimeSec={currentTimeSec}
          durationSec={durationSec}
          onPlay={handlePlay}
          onPause={handlePause}
          onTogglePlay={handleTogglePlay}
          onSkipSec={handleSkipSec}
          onSeekSec={handleSeekSec}
          onPrevDomain={() => handleStepDomain(-1)}
          onNextDomain={() => handleStepDomain(1)}
          onClose={handleCloseTruckMode}
        />
      )}
    </div>
  )
}
