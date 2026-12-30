"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { useLiveClock, usePrefersReducedMotion } from "@/hooks/useEnvironment";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Reveal } from "@/components/animations/Reveal";
import { MOTION_EASE, NAV_ITEMS } from "@/lib/utils";

const CAPABILITY_SUMMARY = [
  "Production React.js & Next.js platforms (SSR, SSG, SEO, Core Web Vitals)",
  "Reusable design systems & scalable frontend architecture",
  "AI-integrated workflows (LLM evaluation & STT/TTS voice interfaces)",
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const clock = useLiveClock(profile.timezone);

  const mailtoHref = `mailto:${profile.contactEmail}?subject=${encodeURIComponent(
    "Let's collaborate — Portfolio Inquiry"
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <footer
      id="contact"
      className="relative flex flex-col justify-between overflow-hidden border-t border-white/[0.08] bg-[#040406] pt-24 pb-10 md:pt-32"
    >
      {/* Subtle architectural dark atmosphere — zero distracting 3D objects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 50% at 18% 36%, rgba(200,255,62,0.065), transparent 68%), radial-gradient(ellipse 42% 45% at 88% 72%, rgba(110,231,255,0.045), transparent 70%)",
        }}
      />

      {/* Top Transmission Telemetry Header */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 md:px-10">
        <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9397a1]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff3e] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8ff3e]" />
          </span>
          <span className="text-[#f4f4f0]">06</span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span>The Final Transmission</span>
        </div>

        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5d616b]">
          <span className="text-[#c8ff3e]">CH-06</span> · SIGNAL LIVE · {clock} IST
        </div>
      </div>

      {/* Main Asymmetric Scene: Monumental Headline + Valuable Availability Ledger */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-14 px-5 py-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-20 md:px-10">
        {/* Left Dominant Typographic Statement */}
        <div className="lg:col-span-7">
          <h2 className="select-none font-sans uppercase leading-[0.9] tracking-[-0.042em]">
            <motion.span
              initial={reducedMotion ? false : { opacity: 0.01, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: MOTION_EASE }}
              className="block text-[clamp(2.65rem,6.8vw,6.4rem)] font-medium text-[#f4f4f0]"
            >
              LET&apos;S MAKE
            </motion.span>

            <motion.span
              initial={reducedMotion ? false : { opacity: 0.01, y: 18, x: 10 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, delay: 0.05, ease: MOTION_EASE }}
              className="block pl-[4%] text-[clamp(2.65rem,6.8vw,6.4rem)] font-medium text-transparent transition-colors duration-500 hover:text-[#f4f4f0]/95 md:pl-[8%]"
              style={{
                WebkitTextStroke: "1.4px rgba(244,244,240,0.82)",
              }}
            >
              SOMETHING
            </motion.span>

            <motion.span
              initial={reducedMotion ? false : { opacity: 0.01, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE }}
              className="block font-serif italic font-normal lowercase tracking-[-0.02em] text-[#c8ff3e] text-[clamp(2.9rem,7.4vw,6.9rem)] leading-[0.92] md:pl-[2%]"
            >
              unforgettable.
            </motion.span>
          </h2>

          {/* Magnetic Primary Action */}
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-5 md:mt-12 md:pl-[2%]">
            <MagneticButton strength={0.18}>
              <a
                href={mailtoHref}
                className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#c8ff3e] bg-transparent px-7 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f4f4f0] transition-colors duration-300 hover:text-[#050507] focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:px-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-[101%] bg-[#c8ff3e] transition-transform duration-300 ease-out group-hover:translate-x-0"
                />
                <span className="relative z-10">Start a Conversation</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-[#c8ff3e] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#050507]" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy ${profile.contactEmail}`}
              className="inline-flex items-center gap-2 border-b border-white/20 pb-1 font-mono text-[11px] tracking-[0.08em] text-[#9397a1] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#c8ff3e]" />
                  <span className="text-[#c8ff3e]">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{profile.contactEmail}</span>
                </>
              )}
            </button>
          </Reveal>
        </div>

        {/* Right Column: Valuable Engagement & Quick-Action Ledger */}
        <Reveal delay={0.14} className="lg:col-span-5 lg:border-l lg:border-white/[0.1] lg:pl-10">
          <div className="divide-y divide-white/[0.09] border-t border-white/[0.1] lg:border-t-0">
            {/* Currently */}
            <div className="py-5 first:pt-5 lg:first:pt-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
                Current Role
              </span>
              <p className="mt-2 text-[15.5px] font-medium text-[#f4f4f0]">
                Frontend Engineer · LH2 Holdings
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-[#9397a1]">
                Building Fadeaway World, F4W Online, and MediaOS with React.js &amp; Next.js.
              </p>
            </div>

            {/* Best fit / What I build */}
            <div className="py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
                How I Can Contribute
              </span>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.55] text-[#c4c8d0]">
                {CAPABILITY_SUMMARY.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8ff3e]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Open to locations */}
            <div className="py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
                Open To
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.openTo.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-white/12 bg-white/[0.025] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f4f4f0]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* High-value direct actions */}
            <div className="flex flex-wrap items-center gap-3 pt-5">
              <a
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#f4f4f0] transition-colors hover:border-[#6ee7ff] hover:text-[#6ee7ff]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume / PDF
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e]"
              >
                <Phone className="h-3.5 w-3.5" />
                {profile.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Editorial Contact Metadata Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Email */}
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
              Email
            </span>
            <div className="mt-3">
              <a
                href={mailtoHref}
                className="text-lg font-medium tracking-[-0.015em] text-[#f4f4f0] transition-colors hover:text-[#c8ff3e] md:text-[21px]"
              >
                {profile.contactEmail}
              </a>
            </div>
          </div>

          {/* Elsewhere */}
          <div className="lg:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
              Elsewhere
            </span>
            <ul className="mt-3 space-y-2 text-[15px]">
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#c4c8d0] transition-colors hover:text-[#6ee7ff]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#c4c8d0] transition-colors hover:text-[#c8ff3e]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
              Location
            </span>
            <p className="mt-3 text-[15px] text-[#f4f4f0]">India</p>
            <p className="mt-0.5 font-mono text-[10.5px] text-[#9397a1]">
              Bengaluru, KA
            </p>
          </div>

          {/* Availability */}
          <div className="lg:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5d616b]">
              Availability
            </span>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#c4c8d0]">
              Open to interesting collaborations and creative engineering projects.
            </p>
          </div>
        </div>

        {/* Integrated Minimal Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-7 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-sm font-medium tracking-[0.14em] uppercase text-[#f4f4f0]">
              {profile.name}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9397a1]"
            >
              {NAV_ITEMS.filter((i) => i.href !== "#contact").map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#c8ff3e]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/resume"
                className="transition-colors hover:text-[#6ee7ff]"
              >
                Resume
              </a>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
            <span>© 2026 {profile.name}</span>
            <span className="flex items-center gap-2 text-[#9397a1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3e]" aria-hidden="true" />
              SYS.OK · {clock} IST
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[#c4c8d0] transition-colors hover:text-[#c8ff3e]"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
