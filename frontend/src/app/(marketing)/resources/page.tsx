import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { RESOURCE_ARTICLES } from "@/data/marketing/resources-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Resources & Guides — FlowOps",
  description:
    "Practical guides on service business management, scheduling, customer CRM, employee coordination, pricing, payments, and operational automation.",
};

export default function ResourcesPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Resources" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Resource Center
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Playbooks for running a calmer, more profitable service business.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Practical guides covering scheduling, customer records, technician coordination,
              catalog pricing, payment reconciliation, and automation.
            </p>
          </div>
        </div>
      </section>

      <section id="guides" className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Operations Guides & Insights
            </h2>
            <Link href="/faq" className="text-[14px] font-semibold text-indigo hover:underline">
              Read FAQs →
            </Link>
          </div>

          <div id="insights" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCE_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group p-6 rounded-[var(--radius-xl)] bg-white border border-border hover:border-indigo/40 hover:shadow-[var(--shadow-card-hover)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold">
                    <span className="text-indigo uppercase tracking-wider">{article.category}</span>
                    <span className="text-slate flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readingTime}
                    </span>
                  </div>
                  <h3
                    className="text-[18px] font-bold text-ink mt-3 group-hover:text-indigo transition-colors leading-snug"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-[13.5px] text-slate mt-2.5 leading-relaxed">{article.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-border-light text-[13px] font-semibold text-indigo flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
