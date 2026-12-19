import { existsSync } from "fs"
import path from "path"
import Nav from "./Nav"
import CopyEmail from "./CopyEmail"

const EMAIL = "bhattaraisubal@gmail.com"
const HAS_RESUME = existsSync(path.join(process.cwd(), "public", "resume.pdf"))

const SKILLS = {
  "Languages & Frameworks": [
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "FastAPI",
    "Node.js",
  ],
  "AI & Data": [
    "Claude API",
    "OpenAI API",
    "LLM Evals",
    "RAG",
    "PostgreSQL",
    "pgvector",
    "DuckDB",
    "SQL / T-SQL",
    "Microsoft Fabric",
    "LangChain",
    "Pandas",
    "Scikit-learn",
    "PyTorch",
    "Hugging Face",
  ],
  Infrastructure: [
    "AWS",
    "Render",
    "Docker",
    "Railway",
    "Vercel",
    "Redis",
    "Git",
    "CI/CD",
  ],
};

type Project = {
  repo: string
  title: string
  kind: string
  summary: string
  image?: { src: string; alt: string }
  features?: { icon: string; title: string; desc: string }[]
  tags: string[]
  color: string
  ink: string
  impact: string[]
  demo?: string
  live?: string
}

const PROJECTS: Project[] = [
  {
    repo: "shift-companion",
    color: "#FF6B4A",
    ink: "#111111",
    impact: ["24/24 evals passing", "Every number grounded in data", "Voice-only while driving"],
    demo: "https://raw.githubusercontent.com/bhattaraisubal-eng/shift-companion/main/docs/demo.gif",
    title: "Shift Companion",
    kind: "Voice-first AI Assistant · Product Prototype",
    summary: "A voice assistant for ride-hail drivers that suggests where to go, answers by voice while driving, and only states numbers backed by data.",
    image: {
      src: "https://raw.githubusercontent.com/bhattaraisubal-eng/shift-companion/main/docs/demo.gif",
      alt: "Demo: a proactive event tip on a street map heatmap, driving mode speaking the tip, a voice answer with confidence and source, a spoken yes, a route along streets, and the trip pay explanation",
    },
    features: [
      { icon: "\u2713", title: "Grounded Answers", desc: "Claude tool calling over DuckDB; every number in an answer must appear in that turn's tool output, or it retries and then says it doesn't know" },
      { icon: "\u2234", title: "Evals: 24/24", desc: "24-question golden set covering groundedness, low-confidence zones, driving-mode length, empty results and out-of-scope requests" },
      { icon: "\u25B6", title: "Safe While Driving", desc: "Voice-only mode, short answers, one nudge at a time, and spoken yes/no confirmation parsed by code, never by the model" },
      { icon: "\u2261", title: "Product Thinking", desc: "One-pager with hypotheses, metrics and guardrails, an A/B + switchback experiment plan, marketplace risks, and graceful fallback when the AI is down" },
    ],
    tags: ["Python", "FastAPI", "DuckDB", "Claude API", "React", "TypeScript", "Web Speech API", "Leaflet", "Evals"],
  },
  {
    repo: "fee-billing-migration-poc",
    color: "#FFD23F",
    ink: "#111111",
    impact: ["$94,239 difference fully explained", "6 defects found", "0 unexplained variances"],
    title: "Advisory Fee Billing Migration",
    kind: "Alteryx \u2192 SQL / Microsoft Fabric",
    summary: "Moved a legacy fee-billing workflow from Alteryx to SQL and proved the new version matches, account by account.",
    features: [
      { icon: "\u2261", title: "Account-level Parity", desc: "Legacy and rebuild run on identical inputs and reconciled per account; every variance attributed to a cause" },
      { icon: "\u26A0", title: "Six Defects Surfaced", desc: "An exceptions report that could never populate, non-monotonic tier pricing, a $2.45M client never invoiced, a double-billed account, and more" },
      { icon: "\u2192", title: "Fabric Target Design", desc: "Lakehouse + Warehouse with T-SQL stored procedures, mapping all 13 Alteryx tools; logic verified locally to the cent" },
      { icon: "\u25B6", title: "Repeatable Process", desc: "Seven-step migration loop with gates that send failures back to the step that can fix them" },
    ],
    tags: ["SQL", "T-SQL", "Microsoft Fabric", "Python", "SQLite", "Alteryx", "Data Reconciliation"],
  },
  {
    repo: "sec-intelligence-system",
    color: "#3D5AFE",
    ink: "#FFFFFF",
    impact: ["1M+ XBRL data points", "5-way query routing", "0\u2013100 confidence scores"],
    title: "SEC Filing Intelligence Engine",
    kind: "Full-Stack RAG System",
    summary: "Ask questions about SEC filings in plain English and get answers with sources.",
    features: [
      { icon: "\u2192", title: "5-Way Query Routing", desc: "Intelligent classification routes queries to metric lookup, timeseries, narrative search, hybrid, or full statement retrieval" },
      { icon: "\u2261", title: "Vector + Relational Retrieval", desc: "pgvector cosine similarity search with cross-encoder reranking, combined with structured XBRL financial data" },
      { icon: "\u2234", title: "Confidence Scoring", desc: "0-100 confidence with 5 weighted signals: retrieval quality, source coverage, cross-source agreement, citations, recency" },
      { icon: "\u25B6", title: "Real-time Streaming", desc: "SSE streaming with live classification display, retrieval plan animation, and progressive answer generation" },
    ],
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "pgvector", "OpenAI", "XBRL", "SSE Streaming", "Railway", "Vercel"],
  },
  {
    repo: "techfeed",
    live: "https://techfeed-api.onrender.com",
    color: "#2EC4B6",
    ink: "#111111",
    impact: ["4 content types, 1 feed"],
    title: "Techfeed",
    kind: "Personal Tech Content Feed",
    summary: "One feed for the tech videos, podcasts and blogs I follow.",
    tags: ["Python", "FastAPI", "React", "Render"],
  },
]



