import { useEffect, useMemo, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { FILTERS, convolve, findsVerticalEdges, patchAt, type Kernel } from '../lib/ml/conv'

const N = 32

function preset(kind: string): Float32Array {
  const img = new Float32Array(N * N)
  const set = (x: number, y: number) => x >= 0 && y >= 0 && x < N && y < N && (img[y * N + x] = 1)
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (kind === 'namas' && ((x >= 8 && x <= 23 && y >= 15 && y <= 27) || (y >= 5 && y < 15 && Math.abs(x - 15.5) <= y - 4))) set(x, y)
      if (kind === 'namas' && x >= 13 && x <= 17 && y >= 20 && y <= 27) img[y * N + x] = 0
      if (kind === 'sypsena') {
        const d = Math.hypot(x - 15.5, y - 15.5)
        if (d > 11 && d < 14) set(x, y)
        if (Math.hypot(x - 11, y - 12) < 2 || Math.hypot(x - 20, y - 12) < 2) set(x, y)
        if (y > 17 && y < 21 && Math.abs(Math.hypot(x - 15.5, y - 13) - 7) < 1.2) set(x, y)
      }
      if (kind === 'langas' && ((x >= 6 && x <= 25 && (y === 6 || y === 7 || y === 24 || y === 25 || y === 15 || y === 16)) || (y >= 6 && y <= 25 && (x === 6 || x === 7 || x === 24 || x === 25 || x === 15 || x === 16)))) set(x, y)
    }
  return img
}

const PRESETS = [
  { id: 'namas', name: 'Namas' },
  { id: 'sypsena', name: 'Šypsena' },
  { id: 'langas', name: 'Langas' },
]

function paint(canvas: HTMLCanvasElement | null, data: ArrayLike<number>, signed: boolean) {
  const ctx = canvas?.getContext('2d')
  if (!ctx) return
  const img = ctx.createImageData(N, N)
  let max = 0.001
  if (signed) for (let i = 0; i < data.length; i++) max = Math.max(max, Math.abs(data[i]))
  for (let i = 0; i < data.length; i++) {
    let r: number, g: number, b: number
    if (!signed) {
      const v = 255 - Math.round(Math.min(1, Math.max(0, data[i])) * 229)
      r = v
      g = v
      b = Math.min(255, v + 14)
    } else {
      const t = Math.min(1, Math.abs(data[i]) / max)
      // light ground; orange for positive answers, blue for negative ones
      const [cr, cg, cb] = data[i] >= 0 ? [255, 138, 61] : [43, 76, 255]
      r = Math.round(250 + (cr - 250) * t)
      g = Math.round(248 + (cg - 248) * t)
      b = Math.round(255 + (cb - 255) * t)
    }
    img.data.set([r, g, b, 255], i * 4)
  }
  ctx.putImageData(img, 0, 0)
}

