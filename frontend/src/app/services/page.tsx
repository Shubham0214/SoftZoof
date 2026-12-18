import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
  PenTool,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  getPublishedServices,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Mobile App Development, SaaS Development, UI/UX Design, Backend & Cloud, and AI & Automation services by SoftZoof.",
  alternates: { canonical: "/services" },
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Layers,
  PenTool,
  Server,
  Sparkles,
  Code2,
};

export default async function ServicesPage() {
  const [settings, socialLinks, services] = await Promise.all([
    getSiteSettings(),
    getSocialLinks(),
    getPublishedServices(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#111315]">
      {/* Reference 3. Services: Dark header & dark hero + dark card grid */}
      <Navbar theme="dark" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#111315] py-20 text-[#F7F7F2] sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(200,255,72,0.12)_0%,transparent_70%)] blur-2xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
              Capabilities
            </span>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight sm:text-6xl">
              Our Services<span className="text-[#C8FF48]">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A4A9AD] sm:text-lg">
              From strategy to scalable products, we offer end-to-end digital
              engineering, design, and AI automation solutions.
            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = SERVICE_ICONS[service.icon_name] ?? Code2;
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#272B30] bg-[#1A1D20] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF48]/50"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#272B30] bg-[#111315] text-[#C8FF48]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-6 font-heading text-2xl font-bold text-[#F7F7F2]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A4A9AD]">
                        {service.short_description}
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-[#272B30] pt-5">
                        {service.deliverables.slice(0, 3).map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2 text-xs text-[#C9CDD1]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF48]" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#272B30] pt-4 text-sm font-semibold text-[#C8FF48]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
