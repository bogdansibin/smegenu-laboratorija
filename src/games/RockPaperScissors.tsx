import { useEffect, useState } from 'react'
import type { GameProps } from './registry'
import { aiMove, judge, predictNext, type Move } from '../lib/ml/rps'

const NAMES = ['Akmuo', 'Popierius', 'Žirklės']

function Hand({ m, size = 72 }: { m: Move; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      {m === 0 && <path d="M14 52q-6-26 18-32t34 16q6 24-16 28t-36-12z" fill="#c9c3d9" stroke="#1a1640" strokeWidth="4" />}
      {m === 1 && <rect x="18" y="10" width="44" height="58" rx="5" fill="#fff" stroke="#1a1640" strokeWidth="4" transform="rotate(8 40 40)" />}
      {m === 2 && (
        <g stroke="#1a1640" strokeWidth="4">
          <path d="M32 50L50 8M44 50L26 10" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="28" cy="60" rx="10" ry="13" fill="#ff4d3d" />
          <ellipse cx="50" cy="60" rx="10" ry="13" fill="#ff4d3d" />
        </g>
      )}
    </svg>
  )
}

type Round = { me: Move; ai: Move; r: 1 | 0 | -1 }

export default function RockPaperScissors({ mission }: GameProps) {
  const [rounds, setRounds] = useState<Round[]>([])
  const [showMind, setShowMind] = useState(false)
  const history = rounds.map((r) => r.me)
  const prediction = predictNext(history)
  const last = rounds[rounds.length - 1]
  const me = rounds.filter((r) => r.r === 1).length
  const ai = rounds.filter((r) => r.r === -1).length
  const recent = rounds.slice(-20)
  const aiRecent = recent.filter((r) => r.r === -1).length

  useEffect(() => {
    if (rounds.length >= 10) mission('play10')
    if (recent.length === 20 && aiRecent >= 10) mission('caught')
    if (rounds.length >= 30 && me > ai) mission('random')
  }, [rounds.length, recent.length, aiRecent, me, ai, mission])

  const play = (m: Move) => {
    const a = aiMove(history)
    setRounds((rs) => [...rs, { me: m, ai: a, r: judge(m, a) }])
  }

  return (
    <div className="two-col">
      <div>
        <div className="panel rps-stage">
          <div className="rps-side">
            <span className="hint">Tu</span>
            {last ? <Hand m={last.me} size={96} /> : <div className="rps-empty">?</div>}
          </div>
          <div className="rps-score">
            <b>{me}</b>
            <span>:</span>
            <b>{ai}</b>
          </div>
          <div className="rps-side">
            <span className="hint">DI</span>
            {last ? <Hand m={last.ai} size={96} /> : <div className="rps-empty">?</div>}
          </div>
        </div>
        <p className="say" aria-live="polite" style={{ textAlign: 'center' }}>
          {!last ? 'Pasirink ėjimą!' : last.r === 1 ? 'Tu laimėjai!' : last.r === -1 ? 'DI laimėjo!' : 'Lygiosios!'}
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          {([0, 1, 2] as Move[]).map((m) => (
            <button key={m} className="btn rps-btn" onClick={() => play(m)}>
              <Hand m={m} size={52} />
              {NAMES[m]}
            </button>
          ))}
        </div>
        <div className="strip" aria-label="Paskutiniai raundai">
          {rounds.slice(-30).map((r, i) => (
            <i key={i} className={r.r === 1 ? 'try-cheese' : r.r === -1 ? 'try-cat' : 'try-lost'} />
          ))}
        </div>
        <p className="hint" style={{ textAlign: 'center' }}>
          <b className="key k-cheese" /> tu laimėjai <b className="key k-cat" /> DI laimėjo <b className="key k-lost" /> lygiosios. Sužaista: {rounds.length}
        </p>
      </div>

      <div className="panel">
        <h3>Ką galvoja DI?</h3>
        <p>DI pasirenka savo ėjimą prieš tau paspaudžiant. Jis nemato tavo mygtuko, tik prisimena, ką rinkaisi anksčiau.</p>
        <button className="btn" onClick={() => setShowMind(!showMind)} aria-pressed={showMind} style={{ margin: '8px 0' }}>
          {showMind ? 'Slėpti DI mintis' : 'Parodyti DI mintis'}
        </button>
        {showMind && (
          <div>
            <p className="hint">Kaip manau, ką pasirinksi dabar:</p>
            {prediction.map((p, m) => (
              <div key={m} className="bar-row">
                <span>{NAMES[m]}</span>
                <div className="bar">
                  <i style={{ width: `${Math.round(p * 100)}%` }} />
                </div>
                <b>{Math.round(p * 100)} %</b>
              </div>
            ))}
            <p className="hint">DI parinks tai, kas įveikia tavo labiausiai tikėtiną ėjimą. Ar gali jį apgauti?</p>
          </div>
        )}
        <h3 style={{ marginTop: 14 }}>Patarimas</h3>
        <p>Pabandyk kelis kartus iš eilės rinktis tą patį arba kartoti tą pačią seką. Tada pabandyk rinktis visiškai atsitiktinai. Kada DI sekasi geriau?</p>
        {rounds.length > 0 && (
          <button className="btn btn-ghost" onClick={() => setRounds([])}>
            Pradėti iš naujo
          </button>
        )}
      </div>
    </div>
  )
}
