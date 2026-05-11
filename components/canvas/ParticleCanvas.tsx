'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  targetOpacity: number
  color: string
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let particles: Particle[] = []
    let mouse = { x: -1000, y: -1000 }
    let scrollY = 0

    const colors = ['#7b6ef6', '#4facfe', '#00f5d4', '#ffffff']

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 12000))

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 1.5 + 0.3,
          opacity: Math.random() * 0.4 + 0.05,
          targetOpacity: Math.random() * 0.4 + 0.05,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const onScroll = () => {
      scrollY = window.scrollY
    }

    const drawGrid = () => {
      const gridSize = 80
      ctx.strokeStyle = 'rgba(255,255,255,0.015)'
      ctx.lineWidth = 0.5

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      drawGrid()

      particles.forEach((p, i) => {
        // Mouse interaction
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = 180

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist
          p.vx -= (dx / dist) * force * 0.08
          p.vy -= (dy / dist) * force * 0.08
          p.targetOpacity = Math.min(0.9, p.targetOpacity + force * 0.3)
        } else {
          p.targetOpacity = Math.random() * 0.3 + 0.05
        }

        p.opacity += (p.targetOpacity - p.opacity) * 0.05

        // Velocity damping
        p.vx *= 0.97
        p.vy *= 0.97

        // Subtle drift
        p.vx += (Math.random() - 0.5) * 0.02
        p.vy += (Math.random() - 0.5) * 0.02

        // Clamp velocity
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.5) {
          p.vx = (p.vx / speed) * 1.5
          p.vy = (p.vy / speed) * 1.5
        }

        p.x += p.vx
        p.y += p.vy

        // Wrap around
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        // Draw connections
        particles.slice(i + 1).forEach((p2) => {
          const dx2 = p2.x - p.x
          const dy2 = p2.y - p.y
          const d = Math.sqrt(dx2 * dx2 + dy2 * dy2)
          if (d < 100) {
            const alpha = (1 - d / 100) * 0.08
            ctx.strokeStyle = `rgba(123, 110, 246, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color.replace(')', `, ${p.opacity})`).replace('rgb', 'rgba').replace('#', 'rgba(').replace('rgba(7b6ef6', 'rgba(123,110,246').replace('rgba(4facfe', 'rgba(79,172,254').replace('rgba(00f5d4', 'rgba(0,245,212').replace('rgba(ffffff', 'rgba(255,255,255')

        // Fix color parsing
        const hexToRgba = (hex: string, alpha: number) => {
          const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
          if (!result) return `rgba(255,255,255,${alpha})`
          return `rgba(${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)},${alpha})`
        }

        ctx.fillStyle = hexToRgba(p.color, p.opacity)
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll)
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
