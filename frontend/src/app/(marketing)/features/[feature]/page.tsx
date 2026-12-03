import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FEATURES_DATA, getFeatureBySlug } from "@/data/marketing/features-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ProductMockup } from "@/components/marketing/ProductMockups";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";

export function generateStaticParams() {
  return FEATURES_DATA.map((f) => ({ feature: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ feature: string }>;
}): Promise<Metadata> {
  const { feature } = await params;
  const item = getFeatureBySlug(feature);
  if (!item) return { title: "Feature Not Found — FlowOps" };

  return {
    title: `${item.shortTitle} — FlowOps Features`,
    description: item.description,
    openGraph: {
      title: `${item.title} | FlowOps`,
      description: item.description,
    },
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ feature: string }>;
}) {
  const { feature } = await params;
  const item = getFeatureBySlug(feature);
  if (!item) notFound();

  const related = item.relatedSlugs
    .map((slug) => getFeatureBySlug(slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div>
      {/* 1. Hero */}
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Features", href: "/features" },
              { label: item.shortTitle },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
                  {item.category}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    item.status === "live"
                      ? "bg-emerald-bg text-emerald"
                      : "bg-lavender text-indigo"
                  }`}
                >
                  {item.status === "live" ? "Live in Workspace" : "Planned Roadmap"}
                </span>
              </div>
              <h1
                className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.title}
              </h1>
              <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
                {item.tagline}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="px-5 py-3 rounded-[var(--radius-md)] bg-indigo hover:bg-indigo-hover text-white font-semibold text-[14.5px] transition-colors flex items-center gap-2"
                >
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </Link>
                {item.status === "live" && (
                  <Link
                    href="/dashboard"
                    className="px-5 py-3 rounded-[var(--radius-md)] border border-border bg-ivory hover:bg-white text-ink font-semibold text-[14.5px] transition-colors"
                  >
                    Try Live Workspace
                  </Link>
                )}
              </div>
            </div>
            <div className="lg:col-span-6">
              <ProductMockup type={item.mockupType} />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Problem & Solution */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-[var(--radius-xl)] bg-white border border-border">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-coral">
              The Problem
            </span>
            <h2 className="text-[20px] font-bold text-ink mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              Why manual workflows break down
            </h2>
            <p className="text-[14.5px] text-slate mt-3 leading-relaxed">{item.problem}</p>
          </div>
          <div className="p-7 rounded-[var(--radius-xl)] bg-ink text-white">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-periwinkle-light">
              The FlowOps Solution
            </span>
            <h2 className="text-[20px] font-bold mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              Connected, auditable execution
            </h2>
            <p className="text-[14.5px] text-white/85 mt-3 leading-relaxed">{item.solution}</p>
          </div>
        </div>
      </section>

      {/* 4. Detailed Capabilities */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
            Detailed capabilities
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {item.capabilities.map((cap) => (
              <div key={cap.title} className="p-6 rounded-[var(--radius-lg)] bg-ivory/60 border border-border">
                <h3 className="text-[16.5px] font-bold text-ink">{cap.title}</h3>
                <p className="text-[14px] text-slate mt-2 leading-relaxed">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Example Workflow & 6. Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-7 rounded-[var(--radius-xl)] bg-white border border-border">
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Example workflow
            </h2>
            <div className="mt-6 space-y-5">
              {item.workflowSteps.map((w) => (
                <div key={w.step} className="flex items-start gap-4">
                  <span className="px-2.5 py-1 rounded-[var(--radius-sm)] bg-lavender text-indigo font-mono text-[12px] font-bold">
                    {w.step}
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-ink">{w.title}</h3>
                    <p className="text-[13.5px] text-slate mt-1">{w.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 rounded-[var(--radius-xl)] bg-white border border-border">
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Business benefits
            </h2>
            <ul className="mt-6 space-y-3.5">
              {item.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-slate">
                  <CheckCircle2 className="w-5 h-5 text-emerald mt-0.5 flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Related Features & 8. FAQs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto space-y-16">
          {related.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-ink mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Related features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/features/${rel.slug}`}
                    className="p-5 rounded-[var(--radius-lg)] border border-border bg-ivory/50 hover:bg-white hover:border-indigo/40 transition-all"
                  >
                    <div className="text-[15.5px] font-bold text-ink">{rel.shortTitle}</div>
                    <p className="text-[13px] text-slate mt-1.5">{rel.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {item.faqs.length > 0 && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-ink mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Frequently asked questions
              </h2>
              <FaqAccordion items={item.faqs} />
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