const STEP = 0.9
const CYCLE = 4.2

function NeuralNet({ className = "" }: { className?: string }) {
  const layers = [
    { x: 60, n: 4 }, { x: 260, n: 6 }, { x: 460, n: 6 }, { x: 660, n: 5 }, { x: 860, n: 3 },
  ]
  const H = 520
  const pos = layers.map((l) => Array.from({ length: l.n }, (_, i) => ({ x: l.x, y: (H / (l.n + 1)) * (i + 1) })))
  return (
    <svg viewBox="0 0 920 520" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {pos.slice(0, -1).map((col, li) =>
        col.flatMap((a, ai) =>
          pos[li + 1].map((b, bi) => (
            <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#5B7FA6" strokeWidth={1} strokeOpacity={0.5} />
          ))
        )
      )}
      {pos.slice(0, -1).map((col, li) =>
        col.flatMap((a, ai) =>
          pos[li + 1].map((b, bi) =>
            (ai * 3 + bi + li) % 4 === 0 ? (
              <circle key={`s-${li}-${ai}-${bi}`} r={3.5} fill="#FFD23F" className="nn-signal" opacity={0}>
                <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes={`0;${(li * STEP) / CYCLE};${((li + 1) * STEP) / CYCLE};1`} calcMode="linear" path={`M${a.x},${a.y} L${b.x},${b.y}`} />
                <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes={`0;${(li * STEP) / CYCLE};${(li * STEP + 0.05) / CYCLE};${((li + 1) * STEP - 0.05) / CYCLE};${((li + 1) * STEP) / CYCLE};1`} />
              </circle>
            ) : null
          )
        )
      )}
      {pos.map((col, li) =>
        col.map((c, i) => (
          <g key={`${li}-${i}`}>
            <circle cx={c.x} cy={c.y} r={9} fill="none" stroke="#FFD23F" strokeWidth={2} opacity={0} className="nn-signal">
              <animate attributeName="r" dur={`${CYCLE}s`} repeatCount="indefinite" values="9;9;22;9" keyTimes={`0;${(li * STEP) / CYCLE};${Math.min((li * STEP + 0.6) / CYCLE, 0.99)};1`} />
              <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;0.8;0;0" keyTimes={`0;${(li * STEP) / CYCLE};${(li * STEP + 0.05) / CYCLE};${Math.min((li * STEP + 0.6) / CYCLE, 0.99)};1`} />
            </circle>
            <circle cx={c.x} cy={c.y} r={9} fill="#0E1520" stroke="#7FA3C8" strokeWidth={2} />
          </g>
        ))
      )}
    </svg>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A97A6]">{children}</p>
}

