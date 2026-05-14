'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
gsap.registerPlugin(ScrollTrigger)

const cards = [
  { icon: '🏗️', title: 'Distributed Systems',  desc: 'Multi-tenant SaaS, microservices, RBAC architectures serving concurrent enterprise clients.', c: '#c8ff00' },
  { icon: '⚡', title: 'Real-Time Pipelines',  desc: 'WebSocket & MQTT fan-out ingesting live OHLC tick data — 50% latency cut on production.', c: '#3b82f6' },
  { icon: '☁️', title: 'Cloud Infrastructure', desc: 'Led AWS→GCP migrations, Nginx SSL, Docker, CI/CD — near-zero downtime throughout.', c: '#2dd4bf' },
  { icon: '📱', title: 'Cross-Platform Mobile', desc: 'React Native apps on App Store & Play Store: biometrics, FCM, deep-linking, purchases.', c: '#f59e0b' },
]

export function About() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = (sel: string, vars: object, trig?: string) =>
        gsap.fromTo(sel, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .85, ease: 'power3.out', ...vars, scrollTrigger: { trigger: trig || sel, start: 'top 88%' } })
      st('.ab-badge', { y: 16 })
      st('.ab-head',  { y: 50, stagger: .08 }, '.ab-head')
      st('.ab-body',  { stagger: .12 }, '.ab-body')
      st('.ab-card',  { y: 40, scale: .96, stagger: .09 }, '.ab-card')
      st('.ab-img',   { x: 40 }, '.ab-img')
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-28 md:py-36"
      style={{ zIndex: 1 }}
    >
      <div
        className="absolute left-0 top-1/4 w-72 h-72 rounded-full opacity-[.05] blur-[90px] pointer-events-none"
        style={{ background: "#c8ff00" }}
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          {/* Text */}
          <div className="lg:col-span-5">
            <div className="ab-badge mb-7" style={{ opacity: 0 }}>
              <span className="tag">About me</span>
            </div>
            <div className="space-y-1 mb-7">
              {["The engineer", "behind the", "system."].map((l, i) => (
                <h2
                  key={i}
                  className={`ab-head font-head text-[clamp(2.8rem,6vw,4.8rem)] leading-[.95] tracking-wide block ${i === 1 ? "volt-text" : ""}`}
                  style={{
                    opacity: 0,
                    color: i !== 1 ? "var(--bright)" : undefined,
                  }}
                >
                  {l}
                </h2>
              ))}
            </div>
            <div
              className="h-px w-full mb-7"
              style={{ background: "var(--wire)" }}
            />
            <div className="space-y-4">
              <p
                className="ab-body font-body text-sm sm:text-[15px] leading-relaxed"
                style={{ opacity: 0, color: "rgba(255,255,255,0.45)" }}
              >
                <span style={{ color: "rgba(255,255,255,0.8)" }}>
                  Senior Software Engineer
                </span>{" "}
                with ~3 years building production-grade distributed systems
                across FinTech (myforexeye), HealthTech (Holistic), eCommerce,
                and IoT.
              </p>
              <p
                className="ab-body font-body text-sm sm:text-[15px] leading-relaxed"
                style={{ opacity: 0, color: "rgba(255,255,255,0.45)" }}
              >
                Proficient in{" "}
                <span style={{ color: "#c8ff00" }}>
                  Node.js, React Native, PHP, AWS, GCP
                </span>{" "}
                and WebSocket/MQTT architectures — with end-to-end iOS and
                Android deployment experience.
              </p>
              <p
                className="ab-body font-body text-sm sm:text-[15px] leading-relaxed"
                style={{ opacity: 0, color: "rgba(255,255,255,0.45)" }}
              >
                I don't just write code — I architect solutions that{" "}
                <span style={{ color: "rgba(255,255,255,0.75)" }}>
                  hold under load, reduce operational overhead, and ship with
                  measurable impact.
                </span>
              </p>
            </div>
            <div
              className="mt-8 flex flex-wrap gap-4 ab-body"
              style={{ opacity: 0 }}
            >
              <a
                href="https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm flex items-center gap-1.5 group transition-all duration-200"
                style={{ color: "var(--volt)" }}
              >
                Download CV{" "}
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  ↗
                </span>
              </a>
              <a
                href="https://github.com/arvind-14"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.28)" }}
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/arvind-bhandari14/"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.28)" }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7 space-y-4">
            {/* Realistic workspace image */}
            <div
              className="ab-img relative rounded-2xl overflow-hidden"
              style={{
                opacity: 0,
                aspectRatio: "16/8",
                border: "1px solid var(--wire)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=900&q=80&auto=format&fit=crop"
                alt="Backend engineering workspace with multiple monitors"
                fill
                className="object-cover"
                style={{ filter: "brightness(.75) saturate(0.8)" }}
                sizes="700px"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(200,255,0,0.05), transparent 50%)",
                }}
              />
              <div className="absolute bottom-3 left-3">
                <span className="tag text-[9px]">
                  🖥 Engineering environment
                </span>
              </div>
            </div>
            {/* Cards 2x2 */}
            <div className="grid grid-cols-2 gap-3">
              {cards.map((c) => (
                <div
                  key={c.title}
                  className="ab-card glass glass-hover rounded-xl p-4 group cursor-default"
                  style={{ opacity: 0 }}
                  onMouseEnter={(e) =>
                    gsap.to(e.currentTarget, { y: -3, duration: 0.22 })
                  }
                  onMouseLeave={(e) =>
                    gsap.to(e.currentTarget, { y: 0, duration: 0.22 })
                  }
                >
                  <div className="text-xl mb-2">{c.icon}</div>
                  <p
                    className="font-body font-semibold text-sm mb-1"
                    style={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    {c.title}
                  </p>
                  <p
                    className="font-body text-xs leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.38)" }}
                  >
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
