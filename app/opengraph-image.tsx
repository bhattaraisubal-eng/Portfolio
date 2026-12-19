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
          justifyContent: "center", padding: 80, background: "#FFF8EE", color: "#111",
        }}
      >
        <div style={{ fontSize: 28, color: "#FF6B4A", fontWeight: 700, fontFamily: "monospace" }}>Portfolio</div>
        <div style={{ fontSize: 84, fontWeight: 900, marginTop: 16 }}>Subal Bhattarai</div>
        <div style={{ fontSize: 36, color: "#333", marginTop: 24, maxWidth: 950 }}>
          AI products that are grounded, safe, and useful, at the intersection of math, finance, and AI.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 48, fontSize: 26, color: "#111" }}>
          {[["Shift Companion", "#FF6B4A"], ["Fee Billing Migration", "#FFD23F"], ["SEC Filing RAG", "#2EC4B6"]].map(([t, c]) => (
            <div key={t} style={{ padding: "10px 20px", border: "3px solid #111", borderRadius: 14, background: c, fontWeight: 700 }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size
  )
}
