'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { motion, AnimatePresence } from 'framer-motion'

const ROLES = ['Backend Systems','Real-Time Pipelines','Cloud Infrastructure','Mobile Engineering','Distributed Systems']

// Typewriter lines that run in the terminal
const TERMINAL_LINES = [
  { cmd: '$ whoami', out: 'arvind_bhandari' , color: '#c8ff00' },
  { cmd: '$ cat experience.txt', out: '~3 yrs · NOYT India · Lilyport · LzyCrazy', color: '#f0f0f8' },
  { cmd: '$ ping myforexeye --latency', out: '✓ 50% latency reduction achieved', color: '#2dd4bf' },
  { cmd: '$ kubectl get services --all', out: 'FinTech  HealthTech  eCommerce  IoT  ✓', color: '#3b82f6' },
  { cmd: '$ npx impact --show', out: '80% IoT accuracy · 90% broker efficiency', color: '#f59e0b' },
  { cmd: '$ git log --oneline -1', out: 'a3f9c2e  feat: ship production-grade systems', color: '#c8ff00' },
  { cmd: '$ echo $STACK', out: 'Node · React Native · AWS · GCP · WebSocket · MQTT', color: '#e879f9' },
  { cmd: '$ status --hire', out: '🟢  OPEN  to new opportunities', color: '#4ade80' },
]

