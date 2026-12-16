import type { ReactNode } from 'react'
import { useRobotLook, type RobotLook } from '../lib/robot'

const INK = '#1a1640'

const starPath = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? r * 0.45 : r
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`
  }).join('') + 'Z'

/** Robis, the site's robot guide, dressed in the parts the child picked. */
export function Robot({ size = 160, wave = false, look: given }: { size?: number; wave?: boolean; look?: RobotLook }) {
  const saved = useRobotLook()
  const look = given ?? saved
  const body = look.color
  const accent = body === '#ffcc1a' ? '#2b4cff' : '#ffcc1a'
  const line = { stroke: INK, strokeWidth: 5 }
  return (
    <svg className="robot" width={size} height={size * 1.28} viewBox="0 0 200 256" aria-hidden="true">
      <ellipse cx="100" cy="248" rx="62" ry="7" fill={INK} opacity=".18" />

      {look.legs === 'kojos' && (
        <g {...line}>
          <rect x="70" y="200" width="18" height="34" rx="6" fill="#c9c3d9" />
          <rect x="112" y="200" width="18" height="34" rx="6" fill="#c9c3d9" />
          <ellipse cx="76" cy="238" rx="17" ry="8" fill={accent} />
          <ellipse cx="124" cy="238" rx="17" ry="8" fill={accent} />
        </g>
      )}
      {look.legs === 'ratai' && (
        <g {...line}>
          <circle cx="76" cy="226" r="17" fill="#3a3566" />
          <circle cx="124" cy="226" r="17" fill="#3a3566" />
          <circle cx="76" cy="226" r="6" fill={accent} />
          <circle cx="124" cy="226" r="6" fill={accent} />
        </g>
      )}
      {look.legs === 'raketa' && (
        <g>
          <path d="M72 204q28 60 56 0z" fill="#ff8a3d" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M86 206q14 30 28 0z" fill="#ffcc1a" />
        </g>
      )}

      {look.extra !== 'karuna' && look.antenna === 'kamuoliukas' && (
        <g>
          <line x1="100" y1="34" x2="100" y2="12" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <circle cx="100" cy="12" r="10" fill={accent} {...line} />
        </g>
      )}
      {look.extra !== 'karuna' && look.antenna === 'dviguba' && (
        <g>
          <path d="M80 36L70 12M120 36l10-24" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <circle cx="70" cy="11" r="8" fill={accent} {...line} />
          <circle cx="130" cy="11" r="8" fill="#ff7ab6" {...line} />
        </g>
      )}
      {look.extra !== 'karuna' && look.antenna === 'sirdis' && (
        <g>
          <line x1="100" y1="34" x2="100" y2="20" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M100 22c-4-6-18-8-18 2 0 8 10 12 18 18 8-6 18-10 18-18 0-10-14-8-18-2z" transform="translate(0 -18)" fill="#ff4d3d" {...line} strokeLinejoin="round" />
        </g>
      )}
      {look.extra !== 'karuna' && look.antenna === 'zvaigzde' && (
        <g>
          <line x1="100" y1="34" x2="100" y2="20" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d={starPath(100, 13, 14)} fill="#ffcc1a" {...line} strokeLinejoin="round" />
        </g>
      )}

      <rect x="32" y="34" width="136" height="104" rx="34" fill={body} stroke={INK} strokeWidth="6" />
      <rect x="50" y="52" width="100" height="66" rx="22" fill="#e9f0ff" {...line} />

      <g className="robot-eyes">
      {look.eyes === 'apvalios' && (
        <g>
          <circle cx="78" cy="82" r="10" fill={INK} />
          <circle cx="122" cy="82" r="10" fill={INK} />
          <circle cx="81" cy="79" r="3.5" fill="#fff" />
          <circle cx="125" cy="79" r="3.5" fill="#fff" />
        </g>
      )}
      {look.eyes === 'laimingos' && <path d="M68 86q10-14 20 0M112 86q10-14 20 0" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />}
      {look.eyes === 'vizorius' && (
        <g>
          <rect x="58" y="70" width="84" height="24" rx="12" fill={INK} />
          <rect x="66" y="77" width="30" height="8" rx="4" fill="#5ce1e6" />
          <rect x="104" y="77" width="30" height="8" rx="4" fill="#5ce1e6" />
        </g>
      )}
      {look.eyes === 'zvaigzdes' && (
        <g strokeLinejoin="round">
          <path d={starPath(78, 82, 13)} fill="#ffcc1a" stroke={INK} strokeWidth="3.5" />
          <path d={starPath(122, 82, 13)} fill="#ffcc1a" stroke={INK} strokeWidth="3.5" />
        </g>
      )}
      </g>
      <path d="M84 102q16 12 32 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="104" r="6" fill="#ff7ab6" opacity=".8" />
      <circle cx="138" cy="104" r="6" fill="#ff7ab6" opacity=".8" />

      {look.extra === 'ausines' ? (
        <g>
          <path d="M34 78Q34 18 100 18t66 60" stroke={INK} strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M34 78Q34 18 100 18t66 60" stroke="#ff4d3d" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="16" y="62" width="24" height="46" rx="10" fill="#ff4d3d" {...line} />
          <rect x="160" y="62" width="24" height="46" rx="10" fill="#ff4d3d" {...line} />
        </g>
      ) : (
        <g>
          <rect x="22" y="70" width="14" height="34" rx="7" fill={accent} {...line} />
          <rect x="164" y="70" width="14" height="34" rx="7" fill={accent} {...line} />
        </g>
      )}
      {look.extra === 'karuna' && <path d="M62 38l-4-30 22 16 20-22 20 22 22-16-4 30z" fill="#ffcc1a" {...line} strokeLinejoin="round" />}

      <rect x="58" y="144" width="84" height="66" rx="20" fill={body} stroke={INK} strokeWidth="6" />
      <circle cx="100" cy="177" r="13" fill="#19c48a" {...line} />
      {look.extra === 'peteliske' && <path d="M100 146l-22-10v22zM100 146l22-10v22z" fill="#ff4d3d" {...line} strokeLinejoin="round" />}

      <g className={wave ? 'robot-wave' : undefined} style={{ transformOrigin: '146px 158px' }}>
        <path d="M146 158q30-8 34-44" stroke={INK} strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M146 158q30-8 34-44" stroke={body} strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="180" cy="110" r="11" fill={accent} {...line} />
      </g>
      <path d="M54 158q-24 10-26 40" stroke={INK} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M54 158q-24 10-26 40" stroke={body} strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="200" r="11" fill={accent} {...line} />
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
          <text x="168" y="128" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="800" fontSize="20" fill={INK}>…?</text>
        </>,
        '#ffa6cf',
      )
    default:
      return frame(null, '#ddd')
  }
}

/** A building on the city map. `kind` picks the shape, `color` the roof and trim. */
export function Building({ kind, color, size = 120, special }: { kind: number; color: string; size?: number; special?: 'library' | 'workshop' | 'tower' }) {
  const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const }
  const windows = (xs: number[], ys: number[]) =>
    xs.flatMap((x) => ys.map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="14" rx="3" fill="#bfe6ff" {...line} strokeWidth={3} />))
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" className="bld-art">
      <ellipse cx="60" cy="112" rx="48" ry="6" fill={INK} opacity=".18" />
      {special === 'library' && (
        <g>
          <rect x="14" y="52" width="92" height="58" fill="#fff" {...line} />
          <path d="M8 54L60 22l52 32z" fill={color} {...line} />
          {[26, 46, 66, 86].map((x) => (
            <rect key={x} x={x - 4} y="60" width="8" height="40" fill="#e4e0f5" stroke={INK} strokeWidth="3" />
          ))}
          <path d="M42 40h36l-4 6h-28z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="8" y="104" width="104" height="8" rx="2" fill={color} {...line} strokeWidth={3} />
        </g>
      )}
      {special === 'tower' && (
        <g>
          <rect x="38" y="40" width="44" height="70" fill="#fff" {...line} />
          <rect x="22" y="80" width="76" height="30" fill="#fff" {...line} />
          <path d="M32 42l28-26 28 26z" fill={color} {...line} />
          <line x1="60" y1="16" x2="60" y2="2" stroke={INK} strokeWidth="3" />
          <path className="tower-flag" d="M60 3h18l-5 5 5 5h-18z" fill="#ffd23f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="60" cy="58" r="11" fill="#ffd23f" stroke={INK} strokeWidth="3" />
          <text x="60" y="64" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="17" fill={INK}>?</text>
          <rect x="52" y="88" width="16" height="22" rx="8" fill={color} stroke={INK} strokeWidth="3" />
          {[30, 82].map((x) => (
            <rect key={x} x={x - 4} y="88" width="12" height="12" rx="3" fill="#bfe6ff" stroke={INK} strokeWidth="3" />
          ))}
        </g>
      )}
      {special === 'workshop' && (
        <g>
          <rect x="16" y="48" width="88" height="62" fill="#fff" {...line} />
          <path d="M16 50l22-18v18l22-18v18l22-18v18l22-18v18z" fill={color} {...line} />
          <rect x="34" y="70" width="52" height="40" rx="4" fill="#c9c3d9" {...line} />
          {[78, 86, 94, 102].map((y) => (
            <line key={y} x1="36" x2="84" y1={y} y2={y} stroke={INK} strokeWidth="2" />
          ))}
          <g transform="translate(92 22) rotate(30)">
            <circle r="11" fill="#ffcc1a" stroke={INK} strokeWidth="3" />
            <circle r="4" fill="#fff" stroke={INK} strokeWidth="2" />
          </g>
        </g>
      )}
      {!special && kind % 4 === 0 && (
        <g>
          <rect x="20" y="50" width="80" height="60" fill="#fff" {...line} />
          <path d="M12 54L60 16l48 38z" fill={color} {...line} />
          {windows([30, 76], [62])}
          <rect x="50" y="80" width="20" height="30" rx="3" fill={INK} />
        </g>
      )}
      {!special && kind % 4 === 1 && (
        <g>
          <rect x="38" y="34" width="44" height="76" fill="#fff" {...line} />
          <path d="M34 36a26 26 0 0 1 52 0z" fill={color} {...line} />
          <line x1="60" y1="10" x2="60" y2="2" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          {windows([46, 60], [46, 66])}
          <rect x="52" y="88" width="16" height="22" rx="3" fill={INK} />
        </g>
      )}
      {!special && kind % 4 === 2 && (
        <g>
          <rect x="82" y="20" width="14" height="40" fill={color} {...line} />
          <rect x="14" y="56" width="92" height="54" fill="#fff" {...line} />
          <path d="M14 58l23-22v22l23-22v22l23-22v22l23-22v22z" fill={color} {...line} />
          {windows([24, 53, 82], [70])}
          <rect x="50" y="90" width="20" height="20" rx="3" fill={INK} />
        </g>
      )}
      {!special && kind % 4 === 3 && (
        <g>
          <rect x="18" y="62" width="84" height="48" fill="#fff" {...line} />
          <path d="M18 64a42 42 0 0 1 84 0z" fill={color} {...line} />
          <path d="M60 30l20-14" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          {windows([28, 78], [74])}
          <rect x="50" y="84" width="20" height="26" rx="3" fill={INK} />
        </g>
      )}
    </svg>
  )
}
