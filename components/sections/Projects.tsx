'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    num: '01', title: 'FB Helpdesk', sub: 'Real-Time Facebook Inbox Platform',
    desc: 'Multi-tenant real-time Facebook inbox for high-volume eCommerce operators. Facebook SDK OAuth, Firestore message threading, Socket.IO live agent-push, unified dashboard across multiple business pages.',
    impact: 'Sub-100ms message delivery across concurrent live-chat sessions.',
    tags: ['Next.js','Facebook Graph API','Firebase','Socket.IO','Multi-tenant','Firestore'],
    img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&auto=format&fit=crop',
    color: '#c8ff00', live: '#', code: 'https://github.com/arvind-14',
  },
  {
    num: '02', title: 'Myforexeye Platform', sub: 'High-Frequency Forex Data System',
    desc: 'PHP REST APIs, Node.js backend, Angular frontend with dual-layer WebSocket pipelines ingesting live OHLC tick data. Heap-resident in-memory data structures eliminating DB round-trips on critical paths.',
    impact: '~50% reduction in server-side computation latency on a live production forex platform.',
    tags: ['PHP','Node.js','Angular','WebSocket','React Native','Redis','AWS','GCP'],
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80&auto=format&fit=crop',
    color: '#3b82f6', live: '#', code: 'https://github.com/arvind-14',
  },
  {
    num: '03', title: 'IoT Fuel-Theft Detection', sub: 'Industrial Tank Monitoring System',
    desc: 'MQTT sensor networks tracking tilt angle, lid-open events, and GPS in real time across industrial tanks. Multi-sensor stream fusion with geo-fence exclusion zones to eliminate false positives.',
    impact: '~80% improvement in detection accuracy, drastically reducing industrial revenue leakage.',
    tags: ['MQTT','Node.js','MongoDB','WebSocket','GPS','IoT','GCP','Real-time'],
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80&auto=format&fit=crop',
    color: '#2dd4bf', live: '#', code: 'https://github.com/arvind-14',
  },
  {
    num: '04', title: 'Car Dealership App', sub: 'End-to-End Vehicle Commerce Platform',
    desc: 'Vehicle listing, booking, and service-scheduling platform with RESTful APIs, MongoDB inventory management, and JWT role-separated auth for customers, agents, and managers.',
    impact: 'Streamlined end-to-end vehicle commerce with 3-tier role-based access control.',
    tags: ['React','Node.js','Express.js','MongoDB','JWT','REST API'],
    img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80&auto=format&fit=crop',
    color: '#f59e0b', live: 'https://netphliix-clone.vercel.app/', code: 'https://github.com/arvind-14',
  },
  {
    num: '05', title: 'Movie Streaming Platform', sub: 'Full-Stack MERN Streaming App',
    desc: 'Next.js SSR/ISR streaming application with Firebase Auth, Realtime Database, external metadata API integration, and CDN-optimised poster delivery. Full Netflix-grade features.',
    impact: '90+ Lighthouse score on production Vercel deployment.',
    tags: ['Next.js','Firebase','MERN','SSR','ISR','CDN','React'],
    img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80&auto=format&fit=crop',
    color: '#e879f9', live: 'https://netphliix-clone.vercel.app/', code: 'https://github.com/arvind-14/netphliix-clone',
  },
]

