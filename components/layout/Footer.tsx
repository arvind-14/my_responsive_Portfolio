'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: Github, href: 'https://github.com/arvind-14', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/arvind-bhandari', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:arvindbhandari123456@gmail.com', label: 'Email' },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-content',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.footer-content', start: 'top 95%' },
        }
      )
    }, footerRef)
    return () => ctx.revert()
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer ref={footerRef} className="relative pt-20 pb-10" style={{ zIndex: 1 }}>
      {/* Top border */}
      <div className="h-px w-full mb-16" style={{ background: 'rgba(255,255,255,0.06)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Big CTA text */}
        <div className="footer-content text-center mb-16" style={{ opacity: 0 }}>
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-none mb-4">
            <span className="gradient-text">Let's Work</span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.15)' }}>Together.</span>
          </h2>
          <a
            href="mailto:arvindbhandari123456@gmail.com"
            className="inline-flex items-center gap-2 mt-6 font-mono text-sm transition-all duration-300"
            style={{ color: '#7b6ef6' }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -2, duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.2 })}
          >
            arvindbhandari123456@gmail.com ↗
          </a>
        </div>

        {/* Bottom row */}
        <div className="footer-content flex flex-col md:flex-row items-center justify-between gap-8" style={{ opacity: 0 }}>
          {/* Logo */}
          <div>
            <span className="font-display text-2xl font-bold gradient-text">AB</span>
            <p className="font-mono text-xs mt-1" style={{ color: 'rgba(255,255,255,0.25)' }}>
              Full Stack Developer
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                className="font-body text-xs transition-colors duration-300 hover:text-white"
                style={{ color: 'rgba(255,255,255,0.3)' }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="glass glass-hover w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group"
                onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -2, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.2 })}
              >
                <Icon size={14} className="text-white/30 group-hover:text-white transition-colors" />
              </a>
            ))}

            <button
              onClick={scrollToTop}
              className="ml-2 glass glass-hover w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group"
              aria-label="Scroll to top"
              onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -2, duration: 0.2 })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.2 })}
            >
              <ArrowUp size={14} className="text-white/30 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-content mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ opacity: 0, borderColor: 'rgba(255,255,255,0.05)' }}>
          <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            © {new Date().getFullYear()} Arvind Bhandari. Built from scratch with ♥
          </p>
          <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
            Next.js · TypeScript · Tailwind · Framer Motion · GSAP
          </p>
        </div>
      </div>
    </footer>
  )
}
