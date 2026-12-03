import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FEATURE_CATEGORIES, FEATURES_DATA } from "@/data/marketing/features-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";
import { ProductMockup } from "@/components/marketing/ProductMockups";

export const metadata: Metadata = {
  title: "Features — FlowOps Service Business Management",
  description:
    "Explore FlowOps features across customer CRM, service catalog, scheduling, Kanban task tracking, employee management, payments, reviews, and reporting.",
};

export default function FeaturesOverviewPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Features" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Platform Capabilities
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Every operational tool your service team needs, connected in one place.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              FlowOps clearly separates live operational capabilities available in your workspace
              today from upcoming roadmap modules—so you always know exactly what is ready now.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory space-y-16">
        <div className="max-w-7xl mx-auto space-y-16">
          {FEATURE_CATEGORIES.map((category, idx) => {
            const categoryFeatures = FEATURES_DATA.filter((f) => f.category === category.name);
            const primaryFeature = categoryFeatures[0];
            return (
              <div
                key={category.name}
                className="p-8 rounded-[var(--radius-xl)] bg-white border border-border shadow-[var(--shadow-card)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7">
                    <span className="text-[11.5px] font-mono font-bold text-indigo">
                      0{idx + 1} · CATEGORY
                    </span>
                    <h2
                      className="text-2xl sm:text-3xl font-bold text-ink mt-1"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {category.name}
                    </h2>
                    <p className="text-[15px] text-slate mt-2 leading-relaxed">
                      {category.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {categoryFeatures.map((feat) => (
                        <Link
                          key={feat.slug}
                          href={`/features/${feat.slug}`}
                          className="group p-4 rounded-[var(--radius-lg)] border border-border bg-ivory/50 hover:bg-white hover:border-indigo/40 transition-all"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[15px] font-bold text-ink group-hover:text-indigo">
                              {feat.shortTitle}
                            </span>
                            <span
                              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${
                                feat.status === "live"
                                  ? "bg-emerald-bg text-emerald"
                                  : "bg-lavender text-indigo"
                              }`}
                            >
                              {feat.status === "live" ? "Live" : "Planned"}
                            </span>
                          </div>
                          <p className="text-[13px] text-slate mt-1.5 leading-snug">
                            {feat.tagline}
                          </p>
                          <div className="mt-3 text-[12.5px] font-semibold text-indigo flex items-center gap-1">
                            Learn more <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    {primaryFeature && <ProductMockup type={primaryFeature.mockupType} />}
                    {primaryFeature && (
                      <div className="p-4 rounded-[var(--radius-lg)] bg-ivory border border-border-light">
                        <div className="text-[12px] font-bold uppercase tracking-wider text-ink mb-2">
                          Key Business Outcomes
                        </div>
                        <ul className="space-y-1.5 text-[13px] text-slate">
                          {primaryFeature.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald mt-0.5 flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
