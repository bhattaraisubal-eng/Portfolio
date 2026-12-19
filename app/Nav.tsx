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
      className={`px-3 py-1.5 rounded-full border-2 transition-colors ${active === l.id ? "bg-[#FFD23F] border-[#111]" : "border-transparent hover:border-[#111]"} ${mobile ? "block py-3 text-base" : ""}`}
    >
      {l.label}
    </a>
  )

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#FFF8EE]/95 backdrop-blur-sm border-b-2 border-[#111]" aria-label="Main">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B4A] border-2 border-[#111] text-sm font-black text-[#111]">SB</a>
        <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#111]">
          {LINKS.map((l) => link(l))}
        </div>
        <button
          className="sm:hidden -mr-2 p-2 text-[#111]"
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
        <div className="sm:hidden px-6 pb-4 text-[#111] font-bold border-t-2 border-[#111] bg-[#FFF8EE] space-y-1">
          {LINKS.map((l) => link(l, true))}
        </div>
      )}
    </nav>
  )
}
