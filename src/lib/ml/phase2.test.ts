import { describe, expect, it } from 'vitest'
import { FILTERS, convolve, findsVerticalEdges } from './conv'
import { LANDSCAPES, lowest, step } from './descent'
import { PUZZLES, analogy } from './embed'
import { ITEMS, isBubble, recommend } from './recommend'

describe('convolution', () => {
  it('lights up a vertical edge and stays dark on flat areas', () => {
    const w = 6
    const img = Array.from({ length: 36 }, (_, i) => (i % w >= 3 ? 1 : 0))
    const out = convolve(img, w, 6, FILTERS[0].k)
    expect(Math.abs(out[2 * w + 3])).toBeGreaterThan(2)
    expect(out[2 * w]).toBe(0)
  })
  it('recognises vertical edge filters', () => {
    expect(findsVerticalEdges(FILTERS[0].k)).toBe(true)
    expect(findsVerticalEdges(FILTERS[1].k)).toBe(false)
    expect(findsVerticalEdges([1, 0, -1, 0, 0, 0, 0, 0, 0])).toBe(false)
    expect(findsVerticalEdges([2, 0, -2, 2, 0, -2, 2, 0, -2])).toBe(true)
  })
})

describe('gradient descent', () => {
  it('rolls into the bottom of the bowl', () => {
    const f = LANDSCAPES[0].f
    let x = 0.05
    for (let i = 0; i < 15; i++) x = step(f, x, 0.08)
    expect(Math.abs(x - lowest(f))).toBeLessThan(0.05)
  })
  it('gets stuck in the wrong valley from the left of the two-valley landscape', () => {
    const f = LANDSCAPES[1].f
    let x = 0.1
    for (let i = 0; i < 200; i++) x = step(f, x, 0.02)
    expect(Math.abs(x - lowest(f))).toBeGreaterThan(0.2)
  })
})

describe('word vectors', () => {
  it('solves every puzzle with one of its options', () => {
    for (const p of PUZZLES) expect(p.options).toContain(analogy(p.a, p.b, p.c))
  })
})

describe('recommendations', () => {
  it('liking only space gives a space bubble, variety breaks it', () => {
    const mine = { m1: 1, m2: 1, g1: -1, s1: -1 } as const
    const recs = recommend(mine)
    expect(recs.length).toBeGreaterThan(2)
    expect(isBubble(recs)).toBe(true)
    expect(isBubble(recommend(mine, true))).toBe(false)
    expect(ITEMS.length).toBe(24)
  })
})
