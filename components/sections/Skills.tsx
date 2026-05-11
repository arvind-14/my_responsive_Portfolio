'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    label: 'Frontend',
    color: '#7b6ef6',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 72 },
      { name: 'HTML & CSS', level: 92 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    label: 'Backend',
    color: '#4facfe',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 80 },
      { name: 'MongoDB', level: 78 },
      { name: 'REST APIs', level: 85 },
      { name: 'Python', level: 70 },
    ],
  },
  {
    label: 'Tools & More',
    color: '#00f5d4',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'C / C++', level: 75 },
      { name: 'DSA', level: 70 },
      { name: 'React Native', level: 60 },
      { name: 'Flutter', level: 55 },
    ],
  },
]

const techStack = [
  'React', 'Next.js', 'Node.js', 'MongoDB', 'Express',
  'JavaScript', 'TypeScript', 'Python', 'C++', 'Git',
  'Tailwind', 'HTML5', 'CSS3', 'REST API', 'JWT',
  'Vercel', 'GitHub', 'VS Code', 'Figma', 'Linux',
]

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-label',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: '.skill-label', start: 'top 88%' } }
      )
      gsap.fromTo(
        '.skill-heading',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.skill-heading', start: 'top 88%' } }
      )
      gsap.fromTo(
        '.skill-cat',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: '.skill-cat', start: 'top 88%' } }
      )

      // Animate skill bars
      ScrollTrigger.create({
        trigger: '.skill-bar-container',
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            '.skill-bar-fill',
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.2,
              ease: 'power3.out',
              stagger: 0.08,
            }
          )
        },
      })

      // Marquee for tech stack
      const marquee = document.querySelector('.tech-marquee-inner')
      if (marquee) {
        gsap.to(marquee, {
          x: '-50%',
          duration: 25,
          ease: 'none',
          repeat: -1,
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="relative py-32 md:py-40" style={{ zIndex: 1 }}>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#4facfe' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="skill-label mb-6 flex justify-center" style={{ opacity: 0 }}>
            <span className="tag">Technical Arsenal</span>
          </div>
          <h2 className="skill-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight"
            style={{ opacity: 0, color: 'var(--primary)' }}>
            Tools I wield,<br />
            <span className="gradient-text">skills I've mastered.</span>
          </h2>
        </div>

        {/* Skill categories */}
        <div className="skill-bar-container grid md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((cat) => (
            <div key={cat.label} className="skill-cat glass rounded-2xl p-6" style={{ opacity: 0 }}>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}` }}
                />
                <span className="font-display font-semibold text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {cat.label}
                </span>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs" style={{ color: cat.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="h-px w-full rounded-full overflow-hidden"
                      style={{ background: 'rgba(255,255,255,0.06)' }}
                    >
                      <div
                        className="skill-bar-fill h-full rounded-full origin-left"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(to right, ${cat.color}, ${cat.color}80)`,
                          transform: 'scaleX(0)',
                          transformOrigin: 'left',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech stack marquee */}
        <div className="skill-label" style={{ opacity: 0 }}>
          <p className="font-mono text-xs text-center uppercase tracking-widest text-white/25 mb-8">
            Technologies & Tools
          </p>
          <div className="overflow-hidden relative">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, var(--void), transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, var(--void), transparent)' }} />

            <div className="tech-marquee-inner flex gap-4 w-max">
              {[...techStack, ...techStack].map((tech, i) => (
                <div
                  key={`${tech}-${i}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl shrink-0 glass"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#7b6ef6' }} />
                  <span className="font-mono text-xs whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft skills */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Problem Solving', icon: '🧩' },
            { label: 'Team Collaboration', icon: '🤝' },
            { label: 'Self-Learning', icon: '📚' },
            { label: 'Adaptability', icon: '⚡' },
          ].map((skill) => (
            <div
              key={skill.label}
              className="skill-cat glass glass-hover rounded-2xl p-4 text-center"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -3, duration: 0.25 })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.25 })}
            >
              <div className="text-2xl mb-2">{skill.icon}</div>
              <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {skill.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
