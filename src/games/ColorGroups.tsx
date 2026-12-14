import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { initKMeans, stepKMeans, type KMeans } from '../lib/ml/kmeans'
import { makeRng } from '../lib/ml/rng'
import { plural } from '../lib/lt'

const PW = 144
const PH = 96
type Pic = 'saule' | 'pieva' | 'akvariumas'
const PICS: { id: Pic; name: string }[] = [
  { id: 'saule', name: 'Saulėlydis' },
  { id: 'pieva', name: 'Pieva' },
  { id: 'akvariumas', name: 'Akvariumas' },
]

function paint(g: CanvasRenderingContext2D, pic: Pic) {
  const rand = makeRng(pic.length * 7)
  if (pic === 'saule') {
    const sky = g.createLinearGradient(0, 0, 0, 60)
    sky.addColorStop(0, '#3b1d6e')
    sky.addColorStop(0.55, '#ff5e62')
    sky.addColorStop(1, '#ffc75f')
    g.fillStyle = sky
    g.fillRect(0, 0, PW, 60)
    g.fillStyle = '#fff3b0'
    g.beginPath(); g.arc(72, 58, 16, 0, 6.283); g.fill()
    const sea = g.createLinearGradient(0, 60, 0, PH)
    sea.addColorStop(0, '#1d4e89')
    sea.addColorStop(1, '#0b1d3a')
    g.fillStyle = sea
    g.fillRect(0, 60, PW, PH - 60)
    g.fillStyle = '#ffb35c'
    for (let i = 0; i < 9; i++) g.fillRect(60 + rand() * 24 - (i % 3) * 4, 64 + i * 3.4, 10 + rand() * 12, 1.5)
  } else if (pic === 'pieva') {
    g.fillStyle = '#8fd3ff'
    g.fillRect(0, 0, PW, PH)
    g.fillStyle = '#fff'
    g.beginPath(); g.ellipse(36, 18, 16, 7, 0, 0, 6.283); g.ellipse(100, 26, 20, 8, 0, 0, 6.283); g.fill()
    g.fillStyle = '#4caf50'
    g.beginPath(); g.ellipse(40, 90, 90, 40, 0, 0, 6.283); g.fill()
    g.fillStyle = '#2e7d32'
    g.beginPath(); g.ellipse(120, 96, 70, 36, 0, 0, 6.283); g.fill()
    g.fillStyle = '#6d4c41'
    g.fillRect(108, 34, 6, 30)
    g.fillStyle = '#1b5e20'
    g.beginPath(); g.arc(111, 32, 15, 0, 6.283); g.fill()
    for (let i = 0; i < 40; i++) {
      g.fillStyle = ['#ff4d3d', '#ffcc1a', '#ffffff', '#ff7ab6'][i % 4]
      g.beginPath(); g.arc(rand() * PW, 66 + rand() * 30, 1.8, 0, 6.283); g.fill()
    }
  } else {
    const water = g.createLinearGradient(0, 0, 0, PH)
    water.addColorStop(0, '#5ce1e6')
    water.addColorStop(1, '#0b7285')
    g.fillStyle = water
    g.fillRect(0, 0, PW, PH)
    g.fillStyle = '#f6d58e'
    g.fillRect(0, 82, PW, 14)
    g.strokeStyle = '#2f9e44'
    g.lineWidth = 4
    for (let i = 0; i < 6; i++) {
      const x = 10 + i * 26
      g.beginPath(); g.moveTo(x, 84); g.quadraticCurveTo(x + 8, 60, x, 40 + rand() * 10); g.stroke()
    }
    for (const [x, y, c] of [[40, 30, '#ff8a3d'], [96, 50, '#ffcc1a'], [70, 70, '#ff4d3d']] as const) {
      g.fillStyle = c
      g.beginPath(); g.ellipse(x, y, 11, 7, 0, 0, 6.283); g.fill()
      g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x - 18, y - 6); g.lineTo(x - 18, y + 6); g.fill()
    }
  }
}

const hex = (c: number[]) => `rgb(${c.map((v) => Math.round(v)).join(',')})`

