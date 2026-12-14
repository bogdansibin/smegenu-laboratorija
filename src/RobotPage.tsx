import { Link } from 'react-router-dom'
import Header, { useStarCount } from './components/Header'
import { Robot, Star } from './components/Art'
import { PARTS, setLook, useRobotLook, type RobotLook } from './lib/robot'
import { plural } from './lib/lt'

export default function RobotPage() {
  const look = useRobotLook()
  const { got, total } = useStarCount()
  const nextUnlock = PARTS.flatMap((g) => g.options.map((o) => ({ ...o, group: g.title })))
    .filter((o) => o.stars > got)
    .sort((a, b) => a.stars - b.stars)[0]

  return (
    <>
      <div className="hero hero-slim">
        <Header />
      </div>
      <main className="page">
        <div className="game-title" style={{ background: 'var(--cobalt)', color: '#fff' }}>
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>Mano robotas</h1>
          <p>Už kiekvieną žvaigždutę atrakini naujų detalių. Pasirink, kaip atrodys tavo Robis.</p>
        </div>
        <div className="robot-layout">
          <div className="robot-stage panel">
            <Robot size={240} wave />
            <p className="say" style={{ textAlign: 'center' }}>
              <Star on size={26} /> {got} / {total}
            </p>
            <p className="hint" style={{ textAlign: 'center' }}>
              {nextUnlock
                ? `Dar ${plural(nextUnlock.stars - got, ['žvaigždutė', 'žvaigždutės', 'žvaigždučių'])} iki: ${nextUnlock.group.toLowerCase()} „${nextUnlock.name}“.`
                : 'Atrakinai visas detales!'}
            </p>
            <Link className="btn btn-go" to="/pazymejimas">
              Mano pažymėjimas
            </Link>
          </div>
          <div className="parts">
            {PARTS.map((g) => (
              <section key={g.key} className="panel">
                <h2>{g.title}</h2>
                <div className="part-options">
                  {g.options.map((o) => {
                    const locked = o.stars > got
                    const chosen = look[g.key] === o.value
                    return (
                      <button
                        key={o.value}
                        className={`part${chosen ? ' part-on' : ''}`}
                        disabled={locked}
                        aria-pressed={chosen}
                        onClick={() => setLook({ [g.key]: o.value } as Partial<RobotLook>)}
                      >
                        <Robot size={70} look={{ ...look, [g.key]: o.value }} />
                        <span>{o.name}</span>
                        {locked && (
                          <small>
                            <Star on={false} size={14} /> {o.stars}
                          </small>
                        )}
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
