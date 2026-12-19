"use client";

import * as React from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";
import {
  Bot,
  Box,
  Database,
  Layers,
  PenTool,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

interface TechItem {
  name: string;
  mark: React.ReactNode;
}

interface TechBucket {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: TechItem[];
}

function MonoBadge({ text, bg, fg = "#FFFFFF" }: { text: string; bg: string; fg?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" fill={bg} />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill={fg}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="monospace"
      >
        {text}
      </text>
    </svg>
  );
}

const TECH_BUCKETS: TechBucket[] = [
  {
    title: "Frontend Development",
    subtitle: "Languages & UI frameworks",
    icon: Layers,
    items: [
      {
        name: "HTML5",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#EA580C" />
            <path d="M16 7.5H8.5L9 11H15.5L15 16L12 17L9 16L8.8 14" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "CSS3",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#2563EB" />
            <path d="M8.5 7.5H15.5L15 11.5H9.5M15 11.5L14.5 16L12 17L9.5 16" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      { name: "JavaScript", mark: <MonoBadge text="JS" bg="#FACC15" fg="#111827" /> },
      { name: "TypeScript", mark: <MonoBadge text="TS" bg="#0052CC" /> },
      {
        name: "React",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="2" fill="#0052CC" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0052CC" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0052CC" strokeWidth="1.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0052CC" strokeWidth="1.5" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "Next.js",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="10" fill="#111827" />
            <path d="M8.5 16V8L16.5 18.2M15.5 8V13" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "Tailwind CSS",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 6C9.3 6 7.7 7.3 7 10c1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" fill="#0EA5E9" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Server languages & APIs",
    icon: Server,
    items: [
      {
        name: "Python",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 3C8.5 3 8.5 5 8.5 5V7.5H12.5V8.5H6.5C6.5 8.5 4 8.2 4 12C4 15.8 6.2 15.5 6.2 15.5H8V13.2C8 13.2 7.9 11 10.2 11H13.8C13.8 11 15.5 11 15.5 9V5.5C15.5 5.5 15.8 3 12 3Z" fill="#2563EB" />
            <path d="M12 21C15.5 21 15.5 19 15.5 19V16.5H11.5V15.5H17.5C17.5 15.5 20 15.8 20 12C20 8.2 17.8 8.5 17.8 8.5H16V10.8C16 10.8 16.1 13 13.8 13H10.2C10.2 13 8.5 13 8.5 15V18.5C8.5 18.5 8.2 21 12 21Z" fill="#FACC15" />
          </svg>
        ),
      },
      { name: "Django", mark: <MonoBadge text="DJ" bg="#064E3B" /> },
      {
        name: "FastAPI",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="9.5" fill="#0D9488" />
            <path d="M13 6L8 13H12L11 18L16 11H12L13 6Z" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        name: "Node.js",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 2.5L20.5 7.3V16.7L12 21.5L3.5 16.7V7.3L12 2.5Z" fill="#16A34A" />
          </svg>
        ),
      },
      { name: "Express.js", mark: <MonoBadge text="EX" bg="#111827" /> },
      {
        name: "NestJS",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 3C7 3 4 7 4 12C4 17 8 21 13 21C17 21 20 18 20 14C20 10.5 17.5 8 14 8C11.5 8 9.5 10 9.5 12.5" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Mobile Development",
    subtitle: "iOS & Android stacks",
    icon: Smartphone,
    items: [
      {
        name: "Flutter",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M13.5 3L4.5 12L7.5 15L19.5 3H13.5Z" fill="#38BDF8" />
            <path d="M13.5 11.5L9 16L13.5 20.5H19.5L15 16L19.5 11.5H13.5Z" fill="#0284C7" />
          </svg>
        ),
      },
      {
        name: "React Native",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="2" fill="#0284C7" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#0284C7" strokeWidth="1.4" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#0284C7" strokeWidth="1.4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#0284C7" strokeWidth="1.4" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "Kotlin",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M3 3H21L12 12L21 21H3V3Z" fill="#7C3AED" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Database & Cloud",
    subtitle: "Storage, cache & auth",
    icon: Database,
    items: [
      {
        name: "PostgreSQL",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="11" r="7.5" fill="#1D4ED8" />
            <path d="M9 10C9 8.5 10.5 7.5 12 7.5C13.5 7.5 15 8.5 15 10V17.5C15 19 13.5 19.5 12.5 18.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: "Supabase",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M13.2 21.2C12.6 22 11.4 21.5 11.4 20.5V13.5H5.2C4.1 13.5 3.5 12.2 4.2 11.3L10.8 2.8C11.4 2 12.6 2.5 12.6 3.5V10.5H18.8C19.9 10.5 20.5 11.8 19.8 12.7L13.2 21.2Z" fill="#10B981" />
          </svg>
        ),
      },
      { name: "MySQL", mark: <MonoBadge text="MY" bg="#0369A1" /> },
      {
        name: "MongoDB",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 2.5C12 2.5 17 7.5 17 13C17 17 14.5 19.8 12 21.5C9.5 19.8 7 17 7 13C7 7.5 12 2.5 12 2.5Z" fill="#16A34A" />
          </svg>
        ),
      },
      {
        name: "Redis",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M3 10L12 6L21 10L12 14L3 10Z" fill="#DC2626" />
            <path d="M3 14L12 18L21 14" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "AI & Automation",
    subtitle: "Models, agents & workflows",
    icon: Bot,
    items: [
      { name: "Machine Learning", mark: <MonoBadge text="ML" bg="#0052CC" /> },
      { name: "Deep Learning", mark: <MonoBadge text="DL" bg="#1D4ED8" /> },
      { name: "Generative AI", mark: <MonoBadge text="AI" bg="#003D99" /> },
      { name: "LLM Integration", mark: <MonoBadge text="LM" bg="#2563EB" /> },
      { name: "AI Agents", mark: <MonoBadge text="AG" bg="#111827" /> },
    ],
  },
  {
    title: "UI/UX Design",
    subtitle: "Design & prototyping tools",
    icon: PenTool,
    items: [
      {
        name: "Figma",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <rect x="6" y="2.5" width="6" height="6" rx="3" fill="#F24E1E" />
            <rect x="12" y="2.5" width="6" height="6" rx="3" fill="#FF7262" />
            <rect x="6" y="8.5" width="6" height="6" rx="3" fill="#A259FF" />
            <circle cx="15" cy="11.5" r="3" fill="#1ABCFE" />
            <path d="M6 17.5C6 15.8 7.3 14.5 9 14.5H12V17.5C12 19.2 10.7 20.5 9 20.5C7.3 20.5 6 19.2 6 17.5Z" fill="#0ACF83" />
          </svg>
        ),
      },
      { name: "Wireframing", mark: <MonoBadge text="WF" bg="#4B5563" /> },
      { name: "Prototyping", mark: <MonoBadge text="PT" bg="#0052CC" /> },
      { name: "Design Systems", mark: <MonoBadge text="DS" bg="#111827" /> },
    ],
  },
  {
    title: "DevOps & Deployment",
    subtitle: "Cloud & release tooling",
    icon: Box,
    items: [
      { name: "AWS", mark: <MonoBadge text="AW" bg="#F59E0B" fg="#111827" /> },
      {
        name: "Docker",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <rect x="5" y="9" width="3" height="3" fill="#0284C7" />
            <rect x="9" y="9" width="3" height="3" fill="#0284C7" />
            <rect x="13" y="9" width="3" height="3" fill="#0284C7" />
            <path d="M3 13.5H20C20 17.5 16.5 19.5 11.5 19.5C6.5 19.5 3 17 3 13.5Z" fill="#0284C7" />
          </svg>
        ),
      },
      {
        name: "Git",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F97316" />
          </svg>
        ),
      },
      { name: "GitHub", mark: <MonoBadge text="GH" bg="#111827" /> },
      {
        name: "Vercel",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <path d="M12 4L21 19.5H3L12 4Z" fill="#111827" />
          </svg>
        ),
      },
      { name: "CI/CD", mark: <MonoBadge text="CI" bg="#0052CC" /> },
    ],
  },
  {
    title: "Testing & Security",
    subtitle: "QA, APIs & data protection",
    icon: ShieldCheck,
    items: [
      {
        name: "Postman",
        mark: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
            <path d="M8.5 14.5L15.5 8.5L13 15.5L8.5 14.5Z" fill="#FFFFFF" />
          </svg>
        ),
      },
      { name: "Selenium", mark: <MonoBadge text="SE" bg="#16A34A" /> },
      { name: "Jest", mark: <MonoBadge text="JT" bg="#991B1B" /> },
      { name: "Pytest", mark: <MonoBadge text="PY" bg="#0284C7" /> },
      { name: "Vitest & RLS", mark: <MonoBadge text="RL" bg="#0052CC" /> },
    ],
  },
];

