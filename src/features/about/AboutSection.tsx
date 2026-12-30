"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionLabel } from "@/components/animations/Reveal";
import { usePrefersReducedMotion } from "@/hooks/useEnvironment";
import { MOTION_EASE } from "@/lib/utils";

const AUTO_DISCIPLINE_MS = 5000;

/* -------------------------------------------------------------------------- */
/* 1. Scroll-illuminated word manifesto (GPU opacity only — zero reflow)      */
/* -------------------------------------------------------------------------- */
const MANIFESTO_WORDS: { text: string; accent?: "lime" | "serif" }[] = [
  { text: "I" },
  { text: "don't" },
  { text: "just" },
  { text: "assemble" },
  { text: "interfaces", accent: "serif" },
  { text: "—" },
  { text: "I" },
  { text: "engineer", accent: "lime" },
  { text: "how" },
  { text: "they" },
  { text: "render," },
  { text: "scale," },
  { text: "communicate," },
  { text: "and" },
  { text: "feel", accent: "serif" },
  { text: "at" },
  { text: "every" },
  { text: "frame." },
];

const IlluminatedWord = memo(function IlluminatedWord({
  word,
  progress,
  start,
  end,
  reducedMotion,
}: {
  word: { text: string; accent?: "lime" | "serif" };
  progress: MotionValue<number>;
  start: number;
  end: number;
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span
      style={{ opacity: reducedMotion ? 1 : opacity }}
      className={
        word.accent === "lime"
          ? "font-serif italic font-normal text-[#c8ff3e]"
          : word.accent === "serif"
            ? "font-serif italic font-normal text-white"
            : "text-[#f4f4f0]"
      }
    >
      {word.text}{" "}
    </motion.span>
  );
});

/* -------------------------------------------------------------------------- */
/* 2. Lightweight pure-SVG Orbital Discipline Wheel                           */
/* -------------------------------------------------------------------------- */
const WHEEL_POSITIONS = [
  { index: "01", angle: -90, short: "Frontend", color: "#c8ff3e" },
  { index: "02", angle: -18, short: "Full-Stack", color: "#6ee7ff" },
  { index: "03", angle: 54, short: "AI & Voice", color: "#c8ff3e" },
  { index: "04", angle: 126, short: "Perf / CWV", color: "#ff8a3d" },
  { index: "05", angle: 198, short: "Design Eng", color: "#6ee7ff" },
] as const;

const CENTER = 200;
const ORBIT_R = 136;

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + Math.cos(rad) * radius,
    y: CENTER + Math.sin(rad) * radius,
  };
}