export default function ColorGroups({ mission }: GameProps) {
  const origRef = useRef<HTMLCanvasElement>(null)
  const outRef = useRef<HTMLCanvasElement>(null)
  const [pic, setPic] = useState<Pic>('saule')
  const [k, setK] = useState(4)
  const [km, setKm] = useState<KMeans | null>(null)
  const pixels = useRef<number[][]>([])
  const timer = useRef<number>()

  const done = km !== null && !km.moved

  useEffect(() => {
    const g = origRef.current!.getContext('2d', { willReadFrequently: true })!
    paint(g, pic)
    const d = g.getImageData(0, 0, PW, PH).data
    pixels.current = Array.from({ length: PW * PH }, (_, i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]])
    setKm(null)
  }, [pic])

  useEffect(() => setKm(null), [k])
  useEffect(() => () => window.clearInterval(timer.current), [])

  useEffect(() => {
    const g = outRef.current!.getContext('2d')!
    if (!km || km.iteration === 0) {
      g.drawImage(origRef.current!, 0, 0)
      return
    }
    const im = g.createImageData(PW, PH)
    km.assign.forEach((c, i) => {
      const col = km.centroids[c]
      im.data[i * 4] = col[0]
      im.data[i * 4 + 1] = col[1]
      im.data[i * 4 + 2] = col[2]
      im.data[i * 4 + 3] = 255
    })
    g.putImageData(im, 0, 0)
    if (!km.moved) {
      mission('done')
      if (k === 2) mission('k2')
      if (k === 8) mission('k8')
    }
  }, [km, k, mission])

  const start = () => initKMeans(pixels.current, k, makeRng(k * 13 + pic.length))
  const step = () => setKm((s) => stepKMeans(pixels.current, s && s.moved ? s : start()))
  const runAll = () => {
    window.clearInterval(timer.current)
    let s = km && km.moved ? km : start()
    timer.current = window.setInterval(() => {
      s = stepKMeans(pixels.current, s)
      setKm(s)
      if (!s.moved || s.iteration > 40) window.clearInterval(timer.current)
    }, 260)
  }

  const counts = km ? km.centroids.map((_, c) => km.assign.reduce((n, a) => n + (a === c ? 1 : 0), 0)) : []

  return (
    <div>
      <div className="row" style={{ marginBottom: 14 }}>
        {PICS.map((p) => (
          <button key={p.id} className={`btn${pic === p.id ? ' on' : ''}`} aria-pressed={pic === p.id} onClick={() => setPic(p.id)}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="two-col">
        <figure className="pic">
          <div className="board">
            <canvas ref={origRef} width={PW} height={PH} aria-label="Originalus paveikslėlis" />
          </div>
          <figcaption>Originalas: daugybė atspalvių</figcaption>
        </figure>
        <figure className="pic">
          <div className="board">
            <canvas ref={outRef} width={PW} height={PH} aria-label={`Paveikslėlis iš ${k} spalvų`} />
          </div>
          <figcaption>{km && km.iteration > 0 ? `Tik ${k} spalvos po ${plural(km.iteration, ['žingsnio', 'žingsnių', 'žingsnių'])}${done ? '. Grupės nebesikeičia' : ''}` : 'Čia atsiras rezultatas'}</figcaption>
        </figure>
      </div>
      <div className="two-col" style={{ marginTop: 18 }}>
        <div className="panel">
          <label htmlFor="k">
            <h3>Kiek spalvų grupių? {k}</h3>
          </label>
          <input id="k" type="range" min={2} max={8} value={k} onChange={(e) => setK(+e.target.value)} />
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn" onClick={step} disabled={done}>Vienas žingsnis</button>
            <button className="btn btn-go" onClick={runAll} disabled={done}>Grupuoti iki galo</button>
            <button className="btn btn-ghost" onClick={() => setKm(null)} disabled={!km}>Iš naujo</button>
          </div>
        </div>
        <div className="panel">
          <h3>Rastos spalvos</h3>
          {km ? (
            <div className="swatches">
              {km.centroids.map((c, i) => (
                <div key={i} className="swatch">
                  <i style={{ background: hex(c) }} />
                  <span>{counts[i] ? Math.round((counts[i] / (PW * PH)) * 100) : 0} %</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="hint">Spausk „Vienas žingsnis“. DI pasirinks {k} atsitiktines spalvas ir pradės jas tikslinti.</p>
          )}
          <p className="hint">Kiekviename žingsnyje kiekvienas taškelis prisijungia prie artimiausios spalvos, o spalva pasislenka į savo grupės vidurį.</p>
        </div>
      </div>
    </div>
  )
}
