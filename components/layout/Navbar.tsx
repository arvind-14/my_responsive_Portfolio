'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.fromTo(
      nav,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 2.8 }
    )

    const onScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    setActive(href)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        style={{ opacity: 0 }}
      >
        <div
          className={`mx-auto max-w-6xl px-6 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass rounded-2xl py-3 px-6 mx-4 md:mx-8'
              : ''
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('#')}
            className="relative group"
          >
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="gradient-text">AB</span>
            </span>
            <span
              className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
              style={{ background: 'var(--accent)' }}
            />
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`relative px-4 py-2 font-body text-sm font-medium transition-all duration-300 rounded-lg group ${
                  active === item.href
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/90'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-1 left-4 right-4 h-px transition-transform duration-300 origin-left ${
                    active === item.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  style={{ background: 'var(--accent)' }}
                />
              </button>
            ))}

            <a
              href="https://drive.google.com/file/d/1JWDJ6EDcyLfKjsasrHyzk1zThWMHsbuP/view"
              target="_blank"
              rel="noreferrer"
              className="ml-4 px-5 py-2 rounded-lg text-sm font-medium font-body transition-all duration-300 border"
              style={{
                background: 'rgba(123,110,246,0.1)',
                borderColor: 'rgba(123,110,246,0.3)',
                color: '#7b6ef6',
              }}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2 })
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
              }}
            >
              Resume ↗
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5"
          >
            <span
              className={`h-px w-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
              style={{ background: 'var(--primary)' }}
            />
            <span
              className={`h-px w-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
              style={{ background: 'var(--primary)' }}
            />
            <span
              className={`h-px w-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
              style={{ background: 'var(--primary)' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center"
            style={{ background: 'rgba(5,5,8,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => scrollTo(item.href)}
                  className="font-display text-4xl font-bold text-white/80 hover:text-white transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                href="https://drive.google.com/file/d/1JWDJ6EDcyLfKjsasrHyzk1zThWMHsbuP/view"
                target="_blank"
                rel="noreferrer"
                className="mt-4 px-8 py-3 rounded-xl font-body text-sm font-medium border"
                style={{
                  background: 'rgba(123,110,246,0.1)',
                  borderColor: 'rgba(123,110,246,0.3)',
                  color: '#7b6ef6',
                }}
              >
                Download Resume ↗
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
