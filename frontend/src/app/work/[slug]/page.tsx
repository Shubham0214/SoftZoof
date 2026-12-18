import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, ExternalLink } from "lucide-react";
import {
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProjectCard } from "@/components/portfolio/project-card";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.short_description,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

function CaseStudyBlock({
  title,
  content,
}: {
  title: string;
  content: string | null | undefined;
}) {
  if (!content) return null;
  return (
    <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
      <h2 className="font-heading text-xl font-bold text-[#17191A]">{title}</h2>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#525658] sm:text-base">
        {content}
      </p>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects, settings, socialLinks] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  if (!project) notFound();

  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      {/* Reference 6. Project Case Study: Light header + 2-column split hero */}
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#777B7B] hover:text-[#17191A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Work
            </Link>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="lime">{project.status}</Badge>
                  <Badge variant="light">{project.project_type}</Badge>
                  <Badge variant="outline">{project.industry}</Badge>
                </div>

                <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-5xl">
                  {project.title}
                </h1>
                {project.tagline && (
                  <p className="mt-4 text-base leading-relaxed text-[#525658] sm:text-lg">
                    {project.tagline}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.live_url && (
                    <Button asChild variant="primary" className="rounded-full">
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                        View Live Demo <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  {project.repo_url && (
                    <Button asChild variant="outline" className="rounded-full">
                      <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                        Repository <Code2 className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  <Button asChild variant={project.live_url ? "outline" : "primary"} className="rounded-full">
                    <Link href={`/contact?type=${encodeURIComponent(project.project_type)}`}>
                      Build Something Similar <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right: Device / Browser Showcase Frame */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#DFE1DB] bg-[#111315] shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#272B30] bg-[#1A1D20] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C8FF48]" />
                    </div>
                    <span className="font-mono text-[11px] text-[#777B7B]">
                      softzoof.com/work/{project.slug}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-[#111315]">
                    {project.cover_image_url ? (
                      <Image
                        src={project.cover_image_url}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col justify-between p-8 text-[#F7F7F2]">
                        <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
                          {project.industry}
                        </span>
                        <div>
                          <p className="font-heading text-3xl font-bold">{project.title}</p>
                          <p className="mt-2 line-clamp-2 text-sm text-[#A4A9AD]">
                            {project.short_description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-[#F7F7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <CaseStudyBlock title="Overview" content={project.overview} />
                <CaseStudyBlock title="The Problem" content={project.problem} />
                <CaseStudyBlock title="Objectives" content={project.objectives} />
                <CaseStudyBlock title="Solution" content={project.solution} />
                <CaseStudyBlock title="Research & Discovery" content={project.research} />
                <CaseStudyBlock title="UX / UI Design" content={project.ux_ui} />
                <CaseStudyBlock title="System Architecture" content={project.architecture} />

                {project.features.length > 0 && (
                  <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                    <h2 className="font-heading text-xl font-bold text-[#17191A]">
                      Core Features
                    </h2>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#525658]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111315]" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <CaseStudyBlock title="Technical Challenges" content={project.challenges} />
                <CaseStudyBlock
                  title="Engineering Solutions"
                  content={project.solutions_implemented}
                />

                {project.media && project.media.length > 0 && (
                  <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                    <h2 className="font-heading text-xl font-bold text-[#17191A]">
                      Screenshots &amp; Media
                    </h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {project.media.map((m) => (
                        <figure
                          key={m.id}
                          className="overflow-hidden rounded-xl border border-[#DFE1DB]"
                        >
                          <div className="relative aspect-video bg-[#111315]">
                            <Image
                              src={m.url}
                              alt={m.alt_text || project.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          {m.caption && (
                            <figcaption className="p-3 text-xs text-[#777B7B]">
                              {m.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                    Project Metadata
                  </h2>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div>
                      <dt className="font-mono text-xs text-[#777B7B]">Status</dt>
                      <dd className="mt-1 font-semibold text-[#17191A]">
                        {project.status}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#777B7B]">Industry</dt>
                      <dd className="mt-1 font-semibold text-[#17191A]">
                        {project.industry}
                      </dd>
                    </div>
                    {project.timeline && (
                      <div>
                        <dt className="font-mono text-xs text-[#777B7B]">Timeline</dt>
                        <dd className="mt-1 font-semibold text-[#17191A]">
                          {project.timeline}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {project.technologies && project.technologies.length > 0 && (
                  <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                      Technology Stack
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech.id}
                          className="rounded-lg border border-[#DFE1DB] bg-[#F7F7F2] px-3 py-1.5 font-mono text-xs text-[#17191A]"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.team_contributions.length > 0 && (
                  <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                      Team Contributions
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {project.team_contributions.map((tc, i) => (
                        <li key={i} className="text-sm">
                          <p className="font-semibold text-[#17191A]">{tc.role}</p>
                          <p className="text-xs text-[#525658]">{tc.area}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.verified_outcomes.length > 0 && (
                  <div className="rounded-2xl border border-[#272B30] bg-[#111315] p-7 text-[#F7F7F2]">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
                      Verified Outcomes
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {project.verified_outcomes.map((outcome, i) => (
                        <li key={i} className="text-sm leading-relaxed text-[#C9CDD1]">
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>

            {related.length > 0 && (
              <div className="mt-20 border-t border-[#DFE1DB] pt-16">
                <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                  Related Case Studies
                </h2>
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  {related.map((p) => (
                    <ProjectCard key={p.id} project={p} />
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
