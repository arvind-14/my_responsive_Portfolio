'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
gsap.registerPlugin(ScrollTrigger)

const jobs = [
  {
    company: 'NOYT India',
    role: 'Senior Software Engineer — Full Stack & Mobile',
    period: '2024 – Present', type: 'Full-time', color: '#c8ff00',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&q=80&auto=format&fit=crop',
    bullets: [
      'Engineered myforexeye — dual-layer WebSocket pipelines ingesting live OHLC tick data; reduced server-side computation latency by ~50% via heap-resident in-memory data structures.',
      'Led AWS → GCP → E2E cloud migration; configured Nginx reverse-proxy with SSL load-balancing; maintained near-zero downtime across all transition phases.',
      'Built full-stack IoT fuel-theft detection (MQTT — tilt, GPS, lid events); multi-sensor stream fusion with geo-fence exclusion zones — improved detection accuracy by ~80%.',
      'Developed React Native apps (Holistic HealthTech, Ulikme Dating): biometric auth, FCM push, deep-linking, in-app purchases, App Store + Play Store deployment via Xcode & Android Studio.',
      'Architected Capacitor cross-platform shells — single-webview strategy enabling code reuse while retaining full native API access.',
      'Delivered multi-tenant Healthcare SaaS RBAC — doctor/clinic/admin/super-admin, appointment booking, automated refunds, payment gateway processing.',
      'Integrated GenAI/LLM — custom GPT + RAG pipelines, Salesforce CRM sync, WhatsApp Business API; improved broker response efficiency by ~90%.',
    ],
    tags: ['Node.js','PHP','Angular','React Native','WebSocket','MQTT','AWS','GCP','Nginx','Docker','Redis','GenAI','LLM','RBAC'],
  },
  {
    company: 'Lilyport Globals',
    role: 'Next.js Engineer',
    period: '2023', type: 'Contract', color: '#3b82f6',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&q=80&auto=format&fit=crop',
    bullets: [
      'Developed headless eCommerce storefronts with Next.js 13 App Router & Strapi CMS — SSR/ISR, Stripe/Razorpay integration; achieved sub-2s LCP and 90+ Lighthouse score.',
      'Built reusable Tailwind component libraries with CDN image pipelines and lazy loading — reduced page weight by 40%+, improving Core Web Vitals across all storefronts.',
    ],
    tags: ['Next.js 13','Strapi CMS','Tailwind CSS','Stripe','Razorpay','SSR','ISR'],
  },
  {
    company: 'LzyCrazy',
    role: 'React Developer Intern',
    period: '2023', type: 'Internship', color: '#2dd4bf',
    logo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=120&q=80&auto=format&fit=crop',
    bullets: [
      'Converted Figma designs into responsive React component libraries; eliminated re-render hotspots via React.memo, useMemo, useCallback, and route-level code-splitting — reduced JS bundle by ~35%.',
      'Implemented centralised Axios interceptor layer for auth-token refresh, error normalisation, and optimistic UI updates across all API-driven flows.',
    ],
    tags: ['React.js','Redux','Axios','Performance Optimisation','Figma'],
  },
]

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ex-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, scrollTrigger: { trigger: '.ex-badge', start: 'top 88%' } })
      gsap.fromTo('.ex-head',  { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: '.ex-head', start: 'top 88%' } })
      gsap.fromTo('.ex-card',  { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .14, scrollTrigger: { trigger: '.ex-card', start: 'top 90%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="experience" className="relative py-28 md:py-36" style={{ zIndex: 1 }}>
      <div className="absolute right-0 top-1/3 w-72 h-72 rounded-full opacity-[.05] blur-[90px] pointer-events-none" style={{ background: '#3b82f6' }} />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="ex-badge mb-6" style={{ opacity: 0 }}><span className="tag">Work Experience</span></div>
        <div className="mb-14">
          {["Where I've", 'shipped.'].map((l, i) => (
            <h2 key={i} className={`ex-head font-head text-[clamp(2.8rem,6vw,4.8rem)] leading-[.95] tracking-wide block ${i===1?'volt-text':''}`}
              style={{ opacity: 0, color: i !== 1 ? 'var(--bright)' : undefined }}>{l}</h2>
          ))}
        </div>
        <div className="space-y-5">
          {jobs.map(job => (
            <div key={job.company} className="ex-card glass glass-hover rounded-2xl overflow-hidden" style={{ opacity: 0 }}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 sm:p-7" style={{ borderBottom: '1px solid var(--wire)' }}>
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative" style={{ border: '1px solid var(--wire)' }}>
                  <Image src={job.logo} alt={job.company} fill className="object-cover" sizes="48px" style={{ filter: 'grayscale(20%)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <h3 className="font-body font-bold text-base sm:text-lg" style={{ color: 'var(--bright)' }}>{job.company}</h3>
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded-full"
                      style={{ background: `${job.color}15`, border: `1px solid ${job.color}30`, color: job.color }}>
                      {job.type}
                    </span>
                  </div>
                  <p className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>{job.role}</p>
                </div>
                <span className="font-mono text-xs shrink-0" style={{ color: job.color }}>{job.period}</span>
              </div>
              <div className="p-5 sm:p-7">
                <ul className="space-y-3 mb-5">
                  {job.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: job.color }} />
                      <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.48)' }}>{b}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map(t => (
                    <span key={t} className="font-mono text-[10px] px-2 py-1 rounded-lg"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--wire)', color: 'rgba(255,255,255,0.38)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
