import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service — FlowOps",
  description: "FlowOps platform terms of service.",
};

export default function TermsPage() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-ivory">
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-[var(--radius-xl)] border border-border">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />
        <h1 className="text-3xl font-extrabold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
          Terms of Service
        </h1>
        <div className="mt-6 space-y-4 text-[14.5px] text-slate leading-relaxed">
          <p>
            These Terms of Service govern access to the FlowOps public website and operational
            business workspace.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">1. Platform Use</h2>
          <p>
            FlowOps provides tools for service business scheduling, customer management, task
            coordination, payment tracking, and review management.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">2. Roadmap Capabilities</h2>
          <p>
            Features labeled as “Planned” or “Roadmap” on the website represent upcoming
            capabilities and are not yet active in the current software release.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">3. Commercial Terms</h2>
          <p>
            Commercial subscription terms, SLAs, and billing schedules will be finalized upon
            general availability.
          </p>
        </div>
      </div>
    </section>
  );
}
