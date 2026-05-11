'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Code2, Cpu, Globe, Layers } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const traits = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Writing maintainable, scalable code is a craft I take seriously.',
    color: '#7b6ef6',
  },
  {
    icon: Globe,
    title: 'Full Stack',
    desc: 'From pixels to databases — I own the entire stack.',
    color: '#4facfe',
  },
  {
    icon: Cpu,
    title: 'CS Foundations',
    desc: 'Strong DSA and algorithms base from B.Tech at KEC Almora.',
    color: '#00f5d4',
  },
  {
    icon: Layers,
    title: 'Always Learning',
    desc: 'Continuously evolving through courses, projects, and research.',
    color: '#f093fb',
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-label',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-label', start: 'top 85%' },
        }
      )

      gsap.fromTo(
        '.about-heading',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.about-heading', start: 'top 85%' },
        }
      )

      gsap.fromTo(
        '.about-text',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: '.about-text', start: 'top 85%' },
        }
      )

      gsap.fromTo(
        '.trait-card',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.trait-card', start: 'top 88%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-40"
      style={{ zIndex: 1 }}
    >
      {/* Background decoration */}
      <div
        className="absolute right-0 top-1/4 w-72 h-72 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#4facfe' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div className="about-label mb-6" style={{ opacity: 0 }}>
              <span className="tag">About me</span>
            </div>

            <div className="space-y-2 mb-8">
              <h2
                className="about-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none"
                style={{ opacity: 0, color: 'var(--primary)' }}
              >
                Crafting
              </h2>
              <h2
                className="about-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none gradient-text"
                style={{ opacity: 0 }}
              >
                digital reality
              </h2>
              <h2
                className="about-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none"
                style={{ opacity: 0, color: 'rgba(255,255,255,0.25)' }}
              >
                from ideas.
              </h2>
            </div>

            <div className="h-px w-full mb-8" style={{ background: 'rgba(255,255,255,0.06)' }} />

            <div className="space-y-4">
              <p
                className="about-text font-body text-base leading-relaxed"
                style={{ opacity: 0, color: 'rgba(255,255,255,0.5)' }}
              >
                I'm a passionate{' '}
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>Computer Science Engineer</span>{' '}
                with a B.Tech from Bipin Tripathi Kumaon Institute of Technology (KEC) Almora.
                My journey in tech is driven by an insatiable curiosity for building things that matter.
              </p>
              <p
                className="about-text font-body text-base leading-relaxed"
                style={{ opacity: 0, color: 'rgba(255,255,255,0.5)' }}
              >
                I specialize in{' '}
                <span style={{ color: '#7b6ef6' }}>MERN stack development</span>, crafting
                applications that balance aesthetic elegance with technical excellence. My expertise
                spans from{' '}
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>React & Next.js</span> on the
                frontend to{' '}
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>Node.js & Express</span> on the
                backend.
              </p>
              <p
                className="about-text font-body text-base leading-relaxed"
                style={{ opacity: 0, color: 'rgba(255,255,255,0.5)' }}
              >
                When I'm not writing code, I'm deepening my foundations in{' '}
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Data Structures & Algorithms
                </span>{' '}
                and exploring emerging technologies through self-directed learning, webinars, and
                workshops.
              </p>
            </div>

            <div className="mt-8 about-text" style={{ opacity: 0 }}>
              <a
                href="https://drive.google.com/file/d/1JWDJ6EDcyLfKjsasrHyzk1zThWMHsbuP/view"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm transition-all duration-300 group"
                style={{ color: '#7b6ef6' }}
                onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 4, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, duration: 0.2 })}
              >
                Download Resume
                <span className="group-hover:translate-x-1 transition-transform duration-200">↗</span>
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4">
              {traits.map((trait, i) => (
                <div
                  key={trait.title}
                  className="trait-card glass glass-hover rounded-2xl p-6 group"
                  style={{ opacity: 0 }}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -4, duration: 0.3 })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3 })}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${trait.color}15`, border: `1px solid ${trait.color}30` }}
                  >
                    <trait.icon size={18} style={{ color: trait.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-base mb-2" style={{ color: 'var(--primary)' }}>
                    {trait.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {trait.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Education timeline snippet */}
            <div className="mt-6 glass rounded-2xl p-6" style={{ opacity: 1 }}>
              <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4">
                Education
              </p>
              <div className="space-y-3">
                {[
                  { year: '2019–2023', degree: 'B.Tech Computer Science Engineering', inst: 'KEC Almora — 70%' },
                  { year: '2016–2018', degree: 'Intermediate (PCM)', inst: 'New Beersheba School — 90%' },
                  { year: '2004–2016', degree: 'Matriculation', inst: 'New Beersheba School — 95%' },
                ].map((edu) => (
                  <div key={edu.year} className="flex gap-4 items-start">
                    <span className="font-mono text-xs shrink-0 mt-0.5" style={{ color: 'var(--accent)', minWidth: '72px' }}>
                      {edu.year}
                    </span>
                    <div>
                      <p className="font-body text-sm font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        {edu.degree}
                      </p>
                      <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {edu.inst}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
