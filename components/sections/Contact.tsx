'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
gsap.registerPlugin(ScrollTrigger)

const links = [
  { icon: '✉', label: 'Email',    val: 'me@arvindbhandari.com',             href: 'mailto:me@arvindbhandari.com',              c: '#c8ff00' },
  { icon: '💼', label: 'LinkedIn', val: 'linkedin.com/in/arvind-bhandari14', href: 'https://www.linkedin.com/in/arvind-bhandari14/', c: '#3b82f6' },
  { icon: '🐙', label: 'GitHub',   val: 'github.com/arvind-14',              href: 'https://github.com/arvind-14',              c: '#2dd4bf' },
  { icon: '📞', label: 'Phone',    val: '+91 8755200947',                    href: 'tel:+918755200947',                         c: '#f59e0b' },
  { icon: '📍', label: 'Location', val: 'Delhi, India',                      href: '#',                                         c: '#e879f9' },
]

export function Contact() {
  const ref     = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ct-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, scrollTrigger: { trigger: '.ct-badge', start: 'top 88%' } })
      gsap.fromTo('.ct-head',  { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: '.ct-head', start: 'top 88%' } })
      gsap.fromTo('.ct-link',  { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .8, stagger: .1, scrollTrigger: { trigger: '.ct-link', start: 'top 88%' } })
      gsap.fromTo('.ct-form',  { opacity: 0, x: 36  }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.ct-form', start: 'top 88%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setStatus('loading')
    try {
      // EmailJS — replace with your own service/template/key if needed
      await emailjs.sendForm(
        'service_33835s5',
        'template_bfkm298',
        formRef.current,
        'GjJOuxhCRTwfz37cu'
      )
      setStatus('ok')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5500)
    } catch {
      setStatus('err')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inp = `w-full px-4 py-3.5 rounded-xl font-body text-sm outline-none transition-all duration-200
    bg-white/[.03] border border-white/[.07] placeholder:text-white/20 text-white/80
    focus:border-[rgba(200,255,0,0.35)] focus:bg-white/[.05]`

  return (
    <section ref={ref} id="contact" className="relative py-28 md:py-36" style={{ zIndex: 1 }}>
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full opacity-[.05] blur-[90px] pointer-events-none" style={{ background: '#c8ff00' }} />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="ct-badge mb-6" style={{ opacity: 0 }}><span className="tag">Get in Touch</span></div>
        <div className="text-center mb-16">
          {["Let's build", 'something real.'].map((l, i) => (
            <h2 key={i} className={`ct-head font-head text-[clamp(2.8rem,7vw,5.5rem)] leading-[.93] tracking-wide block ${i===1?'volt-text':''}`}
              style={{ opacity: 0, color: i !== 1 ? 'var(--bright)' : undefined }}>{l}</h2>
          ))}
          <p className="ct-head font-body text-sm sm:text-base mt-6 max-w-md mx-auto"
            style={{ opacity: 0, color: 'rgba(255,255,255,0.38)' }}>
            Open to senior roles, consulting, and interesting engineering problems.
            Response time: usually within 24 hours.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Links */}
          <div className="space-y-3">
            {links.map(lk => (
              <a key={lk.label} href={lk.href}
                target={lk.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="ct-link flex items-center gap-4 glass glass-hover rounded-2xl p-4 sm:p-5 group"
                style={{ opacity: 0 }}
                onMouseEnter={e => gsap.to(e.currentTarget, { x: 6, duration: .2 })}
                onMouseLeave={e => gsap.to(e.currentTarget, { x: 0, duration: .2 })}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg"
                  style={{ background: `${lk.c}12`, border: `1px solid ${lk.c}28` }}>
                  {lk.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>{lk.label}</p>
                  <p className="font-body text-sm truncate" style={{ color: 'rgba(255,255,255,0.65)' }}>{lk.val}</p>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xs" style={{ color: lk.c }}>↗</span>
              </a>
            ))}
            <div className="ct-link glass rounded-2xl p-4 sm:p-5" style={{ opacity: 0 }}>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400">Available for new roles</span>
              </div>
              <p className="font-body text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Actively looking for Senior Engineer / Lead positions.
                Open to FinTech, HealthTech, and high-scale product companies.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="ct-form glass rounded-2xl p-6 sm:p-8" style={{ opacity: 0 }}>
            <h3 className="font-body font-bold text-base mb-6" style={{ color: 'rgba(255,255,255,0.75)' }}>Send a direct message</h3>
            {status === 'ok' ? (
              <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-14 gap-4">
                <div className="text-5xl">✅</div>
                <p className="font-body font-semibold text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>Message sent!</p>
                <p className="font-mono text-xs text-center" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={send} className="space-y-4">
                <div>
                  <label className="font-mono text-[9px] uppercase tracking-widest block mb-2" style={{ color: 'rgba(255,255,255,0.28)' }}>Name</label>
                  <input name="user_name" type="text" required placeholder="Your name"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inp} />
                </div>
                <div>
                  <label className="font-mono text-[9px] uppercase tracking-widest block mb-2" style={{ color: 'rgba(255,255,255,0.28)' }}>Email</label>
                  <input name="user_email" type="email" required placeholder="your@email.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inp} />
                </div>
                <div>
                  <label className="font-mono text-[9px] uppercase tracking-widest block mb-2" style={{ color: 'rgba(255,255,255,0.28)' }}>Message</label>
                  <textarea name="message" required rows={5} placeholder="Tell me about the role or project..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className={`${inp} resize-none`} />
                </div>
                {status === 'err' && (
                  <p className="font-mono text-xs" style={{ color: '#fb7185' }}>
                    Failed to send. Please email me@arvindbhandari.com directly.
                  </p>
                )}
                <button type="submit" disabled={status === 'loading'}
                  className="w-full py-4 rounded-xl font-body font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 relative overflow-hidden disabled:opacity-60"
                  style={{ background: 'var(--volt)', color: '#06060a' }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.02, duration: .15 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: .15 })}>
                  <div className="absolute inset-0 shimmer" />
                  <span className="relative z-10">{status === 'loading' ? 'Sending…' : 'Send Message →'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
