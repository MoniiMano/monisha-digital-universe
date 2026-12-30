"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certifications, education, experiences } from "@/data/experience";
import { Reveal, SectionLabel } from "@/components/animations/Reveal";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.08] bg-[#050507] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="05" label="Experience & Foundations" accent="lime" />
            <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,4.9rem)] font-medium leading-[0.95] tracking-[-0.036em] text-[#f4f4f0]">
              TIMELINE OF{" "}
              <span className="font-serif italic font-normal text-white/90">
                delivery.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-[1.65] text-[#9397a1]">
            From foundational web interfaces to leading frontend delivery on AI-enabled
            EdTech platforms and building high-traffic digital media properties.
          </p>
        </Reveal>

        {/* Vertical editorial timeline */}
        <div ref={timelineRef} className="relative mt-16 pl-6 md:mt-20 md:pl-12">
          {/* Spine track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1 w-px bg-white/10 md:left-2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScale, transformOrigin: "top" }}
            className="absolute top-2 bottom-2 left-1 w-px bg-gradient-to-b from-[#c8ff3e] via-[#6ee7ff] to-[#c8ff3e]/40 md:left-2"
          />

          <div className="space-y-14 md:space-y-20">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08} className="relative">
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-2 h-3 w-3 rounded-full border md:-left-[45px] ${
                    exp.current
                      ? "border-[#c8ff3e] bg-[#c8ff3e] shadow-[0_0_16px_rgba(200,255,62,0.55)]"
                      : "border-white/40 bg-[#050507]"
                  }`}
                />

                <div className="grid grid-cols-1 gap-6 border-b border-white/[0.08] pb-12 lg:grid-cols-12 lg:gap-10">
                  {/* Left metadata column */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className={exp.current ? "text-[#c8ff3e]" : "text-[#9397a1]"}>
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="rounded-full border border-[#c8ff3e]/40 bg-[#c8ff3e]/10 px-2.5 py-0.5 text-[9px] text-[#c8ff3e]">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-[#f4f4f0] md:text-[28px]">
                      {exp.role}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#c4c8d0]">
                      {exp.company}{" "}
                      <span className="text-[#5d616b]">— {exp.location}</span>
                    </p>

                    {exp.platforms && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.platforms.map((p) => (
                          <a
                            key={p.label}
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e]"
                          >
                            {p.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right narrative & contributions */}
                  <div className="lg:col-span-8">
                    <p className="text-[16px] leading-[1.6] text-[#f4f4f0]/90">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-3 text-[14.5px] leading-[1.65] text-[#9397a1]">
                      {exp.highlights.map((bullet, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#c8ff3e]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 font-mono text-[10.5px] text-[#c4c8d0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education & Certifications — Architectural Credentials Showcase */}
        <div className="mt-24 border-t border-white/[0.08] pt-16 md:mt-28 md:pt-20">
          <Reveal className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9397a1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6ee7ff]" aria-hidden="true" />
                <span className="text-white/85">05.1</span>
                <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                <span>Credentials & Foundations</span>
              </div>
              <h3 className="mt-4 text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#f4f4f0]">
                ACADEMIC{" "}
                <span className="font-serif italic font-normal text-[#c8ff3e]">
                  roots
                </span>{" "}
                &amp; VERIFIED{" "}
                <span className="font-serif italic font-normal text-[#6ee7ff]">
                  passes.
                </span>
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5d616b]">
              02 Degrees · 02 Certifications
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Education: Architectural Degree Plates with Pure-SVG CGPA Arc */}
            <Reveal className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                <GraduationCap className="h-4 w-4 text-[#c8ff3e]" />
                <span>Education</span>
              </div>

              <div className="space-y-4">
                {education.map((edu, idx) => {
                  const scoreMatch = edu.score.match(/[\d.]+/);
                  const cgpa = scoreMatch ? parseFloat(scoreMatch[0]) : 0;
                  const pct = Math.min(1, cgpa / 10);
                  const circumference = 2 * Math.PI * 28;
                  const dashOffset = circumference * (1 - pct);
                  const accent = idx === 0 ? "#c8ff3e" : "#6ee7ff";

                  return (
                    <div
                      key={edu.degree}
                      className="group relative overflow-hidden border border-white/12 bg-[#090b10] p-6 transition-colors duration-300 hover:border-white/28 md:p-7"
                    >
                      {/* Top accent laser bar */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[1.5px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background: `linear-gradient(90deg, ${accent}, transparent 75%)`,
                        }}
                      />

                      {/* Ghosted monumental degree watermark */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 -bottom-5 select-none font-serif italic text-[5.5rem] leading-none text-white/[0.035] transition-transform duration-500 group-hover:-translate-x-2"
                      >
                        {edu.degree}
                      </span>

                      <div className="relative z-10 flex items-center justify-between gap-5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                            <span style={{ color: accent }}>{edu.degree}</span>
                            <span className="text-white/20">·</span>
                            <span className="text-[#9397a1]">{edu.period}</span>
                          </div>

                          <h4 className="mt-2.5 text-lg font-medium leading-[1.3] tracking-[-0.015em] text-[#f4f4f0] md:text-[21px]">
                            {edu.fullTitle}
                          </h4>

                          <p className="mt-1.5 text-[13.5px] text-[#9397a1]">
                            {edu.institution}
                          </p>
                        </div>

                        {/* Pure-SVG CGPA radial indicator (10-point scale) */}
                        <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center">
                          <svg
                            viewBox="0 0 68 68"
                            className="h-full w-full -rotate-90"
                            aria-hidden="true"
                          >
                            <circle
                              cx="34"
                              cy="34"
                              r="28"
                              fill="none"
                              stroke="rgba(255,255,255,0.09)"
                              strokeWidth="3"
                            />
                            <circle
                              cx="34"
                              cy="34"
                              r="28"
                              fill="none"
                              stroke={accent}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={dashOffset}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                            <span className="font-serif italic text-[19px] text-[#f4f4f0]">
                              {cgpa.toFixed(1)}
                            </span>
                            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#5d616b]">
                              CGPA
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Certifications: Collectible Perforated Credential Passes */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9397a1]">
                <Award className="h-4 w-4 text-[#6ee7ff]" />
                <span>Certifications</span>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, idx) => {
                  const accent = idx === 0 ? "#6ee7ff" : "#c8ff3e";
                  const seal = idx === 0 ? "AN" : "IT";

                  return (
                    <div
                      key={cert.title}
                      className="group relative flex flex-col overflow-hidden border border-white/12 bg-[#090b10] transition-colors duration-300 hover:border-white/28 sm:flex-row"
                    >
                      {/* Left color spine strip */}
                      <div
                        aria-hidden="true"
                        className="h-1 w-full shrink-0 sm:h-auto sm:w-1.5"
                        style={{ backgroundColor: accent }}
                      />

                      {/* Ticket stub monogram seal */}
                      <div className="flex items-center justify-between border-b border-dashed border-white/15 px-5 py-4 sm:w-28 sm:flex-col sm:justify-center sm:border-r sm:border-b-0 sm:px-3">
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03]">
                          <span
                            className="absolute inset-[-3px] rounded-full border border-dashed opacity-45 transition-transform duration-700 group-hover:rotate-90"
                            style={{ borderColor: accent }}
                            aria-hidden="true"
                          />
                          <span
                            className="font-mono text-xs font-semibold tracking-[0.14em]"
                            style={{ color: accent }}
                          >
                            {seal}
                          </span>
                        </div>
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9397a1] sm:mt-3 sm:text-center">
                          {cert.year}
                        </span>
                      </div>

                      {/* Main credential body */}
                      <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em]">
                            <span style={{ color: accent }}>{cert.issuer}</span>
                            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[8.5px] text-[#c4c8d0]">
                              Verified
                            </span>
                          </div>
                          <h4 className="mt-2.5 text-lg font-medium leading-[1.3] tracking-[-0.015em] text-[#f4f4f0] md:text-[19px]">
                            {cert.title}
                          </h4>
                          <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9397a1]">
                            {cert.detail}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#5d616b]">
                          <span>Credential Pass 0{idx + 1}</span>
                          <span>Issued · {cert.year}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
