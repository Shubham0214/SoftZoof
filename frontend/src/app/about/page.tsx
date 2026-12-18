import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Users } from "lucide-react";
import { getSiteSettings, getSocialLinks } from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SoftZoof, a founder-led digital product and software development studio building reliable software from India for clients worldwide.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Founder-Led Accountability",
    description:
      "Every project has direct technical oversight from architecture through deployment—never handed off to junior-only teams.",
  },
  {
    title: "Honest Scope & Status",
    description:
      "We give realistic timelines, transparent weekly progress, and clear ownership of source code and infrastructure.",
  },
  {
    title: "Built for Longevity",
    description:
      "Normalized PostgreSQL schemas, strict TypeScript, and accessible UI ensure your software remains maintainable years after launch.",
  },
  {
    title: "Global Collaboration",
    description:
      "Based in India with asynchronous documentation and overlapping communication windows for clients across North America, Europe, and APAC.",
  },
];

export default async function AboutPage() {
  const [settings, socialLinks] = await Promise.all([
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      <Navbar theme="light" />
      <main className="flex-1">
        {/* Reference 2. About: Light 2-column split hero */}
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                  Studio Overview
                </span>
                <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
                  About SoftZoof<span className="text-[#777B7B]">.</span>
                </h1>
                <p className="mt-6 text-base leading-relaxed text-[#525658] sm:text-lg">
                  We&apos;re a founder-led team of builders, thinkers, and
                  problem-solvers focused on creating impactful digital
                  products. {settings.positioning}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild size="lg" variant="primary" className="rounded-full">
                    <Link href="/contact">
                      Start a Project <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full">
                    <Link href="/work">Explore Our Work</Link>
                  </Button>
                </div>
              </div>

              {/* Studio Architecture Showcase Card */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#272B30] bg-[#111315] p-8 text-[#F7F7F2] shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#272B30] pb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
                      SoftZoof Studio Model
                    </span>
                    <span className="font-mono text-xs text-[#777B7B]">
                      {settings.location}
                    </span>
                  </div>
                  <div className="mt-6 space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A1D20] text-[#C8FF48]">
                        <Layers className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-heading text-base font-bold">
                          Strategy, Design &amp; Engineering Unified
                        </h2>
                        <p className="mt-1 text-sm text-[#A4A9AD]">
                          No handoff loss between separate agencies—one cohesive
                          team owns the product end-to-end.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A1D20] text-[#C8FF48]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-heading text-base font-bold">
                          Production-First Standards
                        </h2>
                        <p className="mt-1 text-sm text-[#A4A9AD]">
                          Strict TypeScript, normalized PostgreSQL, Row Level
                          Security, and tested deployments.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A1D20] text-[#C8FF48]">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-heading text-base font-bold">
                          Built for Indian &amp; Global Teams
                        </h2>
                        <p className="mt-1 text-sm text-[#A4A9AD]">
                          Transparent INR &amp; USD engagement models with
                          weekly staging previews.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#EEEEEA] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                Core Principles
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[#17191A] sm:text-4xl">
                How we work on every engagement.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DFE1DB] bg-white p-7"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#111315]" />
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#17191A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525658]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
