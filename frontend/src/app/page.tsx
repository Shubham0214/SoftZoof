import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  PenTool,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import {
  getActiveTeamMembers,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
  getSiteSettings,
  getSocialLinks,
  getTechnologies,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroTextReveal, Reveal } from "@/components/motion/reveal";
import { CodingLaptopShowcase } from "@/components/home/coding-laptop-showcase";
import { AboutCodeShowcase } from "@/components/home/about-code-showcase";
import { InteractiveProcessTimeline } from "@/components/home/interactive-timeline";
import { ProjectConsultant } from "@/components/home/project-consultant";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { FeaturedBusLane } from "@/components/portfolio/featured-bus-lane";
import { CtaSection } from "@/components/home/cta-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Layers,
  PenTool,
  Server,
  Sparkles,
  Code2,
};

const EXPERTISE_GROUPS = [
  {
    title: "Frontend",
    icon: Layers,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "NestJS", "REST APIs"],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    items: ["Flutter", "React Native"],
  },
  {
    title: "Database & Cloud",
    icon: Database,
    items: ["PostgreSQL", "Supabase", "Firebase"],
  },
  {
    title: "Tools & Engineering",
    icon: Wrench,
    items: ["Git", "GitHub", "Docker", "CI/CD"],
  },
];

const TICKER_ITEMS = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "FLUTTER",
  "SUPABASE",
  "POSTGRESQL",
  "FIREBASE",
  "CLOUD",
];

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-12",
];

