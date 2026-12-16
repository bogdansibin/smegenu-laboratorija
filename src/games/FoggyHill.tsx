import { useEffect, useMemo, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { LANDSCAPES, lowest, slope, step } from '../lib/ml/descent'

const VW = 640
const VH = 320
const PAD = 24

export default function FoggyHill({ mission }: GameProps) {
  const [li, setLi] = useState(0)
  const land = LANDSCAPES[li]
  const [x, setX] = useState(0.08)
  const [trail, setTrail] = useState<number[]>([0.08])
  const [rateV, setRateV] = useState(12)
  const [fog, setFog] = useState(true)
  const [running, setRunning] = useState(false)
  const rate = rateV / 200
  const target = useMemo(() => lowest(land.f), [land])

  const [lo, hi] = useMemo(() => {
    let a = Infinity
    let b = -Infinity
    for (let i = 0; i <= 200; i++) {
      const v = land.f(i / 200)
      a = Math.min(a, v)
      b = Math.max(b, v)
    }
    return [a, b]
  }, [land])
  const sx = (v: number) => PAD + v * (VW - 2 * PAD)
  const sy = (v: number) => PAD + 20 + (1 - (v - lo) / (hi - lo || 1)) * (VH - 2 * PAD - 40)
  const curve = useMemo(
    () => Array.from({ length: 201 }, (_, i) => `${i ? 'L' : 'M'}${sx(i / 200).toFixed(1)} ${sy(land.f(i / 200)).toFixed(1)}`).join(''),
    [land, lo, hi],
  )

  const reset = (start: number) => {
    setX(start)
    setTrail([start])
    setRunning(false)
  }

  const xRef = useRef(x)
  const trailRef = useRef(trail)
  xRef.current = x
  trailRef.current = trail

  const doStep = () => {
    const cur = xRef.current
    const s0 = slope(land.f, cur)
    const nx = step(land.f, cur, rate)
    const s1 = slope(land.f, nx)
    const next = [...trailRef.current, nx]
    xRef.current = nx
    trailRef.current = next
    setX(nx)
    setTrail(next)
    if (land.id === 'dubuo' && Math.abs(nx - target) < 0.03 && next.length <= 21) mission('reach')
    if (land.id === 'duobes' && Math.abs(nx - target) < 0.03) mission('deep')
    if ((Math.sign(s0) !== Math.sign(s1) && Math.abs(s1) > Math.abs(s0) * 1.05) || ((nx === 0 || nx === 1) && Math.abs(nx - cur) > 0.05)) mission('jump')
  }

  const timer = useRef<number>()
  const left = useRef(0)
  useEffect(() => {
    if (!running) return
    left.current = 20
    timer.current = window.setInterval(() => {
      doStep()
      if (--left.current <= 0) setRunning(false)
    }, 160)
    return () => window.clearInterval(timer.current)
  }, [running, rate, li])

  const s = slope(land.f, x)
  const steps = trail.length - 1
  const near = Math.abs(x - target) < 0.03
  const flat = Math.abs(s) < 0.02

  return (
    <div>
      <div className="row tabs" role="group" aria-label="Kalnas">
        {LANDSCAPES.map((l, i) => (
          <button
            key={l.id}
            className={`btn${i === li ? ' on' : ''}`}
            aria-pressed={i === li}
            onClick={() => {
              setLi(i)
              reset(0.08)
            }}
          >
            {l.name}
          </button>
        ))}
        <label className="row" style={{ marginLeft: 'auto' }}>
          <input type="checkbox" checked={!fog} onChange={(e) => setFog(!e.target.checked)} /> Nuimti rūką
        </label>
      </div>

      <div className="board hill">
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          role="img"
          aria-label={`Kalno profilis. Robis yra ${Math.round(x * 100)} % nuo kairės.`}
          onPointerDown={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            const v = Math.min(1, Math.max(0, (((e.clientX - r.left) / r.width) * VW - PAD) / (VW - 2 * PAD)))
            reset(v)
          }}
        >
          <defs>
            <clipPath id="seen">
              <rect x={sx(x - 0.07)} y="0" width={sx(0.14) - PAD} height={VH} />
            </clipPath>
            <linearGradient id="hillfill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#d9b382" />
              <stop offset="1" stopColor="#a4794a" />
            </linearGradient>
          </defs>
          <rect width={VW} height={VH} fill={fog ? '#e4e2ee' : '#eaf4ff'} />
          {fog && [[90, 90], [260, 170], [430, 80], [560, 200], [180, 250]].map(([cx, cy]) => <ellipse key={cx} cx={cx} cy={cy} rx="90" ry="26" fill="#fff" opacity="0.7" />)}
          <g clipPath={fog ? 'url(#seen)' : undefined}>
            <path d={`${curve}L${sx(1)} ${VH}L${sx(0)} ${VH}z`} fill="url(#hillfill)" />
            <path d={curve} fill="none" stroke="#1a1640" strokeWidth="4" strokeLinejoin="round" />
            {!fog && <path d={`M${sx(target)} ${sy(land.f(target)) + 8}v18`} stroke="#19c48a" strokeWidth="5" strokeLinecap="round" />}
          </g>
          {trail.slice(-12).map((t, i, a) =>
            i ? <line key={i} x1={sx(a[i - 1])} y1={sy(land.f(a[i - 1])) - 14} x2={sx(t)} y2={sy(land.f(t)) - 14} stroke="#ff4d3d" strokeWidth="2.5" strokeDasharray="4 4" /> : null,
          )}
          {trail.slice(-12).map((t, i) => (
            <circle key={i} cx={sx(t)} cy={sy(land.f(t)) - 14} r="3.5" fill="#ff4d3d" />
          ))}
          <g transform={`translate(${sx(x)} ${sy(land.f(x)) - 22})`}>
            <rect x="-13" y="-16" width="26" height="22" rx="7" fill="var(--robot, #2b4cff)" stroke="#1a1640" strokeWidth="3" />
            <circle cx="-5" cy="-5" r="3" fill="#fff" />
            <circle cx="5" cy="-5" r="3" fill="#fff" />
            <line x1="0" y1="-16" x2="0" y2="-24" stroke="#1a1640" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="-26" r="4" fill="#ffcc1a" stroke="#1a1640" strokeWidth="2" />
            {!flat && <path d={s > 0 ? 'M-16 14h-16m6-6l-6 6 6 6' : 'M16 14h16m-6-6l6 6-6 6'} stroke="#1a1640" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        </svg>
      </div>
      <p className="hint">Paspausk ant kalno, kad pastatytum Robį kitur. Rūke jis mato tik žemę po kojomis.</p>

      <div className="two-col" style={{ marginTop: 16 }}>
        <div className="panel">
          <div className="stat-row">
            <div className="stat">
              <b>{steps}</b>
              <span>žingsniai</span>
            </div>
            <div className="stat">
              <b>{(land.f(x) * 100).toFixed(0)}</b>
              <span>aukštis (klaida)</span>
            </div>
            <div className="stat">
              <b>{flat ? 'lygu' : s > 0 ? '← žemyn' : 'žemyn →'}</b>
              <span>nuolydis po kojomis</span>
            </div>
          </div>
          <label htmlFor="rate" style={{ display: 'block', marginTop: 12, fontWeight: 800 }}>
            Žingsnio dydis (mokymosi greitis): {rate.toFixed(3)}
          </label>
          <input id="rate" type="range" min="1" max="60" value={rateV} onChange={(e) => setRateV(+e.target.value)} />
          <div className="row">
            <button className="btn btn-go" onClick={doStep} disabled={running}>
              Vienas žingsnis
            </button>
            <button className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? 'Sustoti' : 'Leisti 20 žingsnių'}
            </button>
            <button className="btn btn-ghost" onClick={() => reset(Math.round(Math.random() * 100) / 100)}>
              Atsitiktinė vieta
            </button>
          </div>
        </div>
        <div className="panel">
          <h3>Ką daro Robis?</h3>
          <p className="say">{near ? 'Radau žemiausią vietą!' : flat ? 'Čia lygu. Ar tai tikrai žemiausia vieta?' : 'Žengiu ten, kur leidžiasi.'}</p>
          <p className="hint">
            Kiekviename žingsnyje Robis pajunta nuolydį ir žengia žemyn. Kuo statesnis šlaitas ir kuo didesnis mokymosi greitis, tuo didesnis žingsnis. Neuroniniai tinklai taip pat
            „leidžiasi“, tik ne kalnu, o savo klaidų skaičiumi.
          </p>
          {flat && !near && land.id !== 'dubuo' && <p className="hint">Robis įstrigo mažoje duobėje. Pabandyk pradėti iš kitos vietos arba žengti didesniais žingsniais.</p>}
        </div>
      </div>
    </div>
  )
}
