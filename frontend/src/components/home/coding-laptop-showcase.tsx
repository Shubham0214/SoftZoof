"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export function CodingLaptopShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const stage3DRef = React.useRef<HTMLDivElement>(null);
  const tiltRef = React.useRef<HTMLDivElement>(null);

  const tiltXTo = React.useRef<gsap.QuickToFunc | null>(null);
  const tiltYTo = React.useRef<gsap.QuickToFunc | null>(null);

  React.useEffect(() => {
    if (
      shouldReduceMotion ||
      !containerRef.current ||
      !stage3DRef.current ||
      !tiltRef.current
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const heroSection = document.getElementById("hero-section");

      // Smooth 3D entrance
      gsap.fromTo(
        tiltRef.current,
        {
          opacity: 0,
          y: 24,
          scale: 0.94,
          transformPerspective: 1400,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
        }
      );

      // Pinned 3D X -> Y -> Z scroll rotation, then unpin to show next section
      if (heroSection) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: "top 64px",
            end: "+=1300",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.to(stage3DRef.current, {
          rotateX: 16,
          scale: 1.07,
          x: 8,
          transformPerspective: 1400,
          duration: 1,
          ease: "power1.inOut",
        })
          .to(stage3DRef.current, {
            rotateX: -6,
            rotateY: 22,
            x: 28,
            scale: 1.12,
            duration: 1,
            ease: "power1.inOut",
          })
          .to(stage3DRef.current, {
            rotateY: -12,
            rotateZ: 8,
            x: 12,
            scale: 1.04,
            duration: 1,
            ease: "power1.inOut",
          })
          .to(stage3DRef.current, {
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
          });
      }

      // Pointer-responsive 3D tilt
      tiltXTo.current = gsap.quickTo(tiltRef.current, "rotateX", {
        duration: 0.5,
        ease: "power3.out",
      });
      tiltYTo.current = gsap.quickTo(tiltRef.current, "rotateY", {
        duration: 0.5,
        ease: "power3.out",
      });
    });

    return () => {
      mm.revert();
    };
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !tiltXTo.current || !tiltYTo.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltYTo.current(px * 10);
    tiltXTo.current(-py * 7);
  };

  const handleMouseLeave = () => {
    if (!tiltXTo.current || !tiltYTo.current) return;
    tiltXTo.current(0);
    tiltYTo.current(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[600px] py-2"
      style={{ perspective: "1400px" }}
    >
      <div
        ref={stage3DRef}
        className="will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={tiltRef}
          className="relative will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="relative aspect-[1353/949] w-full">
            {/* Screen Content Inside the Transparent Laptop Display */}
            <div
              className="absolute flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#EBF2FF] to-[#FFFFFF] px-4 text-center"
              style={{
                left: "14.5%",
                top: "5.3%",
                width: "71%",
                height: "58%",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E2E5E9_1px,transparent_1px),linear-gradient(to_bottom,#E2E5E9_1px,transparent_1px)] bg-[size:32px_32px] opacity-55"
              />
              <div className="relative z-10 flex flex-col items-center">
                <Image
                  src="/images/softzoof-logo.png"
                  alt="SoftZoof"
                  width={220}
                  height={45}
                  priority
                  className="h-7 w-auto object-contain sm:h-10"
                />
                <p className="mt-2 font-sans text-xs font-medium tracking-wide text-[#0052CC] sm:text-sm">
                  always for you
                </p>
              </div>
            </div>

            {/* Transparent Front Laptop Chassis Frame */}
            <Image
              src="/images/msi-front-template.png"
              alt="SoftZoof MSI Laptop — Always for You"
              fill
              priority
              sizes="(max-width: 1024px) 95vw, 600px"
              className="relative z-10 object-contain drop-shadow-[0_24px_36px_rgba(17,24,39,0.16)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
