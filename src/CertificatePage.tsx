import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header, { useStarCount } from './components/Header'
import { Robot, Star } from './components/Art'
import { GAMES } from './games/registry'
import { useProgress } from './lib/progress'
import { plural } from './lib/lt'

export default function CertificatePage() {
  const progress = useProgress()
  const { got, total } = useStarCount()
  const [name, setName] = useState('')
  const played = GAMES.filter((g) => (progress[g.id]?.length ?? 0) > 0)
  const today = new Date().toLocaleDateString('lt-LT', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <>
      <div className="hero hero-slim no-print">
        <Header />
      </div>
      <main className="page">
        <div className="game-title no-print" style={{ background: 'var(--mint)' }}>
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>Mano pažymėjimas</h1>
          <p>Įrašyk savo vardą ir atsispausdink. Vardas niekur neišsaugomas.</p>
        </div>
        <div className="row no-print" style={{ margin: '24px 0' }}>
          <label htmlFor="cert-name" className="sr">
            Vardas
          </label>
          <input id="cert-name" type="text" placeholder="Tavo vardas" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} style={{ maxWidth: 320 }} />
          <button className="btn btn-go" onClick={() => window.print()}>
            Spausdinti
          </button>
        </div>

        <article className="cert">
          <div className="cert-robot">
            <Robot size={180} />
          </div>
          <div>
            <p className="cert-kicker">Smegenų laboratorija</p>
            <h2 className="cert-title">DI tyrėjo pažymėjimas</h2>
            <p className="cert-name">{name.trim() || ' '}</p>
            <p>
              {got === 0
                ? 'dar tik pradeda tyrinėti dirbtinį intelektą.'
                : `surinko ${plural(got, ['žvaigždutę', 'žvaigždutes', 'žvaigždučių'])} iš ${total} ir išbandė, kaip mokosi dirbtinis intelektas.`}
            </p>
            {played.length > 0 && (
              <ul className="cert-games">
                {played.map((g) => (
                  <li key={g.id}>
                    <span>{g.title}</span>
                    <span className="stars">
                      {g.missions.map((m, i) => (
                        <Star key={m.id} on={i < (progress[g.id]?.length ?? 0)} size={16} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="cert-date">{today}</p>
          </div>
        </article>
      </main>
    </>
  )
}
