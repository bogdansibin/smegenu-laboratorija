import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from './components/Header'
import { Star } from './components/Art'
import { ARTICLE_META, READING_ID } from './reading/meta'
import { ARTICLES, type Question } from './reading/articles'
import { completeMission, useProgress } from './lib/progress'

function Quiz({ quiz, onPass, passed }: { quiz: Question[]; onPass: () => void; passed: boolean }) {
  const [picks, setPicks] = useState<(number | null)[]>(() => quiz.map(() => null))
  const [checked, setChecked] = useState(false)
  const allRight = picks.every((p, i) => p === quiz[i].correct)

  return (
    <section className="quiz panel" aria-labelledby="quiz-h">
      <h2 id="quiz-h">Pasitikrink</h2>
      {quiz.map((q, qi) => (
        <fieldset key={qi} className="q">
          <legend>
            {qi + 1}. {q.q}
          </legend>
          <div className="q-opts">
            {q.options.map((o, oi) => {
              const chosen = picks[qi] === oi
              const state = checked && chosen ? (oi === q.correct ? ' why-right' : ' why-wrong') : chosen ? ' on' : ''
              return (
                <button
                  key={oi}
                  className={`btn why-opt${state}`}
                  aria-pressed={chosen}
                  onClick={() => {
                    setChecked(false)
                    setPicks((p) => p.map((v, i) => (i === qi ? oi : v)))
                  }}
                >
                  {o}
                </button>
              )
            })}
          </div>
          {checked && picks[qi] !== null && <p className="hint">{picks[qi] === q.correct ? q.why : 'Dar kartą perskaityk ir pabandyk kitą atsakymą.'}</p>}
        </fieldset>
      ))}
      <div className="row">
        <button
          className="btn btn-go btn-big"
          disabled={picks.some((p) => p === null)}
          onClick={() => {
            setChecked(true)
            if (allRight) onPass()
          }}
        >
          Tikrinti atsakymus
        </button>
        {checked && (
          <span className="say" role="status">
            {allRight ? (
              <>
                <Star on size={28} /> {passed ? 'Visi teisingi! Žvaigždutė tavo.' : 'Visi teisingi!'}
              </>
            ) : (
              `Teisingi ${picks.filter((p, i) => p === quiz[i].correct).length} iš ${quiz.length}`
            )}
          </span>
        )}
      </div>
    </section>
  )
}

export default function ArticlePage() {
  const { id = '' } = useParams()
  const meta = ARTICLE_META.find((a) => a.id === id)
  const article = ARTICLES[id]
  const progress = useProgress()
  const passed = (progress[READING_ID] ?? []).includes(id)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (meta) document.title = `${meta.title} · Smegenų laboratorija`
    return () => {
      document.title = 'Smegenų laboratorija'
    }
  }, [meta])

  if (!meta || !article) {
    return (
      <>
        <div className="hero hero-slim">
          <Header />
        </div>
        <main className="page">
          <h1>Tokio straipsnio nėra</h1>
          <Link className="btn" to="/skaitykla">
            Į skaityklą
          </Link>
        </main>
      </>
    )
  }

  const i = ARTICLE_META.indexOf(meta)
  const next = ARTICLE_META[(i + 1) % ARTICLE_META.length]

  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: meta.color }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: meta.color }}>
        <div className="game-title article-title">
          <Link to="/skaitykla" className="back">
            Į skaityklą
          </Link>
          <h1>{meta.title}</h1>
          <p>
            {meta.minutes} min. skaitymo · {meta.age}
          </p>
        </div>
        <article className="article">
          {article.body}
          <Quiz key={id} quiz={article.quiz} passed={passed} onPass={() => completeMission(READING_ID, id)} />
          <Link className="btn btn-big next-article" to={`/skaitykla/${next.id}`}>
            Kitas straipsnis: {next.title}
          </Link>
        </article>
      </main>
    </>
  )
}
