import { Link } from 'react-router-dom'
import Header from './components/Header'
import { Star } from './components/Art'
import { ARTICLE_META, READING_ID } from './reading/meta'
import { useProgress } from './lib/progress'

export function Booklet({ color, title, minutes }: { color: string; title: string; minutes: number }) {
  return (
    <span className="booklet" style={{ ['--c' as string]: color }} aria-hidden="true">
      <span className="booklet-spine" />
      <span className="booklet-title">{title}</span>
      <span className="booklet-min">{minutes} min.</span>
    </span>
  )
}

export default function ReadingPage() {
  const progress = useProgress()
  const read = progress[READING_ID] ?? []
  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: '#19c48a' }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: '#19c48a' }}>
        <div className="game-title">
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>Skaitykla</h1>
          <p>Trumpi straipsniai apie tai, kaip veikia DI. Perskaityk ir atsakyk į tris klausimus – gausi žvaigždutę.</p>
        </div>

        <div className="shelf-books">
          {ARTICLE_META.map((a) => {
            const done = read.includes(a.id)
            return (
              <Link key={a.id} to={`/skaitykla/${a.id}`} className={`book-card${done ? ' book-done' : ''}`} style={{ ['--c' as string]: a.color }}>
                <Booklet color={a.color} title={a.title} minutes={a.minutes} />
                <span className="book-text">
                  <b>{a.title}</b>
                  <span>{a.lead}</span>
                  <small>
                    <Star on={done} size={18} /> {done ? 'Perskaityta' : `${a.minutes} min. skaitymo · ${a.age}`}
                  </small>
                </span>
              </Link>
            )
          })}
        </div>

        <div className="panel glossary-teaser">
          <div>
            <h2>Žodynėlis</h2>
            <p>Neuronas, svoris, haliucinacija… Visi DI žodžiai vienoje vietoje, paprastai paaiškinti.</p>
          </div>
          <Link className="btn btn-big" to="/zodynas">
            Atidaryti žodynėlį
          </Link>
        </div>
      </main>
    </>
  )
}
