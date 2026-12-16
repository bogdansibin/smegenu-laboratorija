/** Light data about the knowledge tests, small enough for the header and home page. */
export type TestMeta = { id: string; title: string; blurb: string; color: string; level: 'Pradžia' | 'Vidutinis' | 'Iššūkis' }

export const TESTS_ID = 'testai'

export const TEST_META: TestMeta[] = [
  { id: 'pradzia', title: 'DI pradžiamokslis', blurb: 'Kas yra DI ir kuo jis skiriasi nuo paprastos programos.', color: '#ffd23f', level: 'Pradžia' },
  { id: 'aplink', title: 'DI aplink mus', blurb: 'Kur DI slepiasi telefone, programėlėse ir mieste.', color: '#ffa94d', level: 'Pradžia' },
  { id: 'mokymasis', title: 'Kaip mokosi mašinos', blurb: 'Duomenys, pavyzdžiai ir trys mokymosi būdai.', color: '#22d39a', level: 'Vidutinis' },
  { id: 'tinklai', title: 'Neuroniniai tinklai', blurb: 'Neuronai, svoriai, sluoksniai ir kaip tinklas mokosi.', color: '#46b3ff', level: 'Vidutinis' },
  { id: 'saugiai', title: 'Saugiai ir protingai', blurb: 'Klaidos, šališkumas, klastotės ir asmeniniai duomenys.', color: '#ff5d73', level: 'Iššūkis' },
]

/** The mixed test: random questions from every test, no star, only a record. */
export const CHALLENGE = { id: 'issukis', title: 'Didysis iššūkis', size: 15 }

/** Share of right answers needed for the star. */
export const STAR_AT = 0.8

export type Medal = 'auksas' | 'sidabras' | 'bronza' | null

export function medalFor(right: number, total: number): Medal {
  const r = total ? right / total : 0
  if (r >= 1) return 'auksas'
  if (r >= STAR_AT) return 'sidabras'
  if (r >= 0.6) return 'bronza'
  return null
}

const BEST_KEY = 'smegenu-laboratorija:tests:v1'

export function loadBest(): Record<string, number> {
  try {
    const d = JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}')
    return d && typeof d === 'object' ? d : {}
  } catch {
    return {}
  }
}

/** Saves a score if it beats the earlier best; returns true when it is a new best. */
export function saveBest(id: string, right: number): boolean {
  const all = loadBest()
  if ((all[id] ?? -1) >= right) return false
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify({ ...all, [id]: right }))
  } catch {
    /* storage may be unavailable */
  }
  return true
}
