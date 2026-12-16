import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { createNet, predict, trainStep, type Net } from '../lib/ml/nn'
import { gauss, makeRng, shuffle } from '../lib/ml/rng'

type Point = [x: number, y: number, label: 0 | 1]
type Preset = 'easy' | 'ring' | 'check'

const rand = makeRng(7)
const SIZES = [2, 6, 6, 1]

const PRESETS: Record<Preset, () => Point[]> = {
  easy: () => Array.from({ length: 14 }, () => [[-0.5 + gauss(rand) * 0.18, 0.4 + gauss(rand) * 0.18, 1], [0.5 + gauss(rand) * 0.18, -0.4 + gauss(rand) * 0.18, 0]] as Point[]).flat(),
  ring: () =>
    Array.from({ length: 16 }, () => {
      const t = rand() * 6.283
      const r = rand() * 0.3
      const r2 = 0.62 + rand() * 0.25
      return [[Math.cos(t) * r, Math.sin(t) * r, 1], [Math.cos(t + 1) * r2, Math.sin(t + 1) * r2, 0]] as Point[]
    }).flat(),
  check: () => {
    const out: Point[] = []
    while (out.length < 36) {
      const x = (rand() * 2 - 1) * 0.85
      const y = (rand() * 2 - 1) * 0.85
      if (Math.abs(x) > 0.08 && Math.abs(y) > 0.08) out.push([x, y, x * y > 0 ? 1 : 0])
    }
    return out
  },
}

const G = 48

