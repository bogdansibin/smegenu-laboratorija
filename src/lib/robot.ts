import { useSyncExternalStore } from 'react'

export type RobotLook = {
  color: string
  antenna: 'kamuoliukas' | 'dviguba' | 'sirdis' | 'zvaigzde'
  eyes: 'apvalios' | 'laimingos' | 'vizorius' | 'zvaigzdes'
  extra: 'nieko' | 'peteliske' | 'ausines' | 'karuna'
  legs: 'kojos' | 'ratai' | 'raketa'
}

export type PartGroup<K extends keyof RobotLook> = { key: K; title: string; options: { value: RobotLook[K]; name: string; stars: number }[] }

/** Every part and how many stars unlock it. */
export const PARTS = [
  {
    key: 'color',
    title: 'Spalva',
    options: [
      { value: '#2b4cff', name: 'Mėlyna', stars: 0 },
      { value: '#19c48a', name: 'Mėtinė', stars: 2 },
      { value: '#ff4d3d', name: 'Pomidorinė', stars: 5 },
      { value: '#ffcc1a', name: 'Saulės', stars: 9 },
      { value: '#ff7ab6', name: 'Rožinė', stars: 14 },
      { value: '#9b7bff', name: 'Violetinė', stars: 20 },
    ],
  } as PartGroup<'color'>,
  {
    key: 'antenna',
    title: 'Antena',
    options: [
      { value: 'kamuoliukas', name: 'Kamuoliukas', stars: 0 },
      { value: 'dviguba', name: 'Dviguba', stars: 3 },
      { value: 'sirdis', name: 'Širdelė', stars: 12 },
      { value: 'zvaigzde', name: 'Žvaigždė', stars: 28 },
    ],
  } as PartGroup<'antenna'>,
  {
    key: 'eyes',
    title: 'Akys',
    options: [
      { value: 'apvalios', name: 'Apvalios', stars: 0 },
      { value: 'laimingos', name: 'Laimingos', stars: 4 },
      { value: 'vizorius', name: 'Vizorius', stars: 17 },
      { value: 'zvaigzdes', name: 'Žvaigždutės', stars: 34 },
    ],
  } as PartGroup<'eyes'>,
  {
    key: 'extra',
    title: 'Priedas',
    options: [
      { value: 'nieko', name: 'Be priedo', stars: 0 },
      { value: 'peteliske', name: 'Peteliškė', stars: 7 },
      { value: 'ausines', name: 'Ausinės', stars: 16 },
      { value: 'karuna', name: 'Karūna', stars: 40 },
    ],
  } as PartGroup<'extra'>,
  {
    key: 'legs',
    title: 'Kojos',
    options: [
      { value: 'kojos', name: 'Kojos', stars: 0 },
      { value: 'ratai', name: 'Ratai', stars: 10 },
      { value: 'raketa', name: 'Raketa', stars: 24 },
    ],
  } as PartGroup<'legs'>,
] as const

export const DEFAULT_LOOK: RobotLook = { color: '#2b4cff', antenna: 'kamuoliukas', eyes: 'apvalios', extra: 'nieko', legs: 'kojos' }

/** Parts unlocked by exactly this many stars, to celebrate them. */
export function unlockedAt(stars: number): string[] {
  return PARTS.flatMap((g) => g.options.filter((o) => o.stars === stars && stars > 0).map((o) => `${g.title.toLowerCase()}: ${o.name.toLowerCase()}`))
}

const KEY = 'smegenu-laboratorija:robot:v1'
const listeners = new Set<() => void>()

function load(): RobotLook {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...DEFAULT_LOOK, ...JSON.parse(raw) } : DEFAULT_LOOK
  } catch {
    return DEFAULT_LOOK
  }
}

let look = load()

export function setLook(next: Partial<RobotLook>) {
  look = { ...look, ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(look))
  } catch {
    /* storage may be unavailable */
  }
  listeners.forEach((l) => l())
}

export function useRobotLook(): RobotLook {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => look,
  )
}
