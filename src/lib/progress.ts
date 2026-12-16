import { useSyncExternalStore } from 'react'

/** Completed missions per game, kept only in this browser. */
export type Progress = Record<string, string[]>

const KEY = 'smegenu-laboratorija:progress:v1'
const listeners = new Set<() => void>()

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    const data = raw ? JSON.parse(raw) : {}
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

let state: Progress = load()

function save(next: Progress) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage may be unavailable; progress then lasts for this visit */
  }
  listeners.forEach((l) => l())
}

/** Marks a mission done. Returns true only the first time. */
export function completeMission(gameId: string, missionId: string): boolean {
  const done = state[gameId] ?? []
  if (done.includes(missionId)) return false
  save({ ...state, [gameId]: [...done, missionId] })
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('sl:star'))
  return true
}

export const getProgress = () => state

export function resetProgress() {
  save({})
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state)
}
