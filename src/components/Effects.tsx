import { useEffect, useRef } from 'react'
import { sound } from '../lib/sound'

const COLORS = ['#ffd23f', '#22d39a', '#ff5d73', '#6a4cff', '#46b3ff', '#ffa94d']

type Bit = { x: number; y: number; vx: number; vy: number; r: number; spin: number; a: number; c: string; life: number; shape: number }

const bits: Bit[] = []
let wake: (() => void) | null = null

const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Throws confetti from a point on screen (in CSS pixels). */
export function burst(x = innerWidth / 2, y = innerHeight / 3, count = 90, spread = 1) {
  if (still()) return
  for (let i = 0; i < count; i++) {
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3 * spread
    const sp = 5 + Math.random() * 9
    bits.push({
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      r: 4 + Math.random() * 5,
      spin: (Math.random() - 0.5) * 0.4,
      a: Math.random() * Math.PI,
      c: COLORS[i % COLORS.length],
      life: 1,
      shape: i % 3,
    })
  }
  wake?.()
}

/** One canvas over the whole page for confetti, plus the soft tap sound on every button. */
export default function Effects() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')!
    let raf = 0
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      cv.width = innerWidth * d
      cv.height = innerHeight * d
      g.setTransform(d, 0, 0, d, 0, 0)
    }
    size()
    const frame = () => {
      g.clearRect(0, 0, innerWidth, innerHeight)
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i]
        b.vy += 0.28
        b.vx *= 0.985
        b.x += b.vx
        b.y += b.vy
        b.a += b.spin
        b.life -= 0.006
        if (b.life <= 0 || b.y > innerHeight + 30) {
          bits.splice(i, 1)
          continue
        }
        g.save()
        g.globalAlpha = Math.min(1, b.life * 2)
        g.translate(b.x, b.y)
        g.rotate(b.a)
        g.fillStyle = b.c
        if (b.shape === 0) g.fillRect(-b.r, -b.r / 2, b.r * 2, b.r)
        else if (b.shape === 1) {
          g.beginPath()
          g.arc(0, 0, b.r * 0.7, 0, Math.PI * 2)
          g.fill()
        } else {
          g.beginPath()
          g.moveTo(0, -b.r)
          g.lineTo(b.r, b.r)
          g.lineTo(-b.r, b.r)
          g.fill()
        }
        g.restore()
      }
      raf = bits.length ? requestAnimationFrame(frame) : 0
    }
    wake = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const onStar = () => {
      sound.star()
      burst(innerWidth / 2, innerHeight * 0.85, 120)
    }
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('button, .btn, [role="switch"]')
      if (el && !el.hasAttribute('data-silent') && !(el as HTMLButtonElement).disabled) sound.tap()
    }
    addEventListener('resize', size)
    addEventListener('sl:star', onStar)
    document.addEventListener('click', onClick, true)
    return () => {
      cancelAnimationFrame(raf)
      wake = null
      removeEventListener('resize', size)
      removeEventListener('sl:star', onStar)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
