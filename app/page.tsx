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


const btn = "inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#111] font-bold text-sm transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111] active:translate-y-0 active:shadow-none"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function Arrow() {
  return <span aria-hidden="true">&rarr;</span>
}

function ProjectBlock({ p, featured = false }: { p: Project; featured?: boolean }) {
  return (
    <article
      className="rounded-3xl border-2 border-[#111] shadow-[6px_6px_0_#111] overflow-hidden h-full flex flex-col"
      style={{ background: p.color, color: p.ink }}
    >
      <div className={`p-7 md:p-10 flex-1 flex ${featured ? "flex-col lg:flex-row gap-10" : "flex-col"}`}>
        <div className="flex-1 min-w-0 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80 mb-3">{p.kind}</p>
          <h3 className={`${featured ? "text-4xl md:text-6xl" : "text-3xl"} font-black tracking-tight leading-[0.95] mb-5`}>
            {p.live ? <a href={p.live} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-4 underline-offset-4">{p.title}</a> : p.title}
          </h3>
          <p className={`${featured ? "text-lg" : "text-base"} leading-relaxed mb-6 max-w-2xl font-medium`}>{p.summary}</p>

          <div className="mt-auto">
            <div className="flex flex-wrap gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#111] text-white`}>
                  Open app <Arrow />
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#111] text-white`}>
                  &#9654; Watch demo
                </a>
              )}
              <a href={`https://github.com/bhattaraisubal-eng/${p.repo}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#FFF8EE] text-[#111]`}>
                <GithubIcon className="h-4 w-4" /> Source <Arrow />
              </a>
            </div>
          </div>
        </div>

        {featured && p.image && (
          <a href={p.demo ?? p.image.src} target="_blank" rel="noopener noreferrer" className="shrink-0 self-center lg:self-start" aria-label="Open demo GIF full size">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image.src} alt={p.image.alt} width={260} height={562} loading="lazy"
              className="w-[260px] h-auto rounded-[28px] border-2 border-[#111] shadow-[6px_6px_0_#111] rotate-2 hover:rotate-0 transition-transform" />
          </a>
        )}
      </div>
    </article>
  )
}

const STEP = 0.9
const CYCLE = 4.2

