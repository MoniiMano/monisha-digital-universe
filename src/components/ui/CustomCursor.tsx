"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { useIsCoarsePointer, usePrefersReducedMotion } from "@/hooks/useEnvironment";

export function CustomCursor() 
{
  const isCoarse = useIsCoarsePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 });
  const y = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (isCoarse || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      x.set(e.clientX);
      y.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor]"
      );
      if (interactive) {
        setHovering(true);
        setLabel(interactive.getAttribute("data-cursor") || null);
      } else {
        setHovering(false);
        setLabel(null);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isCoarse, reducedMotion, x, y]);

  if (isCoarse || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[80] hidden md:flex items-center justify-center mix-blend-difference"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hovering ? (label ? 1.05 : 2.15) : 1,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {label ? (
        <span className="rounded-full bg-[#c8ff3e] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#050507] mix-blend-normal whitespace-nowrap">
          {label}
        </span>
      ) : (
        <span
          className={
            hovering
              ? "block h-5 w-5 rounded-full border border-[#c8ff3e] bg-[#c8ff3e]/20"
              : "block h-3 w-3 rounded-full border border-white/75 bg-white/10"
          }
        />
      )}
    </motion.div>
    
  );
}
