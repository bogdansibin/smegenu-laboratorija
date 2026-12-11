import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { bestAction, createQ, greedyPath, qValues, runEpisode, shortestSteps, type Cell, type Grid, type Pos } from '../lib/ml/qlearning'
import { makeRng } from '../lib/ml/rng'
import { plural } from '../lib/lt'

const ROWS = 7
const COLS = 7
const START: Pos = [0, 0]
type Tool = Cell

const START_GRID = (): Grid => {
  const g: Grid = Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill('empty'))
  for (const [r, c] of [[1, 1], [1, 2], [1, 3], [3, 3], [3, 4], [3, 5], [4, 1], [5, 1], [5, 4]]) g[r][c] = 'wall'
  g[2][5] = 'cat'
  g[5][2] = 'cat'
  g[6][6] = 'cheese'
  return g
}

const TOOLS: { id: Tool; label: string }[] = [
  { id: 'wall', label: 'Siena' },
  { id: 'cat', label: 'Katė' },
  { id: 'cheese', label: 'Sūris' },
  { id: 'empty', label: 'Trintukas' },
]
const ARROWS = ['↑', '→', '↓', '←']
const rand = makeRng(21)

const Mouse = () => (
  <svg viewBox="0 0 40 40" className="piece" aria-hidden="true">
    <circle cx="11" cy="11" r="8" fill="#c9c3d9" stroke="#1a1640" strokeWidth="3" />
    <circle cx="29" cy="11" r="8" fill="#c9c3d9" stroke="#1a1640" strokeWidth="3" />
    <ellipse cx="20" cy="23" rx="14" ry="13" fill="#c9c3d9" stroke="#1a1640" strokeWidth="3" />
    <circle cx="15" cy="21" r="2.4" fill="#1a1640" />
    <circle cx="25" cy="21" r="2.4" fill="#1a1640" />
    <circle cx="20" cy="28" r="2.6" fill="#ff7ab6" />
  </svg>
)
const Cheese = () => (
  <svg viewBox="0 0 40 40" className="piece" aria-hidden="true">
    <path d="M5 30L33 9l3 21z" fill="#ffcc1a" stroke="#1a1640" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="22" cy="24" r="3" fill="#e0a800" />
    <circle cx="30" cy="19" r="2" fill="#e0a800" />
  </svg>
)
const Cat = () => (
  <svg viewBox="0 0 40 40" className="piece" aria-hidden="true">
    <path d="M7 16L9 4l9 7h4l9-7 2 12v8c0 8-6 12-13 12S7 32 7 24z" fill="#ff8a3d" stroke="#1a1640" strokeWidth="3" strokeLinejoin="round" />
    <path d="M13 20l4 2M27 20l-4 2" stroke="#1a1640" strokeWidth="3" strokeLinecap="round" />
    <path d="M16 29q4-3 8 0" stroke="#1a1640" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
)

type Result = 'cheese' | 'cat' | 'lost'

