import type { Metadata } from "next";
import { PRICING_COMPARISON } from "@/data/marketing/pricing-data";
import { GENERAL_FAQS } from "@/data/marketing/resources-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { PricingConfigurator } from "@/components/marketing/PricingConfigurator";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Pricing — FlowOps Plans & Feature Comparison",
  description:
    "Compare FlowOps Starter, Growth, Business, and Enterprise plan structures with interactive team-size recommendations and live vs. planned capability tracking.",
};

export default function PricingPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Pricing" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
              Plans &amp; Packaging
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Structured plans built for every stage of service growth.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Commercial subscription pricing is currently in early-access configuration.
              Select your team size below to preview the recommended tier and inspect
              Live vs. Planned capabilities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-7xl mx-auto space-y-16">
          <PricingConfigurator />

          {/* Feature Comparison Table */}
          <div className="rounded-3xl bg-white border border-border overflow-hidden shadow-[var(--shadow-card)]">
            <div className="p-6 sm:p-8 border-b border-border">
              <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
                Plan &amp; Capability Comparison
              </h2>
              <p className="text-[13.5px] text-slate mt-1">
                Live capabilities operate today against MySQL; Planned items indicate upcoming SaaS roadmap capabilities.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="bg-sand/60 border-b border-border text-[12px] uppercase tracking-wider text-slate">
                    <th className="py-3.5 px-5 font-bold">Capability</th>
                    <th className="py-3.5 px-4 font-bold">Status</th>
                    <th className="py-3.5 px-4 font-bold">Starter</th>
                    <th className="py-3.5 px-4 font-bold">Growth</th>
                    <th className="py-3.5 px-4 font-bold">Business</th>
                    <th className="py-3.5 px-4 font-bold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {PRICING_COMPARISON.map((row) => (
                    <tr key={row.feature} className="hover:bg-cream/60">
                      <td className="py-3.5 px-5 font-medium text-ink">
                        <div>{row.feature}</div>
                        <div className="text-[11.5px] text-slate">{row.category}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            row.availability === "Live"
                              ? "bg-emerald-bg text-emerald"
                              : "bg-lavender text-indigo"
                          }`}
                        >
                          {row.availability}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate">{row.starter}</td>
                      <td className="py-3.5 px-4 text-slate">{row.growth}</td>
                      <td className="py-3.5 px-4 text-slate">{row.business}</td>
                      <td className="py-3.5 px-4 text-slate">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-ink mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Pricing &amp; Rollout FAQs
            </h2>
            <FaqAccordion items={GENERAL_FAQS.slice(4)} />
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
