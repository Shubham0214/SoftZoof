import type { Metadata } from "next";
import {
  getPublishedProjects,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore SoftZoof's software engineering and product design portfolio across web applications, mobile apps, SaaS, and enterprise software.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const [projects, settings, socialLinks] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      {/* Reference 5. Work / Portfolio: Light editorial header + filterable grid */}
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="bg-[#FFFFFF] pb-8 pt-16 sm:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#4B5563]">
              Portfolio
            </span>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#111827] sm:text-6xl">
              Our Work<span className="text-[#4B5563]">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              A selection of products we&apos;ve designed, architected, and
              engineered across web, mobile, SaaS, and enterprise operations.
            </p>
          </div>
        </section>

        <section className="bg-[#FFFFFF] pb-20 pt-4 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PortfolioGrid projects={projects} />
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
