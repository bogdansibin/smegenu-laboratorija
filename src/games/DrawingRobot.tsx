import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { GameProps } from './registry'
import { neuronProbability, trainNeuron, type Example, type Neuron } from '../lib/ml/logistic'
import { makeRng } from '../lib/ml/rng'

const N = 14
const SIZE = 280
const DEFAULT_A = 'Apskritimas'
const DEFAULT_B = 'Kryžius'

type Ex = Example & { user: boolean; img: string }

export default function DrawingRobot({ mission }: GameProps) {
  const padRef = useRef<HTMLCanvasElement>(null)
  const heatRef = useRef<HTMLCanvasElement>(null)
  const small = useRef<HTMLCanvasElement>()
  const drawing = useRef(false)
  const [examples, setExamples] = useState<Ex[]>([])
  const [neuron, setNeuron] = useState<Neuron | null>(null)
  const [nameA, setNameA] = useState(DEFAULT_A)
  const [nameB, setNameB] = useState(DEFAULT_B)
  const [renamedAt, setRenamedAt] = useState<number | null>(null)
  const [title, setTitle] = useState('Nupiešk ką nors ir spausk „Spėk“')
  const [p, setP] = useState<number | null>(null)

  const a = nameA.trim() || 'Daiktas A'
  const b = nameB.trim() || 'Daiktas B'

  const ctx = () => padRef.current!.getContext('2d')!

  const vec = (): number[] => {
    const s = small.current!
    const sx = s.getContext('2d', { willReadFrequently: true })!
    sx.clearRect(0, 0, N, N)
    sx.drawImage(padRef.current!, 0, 0, N, N)
    const d = sx.getImageData(0, 0, N, N).data
    return Array.from({ length: N * N }, (_, i) => d[i * 4 + 3] / 255)
  }
  const thumb = (v: number[]) => {
    const c = document.createElement('canvas')
    c.width = c.height = N
    const g = c.getContext('2d')!
    const im = g.createImageData(N, N)
    v.forEach((x, i) => {
      im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = Math.round(255 - x * 229)
      im.data[i * 4 + 3] = 255
    })
    g.putImageData(im, 0, 0)
    return c.toDataURL()
  }
  const clear = () => ctx().clearRect(0, 0, SIZE, SIZE)

  // Starter examples, drawn by the page itself.
  useEffect(() => {
    small.current = document.createElement('canvas')
    small.current.width = small.current.height = N
    const g = ctx()
    g.lineCap = g.lineJoin = 'round'
    g.strokeStyle = '#1a1640'
    g.lineWidth = 20
    const rand = makeRng(5)
    const j = (s: number) => (rand() - 0.5) * s
    const start: Ex[] = []
    for (let k = 0; k < 8; k++) {
      clear()
      g.beginPath()
      const cx = 140 + j(50)
      const cy = 140 + j(50)
      if (k % 2 === 0) {
        const r = 70 + j(30)
        g.ellipse(cx, cy, r, r * (0.8 + rand() * 0.4), j(1), 0, 6.283)
      } else {
        const r = 75 + j(30)
        g.moveTo(cx - r, cy - r + j(20)); g.lineTo(cx + r, cy + r + j(20))
        g.moveTo(cx + r, cy - r + j(20)); g.lineTo(cx - r, cy + r + j(20))
      }
      g.stroke()
      const v = vec()
      start.push({ v, y: k % 2 === 0 ? 1 : 0, user: false, img: thumb(v) })
    }
    clear()
    setExamples(start)
    setNeuron(trainNeuron(start, N * N))
  }, [])

  useEffect(() => {
    const h = heatRef.current
    if (!h || !neuron) return
    const g = h.getContext('2d')!
    const m = Math.max(0.01, ...neuron.w.map(Math.abs))
    const im = g.createImageData(N, N)
    neuron.w.forEach((w, i) => {
      const t = Math.min(1, Math.abs(w) / m)
      const c = w > 0 ? [255, 77, 61] : [43, 76, 255]
      for (let k = 0; k < 3; k++) im.data[i * 4 + k] = Math.round(255 + (c[k] - 255) * t)
      im.data[i * 4 + 3] = 255
    })
    g.putImageData(im, 0, 0)
  }, [neuron])

  const guess = () => {
    const v = vec()
    if (v.every((x) => x < 0.05)) return setTitle('Pirmiausia ką nors nupiešk!')
    if (!neuron) return
    const prob = neuronProbability(neuron, v)
    setP(prob)
    const name = prob > 0.5 ? a : b
    setTitle(Math.abs(prob - 0.5) < 0.15 ? `Hmm, sunku pasakyti. Gal tai ${name}?` : `Manau, tai ${name}!`)
    const sure = Math.max(prob, 1 - prob)
    if (sure >= 0.85) mission('sure')
    if (renamedAt !== null && sure >= 0.7) {
      const after = examples.slice(renamedAt)
      if (after.some((e) => e.y === 1) && after.some((e) => e.y === 0)) mission('rename')
    }
  }

  const add = (y: 0 | 1) => {
    const v = vec()
    if (v.every((x) => x < 0.05)) return setTitle('Pirmiausia ką nors nupiešk!')
    const next = [...examples, { v, y, user: true, img: thumb(v) }]
    setExamples(next)
    setNeuron(trainNeuron(next, N * N))
    clear()
    setP(null)
    setTitle(`Supratau! Pavyzdžių iš viso: ${next.length}. Nupiešk dar vieną.`)
    if (next.filter((e) => e.user).length >= 3) mission('teach3')
  }

  const rename = (setter: (s: string) => void, value: string) => {
    setter(value)
    if (renamedAt === null) setRenamedAt(examples.length)
  }

  const forget = () => {
    setExamples([])
    setNeuron(trainNeuron([], N * N))
    setP(null)
    setRenamedAt(nameA !== DEFAULT_A || nameB !== DEFAULT_B ? 0 : null)
    setTitle('Viską pamiršau. Mokyk mane iš naujo!')
  }

  const pos = (e: PointerEvent) => {
    const r = padRef.current!.getBoundingClientRect()
    return [((e.clientX - r.left) * SIZE) / r.width, ((e.clientY - r.top) * SIZE) / r.height] as const
  }

  const pct = p === null ? 50 : Math.round(p * 100)

  return (
    <div className="two-col">
      <div>
        <div className="board" style={{ aspectRatio: '1 / 1', maxWidth: 380 }}>
          <canvas
            ref={padRef}
            width={SIZE}
            height={SIZE}
            style={{ touchAction: 'none', cursor: 'crosshair' }}
            aria-label="Piešimo lenta"
            onPointerDown={(e) => {
              drawing.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              const [x, y] = pos(e)
              const g = ctx()
              g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.1, y); g.stroke()
            }}
            onPointerMove={(e) => {
              if (!drawing.current) return
              const [x, y] = pos(e)
              ctx().lineTo(x, y)
              ctx().stroke()
            }}
            onPointerUp={() => {
              if (!drawing.current) return
              drawing.current = false
              guess()
            }}
            onPointerCancel={() => (drawing.current = false)}
          />
        </div>
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn" style={{ borderColor: '#ff4d3d' }} onClick={() => add(1)}>Tai {a}</button>
          <button className="btn" style={{ borderColor: '#2b4cff' }} onClick={() => add(0)}>Tai {b}</button>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <button className="btn btn-go" onClick={guess}>Spėk!</button>
          <button className="btn" onClick={clear}>Išvalyti piešinį</button>
          <button className="btn" onClick={forget}>Pamiršti viską</button>
        </div>
        <div className="two-col" style={{ marginTop: 14, gap: 10 }}>
          <label>
            <span className="hint">Pirma figūra</span>
            <input type="text" value={nameA} maxLength={16} onChange={(e) => rename(setNameA, e.target.value)} />
          </label>
          <label>
            <span className="hint">Antra figūra</span>
            <input type="text" value={nameB} maxLength={16} onChange={(e) => rename(setNameB, e.target.value)} />
          </label>
        </div>
      </div>

      <div className="panel">
        <p className="say" aria-live="polite">{title}</p>
        <div className="meter" aria-hidden="true">
          <i style={{ width: `${pct}%`, background: '#ff4d3d' }} />
          <i style={{ width: `${100 - pct}%`, background: '#2b4cff' }} />
        </div>
        {p !== null && (
          <p className="hint">
            {a} {pct} %, {b} {100 - pct} %. Neteisingai? Paspausk tinkamą „Tai …“ mygtuką ir išmokyk robotą.
          </p>
        )}
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginTop: 14 }}>
          <canvas ref={heatRef} width={N} height={N} className="heat" aria-label="Kur žiūri robotas" />
          <p style={{ margin: 0, fontSize: 16 }}>
            Čia matai, kur žiūri robotas. <b style={{ color: '#ff4d3d' }}>Raudoni</b> kvadratėliai balsuoja už „{a}“, <b style={{ color: '#2b4cff' }}>mėlyni</b> – už „{b}“.
          </p>
        </div>
        <h3 style={{ marginTop: 16, fontSize: 19 }}>Pavyzdžiai, kuriuos jis matė ({examples.length})</h3>
        <div className="thumbs">
          {examples.map((e, i) => (
            <img key={i} src={e.img} alt={e.y ? a : b} className={e.y ? 'a' : 'b'} />
          ))}
        </div>
        <p className="hint">Pirmus 8 nupiešė Robis. Pridėk savo!</p>
      </div>
    </div>
  )
}
