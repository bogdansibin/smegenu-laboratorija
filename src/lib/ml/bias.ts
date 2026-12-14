import { neuronProbability, trainNeuron, type Neuron } from './logistic'

export type Fur = 'oranzinis' | 'juodas' | 'baltas' | 'rudas'
export type Pet = { kind: 'kate' | 'suo'; fur: Fur; ears: 'stati' | 'nukarusios'; size: 'mazas' | 'didelis' }

export const FURS: Fur[] = ['oranzinis', 'juodas', 'baltas', 'rudas']
export const FUR_NAMES: Record<Fur, string> = { oranzinis: 'oranžinis', juodas: 'juodas', baltas: 'baltas', rudas: 'rudas' }

/** What the robot can "see" in a picture: fur colour, ear shape and size. */
export function features(p: Pet): number[] {
  return [...FURS.map((f) => (p.fur === f ? 1 : 0)), p.ears === 'stati' ? 1 : 0, p.size === 'didelis' ? 1 : 0]
}

const cat = (fur: Fur): Pet => ({ kind: 'kate', fur, ears: 'stati', size: 'mazas' })
const dog = (fur: Fur, ears: Pet['ears'], size: Pet['size']): Pet => ({ kind: 'suo', fur, ears, size })

/** The starting photo album: every cat in it happens to be orange. */
export const BIASED_SET: Pet[] = [
  cat('oranzinis'), cat('oranzinis'), cat('oranzinis'), cat('oranzinis'), cat('oranzinis'), cat('oranzinis'),
  dog('juodas', 'nukarusios', 'didelis'), dog('juodas', 'stati', 'didelis'), dog('juodas', 'nukarusios', 'mazas'),
  dog('rudas', 'stati', 'mazas'), dog('rudas', 'nukarusios', 'didelis'), dog('rudas', 'stati', 'didelis'),
]

/** Photos the user can add to the album. */
export const EXTRA_PHOTOS: Pet[] = [
  cat('juodas'), cat('baltas'), cat('rudas'), cat('juodas'), cat('baltas'),
  dog('oranzinis', 'nukarusios', 'didelis'), dog('baltas', 'nukarusios', 'mazas'), dog('oranzinis', 'stati', 'didelis'),
]

/** The exam the robot is checked on. */
export const EXAM: Pet[] = [
  cat('oranzinis'), cat('juodas'), cat('baltas'), cat('rudas'),
  dog('juodas', 'nukarusios', 'didelis'), dog('baltas', 'stati', 'didelis'), dog('oranzinis', 'nukarusios', 'didelis'), dog('rudas', 'nukarusios', 'mazas'),
]

export function trainPetRobot(album: Pet[]): Neuron {
  return trainNeuron(album.map((p) => ({ v: features(p), y: p.kind === 'kate' ? 1 : 0 })), 6, 300, 0.1)
}

export const isCat = (n: Neuron, p: Pet) => neuronProbability(n, features(p)) > 0.5
