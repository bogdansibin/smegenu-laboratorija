import type { Rng } from './rng'

/** Sentence boundary token. */
export const END = '.'

export type WordModel = Map<string, Map<string, number>>

export function tokenize(text: string): string[] {
  const raw = text.toLowerCase().match(/[a-ząčęėįšųūž]+|[.!?]/giu) ?? []
  return raw.map((t) => (/[.!?]/.test(t) ? END : t))
}

/** Counts which word follows which (a bigram model). */
export function buildModel(text: string): WordModel {
  const model: WordModel = new Map()
  let prev = END
  for (const t of tokenize(text)) {
    if (prev === END && t === END) continue
    const row = model.get(prev) ?? new Map<string, number>()
    row.set(t, (row.get(t) ?? 0) + 1)
    model.set(prev, row)
    prev = t
  }
  return model
}

export function suggest(model: WordModel, prev: string, k = 3): { word: string; p: number }[] {
  const row = model.get(prev)
  if (!row) return []
  let total = 0
  for (const n of row.values()) total += n
  return [...row.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'lt'))
    .slice(0, k)
    .map(([word, n]) => ({ word, p: n / total }))
}

export function generate(model: WordModel, rand: Rng, maxWords = 14): string[] {
  const out: string[] = []
  let prev = END
  while (out.length < maxWords) {
    const row = model.get(prev)
    if (!row) break
    let total = 0
    for (const n of row.values()) total += n
    let pick = rand() * total
    let next = END
    for (const [w, n] of row) {
      pick -= n
      if (pick <= 0) {
        next = w
        break
      }
    }
    if (next === END) break
    out.push(next)
    prev = next
  }
  return out
}
