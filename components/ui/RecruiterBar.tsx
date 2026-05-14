'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function RecruiterBar() {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Show after 6 seconds if not dismissed
    const t = setTimeout(() => {
      if (!dismissed) setShow(true)
    }, 6000)
    return () => clearTimeout(t)
  }, [dismissed])

  // Keyboard shortcut: press 'R' to toggle recruiter bar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') setShow(s => !s)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 left-1/2 z-[200]"
          style={{ transform: "translateX(-50%)", width: "min(95vw, 720px)" }}
        >
          <div
            className="glass rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{
              border: "1px solid rgba(200,255,0,0.22)",
              boxShadow:
                "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,255,0,0.08)",
            }}
          >
            {/* Green dot */}
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0 mt-0.5 sm:mt-0" />
            {/* Text */}
            <div className="flex-1 min-w-0">
              <p
                className="font-body font-semibold text-sm"
                style={{ color: "rgba(255,255,255,0.85)" }}
              >
                👋 Hi Recruiter! Arvind is{" "}
                <span style={{ color: "#c8ff00" }}>actively open</span> to
                Senior Engineer roles.
              </p>
              <p
                className="font-mono text-[10px] mt-0.5"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                Node.js · React Native · AWS · GCP · WebSocket · MQTT · ~3 yrs
                production exp.
              </p>
            </div>
            {/* CTAs */}
            <div className="flex gap-2 shrink-0 flex-wrap">
              <a
                href="mailto:me@arvindbhandari.com"
                className="px-4 py-2 rounded-xl font-body font-semibold text-xs transition-all duration-200"
                style={{ background: "var(--volt)", color: "#06060a" }}
              >
                Email Me ↗
              </a>
              <a
                href="https://www.linkedin.com/in/arvind-bhandari14/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl font-body font-semibold text-xs glass glass-hover transition-all duration-200"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                LinkedIn ↗
              </a>
              <a
                href="https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl font-body font-semibold text-xs glass glass-hover transition-all duration-200"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Resume ↗
              </a>
            </div>
            {/* Dismiss */}
            <button
              onClick={() => {
                setShow(false);
                setDismissed(true);
              }}
              className="shrink-0 w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs transition-colors duration-200 hover:text-white"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              ✕
            </button>
          </div>
          {/* Hint */}
          <p
            className="text-center font-mono text-[9px] mt-2"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            press <span style={{ color: "rgba(200,255,0,0.5)" }}>R</span> to
            toggle · scroll to explore
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
