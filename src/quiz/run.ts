import type { TestQuestion } from './tests'

/** One question as shown on screen, answers already in their shuffled order. */
export type RunItem = { q: string; why: string; options: string[]; correct: number; tf: boolean }

export const TF_OPTIONS = ['Tiesa', 'Netiesa']

export function shuffle<T>(list: T[], rnd: () => number = Math.random): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Shuffles questions and answers; `limit` keeps only that many questions. */
export function buildRun(questions: TestQuestion[], rnd: () => number = Math.random, limit?: number): RunItem[] {
  const picked = shuffle(questions, rnd).slice(0, limit ?? questions.length)
  return picked.map((x) => {
    if (x.tf !== undefined) return { q: x.q, why: x.why, options: TF_OPTIONS, correct: x.tf ? 0 : 1, tf: true }
    const order = shuffle(
      x.a.map((_, i) => i),
      rnd,
    )
    return { q: x.q, why: x.why, options: order.map((i) => x.a[i]), correct: order.indexOf(0), tf: false }
  })
}

/** Longest run of right answers in a row. */
export function bestStreak(answers: boolean[]): number {
  let best = 0
  let now = 0
  for (const ok of answers) {
    now = ok ? now + 1 : 0
    best = Math.max(best, now)
  }
  return best
}
