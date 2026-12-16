import { Link } from 'react-router-dom'
import Header from './components/Header'
import { Building } from './components/Art'
import { CATEGORIES, GAMES } from './games/registry'

export default function TeacherPage() {
  return (
    <>
      <div className="hero hero-slim">
        <Header />
      </div>
      <main className="page teacher">
        <div className="game-title" style={{ background: 'var(--sun)' }}>
          <Link to="/" className="back">
            Į DI miestą
          </Link>
          <h1>Mokytojams</h1>
          <p>Kiekvienam iš {GAMES.length} žaidimų yra 45 minučių pamokos planas ir klausimai diskusijai.</p>
        </div>

        <section className="teacher-intro">
          <div className="panel">
            <h2>Kaip naudoti klasėje</h2>
            <ul className="ticks">
              <li>Veikia bet kurioje naujoje naršyklėje, kompiuteryje, planšetėje ar interaktyvioje lentoje. Nieko diegti nereikia.</li>
              <li>Nereikia paskyrų, prisijungimų ir el. pašto adresų. Niekas niekur nesiunčiama, todėl nereikia tėvų sutikimų dėl duomenų.</li>
              <li>Mokinių žvaigždutės saugomos tik jų naršyklėje. Bendrame kompiuteryje pamokos pabaigoje spauskite „Pradėti iš naujo“ pradiniame puslapyje.</li>
              <li>Viršuje esantis mygtukas <b>„Klasės ekranas“</b> padidina visą puslapį interaktyviai lentai ar projektoriui.</li>
            </ul>
          </div>
          <div className="panel">
            <h2>Siūloma tvarka</h2>
            <ol className="order">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <b>{c.title}.</b> {GAMES.filter((g) => g.category === c.id).map((g) => g.title).join(', ')}.
                </li>
              ))}
            </ol>
            <p className="hint">
              Pamokos pabaigai tinka <Link to="/testai">žinių testai</Link>: dešimt klausimų su paaiškinimais, juos galima spręsti visa klase klasės ekrano režimu. Garsus galima išjungti garsiakalbio mygtuku viršuje. Prie pamokų tinka ir <Link to="/skaitykla">Skaitykla</Link>: šeši trumpi straipsniai su viktorinomis (pvz., namų darbams) ir <Link to="/zodynas">žodynėlis</Link>. Straipsnis „Protingai ir
              saugiai su DI“ tinka klasės valandėlei.
            </p>
            <p className="hint">Jei laiko tik vienai pamokai, rinkitės „Vaisių rūšiuoklę“ ir „Šališką robotą“: pirmas parodo, kaip DI mokosi, antras – kodėl duomenys svarbūs.</p>
          </div>
        </section>

        <div className="lessons">
          {GAMES.map((g, i) => (
            <article key={g.id} className="lesson panel" style={{ ['--c' as string]: g.color }}>
              <header className="lesson-head">
                <Building kind={i} color={g.color} size={84} />
                <div>
                  <h2>{g.title}</h2>
                  <p className="hint">
                    Amžius {g.age} m. Dalykai: {g.lesson.subjects}.
                  </p>
                </div>
              </header>
              <p>
                <b>Tikslas.</b> {g.lesson.goal}
              </p>
              <h3>Pamokos eiga</h3>
              <ol className="plan">
                {g.lesson.plan.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <h3>Klausimai diskusijai</h3>
              <ul className="ticks">
                {g.lesson.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <Link className="btn" to={`/zaidimas/${g.id}`}>
                Atidaryti žaidimą
              </Link>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
