"use client";

import { StarsCanvas } from "@/components/star-background";

export function WinterHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[50vh] flex-col justify-center overflow-hidden bg-slate-950">
      
      {/* Cold, stormy atmospheric background gradient */}
      <div className="absolute inset-0 z-0 bg-linear-to-b from-slate-800 via-sky-950/20 to-slate-950" />

      {/* The Snow (StarsCanvas repurposed) */}
      <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen">
        <StarsCanvas />
      </div>

      {/* Floating frosty glow behind the text to ensure readability */}
      <div className="absolute left-1/2 top-1/2 z-0 h-64 w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/5 blur-[100px]" />

      {/* The Content */}
      <div className="relative z-10 w-full py-16 drop-shadow-lg">
        {children}
      </div>

      {/* Frosted "Mist" Bottom Fade — simulates snow accumulating or ground fog */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-40 bg-linear-to-t from-background via-background/80 to-transparent backdrop-blur-[3px]" />
      
      {/* Crisp ice-edge border line at the very bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-sky-100/20 to-transparent" />
    </div>
  );
}