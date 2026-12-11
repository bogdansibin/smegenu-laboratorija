export type Move = 0 | 1 | 2 // akmuo, popierius, žirklės
export const MOVES_RPS: Move[] = [0, 1, 2]

/** The move that beats `m`. */
export const counter = (m: Move): Move => ((m + 1) % 3) as Move

/** 1 = a wins, -1 = b wins, 0 = draw */
export function judge(a: Move, b: Move): 1 | 0 | -1 {
  if (a === b) return 0
  return counter(b) === a ? 1 : -1
}

/**
 * Guesses the player's next move from their history: it looks at what they
 * played after the same last two (then one) moves, and falls back to their
 * favourite move. Returns a probability for each move.
 */
export function predictNext(history: Move[]): [number, number, number] {
  const counts: [number, number, number] = [1, 1, 1]
  for (const order of [2, 1]) {
    if (history.length <= order) continue
    const ctx = history.slice(-order).join()
    const c: [number, number, number] = [0, 0, 0]
    let found = 0
    for (let i = order; i < history.length; i++) {
      if (history.slice(i - order, i).join() === ctx) {
        c[history[i]]++
        found++
      }
    }
    if (found >= 2) {
      for (const m of MOVES_RPS) counts[m] += c[m] * order * 2
      break
    }
  }
  for (const m of history.slice(-12)) counts[m] += 0.5
  const total = counts[0] + counts[1] + counts[2]
  return [counts[0] / total, counts[1] / total, counts[2] / total]
}

export function aiMove(history: Move[]): Move {
  const p = predictNext(history)
  const likely = MOVES_RPS.reduce((a, b) => (p[b] > p[a] ? b : a))
  return counter(likely)
}
