import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "About FlowOps — Mission & Product Vision",
  description:
    "Learn about FlowOps' mission to give field and commercial service businesses one calm, relational operational platform.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: "About FlowOps" }]} />
          <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
            Our Mission
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Bringing operational clarity to the businesses that keep homes and buildings running.
          </h1>
          <p className="text-[16.5px] text-slate mt-5 leading-relaxed">
            FlowOps is built around a simple observation: service businesses do essential,
            hands-on work every day, yet most run on a patchwork of chat messages, spreadsheets,
            and disconnected tools.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="p-8 rounded-[var(--radius-xl)] bg-white border border-border">
            <div className="flex items-center gap-2 text-indigo font-bold text-[13px] uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              Product Vision
            </div>
            <h2 className="text-2xl font-bold text-ink mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              One connected operational backbone
            </h2>
            <p className="text-[15px] text-slate mt-3 leading-relaxed">
              Our goal is to unify the entire service lifecycle—from attracting customers and
              capturing requests to quoting, scheduling bookings, assigning specialized employees,
              completing tasks, issuing invoices, collecting payments, and earning verified reviews.
            </p>
            <ul className="mt-6 space-y-3 text-[14.5px] text-slate">
              {[
                "Live today: Customer CRM, Service Catalog, Bookings & Calendar, Employee Directory, Kanban Tasks, Payment Ledger, Reviews, and Executive Dashboard.",
                "Planned next: Self-service Online Booking, Quotes & Estimates, PDF Invoicing, Technician Mobile Workspace, Customer Portal, and Workflow Automation.",
                "Built on a relational MySQL + FastAPI + Next.js foundation focused on data integrity and speed.",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/features"
                className="px-5 py-2.5 rounded-[var(--radius-md)] bg-indigo hover:bg-indigo-hover text-white text-[14px] font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                Explore Features <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-[var(--radius-md)] border border-border bg-ivory hover:bg-white text-ink text-[14px] font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