export default async function HomePage() {
  const [settings, socialLinks, technologies, projects, services, team, testimonials] =
    await Promise.all([
      getSiteSettings(),
      getSocialLinks(),
      getTechnologies(),
      getPublishedProjects({ featuredOnly: true }),
      getPublishedServices(),
      getActiveTeamMembers(),
      getPublishedTestimonials(),
    ]);

  const tickerLabels =
    technologies.length > 0
      ? Array.from(
          new Set([...TICKER_ITEMS, ...technologies.map((t) => t.name.toUpperCase())])
        ).slice(0, 12)
      : TICKER_ITEMS;

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      {/* 01. Navigation Bar (Crisp Paper #FFFFFF) */}
      <Navbar theme="light" />

      <main className="flex-1">
        {/* 02. Hero Section — Swiss Light Minimalist (#FFFFFF + #0052CC + #EBF2FF) */}
        <section
          id="hero-section"
          className="relative overflow-hidden border-b border-[#E2E5E9] bg-[#FFFFFF] pb-16 pt-12 text-[#111827] sm:pb-24 sm:pt-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E2E5E9_1px,transparent_1px),linear-gradient(to_bottom,#E2E5E9_1px,transparent_1px)] bg-[size:64px_64px] opacity-40"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <HeroTextReveal>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#0052CC]/20 bg-[#EBF2FF] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0052CC]">
                    INDEPENDENT DIGITAL PRODUCT STUDIO
                  </span>
                </HeroTextReveal>

                <HeroTextReveal delay={0.08}>
                  <h1 className="mt-7 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-[#111827] sm:text-6xl xl:text-[64px]">
                    We turn <span className="text-[#0052CC]">ideas</span> into
                    <span className="block text-[#111827]">
                      digital experiences.
                    </span>
                  </h1>
                </HeroTextReveal>

                <HeroTextReveal delay={0.16}>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                    We design and engineer websites, mobile applications, SaaS
                    platforms and intelligent digital solutions that move
                    businesses forward.
                  </p>
                </HeroTextReveal>

                <HeroTextReveal delay={0.24}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Button
                      asChild
                      size="lg"
                      variant="primary"
                      className="rounded-full px-7"
                    >
                      <Link href="/contact">
                        Start a Project
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full px-7"
                    >
                      <Link href="/work">Explore Our Work</Link>
                    </Button>
                  </div>
                </HeroTextReveal>

                <HeroTextReveal delay={0.3}>
                  <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#4B5563]">
                    DESIGN · ENGINEERING · INNOVATION
                  </p>
                </HeroTextReveal>
              </div>

              <div className="lg:col-span-6">
                <CodingLaptopShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* 03. Technology Stack (Swiss Gray #F4F5F7 + Crisp Paper cards) */}
        <section className="border-b border-[#E2E5E9] bg-[#F4F5F7] py-16 sm:py-24">
          <div className="overflow-hidden border-y border-[#E2E5E9] bg-[#FFFFFF] py-3.5">
            <div className="animate-marquee flex items-center gap-10">
              {[...tickerLabels, ...tickerLabels].map((label, idx) => (
                <div
                  key={`${label}-${idx}`}
                  className="flex shrink-0 items-center gap-3 text-[#111827]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0052CC]" />
                  <span className="font-mono text-xs font-medium tracking-widest uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                03 · TECHNOLOGY STACK
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                The technology behind better products.
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {EXPERTISE_GROUPS.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.title} delay={idx * 0.05}>
                    <div className="flex h-full flex-col rounded-2xl border border-[#E2E5E9] bg-white p-6">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF2FF] text-[#0052CC]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-heading text-base font-bold text-[#111827]">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 font-mono text-xs text-[#4B5563]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0052CC]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04. Featured Projects (Crisp Paper #FFFFFF) */}
        <section className="border-b border-[#E2E5E9] bg-[#FFFFFF] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                    04 · FEATURED PROJECTS
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                    Ideas built into real products.
                  </h2>
                  <p className="mt-3 max-w-xl text-base text-[#4B5563]">
                    A selection of digital products, platforms and engineering
                    solutions we&apos;ve worked on.
                  </p>
                </div>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/work">
                    View All Work
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <FeaturedBusLane projects={projects} />
          </div>
        </section>

        {/* 05. Our Services — Interactive Bento Grid (Swiss Gray #F4F5F7) */}
        <section className="border-b border-[#E2E5E9] bg-[#F4F5F7] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                    05 · OUR SERVICES
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                    From concept to code. We build what matters.
                  </h2>
                </div>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/services">
                    All Services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              {services.slice(0, 6).map((service, idx) => {
                const Icon = SERVICE_ICONS[service.icon_name] ?? Cpu;
                const spanClass = BENTO_SPANS[idx] ?? "lg:col-span-4";
                const isAccentTile = idx === 0 || idx === 5;
                return (
                  <Reveal key={service.id} delay={idx * 0.04} className={spanClass}>
                    <Link
                      href={`/services/${service.slug}`}
                      className={`group flex h-full flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                        isAccentTile
                          ? "border-[#111827] bg-[#111827] text-white"
                          : "border-[#E2E5E9] bg-white text-[#111827] hover:border-[#0052CC]/40"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                              isAccentTile
                                ? "bg-[#0052CC] text-white"
                                : "bg-[#EBF2FF] text-[#0052CC]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span
                            className={`font-mono text-[11px] ${
                              isAccentTile ? "text-[#9CA3AF]" : "text-[#4B5563]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 font-heading text-xl font-bold sm:text-2xl">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            isAccentTile ? "text-[#D1D5DB]" : "text-[#4B5563]"
                          }`}
                        >
                          {service.short_description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {service.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] ${
                                isAccentTile
                                  ? "border-[#374151] bg-[#1F2937] text-[#EBF2FF]"
                                  : "border-[#E2E5E9] bg-[#F4F5F7] text-[#111827]"
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`mt-6 flex items-center justify-between border-t pt-4 text-xs font-semibold ${
                          isAccentTile
                            ? "border-[#1F2937] text-[#93C5FD]"
                            : "border-[#E2E5E9] text-[#0052CC]"
                        }`}
                      >
                        <span>Explore Service</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 06. Why Choose SoftZoof (Deep Graphite #111827) */}
        <section className="bg-[#111827] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7 space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[#93C5FD]">
                  06 · WHY CHOOSE SOFTZOOF
                </span>
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                  Small team. Big ideas. Meaningful impact.
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
                  SoftZoof combines founder-led engineering oversight with
                  thoughtful UI/UX design and practical business architecture—so
                  you get senior execution without agency bloat.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#1F2937] bg-[#1F2937]/60 p-5">
                    <ShieldCheck className="h-5 w-5 text-[#3B82F6]" />
                    <h3 className="mt-3 font-heading text-base font-bold">
                      Production-First Code
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                      Strict TypeScript, normalized PostgreSQL, and Row Level
                      Security built in from day one.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#1F2937] bg-[#1F2937]/60 p-5">
                    <Users className="h-5 w-5 text-[#3B82F6]" />
                    <h3 className="mt-3 font-heading text-base font-bold">
                      Founder Accountability
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                      Direct weekly communication with the engineers architecting
                      and shipping your product.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button asChild variant="primary" className="rounded-full px-6">
                    <Link href="/about">
                      Discover Our Story
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-5">
                <AboutCodeShowcase />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 07. Development Process — Interactive Timeline (Crisp Paper #FFFFFF) */}
        <section className="border-b border-[#E2E5E9] bg-[#FFFFFF] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                07 · DEVELOPMENT PROCESS
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                A better process creates better products.
              </h2>
            </Reveal>

            <InteractiveProcessTimeline />
          </div>
        </section>

        {/* 08. Meet Our Team (Swiss Gray #F4F5F7) */}
        <section className="border-b border-[#E2E5E9] bg-[#F4F5F7] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                    08 · MEET OUR TEAM
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                    The people behind the pixels and code.
                  </h2>
                </div>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/team">
                    Meet the Team
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            {team.length > 0 ? (
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {team.slice(0, 3).map((member, idx) => (
                  <Reveal key={member.id} delay={idx * 0.06}>
                    <Link
                      href={`/team/${member.slug}`}
                      className="group block rounded-2xl border border-[#E2E5E9] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0052CC] font-heading text-sm font-bold text-white">
                          {member.name.slice(0, 2).toUpperCase()}
                        </div>
                        <Badge variant={member.is_founder ? "cobalt" : "light"}>
                          {member.is_founder ? "Founder" : "Studio"}
                        </Badge>
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-bold text-[#111827]">
                        {member.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#4B5563]">
                        {member.designation}
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm text-[#4B5563]">
                        {member.bio}
                      </p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal delay={0.08}>
                <div className="mt-10 rounded-2xl border border-[#E2E5E9] bg-white p-8">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#4B5563]">
                    Verified SoftZoof team profiles and portraits are managed in
                    the studio CMS and published here as members are onboarded.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* 09. Client Testimonials (Crisp Paper #FFFFFF) */}
        <section className="border-b border-[#E2E5E9] bg-[#FFFFFF] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                09 · CLIENT TESTIMONIALS
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                Good work builds lasting relationships.
              </h2>
            </Reveal>

            {testimonials.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {testimonials.slice(0, 3).map((t) => (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E2E5E9] bg-[#F4F5F7] p-7"
                  >
                    <p className="text-sm leading-relaxed text-[#111827]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-6 border-t border-[#E2E5E9] pt-4">
                      <p className="font-heading text-sm font-bold text-[#111827]">
                        {t.author_name}
                      </p>
                      <p className="text-xs text-[#4B5563]">
                        {t.author_role}, {t.company}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <Reveal delay={0.08}>
                <div className="mt-8 rounded-2xl border border-[#E2E5E9] bg-[#F4F5F7] p-8">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#4B5563]">
                    We publish only verified client reviews upon production
                    launch. Explore our detailed engineering case studies in{" "}
                    <Link href="/work" className="font-semibold text-[#0052CC] underline">
                      Our Work
                    </Link>{" "}
                    or estimate your project scope below.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* 10. AI Project Consultant (Deep Graphite #111827) */}
        <section className="bg-[#111827] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#93C5FD]">
                10 · AI PROJECT CONSULTANT
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Plan your scope, timeline &amp; investment in seconds.
              </h2>
              <p className="mt-4 max-w-2xl text-base text-[#D1D5DB]">
                Select your product category, build stage, and core modules to
                preview an indicative timeline and budget in USD or INR.
              </p>
            </Reveal>

            <ProjectConsultant />
          </div>
        </section>

        {/* 11. Frequently Asked Questions (Crisp Paper #FFFFFF) */}
        <section className="bg-[#FFFFFF] py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0052CC]">
                11 · FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                Common client queries.
              </h2>
            </Reveal>

            <FaqAccordion />
          </div>
        </section>

        {/* 12. Start Your Project (Deep Graphite #111827) */}
        <CtaSection contactEmail={settings.contact_email} />
      </main>

      {/* 13. Footer (Deep Graphite #111827) */}
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
