"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal, Pause, Play } from "lucide-react";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { SectionLabel } from "@/components/animations/Reveal";
import { ProjectArtwork } from "./ProjectArtwork";
import { CaseStudyModal } from "./CaseStudyModal";
import { usePrefersReducedMotion } from "@/hooks/useEnvironment";
import { MOTION_EASE } from "@/lib/utils";

const TOTAL = projects.length;
const AUTO_ADVANCE_MS = 5000;

/** Compute shortest signed circular offset in [-2, +2] for 5 items */
function circularOffset(index: number, active: number, total: number): number {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const WATERMARKS: Record<string, string> = {
  mediaos: "MEDIAOS",
  f4wonline: "F4WONLINE",
  "fadeaway-world": "FADEAWAY",
  "ai-edtech-suite": "AI EDTECH",
  "creative-web-lab": "SYSTEMS LAB",
};

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  // Subtle mouse-driven 3D tilt + specular sheen for active center plate
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.5 });
  const smoothPY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.5 });

  const tiltY = useTransform(smoothPX, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(smoothPY, [-0.5, 0.5], [8, -8]);
  const floorShiftX = useTransform(smoothPX, [-0.5, 0.5], [-26, 26]);
  const watermarkShiftX = useTransform(smoothPX, [-0.5, 0.5], [38, -38]);
  const glareBg = useTransform(
    [smoothPX, smoothPY],
    ([px, py]) =>
      `radial-gradient(circle at ${(Number(px) + 0.5) * 100}% ${(Number(py) + 0.5) * 100}%, rgba(255,255,255,0.16), transparent 52%)`
  );

  const active = projects[activeIndex];
  const liveLink = active.links.find((l) => l.kind === "live");

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
    setCycleKey((k) => k + 1);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TOTAL);
    setCycleKey((k) => k + 1);
  }, []);

  const selectProject = useCallback((idx: number) => {
    setActiveIndex(idx);
    setCycleKey((k) => k + 1);
  }, []);

  // Track visibility so auto-advance only ticks while #projects is onscreen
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
    autoEnabled &&
    !reducedMotion &&
    isInView &&
    !isHovered &&
    !isDragging &&
    !selected;

  // Auto-advance every 5 seconds when active and not paused
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL);
      setCycleKey((k) => k + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, cycleKey]);

  // Pointer drag / swipe handling for the entire 3D exhibition stage
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStartX.current = e.clientX;
    draggedRef.current = false;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (el && !reducedMotion) {
      const rect = el.getBoundingClientRect();
      pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
      pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    }

    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 12) draggedRef.current = true;
    if (Math.abs(dx) > 78) {
      if (dx < 0) goNext();
      else goPrev();
      dragStartX.current = e.clientX;
    }
  };

  const endDrag = () => {
    dragStartX.current = null;
    setIsDragging(false);
  };

  const onStageEnter = () => {
    setIsHovered(true);
  };

  const onStageLeave = () => {
    setIsHovered(false);
    endDrag();
    pointerX.set(0);
    pointerY.set(0);
  };

  // Keyboard arrow navigation when section is focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selected) return;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inViewport) return;

      if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, selected]);

  return (
    <section
      id="projects"
      ref={stageRef}
      aria-roledescription="carousel"
      aria-label="Selected Works 3D Exhibition"
      onPointerEnter={onStageEnter}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={onStageLeave}
      className={`relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-t border-white/[0.08] bg-[#040406] py-20 md:py-24 select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Dynamic Accent Ambient Bloom shifting smoothly per project */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 60% 48% at 50% 48%, ${active.accent}26, transparent 72%)`,
        }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Giant Drifting Kinetic Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={active.id}
            style={{ x: reducedMotion ? 0 : watermarkShiftX }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -32, scale: 1.04 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="whitespace-nowrap font-sans text-[clamp(5.5rem,20vw,20rem)] font-bold leading-none tracking-[-0.06em] text-white/[0.032]"
          >
            {WATERMARKS[active.id] ?? active.title.toUpperCase()}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Perspective Vanishing-Point Floor Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] overflow-hidden [perspective:620px]"
      >
        <motion.div
          style={{
            x: reducedMotion ? 0 : floorShiftX,
            rotateX: 72,
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, ${active.accent}22 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
          }}
          className="absolute -inset-x-[30%] -top-[60%] bottom-0 origin-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,transparent_100%)]"
        />
      </div>

      {/* Top Exhibition Header Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 md:px-10">
        <div>
          <SectionLabel index="02" label="Interactive Archive" accent="lime" />
          <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.8rem)] font-medium leading-[0.95] tracking-[-0.036em] text-[#f4f4f0]">
            THE{" "}
            <span
              className="font-serif italic font-normal transition-colors duration-500"
              style={{ color: active.accent }}
            >
              orbit
            </span>{" "}
            OF WORK.
          </h2>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9397a1]">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#c8ff3e]" />
          <span className="hidden sm:inline">Drag, click edges, or use ← → keys</span>
          <span className="sm:hidden">Swipe to orbit</span>
        </div>
      </div>

      {/* 3D Curved Cylindrical Card Stage */}
      <div className="relative z-10 my-8 flex h-[320px] w-full items-center justify-center sm:h-[380px] md:my-10 md:h-[440px] [perspective:1400px]">
        <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
          {projects.map((project, idx) => {
            const offset = circularOffset(idx, activeIndex, TOTAL);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = abs <= 2;

            // Spatial arc math — projects curve into depth on a virtual cylinder
            const translateXPercent = offset * 68;
            const translateZ = isCenter ? 70 : abs === 1 ? -170 : -380;
            const rotateY = offset * -34;
            const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.6;
            const opacity = isCenter ? 1 : abs === 1 ? 0.56 : 0.16;

            return (
              <motion.div
                key={project.id}
                aria-hidden={!isVisible}
                animate={{
                  x: `${translateXPercent}%`,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity: isVisible ? opacity : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 155,
                  damping: 24,
                  mass: 0.9,
                }}
                style={{
                  zIndex: 30 - abs * 10,
                  transformStyle: "preserve-3d",
                }}
                onClick={() => {
                  if (draggedRef.current) return;
                  if (isCenter) setSelected(project);
                  else selectProject(idx);
                }}
                role="button"
                aria-label={
                  isCenter
                    ? `Open case study: ${project.title}`
                    : `Bring ${project.title} into focus`
                }
                tabIndex={abs <= 1 ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) setSelected(project);
                    else selectProject(idx);
                  }
                }}
                data-cursor={isCenter ? "ENTER CASE" : "ORBIT"}
                className={`group absolute w-[86vw] max-w-[680px] aspect-[16/10] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8ff3e] ${
                  isCenter ? "" : "hover:opacity-85"
                }`}
              >
                {/* Dynamic interactive tilt wrapper ONLY on the center hero plate */}
                <motion.div
                  style={
                    isCenter && !reducedMotion
                      ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
                      : undefined
                  }
                  className="relative h-full w-full overflow-hidden border bg-[#07080b] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)] transition-[border-color,box-shadow] duration-500"
                >
                  {/* Active Accent Edge Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
                    style={{
                      boxShadow: isCenter
                        ? `inset 0 0 0 1px ${project.accent}66, 0 0 60px ${project.accent}1a`
                        : "inset 0 0 0 1px rgba(255,255,255,0.12)",
                    }}
                  />

                  {/* Moving Specular Glass Glare on Center Plate */}
                  {isCenter && !reducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      style={{ background: glareBg }}
                      className="pointer-events-none absolute inset-0 z-10 opacity-70"
                    />
                  )}

                  {/* Crisp Full-Bleed Atmospheric Artwork */}
                  <ProjectArtwork project={project} />
                </motion.div>

                {/* Subtle Floor Reflection beneath Active Plate */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full blur-2xl transition-colors duration-500"
                    style={{ background: `${project.accent}36` }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Exhibition Console + Controls */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col items-center gap-6 border-t border-white/[0.1] pt-7 md:grid md:grid-cols-12 md:items-end md:gap-6">
          {/* Active Project Identity */}
          <div className="w-full text-center md:col-span-5 md:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                <div className="flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] md:justify-start">
                  <span style={{ color: active.accent }}>{active.index} / 0{TOTAL}</span>
                  <span className="text-white/20">·</span>
                  <span className="text-[#9397a1]">{active.category}</span>
                  <span className="hidden text-white/20 sm:inline">·</span>
                  <span className="hidden text-[#5d616b] sm:inline">{active.period}</span>
                </div>
                <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#f4f4f0] md:text-[32px]">
                  {active.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9397a1]">
                  {active.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Orbital Dial Controls */}
          <div className="flex flex-col items-center gap-3 md:col-span-3">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0a0b0f]/80 text-[#f4f4f0] backdrop-blur-md transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              {/* Orbital progress pips with 5s auto-advance progress bar */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Select project">
                {projects.map((p, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${p.title}`}
                      onClick={() => selectProject(i)}
                      className="group flex min-h-[36px] min-w-[26px] items-center justify-center p-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
                    >
                      <span
                        className="relative block h-1.5 overflow-hidden rounded-full transition-all duration-300"
                        style={{
                          width: isActive ? 34 : 6,
                          backgroundColor: isActive
                            ? "rgba(255,255,255,0.22)"
                            : "rgba(255,255,255,0.22)",
                        }}
                      >
                        {isActive && (
                          <motion.span
                            key={`${activeIndex}-${cycleKey}-${isAutoPlaying ? "run" : "hold"}`}
                            initial={{ scaleX: isAutoPlaying ? 0 : 1 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: isAutoPlaying ? AUTO_ADVANCE_MS / 1000 : 0.25,
                              ease: "linear",
                            }}
                            style={{
                              transformOrigin: "left",
                              backgroundColor: p.accent,
                            }}
                            className="absolute inset-0 block rounded-full"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0a0b0f]/80 text-[#f4f4f0] backdrop-blur-md transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Auto-scroll toggle / live hover-pause status pill */}
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => {
                  setAutoEnabled((prev) => !prev);
                  setCycleKey((k) => k + 1);
                }}
                aria-pressed={autoEnabled}
                aria-label={autoEnabled ? "Pause auto-scroll" : "Resume auto-scroll"}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/12 bg-[#0a0b0f]/75 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9397a1] backdrop-blur-sm transition-colors hover:border-white/30 hover:text-[#f4f4f0]"
              >
                {autoEnabled ? (
                  <>
                    <Pause className="h-2.5 w-2.5 text-[#c8ff3e]" />
                    <span>{isHovered || isDragging ? "Paused" : "Auto · 5s"}</span>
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

          {/* Right Direct Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:col-span-4 md:justify-end">
            <button
              type="button"
              onClick={() => setSelected(active)}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#050507] transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{ backgroundColor: active.accent }}
            >
              Enter Case Study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {liveLink && (
              <a
                href={liveLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#0a0b0f]/80 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#f4f4f0] backdrop-blur-md transition-colors hover:border-white/45"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
