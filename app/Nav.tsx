"use client"

import { useEffect, useState } from "react"

const LINKS = [
  { id: "projects", label: "Work" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Toolkit" },
  { id: "contact", label: "Contact" },
]

export default function Nav() {
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id) },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    LINKS.forEach((l) => { const el = document.getElementById(l.id); if (el) obs.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true })
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll) }
  }, [])

  return (
    <nav aria-label="Main" className={`fixed top-0 w-full z-50 transition-colors ${scrolled || open ? "bg-[#080B10]/90 backdrop-blur border-b border-white/10" : ""}`}>
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#top" className="leading-tight">
          <span className="block text-lg font-extrabold uppercase tracking-tight text-[#E2EDF4]">Subal Bhattarai</span>
          <span className="block text-xs text-[#8A97A6]">AI products, grounded in data</span>
        </a>
        <div className="hidden sm:flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2EDF4]">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}
              className={`transition-colors hover:text-[#FFD23F] ${active === l.id ? "text-[#FFD23F]" : ""}`}>{l.label}</a>
          ))}
        </div>
        <button className="sm:hidden -mr-2 p-2 text-[#E2EDF4]" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="sm:hidden px-6 pb-6 space-y-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#E2EDF4]">
          {LINKS.map((l) => <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block">{l.label}</a>)}
        </div>
      )}
    </nav>
  )
}
