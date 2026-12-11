import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header, { useStarCount } from './components/Header'
import { Cover, Robot, Star } from './components/Art'
import { CATEGORIES, GAMES } from './games/registry'
import { resetProgress, useProgress } from './lib/progress'
import { plural } from './lib/lt'

export default function Home() {
  const progress = useProgress()
  const { got, total } = useStarCount()
  const [confirmReset, setConfirmReset] = useState(false)
  const next = GAMES.find((g) => (progress[g.id]?.length ?? 0) < g.missions.length) ?? GAMES[0]

  const greeting =
    got === 0
      ? 'Labas! Aš Robis. Čia gali pats išbandyti, kaip mokosi dirbtinis intelektas. Kiekviename žaidime yra 3 užduotys. Surink visas žvaigždutes!'
      : got === total
        ? 'Surinkai visas žvaigždutes! Dabar žinai, kaip mokosi DI. Gali žaisti dar kartą arba parodyti draugams.'
        : `Puiku, jau turi ${plural(got, ['žvaigždutę', 'žvaigždutes', 'žvaigždučių'])} iš ${total}. Tęsk ten, kur sustojai!`

  return (
    <>
      <div className="hero">
        <Header />
        <div className="hero-body">
          <Robot size={170} wave />
          <div className="bubble">
            <p>{greeting}</p>
            <Link className="btn btn-big" to={`/zaidimas/${next.id}`}>
              {got === 0 ? 'Pradėti žaisti' : `Žaisti „${next.title}“`}
            </Link>
          </div>
        </div>
      </div>

      <main className="shelf">
        {CATEGORIES.map((cat) => (
          <section key={cat.id} className="shelf-row">
            <div className="shelf-head">
              <h2>{cat.title}</h2>
              <p>{cat.text}</p>
            </div>
            <div className="cards">
              {GAMES.filter((g) => g.category === cat.id).map((g) => {
                const done = progress[g.id]?.length ?? 0
                return (
                  <Link key={g.id} to={`/zaidimas/${g.id}`} className="card" style={{ ['--c' as string]: g.color }}>
                    <Cover id={g.id} />
                    <div className="card-body">
                      <h3>{g.title}</h3>
                      <p>{g.tagline}</p>
                      <div className="card-foot">
                        <span className="stars" aria-label={`Žvaigždutės: ${done} iš ${g.missions.length}`}>
                          {g.missions.map((m, i) => (
                            <Star key={m.id} on={i < done} />
                          ))}
                        </span>
                        <span className="age">{g.age} m.</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <div>
          <p>
            <b>Smegenų laboratorija</b> veikia tik tavo naršyklėje. Visi neuroniniai tinklai čia tikri ir mokosi tavo akyse. Jokių paskyrų, jokie duomenys niekur
            nesiunčiami. Žvaigždutės išsaugomos tik šiame įrenginyje.
          </p>
          <p>
            Nori daugiau? Išbandyk <a href="https://teachablemachine.withgoogle.com/">Teachable Machine</a> arba{' '}
            <a href="https://playground.tensorflow.org/">TensorFlow Playground</a>, geriausia kartu su suaugusiuoju.
          </p>
        </div>
        {confirmReset ? (
          <div className="row">
            <span>Ištrinti visas žvaigždutes?</span>
            <button
              className="btn btn-danger"
              onClick={() => {
                resetProgress()
                setConfirmReset(false)
              }}
            >
              Taip, ištrinti
            </button>
            <button className="btn" onClick={() => setConfirmReset(false)}>
              Ne
            </button>
          </div>
        ) : (
          <button className="btn btn-ghost" onClick={() => setConfirmReset(true)} disabled={got === 0}>
            Pradėti iš naujo
          </button>
        )}
      </footer>
    </>
  )
}
