"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const PHASES = [
  {
    step: "01",
    title: "Discover",
    summary: "Understand business objectives, audience and requirements.",
    deliverables: [
      "Stakeholder discovery call & workflow mapping",
      "Technical feasibility & risk assessment",
      "Clear project scope & priority matrix",
    ],
    duration: "Week 1",
  },
  {
    step: "02",
    title: "Define",
    summary: "Plan scope, features, architecture and milestones.",
    deliverables: [
      "Normalized PostgreSQL & API specification",
      "Milestone-based delivery roadmap",
      "Fixed or sprint-based budget alignment",
    ],
    duration: "Week 1–2",
  },
  {
    step: "03",
    title: "Design",
    summary: "Create intuitive user experiences and visual systems.",
    deliverables: [
      "Interactive wireframes & user journeys",
      "Design system tokens, typography & states",
      "Responsive desktop & mobile UI prototypes",
    ],
    duration: "Week 2–3",
  },
  {
    step: "04",
    title: "Develop",
    summary: "Build secure, scalable and maintainable software.",
    deliverables: [
      "Strict TypeScript & modular Next.js / React Native",
      "Row Level Security (RLS) & Zod-validated APIs",
      "Weekly staging deployments for live review",
    ],
    duration: "Weeks 3–8+",
  },
  {
    step: "05",
    title: "Validate",
    summary: "Test usability, performance, functionality and security.",
    deliverables: [
      "Unit, integration & end-to-end verification",
      "Cross-browser & mobile responsiveness QA",
      "Core Web Vitals & security header audits",
    ],
    duration: "Pre-Launch",
  },
  {
    step: "06",
    title: "Deliver",
    summary: "Launch, monitor and support the product.",
    deliverables: [
      "Zero-downtime production deployment",
      "Full source code, migrations & documentation",
      "Post-launch monitoring & iteration support",
    ],
    duration: "Launch & Beyond",
  },
];

export function InteractiveProcessTimeline() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = PHASES[activeIndex] ?? PHASES[0]!;

  return (
    <div className="mt-12 space-y-8">
      {/* Interactive Step Selector Bar */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[#E2E5E9] lg:block"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PHASES.map((phase, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={phase.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer lg:items-center lg:text-center",
                  active
                    ? "border-[#0052CC] bg-[#111827] text-white shadow-md"
                    : "border-[#E2E5E9] bg-white text-[#111827] hover:border-[#0052CC]/40"
                )}
              >
                <span
                  className={cn(
                    "relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors",
                    active
                      ? "bg-[#0052CC] text-white"
                      : "bg-[#F4F5F7] text-[#111827] group-hover:bg-[#EBF2FF] group-hover:text-[#0052CC]"
                  )}
                >
                  {phase.step}
                </span>
                <span className="mt-3 font-heading text-base font-bold">
                  {phase.title}
                </span>
                <span
                  className={cn(
                    "mt-1 font-mono text-[10px] uppercase tracking-wider",
                    active ? "text-[#93C5FD]" : "text-[#4B5563]"
                  )}
                >
                  {phase.duration}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Phase Detail Panel */}
      <div className="grid gap-8 rounded-2xl border border-[#E2E5E9] bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
            PHASE {current.step} · {current.duration}
          </span>
          <h3 className="mt-2 font-heading text-2xl font-bold text-[#111827] sm:text-3xl">
            {current.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            {current.summary}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E5E9] bg-[#F4F5F7] p-6 lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#4B5563]">
            Key Deliverables
          </p>
          <ul className="mt-4 space-y-3">
            {current.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#111827]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
