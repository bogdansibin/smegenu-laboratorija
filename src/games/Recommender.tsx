import { useEffect, useState } from 'react'
import type { GameProps } from './registry'
import { FRIENDS, GENRES, ITEMS, genreOf, isBubble, recommend, similarity, type Genre, type Ratings } from '../lib/ml/recommend'

function Glyph({ genre, size = 30 }: { genre: Genre; size?: number }) {
  const c = GENRES.find((g) => g.id === genre)!.color
  const line = { stroke: 'var(--ink)', strokeWidth: 2.5, strokeLinejoin: 'round' as const }
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      {genre === 'kosmosas' && (
        <>
          <circle cx="16" cy="16" r="8" fill={c} {...line} />
          <ellipse cx="16" cy="16" rx="14" ry="4.5" fill="none" {...line} transform="rotate(-20 16 16)" />
        </>
      )}
      {genre === 'gyvunai' && (
        <>
          <ellipse cx="16" cy="21" rx="7" ry="6" fill={c} {...line} />
          {[[7, 13], [12, 7], [20, 7], [25, 13]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3.2" fill={c} {...line} />
          ))}
        </>
      )}
      {genre === 'sportas' && (
        <>
          <circle cx="16" cy="16" r="12" fill={c} {...line} />
          <path d="M4 16h24M16 4v24M7.5 7.5q8.5 8.5 0 17M24.5 7.5q-8.5 8.5 0 17" fill="none" {...line} strokeWidth="2" />
        </>
      )}
      {genre === 'magija' && (
        <>
          <path d="M6 27L20 13" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          <path d="M23 3l1.8 4.2L29 9l-4.2 1.8L23 15l-1.8-4.2L17 9l4.2-1.8z" fill={c} {...line} />
        </>
      )}
    </svg>
  )
}

export default function Recommender({ mission }: GameProps) {
  const [mine, setMine] = useState<Ratings>({})
  const [variety, setVariety] = useState(false)
  const [filter, setFilter] = useState<Genre | 'all'>('all')
  const recs = recommend(mine, variety)
  const plain = recommend(mine, false)
  const bubble = isBubble(plain)
  const rated = Object.keys(mine).length

  useEffect(() => {
    if (rated >= 6) mission('rate6')
  }, [rated, mission])

  useEffect(() => {
    if (bubble && variety) mission('bubble')
  }, [bubble, variety, mission])

  const rate = (id: string, v: 1 | -1) => {
    if (v === 1 && recs.some((r) => r.id === id)) mission('like')
    setMine((m) => {
      const next = { ...m }
      if (next[id] === v) delete next[id]
      else next[id] = v
      return next
    })
  }

  const friends = FRIENDS.map((f) => ({ ...f, ...similarity(mine, f.r) })).sort((a, b) => b.score - a.score)
  const shown = ITEMS.filter((it) => filter === 'all' || it.genre === filter)

  return (
    <div className="rec-layout">
      <div>
        <div className="row tabs" role="group" aria-label="Rodyti">
          <button className={`btn btn-small${filter === 'all' ? ' on' : ''}`} onClick={() => setFilter('all')}>
            Visi
          </button>
          {GENRES.map((g) => (
            <button key={g.id} className={`btn btn-small${filter === g.id ? ' on' : ''}`} onClick={() => setFilter(g.id)}>
              <Glyph genre={g.id} size={20} /> {g.name}
            </button>
          ))}
        </div>
        <div className="shows">
          {shown.map((it) => {
            const r = mine[it.id]
            const isRec = recs.some((x) => x.id === it.id)
            return (
              <div key={it.id} className={`show${r === 1 ? ' show-like' : r === -1 ? ' show-no' : ''}${isRec ? ' show-rec' : ''}`}>
                <Glyph genre={it.genre} />
                <span className="show-title">{it.title}</span>
                <span className="show-btns">
                  <button aria-pressed={r === 1} aria-label={`Patinka: ${it.title}`} className={r === 1 ? 'on' : ''} onClick={() => rate(it.id, 1)}>
                    Patinka
                  </button>
                  <button aria-pressed={r === -1} aria-label={`Nepatinka: ${it.title}`} className={r === -1 ? 'on' : ''} onClick={() => rate(it.id, -1)}>
                    Ne
                  </button>
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rec-side">
        <div className="panel">
          <h3>Robis siūlo pažiūrėti</h3>
          {rated < 2 ? (
            <p className="hint">Įvertink bent du filmukus: paspausk „Patinka“ arba „Ne“.</p>
          ) : recs.length === 0 ? (
            <p className="hint">Kol kas nerandu klasiokų, kurių skonis panašus į tavo. Įvertink daugiau filmukų.</p>
          ) : (
            <ol className="recs">
              {recs.map((r) => {
                const it = ITEMS.find((i) => i.id === r.id)!
                return (
                  <li key={r.id}>
                    <Glyph genre={it.genre} size={24} />
                    <span>
                      <b>{it.title}</b>
                      <small>Patiko: {r.because.join(', ') || 'niekam iš panašių'}</small>
                    </span>
                  </li>
                )
              })}
            </ol>
          )}
          {bubble && (
            <p className={`bubble-note${variety ? ' ok' : ''}`}>
              {variety
                ? 'Įvairovė įjungta: dabar matai ir kitokių filmukų.'
                : `Burbulas! Visi pirmi pasiūlymai – iš rūšies „${GENRES.find((g) => g.id === genreOf(plain[0].id))!.name}“. Robis rodo tik tai, ką jau mėgsti.`}
            </p>
          )}
          <label className="row" style={{ marginTop: 8, fontWeight: 800 }}>
            <input type="checkbox" checked={variety} onChange={(e) => setVariety(e.target.checked)} /> Įvairovės jungiklis
          </label>
        </div>
        <div className="panel">
          <h3>Kurie klasiokai panašiausi į tave?</h3>
          <p className="hint">+1 už kiekvieną sutampančią nuomonę, −1 už nesutampančią.</p>
          {friends.map((f) => (
            <div key={f.name} className="bar-row">
              <span>{f.name}</span>
              <span className="bar">
                <i style={{ width: `${Math.max(0, f.score) * 16}%`, background: f.score > 0 ? 'var(--mint)' : 'transparent' }} />
              </span>
              <b>{f.score > 0 ? `+${f.score}` : f.score}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
