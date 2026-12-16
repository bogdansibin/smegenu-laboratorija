import { useMemo, useState } from 'react'
import { makeRng } from '../lib/ml/rng'

const INPUTS = ['Ūsai', 'Sparnai', 'Loja', 'Murkia']
const OUTPUTS = ['Katė', 'Šuo', 'Paukštis']
/** Already-trained output weights: one row per animal, one number per clue. */
const OUT_W = [
  [1.2, -1.5, -1.5, 2],
  [0.8, -1.5, 2, -1.5],
  [-1, 2.5, -1, -1],
]
const LAYERS = [4, 6, 6, 3]
const W = 520
const H = 330

const sig = (z: number) => 1 / (1 + Math.exp(-z))

export default function LiveNet() {
  const [on, setOn] = useState<boolean[]>([true, false, false, true])
  const [wave, setWave] = useState(0)

  const hidden = useMemo(() => {
    const rand = makeRng(7)
    return [0, 1].map(() => Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => rand() * 2 - 1)))
  }, [])

  const x: number[] = on.map((v) => (v ? 1 : 0))
  const h1 = hidden[0].map((w) => sig(x.reduce((s, xi, i) => s + xi * w[i] * 2, 0)))
  const h2 = hidden[1].map((w) => sig(h1.reduce((s, hi, i) => s + (hi - 0.5) * w[i] * 3, 0)))
  const z = OUT_W.map((w) => x.reduce((s, xi, i) => s + xi * w[i], 0))
  const e = z.map((v) => Math.exp(v * 0.9))
  const p = e.map((v) => v / e.reduce((a, b) => a + b, 0))
  const acts = [x, h1, h2, p]
  const best = on.some(Boolean) ? p.indexOf(Math.max(...p)) : -1

  const nx = (l: number) => 92 + l * ((W - 200) / 3)
  const ny = (l: number, i: number) => H / 2 + (i - (LAYERS[l] - 1) / 2) * (l === 0 || l === 3 ? 66 : 46)

  const toggle = (i: number) => {
    setOn((o) => o.map((v, j) => (j === i ? !v : v)))
    setWave((w) => w + 1)
  }

  return (
    <div className="livenet">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Neuroninis tinklas, kuris spėja gyvūną">
        {LAYERS.slice(1).map((n, l) =>
          Array.from({ length: LAYERS[l] }, (_, a) =>
            Array.from({ length: n }, (_, b) => {
              const s = acts[l][a]
              return (
                <g key={`${wave}-${l}-${a}-${b}`}>
                  <line x1={nx(l)} y1={ny(l, a)} x2={nx(l + 1)} y2={ny(l + 1, b)} stroke="#fff" strokeOpacity={0.12 + s * 0.4} strokeWidth={1 + s * 2} />
                  {s > 0.35 && (
                    <line
                      className="pulse"
                      x1={nx(l)}
                      y1={ny(l, a)}
                      x2={nx(l + 1)}
                      y2={ny(l + 1, b)}
                      stroke="#ffd23f"
                      strokeWidth="3"
                      strokeLinecap="round"
                      pathLength={100}
                      style={{ animationDelay: `${l * 0.35}s` }}
                    />
                  )}
                </g>
              )
            }),
          ),
        )}
        {LAYERS.map((n, l) =>
          Array.from({ length: n }, (_, i) => {
            const a = acts[l][i]
            const isIn = l === 0
            const isOut = l === 3
            return (
              <g
                key={`${l}-${i}`}
                transform={`translate(${nx(l)} ${ny(l, i)})`}
                className={isIn ? 'net-in' : undefined}
                role={isIn ? 'switch' : undefined}
                aria-checked={isIn ? on[i] : undefined}
                aria-label={isIn ? INPUTS[i] : undefined}
                tabIndex={isIn ? 0 : undefined}
                onClick={isIn ? () => toggle(i) : undefined}
                onKeyDown={isIn ? (ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), toggle(i)) : undefined}
              >
                <circle r={isIn || isOut ? 17 : 11} fill={isOut ? (i === best ? '#22d39a' : '#2a1f8f') : `rgb(${106 + a * 149}, ${76 + a * 134}, ${255 - a * 192})`} stroke="#fff" strokeWidth={isIn || i === best ? 3.5 : 2} />
                {isIn && (
                  <text x="-26" y="6" textAnchor="end" className="net-label">
                    {INPUTS[i]}
                  </text>
                )}
                {isOut && (
                  <>
                    <text x="0" y="5" textAnchor="middle" className="net-pct">
                      {best < 0 ? '?' : Math.round(a * 100)}
                    </text>
                    <text x="26" y="6" className={`net-label${i === best ? ' net-best' : ''}`}>
                      {OUTPUTS[i]}
                    </text>
                  </>
                )}
              </g>
            )
          }),
        )}
      </svg>
      <p className="livenet-say" aria-live="polite">
        {best < 0 ? 'Įjunk bent vieną savybę.' : `Tinklas mano, kad tai ${OUTPUTS[best].toLowerCase()} (${Math.round(p[best] * 100)} %).`}
      </p>
    </div>
  )
}
