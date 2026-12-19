"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import type { Project, ProjectStatus } from "@backend/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const STATUS_BADGE_MAP: Record<
  ProjectStatus,
  "success" | "info" | "warning" | "outline"
> = {
  Live: "success",
  "In Development": "info",
  Prototype: "warning",
  Draft: "outline",
  Archived: "outline",
};

const SCREEN_ASSET_MAP: Record<string, string> = {
  "dac-hirring": "/images/projects/dac-hirring-screen.png",
  "typing-master": "/images/projects/typing-master-screen.jpg",
};

const STANDALONE_SHOWCASE_MAP: Record<string, { src: string; kind: "mobile" | "laptop" }> = {
  lookbook: { src: "/images/projects/lookbook-real.jpg", kind: "mobile" },
  "hospital-management-system": {
    src: "/images/projects/hms-real.png",
    kind: "laptop",
  },
  restaurantos: {
    src: "/images/projects/restaurantos-real.png",
    kind: "laptop",
  },
};

export function FeaturedBusLane({ projects }: { projects: Project[] }) {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const spineRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (shouldReduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Draw the centered vertical bus line smoothly on scroll
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.8,
            },
          }
        );
      }

      // 2. Animate each project row (node, left laptop, right content)
      const rows = gsap.utils.toArray<HTMLElement>("[data-bus-row]");
      rows.forEach((row) => {
        const node = row.querySelector("[data-bus-node]");
        const laptop = row.querySelector("[data-bus-laptop]");
        const content = row.querySelector("[data-bus-content]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        if (node) {
          tl.fromTo(
            node,
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" },
            0
          );
        }

        if (laptop) {
          tl.fromTo(
            laptop,
            {
              x: -36,
              opacity: 0,
              rotateY: -10,
              transformPerspective: 1200,
            },
            {
              x: 0,
              opacity: 1,
              rotateY: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            0.05
          );

          // Subtle continuous scrub parallax on laptop as row scrolls past
          gsap.fromTo(
            laptop,
            { y: 14 },
            {
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (content) {
          tl.fromTo(
            content,
            { x: 36, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
            0.12
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <div ref={rootRef} className="relative mt-16">
      {/* Static subtle track behind animated Cobalt bus spine */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-4 top-8 w-0.5 bg-[#E2E5E9]/60 lg:left-1/2 lg:-translate-x-1/2"
      />
      {/* Animated Signal Cobalt Bus Spine */}
      <div
        ref={spineRef}
        aria-hidden="true"
        className="absolute bottom-8 left-4 top-8 w-0.5 bg-[#0052CC] lg:left-1/2 lg:-translate-x-1/2"
      />

      <div className="space-y-16 sm:space-y-24">
        {projects.slice(0, 5).map((project, idx) => {
          const standalone = STANDALONE_SHOWCASE_MAP[project.slug];
          const screenSrc =
            project.cover_image_url ||
            SCREEN_ASSET_MAP[project.slug] ||
            "/images/projects/restaurantos-screen.png";
          const techs = project.technologies ?? [];
          const isPlayStore = Boolean(
            project.live_url?.includes("play.google.com")
          );

          return (
            <article
              key={project.id}
              data-bus-row
              className="relative pl-12 lg:pl-0"
            >
              {/* Centered Bus Node Marker */}
              <div
                data-bus-node
                aria-hidden="true"
                className="absolute left-0 top-6 z-20 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#FFFFFF] bg-[#0052CC] font-mono text-[11px] font-bold text-white shadow-sm lg:left-1/2 lg:top-1/2 lg:h-11 lg:w-11 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:text-xs"
              >
                0{idx + 1}
              </div>

              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                {/* LEFT SIDE: Real Showcase Image (Mobile/Laptop) or Transparent Front MSI Laptop Template */}
                <div data-bus-laptop className="lg:col-span-6 lg:pr-6 will-change-transform">
                  {standalone ? (
                    standalone.kind === "mobile" ? (
                      <Link
                        href={`/work/${project.slug}`}
                        className="group relative mx-auto block aspect-[9/14] w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#E2E5E9] bg-white shadow-xl"
                      >
                        <Image
                          src={standalone.src}
                          alt={`${project.title} mobile app showcase`}
                          fill
                          sizes="(max-width: 1024px) 85vw, 340px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                    ) : (
                      <Link
                        href={`/work/${project.slug}`}
                        className="group relative mx-auto block aspect-[1353/949] w-full max-w-[540px]"
                      >
                        <Image
                          src={standalone.src}
                          alt={`${project.title} laptop showcase`}
                          fill
                          sizes="(max-width: 1024px) 92vw, 540px"
                          className="object-contain drop-shadow-[0_18px_28px_rgba(17,24,39,0.14)] transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                    )
                  ) : (
                    <Link
                      href={`/work/${project.slug}`}
                      className="group relative mx-auto block aspect-[1353/949] w-full max-w-[540px]"
                    >
                      <div
                        className="absolute overflow-hidden bg-[#F8FAFC]"
                        style={{
                          left: "14.5%",
                          top: "5.3%",
                          width: "71%",
                          height: "58%",
                        }}
                      >
                        <Image
                          src={screenSrc}
                          alt={`${project.title} screen preview`}
                          fill
                          sizes="(max-width: 1024px) 75vw, 400px"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <Image
                        src="/images/msi-front-template.png"
                        alt={`${project.title} laptop frame`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 540px"
                        className="relative z-10 object-contain drop-shadow-[0_18px_28px_rgba(17,24,39,0.14)]"
                      />
                    </Link>
                  )}
                </div>

                {/* RIGHT SIDE: Related Project Content */}
                <div data-bus-content className="lg:col-span-6 lg:pl-6 will-change-transform">
                  <div className="space-y-4 rounded-3xl border border-[#E2E5E9] bg-[#F4F5F7]/75 p-6 transition-all duration-300 hover:border-[#0052CC]/35 hover:bg-[#F4F5F7] sm:p-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge variant={STATUS_BADGE_MAP[project.status]}>
                        {project.status}
                      </Badge>
                      <Badge variant="light">{project.project_type}</Badge>
                      <span className="font-mono text-xs text-[#4B5563]">
                        {project.industry}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-2xl font-bold text-[#111827] sm:text-3xl">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-[#0052CC]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                        {project.short_description}
                      </p>
                    </div>

                    {project.features.length > 0 && (
                      <ul className="space-y-1.5 border-t border-[#E2E5E9] pt-4">
                        {project.features.slice(0, 3).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs text-[#111827] sm:text-sm"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    )}

                    {techs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {techs.slice(0, 5).map((tech) => (
                          <span
                            key={tech.id}
                            className="rounded-md border border-[#E2E5E9] bg-white px-2.5 py-1 font-mono text-[11px] text-[#111827]"
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Button asChild size="sm" variant="primary" className="rounded-full px-5">
                        <Link href={`/work/${project.slug}`}>
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                      {project.live_url && (
                        <Button asChild size="sm" variant="outline" className="rounded-full px-5">
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {isPlayStore ? "Google Play" : "Live Demo"}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
