import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header, { useStarCount } from './components/Header'
import { Building, Robot, Star } from './components/Art'
import LiveNet from './components/LiveNet'
import NeuralSky from './components/NeuralSky'
import { Medal } from './components/Medal'
import { TEST_META, TESTS_ID, loadBest, medalFor } from './quiz/meta'
import { Booklet } from './ReadingPage'
import { ARTICLE_META, READING_ID } from './reading/meta'
import { CATEGORIES, GAMES, type Category } from './games/registry'
import { resetProgress, useProgress } from './lib/progress'
import { plural } from './lib/lt'

/** Colour fields of the four districts, in map units (1000 × 980). */
const DISTRICTS: { id: Category; d: string; fill: string; label: { x: number; y: number } }[] = [
  { id: 'examples', d: 'M0 0H1000V485H750V240H0z', fill: '#ffe0d6', label: { x: 2, y: 1.6 } },
  { id: 'reward', d: 'M0 240H260V485H500V730H0z', fill: '#d8f5e6', label: { x: 2, y: 26 } },
  { id: 'groups', d: 'M260 240H750V485H260z', fill: '#d6f3f8', label: { x: 28, y: 26 } },
  { id: 'language', d: 'M500 485H1000V980H0V730H500z', fill: '#e5e0ff', label: { x: 51, y: 50.5 } },
]

const MW = 1000
const MH = 980

/** Every stop on the road: the games, then the reading room and the robot workshop. */
const STOPS = [
  ...GAMES.map((g, i) => ({ key: g.id, to: `/zaidimas/${g.id}`, title: g.title, tagline: g.tagline, color: g.color, spot: g.spot, kind: i, special: undefined, game: g })),
  { key: 'testai', to: '/testai', title: 'Žinių bokštas', tagline: 'Penki testai ir didysis iššūkis.', color: '#ff5d73', spot: { x: 60, y: 86 }, kind: 0, special: 'tower' as const, game: undefined },
  { key: 'skaitykla', to: '/skaitykla', title: 'Skaitykla', tagline: 'Straipsniai ir viktorinos apie DI.', color: '#22d39a', spot: { x: 38, y: 86 }, kind: 0, special: 'library' as const, game: undefined },
  { key: 'dirbtuves', to: '/robotas', title: 'Robotų dirbtuvės', tagline: 'Pasidaryk savo Robį iš atrakintų detalių.', color: '#ffd23f', spot: { x: 16, y: 86 }, kind: 0, special: 'workshop' as const, game: undefined },
]

const ROAD = STOPS.map((g) => [(g.spot.x / 100) * MW, (g.spot.y / 100) * MH + 44])

/** Each road piece as a cubic curve: start, two handles, end. */
const SEGMENTS = ROAD.slice(1).map(([x1, y1], i) => {
  const [x0, y0] = ROAD[i]
  const my = (y0 + y1) / 2 + (y1 === y0 ? 40 : 0)
  return [x0, y0, x0, my, x1, my, x1, y1]
})

const ROAD_D = `M${ROAD[0][0]} ${ROAD[0][1]}` + SEGMENTS.map((s) => ` C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}`).join('')

/** Trees go wherever there is room: away from the road, the buildings and the district labels. */
const TREES = (() => {
  const road: number[][] = []
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of SEGMENTS)
    for (let t = 0; t <= 1; t += 0.05) {
      const u = 1 - t
      road.push([u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3])
    }
  const blds = STOPS.map((g) => [(g.spot.x / 100) * MW, (g.spot.y / 100) * MH])
  const labels = DISTRICTS.map((d) => [(d.label.x / 100) * MW + 110, (d.label.y / 100) * MH + 30])
  let seed = 3
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const out: number[][] = []
  for (let i = 0; i < 600 && out.length < 26; i++) {
    const p = [30 + rnd() * (MW - 60), 30 + rnd() * (MH - 50)]
    const far = (list: number[][], r: number) => list.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > r)
    if (far(road, 52) && far(blds, 120) && far(labels, 130) && far(out, 70)) out.push(p)
  }
  return out
})()

