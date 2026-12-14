import type { Rng } from './rng'

export const W = 400
export const H = 560
export const LIFE = 160
export const START = { x: W / 2, y: H - 30 }
export const TARGET = { x: W / 2, y: 60, r: 18 }

export type Rect = { x: number; y: number; w: number; h: number }
export type Genome = number[] // one steering angle per step

export type Flight = { x: number; y: number; vx: number; vy: number; done: 'flying' | 'reached' | 'crashed'; doneAt: number; best: number }

/** Distance to the target along a path around the walls, on a 10 px grid. */
export type Field = { cols: number; rows: number; d: Float32Array }

const CELL = 10

export function makeField(walls: Rect[]): Field {
  const cols = W / CELL
  const rows = H / CELL
  const d = new Float32Array(cols * rows).fill(Infinity)
  const blocked = (c: number, r: number) =>
    walls.some((w) => (c + 1) * CELL > w.x - 6 && c * CELL < w.x + w.w + 6 && (r + 1) * CELL > w.y - 6 && r * CELL < w.y + w.h + 6)
  const start = Math.floor(TARGET.y / CELL) * cols + Math.floor(TARGET.x / CELL)
  d[start] = 0
  const queue = [start]
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q]
    const c = i % cols
    const r = (i - c) / cols
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc
      const nr = r + dr
      const n = nr * cols + nc
      if (nc < 0 || nr < 0 || nc >= cols || nr >= rows || d[n] !== Infinity || blocked(nc, nr)) continue
      d[n] = d[i] + CELL
      queue.push(n)
    }
  }
  return { cols, rows, d }
}

function pathDistance(field: Field, x: number, y: number): number {
  const c = Math.min(field.cols - 1, Math.max(0, Math.floor(x / CELL)))
  const r = Math.min(field.rows - 1, Math.max(0, Math.floor(y / CELL)))
  const v = field.d[r * field.cols + c]
  return Number.isFinite(v) ? v : Math.hypot(x - TARGET.x, y - TARGET.y) * 2
}

export const randomGenome = (rand: Rng): Genome => Array.from({ length: LIFE }, () => rand() * Math.PI * 2)

export const launch = (): Flight => ({ x: START.x, y: START.y, vx: 0, vy: 0, done: 'flying', doneAt: LIFE, best: Infinity })

/** Moves a rocket one step along its genome. */
export function fly(f: Flight, g: Genome, step: number, walls: Rect[], field: Field): void {
  if (f.done !== 'flying') return
  f.vx += Math.cos(g[step]) * 0.3
  f.vy += Math.sin(g[step]) * 0.3
  const sp = Math.hypot(f.vx, f.vy)
  if (sp > 5) {
    f.vx = (f.vx / sp) * 5
    f.vy = (f.vy / sp) * 5
  }
  f.x += f.vx
  f.y += f.vy
  if (Math.hypot(f.x - TARGET.x, f.y - TARGET.y) < TARGET.r) {
    f.done = 'reached'
    f.doneAt = step
  } else if (f.x < 0 || f.x > W || f.y < 0 || f.y > H || walls.some((w) => f.x > w.x && f.x < w.x + w.w && f.y > w.y && f.y < w.y + w.h)) {
    f.done = 'crashed'
    f.doneAt = step
  }
  f.best = Math.min(f.best, pathDistance(field, f.x, f.y))
}

/** Higher is better: close to the target, faster arrivals win, crashes lose. */
export function fitness(f: Flight): number {
  let s = 1 / (1 + f.best / 20)
  if (f.done === 'reached') s = 2 + (LIFE - f.doneAt) / LIFE
  if (f.done === 'crashed') s *= 0.6
  return s
}

export function simulate(g: Genome, walls: Rect[], field = makeField(walls)): Flight {
  const f = launch()
  for (let s = 0; s < LIFE; s++) fly(f, g, s, walls, field)
  return f
}

/** Builds the next generation: fitter parents are picked more often, genes are mixed and a few are changed at random. */
export function nextGeneration(pop: Genome[], scores: number[], rand: Rng, mutation = 0.01): Genome[] {
  const total = scores.reduce((s, x) => s + x * x, 0)
  const pick = () => {
    let r = rand() * total
    for (let i = 0; i < pop.length; i++) {
      r -= scores[i] * scores[i]
      if (r <= 0) return pop[i]
    }
    return pop[pop.length - 1]
  }
  const best = pop[scores.indexOf(Math.max(...scores))]
  const out: Genome[] = [best.slice()]
  while (out.length < pop.length) {
    const a = pick()
    const b = pick()
    const cut = Math.floor(rand() * LIFE)
    out.push(a.map((gene, i) => (rand() < mutation ? rand() * Math.PI * 2 : i < cut ? gene : b[i])))
  }
  return out
}
