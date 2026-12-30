"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Gauge,
  Network,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Mic,
} from "lucide-react";
import { Reveal, SectionLabel } from "@/components/animations/Reveal";
import { MOTION_EASE } from "@/lib/utils";

type TabId = "render" | "perf" | "api" | "ai";

const TABS: { id: TabId; label: string; short: string; icon: typeof Cpu }[] = [
  { id: "render", label: "Component & Render Tree", short: "Render", icon: Cpu },
  { id: "perf", label: "Performance Budget", short: "Perf", icon: Gauge },
  { id: "api", label: "API & Real-Time Flow", short: "API / RT", icon: Network },
  { id: "ai", label: "AI Evaluation Pipeline", short: "AI / Voice", icon: Sparkles },
];

/* -------------------------------------------------------------------------- */
/* Demo 1: React Component Architecture & Rendering                           */
/* -------------------------------------------------------------------------- */
function RenderTreeDemo() {
  const [memoEnabled, setMemoEnabled] = useState(true);
  const [count, setCount] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [renders, setRenders] = useState({
    app: 1,
    header: 1,
    article: 1,
    sidebar: 1,
    counter: 1,
    chart: 1,
  });

  const triggerUpdate = () => {
    setCount((c) => c + 1);
    setPulseKey((k) => k + 1);
    setRenders((prev) => ({
      app: prev.app + 1,
      header: memoEnabled ? prev.header : prev.header + 1,
      article: memoEnabled ? prev.article : prev.article + 1,
      sidebar: prev.sidebar + 1,
      counter: prev.counter + 1,
      chart: memoEnabled ? prev.chart : prev.chart + 1,
    }));
  };

  const reset = () => {
    setCount(0);
    setPulseKey(0);
    setRenders({ app: 1, header: 1, article: 1, sidebar: 1, counter: 1, chart: 1 });
  };

  const nodes = [
    { id: "app", label: "<AppShell />", tier: "root", active: pulseKey > 0, count: renders.app },
    {
      id: "header",
      label: "<EditorialNav />",
      tier: "child",
      active: pulseKey > 0 && !memoEnabled,
      count: renders.header,
      memo: memoEnabled,
    },
    {
      id: "article",
      label: "<ArticleBody />",
      tier: "child",
      active: pulseKey > 0 && !memoEnabled,
      count: renders.article,
      memo: memoEnabled,
    },
    {
      id: "sidebar",
      label: "<ControlSidebar />",
      tier: "child",
      active: pulseKey > 0,
      count: renders.sidebar,
    },
    {
      id: "counter",
      label: "<InteractionCounter />",
      tier: "leaf",
      active: pulseKey > 0,
      count: renders.counter,
    },
    {
      id: "chart",
      label: "<TelemetryChart />",
      tier: "leaf",
      active: pulseKey > 0 && !memoEnabled,
      count: renders.chart,
      memo: memoEnabled,
    },
  ];

  const totalCommits =
    renders.app + renders.header + renders.article + renders.sidebar + renders.counter + renders.chart;
  const wastedIfUnmemo = memoEnabled ? 0 : Math.max(0, count * 3);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8ff3e]">
            Simulation 01 · Reconciliation
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[#f4f4f0]">
            Isolate state, skip unnecessary commits.
          </h3>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#9397a1]">
            Trigger a state update inside the sidebar control. Toggle{" "}
            <code className="font-mono text-xs text-[#f4f4f0]">React.memo</code> &
            composition isolation to watch which branches re-render versus bail out.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={triggerUpdate}
              className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3e] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050507] transition-colors hover:bg-[#d8ff72]"
            >
              <Play className="h-3.5 w-3.5" />
              Update State ({count})
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset render counts"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9397a1] hover:border-white/35 hover:text-[#f4f4f0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMemoEnabled((v) => !v)}
            role="switch"
            aria-checked={memoEnabled}
            className="mt-5 flex w-full items-center justify-between border border-white/12 bg-white/[0.02] px-4 py-3 text-left transition-colors hover:border-white/25"
          >
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f4f0]">
                Memoization & State Isolation
              </span>
              <span className="text-[12px] text-[#9397a1]">
                {memoEnabled
                  ? "Heavy sibling subtrees skip re-render"
                  : "Every state tick cascades down the full tree"}
              </span>
            </div>
            <span
              className={`relative flex h-6 w-11 items-center rounded-full border p-0.5 transition-colors ${
                memoEnabled
                  ? "border-[#c8ff3e] bg-[#c8ff3e]/20"
                  : "border-white/20 bg-white/5"
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full transition-transform ${
                  memoEnabled
                    ? "translate-x-5 bg-[#c8ff3e]"
                    : "translate-x-0 bg-[#9397a1]"
                }`}
              />
            </span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 font-mono">
          <div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-[#5d616b]">
              Total Commits
            </div>
            <div className="mt-1 text-2xl text-[#f4f4f0]">{totalCommits}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-[#5d616b]">
              Avoidable Renders
            </div>
            <div
              className={`mt-1 text-2xl ${
                wastedIfUnmemo > 0 ? "text-[#ff8a3d]" : "text-[#c8ff3e]"
              }`}
            >
              {wastedIfUnmemo}
            </div>
          </div>
        </div>
      </div>

      {/* Tree visualizer */}
      <div className="flex flex-col justify-center gap-4 border border-white/10 bg-[#050507]/80 p-5 md:p-7 lg:col-span-7">
        {/* Root */}
        <TreeNode node={nodes[0]} pulseKey={pulseKey} />
        <div className="mx-auto h-5 w-px bg-white/15" aria-hidden="true" />
        {/* Children row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {nodes.slice(1, 4).map((n) => (
            <TreeNode key={n.id} node={n} pulseKey={pulseKey} />
          ))}
        </div>
        <div className="mx-auto h-5 w-px bg-white/15" aria-hidden="true" />
        {/* Leaves */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {nodes.slice(4).map((n) => (
            <TreeNode key={n.id} node={n} pulseKey={pulseKey} />
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-[#9397a1]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff8a3d]" /> Re-rendered
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c8ff3e]" /> Skipped (Memoized)
          </span>
        </div>
      </div>
    </div>
  );
}

function TreeNode({
  node,
  pulseKey,
}: {
  node: { id: string; label: string; active: boolean; count: number; memo?: boolean };
  pulseKey: number;
}) {
  return (
    <motion.div
      key={`${node.id}-${node.active ? pulseKey : "idle"}`}
      initial={node.active ? { borderColor: "#ff8a3d", backgroundColor: "rgba(255,138,61,0.16)" } : false}
      animate={{
        borderColor: node.memo ? "rgba(200,255,62,0.45)" : "rgba(255,255,255,0.14)",
        backgroundColor: node.memo ? "rgba(200,255,62,0.04)" : "rgba(255,255,255,0.02)",
      }}
      transition={{ duration: 0.7 }}
      className="flex flex-col justify-between border px-3.5 py-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#f4f4f0]">{node.label}</span>
        {node.memo && (
          <span className="rounded bg-[#c8ff3e]/15 px-1.5 py-0.5 font-mono text-[8.5px] uppercase text-[#c8ff3e]">
            memo
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#9397a1]">
        <span>renders</span>
        <span className="text-[#f4f4f0]">{node.count}</span>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo 2: Frontend Performance Optimization Budget                           */
/* -------------------------------------------------------------------------- */
function PerformanceDemo() {
  const [opts, setOpts] = useState({
    ssr: true,
    splitting: true,
    lazy3d: true,
    images: true,
  });

  const toggle = (key: keyof typeof opts) =>
    setOpts((prev) => ({ ...prev, [key]: !prev[key] }));

  // Conceptual relative budget model (clearly labeled as illustrative)
  const jsKB =
    140 +
    (opts.splitting ? 0 : 195) +
    (opts.lazy3d ? 0 : 280) +
    (opts.ssr ? 0 : 55);
  const lcpSec = (
    1.15 +
    (opts.ssr ? 0 : 1.05) +
    (opts.splitting ? 0 : 0.65) +
    (opts.lazy3d ? 0 : 0.9) +
    (opts.images ? 0 : 0.7)
  ).toFixed(2);
  const lcpPercent = Math.min(100, (parseFloat(lcpSec) / 4.8) * 100);
  const jsPercent = Math.min(100, (jsKB / 700) * 100);

  const controls: { key: keyof typeof opts; title: string; impact: string }[] = [
    {
      key: "ssr",
      title: "SSR / SSG Streaming HTML",
      impact: "Immediate first paint & crawlable metadata",
    },
    {
      key: "splitting",
      title: "Route-Level Code Splitting",
      impact: "Ships only active route JavaScript",
    },
    {
      key: "lazy3d",
      title: "Lazy-Loaded 3D / Heavy Modules",
      impact: "Defers WebGL bundle past initial LCP",
    },
    {
      key: "images",
      title: "AVIF/WebP & Explicit Dimensions",
      impact: "Prevents CLS & cuts image transfer weight",
    },
  ];

  const isHealthy = parseFloat(lcpSec) < 2.2;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6ee7ff]">
          Simulation 02 · Loading Pipeline
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[#f4f4f0]">
          Every kilobyte competes with LCP.
        </h3>
        <p className="mt-3 text-[14px] leading-[1.65] text-[#9397a1]">
          Toggle the optimizations I apply in Next.js production builds to inspect how
          initial payload and critical rendering path respond. Values are an illustrative
          model.
        </p>

        <div className="mt-6 space-y-2.5">
          {controls.map((c) => {
            const on = opts[c.key];
            return (
              <button
                key={c.key}
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => toggle(c.key)}
                className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                  on
                    ? "border-[#c8ff3e]/45 bg-[#c8ff3e]/[0.05]"
                    : "border-white/10 bg-white/[0.015] hover:border-white/25"
                }`}
              >
                <div>
                  <div className="text-[13.5px] font-medium text-[#f4f4f0]">{c.title}</div>
                  <div className="text-[11.5px] text-[#9397a1]">{c.impact}</div>
                </div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                    on ? "text-[#c8ff3e]" : "text-[#5d616b]"
                  }`}
                >
                  {on ? "ON" : "OFF"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 border border-white/10 bg-[#050507]/80 p-6 md:p-8 lg:col-span-7">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
              Model Initial JS
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-4xl font-medium tracking-[-0.04em] text-[#f4f4f0]">
                {jsKB}
              </span>
              <span className="font-mono text-xs text-[#9397a1]">KB</span>
            </div>
            <div className="mt-3 h-1.5 w-full bg-white/10">
              <motion.div
                animate={{ width: `${jsPercent}%` }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="h-full"
                style={{ backgroundColor: jsKB <= 220 ? "#c8ff3e" : "#ff8a3d" }}
              />
            </div>
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
              Model LCP Timing
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span
                className="text-4xl font-medium tracking-[-0.04em]"
                style={{ color: isHealthy ? "#c8ff3e" : "#ff8a3d" }}
              >
                {lcpSec}
              </span>
              <span className="font-mono text-xs text-[#9397a1]">s</span>
            </div>
            <div className="mt-3 h-1.5 w-full bg-white/10">
              <motion.div
                animate={{ width: `${lcpPercent}%` }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="h-full"
                style={{ backgroundColor: isHealthy ? "#c8ff3e" : "#ff8a3d" }}
              />
            </div>
          </div>
        </div>

        {/* Conceptual Waterfall */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
            Critical Path Waterfall (Conceptual)
          </div>
          {[
            { label: "Document HTML", start: 0, width: opts.ssr ? 14 : 38, color: "#6ee7ff" },
            { label: "Core App JS", start: opts.ssr ? 10 : 28, width: opts.splitting ? 18 : 42, color: "#c8ff3e" },
            { label: "Hero Media", start: opts.ssr ? 12 : 34, width: opts.images ? 16 : 36, color: "#f4f4f0" },
            { label: "3D WebGL Chunk", start: opts.lazy3d ? 54 : 16, width: opts.lazy3d ? 22 : 48, color: "#ff8a3d" },
          ].map((bar) => (
            <div key={bar.label} className="grid grid-cols-12 items-center gap-3">
              <span className="col-span-4 font-mono text-[10px] text-[#9397a1] sm:col-span-3">
                {bar.label}
              </span>
              <div className="relative col-span-8 h-3 bg-white/[0.04] sm:col-span-9">
                <motion.div
                  animate={{ left: `${bar.start}%`, width: `${bar.width}%` }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  className="absolute inset-y-0"
                  style={{ backgroundColor: bar.color, opacity: 0.85 }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="font-mono text-[10px] text-[#5d616b]">
          In production at DataSpark, lazy loading and code splitting drove a ~30% measured load performance gain.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo 3: API Communication & Real-Time Architecture                         */
/* -------------------------------------------------------------------------- */
type ProtocolKey = "rest" | "graphql" | "webrtc" | "rbac";

const PROTOCOLS: Record<
  ProtocolKey,
  {
    label: string;
    title: string;
    summary: string;
    steps: { node: string; note: string }[];
    payload: string;
  }
> = {
  rest: {
    label: "REST API",
    title: "Predictable resource endpoints with typed contracts",
    summary: "Standard request/response cycle connecting Next.js screens to Node.js and Express services.",
    steps: [
      { node: "React Client", note: "fetch('/api/articles?page=1')" },
      { node: "Next.js Edge", note: "ISR / cache validation" },
      { node: "Express API", note: "Schema & query validation" },
      { node: "PostgreSQL", note: "Indexed paginated lookup" },
    ],
    payload: `GET /api/articles?page=1&limit=12\n-> 200 OK { items: [...], total: 148, cached: true }`,
  },
  graphql: {
    label: "GraphQL",
    title: "Flexible editorial queries without over-fetching",
    summary: "Single endpoint fetching exact nested fields for headless publishing experiences.",
    steps: [
      { node: "Editorial UI", note: "Typed GraphQL query" },
      { node: "Apollo / Client", note: "Normalized field cache" },
      { node: "Resolver Layer", note: "Batch nested relations" },
      { node: "Headless CMS", note: "Return exact projection" },
    ],
    payload: `query Story($slug: String!) {\n  article(slug: $slug) { title excerpt author { name } }\n}`,
  },
  webrtc: {
    label: "WebRTC / Socket.IO",
    title: "Low-latency peer media & live bidirectional events",
    summary: "Socket.IO orchestrates signaling and live notifications while WebRTC carries direct media streams.",
    steps: [
      { node: "Browser A", note: "Capture audio / SDP offer" },
      { node: "Socket.IO", note: "Exchange signaling & ICE" },
      { node: "STUN / TURN", note: "Traverse NAT peers" },
      { node: "Peer Stream", note: "Direct real-time channel" },
    ],
    payload: `socket.emit("signal:offer", { roomId, sdp })\npeer.ontrack = (e) => audioEl.srcObject = e.streams[0]`,
  },
  rbac: {
    label: "JWT RBAC",
    title: "Role-gated UI and verified API authorization",
    summary: "Role boundaries for admin, faculty, and student accounts shipped with zero unauthorized-access incidents.",
    steps: [
      { node: "Sign-In UI", note: "Issue signed JWT token" },
      { node: "Route Guard", note: "Check claim (admin/faculty/student)" },
      { node: "API Middleware", note: "Verify signature & scope" },
      { node: "Scoped Data", note: "Return role-filtered records" },
    ],
    payload: `{ sub: "usr_814", role: "faculty", scope: ["eval:read", "eval:grade"] }`,
  },
};

function ApiFlowDemo() {
  const [proto, setProto] = useState<ProtocolKey>("rest");
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    setActiveStep(0);
    const id = window.setInterval(() => {
      setActiveStep((s) => (s + 1) % 4);
    }, 1100);
    return () => window.clearInterval(id);
  }, [proto]);

  const data = PROTOCOLS[proto];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PROTOCOLS) as ProtocolKey[]).map((key) => {
            const active = proto === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setProto(key)}
                className={`rounded-full border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-[#c8ff3e] bg-[#c8ff3e] text-[#050507] font-semibold"
                    : "border-white/15 text-[#9397a1] hover:border-white/35 hover:text-[#f4f4f0]"
                }`}
              >
                {PROTOCOLS[key].label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6ee7ff]">
          Packet Cycle Active
        </span>
      </div>

      <div className="border border-white/10 bg-[#050507]/85 p-6 md:p-8">
        <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f4f4f0] md:text-2xl">
          {data.title}
        </h3>
        <p className="mt-2 max-w-2xl text-[14px] text-[#9397a1]">{data.summary}</p>

        {/* Animated step nodes */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-4">
          {data.steps.map((step, i) => {
            const isCurrent = activeStep === i;
            return (
              <div key={step.node} className="relative flex items-center gap-3">
                <div
                  className={`flex-1 border p-4 transition-all duration-300 ${
                    isCurrent
                      ? "border-[#c8ff3e] bg-[#c8ff3e]/[0.08]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em]">
                    <span className={isCurrent ? "text-[#c8ff3e]" : "text-[#5d616b]"}>
                      0{i + 1}
                    </span>
                    {isCurrent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3e]" />
                    )}
                  </div>
                  <div className="mt-2 text-[14px] font-medium text-[#f4f4f0]">
                    {step.node}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-[#9397a1]">
                    {step.note}
                  </div>
                </div>
                {i < 3 && (
                  <ArrowRight
                    className={`hidden h-4 w-4 shrink-0 md:block ${
                      isCurrent ? "text-[#c8ff3e]" : "text-white/20"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Payload preview */}
        <pre className="mt-6 overflow-x-auto border border-white/10 bg-[#0a0b0f] p-4 font-mono text-[12px] leading-relaxed text-[#6ee7ff]">
          {data.payload}
        </pre>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo 4: AI Evaluation & Voice Workflow                                     */
/* -------------------------------------------------------------------------- */
const AI_SAMPLES = [
  {
    label: "IELTS Speaking",
    text: "In my city, public transit has improved significantly because electric buses now connect residential zones directly to metro hubs, cutting daily commute time.",
  },
  {
    label: "Frontend Interview",
    text: "To optimize Next.js Core Web Vitals, I keep layouts as Server Components, dynamically import WebGL scenes, and optimize images with explicit dimensions to prevent CLS.",
  },
];

function AiPipelineDemo() {
  const [input, setInput] = useState(AI_SAMPLES[0].text);
  const [stage, setStage] = useState<number>(-1);

  const runSimulation = () => {
    setStage(0);
    const timers = [500, 1100, 1750, 2350].map((delay, idx) =>
      window.setTimeout(() => setStage(idx + 1), delay)
    );
    return () => timers.forEach(window.clearTimeout);
  };

  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;
  const stages = [
    "STT Transcript Capture",
    "Prompt & Rubric Assembly",
    "LLM Structured Scoring",
    "TTS Voice Feedback Ready",
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8ff3e]">
          Simulation 04 · AI + Voice Architecture
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[#f4f4f0]">
          Structured AI feedback, not just chat text.
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#9397a1]">
          Interactive walkthrough mirroring the LLM evaluation and STT/TTS workflow shipped
          for EdTech learners (simulated client-side — no external API call).
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {AI_SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setInput(s.text);
                setStage(-1);
              }}
              className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9397a1] hover:border-[#c8ff3e] hover:text-[#c8ff3e]"
            >
              Load {s.label}
            </button>
          ))}
        </div>

        <label htmlFor="ai-sample-input" className="sr-only">
          Sample learner or interview answer
        </label>
        <textarea
          id="ai-sample-input"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="mt-4 w-full resize-none border border-white/15 bg-[#050507] p-4 text-[14px] leading-relaxed text-[#f4f4f0] focus:border-[#c8ff3e] focus:outline-none"
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="font-mono text-[10.5px] text-[#5d616b]">
            {wordCount} words queued
          </span>
          <button
            type="button"
            onClick={runSimulation}
            disabled={!input.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3e] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050507] transition-colors hover:bg-[#d8ff72] disabled:opacity-40"
          >
            <Mic className="h-3.5 w-3.5" />
            Run Pipeline
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 border border-white/10 bg-[#050507]/85 p-6 lg:col-span-6">
        <div className="space-y-3">
          {stages.map((label, idx) => {
            const done = stage > idx;
            const running = stage === idx;
            return (
              <div
                key={label}
                className={`flex items-center justify-between border px-4 py-3 transition-colors ${
                  done
                    ? "border-[#c8ff3e]/45 bg-[#c8ff3e]/[0.06]"
                    : running
                      ? "border-[#6ee7ff] bg-[#6ee7ff]/[0.06]"
                      : "border-white/10 bg-white/[0.015]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[#5d616b]">
                    0{idx + 1}
                  </span>
                  <span className="text-[13.5px] text-[#f4f4f0]">{label}</span>
                </div>
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-[#c8ff3e]" />
                ) : running ? (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#6ee7ff]" />
                ) : (
                  <span className="font-mono text-[9.5px] uppercase text-[#5d616b]">
                    idle
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <pre className="overflow-x-auto border border-white/10 bg-[#0a0b0f] p-4 font-mono text-[11px] leading-relaxed text-[#c8ff3e]">
          {stage >= 4
            ? JSON.stringify(
                {
                  mode: "architecture-simulation",
                  wordsAnalyzed: wordCount,
                  rubricDimensions: ["clarity", "coherence", "vocabulary"],
                  nextAction: "Stream TTS audio feedback to learner UI",
                  impactContext: "Cut manual evaluation effort ~40% in production",
                },
                null,
                2
              )
            : "// Trigger pipeline to inspect structured JSON evaluation output"}
        </pre>
      </div>
    </div>
  );
}

export function PlaygroundSection() {
  const [activeTab, setActiveTab] = useState<TabId>("render");

  return (
    <section
      id="playground"
      className="relative border-t border-white/[0.08] bg-[#050507] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="03" label="Technical Playground" accent="cyan" />
            <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,4.9rem)] font-medium leading-[0.95] tracking-[-0.036em] text-[#f4f4f0]">
              BEYOND THE{" "}
              <span className="font-serif italic font-normal text-[#6ee7ff]">
                interface.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-[1.65] text-[#9397a1]">
            Interactive engineering models demonstrating how I think about rendering,
            loading performance, API lifecycles, and AI workflows.
          </p>
        </Reveal>

        {/* Tab selector bar */}
        <div
          role="tablist"
          aria-label="Technical playground demonstrations"
          className="mt-12 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2.5 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e] ${
                  active
                    ? "text-[#050507] font-semibold"
                    : "text-[#9397a1] hover:text-[#f4f4f0]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lab-tab-indicator"
                    className="absolute inset-0 rounded-full bg-[#c8ff3e]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                <span className="relative z-10 sm:hidden">{tab.short}</span>
              </button>
            );
          })}
        </div>

        {/* Active interactive panel */}
        <div className="mt-8 border border-white/12 bg-[#0a0b0f]/80 p-5 md:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
            >
              {activeTab === "render" && <RenderTreeDemo />}
              {activeTab === "perf" && <PerformanceDemo />}
              {activeTab === "api" && <ApiFlowDemo />}
              {activeTab === "ai" && <AiPipelineDemo />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
