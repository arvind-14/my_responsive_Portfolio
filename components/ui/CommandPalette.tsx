'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COMMANDS = [
  {
    key: "1",
    label: "Go to About",
    action: () =>
      document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    key: "2",
    label: "Go to Work",
    action: () =>
      document
        .querySelector("#experience")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    key: "3",
    label: "Go to Projects",
    action: () =>
      document
        .querySelector("#projects")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    key: "4",
    label: "Go to Skills",
    action: () =>
      document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    key: "5",
    label: "Go to Contact",
    action: () =>
      document
        .querySelector("#contact")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    key: "e",
    label: "Email Arvind",
    action: () => window.open("mailto:me@arvindbhandari.com"),
  },
  {
    key: "g",
    label: "Open GitHub",
    action: () => window.open("https://github.com/arvind-14", "_blank"),
  },
  {
    key: "l",
    label: "Open LinkedIn",
    action: () =>
      window.open("https://www.linkedin.com/in/arvind-bhandari14/", "_blank"),
  },
  {
    key: "v",
    label: "Download Resume",
    action: () =>
      window.open(
        "https://drive.google.com/file/d/1UVXbQBR4EUNI_OURlUTuMjQC0irynsO4/view",
        "_blank",
      ),
  },
  { key: "Escape", label: "Close palette", action: () => {} },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Cmd/Ctrl+K to open
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(o => !o)
        return
      }
      if (!open) return
      if (e.key === 'Escape') { setOpen(false); return }
      const cmd = COMMANDS.find(c => c.key.toLowerCase() === e.key.toLowerCase())
      if (cmd) { cmd.action(); setOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* Hint in bottom-left corner */}
      <div className="fixed bottom-5 left-5 z-[150] hidden md:flex items-center gap-2"
        style={{ opacity: 0.35 }}>
        <kbd className="font-mono text-[9px] px-1.5 py-0.5 rounded"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)' }}>
          ⌘K
        </kbd>
        <span className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>command palette</span>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[300]"
              style={{ background: 'rgba(6,6,10,0.82)', backdropFilter: 'blur(12px)' }}
              onClick={() => setOpen(false)} />
            {/* Palette */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[301] w-full max-w-md"
              style={{ padding: '0 16px' }}>
              <div className="glass rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(200,255,0,0.2)', boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}>
                {/* Header */}
                <div className="px-5 py-4 flex items-center gap-3"
                  style={{ borderBottom: '1px solid var(--wire)' }}>
                  <span className="font-mono text-xs volt-text">⌘</span>
                  <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    Command Palette — press key to navigate
                  </span>
                </div>
                {/* Commands */}
                <div className="p-2">
                  {COMMANDS.filter(c => c.key !== 'Escape').map(cmd => (
                    <button key={cmd.key}
                      onClick={() => { cmd.action(); setOpen(false) }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-150 group"
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(200,255,0,0.06)'; (e.currentTarget as HTMLElement).style.color = '#f0f0f8' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ''; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)' }}>
                      <kbd className="font-mono text-[10px] px-2 py-0.5 rounded shrink-0"
                        style={{ background: 'rgba(200,255,0,0.1)', border: '1px solid rgba(200,255,0,0.2)', color: '#c8ff00', minWidth: '26px', textAlign: 'center' }}>
                        {cmd.key}
                      </kbd>
                      <span className="font-body text-sm">{cmd.label}</span>
                    </button>
                  ))}
                </div>
                <div className="px-5 py-3 flex items-center justify-between"
                  style={{ borderTop: '1px solid var(--wire)' }}>
                  <span className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
                    esc to close · ⌘K to toggle
                  </span>
                  <span className="font-mono text-[9px] volt-text">arvind.dev</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
