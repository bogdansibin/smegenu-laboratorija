import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GAMES } from '../games/registry'
import { useProgress, type Progress } from '../lib/progress'
import { Star } from './Art'
import { ARTICLE_META, READING_ID } from '../reading/meta'
import { TEST_META, TESTS_ID } from '../quiz/meta'
import { setSound, useSoundOn } from '../lib/sound'

export function countStars(progress: Progress) {
  const games = GAMES.reduce((n, g) => n + (progress[g.id]?.filter((m) => g.missions.some((x) => x.id === m)).length ?? 0), 0)
  const reading = progress[READING_ID]?.filter((id) => ARTICLE_META.some((a) => a.id === id)).length ?? 0
  const tests = progress[TESTS_ID]?.filter((id) => TEST_META.some((t) => t.id === id)).length ?? 0
  return games + reading + tests
}

export const TOTAL_STARS = GAMES.reduce((n, g) => n + g.missions.length, 0) + ARTICLE_META.length + TEST_META.length

export function useStarCount() {
  const progress = useProgress()
  return { got: countStars(progress), total: TOTAL_STARS }
}

const CLASS_KEY = 'smegenu-laboratorija:class-mode'

function useClassMode(): [boolean, () => void] {
  const [on, setOn] = useState(() => {
    try {
      return localStorage.getItem(CLASS_KEY) === '1'
    } catch {
      return false
    }
  })
  useEffect(() => {
    document.documentElement.classList.toggle('class-mode', on)
    try {
      localStorage.setItem(CLASS_KEY, on ? '1' : '0')
    } catch {
      /* storage may be unavailable */
    }
  }, [on])
  return [on, () => setOn((v) => !v)]
}

export default function Header() {
  const { got, total } = useStarCount()
  const [classMode, toggleClass] = useClassMode()
  const soundOn = useSoundOn()
  return (
    <header className="topbar">
      <Link to="/" className="logo">
        <svg width="36" height="36" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="6" width="26" height="22" rx="8" fill="#6a4cff" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="12" cy="17" r="3" fill="#fff" />
          <circle cx="20" cy="17" r="3" fill="#fff" />
          <path d="M16 6V2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        Smegenų laboratorija
      </Link>
      <nav className="nav">
        <NavLink to="/testai">Testai</NavLink>
        <NavLink to="/skaitykla">Skaitykla</NavLink>
        <NavLink to="/robotas">Mano robotas</NavLink>
        <NavLink to="/mokytojams">Mokytojams</NavLink>
        <button className={`nav-toggle${classMode ? ' on' : ''}`} aria-pressed={classMode} onClick={toggleClass}>
          Klasės ekranas
        </button>
        <button className={`nav-sound${soundOn ? ' on' : ''}`} aria-pressed={soundOn} aria-label="Garsai" title={soundOn ? 'Išjungti garsus' : 'Įjungti garsus'} onClick={() => setSound(!soundOn)} data-silent>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            {soundOn ? (
              <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
            ) : (
              <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
        <Link to="/robotas" className="starcount" aria-label={`Surinkta žvaigždučių: ${got} iš ${total}`}>
          <Star on size={26} />
          <b key={got} className="star-pop">{got}</b>&nbsp;/ {total}
        </Link>
      </nav>
    </header>
  )
}
