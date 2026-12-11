import type { ReactNode } from 'react'

const INK = '#1a1640'

/** Robis, the site's robot guide. */
export function Robot({ size = 160, wave = false }: { size?: number; wave?: boolean }) {
  return (
    <svg className="robot" width={size} height={size * 1.15} viewBox="0 0 200 230" aria-hidden="true">
      <ellipse cx="100" cy="220" rx="62" ry="8" fill={INK} opacity=".18" />
      <line x1="100" y1="34" x2="100" y2="12" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="12" r="10" fill="#ffcc1a" stroke={INK} strokeWidth="5" />
      <rect x="32" y="34" width="136" height="104" rx="34" fill="#2b4cff" stroke={INK} strokeWidth="6" />
      <rect x="50" y="52" width="100" height="66" rx="22" fill="#e9f0ff" stroke={INK} strokeWidth="5" />
      <circle cx="78" cy="82" r="10" fill={INK} />
      <circle cx="122" cy="82" r="10" fill={INK} />
      <circle cx="81" cy="79" r="3.5" fill="#fff" />
      <circle cx="125" cy="79" r="3.5" fill="#fff" />
      <path d="M84 102q16 12 32 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="104" r="6" fill="#ff7ab6" opacity=".8" />
      <circle cx="138" cy="104" r="6" fill="#ff7ab6" opacity=".8" />
      <rect x="22" y="70" width="14" height="34" rx="7" fill="#ffcc1a" stroke={INK} strokeWidth="5" />
      <rect x="164" y="70" width="14" height="34" rx="7" fill="#ffcc1a" stroke={INK} strokeWidth="5" />
      <rect x="58" y="144" width="84" height="66" rx="20" fill="#2b4cff" stroke={INK} strokeWidth="6" />
      <circle cx="100" cy="177" r="13" fill="#19c48a" stroke={INK} strokeWidth="5" />
      <g className={wave ? 'robot-wave' : undefined} style={{ transformOrigin: '146px 158px' }}>
        <path d="M146 158q30-8 34-44" stroke={INK} strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M146 158q30-8 34-44" stroke="#2b4cff" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="180" cy="110" r="11" fill="#ffcc1a" stroke={INK} strokeWidth="5" />
      </g>
      <path d="M54 158q-24 10-26 40" stroke={INK} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M54 158q-24 10-26 40" stroke="#2b4cff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="200" r="11" fill="#ffcc1a" stroke={INK} strokeWidth="5" />
    </svg>
  )
}