export default function FruitSorter({ mission }: GameProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const netRef = useRef<SVGSVGElement>(null)
  const rightRef = useRef<HTMLElement>(null)
  const roundsRef = useRef<HTMLElement>(null)
  const sim = useRef({ net: createNet(SIZES, rand) as Net, points: PRESETS.ring() as Point[], rounds: 0, preset: null as Preset | null, added: 0, running: true })
  const [pick, setPick] = useState<0 | 1>(1)
  const [running, setRunning] = useState(true)
  const missionRef = useRef(mission)
  missionRef.current = mission

  useEffect(() => {
    sim.current.running = running
  }, [running])

  useEffect(() => {
    const canvas = canvasRef.current!
    const box = boxRef.current!
    const ctx = canvas.getContext('2d')!
    const off = document.createElement('canvas')
    off.width = off.height = G
    const octx = off.getContext('2d')!
    const img = octx.createImageData(G, G)
    let dpr = 1
    let frame = 0
    let raf = 0

    const apple = (x: number, y: number, r: number) => {
      ctx.lineWidth = 2.5 * dpr
      ctx.strokeStyle = '#1a1640'
      ctx.fillStyle = '#ff4d3d'
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); ctx.stroke()
      ctx.fillStyle = '#19c48a'
      ctx.beginPath(); ctx.ellipse(x + r * 0.45, y - r * 1.05, r * 0.55, r * 0.28, -0.5, 0, 6.283); ctx.fill(); ctx.stroke()
      ctx.fillStyle = 'rgba(255,255,255,.7)'
      ctx.beginPath(); ctx.arc(x - r * 0.4, y - r * 0.35, r * 0.25, 0, 6.283); ctx.fill()
    }
    const berry = (x: number, y: number, r: number) => {
      ctx.lineWidth = 2.5 * dpr
      ctx.strokeStyle = '#1a1640'
      ctx.fillStyle = '#2b4cff'
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); ctx.stroke()
      ctx.lineWidth = 2 * dpr
      ctx.beginPath()
      for (let k = 0; k < 5; k++) {
        const t = k * 1.2566 - 1.57
        ctx.moveTo(x, y - r * 0.1)
        ctx.lineTo(x + Math.cos(t) * r * 0.42, y - r * 0.1 + Math.sin(t) * r * 0.42)
      }
      ctx.stroke()
    }

    const paint = () => {
      const { net, points, rounds, preset, added } = sim.current
      const w = canvas.width
      const h = canvas.height
      for (let j = 0; j < G; j++)
        for (let i = 0; i < G; i++) {
          const p = predict(net, [((i + 0.5) / G) * 2 - 1, 1 - ((j + 0.5) / G) * 2])
          const c = Math.min(1, Math.abs(p - 0.5) * 2.4) * 0.42
          const k = (j * G + i) * 4
          const target = p > 0.5 ? [255, 77, 61] : [43, 76, 255]
          for (let ch = 0; ch < 3; ch++) img.data[k + ch] = 255 + (target[ch] - 255) * c
          img.data[k + 3] = 255
        }
      octx.putImageData(img, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(off, 0, 0, w, h)
      const r = Math.max(7 * dpr, w / 50)
      let right = 0
      for (const [x, y, c] of points) {
        const X = ((x + 1) / 2) * w
        const Y = ((1 - y) / 2) * h
        const ok = predict(net, [x, y]) > 0.5 === (c === 1)
        if (ok) right++
        else {
          ctx.strokeStyle = '#fff'
          ctx.lineWidth = 3 * dpr
          ctx.beginPath(); ctx.arc(X, Y, r * 1.7, 0, 6.283); ctx.stroke()
        }
        if (c) apple(X, Y, r)
        else berry(X, Y, r)
      }
      if (rightRef.current) rightRef.current.textContent = `${right} iš ${points.length}`
      if (roundsRef.current) roundsRef.current.textContent = rounds.toLocaleString('lt-LT')
      if (!points.length) {
        ctx.fillStyle = '#1a1640'
        ctx.font = `800 ${18 * dpr}px Lexend, sans-serif`
        ctx.textAlign = 'center'
        ctx.fillText('Spausk čia ir dėk vaisius', w / 2, h / 2)
      }
      if (points.length && right === points.length && rounds > 20) {
        if (added >= 10) missionRef.current('sort10')
        if (preset === 'ring') missionRef.current('ring')
        if (preset === 'check') missionRef.current('check')
      }
    }

    const drawNet = () => {
      const svg = netRef.current
      if (!svg) return
      const { net } = sim.current
      const xs = [30, 120, 210, 295]
      const pos = SIZES.map((n, l) => Array.from({ length: n }, (_, i) => [xs[l], 85 + (i - (n - 1) / 2) * 26]))
      let s = ''
      net.W.forEach((layer, l) =>
        layer.forEach((row, j) =>
          row.forEach((w, i) => {
            const [x1, y1] = pos[l][i]
            const [x2, y2] = pos[l + 1][j]
            s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${w > 0 ? '#ff4d3d' : '#2b4cff'}" stroke-width="${Math.min(6, 0.4 + Math.abs(w) * 1.3).toFixed(2)}" opacity=".75"/>`
          }),
        ),
      )
      pos.forEach((L, l) => L.forEach(([x, y]) => (s += `<circle cx="${x}" cy="${y}" r="${l === 0 || l === 3 ? 11 : 9}" fill="${l === 3 ? '#ffcc1a' : '#fff'}" stroke="#1a1640" stroke-width="3"/>`)))
      svg.innerHTML = s
    }

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = box.clientWidth * dpr
      canvas.height = box.clientHeight * dpr
      paint()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(box)

    const loop = () => {
      const s = sim.current
      if (s.running && s.points.length) {
        for (let e = 0; e < 6; e++) {
          for (const p of shuffle(s.points, rand)) trainStep(s.net, [p[0], p[1]], p[2], 0.03)
          s.rounds++
        }
        paint()
        if (++frame % 8 === 0) drawNet()
      }
      raf = requestAnimationFrame(loop)
    }
    drawNet()
    raf = requestAnimationFrame(loop)

    const onClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      sim.current.points.push([((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2, pickRef.current])
      sim.current.preset = null
      sim.current.added++
      paint()
    }
    canvas.addEventListener('click', onClick)
    redraw.current = () => {
      drawNet()
      paint()
    }
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      canvas.removeEventListener('click', onClick)
    }
  }, [])

  const pickRef = useRef(pick)
  pickRef.current = pick
  const redraw = useRef(() => {})

  const newBrain = () => {
    sim.current.net = createNet(SIZES, rand)
    sim.current.rounds = 0
  }
  const load = (p: Preset) => {
    sim.current.points = PRESETS[p]()
    sim.current.preset = p
    sim.current.added = 0
    newBrain()
    setRunning(true)
    redraw.current()
  }

  return (
    <div className="two-col fruit">
      <div>
        <div className="board" ref={boxRef} style={{ aspectRatio: '1 / 1', cursor: 'crosshair' }}>
          <canvas ref={canvasRef} aria-label="Vaisių lenta: spausk, kad padėtum vaisių" />
        </div>
        <div className="stat-row" style={{ marginTop: 16 }}>
          <div className="stat">
            <b ref={rightRef}>0</b>
            <span>surūšiuota teisingai</span>
          </div>
          <div className="stat">
            <b ref={roundsRef}>0</b>
            <span>treniruočių ratų</span>
          </div>
        </div>
      </div>
      <div className="controls" style={{ marginTop: 0 }}>
        <div>
          <h3>1. Pasirink vaisių ir spausk lentą</h3>
          <div className="row">
            <button className={`btn${pick === 1 ? ' on' : ''}`} onClick={() => setPick(1)} aria-pressed={pick === 1}>
              Obuoliai
            </button>
            <button className={`btn${pick === 0 ? ' on' : ''}`} onClick={() => setPick(0)} aria-pressed={pick === 0}>
              Mėlynės
            </button>
          </div>
        </div>
        <div>
          <h3>2. Leisk jam mokytis</h3>
          <div className="row">
            <button className="btn btn-go" onClick={() => setRunning(!running)}>
              {running ? 'Sustabdyti' : 'Mokytis'}
            </button>
            <button className="btn" onClick={() => { newBrain(); redraw.current() }}>
              Naujos smegenys
            </button>
            <button className="btn" onClick={() => { sim.current.points.pop(); sim.current.preset = null; sim.current.added = Math.max(0, sim.current.added - 1); redraw.current() }}>
              Atšaukti
            </button>
            <button className="btn" onClick={() => { sim.current.points = []; sim.current.preset = null; sim.current.added = 0; newBrain(); redraw.current() }}>
              Išvalyti
            </button>
          </div>
        </div>
        <div>
          <h3>Galvosūkiai</h3>
          <div className="row">
            <button className="btn" onClick={() => load('easy')}>Dvi krūvos</button>
            <button className="btn" onClick={() => load('ring')}>Žiedas</button>
            <button className="btn" onClick={() => load('check')}>Šachmatų lenta</button>
          </div>
        </div>
        <div className="panel">
          <svg ref={netRef} viewBox="0 0 320 170" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Neuroninio tinklo jungtys" />
          <p className="hint">
            Tai tinklo smegenys: 2 įėjimai, du sluoksniai po 6 neuronus ir 1 atsakymas. Storos linijos – stiprios jungtys. Raudonos stumia link obuolio, mėlynos – link
            mėlynės.
          </p>
        </div>
      </div>
    </div>
  )
}
