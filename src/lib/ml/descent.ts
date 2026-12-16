/** Hidden landscapes for the foggy hill game. x runs from 0 to 1; lower is better. */
export type Landscape = { id: string; name: string; f: (x: number) => number }

export const LANDSCAPES: Landscape[] = [
  { id: 'dubuo', name: 'Dubuo', f: (x) => 6 * (x - 0.62) ** 2 + 0.1 },
  { id: 'duobes', name: 'Dvi duobės', f: (x) => 0.9 - 0.35 * Math.exp(-(((x - 0.25) / 0.09) ** 2)) - 0.6 * Math.exp(-(((x - 0.72) / 0.1) ** 2)) + 0.3 * (x - 0.5) ** 2 },
  { id: 'bangos', name: 'Bangos', f: (x) => 0.5 + 0.12 * Math.sin(28 * x) + 3 * (x - 0.3) ** 2 },
]

export const slope = (f: (x: number) => number, x: number) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4

/** One step downhill: move against the slope, as far as the learning rate says. */
export function step(f: (x: number) => number, x: number, rate: number): number {
  return Math.min(1, Math.max(0, x - rate * slope(f, x)))
}

/** The lowest point, found by sampling: the answer the robot is looking for. */
export function lowest(f: (x: number) => number): number {
  let best = 0
  for (let i = 0; i <= 2000; i++) if (f(i / 2000) < f(best)) best = i / 2000
  return best
}