const DisciplineCompass = memo(function DisciplineCompass({
  activeIdx,
  onSelect,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const activeMeta = WHEEL_POSITIONS[activeIdx];
  const targetPoint = polar(activeMeta.angle, ORBIT_R);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center">
      {/* Subtle radial glow behind active sector */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: `${activeMeta.color}1c` }}
      />

      <svg
        viewBox="0 0 400 400"
        className="relative z-10 h-full w-full select-none"
        role="group"
        aria-label="Engineering disciplines orbital selector"
      >
        {/* Outer precision rings */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={172}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={ORBIT_R}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={76}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Rotating needle / radar crosshair line */}
        <g
          style={{
            transform: `rotate(${activeMeta.angle}deg)`,
            transformOrigin: `${CENTER}px ${CENTER}px`,
            transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <line
            x1={CENTER}
            y1={CENTER}
            x2={CENTER + ORBIT_R + 28}
            y2={CENTER}
            stroke={activeMeta.color}
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />
          <path
            d={`M ${CENTER + 72} ${CENTER - 5} L ${CENTER + 80} ${CENTER} L ${CENTER + 72} ${CENTER + 5}`}
            fill="none"
            stroke={activeMeta.color}
            strokeWidth="1.3"
          />
        </g>

        {/* Direct active laser connector */}
        <line
          x1={CENTER}
          y1={CENTER}
          x2={targetPoint.x}
          y2={targetPoint.y}
          stroke={activeMeta.color}
          strokeWidth="1.6"
          strokeOpacity="0.85"
          style={{ transition: "all 0.35s ease" }}
        />

        {/* Hub core */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={46}
          fill="#07080b"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.2"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={38}
          fill="none"
          stroke={activeMeta.color}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <text
          x={CENTER}
          y={CENTER - 4}
          textAnchor="middle"
          fill="#f4f4f0"
          fontSize="13"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontWeight="600"
          letterSpacing="2"
        >
          {activeMeta.index}
        </text>
        <text
          x={CENTER}
          y={CENTER + 14}
          textAnchor="middle"
          fill="#9397a1"
          fontSize="8.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
          letterSpacing="2.2"
        >
          CORE
        </text>

        {/* 5 interactive orbital discipline nodes */}
        {WHEEL_POSITIONS.map((node, i) => {
          const p = polar(node.angle, ORBIT_R);
          const isSelected = i === activeIdx;
          return (
            <g
              key={node.index}
              transform={`translate(${p.x}, ${p.y})`}
              onClick={() => onSelect(i)}
              onMouseEnter={() => onSelect(i)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${profile.disciplines[i]?.title ?? node.short}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(i);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {isSelected && (
                <circle
                  r={24}
                  fill="none"
                  stroke={node.color}
                  strokeWidth="1"
                  strokeOpacity="0.55"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                r={isSelected ? 17 : 13}
                fill={isSelected ? node.color : "#0b0d12"}
                stroke={isSelected ? node.color : "rgba(255,255,255,0.28)"}
                strokeWidth="1.3"
                style={{ transition: "all 0.25s ease" }}
              />
              <text
                y={4}
                textAnchor="middle"
                fill={isSelected ? "#050507" : "#f4f4f0"}
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="600"
              >
                {node.index}
              </text>
              <text
                y={node.angle === -90 ? -28 : node.angle > 0 ? 34 : -24}
                textAnchor="middle"
                fill={isSelected ? node.color : "#9397a1"}
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
                letterSpacing="1.2"
                style={{ transition: "fill 0.2s ease" }}
              >
                {node.short.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/* 3. Zero-JS GPU Ticker Tape                                                 */
/* -------------------------------------------------------------------------- */
const MARQUEE_TOKENS = [
  "NEXT.JS SSR / SSG",
  "REACT.JS ARCHITECTURE",
  "TYPESCRIPT",
  "AI-INTEGRATED EDTECH",
  "TTS / STT VOICE UI",
  "PERFORMANCE & CWV",
  "DESIGN SYSTEMS",
  "WEBRTC & SOCKET.IO",
  "GRAPHQL & REST",
  "BENGALURU · INDIA",
];

const CapabilityMarquee = memo(function CapabilityMarquee() {
  const repeated = [...MARQUEE_TOKENS, ...MARQUEE_TOKENS];
  return (
    <div
      className="marquee-shell overflow-hidden border-y border-white/[0.08] bg-white/[0.015] py-4"
      aria-hidden="true"
    >
      <div className="marquee-track items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9397a1]">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className={idx % 3 === 0 ? "text-[#c8ff3e]" : "text-[#c4c8d0]"}>
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
          </span>
        ))}
      </div>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/* Main About Section                                                         */
/* -------------------------------------------------------------------------- */
export function AboutSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const manifestoRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleSelectDiscipline = useCallback((idx: number) => {
    setActiveIdx(idx);
    setCycleKey((k) => k + 1);
  }, []);

  // Track visibility of the compass + card stage so auto-cycle only ticks onscreen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isAutoPlaying =
    autoEnabled && !reducedMotion && isInView && !isHovered;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % profile.disciplines.length);
      setCycleKey((k) => k + 1);
    }, AUTO_DISCIPLINE_MS);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, cycleKey]);

  // Single lightweight scroll progress binding scoped to manifesto words
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 82%", "end 52%"],
  });

  const activeDiscipline = profile.disciplines[activeIdx];
  const activeColor = WHEEL_POSITIONS[activeIdx].color;

  return (
    <section
      id="about"
      className="relative overflow-x-clip border-t border-white/[0.08] bg-[#050507] pt-24 md:pt-36"
    >
      {/* Subtle architectural cyan horizon wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-140px] top-[18%] h-[480px] w-[480px] rounded-full opacity-[0.12] blur-[140px]"
        style={{ background: "#6ee7ff" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Eyebrow & Hero Statement */}
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionLabel index="01" label="Engineering Manifesto" accent="lime" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5d616b]">
            Open to {profile.openTo.join(" · ")}
          </span>
        </Reveal>

        <Reveal delay={0.06} className="mt-8 md:mt-12">
          <h2 className="max-w-[16ch] text-[clamp(2.35rem,5.6vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.038em] text-[#f4f4f0]">
            CURIOUS BY{" "}
            <span className="font-serif italic font-normal text-[#c8ff3e]">
              nature.
            </span>{" "}
            ENGINEERED BY{" "}
            <span className="font-serif italic font-normal text-white/95">
              logic.
            </span>
          </h2>
        </Reveal>

        {/* Scroll-Scrubbed Illuminated Manifesto Block */}
        <div
          ref={manifestoRef}
          className="mt-14 border-y border-white/[0.09] py-12 md:mt-20 md:py-16"
        >
          <p className="max-w-[26ch] text-[clamp(1.65rem,3.6vw,3.35rem)] font-medium leading-[1.18] tracking-[-0.03em]">
            {MANIFESTO_WORDS.map((word, idx) => {
              const start = idx / MANIFESTO_WORDS.length;
              const end = Math.min(1, start + 0.14);
              return (
                <IlluminatedWord
                  key={`${word.text}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                  reducedMotion={reducedMotion}
                />
              );
            })}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
            {profile.aboutBody.map((para, i) => (
              <p
                key={i}
                className="text-[14.5px] leading-[1.75] text-[#9397a1] md:text-[15.5px]"
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Interactive Orbital Discipline Stage (Replaces Plain Accordion) */}
        <div
          ref={stageRef}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          className="mt-16 grid grid-cols-1 items-center gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Interactive Pure-SVG Compass Wheel */}
          <div className="lg:col-span-5">
            <DisciplineCompass activeIdx={activeIdx} onSelect={handleSelectDiscipline} />

            {/* Accessible pill fallback / rapid switcher */}
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 lg:hidden">
              {WHEEL_POSITIONS.map((w, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={w.index}
                    type="button"
                    onClick={() => handleSelectDiscipline(i)}
                    className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-[#c8ff3e] bg-[#c8ff3e] font-semibold text-[#050507]"
                        : "border-white/15 text-[#9397a1]"
                    }`}
                  >
                    {w.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Discipline Telemetry Readout */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-white/12 bg-[#0a0b0f]/90 p-7 md:p-10">
              {/* Top dynamic 5s countdown laser hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.08]"
              >
                <motion.div
                  key={`${activeIdx}-${cycleKey}-${isAutoPlaying ? "run" : "hold"}`}
                  initial={{ scaleX: isAutoPlaying ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: isAutoPlaying ? AUTO_DISCIPLINE_MS / 1000 : 0.25,
                    ease: "linear",
                  }}
                  style={{
                    transformOrigin: "left",
                    background: `linear-gradient(90deg, ${activeColor}, ${activeColor}aa)`,
                  }}
                  className="h-full w-full"
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em]">
                    <span style={{ color: activeColor }}>
                      Discipline {activeDiscipline.index} / 05
                    </span>
                    <span className="text-[#5d616b]">{activeDiscipline.signal}</span>
                  </div>

                  <h3 className="mt-4 text-[clamp(1.85rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#f4f4f0]">
                    {activeDiscipline.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#c4c8d0] md:text-[16px]">
                    {activeDiscipline.summary}
                  </p>

                  {/* Core capabilities chips */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {activeDiscipline.focus.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10.5px] text-[#f4f4f0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom quick-index bar inside panel */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2">
                  {profile.disciplines.map((d, i) => {
                    const isActive = i === activeIdx;
                    return (
                      <button
                        key={d.index}
                        type="button"
                        onClick={() => handleSelectDiscipline(i)}
                        aria-label={`Inspect ${d.title}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[10px] transition-colors ${
                          isActive
                            ? "border-[#c8ff3e] bg-[#c8ff3e] font-semibold text-[#050507]"
                            : "border-white/15 text-[#9397a1] hover:border-white/40 hover:text-[#f4f4f0]"
                        }`}
                      >
                        {d.index}
                      </button>
                    );
                  })}
                </div>

                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => {
                      setAutoEnabled((prev) => !prev);
                      setCycleKey((k) => k + 1);
                    }}
                    aria-pressed={autoEnabled}
                    aria-label={autoEnabled ? "Pause auto-cycle" : "Resume auto-cycle"}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/12 bg-[#050507]/80 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9397a1] transition-colors hover:border-white/30 hover:text-[#f4f4f0]"
                  >
                    {autoEnabled ? (
                      <>
                        <Pause className="h-2.5 w-2.5 text-[#c8ff3e]" />
                        <span>{isHovered ? "Paused" : "Auto · 5s"}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-2.5 w-2.5" />
                        <span>Auto Off</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Verified Impact Ledger */}
        <Reveal delay={0.1} className="mt-20 grid grid-cols-2 gap-px border border-white/[0.09] bg-white/[0.09] sm:grid-cols-3 lg:grid-cols-5">
          {profile.verifiedStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`group flex flex-col justify-between bg-[#050507] p-6 transition-colors duration-300 hover:bg-[#0b0d12] md:p-7 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5d616b]">
                0{idx + 1}
              </span>
              <div className="mt-6">
                <div className="font-serif italic text-[clamp(2.5rem,4vw,3.6rem)] leading-none tracking-[-0.02em] text-[#f4f4f0] transition-colors group-hover:text-[#c8ff3e]">
                  {stat.value}
                </div>
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c8ff3e]">
                  {stat.label}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#9397a1]">
                  {stat.context}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Zero-JS GPU Ticker Tape transitioning into Projects */}
      <div className="mt-24 md:mt-32">
        <CapabilityMarquee />
      </div>
    </section>
  );
}
