export type Genre = 'kosmosas' | 'gyvunai' | 'sportas' | 'magija'

export const GENRES: { id: Genre; name: string; color: string }[] = [
  { id: 'kosmosas', name: 'Kosmosas', color: '#6c7bff' },
  { id: 'gyvunai', name: 'Gyvūnai', color: '#3fb36b' },
  { id: 'sportas', name: 'Sportas', color: '#ff8a3d' },
  { id: 'magija', name: 'Magija', color: '#d06bff' },
]

export const ITEMS: { id: string; title: string; genre: Genre }[] = [
  { id: 'm1', title: 'Raketa į Marsą', genre: 'kosmosas' },
  { id: 'm2', title: 'Mėnulio bazė', genre: 'kosmosas' },
  { id: 'm3', title: 'Žvaigždžių piratai', genre: 'kosmosas' },
  { id: 'm4', title: 'Robotas astronautas', genre: 'kosmosas' },
  { id: 'm5', title: 'Kometos uodega', genre: 'kosmosas' },
  { id: 'm6', title: 'Ateiviai kieme', genre: 'kosmosas' },
  { id: 'g1', title: 'Miško detektyvas Ežys', genre: 'gyvunai' },
  { id: 'g2', title: 'Pingvinų mokykla', genre: 'gyvunai' },
  { id: 'g3', title: 'Ūkio nuotykiai', genre: 'gyvunai' },
  { id: 'g4', title: 'Delfinų paslaptis', genre: 'gyvunai' },
  { id: 'g5', title: 'Vilkiukas ir mėnulis', genre: 'gyvunai' },
  { id: 'g6', title: 'Bebrų užtvanka', genre: 'gyvunai' },
  { id: 's1', title: 'Krepšinio žvaigždė', genre: 'sportas' },
  { id: 's2', title: 'Dviračių lenktynės', genre: 'sportas' },
  { id: 's3', title: 'Futbolo komanda „Žaibas“', genre: 'sportas' },
  { id: 's4', title: 'Slidinėjimo stovykla', genre: 'sportas' },
  { id: 's5', title: 'Plaukikė Rūta', genre: 'sportas' },
  { id: 's6', title: 'Riedlenčių parkas', genre: 'sportas' },
  { id: 'k1', title: 'Burtininkų akademija', genre: 'magija' },
  { id: 'k2', title: 'Drakono kiaušinis', genre: 'magija' },
  { id: 'k3', title: 'Laumių sala', genre: 'magija' },
  { id: 'k4', title: 'Nematomas apsiaustas', genre: 'magija' },
  { id: 'k5', title: 'Kalbantis veidrodis', genre: 'magija' },
  { id: 'k6', title: 'Stebuklingas kompasas', genre: 'magija' },
]

const likes = (ids: string, dislikes = '') => {
  const r: Record<string, 1 | -1> = {}
  ids.split(' ').filter(Boolean).forEach((id) => (r[id] = 1))
  dislikes.split(' ').filter(Boolean).forEach((id) => (r[id] = -1))
  return r
}

/** Imaginary classmates and what they liked (1) or did not (-1). Missing = not seen. */
export const FRIENDS: { name: string; r: Record<string, 1 | -1> }[] = [
  { name: 'Ema', r: likes('m1 m2 m3 m4 m5 m6', 'g1 s1 k3') },
  { name: 'Jonas', r: likes('s1 s2 s3 s4 s5 s6', 'g2 k2 m5') },
  { name: 'Gabija', r: likes('g1 g2 g3 g4 g5 g6', 's2 m3 k5') },
  { name: 'Lukas', r: likes('k1 k2 k3 k4 k5 k6', 's3 g3 m6') },
  { name: 'Austėja', r: likes('g4 g2 g6 k3 k1 k6', 'm2 s5') },
  { name: 'Matas', r: likes('m3 m4 m6 s3 s1 s6', 'g1 k4') },
  { name: 'Urtė', r: likes('s4 s2 s5 g3 g1 g5', 'm1 k4') },
  { name: 'Kajus', r: likes('m2 m5 k4 k2 k5 g4', 's1 g6') },
]

export type Ratings = Record<string, 1 | -1>

/** How much a classmate agrees with you: +1 for each shared opinion, −1 for each disagreement. */
export function similarity(mine: Ratings, theirs: Ratings) {
  let s = 0
  let shared = 0
  for (const id in mine)
    if (theirs[id]) {
      shared++
      s += mine[id] === theirs[id] ? 1 : -1
    }
  return { score: s, shared }
}

export type Rec = { id: string; score: number; because: string[] }

/**
 * Scores every unseen item by the likes of classmates who agree with you.
 * With `variety`, the list keeps the two best picks and adds popular items from genres you have not liked yet.
 */
export function recommend(mine: Ratings, variety = false, n = 4): Rec[] {
  const sims = FRIENDS.map((f) => ({ f, s: similarity(mine, f.r).score })).filter((x) => x.s > 0)
  const scored = ITEMS.filter((it) => !mine[it.id])
    .map((it) => {
      let score = 0
      const because: string[] = []
      for (const { f, s } of sims)
        if (f.r[it.id]) {
          score += s * f.r[it.id]
          if (f.r[it.id] > 0) because.push(f.name)
        }
      return { id: it.id, score, because }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
  if (!variety) return scored.slice(0, n)
  const liked = new Set(Object.keys(mine).filter((id) => mine[id] > 0).map(genreOf))
  const fresh = ITEMS.filter((it) => !mine[it.id] && !liked.has(it.genre))
    .map((it) => ({ id: it.id, score: FRIENDS.filter((f) => f.r[it.id] > 0).length, because: FRIENDS.filter((f) => f.r[it.id] > 0).map((f) => f.name) }))
    .sort((a, b) => b.score - a.score)
  const mixed = [...scored.slice(0, 2)]
  for (const r of fresh) if (mixed.length < n && !mixed.some((m) => genreOf(m.id) === genreOf(r.id))) mixed.push(r)
  for (const r of scored.slice(2)) if (mixed.length < n) mixed.push(r)
  return mixed
}

export const genreOf = (id: string) => ITEMS.find((i) => i.id === id)!.genre

/** A bubble: the top three recommendations all come from one genre. */
export const isBubble = (recs: Rec[]) => recs.length >= 3 && new Set(recs.slice(0, 3).map((r) => genreOf(r.id))).size === 1
