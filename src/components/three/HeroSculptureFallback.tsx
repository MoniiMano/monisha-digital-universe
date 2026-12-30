"use client";

export function HeroSculptureFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural concentric orbital rings */}
      <div className="absolute h-[54vmin] w-[54vmin] max-h-[520px] max-w-[520px] rounded-full border border-white/10" />
      <div className="absolute h-[42vmin] w-[42vmin] max-h-[400px] max-w-[400px] rounded-full border border-dashed border-[#c8ff3e]/25 animate-[spin_48s_linear_infinite]" />
      <div className="absolute h-[29vmin] w-[29vmin] max-h-[280px] max-w-[280px] rounded-full border border-[#6ee7ff]/25 animate-[spin_34s_linear_infinite_reverse]" />
      {/* Atmospheric sculpted orb */}
      <div
        className="relative h-[24vmin] w-[24vmin] max-h-[230px] max-w-[230px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(200,255,62,0.28), rgba(110,231,255,0.14) 36%, rgba(16,18,24,0.92) 72%, rgba(5,5,7,1) 100%)",
          boxShadow:
            "inset -22px -24px 60px rgba(0,0,0,0.95), inset 14px 12px 38px rgba(200,255,62,0.16), 0 0 110px rgba(200,255,62,0.08)",
        }}
      >
        <div className="absolute inset-4 rounded-full border border-white/15" />
      </div>
    </div>
  );
}
