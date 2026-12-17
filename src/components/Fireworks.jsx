import { useEffect, useRef } from 'react'

const COLORS = ['#ffcf5c', '#ff5f9e', '#a78bfa', '#5ee7d7', '#ffffff', '#ff9a6b']

function makeRocket(w, h) {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]
  return {
    kind: 'rocket',
    x: w * (0.22 + Math.random() * 0.56),
    y: h * 0.97,
    px: w * (0.22 + Math.random() * 0.56),
    vx: (Math.random() - 0.5) * 0.7,
    vy: -(5.4 + Math.random() * 1.6),
    targetY: h * (0.16 + Math.random() * 0.3),
    life: 1,
    color,
    size: 2
  }
}

function explode(rocket, particles) {
  const count = 64 + Math.floor(Math.random() * 28)
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.12
    const speed = 1.5 + Math.random() * 3.6
    particles.push({
      kind: 'spark',
      x: rocket.x,
      y: rocket.y,
      px: rocket.x,
      py: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.008 + Math.random() * 0.009,
      color: Math.random() < 0.22 ? '#ffffff' : rocket.color,
      size: 1.1 + Math.random() * 1.6
    })
  }
}

/**
 * 轻量 Canvas 粒子烟花。burstKey 每变化一次就绽放一朵。
 * 无粒子时自动停止 rAF，兼顾性能。
 */
export default function Fireworks({ burstKey = 0 }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const rafRef = useRef(null)
  const lastBurstRef = useRef(burstKey)
  const ctxRef = useRef(null)
  const sizeRef = useRef({ w: 0, h: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    ctxRef.current = ctx

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      sizeRef.current = { w, h }
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = ctxRef.current
    if (!canvas || !ctx || burstKey === lastBurstRef.current) return
    lastBurstRef.current = burstKey

    const { w, h } = sizeRef.current
    if (w && h) particlesRef.current.push(makeRocket(w, h))

    if (rafRef.current) return

    const frame = () => {
      const { w: cw, h: ch } = sizeRef.current
      ctx.clearRect(0, 0, cw, ch)
      ctx.globalCompositeOperation = 'lighter'

      const next = []
      particlesRef.current.forEach((p) => {
        p.px = p.x
        p.py = p.y
        p.x += p.vx
        p.y += p.vy

        if (p.kind === 'rocket') {
          p.vy += 0.055
          if (p.y <= p.targetY || p.vy >= 0) {
            explode(p, next)
            return
          }
        } else {
          p.vy += 0.045
          p.vx *= 0.986
          p.vy *= 0.986
          p.life -= p.decay
          if (p.life <= 0) return
        }

        ctx.globalAlpha = Math.max(0, Math.min(1, p.life))
        ctx.strokeStyle = p.color
        ctx.lineWidth = p.size
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(p.px, p.py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2)
        ctx.fill()
        next.push(p)
      })

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      particlesRef.current = next

      if (next.length) {
        rafRef.current = requestAnimationFrame(frame)
      } else {
        rafRef.current = null
        ctx.clearRect(0, 0, cw, ch)
      }
    }
    rafRef.current = requestAnimationFrame(frame)
  }, [burstKey])

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    },
    []
  )

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}
