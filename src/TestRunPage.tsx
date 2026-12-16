import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from './components/Header'
import { Robot, Star } from './components/Art'
import { Medal, MEDAL_NAME } from './components/Medal'
import { burst } from './components/Effects'
import { CHALLENGE, STAR_AT, TEST_META, TESTS_ID, loadBest, medalFor, saveBest } from './quiz/meta'
import { ALL_QUESTIONS, QUESTIONS } from './quiz/tests'
import { bestStreak, buildRun, type RunItem } from './quiz/run'
import { completeMission } from './lib/progress'
import { sound } from './lib/sound'

const LETTERS = ['A', 'B', 'C', 'D']

function useCountUp(target: number, run: boolean) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900)
      setN(Math.round(target * (1 - (1 - k) ** 3)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, run])
  return n
}

export default function TestRunPage() {
  const { id = '' } = useParams()
  const meta = TEST_META.find((t) => t.id === id)
  const isChallenge = id === CHALLENGE.id
  const title = meta?.title ?? (isChallenge ? CHALLENGE.title : '')
  const color = meta?.color ?? '#6a4cff'
  const pool = meta ? QUESTIONS[meta.id] : isChallenge ? ALL_QUESTIONS : null

  const [stage, setStage] = useState<'intro' | 'play' | 'done'>('intro')
  const [run, setRun] = useState<RunItem[]>([])
  const [at, setAt] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [newBest, setNewBest] = useState(false)
  const optRefs = useRef<(HTMLButtonElement | null)[]>([])
  const nextRef = useRef<HTMLButtonElement>(null)
  const best = useMemo(() => loadBest()[id], [id, stage])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (title) document.title = `${title} · Smegenų laboratorija`
    return () => {
      document.title = 'Smegenų laboratorija'
    }
  }, [title])

  const start = useCallback(() => {
    if (!pool) return
    setRun(buildRun(pool, Math.random, isChallenge ? CHALLENGE.size : undefined))
    setAt(0)
    setPicked(null)
    setAnswers([])
    setNewBest(false)
    setStage('play')
    sound.whoosh()
  }, [pool, isChallenge])

  const item = run[at]
  const right = answers.filter(Boolean).length
  let streak = 0
  for (let i = answers.length - 1; i >= 0 && answers[i]; i--) streak++

  const choose = (k: number) => {
    if (picked !== null || !item) return
    setPicked(k)
    const ok = k === item.correct
    setAnswers((a) => [...a, ok])
    if (ok) {
      sound.good()
      const box = optRefs.current[k]?.getBoundingClientRect()
      if (box) burst(box.left + box.width / 2, box.top + box.height / 2, streak >= 2 ? 40 : 18, 0.6)
    } else {
      sound.bad()
    }
    requestAnimationFrame(() => nextRef.current?.focus())
  }

  const next = () => {
    if (at + 1 < run.length) {
      setAt(at + 1)
      setPicked(null)
      sound.whoosh()
      requestAnimationFrame(() => optRefs.current[0]?.focus())
      return
    }
    const total = run.length
    setNewBest(saveBest(id, right))
    setStage('done')
    const earned = meta && right / total >= STAR_AT && completeMission(TESTS_ID, meta.id)
    if (!earned && medalFor(right, total)) {
      sound.fanfare()
      burst(innerWidth / 2, innerHeight / 3, 70)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    if (stage !== 'play') return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
      const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase())
      if (picked === null && k >= 0 && item && k < item.options.length) {
        e.preventDefault()
        choose(k)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  const total = run.length
  const shown = useCountUp(right, stage === 'done')

  if (!pool) {
    return (
      <>
        <div className="hero hero-slim">
          <Header />
        </div>
        <main className="page">
          <h1>Tokio testo nėra</h1>
          <Link className="btn" to="/testai">
            Visi testai
          </Link>
        </main>
      </>
    )
  }

  const medal = stage === 'done' ? medalFor(right, total) : null
  const verdict =
    right === total
      ? 'Tobula! Visi atsakymai teisingi.'
      : medal === 'sidabras'
        ? 'Puikiai! Tu tikrai išmanai šią temą.'
        : medal === 'bronza'
          ? 'Gerai! Dar truputį – ir bus žvaigždutė.'
          : 'Gera pradžia! Perskaityk paaiškinimus ir bandyk dar kartą.'

  return (
    <>
      <div className="hero hero-slim" style={{ ['--c' as string]: color }}>
        <Header />
      </div>
      <main className="page" style={{ ['--c' as string]: color }}>
        <div className="game-title">
          <Link to="/testai" className="back">
            Visi testai
          </Link>
          <h1>{title}</h1>
          {stage === 'play' && (
            <div className="qbar" aria-label={`Klausimas ${at + 1} iš ${total}`}>
              {run.map((_, i) => (
                <i key={i} className={i < answers.length ? (answers[i] ? 'ok' : 'no') : i === at ? 'now' : undefined} />
              ))}
            </div>
          )}
        </div>

        {stage === 'intro' && (
          <section className="test-intro">
            <Robot size={130} wave />
            <div>
              <h2>{isChallenge ? `${CHALLENGE.size} atsitiktinių klausimų iš visų testų` : meta!.blurb}</h2>
              <ul className="ticks">
                <li>{isChallenge ? CHALLENGE.size : 10} klausimų, laiko neribojama.</li>
                <li>Po kiekvieno atsakymo pamatysi, kodėl jis teisingas.</li>
                {meta ? <li>Bent 8 teisingi atsakymai – žvaigždutė ir sidabro medalis, visi 10 – aukso.</li> : <li>Pagerink savo rekordą!</li>}
                <li>Galima atsakyti klavišais 1–4 arba A–D.</li>
              </ul>
              {best !== undefined && <p className="hint">Tavo geriausias rezultatas: {best} / {isChallenge ? CHALLENGE.size : 10}</p>}
              <button className="btn btn-big btn-go" onClick={start} data-silent>
                Pradėti testą
              </button>
            </div>
          </section>
        )}

        {stage === 'play' && item && (
          <section className="qcard" key={at} aria-live="polite">
            <div className="qhead">
              <span className="qnum">
                {at + 1} / {total}
              </span>
              {streak >= 2 && (
                <span className="streak" key={streak}>
                  Serija ×{streak}
                </span>
              )}
            </div>
            <h2 className="qtext">{item.q}</h2>
            <div className={`qopts${item.tf ? ' qopts-tf' : ''}`}>
              {item.options.map((o, k) => {
                const state = picked === null ? '' : k === item.correct ? ' right' : k === picked ? ' wrong' : ' dim'
                return (
                  <button
                    key={o}
                    ref={(el) => (optRefs.current[k] = el)}
                    className={`qopt${state}`}
                    onClick={() => choose(k)}
                    disabled={picked !== null}
                    data-silent
                  >
                    <span className="qkey">{item.tf ? (k === 0 ? '✓' : '✗') : LETTERS[k]}</span>
                    <span>{o}</span>
                  </button>
                )
              })}
            </div>
            {picked !== null && (
              <div className={`qwhy ${picked === item.correct ? 'ok' : 'no'}`}>
                <b>{picked === item.correct ? 'Teisingai!' : `Ne visai. Teisingas atsakymas: ${item.options[item.correct]}`}</b>
                <p>{item.why}</p>
                <button ref={nextRef} className="btn btn-big btn-go" onClick={next}>
                  {at + 1 < total ? 'Kitas klausimas' : 'Žiūrėti rezultatą'}
                </button>
              </div>
            )}
          </section>
        )}

        {stage === 'done' && (
          <section className="result">
            <div className="result-medal">{medal ? <Medal kind={medal} size={150} /> : <Robot size={140} />}</div>
            <div>
              <p className="result-score">
                <b>{shown}</b> / {total}
              </p>
              <h2>{verdict}</h2>
              <p className="result-meta">
                {medal && <span>{MEDAL_NAME[medal]}</span>}
                <span>Ilgiausia serija: {bestStreak(answers)}</span>
                {newBest && <span className="result-new">Naujas rekordas!</span>}
                {meta && right / total >= STAR_AT && (
                  <span className="result-star">
                    <Star on size={22} /> Žvaigždutė
                  </span>
                )}
              </p>
              <div className="row">
                <button className="btn btn-big btn-go" onClick={start} data-silent>
                  Bandyti dar kartą
                </button>
                <Link className="btn btn-big" to="/testai">
                  Kiti testai
                </Link>
              </div>
            </div>
            {answers.some((a) => !a) && (
              <div className="review">
                <h3>Verta pakartoti</h3>
                <ul>
                  {run.map((r, i) =>
                    answers[i] ? null : (
                      <li key={i}>
                        <b>{r.q}</b>
                        <span>Teisingai: {r.options[r.correct]}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  )
}
