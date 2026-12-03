import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PRICING_COMPARISON, PRICING_TIERS } from "@/data/marketing/pricing-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Pricing — FlowOps Plans & Feature Comparison",
  description:
    "Explore FlowOps Starter, Growth, Business, and Enterprise plan structures with transparent live vs. planned feature availability.",
};

export default function PricingPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Pricing" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Plans & Packaging
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Structured plans designed for every stage of service growth.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Commercial subscription pricing is currently in early-access configuration. Request
              early access or book a demo to review the live workspace and discuss rollout needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`p-7 rounded-[var(--radius-xl)] border flex flex-col justify-between ${
                  tier.recommended
                    ? "bg-ink text-white border-ink shadow-[var(--shadow-modal)]"
                    : "bg-white text-ink border-border shadow-[var(--shadow-card)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-[20px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                      {tier.name}
                    </h2>
                    {tier.recommended && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo text-white">
                        Popular Fit
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[13.5px] mt-2 leading-relaxed ${
                      tier.recommended ? "text-slate-light" : "text-slate"
                    }`}
                  >
                    {tier.tagline}
                  </p>
                  <div className="mt-6 pb-6 border-b border-current/10">
                    <div className="text-2xl font-extrabold">{tier.priceLabel}</div>
                    <div
                      className={`text-[12px] mt-1 ${
                        tier.recommended ? "text-slate-light" : "text-slate"
                      }`}
                    >
                      {tier.priceSubtext}
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 text-[13.5px]">
                    {tier.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={tier.ctaHref}
                  className={`mt-8 w-full py-2.5 rounded-[var(--radius-md)] text-center font-semibold text-[14px] transition-colors ${
                    tier.recommended
                      ? "bg-indigo hover:bg-periwinkle text-white"
                      : "bg-ivory hover:bg-lavender text-ink border border-border"
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          {/* Feature Comparison Table */}
          <div className="rounded-[var(--radius-xl)] bg-white border border-border overflow-hidden shadow-[var(--shadow-card)]">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
                Plan & Capability Comparison
              </h2>
              <p className="text-[13.5px] text-slate mt-1">
                Live capabilities operate today against MySQL; Planned items indicate upcoming SaaS roadmap capabilities.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="bg-ivory border-b border-border text-[12px] uppercase tracking-wider text-slate">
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
                    <tr key={row.feature} className="hover:bg-ivory/40">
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
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
