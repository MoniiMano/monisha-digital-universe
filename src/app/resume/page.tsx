import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";
import { certifications, education, experiences } from "@/data/experience";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Resume — Monisha V.",
  description:
    "Printable resume for Monisha V., Frontend Engineer specializing in React.js, Next.js, TypeScript, and AI-integrated web applications.",
};

const SKILL_LINES = [
  {
    group: "Frontend",
    items:
      "JavaScript (ES6+), TypeScript, React.js, Next.js (SSR/SSG, SEO, Routing), Redux Toolkit, Tailwind CSS, HTML5, CSS3, Responsive Design, Cross-Browser Compatibility",
  },
  {
    group: "UI Engineering",
    items:
      "Component Architecture, Design Systems, Performance Optimization (Lazy Loading, Code Splitting), Accessibility Basics",
  },
  {
    group: "API & Integration",
    items:
      "GraphQL (working knowledge), REST API Integration, JWT Auth, Razorpay, WebRTC, Socket.IO, FCM Push Notifications, LLM API Integration, Speech-to-Text / Text-to-Speech",
  },
  {
    group: "Backend (Supporting)",
    items: "Node.js, Express.js, Java (Spring Boot), MongoDB, PostgreSQL, MySQL",
  },
  {
    group: "AI-Assisted Development",
    items: "Cursor, Claude, Prompt Engineering, AI-Assisted Debugging, Refactoring & Code Review",
  },
  {
    group: "Tools & Practices",
    items: "Git/GitHub, Docker, Kubernetes, Postman, CI/CD, Agile/Scrum, Code Review",
  },
];

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#050507] px-4 py-10 text-[#f4f4f0] print:bg-white print:p-0 print:text-[#0d0d10]">
      <div className="no-print mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9397a1] transition-colors hover:text-[#c8ff3e]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-4xl border border-white/12 bg-[#0a0b0f] p-8 md:p-12 print:border-0 print:bg-white print:p-8">
        <header className="border-b border-white/15 pb-6 text-center print:border-black/20">
          <h1 className="text-3xl font-semibold tracking-[0.04em] md:text-4xl">
            MONISHA V
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[#c8ff3e] print:text-black">
            Frontend Engineer | React.js & Next.js
          </p>
          <p className="mt-2 font-mono text-[11px] text-[#9397a1] print:text-neutral-700">
            {profile.location} · <span className="whitespace-nowrap">{profile.phone}</span> ·{" "}
            <span className="whitespace-nowrap">{profile.contactEmail}</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#9397a1] print:text-neutral-700">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              linkedin.com/in/monisha-v-267980256
            </a>{" "}
            ·{" "}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              github.com/MoniiMano
            </a>
          </p>
          <p className="mt-2 text-xs text-[#c4c8d0] print:text-neutral-800">
            Open to: {profile.openTo.join(" | ")}
          </p>
        </header>

        <section className="mt-6">
          <h2 className="border-b border-white/10 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ff3e] print:border-black/20 print:text-black">
            Professional Summary
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-[#c4c8d0] print:text-neutral-800">
            Frontend Engineer with 2+ years of experience building production React.js and
            Next.js applications, including SSR, SEO, performance optimization, and design
            systems. Currently building media platforms and a media operations dashboard at
            LH2 Holdings; previously led a 6-member frontend team delivering AI-integrated
            EdTech platforms serving 1,000+ active users. Skilled in TypeScript, Redux,
            Tailwind CSS, REST/GraphQL integration, and AI-assisted development with Cursor
            and Claude.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-white/10 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ff3e] print:border-black/20 print:text-black">
            Core Skills
          </h2>
          <div className="mt-3 space-y-2 text-[13px] leading-[1.55]">
            {SKILL_LINES.map((s) => (
              <p key={s.group} className="text-[#c4c8d0] print:text-neutral-800">
                <strong className="text-[#f4f4f0] print:text-black">{s.group}:</strong>{" "}
                {s.items}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-white/10 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ff3e] print:border-black/20 print:text-black">
            Professional Experience
          </h2>
          <div className="mt-4 space-y-5">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-[#f4f4f0] print:text-black">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-[11px] text-[#9397a1] print:text-neutral-700">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[13px] italic text-[#9397a1] print:text-neutral-700">
                  {exp.company} — {exp.location}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.55] text-[#c4c8d0] print:text-neutral-800">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-white/10 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ff3e] print:border-black/20 print:text-black">
            Certifications
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] text-[#c4c8d0] print:text-neutral-800">
            {certifications.map((c) => (
              <li key={c.title}>
                <strong className="text-[#f4f4f0] print:text-black">{c.title}</strong> —{" "}
                {c.issuer}, {c.year} ({c.detail})
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-white/10 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ff3e] print:border-black/20 print:text-black">
            Education
          </h2>
          <div className="mt-3 space-y-1.5 text-[13px] text-[#c4c8d0] print:text-neutral-800">
            {education.map((e) => (
              <p key={e.degree}>
                <strong className="text-[#f4f4f0] print:text-black">{e.degree}</strong> —{" "}
                {e.fullTitle}, {e.institution} | {e.period} | {e.score}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
