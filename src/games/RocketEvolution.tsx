import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { H, LIFE, TARGET, W, fitness, fly, launch, makeField, nextGeneration, randomGenome, type Field, type Flight, type Genome, type Rect } from '../lib/ml/rockets'
import { makeRng } from '../lib/ml/rng'

const POP = 40
type Course = 'atvira' | 'siena' | 'labirintas'
const COURSES: Record<Course, { name: string; walls: Rect[] }> = {
  atvira: { name: 'Atvira erdvė', walls: [] },
  siena: { name: 'Asteroidų siena', walls: [{ x: 110, y: 280, w: 180, h: 18 }] },
  labirintas: {
    name: 'Labirintas',
    walls: [
      { x: 0, y: 370, w: 250, h: 18 },
      { x: 150, y: 210, w: 250, h: 18 },
    ],
  },
}
const rand = makeRng(17)
const FIELDS = Object.fromEntries(Object.entries(COURSES).map(([k, c]) => [k, makeField(c.walls)])) as Record<Course, Field>

export default function RocketEvolution({ mission }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [course, setCourse] = useState<Course>('siena')
  const [running, setRunning] = useState(true)
  const [fast, setFast] = useState(false)
  const [mutation, setMutation] = useState(1)
  const [history, setHistory] = useState<number[]>([])
  const sim = useRef({ pop: Array.from({ length: POP }, () => randomGenome(rand)) as Genome[], flights: Array.from({ length: POP }, launch) as Flight[], step: 0, gen: 1 })
  const opts = useRef({ course, running, fast, mutation })
  opts.current = { course, running, fast, mutation }
  const missionRef = useRef(mission)
  missionRef.current = mission

  useEffect(() => {
    const canvas = canvasRef.current!
    const g = canvas.getContext('2d')!
    const stars = Array.from({ length: 60 }, () => [rand() * W, rand() * H, rand() * 1.6 + 0.4])
    let raf = 0

    const endGeneration = () => {
      const s = sim.current
      const reached = s.flights.filter((f) => f.done === 'reached').length
      if (reached > 0) missionRef.current('reach')
      if (reached >= POP / 2) missionRef.current('half')
      if (reached > 0 && opts.current.course === 'labirintas') missionRef.current('maze')
      setHistory((h) => [...h, reached].slice(-40))
      s.pop = nextGeneration(s.pop, s.flights.map(fitness), rand, opts.current.mutation / 100)
      s.flights = Array.from({ length: POP }, launch)
      s.step = 0
      s.gen++
    }

    const advance = (n: number) => {
      const s = sim.current
      const walls = COURSES[opts.current.course].walls
      const field = FIELDS[opts.current.course]
      for (let k = 0; k < n; k++) {
        s.flights.forEach((f, i) => fly(f, s.pop[i], s.step, walls, field))
        s.step++
        if (s.step >= LIFE || s.flights.every((f) => f.done !== 'flying')) endGeneration()
      }
    }

    const draw = () => {
      const s = sim.current
      g.fillStyle = '#141238'
      g.fillRect(0, 0, W, H)
      for (const [x, y, r] of stars) {
        g.fillStyle = 'rgba(255,255,255,.6)'
        g.fillRect(x, y, r, r)
      }
      g.fillStyle = '#19c48a'
      g.strokeStyle = '#fff'
      g.lineWidth = 3
      g.beginPath(); g.arc(TARGET.x, TARGET.y, TARGET.r, 0, 6.283); g.fill(); g.stroke()
      g.fillStyle = 'rgba(255,255,255,.35)'
      g.beginPath(); g.arc(TARGET.x - 6, TARGET.y - 5, 5, 0, 6.283); g.fill()
      for (const w of COURSES[opts.current.course].walls) {
        g.fillStyle = '#8f87b8'
        g.fillRect(w.x, w.y, w.w, w.h)
        g.strokeStyle = '#1a1640'
        g.strokeRect(w.x, w.y, w.w, w.h)
      }
      s.flights.forEach((f) => {
        const a = Math.atan2(f.vy, f.vx || 0.0001)
        g.save()
        g.translate(f.x, f.y)
        g.rotate(a)
        g.fillStyle = f.done === 'reached' ? '#19c48a' : f.done === 'crashed' ? 'rgba(201,195,217,.5)' : '#ffcc1a'
        g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, -5); g.lineTo(-6, 5); g.closePath(); g.fill()
        if (f.done === 'flying') {
          g.fillStyle = '#ff4d3d'
          g.fillRect(-10, -2, 4, 4)
        }
        g.restore()
      })
      g.fillStyle = '#fff'
      g.font = '800 18px Nunito, sans-serif'
      g.fillText(`${s.gen} karta`, 14, H - 14)
    }

    const loop = () => {
      const o = opts.current
      if (o.running) advance(o.fast ? 10 : 2)
      draw()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const restart = () => {
    sim.current = { pop: Array.from({ length: POP }, () => randomGenome(rand)), flights: Array.from({ length: POP }, launch), step: 0, gen: 1 }
    setHistory([])
  }
  const last = history[history.length - 1] ?? 0
  const maxH = Math.max(1, ...history)

  return (
    <div className="two-col rockets">
      <div className="board" style={{ aspectRatio: `${W} / ${H}`, maxWidth: 420, background: '#141238' }}>
        <canvas ref={canvasRef} width={W} height={H} aria-label="Raketos skrenda link žalios planetos" />
      </div>
      <div className="controls" style={{ marginTop: 0 }}>
        <div>
          <h3>Trasa</h3>
          <div className="row">
            {(Object.keys(COURSES) as Course[]).map((c) => (
              <button key={c} className={`btn${course === c ? ' on' : ''}`} aria-pressed={course === c} onClick={() => setCourse(c)}>
                {COURSES[c].name}
              </button>
            ))}
          </div>
        </div>
        <div className="row">
          <button className="btn btn-go" onClick={() => setRunning(!running)}>{running ? 'Sustabdyti' : 'Tęsti'}</button>
          <button className={`btn${fast ? ' on' : ''}`} aria-pressed={fast} onClick={() => setFast(!fast)}>{fast ? 'Greitai: įjungta' : 'Greitai'}</button>
          <button className="btn btn-ghost" onClick={restart}>Pradėti nuo pirmos kartos</button>
        </div>
        <div className="panel">
          <label htmlFor="mut">
            <h3>Mutacijos: {mutation} %</h3>
          </label>
          <input id="mut" type="range" min={0} max={8} step={0.5} value={mutation} onChange={(e) => setMutation(+e.target.value)} />
          <p className="hint">Tiek genų kiekvienoje naujoje raketoje atsitiktinai pasikeičia. Be mutacijų raketos nebesugalvoja nieko naujo, o per daug mutacijų pamiršta, ką išmoko.</p>
        </div>
        <div className="panel">
          <h3>Kiek raketų pasiekė planetą</h3>
          <div className="gen-bars" aria-label={`Paskutinėje kartoje pasiekė ${last} iš ${POP}`}>
            {history.map((n, i) => (
              <i key={i} style={{ height: `${(n / maxH) * 100}%` }} title={`${n} iš ${POP}`} />
            ))}
          </div>
          <p>
            Paskutinėje kartoje: <b>{last}</b> iš {POP}
          </p>
          <p className="hint">Kiekviena raketa turi {LIFE} „genų“: kryptis, į kurias ji pasuka. Geriausių raketų genai sumaišomi ir perduodami kitai kartai.</p>
        </div>
      </div>
    </div>
  )
}
