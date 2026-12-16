import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GAMES } from '../games/registry'
import { useProgress, type Progress } from '../lib/progress'
import { Star } from './Art'
import { ARTICLE_META, READING_ID } from '../reading/meta'

export function countStars(progress: Progress) {
  const games = GAMES.reduce((n, g) => n + (progress[g.id]?.filter((m) => g.missions.some((x) => x.id === m)).length ?? 0), 0)
  return games + (progress[READING_ID]?.filter((id) => ARTICLE_META.some((a) => a.id === id)).length ?? 0)
}

export const TOTAL_STARS = GAMES.reduce((n, g) => n + g.missions.length, 0) + ARTICLE_META.length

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
  return (
    <header className="topbar">
      <Link to="/" className="logo">
        <svg width="36" height="36" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="6" width="26" height="22" rx="8" fill="#2b4cff" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="12" cy="17" r="3" fill="#fff" />
          <circle cx="20" cy="17" r="3" fill="#fff" />
          <path d="M16 6V2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        Smegenų laboratorija
      </Link>
      <nav className="nav">
        <NavLink to="/skaitykla">Skaitykla</NavLink>
        <NavLink to="/robotas">Mano robotas</NavLink>
        <NavLink to="/mokytojams">Mokytojams</NavLink>
        <button className={`nav-toggle${classMode ? ' on' : ''}`} aria-pressed={classMode} onClick={toggleClass}>
          Klasės ekranas
        </button>
        <Link to="/robotas" className="starcount" aria-label={`Surinkta žvaigždučių: ${got} iš ${total}`}>
          <Star on size={26} />
          <b>{got}</b>&nbsp;/ {total}
        </Link>
      </nav>
    </header>
  )
}
