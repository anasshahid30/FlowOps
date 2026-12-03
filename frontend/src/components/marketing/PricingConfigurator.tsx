"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Sparkles, Users } from "lucide-react";
import { PRICING_TIERS } from "@/data/marketing/pricing-data";

const TEAM_SIZES = [
  { id: "1-3", label: "1–3 Staff", recommendedId: "starter", note: "Ideal for solo operators & lean local crews." },
  { id: "4-15", label: "4–15 Staff", recommendedId: "growth", note: "Best fit for growing multi-technician teams." },
  { id: "16-50", label: "16–50 Staff", recommendedId: "business", note: "Designed for established high-volume operations." },
  { id: "50+", label: "50+ Staff", recommendedId: "enterprise", note: "Built for multi-location & commercial contractors." },
] as const;

const ADDONS = [
  {
    title: "Workflow Automation Pack",
    status: "Planned",
    desc: "Automated service-to-task templates, overdue escalations, and post-job review triggers.",
  },
  {
    title: "Self-Service Customer Portal",
    status: "Planned",
    desc: "Client-facing booking history, quote approvals, and online payment links.",
  },
  {
    title: "Multi-Location Rollout",
    status: "Planned",
    desc: "Separate branch dispatch boards with unified executive revenue reporting.",
  },
];

export function PricingConfigurator() {
  const [teamSize, setTeamSize] = useState<(typeof TEAM_SIZES)[number]["id"]>("4-15");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  const activeTeam = TEAM_SIZES.find((t) => t.id === teamSize) ?? TEAM_SIZES[1];

  return (
    <div className="space-y-12">
      {/* Interactive Selector Bar */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-border shadow-[var(--shadow-card)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-cobalt">
            <Users className="w-4 h-4" />
            Plan Recommendation Selector
          </div>
          <p className="text-[14.5px] text-slate mt-1">{activeTeam.note}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TEAM_SIZES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTeamSize(t.id)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  teamSize === t.id
                    ? "bg-navy-deep text-white shadow-sm"
                    : "bg-cream text-ink/80 hover:bg-sand border border-sand-dark"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex flex-col sm:items-end gap-2">
          <span className="text-[11.5px] font-bold uppercase tracking-wider text-slate">
            Billing Preference (Pre-Launch)
          </span>
          <div className="inline-flex p-1 rounded-xl bg-sand border border-sand-dark">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                billing === "monthly" ? "bg-white text-ink shadow-sm" : "text-slate"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                billing === "annual" ? "bg-white text-ink shadow-sm" : "text-slate"
              }`}
            >
              Annual (Early Access)
            </button>
          </div>
        </div>
      </div>

      {/* Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PRICING_TIERS.map((tier) => {
          const isRecommended = tier.id === activeTeam.recommendedId;
          return (
            <div
              key={tier.id}
              className={`p-7 rounded-3xl border flex flex-col justify-between transition-all ${
                isRecommended
                  ? "bg-navy-deep text-white border-navy-deep shadow-[var(--shadow-modal)] scale-[1.01]"
                  : "bg-white text-ink border-border shadow-[var(--shadow-card)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[20px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                    {tier.name}
                  </h2>
                  {isRecommended && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cobalt text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <p
                  className={`text-[13.5px] mt-2 leading-relaxed ${
                    isRecommended ? "text-slate-light" : "text-slate"
                  }`}
                >
                  {tier.tagline}
                </p>
                <div className="mt-6 pb-6 border-b border-current/10">
                  <div className="text-2xl font-extrabold">
                    {tier.id === "enterprise" ? "Custom" : billing === "annual" ? "Early Access" : "Flexible"}
                  </div>
                  <div
                    className={`text-[12px] mt-1 ${
                      isRecommended ? "text-slate-light" : "text-slate"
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
                href={`${tier.ctaHref}&team=${teamSize}&billing=${billing}`}
                className={`mt-8 w-full py-2.5 rounded-xl text-center font-semibold text-[14px] transition-colors ${
                  isRecommended
                    ? "bg-cobalt hover:bg-cobalt-hover text-white"
                    : "bg-cream hover:bg-sand text-ink border border-sand-dark"
                }`}
              >
                {tier.ctaLabel}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Optional Add-Ons */}
      <div className="p-7 sm:p-8 rounded-3xl bg-sand border border-sand-dark">
        <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-cobalt">
          <Sparkles className="w-4 h-4" />
          Planned Platform Add-Ons
        </div>
        <h3 className="text-2xl font-bold text-ink mt-1.5" style={{ fontFamily: "var(--font-heading)" }}>
          Expand FlowOps as your operations mature
        </h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADDONS.map((addon) => (
            <div key={addon.title} className="p-5 rounded-2xl bg-white border border-border">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-bold text-ink">{addon.title}</span>
                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-lavender text-indigo">
                  {addon.status}
                </span>
              </div>
              <p className="text-[13.5px] text-slate mt-2 leading-relaxed">{addon.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
