import { useMemo, useState } from 'react'
import type { GameProps } from './registry'
import { BIASED_SET, EXAM, EXTRA_PHOTOS, FUR_NAMES, isCat, trainPetRobot, type Fur, type Pet } from '../lib/ml/bias'

const FUR: Record<Fur, string> = { oranzinis: '#ff9a3c', juodas: '#2b2840', baltas: '#f4f2fb', rudas: '#9a6440' }
const INK = '#1a1640'

export function PetPicture({ p, size = 84 }: { p: Pet; size?: number }) {
  const fur = FUR[p.fur]
  const eye = p.fur === 'juodas' ? '#ffcc1a' : INK
  const s = p.size === 'didelis' ? 1 : 0.82
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g transform={`translate(50 56) scale(${s}) translate(-50 -56)`}>
        {p.ears === 'stati' ? (
          <>
            <path d="M22 44L28 12l22 20z" fill={fur} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M78 44L72 12 50 32z" fill={fur} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <path d="M24 30q-16 6-12 36 10 2 16-14z" fill={fur} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M76 30q16 6 12 36-10 2-16-14z" fill={fur} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        )}
        <ellipse cx="50" cy="56" rx="32" ry="30" fill={fur} stroke={INK} strokeWidth="4" />
        <circle cx="38" cy="50" r="5" fill={eye} />
        <circle cx="62" cy="50" r="5" fill={eye} />
        {p.kind === 'kate' ? (
          <>
            <path d="M46 62h8l-4 5z" fill="#ff7ab6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M30 62h-16M30 67l-15 4M70 62h16M70 67l15 4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="50" cy="68" rx="13" ry="10" fill="#fff" opacity=".55" />
            <ellipse cx="50" cy="63" rx="6" ry="4.5" fill={INK} />
            <path d="M50 68v5" stroke={INK} strokeWidth="2.5" />
          </>
        )}
      </g>
    </svg>
  )
}

const label = (p: Pet) => `${p.kind === 'kate' ? 'Katė' : 'Šuo'}, ${FUR_NAMES[p.fur]}`

const WHY = [
  { text: 'Robotas pavargo nuo mokymosi.', ok: false },
  { text: 'Albume visos katės buvo oranžinės, todėl robotas manė, kad katė = oranžinė.', ok: true },
  { text: 'Juodos katės iš tikrųjų nėra katės.', ok: false },
]

export default function BiasedRobot({ mission }: GameProps) {
  const [album, setAlbum] = useState<Pet[]>(BIASED_SET)
  const [pool, setPool] = useState<Pet[]>(EXTRA_PHOTOS)
  const [exam, setExam] = useState<boolean[] | null>(null)
  const [answer, setAnswer] = useState<number | null>(null)
  const robot = useMemo(() => trainPetRobot(album), [album])

  const runExam = () => {
    const res = EXAM.map((p) => isCat(robot, p) === (p.kind === 'kate'))
    setExam(res)
    if (res.some((r) => !r)) mission('found')
    else if (album.length > BIASED_SET.length) mission('fix')
  }

  const add = (i: number) => {
    setAlbum((a) => [...a, pool[i]])
    setPool((p) => p.filter((_, k) => k !== i))
    setExam(null)
  }

  const right = exam?.filter(Boolean).length ?? 0

  return (
    <div className="bias">
      <div className="two-col">
        <div className="panel">
          <h3>Mokymo albumas ({album.length} nuotraukų)</h3>
          <p className="hint">Iš šių nuotraukų robotas mokosi atskirti kates nuo šunų. Pažiūrėk atidžiai: ar nieko keisto?</p>
          <div className="pets">
            {album.map((p, i) => (
              <figure key={i} className={`pet pet-${p.kind}`}>
                <PetPicture p={p} size={64} />
                <figcaption>{p.kind === 'kate' ? 'Katė' : 'Šuo'}</figcaption>
              </figure>
            ))}
          </div>
          {pool.length > 0 && (
            <>
              <h3 style={{ marginTop: 14 }}>Pridėk naujų nuotraukų</h3>
              <div className="pets">
                {pool.map((p, i) => (
                  <button key={i} className="pet pet-add" onClick={() => add(i)} aria-label={`Pridėti: ${label(p)}`}>
                    <PetPicture p={p} size={56} />
                    <span>+ {p.kind === 'kate' ? 'Katė' : 'Šuo'}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="panel">
          <h3>Roboto egzaminas</h3>
          <p className="hint">Robotas mato tik kailio spalvą, ausis ir dydį. Patikrink, ar jis teisingai atpažįsta naujus gyvūnus.</p>
          <button className="btn btn-go" onClick={runExam} style={{ margin: '6px 0 12px' }}>
            {exam ? 'Laikyti egzaminą iš naujo' : 'Laikyti egzaminą'}
          </button>
          <div className="pets exam">
            {EXAM.map((p, i) => {
              const ok = exam?.[i]
              const said = exam ? (isCat(robot, p) ? 'Katė' : 'Šuo') : '?'
              return (
                <figure key={i} className={`pet ${exam ? (ok ? 'pet-ok' : 'pet-bad') : ''}`}>
                  <PetPicture p={p} size={64} />
                  <figcaption>
                    Robotas: <b>{said}</b>
                  </figcaption>
                </figure>
              )
            })}
          </div>
          {exam && (
            <p className="say" aria-live="polite">
              {right === EXAM.length ? 'Visi atsakymai teisingi!' : `Teisingai ${right} iš ${EXAM.length}. Raudonai pažymėti suklydimai.`}
            </p>
          )}
          {exam && right < EXAM.length && (
            <div className="why">
              <h3>Kodėl robotas suklydo?</h3>
              {WHY.map((w, i) => (
                <button
                  key={i}
                  className={`btn why-opt${answer === i ? (w.ok ? ' why-right' : ' why-wrong') : ''}`}
                  onClick={() => {
                    setAnswer(i)
                    if (w.ok) mission('why')
                  }}
                >
                  {w.text}
                </button>
              ))}
              {answer !== null && (
                <p>
                  {WHY[answer].ok
                    ? 'Teisingai! Tai vadinama šališkumu. Pridėk į albumą įvairių spalvų kačių ir šunų, tada laikyk egzaminą iš naujo.'
                    : 'Ne visai. Pažiūrėk, kokios spalvos yra visos katės albume.'}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
