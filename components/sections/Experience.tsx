'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    year: '2023',
    type: 'Course',
    title: 'Full Stack Web Development Bootcamp',
    org: 'Udemy',
    desc: 'Completed comprehensive full-stack development course mastering MERN stack — from zero to production-grade applications. Built multiple real-world projects.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
    color: '#7b6ef6',
    side: 'right',
  },
  {
    year: 'Apr 2022',
    type: 'Workshop',
    title: 'Machine Learning using Python',
    org: 'Ensino R&D Pvt. Ltd.',
    desc: 'Hands-on workshop covering ML fundamentals, data preprocessing, supervised/unsupervised learning algorithms, and model deployment using Python and scikit-learn.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'ML'],
    color: '#4facfe',
    side: 'left',
  },
  {
    year: 'Sep 2020',
    type: 'Industrial Training',
    title: 'Cyber Forensics & Network Security',
    org: 'BSNL & ALTTC',
    desc: 'Intensive industrial training in cyber forensics techniques, network security protocols, digital investigation methodologies, and telecom infrastructure at a national level training center.',
    tags: ['Cyber Security', 'Network Protocols', 'Digital Forensics', 'Telecom'],
    color: '#00f5d4',
    side: 'right',
  },
  {
    year: '2019–2023',
    type: 'Education',
    title: 'B.Tech Computer Science Engineering',
    org: 'KEC Almora (Bipin Tripathi Kumaon Institute of Technology)',
    desc: 'Four-year undergraduate program covering algorithms, data structures, operating systems, database management, computer networks, and software engineering principles.',
    tags: ['DSA', 'DBMS', 'OS', 'CN', 'Software Engineering'],
    color: '#f093fb',
    side: 'left',
  },
]

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-label',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: '.exp-label', start: 'top 88%' },
        }
      )

      gsap.fromTo(
        '.exp-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.exp-heading', start: 'top 88%' },
        }
      )

      // Animate the center line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.5,
          },
        }
      )

      // Animate cards
      gsap.fromTo(
        '.exp-card',
        { opacity: 0, x: (i) => (i % 2 === 0 ? -40 : 40) },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: '.exp-card', start: 'top 88%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-32 md:py-40"
      style={{ zIndex: 1 }}
    >
      <div
        className="absolute left-0 top-1/3 w-64 h-64 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#7b6ef6' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="exp-label mb-6 flex justify-center" style={{ opacity: 0 }}>
            <span className="tag">Experience & Training</span>
          </div>
          <h2
            className="exp-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight"
            style={{ opacity: 0, color: 'var(--primary)' }}
          >
            The journey
            <br />
            <span className="gradient-text">that shaped me.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: 'rgba(255,255,255,0.04)', transform: 'translateX(-50%)' }}
          >
            <div
              ref={lineRef}
              className="w-full h-full origin-top"
              style={{
                background: 'linear-gradient(to bottom, #7b6ef6, #4facfe, #00f5d4)',
                transformOrigin: 'top',
                transform: 'scaleY(0)',
              }}
            />
          </div>

          <div className="space-y-12 md:space-y-0">
            {experiences.map((exp, i) => (
              <div
                key={exp.title}
                className={`exp-card relative md:grid md:grid-cols-2 md:gap-12 ${i > 0 ? 'md:mt-16' : ''}`}
                style={{ opacity: 0 }}
              >
                {/* Left content */}
                <div className={`${exp.side === 'right' ? 'md:text-right' : 'md:col-start-2'}`}>
                  {exp.side === 'right' ? (
                    <ExperienceCard exp={exp} />
                  ) : (
                    <div className="hidden md:block" />
                  )}
                </div>

                {/* Center dot */}
                <div className="absolute left-1/2 top-6 hidden md:flex items-center justify-center -translate-x-1/2 z-10">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: exp.color,
                      boxShadow: `0 0 20px ${exp.color}60, 0 0 0 4px ${exp.color}20`,
                    }}
                  />
                </div>

                {/* Right content */}
                <div className={exp.side === 'left' ? '' : 'md:col-start-2'}>
                  {exp.side === 'left' ? (
                    <ExperienceCard exp={exp} />
                  ) : (
                    <div className="hidden md:block" />
                  )}
                  {/* Mobile - always show */}
                  <div className="md:hidden">
                    {exp.side === 'right' ? null : <ExperienceCard exp={exp} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({
  exp,
}: {
  exp: (typeof experiences)[0]
}) {
  return (
    <div
      className="glass glass-hover rounded-2xl p-6 group cursor-default"
      onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -3, duration: 0.25 })}
      onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.25 })}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span
            className="font-mono text-xs"
            style={{ color: exp.color }}
          >
            {exp.year}
          </span>
          <span
            className="ml-2 text-xs px-2 py-0.5 rounded-full font-mono"
            style={{
              background: `${exp.color}15`,
              border: `1px solid ${exp.color}30`,
              color: exp.color,
            }}
          >
            {exp.type}
          </span>
        </div>
      </div>
      <h3
        className="font-display font-bold text-lg mb-1 group-hover:text-white transition-colors"
        style={{ color: 'rgba(255,255,255,0.85)' }}
      >
        {exp.title}
      </h3>
      <p className="font-mono text-xs mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
        {exp.org}
      </p>
      <p className="font-body text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.45)' }}>
        {exp.desc}
      </p>
      <div className="flex flex-wrap gap-2">
        {exp.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2 py-1 rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
