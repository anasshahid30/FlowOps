import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { RESOURCE_ARTICLES, getArticleBySlug } from "@/data/marketing/resources-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";

export function generateStaticParams() {
  return RESOURCE_ARTICLES.map((a) => ({ article: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ article: string }>;
}): Promise<Metadata> {
  const { article } = await params;
  const item = getArticleBySlug(article);
  if (!item) return { title: "Guide Not Found — FlowOps" };

  return {
    title: `${item.title} — FlowOps Resources`,
    description: item.summary,
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ article: string }>;
}) {
  const { article } = await params;
  const item = getArticleBySlug(article);
  if (!item) notFound();

  const related = item.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div>
      <section className="pt-12 pb-12 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Resources", href: "/resources" },
              { label: item.category },
            ]}
          />
          <div className="flex items-center gap-3 text-[12.5px] font-semibold mb-3">
            <span className="text-indigo uppercase tracking-wider">{item.category}</span>
            <span className="text-slate flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {item.readingTime}
            </span>
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {item.title}
          </h1>
          <p className="text-[16.5px] text-slate mt-4 leading-relaxed">{item.summary}</p>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 p-6 rounded-[var(--radius-xl)] bg-white border border-border">
              <h2 className="text-[13px] font-bold uppercase tracking-wider text-ink mb-3">
                Table of Contents
              </h2>
              <ul className="space-y-2.5 text-[13.5px]">
                {item.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-slate hover:text-indigo transition-colors block leading-snug"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-8 space-y-10 bg-white p-8 sm:p-10 rounded-[var(--radius-xl)] border border-border">
            {item.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2
                  className="text-2xl font-bold text-ink"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[15.5px] text-slate leading-relaxed">
                  {sec.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            {related.length > 0 && (
              <div className="pt-8 border-t border-border">
                <h3 className="text-[17px] font-bold text-ink mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                  Related guides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/resources/${rel.slug}`}
                      className="p-4 rounded-[var(--radius-lg)] bg-ivory/60 border border-border hover:border-indigo/40 transition-colors"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo">
                        {rel.category}
                      </div>
                      <div className="text-[14.5px] font-bold text-ink mt-1">{rel.title}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
