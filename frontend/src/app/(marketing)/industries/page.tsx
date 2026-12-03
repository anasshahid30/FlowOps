import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { IndustryDirectoryClient } from "@/components/marketing/IndustryDirectoryClient";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Industries Directory — FlowOps for 60+ Service Niches",
  description:
    "Explore how FlowOps supports HVAC, plumbing, electrical, cleaning, landscaping, roofing, pest control, handyman, pool, and commercial maintenance businesses.",
};

export default function IndustriesPage() {
  return (
    <div>
      <section className="pt-12 pb-14 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Industries" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Industry Directory
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Software tailored to the way your trade actually works.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Browse 11 service categories and 60+ specialized niches—from residential HVAC and
              cleaning crews to multi-trade commercial facility maintenance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <IndustryDirectoryClient />
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
