import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  getPublishedArticles,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Engineering notes, product architecture guides, and technical insights from SoftZoof.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const [articles, settings, socialLinks] = await Promise.all([
    getPublishedArticles(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      {/* Reference 10. Insights / Blog: Light header + multi-column card grid */}
      <Navbar theme="light" />
      <main className="flex-1">
        <section className="border-b border-[#DFE1DB] bg-[#F7F7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
              Technical Insights
            </span>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
              Insights<span className="text-[#777B7B]">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525658] sm:text-lg">
              Ideas, engineering notes, and architecture guides from our team.
            </p>
          </div>
        </section>

        <section className="bg-[#F7F7F2] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFE1DB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#17191A]/40 hover:shadow-lg"
                >
                  <div>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="flex aspect-[16/9] flex-col justify-between bg-[#111315] p-6 text-[#F7F7F2]"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#C8FF48]">
                        <span>{article.tags[0] ?? "Engineering"}</span>
                        <span className="inline-flex items-center gap-1 text-[#A4A9AD]">
                          <Clock className="h-3 w-3" />
                          {article.reading_time_minutes} min
                        </span>
                      </div>
                      <p className="line-clamp-2 font-heading text-lg font-bold leading-snug">
                        {article.title}
                      </p>
                    </Link>

                    <div className="p-6">
                      {article.published_at && (
                        <time
                          dateTime={article.published_at}
                          className="font-mono text-xs text-[#777B7B]"
                        >
                          {formatDate(article.published_at)}
                        </time>
                      )}
                      <h2 className="mt-2 font-heading text-xl font-bold text-[#17191A]">
                        <Link href={`/insights/${article.slug}`} className="hover:underline">
                          {article.title}
                        </Link>
                      </h2>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#525658]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#EEEEEA] px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="light">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#17191A]"
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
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
