/**
 * Offline Web Audio API alert synthesizer & haptic helper.
 * Zero external audio assets required; fails silently if AudioContext or vibrate is unavailable.
 */

let sharedAudioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null

  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctor()
    } catch {
      return null
    }
  }

  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Autoplay policy may block until user gesture
    })
  }
  return sharedAudioCtx
}

/**
 * Triggers device vibration if supported by the browser/WebView.
 */
export function triggerHaptic(pattern: number | number[]): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern)
    }
  } catch {
    // Ignore unsupported or blocked haptics
  }
}

/**
 * Two-tone industrial klaxon for midnight penalty lockout / accountability violation.
 */
export function playPenaltyKlaxon(harsh = true): void {
  triggerHaptic(harsh ? [180, 70, 180, 70, 260] : [90, 50, 90])

  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const pulses = harsh ? 3 : 1
    const peakGain = harsh ? 0.22 : 0.1

    for (let i = 0; i < pulses; i++) {
      const start = now + i * 0.28
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = harsh ? 'sawtooth' : 'triangle'
      osc.frequency.setValueAtTime(440, start)
      osc.frequency.linearRampToValueAtTime(300, start + 0.18)

      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(peakGain, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(start)
      osc.stop(start + 0.24)
    }
  } catch {
    // Audio playback failed silently
  }
}

/**
 * Short low-frequency buzz for incorrect answer during strict/penalty drills.
 */
export function playWrongBuzz(harsh = true): void {
  triggerHaptic(harsh ? [95, 40, 95] : [60])

  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = harsh ? 'sawtooth' : 'square'
    osc.frequency.setValueAtTime(155, now)
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.18)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(harsh ? 0.18 : 0.08, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.22)
  } catch {
    // Audio playback failed silently
  }
}

/**
 * Ascending triad chime for clearing lockout debt or hitting daily sprint quota.
 */
export function playClearanceChime(): void {
  triggerHaptic([40, 30, 65])

  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99] // C5, E5, G5

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.14, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(start)
      osc.stop(start + 0.26)
    })
  } catch {
    // Audio playback failed silently
  }
}