export function Star({ on, size = 22 }: { on: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="star">
      <path
        d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"
        fill={on ? '#ffcc1a' : 'transparent'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const apple = (x: number, y: number, r = 11) => (
  <g key={`a${x}${y}`}>
    <circle cx={x} cy={y} r={r} fill="#ff4d3d" stroke={INK} strokeWidth="3" />
    <ellipse cx={x + r * 0.5} cy={y - r * 1.05} rx={r * 0.55} ry={r * 0.28} fill="#19c48a" stroke={INK} strokeWidth="2.5" transform={`rotate(-25 ${x + r * 0.5} ${y - r * 1.05})`} />
  </g>
)
const berry = (x: number, y: number, r = 9) => <circle key={`b${x}${y}`} cx={x} cy={y} r={r} fill="#2b4cff" stroke={INK} strokeWidth="3" />

/** Box art for each game on the shelf. */
export function Cover({ id }: { id: string }) {
  const frame = (children: ReactNode, bg: string) => (
    <svg viewBox="0 0 240 150" className="cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="150" fill={bg} />
      {children}
    </svg>
  )
  switch (id) {
    case 'vaisiai':
      return frame(
        <>
          <path d="M0 150V60q60 10 110 60t130-40v70z" fill="#fff" opacity=".35" />
          <path d="M0 60q60 10 110 60t130-40" stroke={INK} strokeWidth="4" fill="none" strokeDasharray="10 8" />
          {[apple(40, 32), apple(78, 50, 13), apple(130, 30), apple(185, 22, 10)]}
          {[berry(40, 110), berry(70, 128, 8), berry(150, 120), berry(196, 108, 10), berry(214, 134, 7)]}
        </>,
        '#ff8a7a',
      )
    case 'neuronas':
      return frame(
        <>
          {[34, 75, 116].map((y, i) => (
            <g key={y}>
              <line x1="44" y1={y} x2="160" y2="75" stroke={INK} strokeWidth={[8, 4, 6][i]} strokeLinecap="round" />
              <circle cx="40" cy={y} r="14" fill={i === 1 ? '#fff' : '#ff4d3d'} stroke={INK} strokeWidth="4" />
            </g>
          ))}
          <circle cx="170" cy="75" r="40" fill="#19c48a" stroke={INK} strokeWidth="5" />
          <circle cx="158" cy="66" r="5" fill={INK} />
          <circle cx="182" cy="66" r="5" fill={INK} />
          <path d="M155 86q15 13 30 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        </>,
        '#ffd84d',
      )
    case 'piesiniai':
      return frame(
        <>
          <rect x="30" y="18" width="120" height="114" rx="14" fill="#fff" stroke={INK} strokeWidth="4" />
          <circle cx="90" cy="75" r="34" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeDasharray="190 30" />
          <path d="M168 40l46 46M214 40l-46 46" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
          <path d="M168 40l46 46M214 40l-46 46" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
          <g transform="rotate(35 190 115)">
            <rect x="150" y="106" width="70" height="18" rx="4" fill="#ffcc1a" stroke={INK} strokeWidth="4" />
            <path d="M220 106l18 9-18 9z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </g>
        </>,
        '#cfc4ff',
      )
    case 'labirintas':
      return frame(
        <>
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 7 }, (_, c) => (
              <rect key={`${r}${c}`} x={10 + c * 32} y={8 + r * 34} width="30" height="32" rx="6" fill={(r * 7 + c) % 5 === 2 ? INK : '#fff'} opacity={(r * 7 + c) % 5 === 2 ? 1 : 0.55} />
            )),
          )}
          <path d="M26 24h64v68h96v34" stroke="#ffcc1a" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="2 10" />
          <g transform="translate(26 26)">
            <circle cx="-8" cy="-10" r="7" fill="#c9c3d9" stroke={INK} strokeWidth="3" />
            <circle cx="8" cy="-10" r="7" fill="#c9c3d9" stroke={INK} strokeWidth="3" />
            <ellipse cx="0" cy="2" rx="13" ry="12" fill="#c9c3d9" stroke={INK} strokeWidth="3" />
            <circle cx="-4" cy="0" r="2" fill={INK} />
            <circle cx="4" cy="0" r="2" fill={INK} />
          </g>
          <path d="M172 136l28-24 4 24z" fill="#ffcc1a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </>,
        '#5fe0b2',
      )
    case 'akmuo':
      return frame(
        <>
          <path d="M28 100q-6-38 26-46t44 22q8 34-22 40t-48-16z" fill="#c9c3d9" stroke={INK} strokeWidth="4" />
          <rect x="96" y="30" width="56" height="74" rx="6" fill="#fff" stroke={INK} strokeWidth="4" transform="rotate(8 124 67)" />
          <g stroke={INK} strokeWidth="4">
            <ellipse cx="184" cy="108" rx="12" ry="16" fill="#ff4d3d" />
            <ellipse cx="212" cy="104" rx="12" ry="16" fill="#ff4d3d" />
            <path d="M188 92l22-60M206 90l-10-62" strokeWidth="6" strokeLinecap="round" />
          </g>
        </>,
        '#7a90ff',
      )
    case 'zodziai':
      return frame(
        <>
          <path d="M18 22h150a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H60l-22 18v-18H18a14 14 0 0 1-14-14V36a14 14 0 0 1 14-14z" fill="#fff" stroke={INK} strokeWidth="4" />
          {[[22, 40, 44], [72, 40, 60], [138, 40, 30], [22, 60, 70]].map(([x, y, w]) => (
            <rect key={`${x}${y}`} x={x} y={y} width={w} height="14" rx="7" fill={INK} opacity=".8" />
          ))}
          <rect x="100" y="60" width="54" height="14" rx="7" fill="#ffcc1a" stroke={INK} strokeWidth="3" />
          <path d="M120 100h96a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-96a12 12 0 0 1-12-12v-18a12 12 0 0 1 12-12z" fill="#ffcc1a" stroke={INK} strokeWidth="4" />
          <text x="168" y="128" textAnchor="middle" fontFamily="Baloo 2, sans-serif" fontWeight="800" fontSize="20" fill={INK}>…?</text>
        </>,
        '#ffa6cf',
      )
    default:
      return frame(null, '#ddd')
  }
}