export default function MouseMaze({ mission }: GameProps) {
  const [grid, setGrid] = useState<Grid>(START_GRID)
  const [tool, setTool] = useState<Tool>('cheese')
  const Q = useRef(createQ(ROWS, COLS))
  const [, setVersion] = useState(0)
  const [history, setHistory] = useState<Result[]>([])
  const [training, setTraining] = useState(0)
  const [mouse, setMouse] = useState<Pos>(START)
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState('Pelė dar nieko nežino. Spausk „Mokytis“ ir stebėk, kaip ji bando.')
  const firstWin = useRef<string | null>(null)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const cheesePos = (() => {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] === 'cheese') return `${r},${c}`
    return null
  })()
  const cats = grid.flat().filter((c) => c === 'cat').length
  const best = shortestSteps(grid, START)

  const place = (r: number, c: number) => {
    if (running || training) return
    if (r === START[0] && c === START[1]) return
    setGrid((g) => {
      const next = g.map((row) => row.map((cell) => (tool === 'cheese' && cell === 'cheese' ? 'empty' : cell)))
      next[r][c] = g[r][c] === tool ? 'empty' : tool
      return next
    })
  }

  const train = (rounds: number) => {
    if (!cheesePos) return setMessage('Pirmiausia padėk sūrį į labirintą.')
    setTraining(rounds)
    let left = rounds
    const tick = () => {
      const batch: Result[] = []
      for (let i = 0; i < 2 && left > 0; i++, left--) batch.push(runEpisode(grid, START, Q.current, rand).outcome)
      setHistory((h) => [...h, ...batch].slice(-60))
      setVersion((v) => v + 1)
      setTraining(left)
      if (left > 0) timers.current.push(window.setTimeout(tick, 30))
      else setMessage('Treniruotė baigta. Spausk „Paleisti pelę“ ir pažiūrėk, ką ji išmoko.')
    }
    tick()
  }

  const run = () => {
    if (!cheesePos) return setMessage('Pirmiausia padėk sūrį į labirintą.')
    const { path, outcome } = greedyPath(grid, START, Q.current, 40)
    setRunning(true)
    path.forEach((p, i) =>
      timers.current.push(
        window.setTimeout(() => {
          setMouse(p)
          if (i < path.length - 1) return
          setRunning(false)
          const steps = path.length - 1
          if (outcome === 'cheese') {
            setMessage(best !== null && steps <= best ? `Mmm, sūris! Pelė rado trumpiausią kelią: ${plural(steps, ['žingsnis', 'žingsniai', 'žingsnių'])}.` : `Mmm, sūris! Pelė jį rado per ${plural(steps, ['žingsnį', 'žingsnius', 'žingsnių'])}, o trumpiausias kelias – ${plural(best ?? 0, ['žingsnis', 'žingsniai', 'žingsnių'])}. Pamokyk dar.`)
            mission('learn')
            if (firstWin.current && firstWin.current !== cheesePos) mission('move')
            firstWin.current ??= cheesePos
            if (cats >= 3) mission('cats')
          } else if (outcome === 'cat') setMessage('Oi! Pelė užbėgo ant katės. Jai reikia daugiau treniruočių.')
          else setMessage('Pelė pasiklydo ir suka ratus. Leisk jai dar pasimokyti.')
          timers.current.push(window.setTimeout(() => setMouse(START), 900))
        }, i * 220),
      ),
    )
  }

  const forget = () => {
    Q.current = createQ(ROWS, COLS)
    setHistory([])
    setVersion((v) => v + 1)
    setMessage('Pelė viską pamiršo. Ji vėl turės mokytis nuo pradžių.')
  }

  const wins = history.slice(-20).filter((h) => h === 'cheese').length
  const busy = running || training > 0

  return (
    <div className="two-col maze">
      <div>
        <div className="maze-grid" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const q = qValues(Q.current, COLS, [r, c])
              const top = Math.max(...q)
              const seen = q.some((v) => v !== 0)
              const tint = !seen || cell !== 'empty' ? undefined : top > 0 ? `rgba(25,196,138,${Math.min(0.75, top / 8)})` : `rgba(255,77,61,${Math.min(0.5, -top / 4)})`
              const isMouse = mouse[0] === r && mouse[1] === c
              return (
                <button
                  key={`${r}-${c}`}
                  className={`cell cell-${cell}`}
                  style={{ background: tint }}
                  onClick={() => place(r, c)}
                  aria-label={`${r + 1} eilė, ${c + 1} stulpelis: ${cell === 'wall' ? 'siena' : cell === 'cat' ? 'katė' : cell === 'cheese' ? 'sūris' : 'tuščia'}`}
                >
                  {cell === 'cheese' && <Cheese />}
                  {cell === 'cat' && <Cat />}
                  {isMouse && <Mouse />}
                  {cell === 'empty' && !isMouse && seen && <span className="arrow">{ARROWS[bestAction(Q.current, COLS, [r, c])]}</span>}
                </button>
              )
            }),
          )}
        </div>
        <p className="say" aria-live="polite" style={{ fontSize: 22, marginTop: 14 }}>
          {message}
        </p>
      </div>

      <div className="controls" style={{ marginTop: 0 }}>
        <div>
          <h3>1. Pastatyk labirintą</h3>
          <div className="row">
            {TOOLS.map((t) => (
              <button key={t.id} className={`btn${tool === t.id ? ' on' : ''}`} aria-pressed={tool === t.id} onClick={() => setTool(t.id)} disabled={busy}>
                {t.label}
              </button>
            ))}
          </div>
          <p className="hint">Pasirink daiktą ir spausk langelį. Pelė visada pradeda viršutiniame kairiajame kampe.</p>
        </div>
        <div>
          <h3>2. Leisk pelei mokytis</h3>
          <div className="row">
            <button className="btn btn-go" onClick={() => train(50)} disabled={busy}>
              {training ? `Mokosi… liko ${training}` : 'Mokytis 50 kartų'}
            </button>
            <button className="btn" onClick={run} disabled={busy}>
              Paleisti pelę
            </button>
            <button className="btn" onClick={forget} disabled={busy}>
              Pamiršti viską
            </button>
          </div>
        </div>
        <div className="panel">
          <h3>Bandymų istorija</h3>
          <div className="tries" aria-label={`Paskutiniai bandymai: ${history.length}`}>
            {history.map((h, i) => (
              <i key={i} className={`try-${h}`} title={h === 'cheese' ? 'Rado sūrį' : h === 'cat' ? 'Pagavo katė' : 'Pasiklydo'} />
            ))}
            {!history.length && <span className="hint">Čia atsiras kiekvienas bandymas.</span>}
          </div>
          <p className="hint">
            <b className="key k-cheese" /> rado sūrį <b className="key k-cat" /> pagavo katė <b className="key k-lost" /> pasiklydo
          </p>
          {history.length >= 20 && (
            <p>
              Iš paskutinių 20 bandymų sūrį rado <b>{plural(wins, ['kartą', 'kartus', 'kartų'])}</b>.
            </p>
          )}
          <p className="hint">Žalia spalva ir rodyklės rodo, ką pelė jau išmoko: kur verta eiti ir kuria kryptimi.</p>
        </div>
      </div>
    </div>
  )
}
