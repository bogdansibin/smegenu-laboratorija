import type { Rng } from './rng'

export type Cell = 'empty' | 'wall' | 'cheese' | 'cat'
export type Grid = Cell[][]
export type Pos = [row: number, col: number]

/** up, right, down, left */
export const MOVES: Pos[] = [[-1, 0], [0, 1], [1, 0], [0, -1]]

export const REWARD = { cheese: 10, cat: -10, step: -0.1, bump: -0.5 }

export type QTable = Float64Array

export const createQ = (rows: number, cols: number): QTable => new Float64Array(rows * cols * 4)

const idx = (cols: number, [r, c]: Pos, a: number) => (r * cols + c) * 4 + a

export function qValues(Q: QTable, cols: number, p: Pos): number[] {
  return [0, 1, 2, 3].map((a) => Q[idx(cols, p, a)])
}

export function bestAction(Q: QTable, cols: number, p: Pos): number {
  const q = qValues(Q, cols, p)
  let best = 0
  for (let a = 1; a < 4; a++) if (q[a] > q[best]) best = a
  return best
}

export function step(grid: Grid, p: Pos, a: number): { pos: Pos; reward: number; done: boolean } {
  const r = p[0] + MOVES[a][0]
  const c = p[1] + MOVES[a][1]
  if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] === 'wall') {
    return { pos: p, reward: REWARD.bump, done: false }
  }
  const cell = grid[r][c]
  if (cell === 'cheese') return { pos: [r, c], reward: REWARD.cheese, done: true }
  if (cell === 'cat') return { pos: [r, c], reward: REWARD.cat, done: true }
  return { pos: [r, c], reward: REWARD.step, done: false }
}

export type EpisodeOptions = { alpha?: number; gamma?: number; epsilon?: number; maxSteps?: number }

/** Plays one practice round and updates the Q table. Returns the total reward. */
export function runEpisode(grid: Grid, start: Pos, Q: QTable, rand: Rng, opts: EpisodeOptions = {}): { reward: number; steps: number; outcome: 'cheese' | 'cat' | 'lost' } {
  const { alpha = 0.5, gamma = 0.92, epsilon = 0.2, maxSteps = 120 } = opts
  const cols = grid[0].length
  let p = start
  let total = 0
  for (let s = 1; s <= maxSteps; s++) {
    const a = rand() < epsilon ? Math.floor(rand() * 4) : bestAction(Q, cols, p)
    const { pos, reward, done } = step(grid, p, a)
    const future = done ? 0 : Math.max(...qValues(Q, cols, pos))
    const i = idx(cols, p, a)
    Q[i] += alpha * (reward + gamma * future - Q[i])
    total += reward
    p = pos
    if (done) return { reward: total, steps: s, outcome: reward > 0 ? 'cheese' : 'cat' }
  }
  return { reward: total, steps: maxSteps, outcome: 'lost' }
}

/** Follows the best known move from the start, without exploring. */
export function greedyPath(grid: Grid, start: Pos, Q: QTable, maxSteps = 60): { path: Pos[]; outcome: 'cheese' | 'cat' | 'lost' } {
  const cols = grid[0].length
  const path: Pos[] = [start]
  let p = start
  for (let s = 0; s < maxSteps; s++) {
    const { pos, reward, done } = step(grid, p, bestAction(Q, cols, p))
    path.push(pos)
    p = pos
    if (done) return { path, outcome: reward > 0 ? 'cheese' : 'cat' }
  }
  return { path, outcome: 'lost' }
}

/** Shortest number of moves from start to the nearest cheese, avoiding walls and cats. */
export function shortestSteps(grid: Grid, start: Pos): number | null {
  const rows = grid.length
  const cols = grid[0].length
  const seen = new Set([start.join()])
  let frontier: Pos[] = [start]
  for (let d = 1; frontier.length; d++) {
    const next: Pos[] = []
    for (const p of frontier) {
      for (const [dr, dc] of MOVES) {
        const r = p[0] + dr
        const c = p[1] + dc
        if (r < 0 || c < 0 || r >= rows || c >= cols) continue
        const cell = grid[r][c]
        if (cell === 'wall' || cell === 'cat' || seen.has(`${r},${c}`)) continue
        if (cell === 'cheese') return d
        seen.add(`${r},${c}`)
        next.push([r, c])
      }
    }
    frontier = next
  }
  return null
}
