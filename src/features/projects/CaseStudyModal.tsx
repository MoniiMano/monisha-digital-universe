"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, Check } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { MOTION_EASE } from "@/lib/utils";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050507]/85 p-3 backdrop-blur-xl md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.42, ease: MOTION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto border border-white/15 bg-[#090a0e]"
          >
            {/* Top sticky header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#090a0e]/92 px-5 py-4 backdrop-blur-md md:px-8">
              <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                <span style={{ color: project.accent }}>{project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span className="hidden sm:inline text-white/20">·</span>
                <span className="hidden sm:inline">{project.period}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual banner */}
            <div className="h-64 border-b border-white/10 md:h-88">
              <ProjectArtwork project={project} />
            </div>

            {/* Content body */}
            <div className="p-6 md:p-10">
              <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                    {project.organization} — {project.status}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#f4f4f0] md:text-5xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[#9397a1]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => {
                    const isExternal = link.url.startsWith("http");
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={!isExternal ? onClose : undefined}
                        className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3e] px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#050507] transition-colors hover:bg-[#d8ff72]"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Overview & Tech */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#c8ff3e]">
                    Overview
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#d9dce1]">
                    {project.overview}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                    Technologies
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-[#f4f4f0]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Engineering Deep Dive */}
              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                    My Responsibilities
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#c4c8d0]">
                    {project.responsibilities.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8ff3e]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                    Engineering Challenges
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#c4c8d0]">
                    {project.challenges.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6ee7ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                    Key Implementation Decisions
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#c4c8d0]">
                    {project.decisions.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/45" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/10 bg-white/[0.02] p-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#c8ff3e]">
                    Verified Outcomes
                  </h4>
                  <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#f4f4f0]">
                    {project.results.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#c8ff3e]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
