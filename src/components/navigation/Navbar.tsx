"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useLiveClock } from "@/hooks/useEnvironment";
import { MOTION_EASE, NAV_ITEMS } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const clock = useLiveClock(profile.timezone);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1))
    ).filter(Boolean) as HTMLElement[];

    if (!sections.length) return;
    let rafId = 0;

    const computeActive = () => {
      const anchor = window.innerHeight * 0.36;
      let current = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= anchor && rect.bottom >= anchor) {
          current = `#${section.id}`;
          break;
        }
      }

      // If near the very bottom of the page, highlight Contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = "#contact";
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        computeActive();
        rafId = 0;
      });
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050507]/78 backdrop-blur-md border-b border-white/[0.07]"
            : "bg-transparent"
        }`}
      >
        {/* Scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-[1.5px] w-full bg-gradient-to-r from-[#c8ff3e] via-[#6ee7ff] to-[#c8ff3e]"
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Brand wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
            data-cursor="HOME"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] font-mono text-[11px] font-medium tracking-wider text-[#f4f4f0] transition-colors group-hover:border-[#c8ff3e] group-hover:text-[#c8ff3e]">
              {profile.monogram}
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-[13px] font-medium tracking-[0.04em] text-[#f4f4f0]">
                MONISHA V.
              </span>
              <span className="mt-1 font-mono text-[9.5px] tracking-[0.18em] text-[#9397a1]">
                BLR · {clock} IST
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#0a0b0f]/75 p-1 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e] ${
                    isActive
                      ? "text-[#050507]"
                      : "text-[#9397a1] hover:text-[#f4f4f0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[#c8ff3e]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right action / mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="/resume"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c8ff3e]"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0a0b0f]/80 text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen editorial mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050507]/98 px-6 pt-24 pb-10 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, ease: MOTION_EASE, duration: 0.45 }}
                  className="flex items-baseline justify-between py-4 text-3xl font-medium tracking-tight text-[#f4f4f0] hover:text-[#c8ff3e]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#9397a1]">{item.index}</span>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9397a1]">
              <span>BLR · {clock} IST</span>
              <a
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="text-[#c8ff3e] underline underline-offset-4"
              >
                View Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
