import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Wrench } from "lucide-react";
import { INDUSTRIES_DATA, getIndustryBySlug } from "@/data/marketing/industries-data";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ProductMockup } from "@/components/marketing/ProductMockups";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((ind) => ({ industry: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry } = await params;
  const item = getIndustryBySlug(industry);
  if (!item) return { title: "Industry Not Found — FlowOps" };

  return {
    title: `${item.name} Software — FlowOps`,
    description: item.shortDescription,
    openGraph: {
      title: `${item.heroTitle} | FlowOps`,
      description: item.shortDescription,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  const item = getIndustryBySlug(industry);
  if (!item) notFound();

  const related = item.relatedSlugs
    .map((slug) => getIndustryBySlug(slug))
    .filter((ind): ind is NonNullable<typeof ind> => Boolean(ind));

  return (
    <div>
      {/* 1. Industry Hero */}
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Industries", href: "/industries" },
              { label: item.name },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
                {item.category}
              </span>
              <h1
                className="text-3xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.heroTitle}
              </h1>
              <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
                {item.heroSubtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.niches.map((n) => (
                  <span
                    key={n}
                    className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-ivory border border-border text-ink"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="px-5 py-3 rounded-[var(--radius-md)] bg-indigo hover:bg-indigo-hover text-white font-semibold text-[14.5px] transition-colors flex items-center gap-2"
                >
                  Book a Demo for {item.name} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="px-5 py-3 rounded-[var(--radius-md)] border border-border bg-ivory hover:bg-white text-ink font-semibold text-[14.5px] transition-colors"
                >
                  Open Live Workspace
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ProductMockup type="bookings" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Challenges & How FlowOps Helps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-[var(--radius-xl)] bg-white border border-border">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-coral">
              Industry Challenges
            </span>
            <h2 className="text-[20px] font-bold text-ink mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              Where {item.name} teams lose time
            </h2>
            <ul className="mt-4 space-y-3 text-[14.5px] text-slate">
              {item.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral mt-2 flex-shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-[var(--radius-xl)] bg-ink text-white">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-periwinkle-light">
              How FlowOps Helps
            </span>
            <h2 className="text-[20px] font-bold mt-2" style={{ fontFamily: "var(--font-heading)" }}>
              Structured operations built for your trade
            </h2>
            <ul className="mt-4 space-y-3 text-[14.5px] text-white/85">
              {item.howFlowOpsHelps.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Workflows & Example Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Core workflows for {item.name}
            </h2>
            <div className="mt-6 space-y-4">
              {item.workflows.map((wf, idx) => (
                <div key={wf.title} className="p-5 rounded-[var(--radius-lg)] bg-ivory/60 border border-border">
                  <div className="text-[11.5px] font-mono font-bold text-indigo">
                    WORKFLOW 0{idx + 1}
                  </div>
                  <h3 className="text-[16px] font-bold text-ink mt-1">{wf.title}</h3>
                  <p className="text-[13.5px] text-slate mt-1">{wf.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Example service catalog items
            </h2>
            <div className="mt-6 space-y-4">
              {item.exampleServices.map((svc) => (
                <div
                  key={svc.name}
                  className="p-5 rounded-[var(--radius-lg)] border border-border bg-white flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-indigo" />
                      <h3 className="text-[15.5px] font-bold text-ink">{svc.name}</h3>
                    </div>
                    <p className="text-[13.5px] text-slate mt-1.5">{svc.note}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold px-2.5 py-1 rounded-full bg-lavender text-indigo whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5" />
                    {svc.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Coordination, Customer Needs, Billing */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-[var(--radius-xl)] bg-white border border-border">
            <h3 className="text-[17px] font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Scheduling & Team Coordination
            </h3>
            <p className="text-[14px] text-slate mt-2.5 leading-relaxed">{item.teamCoordination}</p>
          </div>
          <div className="p-6 rounded-[var(--radius-xl)] bg-white border border-border">
            <h3 className="text-[17px] font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Customer Management Needs
            </h3>
            <p className="text-[14px] text-slate mt-2.5 leading-relaxed">{item.customerNeeds}</p>
          </div>
          <div className="p-6 rounded-[var(--radius-xl)] bg-white border border-border">
            <h3 className="text-[17px] font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
              Quote & Payment Workflows
            </h3>
            <p className="text-[14px] text-slate mt-2.5 leading-relaxed">{item.quoteAndInvoiceFlow}</p>
          </div>
        </div>
      </section>

      {/* 5. Related Industries & FAQs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto space-y-14">
          {related.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-ink mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Related industries
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/industries/${rel.slug}`}
                    className="p-5 rounded-[var(--radius-lg)] border border-border bg-ivory/50 hover:bg-white hover:border-indigo/40 transition-all"
                  >
                    <div className="text-[16px] font-bold text-ink">{rel.name}</div>
                    <p className="text-[13px] text-slate mt-1.5">{rel.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {item.faqs.length > 0 && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-ink mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                {item.name} FAQs
              </h2>
              <FaqAccordion items={item.faqs} />
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
