import type { Medal as Kind } from '../quiz/meta'

const FILL: Record<NonNullable<Kind>, [string, string]> = {
  auksas: ['#ffd23f', '#e0a800'],
  sidabras: ['#e3e6f0', '#9aa1b8'],
  bronza: ['#f0a46a', '#b8652a'],
}

export const MEDAL_NAME: Record<NonNullable<Kind>, string> = { auksas: 'Aukso medalis', sidabras: 'Sidabro medalis', bronza: 'Bronzos medalis' }

export function Medal({ kind, size = 120 }: { kind: NonNullable<Kind>; size?: number }) {
  const [face, rim] = FILL[kind]
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={MEDAL_NAME[kind]}>
      <path d="M30 4h16l8 30H38z" fill="#6a4cff" stroke="#1b1846" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 4H54l-8 30h16z" fill="#ff5d73" stroke="#1b1846" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="62" r="32" fill={rim} stroke="#1b1846" strokeWidth="3.5" />
      <circle cx="50" cy="62" r="24" fill={face} stroke="#1b1846" strokeWidth="2.5" />
      <path d="M50 48l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4z" fill="#fff" stroke="#1b1846" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 50a24 24 0 0 1 12-10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}
