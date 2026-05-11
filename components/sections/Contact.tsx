'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react'
import emailjs from '@emailjs/browser'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'arvindbhandari123456@gmail.com',
    href: 'mailto:arvindbhandari123456@gmail.com',
    color: '#7b6ef6',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/arvind-14',
    href: 'https://github.com/arvind-14',
    color: '#4facfe',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://linkedin.com/in/arvind-bhandari',
    color: '#00f5d4',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pithoragarh, Uttarakhand, India',
    href: '#',
    color: '#f093fb',
  },
]

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-label',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: '.contact-label', start: 'top 88%' } }
      )
      gsap.fromTo(
        '.contact-heading',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.contact-heading', start: 'top 88%' } }
      )
      gsap.fromTo(
        '.contact-link',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.contact-link', start: 'top 88%' } }
      )
      gsap.fromTo(
        '.contact-form',
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.contact-form', start: 'top 88%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      await emailjs.sendForm(
        'service_33835s5',
        'template_bfkm298',
        formRef.current!,
        'GjJOuxhCRTwfz37cu'
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inputClass = `
    w-full px-4 py-3.5 rounded-xl font-body text-sm outline-none transition-all duration-300
    bg-white/[0.03] border border-white/[0.07]
    placeholder:text-white/20 text-white/80
    focus:border-[#7b6ef6]/40 focus:bg-white/[0.05]
  `

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 md:py-40" style={{ zIndex: 1 }}>
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#7b6ef6' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="contact-label mb-6 flex justify-center" style={{ opacity: 0 }}>
            <span className="tag">Get in Touch</span>
          </div>
          <h2 className="contact-heading font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight"
            style={{ opacity: 0, color: 'var(--primary)' }}>
            Let's build something<br />
            <span className="gradient-text">remarkable together.</span>
          </h2>
          <p className="contact-heading font-body text-base mt-6 max-w-md mx-auto"
            style={{ opacity: 0, color: 'rgba(255,255,255,0.4)' }}>
            Whether you have a project in mind, need a collaborator, or just want to connect —
            I'm always open to interesting conversations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Links */}
          <div className="space-y-4">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="contact-link flex items-center gap-4 glass glass-hover rounded-2xl p-5 group"
                style={{ opacity: 0 }}
                onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 6, duration: 0.25 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, duration: 0.25 })}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}
                >
                  <link.icon size={18} style={{ color: link.color }} />
                </div>
                <div>
                  <p className="font-mono text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {link.label}
                  </p>
                  <p className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {link.value}
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <span style={{ color: link.color, fontSize: '14px' }}>↗</span>
                </div>
              </a>
            ))}

            {/* Availability note */}
            <div className="contact-link glass rounded-2xl p-5" style={{ opacity: 0 }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400">Available for opportunities</span>
              </div>
              <p className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Currently open to full-time roles, internships, and freelance projects.
                Response time: usually within 24 hours.
              </p>
            </div>
          </div>

          {/* Right - Form */}
          <div className="contact-form" style={{ opacity: 0 }}>
            <div className="glass rounded-2xl p-8">
              <h3 className="font-display font-bold text-lg mb-6" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Send a message
              </h3>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-4"
                >
                  <CheckCircle size={48} style={{ color: '#00f5d4' }} />
                  <p className="font-display font-semibold text-lg" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    Message sent!
                  </p>
                  <p className="font-body text-sm text-center" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="font-mono text-xs text-white/30 uppercase tracking-wide block mb-2">
                      Your Name
                    </label>
                    <input
                      name="user_name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="font-mono text-xs text-white/30 uppercase tracking-wide block mb-2">
                      Email Address
                    </label>
                    <input
                      name="user_email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="font-mono text-xs text-white/30 uppercase tracking-wide block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="font-mono text-xs text-red-400">
                      Something went wrong. Please try emailing directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 rounded-xl font-body font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden group disabled:opacity-60"
                    style={{ background: 'linear-gradient(135deg, #7b6ef6, #4facfe)', color: 'white' }}
                    onMouseEnter={(e) => !status && gsap.to(e.currentTarget, { scale: 1.02, duration: 0.2 })}
                    onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
                  >
                    <div className="absolute inset-0 shimmer-bg opacity-50" />
                    <span className="relative flex items-center gap-2">
                      {status === 'loading' ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Send size={16} />
                      )}
                      {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