function TerminalWindow() {
  const [lines, setLines] = useState<{ cmd: string; out: string; color: string; done: boolean }[]>([])
  const [typing, setTyping] = useState<string>('')
  const [phase, setPhase] = useState<'cmd' | 'out' | 'wait'>('cmd')
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (lineIdx >= TERMINAL_LINES.length) {
      // loop from start after pause
      const t = setTimeout(() => { setLines([]); setLineIdx(0); setCharIdx(0); setPhase('cmd') }, 3000)
      return () => clearTimeout(t)
    }

    const cur = TERMINAL_LINES[lineIdx]

    if (phase === 'cmd') {
      if (charIdx < cur.cmd.length) {
        const t = setTimeout(() => {
          setTyping(cur.cmd.slice(0, charIdx + 1))
          setCharIdx(c => c + 1)
        }, 38 + Math.random() * 25)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => { setPhase('out'); setCharIdx(0) }, 180)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'out') {
      if (charIdx < cur.out.length) {
        const t = setTimeout(() => {
          setCharIdx(c => c + 1)
        }, 18 + Math.random() * 12)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setLines(l => [...l, { ...cur, done: true }])
          setTyping('')
          setCharIdx(0)
          setLineIdx(i => i + 1)
          setPhase('cmd')
        }, 420)
        return () => clearTimeout(t)
      }
    }
  }, [lineIdx, charIdx, phase])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [lines, charIdx])

  const curLine = lineIdx < TERMINAL_LINES.length ? TERMINAL_LINES[lineIdx] : null

  return (
    <div className="relative w-full" style={{ fontFamily: 'var(--font-mono)' }}>
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 rounded-t-2xl"
        style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-3 font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
          arvind@engineer:~
        </span>
        <span className="ml-auto font-mono text-[9px] text-green-400 animate-pulse">● live</span>
      </div>
      {/* Body */}
      <div ref={scrollRef}
        className="rounded-b-2xl p-5 overflow-y-auto"
        style={{ background: 'rgba(6,6,10,0.92)', minHeight: '320px', maxHeight: '380px' }}>
        {lines.map((l, i) => (
          <div key={i} className="mb-2">
            <div className="text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <span style={{ color: '#c8ff00' }}>▶</span> {l.cmd}
            </div>
            <div className="text-xs pl-3 font-medium" style={{ color: l.color }}>{l.out}</div>
          </div>
        ))}
        {/* Current line being typed */}
        {curLine && phase === 'cmd' && (
          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
            <span style={{ color: '#c8ff00' }}>▶</span> {typing}
            <span className="inline-block w-2 h-3 ml-0.5 animate-pulse" style={{ background: '#c8ff00', verticalAlign: 'text-bottom' }}/>
          </div>
        )}
        {curLine && phase === 'out' && (
          <div className="mb-2">
            <div className="text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <span style={{ color: '#c8ff00' }}>▶</span> {curLine.cmd}
            </div>
            <div className="text-xs pl-3 font-medium" style={{ color: curLine.color }}>
              {curLine.out.slice(0, charIdx)}
              <span className="inline-block w-1.5 h-3 ml-0.5 animate-pulse" style={{ background: curLine.color, verticalAlign: 'text-bottom' }}/>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Floating metric cards
const METRICS = [
  { value: '50%',  label: 'Latency Cut',       sub: 'myforexeye forex platform', color: '#c8ff00', delay: 0 },
  { value: '~3yr', label: 'Production',         sub: 'FinTech · HealthTech · IoT',  color: '#3b82f6', delay: 0.4 },
  { value: '80%',  label: 'IoT Accuracy',       sub: 'Fuel-theft detection',        color: '#2dd4bf', delay: 0.8 },
  { value: '90%',  label: 'Broker Efficiency',  sub: 'GenAI/LLM automation',        color: '#f59e0b', delay: 1.2 },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const roleRef = useRef<HTMLSpanElement>(null)
  const [roleIdx, setRoleIdx] = useState(0)
  const [roleVisible, setRoleVisible] = useState(true)

  useEffect(() => {
    // Spotlight mouse tracking
    const hero = heroRef.current
    if (hero && spotRef.current) {
      const sp = spotRef.current
      let ticking = false
      const onMove = (e: MouseEvent) => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const r = hero.getBoundingClientRect()
            const x = ((e.clientX - r.left) / r.width) * 100
            const y = ((e.clientY - r.top)  / r.height) * 100
            sp.style.setProperty('--sx', x + '%')
            sp.style.setProperty('--sy', y + '%')
            ticking = false
          })
          ticking = true
        }
      }
      hero.addEventListener('mousemove', onMove, { passive: true })
      return () => hero.removeEventListener('mousemove', onMove)
    }
  }, [])

  // Role rotator
  useEffect(() => {
    const iv = setInterval(() => {
      setRoleVisible(false)
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % ROLES.length)
        setRoleVisible(true)
      }, 350)
    }, 2600)
    return () => clearInterval(iv)
  }, [])

  // Entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.1 })
    tl.fromTo('.h-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo('.h-line',  { opacity: 0, y: 70, skewY: 2 }, { opacity: 1, y: 0, skewY: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, '-=0.2')
      .fromTo('.h-role',  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.h-desc',  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.h-ctas',  { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.25')
      .fromTo('.h-meta',  { opacity: 0 },         { opacity: 1, duration: 0.5 }, '-=0.2')
      .fromTo('.h-right', { opacity: 0, x: 30 },  { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .fromTo('.h-metric',{ opacity: 0, y: 20, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.4)', stagger: 0.1 }, '-=0.4')
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Spotlight overlay */}
      <div
        ref={spotRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(600px circle at var(--sx,50%) var(--sy,40%), rgba(200,255,0,0.07) 0%, transparent 65%)",
        }}
      />
      {/* Ambient blobs */}
      <div
        className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 -left-20 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(200,255,0,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-24 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* ── LEFT ── */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Availability badge */}
            <div
              className="h-badge mb-6 flex items-center gap-3"
              style={{ opacity: 0 }}
            >
              <span className="tag">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to new roles
              </span>
              <span
                className="font-mono text-[10px] uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                · Delhi, India
              </span>
            </div>

            {/* Name */}
            <div className="overflow-hidden mb-0.5">
              <h1
                className="h-line font-head text-[clamp(4rem,11vw,8rem)] leading-[.9] tracking-wide"
                style={{ opacity: 0, color: "var(--bright)" }}
              >
                ARVIND
              </h1>
            </div>
            <div className="overflow-hidden mb-5">
              <h1
                className="h-line font-head text-[clamp(4rem,11vw,8rem)] leading-[.9] tracking-wide volt-text"
                style={{ opacity: 0 }}
              >
                BHANDARI
              </h1>
            </div>

            {/* Animated role */}
            <div
              className="h-role flex items-center gap-3 mb-5 h-7 overflow-hidden"
              style={{ opacity: 0 }}
            >
              <span
                className="w-6 h-px shrink-0"
                style={{ background: "var(--volt)" }}
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-body font-semibold text-base sm:text-lg"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Description */}
            <p
              className="h-desc font-body text-sm sm:text-[15px] leading-relaxed max-w-md mb-8"
              style={{ opacity: 0, color: "rgba(255,255,255,0.42)" }}
            >
              Senior Software Engineer shipping{" "}
              <span style={{ color: "rgba(255,255,255,0.8)" }}>
                scalable distributed systems
              </span>
              , real-time WebSocket/MQTT pipelines, and cross-platform mobile
              apps. Reduced server latency by{" "}
              <span style={{ color: "var(--volt)", fontWeight: 700 }}>50%</span>{" "}
              on a live forex platform at{" "}
              <span style={{ color: "rgba(255,255,255,0.75)" }}>
                NOYT India
              </span>
              .
            </p>

            {/* CTA buttons */}
            <div
              className="h-ctas flex flex-wrap gap-3 mb-8"
              style={{ opacity: 0 }}
            >
              <button
                className="px-6 py-3 rounded-xl font-body font-bold text-sm flex items-center gap-2 relative overflow-hidden transition-all duration-200"
                style={{ background: "var(--volt)", color: "#06060a" }}
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform =
                    "scale(1.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                }}
              >
                <span className="relative z-10">View Projects ↓</span>
                <div className="absolute inset-0 shimmer" />
              </button>
              <a
                href="https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl font-body font-bold text-sm glass glass-hover transition-all duration-200"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Resume ↗
              </a>
              <button
                className="px-6 py-3 rounded-xl font-body font-bold text-sm glass glass-hover transition-all duration-200"
                style={{ color: "rgba(255,255,255,0.45)" }}
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Hire Me →
              </button>
            </div>

            {/* Meta row */}
            <div
              className="h-meta flex flex-wrap gap-x-6 gap-y-2"
              style={{ opacity: 0 }}
            >
              {[
                { k: "Email", v: "me@arvindbhandari.com" },
                { k: "GitHub", v: "github.com/arvind-14" },
                { k: "LinkedIn", v: "in/arvind-bhandari14" },
              ].map((m) => (
                <div key={m.k}>
                  <p
                    className="font-mono text-[9px] uppercase tracking-widest mb-0.5"
                    style={{ color: "rgba(255,255,255,0.2)" }}
                  >
                    {m.k}
                  </p>
                  <p
                    className="font-mono text-xs"
                    style={{ color: "rgba(255,255,255,0.48)" }}
                  >
                    {m.v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Terminal + metrics ── */}
          <div
            className="h-right lg:col-span-6 flex flex-col gap-5"
            style={{ opacity: 0 }}
          >
            {/* Terminal card */}
            <div
              className="glass rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(200,255,0,0.12)" }}
            >
              <TerminalWindow />
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-3">
              {METRICS.map((m, i) => (
                <motion.div
                  key={m.label}
                  className="h-metric glass glass-hover rounded-xl p-4 cursor-default relative overflow-hidden group"
                  style={{ opacity: 0, border: `1px solid ${m.color}18` }}
                  whileHover={{ y: -3, borderColor: m.color + "40" }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 100%, ${m.color}12, transparent 70%)`,
                    }}
                  />
                  <div
                    className="font-head text-[2rem] leading-none mb-1"
                    style={{ color: m.color }}
                  >
                    {m.value}
                  </div>
                  <p
                    className="font-body font-semibold text-xs mb-0.5"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    {m.label}
                  </p>
                  <p
                    className="font-mono text-[10px]"
                    style={{ color: "rgba(255,255,255,0.28)" }}
                  >
                    {m.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2, duration: 0.5 }}
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span
            className="font-mono text-[9px] uppercase tracking-[.2em]"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            scroll
          </span>
          <div
            className="w-px h-10 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background:
                  "linear-gradient(to bottom, var(--volt), transparent)",
              }}
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.button>
      </div>
    </section>
  );
}
