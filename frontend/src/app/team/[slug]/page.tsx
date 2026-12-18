import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink, Globe } from "lucide-react";
import {
  getPublishedProjects,
  getSiteSettings,
  getSocialLinks,
  getTeamMemberBySlug,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) return { title: "Team Member Not Found" };
  return {
    title: `${member.name} — ${member.designation}`,
    description: member.bio,
    alternates: { canonical: `/team/${member.slug}` },
  };
}

export default async function TeamProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [member, projects, settings, socialLinks] = await Promise.all([
    getTeamMemberBySlug(slug),
    getPublishedProjects(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  if (!member) notFound();

  const featuredProjects = projects.filter((p) =>
    member.featured_project_slugs.includes(p.slug)
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.designation,
    worksFor: { "@type": "Organization", name: "SoftZoof" },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar theme="light" />
      <main className="flex-1 bg-[#F7F7F2]">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 text-[#17191A] sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#777B7B] hover:text-[#17191A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Team Directory
            </Link>

            <div className="mt-8 grid items-center gap-8 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <div className="relative flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-3xl border border-[#DFE1DB] bg-[#111315] font-heading text-4xl font-bold text-[#C8FF48] shadow-md">
                  {member.avatar_url ? (
                    <Image
                      src={member.avatar_url}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                  )}
                </div>
              </div>
              <div className="sm:col-span-8">
                {member.is_founder && <Badge variant="lime">Founder</Badge>}
                <h1 className="mt-3 font-heading text-3xl font-bold sm:text-5xl">
                  {member.name}
                </h1>
                <p className="mt-2 font-mono text-sm text-[#777B7B]">
                  {member.designation}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#525658]">
                  {member.bio}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-[#DFE1DB] bg-white p-8">
              <h2 className="font-heading text-xl font-bold text-[#17191A]">
                Biography
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#525658]">
                {member.bio}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#EEEEEA] pt-6">
                {member.linkedin_url && (
                  <a
                    href={member.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#17191A] hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" /> LinkedIn
                  </a>
                )}
                {member.github_url && (
                  <a
                    href={member.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#17191A] hover:underline"
                  >
                    <Code2 className="h-4 w-4" /> GitHub
                  </a>
                )}
                {member.portfolio_url && (
                  <a
                    href={member.portfolio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#17191A] hover:underline"
                  >
                    <Globe className="h-4 w-4" /> Portfolio
                  </a>
                )}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                <h2 className="font-heading text-lg font-bold text-[#17191A]">
                  Specializations
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.specializations.map((item) => (
                    <Badge key={item} variant="light">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7">
                <h2 className="font-heading text-lg font-bold text-[#17191A]">
                  Skills &amp; Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#DFE1DB] bg-[#F7F7F2] px-3 py-1 font-mono text-xs text-[#17191A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {featuredProjects.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                  Featured Projects
                </h2>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