function NeuralNet() {
  const layers = [
    { x: 40, n: 3, color: "#FFD23F", label: (i: number) => `x${"₁₂₃"[i]}` },
    { x: 150, n: 4, color: "#2EC4B6" },
    { x: 260, n: 4, color: "#3D5AFE" },
    { x: 370, n: 2, color: "#FF6B4A", label: (i: number) => `ŷ${"₁₂"[i]}` },
  ]
  const H = 300
  const pos = layers.map((l) => Array.from({ length: l.n }, (_, i) => ({ x: l.x, y: (H / (l.n + 1)) * (i + 1) })))
  return (
    <figure className="w-full max-w-[440px]" aria-label="Diagram of a small neural network">
      <svg viewBox="0 0 410 300" className="w-full h-auto">
        {pos.slice(0, -1).map((col, li) =>
          col.flatMap((a, ai) =>
            pos[li + 1].map((b, bi) => (
              <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke="#111" strokeWidth={1.5} strokeOpacity={0.55} className="nn-edge"
                style={{ animationDelay: `${(li * 7 + ai * 3 + bi) * 0.12}s` }} />
            ))
          )
        )}
        {pos.slice(0, -1).map((col, li) =>
          col.flatMap((a, ai) =>
            pos[li + 1].map((b, bi) =>
              (ai + bi + li) % 2 === 0 ? (
                <circle key={`sig-${li}-${ai}-${bi}`} r={4.5} fill="#FF6B4A" stroke="#111" strokeWidth={1.5} className="nn-signal" opacity={0}>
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
              <circle cx={c.x} cy={c.y} r={17} fill="none" stroke={layers[li].color} strokeWidth={3} opacity={0} className="nn-signal">
                <animate attributeName="r" dur={`${CYCLE}s`} repeatCount="indefinite" values="17;17;28;17" keyTimes={`0;${(li * STEP) / CYCLE};${Math.min((li * STEP + 0.5) / CYCLE, 0.99)};1`} />
                <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;0.9;0;0" keyTimes={`0;${(li * STEP) / CYCLE};${(li * STEP + 0.05) / CYCLE};${Math.min((li * STEP + 0.5) / CYCLE, 0.99)};1`} />
              </circle>
              <circle cx={c.x} cy={c.y} r={17} fill={layers[li].color} stroke="#111" strokeWidth={2.5} />
              {layers[li].label && (
                <text x={c.x} y={c.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#111" fontFamily="Georgia, serif" fontStyle="italic">
                  {layers[li].label!(i)}
                </text>
              )}
            </g>
          ))
        )}
      </svg>
      <figcaption className="mt-3 text-center font-serif italic text-sm sm:text-lg whitespace-nowrap">
        &#375; = &sigma;(W<sub>3</sub>&thinsp;&sigma;(W<sub>2</sub>&thinsp;&sigma;(W<sub>1</sub>x + b<sub>1</sub>) + b<sub>2</sub>) + b<sub>3</sub>)
      </figcaption>
    </figure>
  )
}

function SectionTitle({ n, math, children }: { n: string; math: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="flex items-baseline gap-4 text-4xl md:text-6xl font-black tracking-tight">
        <span className="text-lg md:text-xl font-bold text-[#FF6B4A]">{n}</span>
        {children}
      </h2>
      <p className="mt-2 ml-10 md:ml-12 font-serif italic text-lg text-[#555]">{math}</p>
    </div>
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
    <div id="top" className="min-h-screen bg-[#FFF8EE] text-[#111]">
      <Nav />

      {/* Hero */}
      <section className="graph-paper px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center gap-12">
          <div className="flex-1 min-w-0">
          <p className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#FFD23F] border-2 border-[#111] text-sm font-bold">
            Hi, I&apos;m Subal
          </p>
          <h1 className="text-[clamp(2.75rem,6.5vw,5.75rem)] font-black tracking-tighter leading-[1.04] mb-10">
            I build AI products that are{" "}
            <span className="bg-[#FF6B4A] px-2 rounded-xl [box-decoration-break:clone]">grounded</span>,{" "}
            <span className="bg-[#2EC4B6] px-2 rounded-xl [box-decoration-break:clone]">safe</span>, and{" "}
            <span className="bg-[#FFD23F] px-2 rounded-xl [box-decoration-break:clone]">useful</span>.
          </h1>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-[#111] text-white`}>View projects <Arrow /></a>
            {HAS_RESUME && (
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={`${btn} bg-white`}>Résumé (PDF)</a>
            )}
            <a href="#contact" className={`${btn} bg-white`}>Contact</a>
            <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" className={`${btn} bg-white`} aria-label="GitHub">
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
          </div>
          <div className="shrink-0 flex justify-center lg:w-[440px] rounded-3xl border-2 border-[#111] bg-white p-6 shadow-[6px_6px_0_#111]">
            <NeuralNet />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-20 border-t-2 border-[#111]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle n="01" math={<>&sum;<sub>i</sub> idea<sub>i</sub> &rarr; shipped</>}>Projects</SectionTitle>
          <ProjectBlock p={PROJECTS[0]} featured />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {PROJECTS.slice(1).map((p) => (
              <ProjectBlock key={p.repo} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Research & Writing */}
      <section id="research" className="px-6 py-20 border-t-2 border-[#111]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle n="02" math={<>&part;(understanding) / &part;t &gt; 0</>}>Research &amp; Writing</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            {WRITING.map((w) => (
              <a key={w.href} href={w.href} target="_blank" rel="noopener noreferrer"
                className="group block rounded-3xl border-2 border-[#111] p-8 shadow-[6px_6px_0_#111] transition-transform hover:-translate-y-1"
                style={{ background: w.color }}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3">{w.label}</p>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight mb-4">{w.title}</h3>
                <p className="font-medium leading-relaxed mb-6">{w.body}</p>
                <span className="font-bold underline underline-offset-4 decoration-2">Read it <Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-20 border-t-2 border-[#111]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle n="03" math={<>f : problems &rarr; solutions</>}>Skills</SectionTitle>
          <div className="grid sm:grid-cols-3 gap-8">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-lg font-black mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-full bg-white border-2 border-[#111] text-sm font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 bg-[#111] text-[#FFF8EE]">
        <div className="max-w-6xl mx-auto">
          <p className="text-lg font-bold text-[#FFD23F] mb-4">04 &middot; Contact <span className="font-serif italic font-normal text-[#FFF8EE]/70 ml-2">lim<sub>t&rarr;&infin;</sub> P(reply) = 1</span></p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-10">
            Let&apos;s build something <span className="text-[#FF6B4A]">useful</span>.
          </h2>
          <div className="flex flex-wrap gap-3 text-[#111]">
            <a href={`mailto:${EMAIL}`} className={`${btn} bg-[#FFD23F] border-[#FFD23F]`}>{EMAIL}</a>
            <CopyEmail email={EMAIL} />
            <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#FFF8EE]`}>GitHub</a>
            <a href="https://dev.to/bhattaraisubaleng" target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#FFF8EE]`}>dev.to</a>
          </div>
          <p className="mt-16 text-sm text-[#bbb]">Built by Subal Bhattarai</p>
        </div>
      </section>
    </div>
  )
}
