"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3e] px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050507] transition-colors hover:bg-[#d8ff72]"
    >
      <Printer className="h-3.5 w-3.5" />
      Print / Save PDF
    </button>
  );
}
