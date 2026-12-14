import type { Rng } from './rng'

export type KMeans = { centroids: number[][]; assign: Int32Array; moved: boolean; iteration: number }

const dist2 = (a: number[], b: number[]) => {
  let s = 0
  for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2
  return s
}

/** Picks k starting centres far from each other (k-means++). */
export function initKMeans(points: number[][], k: number, rand: Rng): KMeans {
  const centroids = [points[Math.floor(rand() * points.length)].slice()]
  while (centroids.length < k) {
    const d = points.map((p) => Math.min(...centroids.map((c) => dist2(p, c))))
    const total = d.reduce((s, x) => s + x, 0)
    let pick = rand() * total
    let idx = 0
    for (; idx < d.length - 1; idx++) {
      pick -= d[idx]
      if (pick <= 0) break
    }
    centroids.push(points[idx].slice())
  }
  return { centroids, assign: new Int32Array(points.length).fill(-1), moved: true, iteration: 0 }
}

/** One round: every point joins its nearest centre, then each centre moves to the middle of its group. */
export function stepKMeans(points: number[][], state: KMeans): KMeans {
  const k = state.centroids.length
  const dims = points[0].length
  const assign = new Int32Array(points.length)
  let moved = false
  for (let i = 0; i < points.length; i++) {
    let best = 0
    let bestD = Infinity
    for (let c = 0; c < k; c++) {
      const d = dist2(points[i], state.centroids[c])
      if (d < bestD) {
        bestD = d
        best = c
      }
    }
    assign[i] = best
    if (state.assign[i] !== best) moved = true
  }
  const sums = Array.from({ length: k }, () => Array(dims).fill(0))
  const counts = Array(k).fill(0)
  for (let i = 0; i < points.length; i++) {
    counts[assign[i]]++
    for (let d = 0; d < dims; d++) sums[assign[i]][d] += points[i][d]
  }
  const centroids = sums.map((s, c) => (counts[c] ? s.map((v) => v / counts[c]) : state.centroids[c]))
  return { centroids, assign, moved, iteration: state.iteration + 1 }
}
