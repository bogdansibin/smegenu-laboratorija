import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; glow: number; r: number }
type Spark = { a: number; b: number; t: number }

const LINK = 130

/**
 * The living background of the home hero: neurons drift, connect to near neighbours
 * and pass signals along. Moving the pointer fires the neurons under it.
 */
export default function NeuralSky() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let nodes: Node[] = []
    const sparks: Spark[] = []
    let raf = 0
    let visible = true
    let last = 0

    const build = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * d
      cv.height = h * d
      g.setTransform(d, 0, 0, d, 0, 0)
      const n = Math.round(Math.min(110, Math.max(28, (w * h) / 11000)))
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        glow: 0,
        r: 1.6 + Math.random() * 2.2,
      }))
    }

    const neighbours = (i: number) => {
      const out: number[] = []
      const a = nodes[i]
      nodes.forEach((b, j) => {
        if (j !== i && Math.hypot(a.x - b.x, a.y - b.y) < LINK) out.push(j)
      })
      return out
    }

    const fire = (i: number) => {
      nodes[i].glow = 1
      const nb = neighbours(i)
      for (const j of nb) if (Math.random() < 0.45 && sparks.length < 70) sparks.push({ a: i, b: j, t: 0 })
    }

    const draw = (dt: number) => {
      g.clearRect(0, 0, w, h)
      for (const n of nodes) {
        n.x += n.vx * dt
        n.y += n.vy * dt
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
        n.glow = Math.max(0, n.glow - 0.012 * dt)
      }
      g.lineWidth = 1
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist > LINK) continue
          const k = 1 - dist / LINK
          const hot = Math.max(a.glow, b.glow)
          g.strokeStyle = `rgba(${hot > 0.05 ? '255,210,63' : '215,208,255'},${(0.22 + hot * 0.6) * k})`
          g.beginPath()
          g.moveTo(a.x, a.y)
          g.lineTo(b.x, b.y)
          g.stroke()
        }
      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s]
        sp.t += 0.035 * dt
        const a = nodes[sp.a]
        const b = nodes[sp.b]
        if (sp.t >= 1) {
          sparks.splice(s, 1)
          if (b.glow < 0.3 && Math.random() < 0.6) fire(sp.b)
          continue
        }
        const x = a.x + (b.x - a.x) * sp.t
        const y = a.y + (b.y - a.y) * sp.t
        g.fillStyle = '#ffd23f'
        g.shadowColor = '#ffd23f'
        g.shadowBlur = 10
        g.beginPath()
        g.arc(x, y, 2.6, 0, Math.PI * 2)
        g.fill()
        g.shadowBlur = 0
      }
      for (const n of nodes) {
        g.fillStyle = n.glow > 0.05 ? `rgba(255,${200 + n.glow * 40},${80 + n.glow * 60},${0.5 + n.glow * 0.5})` : 'rgba(225,220,255,.85)'
        g.beginPath()
        g.arc(n.x, n.y, n.r + n.glow * 3, 0, Math.PI * 2)
        g.fill()
      }
    }

    const loop = (t: number) => {
      const dt = Math.min(3, last ? (t - last) / 16.7 : 1)
      last = t
      if (Math.random() < 0.012 * dt && nodes.length) fire(Math.floor(Math.random() * nodes.length))
      draw(dt)
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    const onMove = (e: PointerEvent) => {
      const box = cv.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      nodes.forEach((n, i) => {
        if (n.glow < 0.2 && Math.hypot(n.x - x, n.y - y) < 46) fire(i)
      })
    }

    build()
    if (reduce) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }
    const host = cv.parentElement!
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf && !reduce) {
        last = 0
        raf = requestAnimationFrame(loop)
      }
    })
    io.observe(cv)
    const ro = new ResizeObserver(() => {
      build()
      if (reduce) draw(0)
    })
    ro.observe(cv)
    if (!reduce) host.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="neural-sky" aria-hidden="true" />
}
