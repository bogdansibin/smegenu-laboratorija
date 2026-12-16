import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import { Star } from './components/Art'
import { Medal } from './components/Medal'
import { CHALLENGE, TEST_META, TESTS_ID, loadBest, medalFor } from './quiz/meta'
import { useProgress } from './lib/progress'

export default function TestsPage() {
  const progress = useProgress()
  const best = loadBest()
  const stars = progress[TESTS_ID] ?? []

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Žinių testai · Smegenų laboratorija'
    return () => {
      document.title = 'Smegenų laboratorija'
    }
  }, [])

  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: '#ff5d73' }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: '#ff5d73' }}>
        <div className="game-title">
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>Žinių testai</h1>
          <p>Penki testai po dešimt klausimų. Atsakyk teisingai bent į aštuonis ir gausi žvaigždutę.</p>
        </div>

        <div className="tests-grid">
          {TEST_META.map((t) => {
            const b = best[t.id]
            const medal = b === undefined ? null : medalFor(b, 10)
            return (
              <Link key={t.id} to={`/testai/${t.id}`} className="test-card" style={{ ['--c' as string]: t.color }}>
                <span className="test-level">{t.level}</span>
                <b>{t.title}</b>
                <span>{t.blurb}</span>
                <span className="test-foot">
                  <span className="test-best">
                    <Star on={stars.includes(t.id)} size={22} />
                    {b === undefined ? 'Dar nebandyta' : `Geriausias: ${b} / 10`}
                  </span>
                  {medal && <Medal kind={medal} size={44} />}
                </span>
              </Link>
            )
          })}
          <Link to={`/testai/${CHALLENGE.id}`} className="test-card test-challenge">
            <span className="test-level">Viskas kartu</span>
            <b>{CHALLENGE.title}</b>
            <span>{CHALLENGE.size} atsitiktinių klausimų iš visų testų. Kiekvieną kartą – vis kiti.</span>
            <span className="test-foot">
              <span className="test-best">{best[CHALLENGE.id] === undefined ? 'Dar nebandyta' : `Rekordas: ${best[CHALLENGE.id]} / ${CHALLENGE.size}`}</span>
            </span>
          </Link>
        </div>
      </main>
    </>
  )
}
