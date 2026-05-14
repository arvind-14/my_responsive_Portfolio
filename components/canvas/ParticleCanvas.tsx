'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  ox: number; oy: number   // origin (for drift-home)
  r: number
  a: number; ta: number
  hue: number              // 0=volt, 1=blue, 2=teal, 3=white
  trail: { x: number; y: number }[]
}

const HUES = [
  [200, 255, 0],
  [59,  130, 246],
  [45,  212, 191],
  [200, 200, 240],
]

export function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d', { alpha: true })
    if (!ctx) return

    let raf: number
    let W = 0, H = 0
    let ps: Particle[] = []
    let mx = -9999, my = -9999
    let clickX = -9999, clickY = -9999, clickPulse = 0

    const COUNT = () => Math.min(220, Math.floor(W * H / 5500))

    const makeParticle = (i: number, total: number): Particle => {
      const x = Math.random() * W
      const y = Math.random() * H
      return {
        x, y, ox: x, oy: y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2.2 + 0.4,
        a: Math.random() * 0.5 + 0.08,
        ta: Math.random() * 0.5 + 0.08,
        hue: Math.floor(Math.random() * 4),
        trail: [],
      }
    }

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight
      cv.width  = W * devicePixelRatio
      cv.height = H * devicePixelRatio
      cv.style.width  = W + 'px'
      cv.style.height = H + 'px'
      ctx.scale(devicePixelRatio, devicePixelRatio)
      const n = COUNT()
      ps = Array.from({ length: n }, (_, i) => makeParticle(i, n))
    }

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    const onClick = (e: MouseEvent) => {
      clickX = e.clientX; clickY = e.clientY; clickPulse = 1
      // Explode nearby particles
      ps.forEach(p => {
        const dx = p.x - e.clientX, dy = p.y - e.clientY
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 120) {
          const f = (120 - d) / 120 * 8
          p.vx += (dx / (d + 1)) * f
          p.vy += (dy / (d + 1)) * f
        }
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // Click ripple
      if (clickPulse > 0) {
        const progress = 1 - clickPulse
        const radius = progress * 160
        ctx.beginPath()
        ctx.arc(clickX, clickY, radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(200,255,0,${clickPulse * 0.4})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        clickPulse -= 0.03
        if (clickPulse < 0) clickPulse = 0
      }

      ps.forEach((p, i) => {
        const dx = mx - p.x, dy = my - p.y
        const d = Math.sqrt(dx * dx + dy * dy)
        const PULL_RADIUS = 200

        if (d < PULL_RADIUS) {
          // Attract toward cursor with nice magnetic feel
          const force = ((PULL_RADIUS - d) / PULL_RADIUS) ** 2 * 0.12
          p.vx += (dx / (d + 1)) * force
          p.vy += (dy / (d + 1)) * force
          p.ta = Math.min(0.95, 0.1 + (1 - d / PULL_RADIUS) * 0.85)
        } else {
          p.ta = 0.12 + Math.random() * 0.12
        }

        // Lerp opacity
        p.a += (p.ta - p.a) * 0.06

        // Damping + noise
        p.vx *= 0.965
        p.vy *= 0.965
        p.vx += (Math.random() - 0.5) * 0.025
        p.vy += (Math.random() - 0.5) * 0.025

        // Clamp speed
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (spd > 5) { p.vx = p.vx / spd * 5; p.vy = p.vy / spd * 5 }

        p.x += p.vx; p.y += p.vy

        // Wrap
        if (p.x < -10) p.x = W + 10
        if (p.x > W + 10) p.x = -10
        if (p.y < -10) p.y = H + 10
        if (p.y > H + 10) p.y = -10

        // Trail when moving fast
        if (spd > 1.5) {
          p.trail.push({ x: p.x, y: p.y })
          if (p.trail.length > 6) p.trail.shift()
        } else {
          p.trail = []
        }

        const [r, g, b] = HUES[p.hue]

        // Draw trail
        if (p.trail.length > 1) {
          for (let t = 1; t < p.trail.length; t++) {
            const alpha = (t / p.trail.length) * p.a * 0.4
            ctx.beginPath()
            ctx.moveTo(p.trail[t - 1].x, p.trail[t - 1].y)
            ctx.lineTo(p.trail[t].x, p.trail[t].y)
            ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`
            ctx.lineWidth = p.r * 0.6
            ctx.stroke()
          }
        }

        // Connection lines
        for (let j = i + 1; j < ps.length; j++) {
          const p2 = ps[j]
          const dx2 = p2.x - p.x, dy2 = p2.y - p.y
          const dist = Math.sqrt(dx2 * dx2 + dy2 * dy2)
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.1 * Math.min(p.a, p2.a)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(200,255,0,${alpha})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }

        // Glow when near cursor
        if (d < PULL_RADIUS * 0.5) {
          const glowA = (1 - d / (PULL_RADIUS * 0.5)) * 0.6
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5)
          grd.addColorStop(0, `rgba(${r},${g},${b},${glowA})`)
          grd.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2)
          ctx.fillStyle = grd
          ctx.fill()
        }

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},${p.a})`
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize',  resize, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('click', onClick)
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize',  resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
