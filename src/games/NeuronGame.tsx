import { useEffect, useState } from 'react'
import type { GameProps } from './registry'

type Clue = { label: string; on: boolean; w: number }

const START: Clue[] = [
  { label: 'Šviečia saulė', on: true, w: 2 },
  { label: 'Namų darbai padaryti', on: false, w: 3 },
  { label: 'Lyja', on: false, w: -4 },
  { label: 'Draugas gali ateiti', on: false, w: 1 },
]

const describe = (w: number) => (w === 0 ? 'nesvarbu' : `${Math.abs(w) >= 3 ? 'labai ' : ''}padeda sakyti ${w > 0 ? '„taip“' : '„ne“'}`)
const mood = (b: number) => (b < 0 ? 'tingokas, reikia gerų priežasčių' : b > 0 ? 'nori eiti bet kokiu atveju' : 'kol kas neturi nuomonės')

export default function NeuronGame({ mission }: GameProps) {
  const [clues, setClues] = useState(START)
  const [bias, setBias] = useState(-3)
  const sum = clues.reduce((s, c) => s + (c.on ? c.w : 0), bias)
  const fire = sum > 0
  const raining = clues[2].on

  useEffect(() => {
    if (!fire) return
    mission('yes')
    if (raining) mission('rain')
    if (bias === -6) mission('lazy')
  }, [fire, raining, bias, mission])

  const items = [...clues.filter((c) => c.on && c.w !== 0).map((c) => ({ label: c.label, n: c.w })), ...(bias !== 0 ? [{ label: 'Nuotaika', n: bias }] : [])]
  const pro = items.filter((x) => x.n > 0)
  const con = items.filter((x) => x.n < 0).map((x) => ({ ...x, n: -x.n }))
  const proN = pro.reduce((s, x) => s + x.n, 0)
  const conN = con.reduce((s, x) => s + x.n, 0)
  const why = fire
    ? `„Už“ pusėje daugiau kaladėlių (${proN} prieš ${conN}), todėl neuronas sako „taip“.`
    : proN === conN
      ? `Kaladėlių po lygiai (${proN} ir ${conN}). Kad neuronas pasakytų „taip“, „už“ pusėje jų turi būti daugiau.`
      : `„Prieš“ pusėje daugiau kaladėlių (${conN} prieš ${proN}), todėl neuronas sako „ne“.`

  const update = (i: number, patch: Partial<Clue>) => setClues((cs) => cs.map((c, k) => (k === i ? { ...c, ...patch } : c)))
  const ink = 'var(--line)'

  return (
    <div className="two-col">
      <div className="panel">
        {clues.map((c, i) => (
          <div key={c.label} className="clue">
            <button className={`btn tog${c.on ? ' on' : ''}`} aria-pressed={c.on} onClick={() => update(i, { on: !c.on })}>
              {c.on ? 'Taip' : 'Ne'}
            </button>
            <label htmlFor={`w${i}`}>{c.label}</label>
            <div className="clue-w">
              <input id={`w${i}`} type="range" min={-5} max={5} step={1} value={c.w} onChange={(e) => update(i, { w: +e.target.value })} />
              <span className="hint">
                Svoris {c.w}: {describe(c.w)}
              </span>
            </div>
          </div>
        ))}
        <div className="clue">
          <span />
          <label htmlFor="bias">Pradinė nuotaika (poslinkis)</label>
          <div className="clue-w">
            <input id="bias" type="range" min={-6} max={6} step={1} value={bias} onChange={(e) => setBias(+e.target.value)} />
            <span className="hint">
              Poslinkis {bias}: {mood(bias)}
            </span>
          </div>
        </div>
      </div>

      <div className="panel">
        <svg viewBox="0 0 420 240" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Neuronas sudeda užuominas">
          {clues.map((c, i) => {
            const y = 40 + i * 52
            const col = c.w > 0 ? '#ff4d3d' : c.w < 0 ? '#2b4cff' : '#aaa'
            return (
              <g key={i}>
                <line x1="60" y1={y} x2="270" y2="120" stroke={col} strokeWidth={1.5 + Math.abs(c.w) * 2} opacity={c.on ? 1 : 0.22} strokeLinecap="round" />
                <circle cx="48" cy={y} r="18" fill={c.on ? '#ffcc1a' : 'var(--panel)'} stroke={ink} strokeWidth="3" />
              </g>
            )
          })}
          <line x1="330" y1="120" x2="400" y2="120" stroke={fire ? '#19c48a' : '#aaa'} strokeWidth="10" strokeLinecap="round" />
          <path d="M388 106l16 14-16 14" fill="none" stroke={fire ? '#19c48a' : '#aaa'} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="285" cy="120" r="52" fill={fire ? '#19c48a' : 'var(--panel)'} stroke={ink} strokeWidth="4" />
          <circle cx="268" cy="108" r="6" fill={ink} />
          <circle cx="302" cy="108" r="6" fill={ink} />
          <path d={fire ? 'M264 132q21 18 42 0' : 'M266 140q19-12 38 0'} stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
        <p className="say" style={{ color: fire ? 'var(--mint)' : undefined }}>
          {fire ? 'Taip! Einam į parką' : 'Ne, šiandien liekam namie'}
        </p>
        <div className="scale">
          <Side title="Už parką" kind="pro" items={pro} />
          <Side title="Prieš" kind="con" items={con} />
        </div>
        <p className="verdict-why">{why}</p>
        <p className="hint">Kiekviena įjungta užuomina prideda tiek kaladėlių, koks jos svoris. Laimi pusė, kurioje kaladėlių daugiau. Keisk svorius slankikliais: tai ir yra mokymasis.</p>
      </div>
    </div>
  )
}

function Side({ title, kind, items }: { title: string; kind: 'pro' | 'con'; items: { label: string; n: number }[] }) {
  const total = items.reduce((s, x) => s + x.n, 0)
  return (
    <div className={`side side-${kind}`}>
      <div className="side-head">
        <b>{title}</b>
        <span className="side-total">{total}</span>
      </div>
      {items.length ? (
        items.map((x) => (
          <div key={x.label} className="side-item">
            <span>{x.label}</span>
            <span className="blocks" aria-label={`${x.n} kaladėlės`}>
              {Array.from({ length: x.n }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          </div>
        ))
      ) : (
        <p className="hint">Nieko</p>
      )}
    </div>
  )
}
