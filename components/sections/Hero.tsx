'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/arvind-14', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/arvind-bhandari', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:arvindbhandari123456@gmail.com', label: 'Email' },
]

const words = ['Developer', 'Engineer', 'Creator', 'Builder']

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    // Spotlight mouse tracking
    const onMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return
      const rect = hero.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      gsap.to(spotlightRef.current, {
        '--x': `${x}%`,
        '--y': `${y}%`,
        duration: 0.8,
        ease: 'power2.out',
      })
    }

    hero.addEventListener('mousemove', onMouseMove)

    // Entrance animation
    const tl = gsap.timeline({ delay: 3 })
    tl.fromTo(
      '.hero-tag',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
      .fromTo(
        '.hero-line-1',
        { opacity: 0, y: 60, skewY: 2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(
        '.hero-line-2',
        { opacity: 0, y: 60, skewY: 2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        '.hero-desc',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        '.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 },
        '-=0.4'
      )
      .fromTo(
        '.hero-socials',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 },
        '-=0.5'
      )
      .fromTo(
        '.hero-scroll',
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      )

    // Rotating words
    let wordIndex = 0
    const rotateWords = () => {
      if (!wordRef.current) return
      const next = words[(wordIndex + 1) % words.length]
      gsap.to(wordRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
          wordIndex = (wordIndex + 1) % words.length
          if (wordRef.current) wordRef.current.textContent = words[wordIndex]
          gsap.fromTo(
            wordRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
          )
        },
      })
    }
    const wordInterval = setInterval(rotateWords, 2500)

    return () => {
      hero.removeEventListener('mousemove', onMouseMove)
      clearInterval(wordInterval)
    }
  }, [])

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Spotlight effect */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--x, 50%) var(--y, 40%), rgba(123,110,246,0.07) 0%, transparent 70%)`,
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7b6ef6 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 -left-40 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #4facfe 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            {/* Availability badge */}
            <div className="hero-tag mb-8 flex items-center gap-3" style={{ opacity: 0 }}>
              <span className="tag">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </span>
            </div>

            {/* Main headline */}
            <div ref={headlineRef} className="mb-6 overflow-hidden">
              <h1 className="font-display leading-none">
                <div
                  className="hero-line-1 text-[clamp(3.5rem,10vw,7.5rem)] font-bold tracking-tight"
                  style={{ opacity: 0, color: 'var(--primary)' }}
                >
                  I'm{' '}
                  <span className="gradient-text">Arvind</span>
                </div>
                <div
                  className="hero-line-2 text-[clamp(2rem,6vw,4.5rem)] font-bold tracking-tight flex flex-wrap items-baseline gap-x-4"
                  style={{ opacity: 0, color: 'rgba(255,255,255,0.45)' }}
                >
                  Full Stack{' '}
                  <span
                    ref={wordRef}
                    className="gradient-text-2 inline-block"
                    style={{ minWidth: '220px' }}
                  >
                    Developer
                  </span>
                </div>
              </h1>
            </div>

            {/* Description */}
            <p
              className="hero-desc font-body text-base md:text-lg leading-relaxed max-w-lg mb-10"
              style={{ opacity: 0, color: 'rgba(255,255,255,0.45)' }}
            >
              Computer Science Engineer from KEC Almora, crafting{' '}
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>
                performant, beautiful digital experiences
              </span>{' '}
              with the MERN stack. Turning caffeine and curiosity into code.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                className="hero-cta px-7 py-3.5 rounded-xl font-body font-medium text-sm transition-all duration-300 relative overflow-hidden group"
                style={{
                  opacity: 0,
                  background: 'linear-gradient(135deg, #7b6ef6, #4facfe)',
                  color: 'white',
                }}
                onClick={() =>
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles size={15} />
                  View My Work
                </span>
                <div className="absolute inset-0 shimmer-bg" />
              </button>

              <button
                className="hero-cta px-7 py-3.5 rounded-xl font-body font-medium text-sm glass glass-hover transition-all duration-300"
                style={{ opacity: 0, color: 'rgba(255,255,255,0.7)' }}
                onClick={() =>
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
              >
                Let's Connect →
              </button>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="hero-socials glass glass-hover w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group"
                  style={{ opacity: 0 }}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -3, duration: 0.2 })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.2 })}
                >
                  <Icon size={16} className="text-white/40 group-hover:text-white transition-colors" />
                </a>
              ))}

              <div className="h-px w-12 ml-2" style={{ background: 'rgba(255,255,255,0.1)' }} />
              <span className="font-mono text-xs text-white/20 hero-socials" style={{ opacity: 0 }}>
                arvindbhandari123456@gmail.com
              </span>
            </div>
          </div>

          {/* Right column - visual */}
          <div className="hidden lg:flex lg:col-span-4 items-center justify-center">
            <div className="relative">
              {/* Floating avatar card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div
                  className="w-72 h-80 rounded-3xl glass overflow-hidden relative"
                  style={{ border: '1px solid rgba(123,110,246,0.2)' }}
                >
                  {/* Abstract visual */}
                  <div className="absolute inset-0">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 50% 30%, rgba(123,110,246,0.3) 0%, transparent 60%), 
                                     radial-gradient(circle at 80% 80%, rgba(79,172,254,0.2) 0%, transparent 50%)`,
                      }}
                    />
                    {/* Grid overlay */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-10"
                      style={{ color: 'var(--accent)' }}
                    >
                      <defs>
                        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    {/* Avatar placeholder */}
                    <div
                      className="w-24 h-24 rounded-2xl mb-4 flex items-center justify-center text-4xl font-display font-bold"
                      style={{
                        background: 'linear-gradient(135deg, rgba(123,110,246,0.3), rgba(79,172,254,0.3))',
                        border: '1px solid rgba(123,110,246,0.3)',
                        color: 'var(--primary)',
                      }}
                    >
                      AB
                    </div>
                    <p className="font-display font-bold text-lg text-white/90">Arvind Bhandari</p>
                    <p className="font-mono text-xs text-white/40 mt-1">Full Stack Developer</p>

                    <div className="mt-4 grid grid-cols-3 gap-3 w-full">
                      {[
                        { label: 'Projects', value: '10+' },
                        { label: 'Skills', value: '15+' },
                        { label: 'GPA', value: '7.0' },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="glass rounded-xl p-2.5 text-center"
                        >
                          <p className="font-display font-bold text-base gradient-text">{stat.value}</p>
                          <p className="font-mono text-[10px] text-white/30 mt-0.5">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl text-xs font-mono glass"
                  style={{
                    border: '1px solid rgba(0,245,212,0.3)',
                    color: '#00f5d4',
                  }}
                >
                  ✦ MERN Stack
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-3 -left-4 px-3 py-1.5 rounded-xl text-xs font-mono glass"
                  style={{
                    border: '1px solid rgba(123,110,246,0.3)',
                    color: '#7b6ef6',
                  }}
                >
                  B.Tech CSE
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
          style={{ opacity: 0 }}
        >
          <span className="font-mono text-xs text-white/20 uppercase tracking-widest">Scroll</span>
          <div
            className="w-px h-10 relative overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{
                height: '100%',
                background: 'linear-gradient(to bottom, var(--accent), transparent)',
              }}
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <ArrowDown size={12} className="text-white/20 group-hover:text-white/50 transition-colors" />
        </button>
      </div>
    </section>
  )
}
