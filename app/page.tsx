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
  accent?: "emerald" | "violet"
  impact: string[]
  demo?: string
}

const PROJECTS: Project[] = [
  {
    repo: "shift-companion",
    impact: ["24/24 evals passing", "Every number grounded in data", "Voice-only while driving"],
    demo: "https://raw.githubusercontent.com/bhattaraisubal-eng/shift-companion/main/docs/demo.gif",
    title: "Shift Companion",
    kind: "Voice-first AI Assistant · Product Prototype",
    summary:
      "A multimodal companion for ride-hail drivers that is proactive, safe to use while driving, and grounded in data. It speaks up at the right moment (events letting out, busier zones, breaks, earnings goal), answers by voice in two sentences or less while moving, and never acts without a spoken \u201cyes.\u201d Every number it says is checked against the data before the driver hears it.",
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
    impact: ["$94,239 difference fully explained", "6 defects found", "0 unexplained variances"],
    title: "Advisory Fee Billing Migration",
    kind: "Alteryx \u2192 SQL / Microsoft Fabric",
    summary:
      "Migrated an undocumented Alteryx fee-billing workflow to SQL and proved parity account by account before cutover. Every dollar of the $94,239 difference between legacy and rebuild traces to a specific, documented decision, with zero unexplained variances.",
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
    impact: ["1M+ XBRL data points", "5-way query routing", "0\u2013100 confidence scores"],
    title: "SEC Filing Intelligence Engine",
    kind: "Full-Stack RAG System",
    summary:
      "AI-powered retrieval-augmented generation system for querying SEC EDGAR filings using natural language. Covers the top 10 S&P 500 companies with 1M+ structured XBRL data points and semantic vector search across 10-K and 10-Q filings from 2010 to present.",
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
    impact: ["Videos, Shorts, podcasts, blogs in one feed"],
    title: "Techfeed",
    kind: "Personal Tech Content Feed",
    summary:
      "One feed for the tech content I follow: videos, Shorts, podcasts and blogs in tabs, with search, channel filters, saved and seen items, an in-page YouTube and Spotify player, and a swipeable Shorts viewer. Deployed on Render.",
    tags: ["Python", "FastAPI", "React", "Render"],
  },
]

function ImpactChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 mb-5" aria-label="Results">
      {items.map((t) => (
        <li key={t} className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-xs font-semibold text-emerald-300">
          {t}
        </li>
      ))}
    </ul>
  )
}

