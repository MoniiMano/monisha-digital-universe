"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { MOTION_EASE } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay: Math.min(delay, 0.14), ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface SectionLabelProps {
  index: string;
  label: string;
  accent?: "lime" | "cyan" | "muted";
}

export function SectionLabel({ index, label, accent = "lime" }: SectionLabelProps) {
  const dotColor =
    accent === "lime"
      ? "bg-[#c8ff3e]"
      : accent === "cyan"
        ? "bg-[#6ee7ff]"
        : "bg-white/40";

  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9397a1]">
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      <span className="text-white/80">{index}</span>
      <span className="h-px w-8 bg-white/15" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
