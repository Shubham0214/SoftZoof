import Link from "next/link";
import Image from "next/image";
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
import { Hero3DEcosystem } from "@/components/home/hero-3d-ecosystem";
import { About3DComposition } from "@/components/home/about-3d-wrapper";
import { InteractiveProcessTimeline } from "@/components/home/interactive-timeline";
import { ProjectConsultant } from "@/components/home/project-consultant";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { ProjectCard } from "@/components/portfolio/project-card";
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

// Bento grid span classes for the 6 services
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
    <div className="flex min-h-screen flex-col">
      {/* 01. Navigation Bar (Dark) */}
      <Navbar theme="dark" />

      <main className="flex-1">
        {/* 02. Hero Section (Dark #111315) */}
        <section className="relative overflow-hidden bg-[#111315] pb-16 pt-12 text-[#F7F7F2] sm:pb-24 sm:pt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1e2226_1px,transparent_1px),linear-gradient(to_bottom,#1e2226_1px,transparent_1px)] bg-[size:64px_64px] opacity-20"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <HeroTextReveal>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#272B30] bg-[#1A1D20] px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#C8FF48]">
                    INDEPENDENT DIGITAL PRODUCT STUDIO
                  </span>
                </HeroTextReveal>

                <HeroTextReveal delay={0.08}>
                  <h1 className="mt-7 font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-[64px]">
                    We turn <span className="text-[#C8FF48]">ideas</span> into
                    <span className="block text-[#F7F7F2]">
                      digital experiences.
                    </span>
                  </h1>
                </HeroTextReveal>

                <HeroTextReveal delay={0.16}>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A4A9AD] sm:text-lg">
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
                      className="rounded-full bg-[#C8FF48] px-7 text-[#111315] hover:bg-[#b8f233]"
                    >
                      <Link href="/contact">
                        Start a Project
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline-dark"
                      className="rounded-full border-[#272B30] bg-[#1A1D20]/70 px-7 text-[#F7F7F2] hover:border-[#C8FF48]/50"
                    >
                      <Link href="/work">Explore Our Work</Link>
                    </Button>
                  </div>
                </HeroTextReveal>

                <HeroTextReveal delay={0.3}>
                  <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#777B7B]">
                    DESIGN · ENGINEERING · INNOVATION
                  </p>
                </HeroTextReveal>
              </div>

              <div className="lg:col-span-6">
                <Hero3DEcosystem />
              </div>
            </div>
          </div>
        </section>

        {/* 03. Technology Stack (Light #F7F7F2) */}
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-24">
          <div className="overflow-hidden border-y border-[#DFE1DB] bg-[#EEEEEA] py-3.5">
            <div className="animate-marquee flex items-center gap-10">
              {[...tickerLabels, ...tickerLabels].map((label, idx) => (
                <div
                  key={`${label}-${idx}`}
                  className="flex shrink-0 items-center gap-3 text-[#17191A]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111315]" />
                  <span className="font-mono text-xs font-medium tracking-widest uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                03 · TECHNOLOGY STACK
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                The technology behind better products.
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {EXPERTISE_GROUPS.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.title} delay={idx * 0.05}>
                    <div className="flex h-full flex-col rounded-2xl border border-[#DFE1DB] bg-white p-6">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111315] text-[#C8FF48]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-heading text-base font-bold text-[#17191A]">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 font-mono text-xs text-[#525658]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#111315]" />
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

        {/* 04. Featured Projects (Light #EEEEEA) */}
        <section className="border-b border-[#DFE1DB] bg-[#EEEEEA] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                    04 · FEATURED PROJECTS
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                    Ideas built into real products.
                  </h2>
                  <p className="mt-3 max-w-xl text-base text-[#525658]">
                    A selection of digital products, platforms and engineering
                    solutions we&apos;ve worked on.
                  </p>
                </div>
                <Button asChild variant="dark" className="rounded-full">
                  <Link href="/work">
                    View All Work
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {projects.slice(0, 4).map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Our Services — Interactive Bento Grid (Light #F7F7F2) */}
        <section className="bg-[#F7F7F2] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                    05 · OUR SERVICES
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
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
                          ? "border-[#17191A] bg-[#111315] text-[#F7F7F2]"
                          : "border-[#DFE1DB] bg-white text-[#17191A] hover:border-[#17191A]/40"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                              isAccentTile
                                ? "bg-[#C8FF48] text-[#111315]"
                                : "bg-[#111315] text-[#C8FF48]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-[11px] text-[#777B7B]">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 font-heading text-xl font-bold sm:text-2xl">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            isAccentTile ? "text-[#A4A9AD]" : "text-[#525658]"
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
                                  ? "border-[#272B30] bg-[#1A1D20] text-[#C9CDD1]"
                                  : "border-[#DFE1DB] bg-[#F7F7F2] text-[#17191A]"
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
                            ? "border-[#272B30] text-[#C8FF48]"
                            : "border-[#EEEEEA] text-[#17191A]"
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

        {/* 06. Why Choose SoftZoof (Dark #111315) */}
        <section className="bg-[#111315] py-20 text-[#F7F7F2] sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7 space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
                  06 · WHY CHOOSE SOFTZOOF
                </span>
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                  Small team. Big ideas. Meaningful impact.
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-[#A4A9AD] sm:text-lg">
                  SoftZoof combines founder-led engineering oversight with
                  thoughtful UI/UX design and practical business architecture—so
                  you get senior execution without agency bloat.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#272B30] bg-[#1A1D20] p-5">
                    <ShieldCheck className="h-5 w-5 text-[#C8FF48]" />
                    <h3 className="mt-3 font-heading text-base font-bold">
                      Production-First Code
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A4A9AD]">
                      Strict TypeScript, normalized PostgreSQL, and Row Level
                      Security built in from day one.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#272B30] bg-[#1A1D20] p-5">
                    <Users className="h-5 w-5 text-[#C8FF48]" />
                    <h3 className="mt-3 font-heading text-base font-bold">
                      Founder Accountability
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A4A9AD]">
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
                <About3DComposition />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 07. Development Process — Interactive Timeline (Light #F7F7F2) */}
        <section className="bg-[#F7F7F2] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                07 · DEVELOPMENT PROCESS
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                A better process creates better products.
              </h2>
            </Reveal>

            <InteractiveProcessTimeline />
          </div>
        </section>

        {/* 08. Meet Our Team (Light #EEEEEA) */}
        <section className="border-y border-[#DFE1DB] bg-[#EEEEEA] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                    08 · MEET OUR TEAM
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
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
                      className="group block rounded-2xl border border-[#DFE1DB] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#111315] font-heading text-sm font-bold text-[#C8FF48]">
                          {member.avatar_url ? (
                            <Image
                              src={member.avatar_url}
                              alt={member.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            member.name.slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <Badge variant={member.is_founder ? "lime" : "light"}>
                          {member.is_founder ? "Founder" : "Studio"}
                        </Badge>
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-bold text-[#17191A]">
                        {member.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#777B7B]">
                        {member.designation}
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm text-[#525658]">
                        {member.bio}
                      </p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal delay={0.08}>
                <div className="mt-10 rounded-2xl border border-[#DFE1DB] bg-white p-8">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#525658]">
                    Verified SoftZoof team profiles and portraits are managed in
                    the studio CMS and published here as members are onboarded.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* 09. Client Testimonials (Light #F7F7F2 — verified reviews & case studies) */}
        <section className="bg-[#F7F7F2] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                09 · CLIENT TESTIMONIALS
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                Good work builds lasting relationships.
              </h2>
            </Reveal>

            {testimonials.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {testimonials.slice(0, 3).map((t) => (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#DFE1DB] bg-white p-7"
                  >
                    <p className="text-sm leading-relaxed text-[#17191A]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-6 border-t border-[#EEEEEA] pt-4">
                      <p className="font-heading text-sm font-bold text-[#17191A]">
                        {t.author_name}
                      </p>
                      <p className="text-xs text-[#777B7B]">
                        {t.author_role}, {t.company}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <Reveal delay={0.08}>
                <div className="mt-8 rounded-2xl border border-[#DFE1DB] bg-white p-8">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#525658]">
                    We publish only verified client reviews upon production
                    launch. Explore our detailed engineering case studies in{" "}
                    <Link href="/work" className="font-semibold text-[#17191A] underline">
                      Our Work
                    </Link>{" "}
                    or estimate your project scope below.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* 10. AI Project Consultant (Dark #111315) */}
        <section className="bg-[#111315] py-20 text-[#F7F7F2] sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
                10 · AI PROJECT CONSULTANT
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Plan your scope, timeline &amp; investment in seconds.
              </h2>
              <p className="mt-4 max-w-2xl text-base text-[#A4A9AD]">
                Select your product category, build stage, and core modules to
                preview an indicative timeline and budget in USD or INR.
              </p>
            </Reveal>

            <ProjectConsultant />
          </div>
        </section>

        {/* 11. Frequently Asked Questions (Light #F7F7F2) */}
        <section className="bg-[#F7F7F2] py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                11 · FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                Common client queries.
              </h2>
            </Reveal>

            <FaqAccordion />
          </div>
        </section>

        {/* 12. Start Your Project (Dark #111315) */}
        <CtaSection contactEmail={settings.contact_email} />
      </main>

      {/* 13. Footer (Dark #111315) */}
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
