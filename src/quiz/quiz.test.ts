import { describe, expect, it } from 'vitest'
import { makeRng } from '../lib/ml/rng'
import { QUESTIONS, ALL_QUESTIONS } from './tests'
import { TEST_META, medalFor } from './meta'
import { bestStreak, buildRun } from './run'

describe('knowledge tests', () => {
  it('every test has ten well-formed questions', () => {
    for (const t of TEST_META) {
      const qs = QUESTIONS[t.id]
      expect(qs, t.id).toHaveLength(10)
      for (const q of qs) {
        if (q.tf === undefined) {
          expect(q.a.length).toBe(4)
          expect(new Set(q.a).size).toBe(4)
        }
        expect(q.why.length).toBeGreaterThan(20)
      }
    }
    expect(ALL_QUESTIONS.length).toBe(50)
  })

  it('shuffling keeps the right answer pointing at the right text', () => {
    const rnd = makeRng(3)
    for (let k = 0; k < 20; k++) {
      const run = buildRun(QUESTIONS.pradzia, rnd)
      for (const item of run) {
        const src = QUESTIONS.pradzia.find((q) => q.q === item.q)!
        const right = src.tf === undefined ? src.a[0] : src.tf ? 'Tiesa' : 'Netiesa'
        expect(item.options[item.correct]).toBe(right)
      }
    }
  })

  it('limits the mixed challenge and scores medals', () => {
    expect(buildRun(ALL_QUESTIONS, makeRng(1), 15)).toHaveLength(15)
    expect(medalFor(10, 10)).toBe('auksas')
    expect(medalFor(8, 10)).toBe('sidabras')
    expect(medalFor(6, 10)).toBe('bronza')
    expect(medalFor(5, 10)).toBeNull()
    expect(bestStreak([true, true, false, true, true, true, false])).toBe(3)
  })
})
