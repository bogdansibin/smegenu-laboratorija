import { expect, it } from 'vitest'
import { plural } from './lt'

it('uses Lithuanian plural forms', () => {
  const f: [string, string, string] = ['žingsnis', 'žingsniai', 'žingsnių']
  expect([1, 2, 9, 10, 11, 12, 20, 21, 22, 100].map((n) => plural(n, f))).toEqual([
    '1 žingsnis', '2 žingsniai', '9 žingsniai', '10 žingsnių', '11 žingsnių', '12 žingsnių', '20 žingsnių', '21 žingsnis', '22 žingsniai', '100 žingsnių',
  ])
})
