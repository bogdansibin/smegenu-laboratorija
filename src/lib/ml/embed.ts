/** Hand-made word vectors. Real models learn hundreds of such numbers from text; here each one has a name. */
export const DIMS = ['Gyvas', 'Žmogus', 'Jaunas', 'Moteriška', 'Karališkas', 'Didelis', 'Valgomas', 'Važiuoja ar plaukia'] as const

export type Word = { w: string; v: number[] }

const W = (w: string, ...v: number[]): Word => ({ w, v })

export const WORDS: Word[] = [
  W('katė', 1, 0, 0.3, 0.5, 0, 0.2, 0, 0),
  W('kačiukas', 1, 0, 1, 0.5, 0, 0.05, 0, 0),
  W('šuo', 1, 0, 0.3, 0.5, 0, 0.35, 0, 0),
  W('šuniukas', 1, 0, 1, 0.5, 0, 0.1, 0, 0),
  W('karvė', 1, 0, 0.3, 1, 0, 0.75, 0, 0),
  W('veršelis', 1, 0, 1, 0.5, 0, 0.4, 0, 0),
  W('višta', 1, 0, 0.3, 1, 0, 0.15, 0.2, 0),
  W('viščiukas', 1, 0, 1, 0.5, 0, 0.02, 0, 0),
  W('banginis', 1, 0, 0.3, 0.5, 0, 1, 0, 0.3),
  W('vyras', 1, 1, 0.3, 0, 0, 0.5, 0, 0),
  W('moteris', 1, 1, 0.3, 1, 0, 0.45, 0, 0),
  W('berniukas', 1, 1, 1, 0, 0, 0.25, 0, 0),
  W('mergaitė', 1, 1, 1, 1, 0, 0.22, 0, 0),
  W('karalius', 1, 1, 0.3, 0, 1, 0.5, 0, 0),
  W('karalienė', 1, 1, 0.3, 1, 1, 0.45, 0, 0),
  W('princas', 1, 1, 1, 0, 1, 0.25, 0, 0),
  W('princesė', 1, 1, 1, 1, 1, 0.22, 0, 0),
  W('obuolys', 0, 0, 0, 0.5, 0, 0.05, 1, 0),
  W('arbūzas', 0, 0, 0, 0.5, 0, 0.3, 1, 0),
  W('tortas', 0, 0, 0, 0.5, 0.2, 0.2, 1, 0),
  W('dviratis', 0, 0, 0, 0.5, 0, 0.2, 0, 1),
  W('automobilis', 0, 0, 0, 0.5, 0, 0.5, 0, 1),
  W('laivas', 0, 0, 0, 0.5, 0, 0.9, 0, 1),
  W('karieta', 0, 0, 0, 0.5, 1, 0.5, 0, 1),
]

export const vec = (w: string) => WORDS.find((x) => x.w === w)!.v

export function cosine(a: number[], b: number[]) {
  let d = 0
  let na = 0
  let nb = 0
  a.forEach((x, i) => {
    d += x * b[i]
    na += x * x
    nb += b[i] * b[i]
  })
  return na && nb ? d / Math.sqrt(na * nb) : 0
}

const dist = (a: number[], b: number[]) => Math.hypot(...a.map((x, i) => x - b[i]))

/** Nearest words to a vector, closest first, skipping the given words. */
export function nearest(v: number[], skip: string[] = [], n = 3) {
  return WORDS.filter((x) => !skip.includes(x.w))
    .map((x) => ({ w: x.w, d: dist(v, x.v) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
}

/** a − b + c, then the nearest word that is not one of the three. */
export function analogy(a: string, b: string, c: string) {
  const v = vec(a).map((x, i) => x - vec(b)[i] + vec(c)[i])
  return nearest(v, [a, b, c], 1)[0].w
}

export const PUZZLES: { a: string; b: string; c: string; options: string[] }[] = [
  { a: 'kačiukas', b: 'katė', c: 'šuo', options: ['šuniukas', 'banginis', 'karvė', 'kačiukas'] },
  { a: 'karalius', b: 'vyras', c: 'moteris', options: ['mergaitė', 'karalienė', 'princas', 'karieta'] },
  { a: 'berniukas', b: 'vyras', c: 'moteris', options: ['mergaitė', 'karalienė', 'višta', 'princas'] },
  { a: 'veršelis', b: 'karvė', c: 'višta', options: ['kačiukas', 'viščiukas', 'obuolys', 'šuniukas'] },
  { a: 'princas', b: 'karalius', c: 'karalienė', options: ['moteris', 'princesė', 'mergaitė', 'tortas'] },
  { a: 'karieta', b: 'karalius', c: 'vyras', options: ['automobilis', 'laivas', 'dviratis', 'berniukas'] },
]
