import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import {
  getPublishedProjects,
  getPublishedServices,
  getServiceBySlug,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProjectCard } from "@/components/portfolio/project-card";
import { CtaSection } from "@/components/home/cta-section";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  const services = await getPublishedServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.short_description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, projects, settings, socialLinks] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedProjects(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  if (!service) notFound();

  const relevantWork = projects.slice(0, 2);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "SoftZoof",
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {/* Reference 4. Service Detail: Light header + 2-column hero with dark code/spec window */}
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#777B7B] hover:text-[#17191A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Services
            </Link>

            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h1 className="font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#525658] sm:text-lg">
                  {service.tagline}
                </p>
                <div className="mt-8">
                  <Button asChild size="lg" variant="primary" className="rounded-full">
                    <Link href={`/contact?type=${encodeURIComponent(service.title)}`}>
                      Get started
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right: Dark specification/architecture window */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#272B30] bg-[#111315] text-[#F7F7F2] shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#272B30] bg-[#1A1D20] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C8FF48]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#777B7B]">
                      <Terminal className="h-3 w-3 text-[#C8FF48]" />
                      {service.slug}.spec.ts
                    </span>
                  </div>
                  <div className="p-6 font-mono text-xs leading-relaxed text-[#C9CDD1] space-y-3">
                    <p className="text-[#C8FF48]">
                      {`// ${service.title} — Production Blueprint`}
                    </p>
                    <div>
                      <span className="text-[#777B7B]">stack: </span>
                      <span>[{service.technologies.map((t) => `"${t}"`).join(", ")}]</span>
                    </div>
                    <div>
                      <span className="text-[#777B7B]">deliverables:</span>
                      <ul className="mt-1 space-y-1 pl-4 text-[#A4A9AD]">
                        {service.deliverables.map((d) => (
                          <li key={d}>• {d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F7F2] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-10">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                    Overview
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#525658]">
                    {service.description}
                  </p>
                </div>

                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                    Our Approach
                  </h2>
                  <div className="mt-5 space-y-4">
                    {service.approach.map((step) => (
                      <div
                        key={step.step}
                        className="rounded-2xl border border-[#DFE1DB] bg-white p-6"
                      >
                        <span className="font-mono text-xs font-bold text-[#777B7B]">
                          STEP {step.step}
                        </span>
                        <h3 className="mt-1 font-heading text-lg font-bold text-[#17191A]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#525658]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                  <h2 className="font-heading text-xl font-bold text-[#17191A]">
                    Key Deliverables
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#525658]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111315]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                  <h2 className="font-heading text-xl font-bold text-[#17191A]">
                    Technologies
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#DFE1DB] bg-[#F7F7F2] px-3 py-1.5 font-mono text-xs text-[#17191A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {service.faqs.length > 0 && (
              <div className="mt-16 border-t border-[#DFE1DB] pt-16">
                <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-[#DFE1DB] bg-white p-6"
                    >
                      <h3 className="font-heading text-base font-bold text-[#17191A]">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525658]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {relevantWork.length > 0 && (
              <div className="mt-16 border-t border-[#DFE1DB] pt-16">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                    Relevant Work
                  </h2>
                  <Link
                    href="/work"
                    className="text-sm font-semibold text-[#17191A] hover:underline"
                  >
                    All Projects
                  </Link>
                </div>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {relevantWork.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
