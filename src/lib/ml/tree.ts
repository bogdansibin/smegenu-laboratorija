export type Animal = { id: string; name: string; traits: string[] }
export type Question = { id: string; text: string }

export const QUESTIONS: Question[] = [
  { id: 'plunksnos', text: 'Ar turi plunksnų?' },
  { id: 'kailis', text: 'Ar turi kailį?' },
  { id: 'skraido', text: 'Ar skraido?' },
  { id: 'kiausiniai', text: 'Ar deda kiaušinius?' },
  { id: 'vanduo', text: 'Ar gyvena vandenyje ar prie jo?' },
  { id: 'kojos', text: 'Ar turi daugiau nei 4 kojas?' },
  { id: 'ukis', text: 'Ar laikomas ūkyje?' },
  { id: 'didelis', text: 'Ar didesnis už žmogų?' },
  { id: 'naktis', text: 'Ar aktyvus naktį?' },
  { id: 'bekoju', text: 'Ar neturi kojų?' },
  { id: 'pienas', text: 'Ar duoda pieno?' },
]

export const ANIMALS: Animal[] = [
  { id: 'kate', name: 'Katė', traits: ['kailis', 'naktis'] },
  { id: 'suo', name: 'Šuo', traits: ['kailis'] },
  { id: 'karve', name: 'Karvė', traits: ['kailis', 'ukis', 'didelis', 'pienas'] },
  { id: 'arklys', name: 'Arklys', traits: ['kailis', 'ukis', 'didelis'] },
  { id: 'vista', name: 'Višta', traits: ['plunksnos', 'kiausiniai', 'ukis'] },
  { id: 'antis', name: 'Antis', traits: ['plunksnos', 'skraido', 'kiausiniai', 'vanduo'] },
  { id: 'peleda', name: 'Pelėda', traits: ['plunksnos', 'skraido', 'kiausiniai', 'naktis'] },
  { id: 'varle', name: 'Varlė', traits: ['kiausiniai', 'vanduo'] },
  { id: 'zuvis', name: 'Žuvis', traits: ['kiausiniai', 'vanduo', 'bekoju'] },
  { id: 'gyvate', name: 'Gyvatė', traits: ['kiausiniai', 'bekoju'] },
  { id: 'bite', name: 'Bitė', traits: ['skraido', 'kiausiniai', 'kojos'] },
  { id: 'voras', name: 'Voras', traits: ['kiausiniai', 'kojos'] },
]

export const has = (a: Animal, q: string) => a.traits.includes(q)

export type Tree = { animals: Animal[]; question?: string; yes?: Tree; no?: Tree }

/** True when the question puts some animals on each side. */
export const splits = (animals: Animal[], q: string) => {
  const n = animals.filter((a) => has(a, q)).length
  return n > 0 && n < animals.length
}

/** Information left after a split (lower is better): average log2 of group sizes. */
function remaining(animals: Animal[], q: string): number {
  const yes = animals.filter((a) => has(a, q)).length
  const no = animals.length - yes
  const part = (n: number) => (n ? (n / animals.length) * Math.log2(n) : 0)
  return part(yes) + part(no)
}

/** Builds a tree by always asking the question that splits the group most evenly. */
export function buildTree(animals: Animal[], questions: Question[] = QUESTIONS): Tree {
  if (animals.length <= 1) return { animals }
  const usable = questions.filter((q) => splits(animals, q.id))
  if (!usable.length) return { animals }
  const best = usable.reduce((a, b) => (remaining(animals, b.id) < remaining(animals, a.id) ? b : a))
  return {
    animals,
    question: best.id,
    yes: buildTree(animals.filter((a) => has(a, best.id)), questions),
    no: buildTree(animals.filter((a) => !has(a, best.id)), questions),
  }
}

/** How many questions each animal needs, on average. Null if some leaf still holds 2+ animals. */
export function averageDepth(t: Tree, depth = 0): { total: number; count: number; complete: boolean } {
  if (!t.question || !t.yes || !t.no) return { total: depth * t.animals.length, count: t.animals.length, complete: t.animals.length <= 1 }
  const a = averageDepth(t.yes, depth + 1)
  const b = averageDepth(t.no, depth + 1)
  return { total: a.total + b.total, count: a.count + b.count, complete: a.complete && b.complete }
}

/** Returns a copy of the tree with the node at `path` split by question `q`. */
export function splitAt(t: Tree, path: boolean[], q: string): Tree {
  if (!path.length) {
    return { animals: t.animals, question: q, yes: { animals: t.animals.filter((a) => has(a, q)) }, no: { animals: t.animals.filter((a) => !has(a, q)) } }
  }
  const [head, ...rest] = path
  return head ? { ...t, yes: splitAt(t.yes!, rest, q) } : { ...t, no: splitAt(t.no!, rest, q) }
}

/** Removes the question at `path`, merging its branches back. */
export function unsplitAt(t: Tree, path: boolean[]): Tree {
  if (!path.length) return { animals: t.animals }
  const [head, ...rest] = path
  return head ? { ...t, yes: unsplitAt(t.yes!, rest) } : { ...t, no: unsplitAt(t.no!, rest) }
}
