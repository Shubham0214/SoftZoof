import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2, ExternalLink, Globe } from "lucide-react";
import {
  getActiveTeamMembers,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the founder-led engineering and design team behind SoftZoof.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const [members, settings, socialLinks] = await Promise.all([
    getActiveTeamMembers(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
              Team Directory
            </span>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
              Our Team<span className="text-[#777B7B]">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525658] sm:text-lg">
              A passionate founder-led team of designers, developers, and
              product strategists.
            </p>
          </div>
        </section>

        <section className="bg-[#F7F7F2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {members.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => (
                  <article
                    key={member.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#DFE1DB] bg-white p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-[#111315] text-[#C8FF48] flex items-center justify-center font-heading text-xl font-bold">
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
                        <Badge variant={member.is_founder ? "lime" : "light"}>
                          {member.is_founder ? "Founder" : "Studio"}
                        </Badge>
                      </div>

                      <h2 className="mt-5 font-heading text-xl font-bold text-[#17191A]">
                        <Link href={`/team/${member.slug}`} className="hover:underline">
                          {member.name}
                        </Link>
                      </h2>
                      <p className="mt-1 font-mono text-xs text-[#777B7B]">
                        {member.designation}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#525658]">
                        {member.bio}
                      </p>

                      {member.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {member.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-[#DFE1DB] bg-[#F7F7F2] px-2.5 py-1 font-mono text-[11px] text-[#17191A]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#EEEEEA] pt-4">
                      <div className="flex items-center gap-3 text-[#777B7B]">
                        {member.linkedin_url && (
                          <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#17191A]">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                        {member.github_url && (
                          <a href={member.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[#17191A]">
                            <Code2 className="h-4 w-4" />
                          </a>
                        )}
                        {member.portfolio_url && (
                          <a href={member.portfolio_url} target="_blank" rel="noopener noreferrer" aria-label="Portfolio" className="hover:text-[#17191A]">
                            <Globe className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                      <Link
                        href={`/team/${member.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#17191A] hover:underline"
                      >
                        Profile <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#DFE1DB] bg-white p-10 text-center">
                <h2 className="font-heading text-2xl font-bold text-[#17191A]">
                  Team Directory Managed in Studio CMS
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#525658]">
                  We never publish placeholder profiles as real team members.
                  Verified team profiles added in the SoftZoof Admin Dashboard
                  automatically appear here with their specializations, skills,
                  and featured case studies.
                </p>
                <div className="mt-6">
                  <Button asChild variant="dark">
                    <Link href="/contact">
                      Work With Our Team <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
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