export function TechnologyStackGrid() {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (shouldReduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-bucket-item]");
      items.forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -5 : 5,
          x: idx % 3 === 0 ? 3 : -3,
          rotation: idx % 2 === 0 ? 1.5 : -1.5,
          duration: 2.2 + (idx % 4) * 0.45,
          delay: (idx % 6) * 0.12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <div
      ref={rootRef}
      className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {TECH_BUCKETS.map((bucket, idx) => {
        const Icon = bucket.icon;
        return (
          <section
            key={bucket.title}
            aria-label={bucket.title}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E5E9] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0052CC]/60 hover:shadow-lg"
          >
            {/* Bucket Top Rim / Header */}
            <div className="border-b border-[#E2E5E9] bg-[#F4F5F7]/70 px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF2FF] text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#111827]">
                      {bucket.title}
                    </h3>
                    <p className="text-[11px] text-[#4B5563]">{bucket.subtitle}</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#4B5563]">
                  0{idx + 1}
                </span>
              </div>
            </div>

            {/* Bucket Inner Pool with Floating Logos + Floating Names */}
            <div className="relative flex flex-1 flex-wrap content-start items-center gap-2.5 bg-[radial-gradient(circle_at_50%_60%,rgba(235,242,255,0.65)_0%,#FFFFFF_75%)] p-5">
              {bucket.items.map((tech) => (
                <div
                  key={tech.name}
                  data-bucket-item
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E5E9] bg-white px-3 py-1.5 shadow-xs transition-colors hover:border-[#0052CC] hover:bg-[#EBF2FF] will-change-transform"
                >
                  {tech.mark}
                  <span className="text-xs font-medium text-[#111827]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
