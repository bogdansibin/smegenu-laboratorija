import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header, { countStars } from './components/Header'
import { Robot, Star } from './components/Art'
import { GAMES, gameById } from './games/registry'
import { completeMission, getProgress, useProgress } from './lib/progress'
import { unlockedAt } from './lib/robot'

export default function GamePage() {
  const { id } = useParams()
  const game = gameById(id)
  const progress = useProgress()
  const [toast, setToast] = useState<{ text: string; unlocked: string[] } | null>(null)
  const timer = useRef<number>()

  useEffect(() => {
    window.scrollTo(0, 0)
    if (game) document.title = `${game.title} · Smegenų laboratorija`
    return () => {
      document.title = 'Smegenų laboratorija'
    }
  }, [game])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const mission = useCallback(
    (missionId: string) => {
      if (!game) return
      const m = game.missions.find((x) => x.id === missionId)
      if (m && completeMission(game.id, missionId)) {
        setToast({ text: m.text, unlocked: unlockedAt(countStars(getProgress())) })
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setToast(null), 4500)
      }
    },
    [game],
  )

  if (!game) {
    return (
      <>
        <div className="hero hero-slim">
          <Header />
        </div>
        <main className="page">
          <h1>Tokio žaidimo nėra</h1>
          <p>Gal nuoroda pasikeitė. Pasirink žaidimą iš sąrašo.</p>
          <Link className="btn" to="/">
            Visi žaidimai
          </Link>
        </main>
      </>
    )
  }

  const done = progress[game.id] ?? []
  const i = GAMES.indexOf(game)
  const nextGame = GAMES[(i + 1) % GAMES.length]
  const { Component } = game

  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: game.color }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: game.color }}>
        <div className="game-title">
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>{game.title}</h1>
          <p>{game.tagline}</p>
        </div>

        <div className="game-layout">
          <section className="game-area" aria-label={game.title}>
            <Suspense fallback={<p className="loading">Kraunamas žaidimas…</p>}>
              <Component key={game.id} mission={mission} />
            </Suspense>
          </section>

          <aside className="game-side">
            <div className="panel missions">
              <h2>Užduotys</h2>
              <ul>
                {game.missions.map((m) => {
                  const ok = done.includes(m.id)
                  return (
                    <li key={m.id} className={ok ? 'ok' : undefined}>
                      <Star on={ok} size={26} />
                      <span>
                        {m.text}
                        {ok && <span className="sr"> (atlikta)</span>}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="panel">
              <h2>Ką čia išmoksti</h2>
              <p>{game.learn}</p>
              <h2>Kur tai naudojama</h2>
              <p>{game.realWorld}</p>
            </div>
            <Link className="btn btn-big next" to={`/zaidimas/${nextGame.id}`}>
              Kitas pastatas: {nextGame.title}
            </Link>
          </aside>
        </div>
      </main>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast && (
          <>
            <Robot size={56} />
            <div>
              <b>Nauja žvaigždutė!</b>
              <span>{toast.text}</span>
              {toast.unlocked.length > 0 && (
                <Link to="/robotas" className="toast-unlock">
                  Nauja roboto detalė: {toast.unlocked.join(', ')}
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </>
  )
}