const THUMB_BG: Record<string, string> = {
  "fee-billing-migration-poc": "from-[#1B2A3A] to-[#0E1520]",
  "sec-intelligence-system": "from-[#1D2440] to-[#0E1520]",
  techfeed: "from-[#173232] to-[#0E1520]",
}

function Thumb({ p }: { p: Project }) {
  if (p.image)
    return (
      <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,#1B2A3A_0%,#0E1520_70%)] flex items-center justify-center py-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image.src} alt={p.image.alt} loading="lazy" className="h-full w-auto rounded-2xl border border-white/10 shadow-2xl shadow-black/60" />
      </div>
    )
  return (
    <div className={`w-full h-full bg-gradient-to-br ${THUMB_BG[p.repo] ?? "from-[#1B2A3A] to-[#0E1520]"} flex items-end p-6`}>
      <span className="text-4xl font-extrabold uppercase leading-[0.9] tracking-tight text-[#E2EDF4]/90">
        {p.title.split(" ").slice(0, 2).join(" ")}
      </span>
    </div>
  )
}

function WorkCard({ p, big = false }: { p: Project; big?: boolean }) {
  const primary = p.live ?? p.demo
  return (
    <article className={`group ${big ? "md:col-span-3" : ""}`}>
      <a href={primary ?? `https://github.com/bhattaraisubal-eng/${p.repo}`} target="_blank" rel="noopener noreferrer"
        className={`block overflow-hidden rounded-lg border border-white/10 bg-[#0E1520] ${big ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[16/10]"}`}>
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
          <Thumb p={p} />
        </div>
      </a>
      <div className="mt-4">
        <h3 className={`${big ? "text-2xl" : "text-lg"} font-bold text-[#E2EDF4]`}>{p.title}</h3>
        <p className="mt-1 text-sm text-[#8A97A6] leading-relaxed max-w-xl">{p.summary}</p>
        <div className="mt-3 flex flex-wrap gap-5 text-[11px] font-semibold uppercase tracking-[0.2em]">
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-[#FFD23F] hover:underline">Open app &#8599;</a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-[#FFD23F] hover:underline">Watch demo &#8599;</a>}
          <a href={`https://github.com/bhattaraisubal-eng/${p.repo}`} target="_blank" rel="noopener noreferrer" className="text-[#8A97A6] hover:text-[#E2EDF4]">Source &#8599;</a>
        </div>
      </div>
    </article>
  )
}

const WRITING = [
  {
    href: "https://github.com/bhattaraisubal-eng/RAG-poisoning",
    label: "Experiment · GitHub",
    title: "RAG Poisoning in Multi-Agent LLM Systems",
    body: "How poisoned documents in a RAG knowledge base can push a multi-agent system into leaking customer data, tested against a clean baseline with chi-squared and Fisher’s exact tests.",
    color: "#9B5DE5",
  },
  {
    href: "https://dev.to/bhattaraisubaleng/hybrid-rag-system-over-sec-filings-2gj8",
    label: "Article · dev.to",
    title: "Building a Multi-Route RAG System Over SEC Filings",
    body: "From the naive prototype that hallucinated revenue numbers, through fiscal-year mismatches and XBRL tag renames, to the 5-route retrieval design that finally worked.",
    color: "#FF8FB1",
  },
]

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#080B10] text-[#E2EDF4]">
      <Nav />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-16 overflow-hidden">
        <NeuralNet className="absolute inset-0 w-full h-full opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,11,16,0.7)_0%,rgba(8,11,16,0.85)_75%)]" />
        <div className="relative z-10 text-center">
          <Label>I build AI products that are</Label>
          <h1 className="mt-6 text-[clamp(3.5rem,11vw,9rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            Grounded.<br />
            <span className="text-[#FFD23F]">Safe.</span><br />
            Useful.
          </h1>
        </div>
        <div className="relative z-10 mt-14 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 items-center gap-8">
          <p className="text-sm text-[#B8C4D0] leading-relaxed text-center md:text-left">
            Voice assistants. Data migrations. Retrieval systems.<br />Every number checked against the data.
          </p>
          <div className="flex justify-center">
            <a href="#projects" className="flex h-24 w-24 items-center justify-center rounded-full border border-white/30 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E2EDF4] transition-colors hover:border-[#FFD23F] hover:text-[#FFD23F]">
              Explore<br />the work
            </a>
          </div>
          <div className="flex justify-center md:justify-end gap-6 text-[11px] font-semibold uppercase tracking-[0.2em]">
            {HAS_RESUME && <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD23F]">Résumé</a>}
            <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD23F]">GitHub</a>
            <a href="#contact" className="hover:text-[#FFD23F]">Contact</a>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="projects" className="px-6 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <Label>Selected work</Label>
              <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
                Built to be <span className="text-[#FFD23F]">trusted.</span>
              </h2>
            </div>
            <p className="text-sm text-[#8A97A6] max-w-xs">Things I designed, built and measured.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            <WorkCard p={PROJECTS[0]} big />
            {PROJECTS.slice(1).map((p) => <WorkCard key={p.repo} p={p} />)}
          </div>
        </div>
      </section>

      {/* Research & Writing */}
      <section id="research" className="px-6 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <Label>Research &amp; writing</Label>
          <h2 className="mt-3 mb-12 text-4xl md:text-5xl font-extrabold tracking-tight">
            Notes from the <span className="text-[#FFD23F]">bench.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {WRITING.map((w) => (
              <a key={w.href} href={w.href} target="_blank" rel="noopener noreferrer" className="group block border-t border-white/10 pt-6">
                <Label>{w.label}</Label>
                <h3 className="mt-3 text-xl font-bold group-hover:text-[#FFD23F] transition-colors">{w.title}</h3>
                <p className="mt-2 text-sm text-[#8A97A6] leading-relaxed">{w.body}</p>
                <span className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD23F]">Read &#8599;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <Label>Toolkit</Label>
          <h2 className="mt-3 mb-12 text-4xl md:text-5xl font-extrabold tracking-tight">
            What I build <span className="text-[#FFD23F]">with.</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-10">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-sm font-bold mb-3">{category}</h3>
                <p className="text-sm text-[#8A97A6] leading-7">{items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-28 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <Label>Contact</Label>
          <h2 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
            Let&apos;s build<br />something <span className="text-[#FFD23F]">useful.</span>
          </h2>
          <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-sm text-[#8A97A6]">Open to AI product and engineering roles.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href={`mailto:${EMAIL}`} className="text-lg font-semibold hover:text-[#FFD23F]">{EMAIL}</a>
              <CopyEmail email={EMAIL} />
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A97A6]">
          <span>Subal Bhattarai</span>
          <div className="flex gap-6">
            <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" className="hover:text-[#E2EDF4]">GitHub</a>
            <a href="https://dev.to/bhattaraisubaleng" target="_blank" rel="noopener noreferrer" className="hover:text-[#E2EDF4]">dev.to</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
