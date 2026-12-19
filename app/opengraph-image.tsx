import { ImageResponse } from "next/og"

export const alt = "Subal Bhattarai | AI Products & Engineering"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 80, background: "#0a0a0a", color: "#ededed",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(52,211,153,0.25), transparent 45%)",
        }}
      >
        <div style={{ fontSize: 28, color: "#34d399", fontFamily: "monospace" }}>Portfolio</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16 }}>Subal Bhattarai</div>
        <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 24, maxWidth: 950 }}>
          AI products that are grounded, safe, and useful, at the intersection of math, finance, and AI.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 48, fontSize: 26, color: "#d4d4d8" }}>
          {["Shift Companion", "Fee Billing Migration", "SEC Filing RAG"].map((t) => (
            <div key={t} style={{ padding: "10px 20px", border: "1px solid #3f3f46", borderRadius: 12 }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size
  )
}
