import { describe, expect, it } from 'vitest'
import { makeRng, shuffle } from './rng'
import { createNet, predict, trainStep } from './nn'
import { neuronProbability, trainNeuron } from './logistic'
import { createQ, greedyPath, runEpisode, shortestSteps, type Grid } from './qlearning'
import { buildModel, generate, suggest, tokenize, END } from './words'
import { aiMove, counter, judge, predictNext, type Move } from './rps'

describe('neural network', () => {
  it('learns the checkerboard (XOR) pattern', () => {
    const rand = makeRng(3)
    const net = createNet([2, 6, 6, 1], rand)
    const data = Array.from({ length: 60 }, () => {
      const x = rand() * 2 - 1
      const y = rand() * 2 - 1
      return { x: [x, y], y: x * y > 0 ? 1 : 0 }
    }).filter((d) => Math.abs(d.x[0]) > 0.1 && Math.abs(d.x[1]) > 0.1)
    for (let e = 0; e < 1500; e++) for (const d of shuffle(data, rand)) trainStep(net, d.x, d.y, 0.03)
    const right = data.filter((d) => (predict(net, d.x) > 0.5) === (d.y === 1)).length
    expect(right / data.length).toBeGreaterThan(0.9)
  })
})

describe('single neuron', () => {
  it('separates left-heavy from right-heavy inputs', () => {
    const ex = [
      { v: [1, 1, 0, 0], y: 1 as const },
      { v: [1, 0.8, 0.1, 0], y: 1 as const },
      { v: [0, 0, 1, 1], y: 0 as const },
      { v: [0.1, 0, 0.9, 1], y: 0 as const },
    ]
    const n = trainNeuron(ex, 4)
    expect(neuronProbability(n, [0.9, 0.9, 0, 0])).toBeGreaterThan(0.8)
    expect(neuronProbability(n, [0, 0, 0.9, 0.9])).toBeLessThan(0.2)
  })
})

describe('q-learning maze', () => {
  const grid: Grid = [
    ['empty', 'empty', 'empty', 'empty', 'empty'],
    ['empty', 'wall', 'wall', 'cat', 'empty'],
    ['empty', 'empty', 'empty', 'wall', 'empty'],
    ['wall', 'wall', 'empty', 'wall', 'empty'],
    ['cheese', 'empty', 'empty', 'empty', 'empty'],
  ]
  it('finds the shortest route', () => {
    expect(shortestSteps(grid, [0, 0])).toBe(8)
  })
  it('learns to reach the cheese by the shortest route', () => {
    const rand = makeRng(11)
    const Q = createQ(5, 5)
    for (let i = 0; i < 400; i++) runEpisode(grid, [0, 0], Q, rand)
    const run = greedyPath(grid, [0, 0], Q)
    expect(run.outcome).toBe('cheese')
    expect(run.path.length - 1).toBe(8)
  })
})

describe('next word model', () => {
  const text = 'Katė miega. Katė valgo žuvį. Šuo valgo kaulą!'
  it('tokenizes Lithuanian words and sentence ends', () => {
    expect(tokenize('Šuo bėga.')).toEqual(['šuo', 'bėga', END])
  })
  it('suggests the most common next word first', () => {
    const m = buildModel(text)
    expect(suggest(m, END)[0]).toEqual({ word: 'katė', p: 2 / 3 })
    expect(suggest(m, 'valgo').map((s) => s.word)).toEqual(['kaulą', 'žuvį'])
  })
  it('generates sentences only from words it has seen', () => {
    const m = buildModel(text)
    const known = new Set(tokenize(text))
    for (let s = 1; s < 20; s++) for (const w of generate(m, makeRng(s))) expect(known.has(w)).toBe(true)
  })
})

describe('rock paper scissors', () => {
  it('judges rounds', () => {
    expect(judge(0, 2)).toBe(1)
    expect(judge(2, 0)).toBe(-1)
    expect(judge(1, 1)).toBe(0)
    expect(counter(0)).toBe(1)
  })
  it('catches a repeating pattern', () => {
    const h: Move[] = []
    const pattern: Move[] = [0, 0, 1]
    let aiWins = 0
    for (let i = 0; i < 30; i++) {
      const me = pattern[i % 3]
      const ai = aiMove(h)
      if (i >= 15 && judge(ai, me) === 1) aiWins++
      h.push(me)
    }
    expect(aiWins).toBeGreaterThanOrEqual(13)
    const p = predictNext([0, 0, 1, 0, 0, 1, 0, 0])
    expect(p[1]).toBeGreaterThan(p[0])
  })
})