export function Projects() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pr-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, scrollTrigger: { trigger: '.pr-badge', start: 'top 88%' } })
      gsap.fromTo('.pr-head',  { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: '.pr-head', start: 'top 88%' } })
      gsap.fromTo('.pr-card',  { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: '.pr-card', start: 'top 90%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="projects" className="relative py-28 md:py-36" style={{ zIndex: 1 }}>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full opacity-[.05] blur-[90px] pointer-events-none" style={{ background: '#c8ff00' }} />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="pr-badge mb-6" style={{ opacity: 0 }}><span className="tag">Selected Projects</span></div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            {["Systems I've", 'built & shipped.'].map((l, i) => (
              <h2 key={i} className={`pr-head font-head text-[clamp(2.8rem,6vw,4.8rem)] leading-[.95] tracking-wide block ${i===1?'volt-text':''}`}
                style={{ opacity: 0, color: i !== 1 ? 'var(--bright)' : undefined }}>{l}</h2>
            ))}
          </div>
          <p className="pr-head font-body text-sm max-w-xs" style={{ opacity: 0, color: 'rgba(255,255,255,0.32)' }}>
            Each project is a real engineering challenge — solved, shipped, and measured by impact.
          </p>
        </div>
        <div className="space-y-4">
          {projects.map((p, i) => (
            <ProjCard key={p.num} p={p} open={active === i} toggle={() => setActive(active === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjCard({ p, open, toggle }: { p: typeof projects[0]; open: boolean; toggle: () => void }) {
  return (
    <div className="pr-card glass rounded-2xl overflow-hidden cursor-pointer"
      style={{ opacity: 0, border: `1px solid ${open ? p.color + '25' : 'var(--wire)'}`, transition: 'border-color .25s' }}
      onClick={toggle}
      onMouseEnter={e => { if (!open) (e.currentTarget as HTMLElement).style.borderColor = p.color + '20' }}
      onMouseLeave={e => { if (!open) (e.currentTarget as HTMLElement).style.borderColor = 'var(--wire)' }}>
      <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6">
        <span className="font-mono text-xs shrink-0 hidden sm:block" style={{ color: `${p.color}55`, minWidth: '24px' }}>{p.num}</span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <h3 className="font-body font-bold text-base sm:text-xl" style={{ color: open ? p.color : 'rgba(255,255,255,0.85)', transition: 'color .2s' }}>{p.title}</h3>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded-full hidden sm:inline"
              style={{ background: `${p.color}12`, border: `1px solid ${p.color}22`, color: p.color }}>{p.sub}</span>
          </div>
          <p className="font-body text-xs sm:hidden" style={{ color: 'rgba(255,255,255,0.35)' }}>{p.sub}</p>
        </div>
        <div className="hidden md:flex gap-2 shrink-0">
          {p.tags.slice(0, 3).map(t => (
            <span key={t} className="font-mono text-[9px] px-2 py-1 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--wire)', color: 'rgba(255,255,255,0.35)' }}>{t}</span>
          ))}
        </div>
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: .28, ease: [.16,1,.3,1] }}
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: open ? `${p.color}15` : 'rgba(255,255,255,0.04)', border: `1px solid ${open ? p.color+'35' : 'var(--wire)'}`, color: open ? p.color : 'rgba(255,255,255,0.4)' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: .38, ease: [.16,1,.3,1] }} className="overflow-hidden">
            <div className="mx-4 sm:mx-6 mb-5 rounded-2xl overflow-hidden"
              style={{ background: `linear-gradient(135deg,${p.color}07,rgba(255,255,255,0.02))`, border: `1px solid ${p.color}14` }}>
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 relative h-48 md:h-full min-h-[160px]">
                  <Image src={p.img} alt={p.title} fill className="object-cover" sizes="400px"
                    style={{ filter: 'grayscale(15%) brightness(.78)' }} />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(135deg,${p.color}14,transparent)` }} />
                </div>
                <div className="md:col-span-3 p-5 sm:p-6">
                  <p className="font-body text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>{p.desc}</p>
                  <div className="flex items-start gap-2.5 mb-5 p-3 rounded-xl"
                    style={{ background: `${p.color}0a`, border: `1px solid ${p.color}1a` }}>
                    <span style={{ color: p.color }}>↑</span>
                    <p className="font-body text-sm font-semibold" style={{ color: `${p.color}cc` }}>{p.impact}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(t => (
                      <span key={t} className="font-mono text-[9px] px-2 py-1 rounded-lg"
                        style={{ background: `${p.color}0d`, border: `1px solid ${p.color}22`, color: p.color }}>{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.live !== '#' && (
                      <a href={p.live} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                        className="flex-1 py-2.5 rounded-xl font-body font-bold text-sm text-center transition-all duration-200"
                        style={{ background: p.color, color: '#06060a' }}
                        onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.03, duration: .15 })}
                        onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: .15 })}>
                        Live Demo ↗
                      </a>
                    )}
                    <a href={p.code} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                      className="flex-1 py-2.5 rounded-xl font-body font-bold text-sm text-center glass glass-hover transition-all duration-200"
                      style={{ color: 'rgba(255,255,255,0.55)' }}>
                      Source Code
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
