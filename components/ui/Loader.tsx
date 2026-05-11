'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const loader = loaderRef.current
    const bar = barRef.current
    const text = textRef.current
    const counter = counterRef.current
    if (!loader || !bar || !text || !counter) return

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false)
        document.body.style.overflow = 'auto'
      },
    })

    document.body.style.overflow = 'hidden'

    let count = 0
    const countInterval = setInterval(() => {
      count += Math.floor(Math.random() * 8) + 2
      if (count >= 100) {
        count = 100
        clearInterval(countInterval)
      }
      if (counter) counter.textContent = count.toString()
    }, 40)

    tl.to(bar, {
      scaleX: 1,
      duration: 2.2,
      ease: 'power2.inOut',
    })
      .to(
        text,
        {
          opacity: 0,
          y: -20,
          duration: 0.5,
          ease: 'power2.in',
        },
        '-=0.3'
      )
      .to(loader, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
      })

    return () => {
      clearInterval(countInterval)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: 'var(--void)' }}
    >
      <div ref={textRef} className="flex flex-col items-center gap-8">
        <div className="relative">
          <p
            className="font-display text-5xl font-bold tracking-tight"
            style={{ color: 'var(--primary)' }}
          >
            <span className="gradient-text">AB</span>
          </p>
        </div>
        <div className="w-64 h-px bg-white/5 relative overflow-hidden">
          <div
            ref={barRef}
            className="loader-bar absolute inset-0 origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="flex items-center gap-3">
          <span
            ref={counterRef}
            className="font-mono text-sm tabular-nums"
            style={{ color: 'var(--accent)' }}
          >
            0
          </span>
          <span className="font-mono text-sm text-white/20">/ 100</span>
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-white/20">
          Initializing experience
        </p>
      </div>
    </div>
  )
}
