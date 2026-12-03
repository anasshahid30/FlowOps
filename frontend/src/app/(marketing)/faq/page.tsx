import type { Metadata } from "next";
import { GENERAL_FAQS } from "@/data/marketing/resources-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "FAQs — FlowOps",
  description:
    "Answers to common questions about FlowOps features, scheduling, CRM, employee management, payments, security, and SaaS plans.",
};

export default function FaqPage() {
  return (
    <div>
      <section className="pt-12 pb-14 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
            Frequently Asked Questions
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Everything you need to know about FlowOps.
          </h1>
          <p className="text-[16px] text-slate mt-3">
            Clear answers on what FlowOps does today, how data is structured, and what is planned next.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-4xl mx-auto">
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
