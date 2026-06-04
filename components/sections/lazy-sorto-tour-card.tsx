"use client";

import dynamic from "next/dynamic";

export const LazySortoTourCard = dynamic(
  () =>
    import("@/components/sections/sorto-tour-card").then(
      (module) => module.SortoTourCard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="section-frame w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,14,26,0.98),rgba(5,10,20,0.94))] p-6 shadow-glow">
        <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 px-6 py-16 text-center text-sm uppercase tracking-[0.24em] text-white/55">
          Loading interactive tour
        </div>
      </div>
    ),
  },
);
