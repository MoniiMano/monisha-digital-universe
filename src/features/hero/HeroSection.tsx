"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/data/profile";
import {
  useMediaQuery,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "@/hooks/useEnvironment";
import { CanvasErrorBoundary } from "@/components/three/CanvasErrorBoundary";
import { HeroSculptureFallback } from "@/components/three/HeroSculptureFallback";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { MOTION_EASE } from "@/lib/utils";

const HeroSculptureCanvas = dynamic(
  () => import("@/components/three/HeroSculptureCanvas"),
  {
    ssr: false,
    loading: () => <HeroSculptureFallback />,
  }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [ready3D, setReady3D] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const isCompact = useMediaQuery("(max-width: 900px)");
  const webglSupported = useWebGLSupport();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const sculptureOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Defer WebGL mount briefly so LCP headline paints unobstructed first
  useEffect(() => {
    if (reducedMotion || !webglSupported) return;
    const timer = window.setTimeout(() => setReady3D(true), 120);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, webglSupported]);

  const show3D = ready3D && webglSupported && !reducedMotion;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050507] pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Subtle radial studio atmospheres */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 70% 42%, rgba(200,255,62,0.085), transparent 42%), radial-gradient(circle at 22% 76%, rgba(110,231,255,0.055), transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]"
      />

      {/* Interactive 3D Digital Sculpture Stage */}
      <motion.div
        style={{ scale: sculptureScale, opacity: sculptureOpacity }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center lg:left-[36%]"
      >
        <div className="h-[72svh] w-full max-w-[900px] opacity-42 sm:opacity-65 lg:h-[78svh] lg:opacity-100">
          {show3D ? (
            <CanvasErrorBoundary fallback={<HeroSculptureFallback />}>
              <HeroSculptureCanvas active={inView} compact={isCompact} />
            </CanvasErrorBoundary>
          ) : (
            <HeroSculptureFallback />
          )}
        </div>
      </motion.div>

      {/* Directional contrast scrim for crisp typography across all viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(5,5,7,0.45)_0%,rgba(5,5,7,0.72)_55%,rgba(5,5,7,0.55)_100%)] lg:bg-[linear-gradient(to_right,rgba(5,5,7,0.88)_0%,rgba(5,5,7,0.55)_42%,rgba(5,5,7,0.08)_72%,rgba(5,5,7,0.22)_100%)]"
      />

      {/* Top micro metadata bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 md:px-10">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff3e] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8ff3e]" />
          </span>
          <span className="text-[#f4f4f0]/90">Available · Bengaluru / Remote</span>
        </div>

        <p className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5d616b] sm:block">
          12.9716° N, 77.5946° E — Portfolio Ed. 2026
        </p>
      </div>

      {/* Main monumental editorial typography */}
      <motion.div
        style={{ y: headlineY }}
        className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-10 md:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
          className="mb-5 flex items-baseline gap-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c8ff3e]">
            00 / Identity
          </span>
          <span className="h-px w-12 bg-white/20" aria-hidden="true" />
          <span className="text-sm font-medium tracking-[0.22em] uppercase text-[#f4f4f0]/90">
            Monisha V.
          </span>
        </motion.div>

        <h1 className="max-w-[14ch] text-[clamp(2.55rem,6.7vw,6.15rem)] font-medium leading-[0.94] tracking-[-0.038em] text-[#f4f4f0]">
          I BUILD DIGITAL{" "}
          <span className="font-serif italic font-normal tracking-[-0.015em] text-[#c8ff3e]">
            experiences
          </span>{" "}
          THAT{" "}
          <span className="font-serif italic font-normal tracking-[-0.015em] text-white/95">
            think
          </span>{" "}
          BEYOND THE SCREEN.
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: MOTION_EASE }}
          className="mt-8 flex flex-col items-start gap-7 md:mt-10 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-[15px] leading-[1.65] text-[#9397a1] md:text-[16px]">
            {profile.heroSupport}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="EXPLORE"
                className="group inline-flex items-center gap-3 rounded-full bg-[#c8ff3e] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#050507] transition-transform duration-200 hover:bg-[#d7ff6b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Selected Works
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>
            <a
              href="#playground"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f4f4f0] backdrop-blur-sm transition-colors hover:border-[#6ee7ff]/60 hover:text-[#6ee7ff] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
            >
              Enter Lab
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom editorial footer bar + minimal scroll cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 border-t border-white/[0.08] px-5 pt-5 md:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9397a1]">
          <span>Creative Frontend</span>
          <span className="text-white/20">/</span>
          <span>Full-Stack Systems</span>
          <span className="hidden text-white/20 sm:inline">/</span>
          <span className="hidden sm:inline">AI-Integrated Apps</span>
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9397a1] transition-colors hover:text-[#c8ff3e]"
        >
          <span>Scroll</span>
          <span className="relative block h-7 w-px overflow-hidden bg-white/15">
            <motion.span
              animate={reducedMotion ? undefined : { y: ["-100%", "140%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 top-0 h-3 bg-[#c8ff3e]"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
