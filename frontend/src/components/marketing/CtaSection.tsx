import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection({
  title = "Bring calm, connected operations to your service business",
  subtitle = "Explore the live FlowOps workspace or schedule a walkthrough tailored to your trade and team size.",
  primaryLabel = "Get Started / Book a Demo",
  primaryHref = "/contact",
  secondaryLabel = "Open Live Workspace",
  secondaryHref = "/dashboard",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto rounded-3xl bg-navy-deep text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        <div
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-cobalt/25 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-marigold">
            Get Started With FlowOps
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] mt-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {title}
          </h2>
          <p className="text-[16px] text-slate-light mt-4 leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="px-6 py-3.5 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white font-semibold text-[15px] transition-colors flex items-center gap-2"
            >
              {primaryLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={secondaryHref}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-[15px] transition-colors"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
