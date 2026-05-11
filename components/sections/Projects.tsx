'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'Netphliix Clone',
    subtitle: 'Movie Streaming Platform',
    desc: 'A full-featured movie streaming platform built with the MERN stack. Features user authentication, dynamic movie browsing, search functionality, and a responsive design that mirrors the Netflix experience with lightning-fast navigation.',
    longDesc:
      'Built from scratch with React on the frontend, Node.js + Express on the backend, and MongoDB for data persistence. Implements JWT authentication, protected routes, dynamic content loading, and a custom video player. Deployed on Vercel with CI/CD pipeline.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'REST API'],
    live: 'https://netphliix-clone.vercel.app/',
    code: 'https://github.com/arvind-14/netphliix-clone',
    num: '01',
    accent: '#7b6ef6',
    gradient: 'from-[#7b6ef620] to-[#4facfe10]',
    featured: true,
  },
  {
    id: 2,
    title: 'Notes Keeper',
    subtitle: 'Dynamic Note-Taking App',
    desc: 'A dynamic, user-friendly note-keeping application built with React and JavaScript. Empowers users to effortlessly create, edit, and delete notes with a clean, intuitive interface.',
    longDesc:
      'Developed with React hooks for state management, local persistence for data retention, and a responsive layout that works seamlessly across all devices. Features smooth animations, drag-to-delete, and color-coded note organization.',
    tags: ['React', 'JavaScript', 'CSS Modules', 'Local Storage'],
    live: 'https://notess-keeper-app.vercel.app/',
    code: 'https://github.com/arvind-14/Keeper_App_reactJS',
    num: '02',
    accent: '#4facfe',
    gradient: 'from-[#4facfe20] to-[#00f5d410]',
    featured: true,
  },
  {
    id: 3,
    title: 'Portfolio v1',
    subtitle: 'Responsive Developer Portfolio',
    desc: 'A visually engaging, fully responsive portfolio website showcasing professional identity and project work. Built with Next.js and CSS Modules with a focus on performance and accessibility.',
    longDesc:
      'Crafted with Next.js for optimal performance, EmailJS for contact form integration, responsive media queries for all screen sizes, and a custom design system. Features smooth scrolling, animated sections, and project showcases.',
    tags: ['Next.js', 'React', 'CSS Modules', 'EmailJS', 'Responsive'],
    live: 'https://arvind14-portfolio.vercel.app/',
    code: 'https://github.com/arvind-14/my_responsive_Portfolio',
    num: '03',
    accent: '#00f5d4',
    gradient: 'from-[#00f5d420] to-[#7b6ef610]',
    featured: true,
  },
]

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeProject, setActiveProject] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proj-label',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: '.proj-label', start: 'top 88%' },
        }
      )
      gsap.fromTo(
        '.proj-heading',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.proj-heading', start: 'top 88%' },
        }
      )
      gsap.fromTo(
        '.proj-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.proj-card', start: 'top 90%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative py-32 md:py-40" style={{ zIndex: 1 }}>
      <div className="absolute right-0 bottom-1/4 w-80 h-80 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#7b6ef6' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="proj-label mb-6" style={{ opacity: 0 }}>
              <span className="tag">Selected Work</span>
            </div>
            <h2 className="proj-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight"
              style={{ opacity: 0, color: 'var(--primary)' }}>
              Projects that<br />
              <span className="gradient-text">define my craft.</span>
            </h2>
          </div>
          <p className="proj-heading font-body text-sm max-w-xs" style={{ opacity: 0, color: 'rgba(255,255,255,0.35)' }}>
            Each project is a unique challenge — a problem solved, a skill sharpened, a story built in code.
          </p>
        </div>

        {/* Projects list */}
        <div className="space-y-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isActive={activeProject === project.id}
              onToggle={() => setActiveProject(activeProject === project.id ? null : project.id)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 text-center proj-label" style={{ opacity: 0 }}>
          <a
            href="https://github.com/arvind-14"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 font-body text-sm transition-all duration-300 group"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, { color: '#e2e2f0', duration: 0.2 })
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, { color: 'rgba(255,255,255,0.4)', duration: 0.2 })
            }}
          >
            <Github size={16} />
            View all projects on GitHub
            <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  isActive,
  onToggle,
}: {
  project: (typeof projects)[0]
  index: number
  isActive: boolean
  onToggle: () => void
}) {
  return (
    <div
      className="proj-card glass rounded-2xl overflow-hidden group cursor-pointer"
      style={{ opacity: 0, border: `1px solid rgba(255,255,255,0.06)` }}
      onClick={onToggle}
      onMouseEnter={(e) => {
        if (!isActive) gsap.to(e.currentTarget, { borderColor: `${project.accent}30`, duration: 0.3 })
      }}
      onMouseLeave={(e) => {
        if (!isActive) gsap.to(e.currentTarget, { borderColor: 'rgba(255,255,255,0.06)', duration: 0.3 })
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between p-6 md:p-8">
        <div className="flex items-center gap-6">
          <span className="font-mono text-xs hidden md:block" style={{ color: `${project.accent}60` }}>
            {project.num}
          </span>
          <div
            className="h-8 w-px hidden md:block"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          />
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3
                className="font-display font-bold text-lg md:text-2xl transition-colors duration-300"
                style={{ color: isActive ? project.accent : 'rgba(255,255,255,0.85)' }}
              >
                {project.title}
              </h3>
              <span
                className="hidden md:inline font-mono text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: `${project.accent}15`,
                  border: `1px solid ${project.accent}25`,
                  color: project.accent,
                }}
              >
                {project.subtitle}
              </span>
            </div>
            <p className="font-body text-sm md:hidden" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {project.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-1 rounded-lg"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: 'rgba(255,255,255,0.35)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <motion.div
            animate={{ rotate: isActive ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background: isActive ? `${project.accent}20` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${isActive ? project.accent + '40' : 'rgba(255,255,255,0.07)'}`,
              color: isActive ? project.accent : 'rgba(255,255,255,0.4)',
            }}
          >
            <ArrowUpRight size={14} />
          </motion.div>
        </div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mx-6 md:mx-8 mb-8 rounded-2xl p-6"
              style={{
                background: `linear-gradient(135deg, ${project.accent}08, transparent)`,
                border: `1px solid ${project.accent}15`,
              }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-body text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {project.longDesc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2.5 py-1 rounded-lg"
                        style={{
                          background: `${project.accent}10`,
                          border: `1px solid ${project.accent}25`,
                          color: project.accent,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {/* Visual placeholder */}
                  <div
                    className="h-32 rounded-xl flex items-center justify-center mb-2"
                    style={{
                      background: `linear-gradient(135deg, ${project.accent}15, transparent)`,
                      border: `1px solid ${project.accent}20`,
                    }}
                  >
                    <div className="text-center">
                      <div className="font-display text-3xl font-bold gradient-text mb-1">{project.num}</div>
                      <div className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {project.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${project.accent}, ${project.accent}aa)`,
                        color: 'white',
                      }}
                      onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })}
                      onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-body text-sm font-medium glass glass-hover transition-all duration-300"
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                      onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })}
                      onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
                    >
                      <Github size={14} />
                      Source
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
