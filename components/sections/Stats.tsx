'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
gsap.registerPlugin(ScrollTrigger)

const stats = [
  { val: 50,  sfx: '%',  label: 'Latency Reduced',     sub: 'Server-side computation — myforexeye live forex', c: '#c8ff00' },
  { val: 80,  sfx: '%',  label: 'Detection Accuracy',  sub: 'IoT fuel-theft system improvement',                c: '#3b82f6' },
  { val: 90,  sfx: '%',  label: 'Broker Efficiency',   sub: 'GenAI/LLM workflow automation at NOYT',            c: '#2dd4bf' },
  { val: 40,  sfx: '%+', label: 'Page Weight Cut',     sub: 'eCommerce storefronts via CDN optimisation',       c: '#f59e0b' },
]

const certs = [
  { title: 'Cyber Forensics Certification', org: 'BSNL & ALTTC — 2020', c: '#2dd4bf',
    img: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&q=75&auto=format&fit=crop' },
  { title: 'Machine Learning using Python', org: 'Ensino R&D Pvt. Ltd. — 2022', c: '#3b82f6',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=75&auto=format&fit=crop' },
  { title: 'GO Hackathon — SAMADHAN', org: 'National-level Ideathon · College Disciplinary Head', c: '#c8ff00',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=75&auto=format&fit=crop' },
  { title: 'B.Tech CSE Graduate', org: 'KEC Almora · GPA 7.0 · 2019 – 2023', c: '#e879f9',
    img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=75&auto=format&fit=crop' },
]

export function Stats() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.st-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, scrollTrigger: { trigger: '.st-badge', start: 'top 88%' } })
      gsap.fromTo('.st-head',  { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: '.st-head', start: 'top 88%' } })
      gsap.fromTo('.st-num',   { opacity: 0, y: 40, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .85, stagger: .1, scrollTrigger: { trigger: '.st-num', start: 'top 88%' } })
      gsap.fromTo('.st-cert',  { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .8, stagger: .1, scrollTrigger: { trigger: '.st-cert', start: 'top 88%' } })

      // Animated counters
      ScrollTrigger.create({
        trigger: '.st-count', start: 'top 85%',
        onEnter: () => {
          document.querySelectorAll<HTMLElement>('.st-count').forEach(el => {
            const target = parseInt(el.getAttribute('data-v') || '0')
            const obj = { v: 0 }
            gsap.to(obj, {
              v: target, duration: 2.2, ease: 'power2.out',
              onUpdate: () => { el.textContent = Math.round(obj.v).toString() },
            })
          })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="stats" className="relative py-28 md:py-36" style={{ zIndex: 1 }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(200,255,0,0.03) 0%, transparent 65%)' }} />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="st-badge mb-6" style={{ opacity: 0 }}><span className="tag">Impact & Achievements</span></div>
        <div className="mb-14">
          {['Numbers that', 'prove the work.'].map((l, i) => (
            <h2 key={i}
              className={`st-head font-head text-[clamp(2.8rem,6vw,4.8rem)] leading-[.95] tracking-wide block ${i === 1 ? 'volt-text' : ''}`}
              style={{ opacity: 0, color: i !== 1 ? 'var(--bright)' : undefined }}>
              {l}
            </h2>
          ))}
        </div>

        {/* Impact stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map(s => (
            <div key={s.label} className="st-num glass glass-hover rounded-2xl p-5 sm:p-6 group cursor-default"
              style={{ opacity: 0 }}
              onMouseEnter={e => gsap.to(e.currentTarget, { y: -4, duration: .22 })}
              onMouseLeave={e => gsap.to(e.currentTarget, { y:  0, duration: .22 })}>
              <div className="font-head text-[clamp(2.4rem,5vw,3.5rem)] leading-none mb-2 tabular-nums"
                style={{ color: s.c }}>
                <span className="st-count" data-v={s.val}>0</span>
                <span style={{ fontSize: '.58em' }}>{s.sfx}</span>
              </div>
              <p className="font-body font-semibold text-sm mb-1" style={{ color: 'rgba(255,255,255,0.72)' }}>{s.label}</p>
              <p className="font-mono text-[10px] leading-snug" style={{ color: 'rgba(255,255,255,0.28)' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Certs */}
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map(c => (
            <div key={c.title}
              className="st-cert glass glass-hover rounded-2xl overflow-hidden flex items-stretch group cursor-default"
              style={{ opacity: 0 }}
              onMouseEnter={e => gsap.to(e.currentTarget, { x: 4, duration: .22 })}
              onMouseLeave={e => gsap.to(e.currentTarget, { x: 0, duration: .22 })}>
              <div className="relative w-20 sm:w-24 shrink-0">
                <Image src={c.img} alt={c.title} fill className="object-cover" sizes="96px"
                  style={{ filter: 'grayscale(35%) brightness(.7)' }} />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to right, transparent, rgba(6,6,10,0.5))' }} />
              </div>
              <div className="flex-1 p-4 sm:p-5 flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-body font-semibold text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.82)' }}>{c.title}</p>
                  <p className="font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{c.org}</p>
                </div>
                <div className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: c.c, boxShadow: `0 0 8px ${c.c}` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