export default function VisionFilters({ mission }: GameProps) {
  const [img, setImg] = useState(() => preset('namas'))
  const [kernel, setKernel] = useState<Kernel>(FILTERS[0].k)
  const [filterId, setFilterId] = useState<string | null>('vert')
  const [probe, setProbe] = useState({ x: 8, y: 20 })
  const used = useRef(new Set<string>(['vert']))
  const drawn = useRef(0)
  const inRef = useRef<HTMLCanvasElement>(null)
  const outRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef<0 | 1 | null>(null)

  const out = useMemo(() => convolve(img, N, N, kernel), [img, kernel])
  useEffect(() => paint(inRef.current, img, false), [img])
  useEffect(() => paint(outRef.current, out, true), [out])

  useEffect(() => {
    if (filterId === null && findsVerticalEdges(kernel)) mission('own')
  }, [kernel, filterId, mission])

  const pick = (id: string) => {
    const f = FILTERS.find((x) => x.id === id)!
    setKernel(f.k)
    setFilterId(id)
    used.current.add(id)
    if (used.current.size >= 3) mission('filters3')
  }

  const bump = (i: number, d: number) => {
    setKernel((k) => k.map((v, j) => (j === i ? Math.max(-9, Math.min(9, v + d)) : v)))
    setFilterId(null)
  }

  const cellAt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: Math.floor(((e.clientX - r.left) / r.width) * N), y: Math.floor(((e.clientY - r.top) / r.height) * N) }
  }

  const drawAt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (drawing.current === null) return
    const { x, y } = cellAt(e)
    const v = drawing.current
    setImg((prev) => {
      const next = new Float32Array(prev)
      let changed = 0
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const xx = x + dx
        const yy = y + dy
        if (xx < N && yy < N && next[yy * N + xx] !== v) {
          next[yy * N + xx] = v
          changed++
        }
      }
      drawn.current += changed
      if (drawn.current >= 40) mission('draw')
      return changed ? next : prev
    })
  }

  const patch = patchAt(img, N, N, probe.x, probe.y)
  const sumK = kernel.reduce((a, b) => a + b, 0)
  const raw = patch.reduce((s, p, i) => s + p * kernel[i], 0)
  const current = FILTERS.find((f) => f.id === filterId)

  return (
    <div>
      <div className="vision">
        <figure className="pic">
          <canvas
            ref={inRef}
            width={N}
            height={N}
            className="px board-canvas"
            aria-label="Paveikslėlis, kurį gali piešti"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              const { x, y } = cellAt(e)
              drawing.current = img[y * N + x] > 0.5 ? 0 : 1
              drawAt(e)
            }}
            onPointerMove={drawAt}
            onPointerUp={() => (drawing.current = null)}
          />
          <figcaption>Ką mato kamera (piešk arba trink pirštu)</figcaption>
        </figure>
        <div className="vision-arrow" aria-hidden="true">
          <KernelMini k={kernel} />
        </div>
        <figure className="pic">
          <canvas
            ref={outRef}
            width={N}
            height={N}
            className="px board-canvas probe-able"
            aria-label="Ką randa filtras"
            onPointerDown={(e) => setProbe(cellAt(e))}
            onPointerMove={(e) => e.buttons && setProbe(cellAt(e))}
          />
          <span className="probe" style={{ left: `${((probe.x + 0.5) / N) * 100}%`, top: `${((probe.y + 0.5) / N) * 100}%` }} aria-hidden="true" />
          <figcaption>Ką randa filtras: oranžinė ir mėlyna – stiprus atsakas</figcaption>
        </figure>
      </div>

      <div className="row" style={{ marginTop: 14 }}>
        <span className="hint">Paveikslėlis:</span>
        {PRESETS.map((p) => (
          <button key={p.id} className="btn btn-small" onClick={() => setImg(preset(p.id))}>
            {p.name}
          </button>
        ))}
        <button className="btn btn-small" onClick={() => setImg(new Float32Array(N * N))}>
          Tuščias lapas
        </button>
      </div>

      <div className="two-col" style={{ marginTop: 20 }}>
        <div className="panel">
          <h3>Filtrai</h3>
          <div className="chips" role="group" aria-label="Filtrai">
            {FILTERS.map((f) => (
              <button key={f.id} className={`btn btn-small${filterId === f.id ? ' on' : ''}`} aria-pressed={filterId === f.id} onClick={() => pick(f.id)}>
                {f.name}
              </button>
            ))}
          </div>
          <p className="hint" style={{ marginTop: 10 }}>
            {current ? current.text : findsVerticalEdges(kernel) ? 'Tavo filtras randa stačias linijas!' : 'Tavo paties filtras. Keisk skaičius ir žiūrėk, ką jis randa.'}
          </p>
          <h3 style={{ marginTop: 12 }}>Filtro skaičiai</h3>
          <div className="kernel" role="group" aria-label="Filtro skaičiai 3 × 3">
            {kernel.map((v, i) => (
              <div key={i} className={`kcell ${v > 0 ? 'kpos' : v < 0 ? 'kneg' : ''}`}>
                <button aria-label={`Didinti ${i + 1}-ą skaičių`} onClick={() => bump(i, 1)}>
                  +
                </button>
                <b>{v}</b>
                <button aria-label={`Mažinti ${i + 1}-ą skaičių`} onClick={() => bump(i, -1)}>
                  −
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3>Kaip skaičiuoja vienas taškas</h3>
          <p className="hint">Paspausk dešinįjį paveikslėlį. Filtras uždedamas ant 3 × 3 taškų ir kiekvienas taškas padauginamas iš filtro skaičiaus.</p>
          <div className="calc">
            {patch.map((p, i) => (
              <span key={i} className={`calc-cell${p > 0.5 ? ' ink' : ''}`}>
                {p > 0.5 ? 1 : 0}
                <small>×{kernel[i]}</small>
              </span>
            ))}
          </div>
          <p className="say">
            Suma: {Math.round(raw * 10) / 10}
            {sumK > 1 && <small className="hint"> ÷ {sumK} = {Math.round((raw / sumK) * 10) / 10}</small>}
          </p>
          <p className="hint">{Math.abs(raw) < 0.01 ? 'Nulis: čia filtras nieko neranda.' : raw > 0 ? 'Teigiamas skaičius: taškas nusidažo oranžiškai.' : 'Neigiamas skaičius: taškas nusidažo mėlynai.'}</p>
        </div>
      </div>
    </div>
  )
}

function KernelMini({ k }: { k: Kernel }) {
  return (
    <svg viewBox="0 0 60 60" width="64" height="64">
      {k.map((v, i) => (
        <rect key={i} x={(i % 3) * 20 + 1} y={Math.floor(i / 3) * 20 + 1} width="18" height="18" rx="3" fill={v > 0 ? '#ff8a3d' : v < 0 ? '#2b4cff' : '#fff'} stroke="#1a1640" strokeWidth="2" />
      ))}
    </svg>
  )
}
