'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { AnimatePresence, motion } from 'framer-motion'

const NAV = [
  { l: 'About', h: '#about' }, { l: 'Work', h: '#experience' },
  { l: 'Projects', h: '#projects' }, { l: 'Stack', h: '#skills' }, { l: 'Contact', h: '#contact' },
]

export function Navbar() {
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (ref.current) {
      gsap.fromTo(ref.current, { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 2.9 })
    }
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (h: string) => {
    setOpen(false)
    document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        ref={ref}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}
        style={{ opacity: 0 }}
      >
        <div
          className={`mx-4 md:mx-8 max-w-6xl xl:mx-auto flex items-center justify-between transition-all duration-500 px-5 md:px-8 rounded-2xl ${scrolled ? "glass py-3" : "py-2"}`}
        >
          {/* Logo */}
          <button
            onClick={() => go("#home")}
            className="flex items-center gap-2.5 group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "var(--volt-dim)",
                border: "1px solid rgba(200,255,0,0.25)",
              }}
            >
              <span className="font-head text-sm volt-text">AB</span>
            </div>
            <span
              className="font-mono text-xs hidden xs:block"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              arvind.dev
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.h}
                onClick={() => go(n.h)}
                className="px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors duration-200"
                style={{ color: "rgba(255,255,255,0.38)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f0f8")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.38)")
                }
              >
                {n.l}
              </button>
            ))}
            <a
              href="https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view"
              target="_blank"
              rel="noreferrer"
              className="ml-3 px-5 py-2 rounded-lg font-body font-semibold text-sm transition-all duration-200"
              style={{ background: "var(--volt)", color: "#06060a" }}
              onMouseEnter={(e) =>
                gsap.to(e.currentTarget, { scale: 1.05, duration: 0.15 })
              }
              onMouseLeave={(e) =>
                gsap.to(e.currentTarget, { scale: 1, duration: 0.15 })
              }
            >
              Resume ↗
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="menu"
          >
            <span
              className={`block h-px w-6 transition-all duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`}
              style={{ background: "var(--bright)" }}
            />
            <span
              className={`block h-px w-6 transition-all duration-300 ${open ? "opacity-0" : ""}`}
              style={{ background: "var(--bright)" }}
            />
            <span
              className={`block h-px w-6 transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
              style={{ background: "var(--bright)" }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-7"
            style={{
              background: "rgba(6,6,10,0.97)",
              backdropFilter: "blur(24px)",
            }}
          >
            {NAV.map((n, i) => (
              <motion.button
                key={n.h}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => go(n.h)}
                className="font-head text-5xl tracking-wide volt-text"
              >
                {n.l}
              </motion.button>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38 }}
              className="flex gap-4 mt-4"
            >
              <a
                href="https://www.linkedin.com/in/arvind-bhandari14/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl font-body font-semibold text-sm glass"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                LinkedIn ↗
              </a>
              <a
                href="https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl font-body font-semibold text-sm"
                style={{ background: "var(--volt)", color: "#06060a" }}
              >
                Resume ↗
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
