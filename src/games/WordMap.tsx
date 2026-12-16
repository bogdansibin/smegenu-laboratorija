import { useMemo, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { DIMS, PUZZLES, WORDS, analogy, nearest, vec } from '../lib/ml/embed'

const GROUP_COLORS = ['#3fb36b', '#ff7ab6', '#ff8a3d', '#2b4cff']
const groupOf = (v: number[]) => (v[1] ? 1 : v[0] ? 0 : v[6] ? 2 : 3)
const GROUP_NAMES = ['Gyvūnai', 'Žmonės', 'Maistas', 'Transportas']

const VW = 560
const VH = 440

export default function WordMap({ mission }: GameProps) {
  const [ax, setAx] = useState(2)
  const [ay, setAy] = useState(1)
  const [sel, setSel] = useState<string | null>('kačiukas')
  const clicked = useRef(new Set<string>())
  const [pi, setPi] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const solved = useRef(new Set<number>())

  const pts = useMemo(() => {
    const ps = WORDS.map((w) => ({ w: w.w, g: groupOf(w.v), x: 60 + w.v[ax] * (VW - 180), y: VH - 70 - w.v[ay] * (VH - 150) }))
    const buckets = new Map<string, typeof ps>()
    for (const p of ps) {
      const key = `${Math.round(p.x / 70)}:${Math.round(p.y / 50)}`
      buckets.set(key, [...(buckets.get(key) ?? []), p])
    }
    for (const group of buckets.values()) {
      const cy = group.reduce((t, p) => t + p.y, 0) / group.length
      const half = ((group.length - 1) / 2) * 21
      const mid = Math.min(VH - 44 - half, Math.max(44 + half, cy))
      group.forEach((p, k) => (p.y = mid - half + k * 21))
    }
    return ps
  }, [ax, ay])
  const near = sel ? nearest(vec(sel), [sel], 3) : []
  const p = PUZZLES[pi]
  const right = analogy(p.a, p.b, p.c)

  const choose = (o: string) => {
    if (answer) return
    setAnswer(o)
    if (o === right && !solved.current.has(pi)) {
      solved.current.add(pi)
      setScore(solved.current.size)
      if (solved.current.size >= 3) mission('analogy')
    }
  }

  const changed = DIMS.map((d, i) => ({ d, diff: Math.round((vec(p.a)[i] - vec(p.b)[i]) * 10) / 10 })).filter((x) => x.diff !== 0)

  return (
    <div>
      <div className="row tabs">
        <label>
          Į šoną: {' '}
          <select
            value={ax}
            onChange={(e) => {
              setAx(+e.target.value)
              mission('axes')
            }}
          >
            {DIMS.map((d, i) => (
              <option key={d} value={i}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label>
          Į viršų: {' '}
          <select
            value={ay}
            onChange={(e) => {
              setAy(+e.target.value)
              mission('axes')
            }}
          >
            {DIMS.map((d, i) => (
              <option key={d} value={i}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <span className="chips" style={{ marginLeft: 'auto' }}>
          {GROUP_NAMES.map((g, i) => (
            <span key={g} className="chip" style={{ borderColor: GROUP_COLORS[i] }}>
              {g}
            </span>
          ))}
        </span>
      </div>

      <div className="board">
        <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label="Žodžių žemėlapis">
          <rect width={VW} height={VH} fill="#fbfaff" />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} stroke="#e4e0f5">
              <line x1={50 + (i / 4) * (VW - 130)} x2={50 + (i / 4) * (VW - 130)} y1="20" y2={VH - 30} />
              <line y1={VH - 40 - (i / 4) * (VH - 90)} y2={VH - 40 - (i / 4) * (VH - 90)} x1="40" x2={VW - 20} />
            </g>
          ))}
          <text x={VW - 14} y={VH - 12} textAnchor="end" fontWeight="800" fontSize="14" fill="#5a5680">
            {DIMS[ax]} →
          </text>
          <text x="14" y="18" fontWeight="800" fontSize="14" fill="#5a5680">
            ↑ {DIMS[ay]}
          </text>
          {sel &&
            near.map((n) => {
              const a = pts.find((q) => q.w === sel)!
              const b = pts.find((q) => q.w === n.w)!
              return <line key={n.w} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#1a1640" strokeWidth="2.5" strokeDasharray="5 5" />
            })}
          {pts.map((q) => {
            const on = q.w === sel
            const isNear = near.some((n) => n.w === q.w)
            return (
              <g
                key={q.w}
                transform={`translate(${q.x} ${q.y})`}
                className="wpt"
                role="button"
                tabIndex={0}
                aria-label={q.w}
                onClick={() => {
                  setSel(q.w)
                  clicked.current.add(q.w)
                  if (clicked.current.size >= 3) mission('near')
                }}
                onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget as SVGGElement).dispatchEvent(new MouseEvent('click', { bubbles: true }))}
              >
                <circle r={on ? 9 : 6} fill={GROUP_COLORS[q.g]} stroke="#1a1640" strokeWidth={on || isNear ? 3 : 1.5} />
                <text x="10" y="4" fontSize={on ? 17 : 14} fontWeight={on || isNear ? 800 : 600} fill="#1a1640" paintOrder="stroke" stroke="#fbfaff" strokeWidth="4">
                  {q.w}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <p className="hint">
        {sel ? (
          <>
            Žodžiui „{sel}“ artimiausi: <b>{near.map((n) => n.w).join(', ')}</b>. Artumas skaičiuojamas pagal visus {DIMS.length} skaičius, ne tik pagal dvi ašis, kurias matai.
          </>
        ) : (
          'Paspausk žodį.'
        )}
      </p>

      <div className="two-col" style={{ marginTop: 16 }}>
        <div className="panel">
          <h3>Žodžių galvosūkis</h3>
          <p className="say">
            {p.a} − {p.b} + {p.c} = ?
          </p>
          <div className="word-options">
            {p.options.map((o) => (
              <button key={o} className={`btn${answer ? (o === right ? ' why-right' : o === answer ? ' why-wrong' : '') : ''}`} onClick={() => choose(o)}>
                {o}
              </button>
            ))}
          </div>
          {answer && (
            <p style={{ marginTop: 10 }}>
              {answer === right ? 'Teisingai! ' : 'Ne visai. '}DI suskaičiavo: <b>{right}</b>.
            </p>
          )}
          <div className="row" style={{ marginTop: 10 }}>
            <button
              className="btn"
              onClick={() => {
                setPi((pi + 1) % PUZZLES.length)
                setAnswer(null)
              }}
            >
              Kitas galvosūkis
            </button>
            <span className="hint">Išspręsta: {score} iš {PUZZLES.length}</span>
          </div>
        </div>
        <div className="panel">
          <h3>Kodėl tai veikia?</h3>
          <p>Kiekvienas žodis DI galvoje yra skaičių sąrašas. Kai iš „{p.a}“ atimi „{p.b}“, lieka tik tai, kuo jie skiriasi:</p>
          <ul className="ticks">
            {changed.map((c) => (
              <li key={c.d}>
                <b>{c.d}</b>: {c.diff > 0 ? '+' : ''}
                {c.diff}
              </li>
            ))}
          </ul>
          <p className="hint">Tą skirtumą pridėjus prie „{p.c}“, gaunamas naujas taškas, o DI suranda arčiausiai jo esantį žodį.</p>
        </div>
      </div>
    </div>
  )
}
