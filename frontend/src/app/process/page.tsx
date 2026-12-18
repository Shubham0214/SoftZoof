import type { Metadata } from "next";
import { getSiteSettings, getSocialLinks } from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Development Process",
  description:
    "How SoftZoof takes software products from initial discovery and UX architecture to tested production launch.",
  alternates: { canonical: "/process" },
};

const WORKFLOW_PHASES = [
  {
    phase: "01",
    shortTitle: "Discover",
    title: "Discovery & Technical Scoping",
    summary:
      "We clarify business goals, user roles, edge cases, and non-negotiable constraints before writing production code.",
    artifacts: ["Product brief & scope matrix", "Risk & integration audit", "Milestone schedule"],
  },
  {
    phase: "02",
    shortTitle: "Design",
    title: "UX Flows, Wireframes & Design System",
    summary:
      "Information architecture, responsive wireframes, and accessible UI tokens ensure every screen serves a clear user action.",
    artifacts: ["User flow diagrams", "Interactive Figma prototype", "Component & typography tokens"],
  },
  {
    phase: "03",
    shortTitle: "Develop",
    title: "Database Modeling & Core Engineering",
    summary:
      "We build normalized PostgreSQL schemas with Row Level Security alongside strict TypeScript APIs and modular React UI.",
    artifacts: ["Versioned SQL migrations", "Zod-validated APIs", "Weekly staging previews"],
  },
  {
    phase: "04",
    shortTitle: "Verify",
    title: "Testing, Accessibility & Security Hardening",
    summary:
      "Automated unit and integration checks, keyboard navigation audits, rate limiting, and Core Web Vitals optimization.",
    artifacts: ["Unit & E2E test suites", "Security & RLS verification", "Lighthouse performance check"],
  },
  {
    phase: "05",
    shortTitle: "Launch",
    title: "Production Launch & Handoff",
    summary:
      "Clean Vercel/cloud deployment, environment documentation, admin training, and optional ongoing engineering support.",
    artifacts: ["Production deployment", "Repository & schema docs", "Post-launch monitoring"],
  },
];

export default async function ProcessPage() {
  const [settings, socialLinks] = await Promise.all([
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      {/* Reference 9. Our Process: Light header + horizontal connected lime step timeline */}
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
              Development Workflow
            </span>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
              Our Process<span className="text-[#777B7B]">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525658] sm:text-lg">
              A simple, focused workflow to turn ideas into production impact—with
              weekly staging previews and zero black boxes.
            </p>

            {/* Horizontal Connected Lime Timeline */}
            <div className="relative mt-14">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[#DFE1DB] md:block"
              />
              <div className="grid gap-6 md:grid-cols-5">
                {WORKFLOW_PHASES.map((item) => (
                  <div key={item.phase} className="relative flex flex-col items-start md:items-center md:text-center">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#F7F7F2] bg-[#C8FF48] font-mono text-sm font-bold text-[#111315] shadow-sm">
                      {item.phase}
                    </div>
                    <h2 className="mt-4 font-heading text-lg font-bold text-[#17191A]">
                      {item.shortTitle}
                    </h2>
                    <p className="mt-1 text-xs text-[#777B7B]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F7F2] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            {WORKFLOW_PHASES.map((item) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-[#DFE1DB] bg-white p-8 sm:p-10"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-2xl">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#777B7B]">
                      Phase {item.phase}
                    </span>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-[#17191A]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#525658] sm:text-base">
                      {item.summary}
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-[#EEEEEA] bg-[#F7F7F2] p-4 md:w-64">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#777B7B]">
                      Key Outputs
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-[#17191A]">
                      {item.artifacts.map((art) => (
                        <li key={art}>• {art}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
