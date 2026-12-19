"use client"

import { useState } from "react"

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button type="button" aria-live="polite"
      onClick={async () => { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
      className="rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2EDF4] hover:border-[#FFD23F] hover:text-[#FFD23F] transition-colors">
      {copied ? "Copied" : "Copy email"}
    </button>
  )
}
