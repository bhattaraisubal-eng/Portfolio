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
          justifyContent: "center", padding: 80, background: "#080B10", color: "#E2EDF4",
        }}
      >
        <div style={{ fontSize: 28, color: "#8A97A6", fontWeight: 700, letterSpacing: 6, fontFamily: "monospace" }}>PORTFOLIO</div>
        <div style={{ fontSize: 84, fontWeight: 900, marginTop: 16 }}>Subal Bhattarai</div>
        <div style={{ fontSize: 36, color: "#FFD23F", marginTop: 24, maxWidth: 950 }}>
          AI products that are grounded, safe, and useful, at the intersection of math, finance, and AI.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 48, fontSize: 26, color: "#E2EDF4" }}>
          {[["Shift Companion", "#FF6B4A"], ["Fee Billing Migration", "#FFD23F"], ["SEC Filing RAG", "#2EC4B6"]].map(([t]) => (
            <div key={t} style={{ padding: "10px 20px", border: "2px solid #2A3646", borderRadius: 999, fontWeight: 700 }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size
  )
}
