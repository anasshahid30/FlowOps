import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ContactForm } from "@/components/marketing/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Book a Demo — FlowOps",
  description:
    "Get in touch with the FlowOps team to request early access, book a product walkthrough, or ask technical questions.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="pt-12 pb-14 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="max-w-2xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Get in Touch
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Book a FlowOps demo or ask us a question.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Tell us about your service trade, team size, and operational goals—or jump straight
              into the live FlowOps workspace.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="p-7 rounded-[var(--radius-xl)] bg-white border border-border">
              <h2 className="text-[18px] font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
                Prefer to explore the app right now?
              </h2>
              <p className="text-[14px] text-slate mt-2 leading-relaxed">
                You can open the live FlowOps business workspace immediately to inspect the
                Dashboard, Customers, Services, Bookings, Employees, Tasks, and Payments modules.
              </p>
              <Link
                href="/dashboard"
                className="mt-5 inline-block px-5 py-2.5 rounded-[var(--radius-md)] bg-ink text-white text-[14px] font-semibold hover:bg-ink-hover transition-colors"
              >
                Open Live Workspace →
              </Link>
            </div>
            <div className="p-7 rounded-[var(--radius-xl)] bg-white border border-border">
              <h3 className="text-[16px] font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
                Helpful Links
              </h3>
              <ul className="mt-3 space-y-2 text-[14px]">
                <li><Link href="/features" className="text-indigo hover:underline">Explore all platform features</Link></li>
                <li><Link href="/industries" className="text-indigo hover:underline">Browse supported industries</Link></li>
                <li><Link href="/faq" className="text-indigo hover:underline">Read frequently asked questions</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
