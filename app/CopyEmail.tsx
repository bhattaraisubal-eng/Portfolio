"use client"

import { useState } from "react"

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="inline-flex items-center px-5 py-3 rounded-xl border-2 border-[#FFF8EE] bg-[#FFF8EE] text-[#111] font-bold text-sm transition-transform hover:-translate-y-0.5"
      aria-live="polite"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  )
}
