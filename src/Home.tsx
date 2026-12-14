import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header, { useStarCount } from './components/Header'
import { Building, Robot, Star } from './components/Art'
import { CATEGORIES, GAMES, type Category } from './games/registry'
import { resetProgress, useProgress } from './lib/progress'
import { plural } from './lib/lt'

/** Colour fields of the four districts, in map units (1000 × 760). */
const DISTRICTS: { id: Category; d: string; fill: string; label: { x: number; y: number } }[] = [
  { id: 'examples', d: 'M0 0H1000V270H0z', fill: '#ffe0d6', label: { x: 2, y: 2 } },
  { id: 'reward', d: 'M0 270H680V532H0z', fill: '#d8f5e6', label: { x: 2, y: 37 } },
  { id: 'groups', d: 'M680 270H1000V532H680z', fill: '#d6f3f8', label: { x: 70, y: 62 } },
  { id: 'language', d: 'M0 532H1000V760H0z', fill: '#e5e0ff', label: { x: 2, y: 72 } },
]

const MW = 1000
const MH = 760

const ROAD = GAMES.map((g) => [(g.spot.x / 100) * MW, (g.spot.y / 100) * MH + 44])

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
  const blds = GAMES.map((g) => [(g.spot.x / 100) * MW, (g.spot.y / 100) * MH])
  const labels = DISTRICTS.map((d) => [(d.label.x / 100) * MW + 110, (d.label.y / 100) * MH + 30])
  let seed = 3
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const out: number[][] = []
  for (let i = 0; i < 400 && out.length < 22; i++) {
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
  const next = GAMES.find((g) => (progress[g.id]?.length ?? 0) < g.missions.length) ?? GAMES[0]

  const greeting =
    got === 0
      ? 'Labas! Aš Robis. Čia DI miestas: kiekviename pastate gali pats išbandyti, kaip mokosi dirbtinis intelektas. Už kiekvieną užduotį gausi žvaigždutę ir naują detalę savo robotui!'
      : got === total
        ? 'Surinkai visas žvaigždutes ir visas roboto detales! Dabar žinai, kaip mokosi DI. Atsispausdink pažymėjimą!'
        : `Puiku, jau turi ${plural(got, ['žvaigždutę', 'žvaigždutes', 'žvaigždučių'])} iš ${total}. Toliau siūlau aplankyti „${next.title}“.`

  return (
    <>
      <div className="hero">
        <Header />
        <div className="hero-body">
          <Link to="/robotas" className="hero-robot" aria-label="Keisti savo robotą">
            <Robot size={170} wave />
          </Link>
          <div className="bubble">
            <p>{greeting}</p>
            <div className="row">
              <Link className="btn btn-big btn-go" to={`/zaidimas/${next.id}`}>
                {got === 0 ? 'Pradėti žaisti' : `Žaisti „${next.title}“`}
              </Link>
              <Link className="btn btn-big" to="/robotas">
                Mano robotas
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="city-wrap">
        <h1 className="city-title">DI miestas</h1>
        <div className="city">
          <svg className="city-ground" viewBox={`0 0 ${MW} ${MH}`} aria-hidden="true">
            {DISTRICTS.map((d) => (
              <path key={d.id} d={d.d} fill={d.fill} />
            ))}
            <path d={ROAD_D} stroke="#1a1640" strokeWidth="44" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={ROAD_D} stroke="#f4efe2" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={ROAD_D} stroke="#ffcc1a" strokeWidth="4" fill="none" strokeDasharray="14 16" />
            {TREES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x="-4" y="0" width="8" height="18" fill="#8a5a3c" />
                <circle cx="0" cy="-6" r={16 + (i % 3) * 4} fill={i % 2 ? '#3fb36b' : '#2e9a58'} stroke="#1a1640" strokeWidth="3" />
              </g>
            ))}
          </svg>
          {DISTRICTS.map((d) => (
            <span key={d.id} className="district" style={{ left: `${d.label.x}%`, top: `${d.label.y}%` }}>
              {CATEGORIES.find((c) => c.id === d.id)!.title}
            </span>
          ))}
          <div className="blds">
            {GAMES.map((g, i) => {
              const done = progress[g.id]?.length ?? 0
              const isNext = g === next && got < total
              return (
                <Link
                  key={g.id}
                  to={`/zaidimas/${g.id}`}
                  className={`bld${isNext ? ' bld-next' : ''}${done === g.missions.length ? ' bld-done' : ''}`}
                  style={{ left: `${g.spot.x}%`, top: `${g.spot.y}%`, ['--c' as string]: g.color }}
                >
                  {isNext && <span className="bld-here">Čia!</span>}
                  <Building kind={i} color={g.color} />
                  <span className="bld-name">{g.title}</span>
                  <span className="bld-tag">{g.tagline}</span>
                  <span className="stars" aria-label={`Žvaigždutės: ${done} iš ${g.missions.length}`}>
                    {g.missions.map((m, k) => (
                      <Star key={m.id} on={k < done} size={18} />
                    ))}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>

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
