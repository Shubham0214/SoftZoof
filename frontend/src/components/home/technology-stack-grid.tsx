import * as React from "react";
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
import { Reveal } from "@/components/motion/reveal";

interface TechItem {
  name: string;
  badge: string;
}

interface TechCategoryCard {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: TechItem[];
}

const TECH_CATEGORIES: TechCategoryCard[] = [
  {
    title: "Frontend Development",
    subtitle: "Responsive, accessible, SEO-ready web interfaces.",
    icon: Layers,
    items: [
      { name: "HTML5", badge: "H5" },
      { name: "CSS3", badge: "C3" },
      { name: "JavaScript", badge: "JS" },
      { name: "TypeScript", badge: "TS" },
      { name: "React", badge: "⚛" },
      { name: "Next.js", badge: "N" },
      { name: "Tailwind CSS", badge: "TW" },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "High-throughput APIs and clean service architecture.",
    icon: Server,
    items: [
      { name: "Python", badge: "PY" },
      { name: "Django", badge: "DJ" },
      { name: "FastAPI", badge: "FA" },
      { name: "Node.js", badge: "NJ" },
      { name: "Express.js", badge: "EX" },
      { name: "NestJS", badge: "NS" },
    ],
  },
  {
    title: "Mobile Development",
    subtitle: "Cross-platform and native iOS & Android apps.",
    icon: Smartphone,
    items: [
      { name: "Flutter", badge: "FL" },
      { name: "React Native", badge: "RN" },
      { name: "Kotlin", badge: "KT" },
    ],
  },
  {
    title: "Database & Cloud",
    subtitle: "Normalized storage, caching, and row-level isolation.",
    icon: Database,
    items: [
      { name: "PostgreSQL", badge: "PG" },
      { name: "Supabase", badge: "SB" },
      { name: "MySQL", badge: "MY" },
      { name: "MongoDB", badge: "MG" },
      { name: "Redis", badge: "RD" },
    ],
  },
  {
    title: "AI & Automation",
    subtitle: "Practical LLM pipelines and intelligent workflows.",
    icon: Bot,
    items: [
      { name: "Machine Learning", badge: "ML" },
      { name: "Deep Learning", badge: "DL" },
      { name: "Generative AI", badge: "AI" },
      { name: "LLM Integration", badge: "LM" },
      { name: "AI Agents", badge: "AG" },
    ],
  },
  {
    title: "UI/UX Design",
    subtitle: "Clarity-first product systems and prototypes.",
    icon: PenTool,
    items: [
      { name: "Figma", badge: "FG" },
      { name: "Wireframing", badge: "WF" },
      { name: "Prototyping", badge: "PT" },
      { name: "Design Systems", badge: "DS" },
    ],
  },
  {
    title: "DevOps & Deployment",
    subtitle: "Reproducible builds, containers, and edge hosting.",
    icon: Box,
    items: [
      { name: "AWS", badge: "AW" },
      { name: "Docker", badge: "DK" },
      { name: "Git", badge: "GT" },
      { name: "GitHub", badge: "GH" },
      { name: "Vercel", badge: "▲" },
      { name: "CI/CD", badge: "CI" },
    ],
  },
  {
    title: "Testing & Security",
    subtitle: "Automated verification, API QA, and access guards.",
    icon: ShieldCheck,
    items: [
      { name: "Postman", badge: "PM" },
      { name: "Selenium", badge: "SE" },
      { name: "Jest", badge: "JT" },
      { name: "Pytest", badge: "PY" },
      { name: "Vitest & RLS", badge: "RL" },
    ],
  },
];

export function TechnologyStackGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {TECH_CATEGORIES.map((category, idx) => {
        const Icon = category.icon;
        return (
          <Reveal key={category.title} delay={idx * 0.04}>
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E5E9] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0052CC]/60 hover:shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF2FF] text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#4B5563]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-[#111827]">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  {category.subtitle}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E5E9] pt-4">
                {category.items.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E5E9] bg-[#F4F5F7] px-2.5 py-1 text-xs font-medium text-[#111827] transition-colors group-hover:border-[#0052CC]/25"
                  >
                    <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded bg-white px-1 font-mono text-[9px] font-bold text-[#0052CC]">
                      {tech.badge}
                    </span>
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
