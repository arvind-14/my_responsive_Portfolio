'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const nav = [
  { l: 'About', h: '#about' }, { l: 'Work', h: '#experience' },
  { l: 'Projects', h: '#projects' }, { l: 'Stack', h: '#skills' }, { l: 'Contact', h: '#contact' },
]

const socials = [
  { l: 'GH', h: 'https://github.com/arvind-14', label: 'GitHub' },
  { l: 'LI', h: 'https://www.linkedin.com/in/arvind-bhandari14/', label: 'LinkedIn' },
  { l: 'EM', h: 'mailto:me@arvindbhandari.com', label: 'Email' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ft-inner', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ft-inner', start: 'top 96%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={ref} className="relative pt-16 pb-8" style={{ zIndex: 1 }}>
      <div className="h-px w-full mb-16" style={{ background: 'var(--wire)' }} />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="ft-inner" style={{ opacity: 0 }}>
          {/* Big CTA */}
          <div className="text-center mb-16">
            <h2 className="font-head text-[clamp(3.5rem,10vw,8rem)] leading-none tracking-wide">
              <span className="volt-text">LET'S</span>
              <br />
              <span style={{ color: 'rgba(255,255,255,0.08)' }}>WORK TOGETHER</span>
            </h2>
            <a href="mailto:me@arvindbhandari.com"
              className="inline-flex items-center gap-2 mt-5 font-mono text-sm transition-all duration-200 group"
              style={{ color: 'rgba(255,255,255,0.35)' }}
              onMouseEnter={e => gsap.to(e.currentTarget, { color: '#c8ff00', y: -2, duration: .18 })}
              onMouseLeave={e => gsap.to(e.currentTarget, { color: 'rgba(255,255,255,0.35)', y: 0, duration: .18 })}>
              me@arvindbhandari.com
              <span className="group-hover:translate-x-1 transition-transform duration-200">↗</span>
            </a>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8"
            style={{ borderTop: '1px solid var(--wire)' }}>
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--volt-dim)', border: '1px solid rgba(200,255,0,0.2)' }}>
                <span className="font-head text-sm volt-text">AB</span>
              </div>
              <div>
                <p className="font-body font-semibold text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>Arvind Bhandari</p>
                <p className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.22)' }}>Software Engineer · Delhi</p>
              </div>
            </div>

            {/* Nav */}
            <div className="flex flex-wrap justify-center gap-5">
              {nav.map(n => (
                <button key={n.h}
                  onClick={() => document.querySelector(n.h)?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-body text-xs transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.28)' }}>
                  {n.l}
                </button>
              ))}
            </div>

            {/* Socials + scroll top */}
            <div className="flex items-center gap-3">
              {socials.map(s => (
                <a key={s.l} href={s.h} target="_blank" rel="noreferrer"
                  aria-label={s.label}
                  className="glass glass-hover w-8 h-8 rounded-xl flex items-center justify-center font-mono text-[10px] transition-all duration-200"
                  style={{ color: 'rgba(255,255,255,0.35)' }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { y: -2, duration: .18 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { y:  0, duration: .18 })}>
                  {s.l}
                </a>
              ))}
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="glass glass-hover w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200"
                style={{ color: 'rgba(255,255,255,0.35)' }}
                onMouseEnter={e => gsap.to(e.currentTarget, { y: -2, duration: .18 })}
                onMouseLeave={e => gsap.to(e.currentTarget, { y:  0, duration: .18 })}>
                ↑
              </button>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-center font-mono text-[9px] mt-8" style={{ color: 'rgba(255,255,255,0.15)' }}>
            © {new Date().getFullYear()} Arvind Bhandari · Built from scratch ·
            Next.js · TypeScript · GSAP · Framer Motion · Lenis
          </p>
        </div>
      </div>
    </footer>
  )
}
