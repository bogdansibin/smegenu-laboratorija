export type Rng = () => number

export function makeRng(seed = 7): Rng {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function gauss(rand: Rng): number {
  let u = 0
  for (let i = 0; i < 6; i++) u += rand()
  return u - 3
}

export function shuffle<T>(items: T[], rand: Rng): T[] {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
