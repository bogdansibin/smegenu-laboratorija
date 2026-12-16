import { useSyncExternalStore } from 'react'

/** Small synthesized sounds: no audio files, made on the fly with Web Audio. */
const KEY = 'smegenu-laboratorija:sound'
const listeners = new Set<() => void>()

let enabled = (() => {
  try {
    return localStorage.getItem(KEY) !== '0'
  } catch {
    return true
  }
})()

let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  ctx ??= new AC()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

type Note = { f: number; at: number; len: number; type?: OscillatorType; vol?: number; to?: number }

function play(notes: Note[]) {
  const a = audio()
  if (!a) return
  const t0 = a.currentTime + 0.01
  const master = a.createGain()
  master.gain.value = 0.22
  master.connect(a.destination)
  for (const n of notes) {
    const o = a.createOscillator()
    const g = a.createGain()
    o.type = n.type ?? 'sine'
    o.frequency.setValueAtTime(n.f, t0 + n.at)
    if (n.to) o.frequency.exponentialRampToValueAtTime(n.to, t0 + n.at + n.len)
    const v = n.vol ?? 0.6
    g.gain.setValueAtTime(0.0001, t0 + n.at)
    g.gain.exponentialRampToValueAtTime(v, t0 + n.at + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.at + n.len)
    o.connect(g).connect(master)
    o.start(t0 + n.at)
    o.stop(t0 + n.at + n.len + 0.02)
  }
}

export const sound = {
  tap: () => play([{ f: 660, to: 880, at: 0, len: 0.06, type: 'triangle', vol: 0.25 }]),
  pop: () => play([{ f: 420, to: 980, at: 0, len: 0.12, type: 'sine', vol: 0.5 }]),
  good: () =>
    play([
      { f: 660, at: 0, len: 0.12, type: 'triangle' },
      { f: 990, at: 0.09, len: 0.2, type: 'triangle' },
    ]),
  bad: () =>
    play([
      { f: 260, to: 180, at: 0, len: 0.22, type: 'square', vol: 0.18 },
      { f: 200, to: 140, at: 0.12, len: 0.24, type: 'square', vol: 0.14 },
    ]),
  star: () =>
    play([...[523, 659, 784, 1047].map((f, i): Note => ({ f, at: i * 0.08, len: 0.28, type: 'triangle', vol: 0.45 })), { f: 1568, at: 0.34, len: 0.4, type: 'sine', vol: 0.25 }]),
  whoosh: () => play([{ f: 180, to: 720, at: 0, len: 0.18, type: 'sine', vol: 0.2 }]),
  fanfare: () =>
    play(
      [
        [523, 0],
        [659, 0.12],
        [784, 0.24],
        [1047, 0.4],
        [784, 0.56],
        [1047, 0.68],
      ].map(([f, at]) => ({ f, at, len: 0.32, type: 'triangle' as const, vol: 0.45 })),
    ),
}

export function setSound(on: boolean) {
  enabled = on
  try {
    localStorage.setItem(KEY, on ? '1' : '0')
  } catch {
    /* storage may be unavailable */
  }
  listeners.forEach((l) => l())
  if (on) sound.pop()
}

export function useSoundOn(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => enabled,
  )
}
