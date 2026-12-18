"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const Hero3DCanvas = dynamic(() => import("./hero-3d-canvas"), {
  ssr: false,
  loading: () => <Hero3DStaticFallback />,
});

function Hero3DStaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-52 w-52 items-center justify-center rounded-3xl border border-[#2D3238] bg-[#1A1D20]/80 shadow-2xl">
        <div className="h-24 w-24 rotate-12 rounded-2xl bg-[#C8FF48]/90 blur-[1px]" />
        <div className="absolute inset-4 rounded-2xl border border-[#C8FF48]/30" />
      </div>
    </div>
  );
}

export function Hero3DEcosystem() {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktopOrTablet, setIsDesktopOrTablet] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktopOrTablet(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[560px] sm:h-[460px] lg:h-[520px]">
      {/* Subtle architectural coordinate grid behind 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(200,255,72,0.12)_0%,transparent_68%)] blur-2xl"
      />

      {/* Fine connecting lines SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 520"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <line x1="90" y1="95" x2="220" y2="195" stroke="#2D3238" strokeDasharray="4 4" />
        <line x1="465" y1="110" x2="340" y2="205" stroke="#2D3238" strokeDasharray="4 4" />
        <line x1="100" y1="410" x2="220" y2="320" stroke="#C8FF48" strokeOpacity="0.35" strokeDasharray="4 4" />
        <line x1="460" y1="400" x2="345" y2="315" stroke="#2D3238" strokeDasharray="4 4" />
      </svg>

      {/* Central Three.js / React Three Fiber 3D Core (lightweight fallback on mobile or reduced-motion) */}
      <div className="relative z-10 h-full w-full">
        {isDesktopOrTablet && !shouldReduceMotion ? (
          <Hero3DCanvas />
        ) : (
          <Hero3DStaticFallback />
        )}
      </div>

      {/* Floating UI Panel 1: Website Layout (Top Left) */}
      <div className="pointer-events-none absolute left-1 top-6 z-20 hidden w-44 rounded-xl border border-[#2D3238] bg-[#16191D]/90 p-3 shadow-2xl backdrop-blur-md sm:block">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#C8FF48]">UI.WEB</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF48]" />
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-3/4 rounded bg-[#2A3036]" />
          <div className="grid grid-cols-3 gap-1">
            <div className="h-6 rounded bg-[#22272C]" />
            <div className="h-6 rounded bg-[#22272C]" />
            <div className="h-6 rounded bg-[#C8FF48]/20 border border-[#C8FF48]/40" />
          </div>
        </div>
      </div>

      {/* Floating UI Panel 2: Code & Architecture (Top Right) */}
      <div className="pointer-events-none absolute right-1 top-10 z-20 hidden w-48 rounded-xl border border-[#2D3238] bg-[#16191D]/90 p-3 shadow-2xl backdrop-blur-md sm:block">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#A4A9AD]">API.CORE</span>
          <span className="font-mono text-[9px] text-[#777B7B]">TS / SQL</span>
        </div>
        <div className="mt-2 space-y-1 font-mono text-[10px] text-[#C9CDD1]">
          <p className="text-[#C8FF48]">const stack = &quot;next&quot;;</p>
          <p className="text-[#777B7B]">status: 200 OK</p>
        </div>
      </div>

      {/* Floating UI Panel 3: Dashboard Metrics (Bottom Left) */}
      <div className="pointer-events-none absolute bottom-8 left-2 z-20 hidden w-44 rounded-xl border border-[#2D3238] bg-[#16191D]/90 p-3 shadow-2xl backdrop-blur-md sm:block">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#A4A9AD]">SYS.SAAS</span>
          <span className="font-mono text-[9px] text-[#C8FF48]">RLS ON</span>
        </div>
        <div className="mt-2 flex items-end gap-1.5 h-8">
          <span className="h-3 w-3 rounded-sm bg-[#2A3036]" />
          <span className="h-5 w-3 rounded-sm bg-[#2A3036]" />
          <span className="h-4 w-3 rounded-sm bg-[#2A3036]" />
          <span className="h-7 w-3 rounded-sm bg-[#C8FF48]" />
          <span className="h-6 w-3 rounded-sm bg-[#2A3036]" />
        </div>
      </div>

      {/* Floating UI Panel 4: Mobile App Screen (Bottom Right) */}
      <div className="pointer-events-none absolute bottom-6 right-3 z-20 hidden w-36 rounded-xl border border-[#2D3238] bg-[#16191D]/90 p-3 shadow-2xl backdrop-blur-md sm:block">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#C8FF48]">APP.MOBILE</span>
          <span className="font-mono text-[9px] text-[#777B7B]">iOS/AND</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-full rounded bg-[#2A3036]" />
          <div className="h-2 w-2/3 rounded bg-[#C8FF48]/40" />
        </div>
      </div>

      {/* Coordinate Annotations */}
      <span className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-[#777B7B]">
        SYS.01 // PRODUCT ECOSYSTEM · X:04.2 Y:12.8
      </span>
    </div>
  );
}