export default function Home() {
  const progress = useProgress()
  const { got, total } = useStarCount()
  const [confirmReset, setConfirmReset] = useState(false)
  const best = loadBest()
  const next = GAMES.find((g) => (progress[g.id]?.length ?? 0) < g.missions.length) ?? GAMES[0]

  const greeting =
    got === 0
      ? 'Labas! Aš Robis. Čia DI miestas: kiekviename pastate gali pats išbandyti, kaip mokosi dirbtinis intelektas. Už kiekvieną užduotį gausi žvaigždutę ir naują detalę savo robotui!'
      : got === total
        ? 'Surinkai visas žvaigždutes ir visas roboto detales! Dabar žinai, kaip mokosi DI. Atsispausdink pažymėjimą!'
        : `Puiku, jau turi ${plural(got, ['žvaigždutę', 'žvaigždutes', 'žvaigždučių'])} iš ${total}. Toliau siūlau aplankyti „${next.title}“.`

  return (
    <>
      <div className="hero hero-home">
        <NeuralSky />
        <Header />
        <div className="hero-grid">
          <div className="hero-body">
            <Link to="/robotas" className="hero-robot" aria-label="Keisti savo robotą">
              <Robot size={150} wave />
            </Link>
            <div className="bubble">
              <p>{greeting}</p>
              <div className="progress" aria-hidden="true">
                <i style={{ width: `${(got / total) * 100}%` }} />
              </div>
              <div className="row">
                <Link className="btn btn-big btn-go" to={`/zaidimas/${next.id}`}>
                  {got === 0 ? 'Pradėti žaisti' : `Žaisti „${next.title}“`}
                </Link>
                <Link className="btn btn-big" to="/skaitykla">
                  Skaitykla
                </Link>
              </div>
            </div>
          </div>
          <section className="net-card" aria-labelledby="net-h">
            <h2 id="net-h">Paspausk savybes kairėje</h2>
            <p>Tai tikras, jau išmokytas neuroninis tinklas. Įjunk ar išjunk savybes ir stebėk, kaip signalas bėga per sluoksnius iki atsakymo.</p>
            <LiveNet />
          </section>
        </div>
      </div>

      <main className="city-wrap">
        <h1 className="city-title">DI miestas</h1>
        <div className="city">
          <svg className="city-ground" viewBox={`0 0 ${MW} ${MH}`} aria-hidden="true">
            {DISTRICTS.map((d) => (
              <path key={d.id} d={d.d} fill={d.fill} />
            ))}
            <path d={ROAD_D} stroke="#1b1846" strokeWidth="44" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={ROAD_D} stroke="#f4efe2" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={ROAD_D} stroke="#ffd23f" strokeWidth="4" fill="none" strokeDasharray="14 16" />
            {TREES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x="-4" y="0" width="8" height="18" fill="#8a5a3c" />
                <circle cx="0" cy="-6" r={16 + (i % 3) * 4} fill={i % 2 ? '#3fb36b' : '#2e9a58'} stroke="#1a1640" strokeWidth="3" />
              </g>
            ))}
          </svg>
          <svg className="city-clouds" viewBox={`0 0 ${MW} ${MH}`} aria-hidden="true">
            {[
              [120, 150, 1],
              [620, 90, 0.8],
              [380, 560, 1.1],
              [820, 700, 0.9],
            ].map(([x, y, k], i) => (
              <g key={i} className="cloud" style={{ animationDelay: `${-i * 9}s`, animationDuration: `${38 + i * 7}s` }}>
                <g transform={`translate(${x} ${y}) scale(${k})`}>
                  <path d="M0 30a22 22 0 0 1 30-26 30 30 0 0 1 54 6 20 20 0 0 1 6 40H8A20 20 0 0 1 0 30z" fill="#fff" opacity=".9" stroke="#1b1846" strokeWidth="3" />
                </g>
              </g>
            ))}
          </svg>
          {DISTRICTS.map((d) => (
            <span key={d.id} className="district" style={{ left: `${d.label.x}%`, top: `${d.label.y}%` }}>
              {CATEGORIES.find((c) => c.id === d.id)!.title}
            </span>
          ))}
          <div className="blds">
            {STOPS.map((st) => {
              const g = st.game
              const extra = st.special === 'library' ? { n: ARTICLE_META.length, id: READING_ID } : st.special === 'tower' ? { n: TEST_META.length, id: TESTS_ID } : null
              const max = g ? g.missions.length : (extra?.n ?? 0)
              const done = g ? (progress[g.id]?.length ?? 0) : extra ? (progress[extra.id]?.length ?? 0) : 0
              const isNext = g === next && got < total
              return (
                <Link
                  key={st.key}
                  to={st.to}
                  className={`bld${isNext ? ' bld-next' : ''}${max && done >= max ? ' bld-done' : ''}${st.special ? ' bld-special' : ''}`}
                  style={{ left: `${st.spot.x}%`, top: `${st.spot.y}%`, ['--c' as string]: st.color }}
                >
                  {isNext && <span className="bld-here">Čia!</span>}
                  <Building kind={st.kind} color={st.color} special={st.special} />
                  <span className="bld-name">{st.title}</span>
                  <span className="bld-tag">{st.tagline}</span>
                  {g ? (
                    <span className="stars" aria-label={`Žvaigždutės: ${done} iš ${max}`}>
                      {g.missions.map((m, k) => (
                        <Star key={m.id} on={k < done} size={18} />
                      ))}
                    </span>
                  ) : extra ? (
                    <span className="stars bld-count" aria-label={`Žvaigždutės: ${done} iš ${max}`}>
                      <Star on={done > 0} size={18} /> {done} / {max}
                    </span>
                  ) : null}
                </Link>
              )
            })}
          </div>
        </div>

        <section className="tests-teaser" aria-labelledby="tests-h">
          <div>
            <h2 id="tests-h">Žinių bokštas</h2>
            <p>Ar jau tikrai supranti, kaip mokosi DI? Penki testai po dešimt klausimų, paaiškinimai po kiekvieno atsakymo ir medaliai už gerus rezultatus.</p>
            <Link className="btn btn-big btn-go" to="/testai">
              Spręsti testus
            </Link>
          </div>
          <ul className="tests-teaser-list">
            {TEST_META.map((t) => {
              const b = best[t.id]
              const m = b === undefined ? null : medalFor(b, 10)
              return (
                <li key={t.id}>
                  <Link to={`/testai/${t.id}`} style={{ ['--c' as string]: t.color }}>
                    <span className="tt-dot" />
                    <b>{t.title}</b>
                    <small>{t.level}</small>
                    {m ? <Medal kind={m} size={34} /> : <span className="tt-go">Pradėti</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="read-teaser" aria-labelledby="read-h">
          <div className="read-teaser-text">
            <h2 id="read-h">Skaitykla</h2>
            <p>Šeši trumpi straipsniai: kas yra DI, kaip mokosi tinklai, kaip veikia pokalbių robotai, DI istorija ir kaip juo naudotis saugiai. Po kiekvieno – trys klausimai ir žvaigždutė.</p>
            <div className="row">
              <Link className="btn btn-big btn-go" to="/skaitykla">
                Eiti į skaityklą
              </Link>
              <Link className="btn btn-big" to="/zodynas">
                Žodynėlis
              </Link>
            </div>
          </div>
          <div className="read-teaser-books">
            {ARTICLE_META.map((a) => (
              <Link key={a.id} to={`/skaitykla/${a.id}`} aria-label={a.title} className="book-link">
                <Booklet color={a.color} title={a.title} minutes={a.minutes} />
              </Link>
            ))}
          </div>
        </section>

        <section className="ways">
          {CATEGORIES.map((c) => (
            <div key={c.id}>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div>
          <p>
            <b>Smegenų laboratorija</b> veikia tik naršyklėje: jokių paskyrų, jokie duomenys niekur nesiunčiami. Žvaigždutės ir robotas išsaugomi tik šiame įrenginyje.
          </p>
          <p>
            Mokytojams: <Link to="/mokytojams">pamokų planai ir patarimai</Link>. Nori daugiau? Išbandyk{' '}
            <a href="https://teachablemachine.withgoogle.com/">Teachable Machine</a> arba <a href="https://playground.tensorflow.org/">TensorFlow Playground</a>.
          </p>
        </div>
        {confirmReset ? (
          <div className="row">
            <span>Ištrinti visas žvaigždutes?</span>
            <button
              className="btn btn-danger"
              onClick={() => {
                resetProgress()
                try {
                  localStorage.removeItem('smegenu-laboratorija:tests:v1')
                } catch {
                  /* storage may be unavailable */
                }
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
