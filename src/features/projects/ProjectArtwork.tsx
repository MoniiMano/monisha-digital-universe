"use client";

import type { ProjectItem } from "@/types/portfolio";

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Museum-grade atmospheric studio plates for each selected work.
 * Intentionally minimal — zero cluttered wireframe text or overlapping badges.
 */
export function ProjectArtwork({ project, className = "" }: ProjectArtworkProps) {
  if (project.motif === "mediaos") {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#070908] ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background:
              "radial-gradient(circle at 72% 28%, rgba(200,255,62,0.22), transparent 52%), radial-gradient(circle at 18% 82%, rgba(110,231,255,0.12), transparent 46%)",
          }}
        />
        <div className="hairline-grid absolute inset-0 opacity-50" />

        {/* Monumental ghosted typographic watermark */}
        <span className="pointer-events-none absolute -right-4 -bottom-10 select-none font-serif italic text-[clamp(8rem,18vw,17rem)] leading-none text-white/[0.045] transition-transform duration-700 group-hover:translate-x-[-10px]">
          OS
        </span>

        {/* Sculptural harmonic telemetry bars */}
        <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3e] shadow-[0_0_10px_#c8ff3e]" />
              LH2 Publishing Control
            </span>
            <span>01 / SYS</span>
          </div>

          <div className="my-3 flex h-24 items-end gap-1.5 sm:my-auto sm:h-32 md:h-44 md:gap-2.5">
            {[28, 52, 40, 74, 48, 86, 62, 95, 58, 78, 44, 90, 68, 84, 52, 72].map(
              (h, i) => {
                const highlight = i === 7 || i === 11 || i === 5;
                return (
                  <div
                    key={i}
                    className="flex-1 origin-bottom transition-all duration-700 ease-out group-hover:scale-y-110"
                    style={{
                      height: `${h}%`,
                      background: highlight
                        ? "linear-gradient(to top, rgba(200,255,62,0.18), #c8ff3e)"
                        : "linear-gradient(to top, rgba(255,255,255,0.03), rgba(244,244,240,0.22))",
                      transitionDelay: `${i * 18}ms`,
                    }}
                  />
                );
              }
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/50 sm:pt-3.5 sm:text-[10px] sm:tracking-[0.2em]">
            <span className="truncate">dashboard.lh2holdings.org</span>
            <span className="shrink-0 text-[#c8ff3e] whitespace-nowrap">
              <span className="sm:hidden">OPS UI</span>
              <span className="hidden sm:inline">Editorial Engine</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.motif === "f4w") {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#06090e] ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background:
              "radial-gradient(circle at 26% 32%, rgba(110,231,255,0.26), transparent 54%), radial-gradient(circle at 86% 78%, rgba(255,255,255,0.08), transparent 45%)",
          }}
        />
        {/* Crisp broadsheet rule lines */}
        <svg
          viewBox="0 0 800 500"
          className="absolute inset-0 h-full w-full opacity-25"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="0" y1="120" x2="800" y2="120" stroke="#6ee7ff" strokeWidth="0.7" />
          <line x1="0" y1="380" x2="800" y2="380" stroke="#ffffff" strokeWidth="0.5" />
          <line x1="260" y1="0" x2="260" y2="500" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="4 6" />
          <line x1="540" y1="0" x2="540" y2="500" stroke="#6ee7ff" strokeWidth="0.6" strokeDasharray="4 6" />
        </svg>

        <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#6ee7ff]/85">
            <span>Next.js Digital Publication</span>
            <span>02 / SSR</span>
          </div>

          <div className="my-auto">
            <div className="font-serif italic text-[clamp(3.8rem,7.8vw,7.4rem)] leading-[0.82] tracking-[-0.03em] text-white/95 transition-transform duration-700 ease-out group-hover:translate-x-2">
              F4W
              <span className="text-[#6ee7ff]">.</span>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <span className="h-px w-14 bg-[#6ee7ff]" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-white/70">
                Editorial Velocity & Clean SEO
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            <span>f4wonline.com</span>
            <span className="text-[#6ee7ff]">SSG · Structured Data</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.motif === "fadeaway") {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0c0704] ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background:
              "radial-gradient(circle at 75% 60%, rgba(255,138,61,0.3), transparent 52%), radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 44%)",
          }}
        />
        {/* Clean architectural basketball court arcs */}
        <svg
          viewBox="0 0 800 500"
          className="absolute inset-0 h-full w-full opacity-45 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="400" cy="250" r="105" fill="none" stroke="#ff8a3d" strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="400" cy="250" r="34" fill="none" stroke="#f4f4f0" strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="400" y1="0" x2="400" y2="500" stroke="#f4f4f0" strokeWidth="0.8" strokeOpacity="0.2" />
          <path d="M 40 70 A 210 210 0 0 1 40 430" fill="none" stroke="#ff8a3d" strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M 760 70 A 210 210 0 0 0 760 430" fill="none" stroke="#ff8a3d" strokeWidth="1.5" strokeOpacity="0.7" />
        </svg>

        <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff8a3d]/90">
            <span>High-Traffic Sports Media</span>
            <span>03 / NBA</span>
          </div>

          <div className="my-auto">
            <div className="font-sans text-[clamp(2.8rem,5.4vw,5.2rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em] text-[#f4f4f0]">
              FADE
              <span className="font-serif italic font-normal lowercase text-[#ff8a3d]">
                away
              </span>
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">
              Fast-Moving Basketball Journalism
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            <span>fadeawayworld.net</span>
            <span className="text-[#ff8a3d]">Mobile-First SSR</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.motif === "edtech") {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#060908] ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background:
              "radial-gradient(circle at 22% 72%, rgba(200,255,62,0.24), transparent 50%), radial-gradient(circle at 82% 24%, rgba(110,231,255,0.2), transparent 52%)",
          }}
        />
        <div className="hairline-grid absolute inset-0 opacity-40" />

        <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#c8ff3e]/90">
            <span>LLM Evaluation · TTS / STT</span>
            <span>04 / AI</span>
          </div>

          {/* Sculptural luminous voice waveform horizon */}
          <div className="my-auto flex flex-col gap-6">
            <div className="flex h-24 items-center justify-between gap-1.5 md:h-32 md:gap-2">
              {[
                14, 24, 48, 34, 68, 92, 58, 86, 40, 74, 98, 66, 82, 46, 90, 56, 72,
                38, 62, 42, 28, 54, 32, 18, 26,
              ].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-full transition-all duration-700 ease-out group-hover:brightness-125"
                  style={{
                    height: `${h}%`,
                    background:
                      i >= 4 && i <= 18
                        ? "linear-gradient(to top, #c8ff3e 0%, #6ee7ff 100%)"
                        : "rgba(244,244,240,0.2)",
                    opacity: i >= 4 && i <= 18 ? 0.92 : 0.45,
                  }}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.26em] text-white/75">
              <span className="text-[#c8ff3e]">IELTS</span>
              <span className="text-white/20">·</span>
              <span className="text-[#6ee7ff]">PTE</span>
              <span className="text-white/20">·</span>
              <span>NEET</span>
              <span className="text-white/20">·</span>
              <span>JEE</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            <span>1,000+ Active Users</span>
            <span className="text-[#c8ff3e]">~40% Review Cut</span>
          </div>
        </div>
      </div>
    );
  }

  // Creative Web & Systems Lab
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#05070c] ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(110,231,255,0.22), transparent 52%), radial-gradient(circle at 80% 18%, rgba(200,255,62,0.14), transparent 44%)",
        }}
      />

      <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#6ee7ff]/85">
          <span>Interactive R&D Sandbox</span>
          <span>05 / LAB</span>
        </div>

        {/* Precision orbital radar sculpture */}
        <div className="relative my-auto flex items-center justify-center py-4">
          <div className="relative flex h-44 w-44 items-center justify-center md:h-56 md:w-56">
            <div className="absolute inset-0 rounded-full border border-[#6ee7ff]/30 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-4 rounded-full border border-dashed border-[#c8ff3e]/45 animate-[spin_32s_linear_infinite]" />
            <div className="absolute inset-10 rounded-full border border-white/20" />
            <div className="absolute h-px w-full bg-white/10" />
            <div className="absolute h-full w-px bg-white/10" />
            <div className="absolute top-3 right-9 h-2 w-2 rounded-full bg-[#c8ff3e] shadow-[0_0_12px_#c8ff3e]" />
            <div className="absolute bottom-8 left-7 h-2 w-2 rounded-full bg-[#6ee7ff] shadow-[0_0_12px_#6ee7ff]" />
            <span className="font-serif italic text-3xl text-[#f4f4f0] md:text-4xl">
              R3F
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          <span>Three.js · WebRTC · Motion</span>
          <span className="text-[#6ee7ff]">Experiments</span>
        </div>
      </div>
    </div>
  );
}
