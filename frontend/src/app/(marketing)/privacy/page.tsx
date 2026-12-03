import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy — FlowOps",
  description: "FlowOps privacy policy and data handling principles.",
};

export default function PrivacyPage() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-ivory">
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-[var(--radius-xl)] border border-border">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="text-3xl font-extrabold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-4 text-[14.5px] text-slate leading-relaxed">
          <p>
            FlowOps is committed to protecting the operational and customer data stored within your
            service business workspace.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">1. Operational Data</h2>
          <p>
            Customer profiles, service catalogs, bookings, employee records, tasks, payments, and
            reviews entered in the FlowOps application are stored in your configured relational
            MySQL database.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">2. Marketing Contact Inquiries</h2>
          <p>
            Information entered into the public contact form is validated in the browser. No
            third-party tracking or external data resale is performed.
          </p>
          <h2 className="text-[17px] font-bold text-ink pt-2">3. Questions</h2>
          <p>
            For questions regarding data handling or deployment, reach out via the Contact page.
          </p>
        </div>
      </div>
    </section>
  );
}
