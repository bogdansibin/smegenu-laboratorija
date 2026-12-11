import { useEffect, useMemo, useRef, useState } from 'react'
import type { GameProps } from './registry'
import { buildModel, END, generate, suggest, tokenize } from '../lib/ml/words'
import { makeRng } from '../lib/ml/rng'

const TRAINING = `Katė miega ant palangės. Katė mėgsta pieną. Katė gaudo pelę.
Šuo bėga į parką. Šuo mėgsta kaulą. Šuo loja ant katės.
Aš einu į mokyklą. Aš mėgstu ledus. Aš einu į parką su draugu.
Mano draugas mėgsta futbolą. Mano katė miega visą dieną.
Saulė šviečia ir paukščiai čiulba. Lyja, todėl aš lieku namie.
Robotas mokosi iš pavyzdžių. Robotas mėgsta skaičius.
Vakare aš skaitau knygą. Vakare katė žaidžia su kamuoliuku.`

const rand = makeRng(9)

export default function NextWord({ mission }: GameProps) {
  const [text, setText] = useState(TRAINING)
  const [sentence, setSentence] = useState<string[]>([])
  const [generated, setGenerated] = useState<string[]>([])
  const genCount = useRef(0)
  const model = useMemo(() => buildModel(text), [text])
  const prev = sentence.length ? sentence[sentence.length - 1] : END
  const options = suggest(model, prev, 4)
  const canEnd = options.some((o) => o.word === END)

  useEffect(() => {
    if (sentence.length >= 6) mission('build6')
  }, [sentence.length, mission])

  useEffect(() => {
    if (text.trim().length > TRAINING.length + 10) mission('teach')
  }, [text, mission])

  const gen = () => {
    const words = generate(model, rand)
    if (!words.length) return
    const s = words.join(' ')
    setGenerated((g) => [s.charAt(0).toUpperCase() + s.slice(1) + '.', ...g].slice(0, 5))
    genCount.current++
    if (genCount.current >= 3) mission('gen3')
  }

  const shown = sentence.join(' ')

  return (
    <div className="two-col">
      <div>
        <div className="panel">
          <h3>Sudėk sakinį iš pasiūlymų</h3>
          <p className="sentence" aria-live="polite">
            {shown ? shown.charAt(0).toUpperCase() + shown.slice(1) : <span className="hint">Pasirink pirmą žodį…</span>}
            <span className="caret" />
          </p>
          <div className="word-options">
            {options.map((o) => (
              <button
                key={o.word}
                className="btn word"
                onClick={() => {
                  if (o.word === END) setSentence([])
                  else setSentence((s) => [...s, o.word])
                }}
              >
                <span>{o.word === END ? 'Taškas (baigti)' : o.word}</span>
                <span className="bar">
                  <i style={{ width: `${Math.round(o.p * 100)}%` }} />
                </span>
                <small>{Math.round(o.p * 100)} %</small>
              </button>
            ))}
            {!options.length && <p className="hint">Modelis nežino, kas eina po šio žodžio. Pradėk iš naujo arba išmokyk jį daugiau sakinių.</p>}
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => setSentence((s) => s.slice(0, -1))} disabled={!sentence.length}>
              Atšaukti žodį
            </button>
            <button className="btn" onClick={() => setSentence([])} disabled={!sentence.length}>
              Iš naujo
            </button>
          </div>
          <p className="hint">
            Procentai rodo, kaip dažnai mokymo tekste šis žodis ėjo po žodžio „{prev === END ? 'sakinio pradžia' : prev}“.{canEnd ? ' Čia sakinys gali ir baigtis.' : ''}
          </p>
        </div>

        <div className="panel" style={{ marginTop: 20 }}>
          <h3>Leisk modeliui pačiam rašyti</h3>
          <button className="btn btn-go" onClick={gen}>
            Sugalvok sakinį
          </button>
          <ul className="gen-list">
            {generated.map((g, i) => (
              <li key={`${i}-${g}`}>{g}</li>
            ))}
          </ul>
          {generated.length > 0 && <p className="hint">Kartais išeina juokingai. Modelis žino tik, kas eina po ko, bet nesupranta, ką sako.</p>}
        </div>
      </div>

      <div className="panel">
        <h3>Mokymo tekstas</h3>
        <p className="hint">Modelis mokosi tik iš šito teksto. Pridėk savo sakinių ir pažiūrėk, kaip keičiasi pasiūlymai.</p>
        <textarea rows={14} value={text} onChange={(e) => setText(e.target.value)} aria-label="Mokymo tekstas" />
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn btn-ghost" onClick={() => setText(TRAINING)} disabled={text === TRAINING}>
            Grąžinti pradinį tekstą
          </button>
          <span className="hint">Skirtingų žodžių: {new Set(tokenize(text).filter((t) => t !== END)).size}</span>
        </div>
      </div>
    </div>
  )
}
