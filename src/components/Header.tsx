import { Link } from 'react-router-dom'
import { GAMES } from '../games/registry'
import { useProgress } from '../lib/progress'
import { Star } from './Art'

export function useStarCount() {
  const progress = useProgress()
  const total = GAMES.reduce((n, g) => n + g.missions.length, 0)
  const got = GAMES.reduce((n, g) => n + (progress[g.id]?.filter((m) => g.missions.some((x) => x.id === m)).length ?? 0), 0)
  return { got, total }
}

export default function Header() {
  const { got, total } = useStarCount()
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
      <span className="starcount" aria-label={`Surinkta žvaigždučių: ${got} iš ${total}`}>
        <Star on size={26} />
        <b>{got}</b>&nbsp;/ {total}
      </span>
    </header>
  )
}
