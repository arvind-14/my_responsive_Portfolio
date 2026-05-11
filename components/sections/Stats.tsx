'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 10, suffix: '+', label: 'Projects Built', desc: 'From clones to originals' },
  { value: 95, suffix: '%', label: 'Matriculation Score', desc: 'New Beersheba School' },
  { value: 90, suffix: '%', label: 'Intermediate Score', desc: 'PCM — Science Stream' },
  { value: 3, suffix: '+', label: 'Years of Coding', desc: 'Continuous learning journey' },
]

const achievements = [
  {
    title: 'BSNL Industrial Training',
    desc: 'Completed Cyber Forensics training under national-level ALTTC institute',
    year: '2020',
    color: '#00f5d4',
  },
  {
    title: 'ML Workshop Certification',
    desc: 'Certified in Machine Learning using Python by Ensino R&D Pvt. Ltd.',
    year: '2022',
    color: '#4facfe',
  },
  {
    title: 'Full Stack Certification',
    desc: 'Udemy bootcamp — mastered MERN stack from zero to production',
    year: '2023',
    color: '#7b6ef6',
  },
  {
    title: 'B.Tech Graduate',
    desc: 'Computer Science Engineering, KEC Almora — Class of 2023',
    year: '2023',
    color: '#f093fb',
  },
]

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section in
      gsap.fromTo(
        '.stats-header',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats-header', start: 'top 88%' } }
      )

      // Animate counter numbers
      ScrollTrigger.create({
        trigger: '.stat-number',
        start: 'top 85%',
        onEnter: () => {
          document.querySelectorAll('.stat-number').forEach((el) => {
            const target = parseInt(el.getAttribute('data-value') || '0')
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function () {
                el.textContent = Math.round(obj.val).toString()
              },
            })
          })
        },
      })

      gsap.fromTo(
        '.stat-card',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.stat-card', start: 'top 88%' },
        }
      )

      gsap.fromTo(
        '.achievement-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.achievement-card', start: 'top 88%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="stats" className="relative py-32 md:py-40" style={{ zIndex: 1 }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(123,110,246,0.04) 0%, transparent 70%)`
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Stats grid */}
        <div className="stats-header mb-20 text-center" style={{ opacity: 0 }}>
          <span className="tag mb-6 inline-block">Numbers & Achievements</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight mt-4"
            style={{ color: 'var(--primary)' }}>
            Milestones that<br />
            <span className="gradient-text">tell the story.</span>
          </h2>
        </div>

        {/* Counter stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-card glass glass-hover rounded-2xl p-6 text-center group"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -4, duration: 0.25 })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.25 })}
            >
              <div className="font-display font-bold text-[clamp(2.5rem,6vw,3.5rem)] leading-none mb-2">
                <span
                  className="stat-number gradient-text tabular-nums"
                  data-value={stat.value}
                >
                  0
                </span>
                <span className="gradient-text">{stat.suffix}</span>
              </div>
              <p className="font-display font-semibold text-sm mb-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {stat.label}
              </p>
              <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="grid md:grid-cols-2 gap-5">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className="achievement-card glass glass-hover rounded-2xl p-6 flex gap-5 items-start"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 4, duration: 0.25 })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, duration: 0.25 })}
            >
              <div className="shrink-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-mono text-xs font-medium"
                  style={{
                    background: `${ach.color}15`,
                    border: `1px solid ${ach.color}30`,
                    color: ach.color,
                  }}
                >
                  {ach.year}
                </div>
              </div>
              <div>
                <h3 className="font-display font-semibold text-base mb-1" style={{ color: 'rgba(255,255,255,0.85)' }}>
                  {ach.title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {ach.desc}
                </p>
              </div>
              <div className="ml-auto shrink-0">
                <div className="w-2 h-2 rounded-full" style={{ background: ach.color, boxShadow: `0 0 8px ${ach.color}` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