function CardButtons({ repo, demo }: { repo: string; demo?: string }) {
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-400 text-black text-sm font-semibold hover:bg-emerald-300 transition-colors">
          &#9654; Watch demo
        </a>
      )}
      <a href={`https://github.com/bhattaraisubal-eng/${repo}`} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700/60 text-sm font-medium text-zinc-200 hover:border-emerald-500/40 hover:text-white transition-colors">
        <GithubIcon className="h-4 w-4" /> Source <ExternalIcon className="h-3.5 w-3.5" />
      </a>
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="holo-tag relative px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/[0.05] text-xs font-mono text-zinc-400">
          {tag}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({ p, featured = false }: { p: Project; featured?: boolean }) {
  const accent = p.accent === "violet" ? "text-violet-400/80" : "text-emerald-400/80"
  return (
    <article className="mega-card rounded-[0.875rem] glass p-0 group h-full flex flex-col">
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/[0.04]">
        <div className="terminal-dots"><span /><span /><span /></div>
        <span className="text-xs font-mono text-zinc-500">{p.repo}</span>
        {featured ? <span className="text-xs font-mono text-emerald-400">Featured</span> : <span className="w-10" />}
      </div>

      <div className={featured ? "p-8" : "p-6 flex-1 flex flex-col"}>
        <div className={p.image && featured ? "flex flex-col md:flex-row gap-8" : "flex-1 flex flex-col"}>
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="mb-4">
              <h3 className={`${featured ? "text-3xl" : "text-xl"} font-bold text-white`}>{p.title}</h3>
              <p className="text-sm text-zinc-400 mt-1 font-mono">&gt; {p.kind}</p>
            </div>
            <ImpactChips items={p.impact} />
            <p className={`text-zinc-400 leading-relaxed mb-6 max-w-3xl ${featured ? "" : "text-sm"}`}>{p.summary}</p>

            {featured && p.features && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {p.features.map((item) => (
                  <div key={item.title} className="feature-cell rounded-lg border border-white/[0.04] bg-white/[0.015] p-4">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className={`${accent} text-lg leading-none`} aria-hidden="true">{item.icon}</span>
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-auto">
              <Tags tags={p.tags} />
              <CardButtons repo={p.repo} demo={p.demo} />
            </div>
          </div>

          {featured && p.image && (
            <a href={p.demo ?? p.image.src} target="_blank" rel="noopener noreferrer" className="shrink-0 self-center md:self-start" aria-label="Open demo GIF full size">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image.src} alt={p.image.alt} width={240} height={519} loading="lazy"
                className="w-[240px] h-auto rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/40 hover:border-emerald-400/30 transition-colors" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function ExternalIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

/* Neural network SVG background — nodes and connections */
function NeuralNetBg() {
  // 4 layers of nodes with connections
  const layers = [
    { x: 80, nodes: [80, 160, 240, 320, 400] },
    { x: 280, nodes: [100, 200, 300, 380] },
    { x: 480, nodes: [120, 220, 320] },
    { x: 680, nodes: [160, 280] },
    { x: 880, nodes: [220] },
  ];

  const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < layers.length - 1; i++) {
    for (const y1 of layers[i].nodes) {
      for (const y2 of layers[i + 1].nodes) {
        lines.push({ x1: layers[i].x, y1, x2: layers[i + 1].x, y2 });
      }
    }
  }

  return (
    <div className="neural-bg">
      <svg
        viewBox="0 0 960 480"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connections */}
        {lines.map((l, i) => (
          <line
            key={`l${i}`}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="rgba(52, 211, 153, 0.4)"
            strokeWidth="0.5"
          />
        ))}
        {/* Nodes */}
        {layers.map((layer, li) =>
          layer.nodes.map((y, ni) => (
            <circle
              key={`n${li}-${ni}`}
              cx={layer.x} cy={y} r="3"
              fill="rgba(52, 211, 153, 0.5)"
            />
          ))
        )}
      </svg>
    </div>
  );
}

function AnimatedNeuralNet() {
  // 4-layer network: 4 → 5 → 4 → 2
  const layers = [
    { x: 30, ys: [45, 105, 165, 225] },
    { x: 110, ys: [25, 75, 125, 175, 225] },
    { x: 190, ys: [45, 105, 165, 225] },
    { x: 270, ys: [105, 165] },
  ];

  // Per-layer colors: emerald, cyan, violet, pink
  const layerColors = [
    { fill: "rgba(52, 211, 153, 0.5)", stroke: "rgba(52, 211, 153, 0.3)", ring: "rgba(52, 211, 153, 0.4)" },
    { fill: "rgba(6, 182, 212, 0.5)", stroke: "rgba(6, 182, 212, 0.3)", ring: "rgba(6, 182, 212, 0.4)" },
    { fill: "rgba(139, 92, 246, 0.5)", stroke: "rgba(139, 92, 246, 0.3)", ring: "rgba(139, 92, 246, 0.4)" },
    { fill: "rgba(236, 72, 153, 0.5)", stroke: "rgba(236, 72, 153, 0.3)", ring: "rgba(236, 72, 153, 0.4)" },
  ];

  // Pulse colors between layers
  const pulseColors = [
    { faint: "rgba(52, 211, 153, 0.08)", bright: "rgba(52, 211, 153, 0.6)" },
    { faint: "rgba(6, 182, 212, 0.08)", bright: "rgba(6, 182, 212, 0.6)" },
    { faint: "rgba(139, 92, 246, 0.08)", bright: "rgba(139, 92, 246, 0.6)" },
  ];

  // Build connections between adjacent layers
  const connections: { x1: number; y1: number; x2: number; y2: number; delay: number; layer: number }[] = [];
  let ci = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    for (const y1 of layers[l].ys) {
      for (const y2 of layers[l + 1].ys) {
        connections.push({ x1: layers[l].x, y1, x2: layers[l + 1].x, y2, delay: ci % 12, layer: l });
        ci++;
      }
    }
  }

  return (
    <svg viewBox="0 0 300 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="nn-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Static connection lines (faint) */}
      {connections.map((c, i) => (
        <line
          key={`s${i}`}
          x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
          stroke={pulseColors[c.layer].faint}
          strokeWidth="1"
        />
      ))}

      {/* Animated pulse lines */}
      {connections.map((c, i) => (
        <line
          key={`p${i}`}
          x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
          stroke={pulseColors[c.layer].bright}
          strokeWidth="1.5"
          className={`nn-pulse nn-pulse-d${(c.delay % 12) + 1}`}
          strokeLinecap="round"
        />
      ))}

      {/* Nodes */}
      {layers.map((layer, li) =>
        layer.ys.map((y, ni) => (
          <circle
            key={`n${li}-${ni}`}
            cx={layer.x} cy={y} r="4"
            fill={layerColors[li].fill}
            stroke={layerColors[li].stroke}
            strokeWidth="1"
            className={`nn-node nn-node-l${li}`}
            filter="url(#nn-glow)"
          />
        ))
      )}

      {/* Output ring pulse */}
      {layers[3].ys.map((y, i) => (
        <circle
          key={`ring${i}`}
          cx={layers[3].x} cy={y} r="8"
          fill="none"
          stroke={layerColors[3].ring}
          strokeWidth="1.5"
          className="nn-output-ring"
          style={{ animationDelay: `${2.2 + i * 0.3}s` }}
        />
      ))}
    </svg>
  );
}

function VennDiagram() {
  return (
    <div className="relative venn-container">
      <svg viewBox="0 0 280 260" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-center">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Math circle — top left */}
        <circle
          cx="115" cy="105" r="85"
          fill="rgba(52, 211, 153, 0.15)"
          stroke="rgba(52, 211, 153, 0.25)"
          strokeWidth="1"
          className="venn-circle venn-circle-1"
        />

        {/* Finance circle — top right */}
        <circle
          cx="165" cy="105" r="85"
          fill="rgba(6, 182, 212, 0.15)"
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth="1"
          className="venn-circle venn-circle-2"
        />

        {/* AI circle — bottom center */}
        <circle
          cx="140" cy="155" r="85"
          fill="rgba(139, 92, 246, 0.15)"
          stroke="rgba(139, 92, 246, 0.25)"
          strokeWidth="1"
          className="venn-circle venn-circle-3"
        />

        {/* Main labels */}
        <g className="venn-label venn-label-1">
          <text x="72" y="75" textAnchor="middle" fontSize="15" fontWeight="bold" className="fill-emerald-400">
            Math
          </text>
        </g>

        <g className="venn-label venn-label-2">
          <text x="208" y="75" textAnchor="middle" fontSize="15" fontWeight="bold" className="fill-cyan-400">
            Finance
          </text>
        </g>

        <g className="venn-label venn-label-3">
          <text x="140" y="228" textAnchor="middle" fontSize="15" fontWeight="bold" className="fill-violet-400">
            AI
          </text>
        </g>

        {/* Center — "me" */}
        <g className="venn-me" filter="url(#glow-center)">
          <circle cx="140" cy="120" r="20" fill="rgba(52, 211, 153, 0.12)" stroke="rgba(52, 211, 153, 0.4)" strokeWidth="1.5" />
          <text x="140" y="125" textAnchor="middle" fontSize="14" fontWeight="bold" className="fill-white">
            me
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen dot-grid noise relative">
      <div className="aurora" />
      <div className="hidden md:block" aria-hidden="true">
        <NeuralNetBg />
      </div>

      <Nav />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="hero-orb hero-orb-1 -top-40 -right-60" />
        <div className="hero-orb hero-orb-2 top-20 -left-40" />
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row lg:items-center lg:gap-8">
          {/* Text */}
          <div className="animate-fade-up flex-1 min-w-0">
            <p className="text-sm font-mono text-emerald-400/70 mb-3 animate-delay-1">
              Hi, I&apos;m
            </p>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tighter mb-4">
              <span className="gradient-text">Subal Bhattarai</span>
            </h1>
            <p className="text-lg gradient-text-subtle max-w-xl leading-relaxed mb-8 animate-fade-up animate-delay-2 cursor-blink">
              I build AI products that are grounded, safe, and useful, at the
              intersection of math, finance, and AI.
            </p>
            <div className="flex flex-wrap items-center gap-3 animate-fade-up animate-delay-3">
              <a href="#projects" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-black text-sm font-semibold transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105">
                View projects
              </a>
              {HAS_RESUME && (
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/50 text-sm font-medium text-zinc-200 hover:border-emerald-500/30 hover:text-white transition-all">
                  Résumé (PDF)
                </a>
              )}
              <a href="#contact" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/50 text-sm font-medium text-zinc-200 hover:border-emerald-500/30 hover:text-white transition-all">
                <MailIcon className="h-4 w-4" /> Contact
              </a>
              <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 rounded-xl text-zinc-400 hover:text-white transition-colors">
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Venn + Neural Net beside intro */}
          <div className="hidden lg:flex items-center gap-6 shrink-0 animate-fade-in animate-delay-4">
            <div className="w-[200px]">
              <VennDiagram />
            </div>
            <div className="w-[220px]">
              <AnimatedNeuralNet />
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-14 px-6 section-divider relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-10">
            Projects
          </h2>

          <ProjectCard p={PROJECTS[0]} featured />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {PROJECTS.slice(1).map((p) => (
              <ProjectCard key={p.repo} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Research & Writing */}
      <section id="research" className="py-14 px-6 section-divider relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-10">
            Research &amp; Writing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="https://github.com/bhattaraisubal-eng/RAG-poisoning" target="_blank" rel="noopener noreferrer" className="card-glow block rounded-xl glass p-6 group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">RAG Poisoning in Multi-Agent LLM Systems</h3>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">Experiment &middot; GitHub</p>
                </div>
                <ExternalIcon className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 shrink-0 mt-1" />
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                How poisoned documents in a RAG knowledge base can push a multi-agent system into leaking
                customer data. An orchestrator reads a shared knowledge base and delegates to a worker with
                database and email access; injected payloads (direct instruction, authority impersonation,
                multi-step social engineering) are compared with a clean baseline using chi-squared and
                Fisher&rsquo;s exact tests.
              </p>
              <Tags tags={["Python", "OpenAI API", "Multi-Agent Systems", "RAG", "Security", "Statistics"]} />
            </a>
            <a href="https://dev.to/bhattaraisubaleng/hybrid-rag-system-over-sec-filings-2gj8" target="_blank" rel="noopener noreferrer" className="card-glow block rounded-xl glass p-6 group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">Building a Multi-Route RAG System Over SEC Filings</h3>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">Article &middot; dev.to</p>
                </div>
                <ExternalIcon className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 shrink-0 mt-1" />
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                Every design decision behind the SEC Filing Intelligence Engine: from the naive prototype that
                hallucinated revenue numbers, through fiscal-year mismatches, XBRL tag renames and Q4
                derivation, to the 5-route retrieval architecture that finally worked.
              </p>
              <Tags tags={["RAG", "Python", "AI", "Fintech", "System Design"]} />
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-14 px-6 section-divider relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-10">
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-white mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="tag-glow px-2.5 py-1 rounded-md border border-zinc-800 text-xs font-mono text-zinc-400"
                    >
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
      <section id="contact" className="py-14 px-6 section-divider relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-sm font-mono text-emerald-400 uppercase tracking-widest mb-6">
            Contact
          </h2>
          <p className="text-lg text-zinc-400 mb-8">
            Interested in collaborating or have a question? Reach out.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-black text-sm font-semibold transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105"
            >
              <MailIcon className="h-4 w-4" />
              bhattaraisubal@gmail.com
            </a>
            <a
              href="https://github.com/bhattaraisubal-eng"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/50 text-sm font-medium text-zinc-300 hover:border-emerald-500/30 hover:text-white hover:bg-white/[0.02] transition-all"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <CopyEmail email={EMAIL} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 section-divider relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-5 mb-3 text-sm text-zinc-400">
            <a href="https://github.com/bhattaraisubal-eng" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://dev.to/bhattaraisubaleng" target="_blank" rel="noopener noreferrer" className="hover:text-white">dev.to</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-white">Email</a>
          </div>
          <p className="text-xs text-zinc-500 font-mono">
            Built by Subal Bhattarai
          </p>
        </div>
      </footer>
    </div>
  );
}
