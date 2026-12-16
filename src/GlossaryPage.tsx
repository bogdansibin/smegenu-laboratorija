import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import { GLOSSARY } from './reading/glossary'
import { gameById } from './games/registry'

export default function GlossaryPage() {
  const [q, setQ] = useState('')
  const norm = (s: string) => s.toLocaleLowerCase('lt')
  const shown = GLOSSARY.filter((g) => norm(g.term + ' ' + g.text).includes(norm(q.trim()))).sort((a, b) => a.term.localeCompare(b.term, 'lt'))
  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: '#19c48a' }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: '#19c48a' }}>
        <div className="game-title">
          <Link to="/skaitykla" className="back">
            Į skaityklą
          </Link>
          <h1>Žodynėlis</h1>
          <p>{GLOSSARY.length} DI žodžiai, paaiškinti paprastai.</p>
        </div>
        <div className="glossary">
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ieškoti žodžio…" aria-label="Ieškoti žodžio" className="search" />
          <dl>
            {shown.map((g) => {
              const game = g.game ? gameById(g.game) : undefined
              return (
                <div key={g.term} className="term">
                  <dt>{g.term}</dt>
                  <dd>
                    {g.text}
                    {game && (
                      <>
                        {' '}
                        <Link to={`/zaidimas/${game.id}`} className="term-game" style={{ ['--c' as string]: game.color }}>
                          Išbandyk: {game.title}
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
          {!shown.length && <p className="hint">Tokio žodžio neradau. Pabandyk trumpesnį, pavyzdžiui, „neur“.</p>}
        </div>
      </main>
    </>
  )
}
