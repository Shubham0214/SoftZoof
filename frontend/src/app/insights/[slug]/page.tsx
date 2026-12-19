import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import {
  getArticleBySlug,
  getPublishedArticles,
  getSiteSettings,
  getSocialLinks,
} from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles, settings, socialLinks] = await Promise.all([
    getArticleBySlug(slug),
    getPublishedArticles(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  if (!article) notFound();

  const relatedArticles = allArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published_at ?? article.created_at,
    publisher: { "@type": "Organization", name: "SoftZoof" },
  };

  const blocks = article.content.split(/\n\n+/);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Reference 11. Article Detail: Light 2-column layout with Related Articles sidebar */}
      <Navbar theme="light" />
      <main className="flex-1 bg-[#FFFFFF]">
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4B5563] hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Insights
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-12">
              <article className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5563]">
                  {article.published_at && (
                    <time dateTime={article.published_at} className="font-mono">
                      {formatDate(article.published_at)}
                    </time>
                  )}
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="h-3.5 w-3.5" />
                    {article.reading_time_minutes} min read
                  </span>
                </div>

                <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="light">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#E2E5E9] bg-white p-7 sm:p-10 space-y-5">
                  {blocks.map((block, index) => {
                    if (block.startsWith("## ")) {
                      return (
                        <h2
                          key={index}
                          className="pt-3 font-heading text-2xl font-bold text-[#111827]"
                        >
                          {block.replace(/^##\s+/, "")}
                        </h2>
                      );
                    }
                    if (block.startsWith("- ") || /^\d+\.\s/.test(block)) {
                      const lines = block.split("\n");
                      return (
                        <ul key={index} className="list-disc space-y-2 pl-5 text-[#4B5563]">
                          {lines.map((line, i) => (
                            <li key={i} className="text-base leading-relaxed">
                              {line.replace(/^(-|\d+\.)\s+/, "")}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={index} className="text-base leading-relaxed text-[#4B5563]">
                        {block}
                      </p>
                    );
                  })}
                </div>
              </article>

              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-[#E2E5E9] bg-white p-6">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-[#4B5563]">
                    Related Articles
                  </h2>
                  {relatedArticles.length > 0 ? (
                    <div className="mt-4 space-y-4">
                      {relatedArticles.map((rel) => (
                        <Link
                          key={rel.id}
                          href={`/insights/${rel.slug}`}
                          className="group block rounded-xl border border-[#F4F5F7] bg-[#FFFFFF] p-4 transition-colors hover:border-[#111827]/30"
                        >
                          <p className="font-heading text-sm font-bold text-[#111827] group-hover:underline">
                            {rel.title}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#4B5563]">
                            {rel.reading_time_minutes} min read
                            <ArrowUpRight className="h-3 w-3" />
                          </p>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-[#4B5563]">
                      More technical articles coming soon.
                    </p>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
