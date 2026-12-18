"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const About3DCanvas = dynamic(() => import("./about-3d-canvas"), {
  ssr: false,
  loading: () => <AboutStaticFallback />,
});

function AboutStaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-44 w-44 rounded-3xl border border-[#DFE1DB] bg-[#111315] p-6">
        <div className="h-12 w-12 rounded-xl bg-[#C8FF48]" />
        <div className="mt-4 h-16 w-full rounded-xl border border-[#272B30] bg-[#1A1D20]" />
      </div>
    </div>
  );
}

export function About3DComposition() {
  const shouldReduceMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setCanRender3D(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative mx-auto h-[320px] w-full max-w-[460px] sm:h-[360px]">
      {canRender3D && !shouldReduceMotion ? (
        <About3DCanvas />
      ) : (
        <AboutStaticFallback />
      )}
    </div>
  );
}
