"use client"

import { useEffect, useState } from "react"

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research & Writing" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
]

export default function Nav() {
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const link = (l: (typeof LINKS)[number], mobile = false) => (
    <a
      key={l.id}
      href={`#${l.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === l.id ? "true" : undefined}
      className={`nav-link transition-colors hover:text-white ${active === l.id ? "active text-white" : ""} ${mobile ? "block py-3 text-base" : ""}`}
    >
      {l.label}
    </a>
  )

  return (
    <nav className="fixed top-0 w-full z-50 glass" aria-label="Main">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm font-bold gradient-text">SB</a>
        <div className="hidden sm:flex items-center gap-6 text-sm text-zinc-400">
          {LINKS.map((l) => link(l))}
        </div>
        <button
          className="sm:hidden -mr-2 p-2 text-zinc-300"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="sm:hidden px-6 pb-4 text-zinc-300 border-t border-white/[0.04] bg-[#0a0a0a]">
          {LINKS.map((l) => link(l, true))}
        </div>
      )}
    </nav>
  )
}
