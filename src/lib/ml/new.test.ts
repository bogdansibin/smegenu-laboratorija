import { describe, expect, it } from 'vitest'
import { makeRng } from './rng'
import { initKMeans, stepKMeans } from './kmeans'
import { fitness, makeField, nextGeneration, randomGenome, simulate } from './rockets'
import { ANIMALS, QUESTIONS, averageDepth, buildTree, splitAt, unsplitAt } from './tree'
import { BIASED_SET, EXAM, EXTRA_PHOTOS, isCat, trainPetRobot } from './bias'

describe('k-means', () => {
  it('finds two obvious groups and stops moving', () => {
    const rand = makeRng(4)
    const pts = [...Array.from({ length: 20 }, () => [rand() * 0.1, rand() * 0.1]), ...Array.from({ length: 20 }, () => [5 + rand() * 0.1, 5 + rand() * 0.1])]
    let s = initKMeans(pts, 2, rand)
    for (let i = 0; i < 10 && s.moved; i++) s = stepKMeans(pts, s)
    expect(s.moved).toBe(false)
    expect(new Set(s.assign.slice(0, 20)).size).toBe(1)
    expect(s.assign[0]).not.toBe(s.assign[39])
  })
})

describe('rocket evolution', () => {
  it('gets better over generations and reaches the target', () => {
    const rand = makeRng(8)
    let pop = Array.from({ length: 40 }, () => randomGenome(rand))
    const bestOf = () => Math.max(...pop.map((g) => fitness(simulate(g, []))))
    const first = bestOf()
    for (let gen = 0; gen < 60; gen++) pop = nextGeneration(pop, pop.map((g) => fitness(simulate(g, []))), rand, 0.01)
    expect(bestOf()).toBeGreaterThan(first)
    expect(pop.some((g) => simulate(g, []).done === 'reached')).toBe(true)
  })
  it('finds a way through the two-wall maze', () => {
    const walls = [{ x: 0, y: 370, w: 250, h: 18 }, { x: 150, y: 210, w: 250, h: 18 }]
    const field = makeField(walls)
    const rand = makeRng(17)
    let pop = Array.from({ length: 40 }, () => randomGenome(rand))
    let reached = false
    for (let gen = 0; gen < 200 && !reached; gen++) {
      const flights = pop.map((g) => simulate(g, walls, field))
      reached = flights.some((f) => f.done === 'reached')
      pop = nextGeneration(pop, flights.map(fitness), rand, 0.01)
    }
    expect(reached).toBe(true)
  })
})

describe('decision tree', () => {
  it('every animal can be told apart', () => {
    const t = buildTree(ANIMALS, QUESTIONS)
    const d = averageDepth(t)
    expect(d.complete).toBe(true)
    expect(d.total / d.count).toBeLessThan(4.5)
  })
  it('splits and unsplits a hand-made tree', () => {
    let t = splitAt({ animals: ANIMALS }, [], 'plunksnos')
    expect(t.yes!.animals.map((a) => a.id)).toEqual(['vista', 'antis', 'peleda'])
    t = splitAt(t, [true], 'skraido')
    expect(averageDepth(t).complete).toBe(false)
    t = unsplitAt(t, [true])
    expect(t.yes!.question).toBeUndefined()
  })
})

describe('biased pet robot', () => {
  it('trained only on orange cats, it calls a black cat a dog', () => {
    const n = trainPetRobot(BIASED_SET)
    const blackCat = EXAM.find((p) => p.kind === 'kate' && p.fur === 'juodas')!
    expect(isCat(n, blackCat)).toBe(false)
  })
  it('with a varied album it passes the whole exam', () => {
    const n = trainPetRobot([...BIASED_SET, ...EXTRA_PHOTOS])
    expect(EXAM.filter((p) => isCat(n, p) === (p.kind === 'kate')).length).toBe(EXAM.length)
  })
})
