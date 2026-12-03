import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  AnimatedCounter,
  RevealSection,
} from "@/components/marketing/MotionPrimitives";
import { HeroLayeredComposition } from "@/components/marketing/ProductMockups";
import { WorkflowShowcase } from "@/components/marketing/WorkflowShowcase";
import { IndustrySpotlight } from "@/components/marketing/IndustrySpotlight";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";
import { GENERAL_FAQS, RESOURCE_ARTICLES } from "@/data/marketing/resources-data";

export const metadata: Metadata = {
  title: "FlowOps — Service Business Management & Automation Platform",
  description:
    "Run your service business with clarity. Connect customer records, scheduling, technician tasks, payments, and verified reviews in one operational platform.",
  openGraph: {
    title: "FlowOps — Service Business Management & Automation Platform",
    description:
      "Connect customer records, scheduling, technician tasks, payments, and verified reviews in one operational platform.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div>
      {/* 1. ART-DIRECTED ASYMMETRIC HERO WITH REAL DOCUMENTARY PHOTOGRAPHY */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-cream border-b border-sand-dark overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sand-dark text-[12px] font-bold uppercase tracking-[0.12em] text-navy-deep mb-7">
              <span className="w-2 h-2 rounded-full bg-emerald" />
              Built for Home &amp; Commercial Service Teams
            </div>

            <h1
              className="text-[44px] sm:text-[58px] lg:text-[66px] font-extrabold text-navy-deep tracking-[-0.035em] leading-[1.01]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Run every job.
              <br />
              Dispatch your crew.
              <br />
              <span
                className="italic font-semibold text-cobalt"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Get paid on time.
              </span>
            </h1>

            <p className="text-[18px] text-slate mt-6 leading-[1.6] max-w-[46ch]">
              Replace scattered WhatsApp threads, paper job sheets, and forgotten
              invoices. FlowOps gives service owners one reliable system from
              customer intake to final payment and review.
            </p>

            {/* Primary CTA Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-lg">
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white font-semibold text-[15px] shadow-sm transition-all flex items-center justify-center gap-2"
              >
                Book a Walkthrough
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="px-6 py-3.5 rounded-xl bg-white border border-sand-dark hover:border-navy-deep/40 text-navy-deep font-semibold text-[15px] transition-colors text-center"
              >
                Open Live Workspace
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-navy-deep/80">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald" />
                7 live MySQL-backed modules
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald" />
                60+ service niches supported
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroLayeredComposition />
          </div>
        </div>
      </section>

      {/* 2. QUIET TRADE CREDIBILITY BAR */}
      <section className="py-7 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate">
            Designed for field &amp; facility trades
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-[14px] font-semibold text-navy-deep">
            <span>HVAC &amp; Cooling</span>
            <span className="text-sand-dark">•</span>
            <span>Plumbing</span>
            <span className="text-sand-dark">•</span>
            <span>Electrical</span>
            <span className="text-sand-dark">•</span>
            <span>Cleaning &amp; Janitorial</span>
            <span className="text-sand-dark">•</span>
            <span>Roofing &amp; Contracting</span>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE WORKFLOW SHOWCASE (WARM SAND) */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-sand border-b border-sand-dark">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl mb-12">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
              How FlowOps Connects Your Day
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-navy-deep mt-2.5 tracking-[-0.025em] leading-[1.08]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              One continuous workflow from{" "}
              <span
                className="italic font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                booking
              </span>{" "}
              to paid review.
            </h2>
          </RevealSection>

          <WorkflowShowcase />
        </div>
      </section>

      {/* 4. PHOTO-LED EDITORIAL SPLIT A: HVAC / SCHEDULING & CUSTOMER CRM */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <RevealSection className="lg:col-span-6 relative pb-6">
            <div className="rounded-3xl overflow-hidden border border-border shadow-[0_24px_60px_rgba(18,30,49,0.12)] aspect-[4/3]">
              <img
                src="/images/marketing/hvac-tech.jpg"
                alt="HVAC technician servicing a residential and commercial outdoor unit"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Dispatch Card */}
            <div className="mt-4 sm:mt-0 sm:absolute -bottom-2 -right-3 w-full sm:w-80 rounded-2xl bg-white border border-border p-4 shadow-[0_18px_45px_rgba(18,30,49,0.14)]">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-cobalt flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  Scheduled Job
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-bg text-emerald">
                  In Progress
                </span>
              </div>
              <div className="text-[15px] font-bold text-navy-deep mt-1.5">
                AC Compressor &amp; Coil Check
              </div>
              <div className="text-[12.5px] text-slate mt-1 flex items-center justify-between">
                <span>Customer: Kamran Tariq</span>
                <span className="inline-flex items-center gap-1 font-semibold text-navy-deep">
                  <Clock className="w-3 h-3" /> 90m
                </span>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-6 space-y-5">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
              Customer CRM &amp; Dispatch
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-deep tracking-[-0.025em] leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Send every technician with the full property history in hand.
            </h2>
            <p className="text-[16.5px] text-slate leading-[1.65] max-w-[46ch]">
              When a repeat client calls about a unit or leak, your coordinator sees
              their street address, past bookings, special access instructions, and
              standard service durations in seconds—before anyone gets in a truck.
            </p>
            <ul className="space-y-3 text-[15px] text-navy-deep/90 pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                <span>Table and calendar booking views prevent double-booked windows</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                <span>Standardized Service Catalog rates feed booking totals automatically</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                <span>Specialization tags keep HVAC, plumbing, and electrical teams aligned</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/features/scheduling-and-calendar"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-cobalt hover:underline"
              >
                Explore Scheduling &amp; CRM <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. PHOTO-LED EDITORIAL SPLIT B: CLEANING / FIELD QUALITY & REVIEWS */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-cream border-b border-sand-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <RevealSection className="lg:col-span-6 space-y-5">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
              Task Execution &amp; Service Quality
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-deep tracking-[-0.025em] leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Finish every checklist.{" "}
              <span
                className="italic font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Earn the five-star review.
              </span>
            </h2>
            <p className="text-[16.5px] text-slate leading-[1.65] max-w-[46ch]">
              Break multi-room deep cleans or multi-stage repairs into clear Kanban
              tasks with priorities and due dates. Once completed, log Cash, Card, or
              Bank Transfer payments and tie verified 1–5 star ratings straight to the job.
            </p>
            <div className="pt-2 flex flex-wrap gap-6">
              <Link
                href="/features/task-management"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-cobalt hover:underline"
              >
                Explore Task Kanban <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/features/payments"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy-deep hover:text-cobalt transition-colors"
              >
                Explore Payments &amp; Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-6 relative pb-6">
            <div className="rounded-3xl overflow-hidden border border-sand-dark shadow-[0_24px_60px_rgba(18,30,49,0.12)] aspect-[4/3]">
              <img
                src="/images/marketing/cleaning-pro.jpg"
                alt="Home cleaning specialist sanitizing a sunlit modern residential kitchen"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Review & Task Card */}
            <div className="mt-4 sm:mt-0 sm:absolute -bottom-2 -left-3 w-full sm:w-80 rounded-2xl bg-white border border-border p-4 shadow-[0_18px_45px_rgba(18,30,49,0.14)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-marigold">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-marigold" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-bg text-emerald">
                  Task Completed
                </span>
              </div>
              <p className="text-[13px] text-navy-deep font-medium mt-2 leading-snug">
                “Team arrived right on schedule, followed every kitchen checklist note,
                and left the counters spotless.”
              </p>
              <div className="text-[11.5px] text-slate mt-2">
                Verified Review · Linked to Booking #118
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 6. HIGH-CONTRAST DEEP MARITIME NAVY BAND: NUMBERS, WORKSPACES & TRADES */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-navy-deep text-white">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Top Row: Oversized Typographic Numbers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/10">
            <div className="lg:col-span-6">
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-marigold">
                Built on Real Operational Data
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold mt-2.5 tracking-[-0.025em] leading-[1.1]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                One relational platform designed for owners, crews, and clients.
              </h2>
            </div>
            <div className="lg:col-span-6 grid grid-cols-3 gap-6">
              <div>
                <div
                  className="text-4xl sm:text-5xl font-extrabold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <AnimatedCounter target={7} />
                </div>
                <div className="text-[13px] text-slate-light mt-1">
                  Live MySQL Modules
                </div>
              </div>
              <div>
                <div
                  className="text-4xl sm:text-5xl font-extrabold text-marigold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <AnimatedCounter target={60} suffix="+" />
                </div>
                <div className="text-[13px] text-slate-light mt-1">
                  Service Niches
                </div>
              </div>
              <div>
                <div
                  className="text-4xl sm:text-5xl font-extrabold text-emerald"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <AnimatedCounter target={870} />
                </div>
                <div className="text-[13px] text-slate-light mt-1">
                  Demo Records Live
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Asymmetric Workspaces + Real Trade Photo Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-ink-light border border-white/10 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-emerald">
                  <ShieldCheck className="w-4 h-4" />
                  Live Workspace Today
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-bold mt-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Business Operations Workspace
                </h3>
                <p className="text-[15.5px] text-slate-light mt-3 leading-relaxed max-w-[48ch]">
                  Manage Customer CRM, Service Catalog, Bookings, Employee
                  Availability, Kanban Tasks, Payment Ledger, Reviews, and Executive
                  Dashboard metrics in one place.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="px-5 py-3 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white text-[14.5px] font-semibold transition-colors inline-flex items-center gap-2"
                >
                  Open Live Workspace <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/features"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[14.5px] font-medium transition-colors"
                >
                  Explore All Features
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <img
                  src="/images/marketing/plumber-pipe.jpg"
                  alt="Plumber hands adjusting a brass pipe fitting"
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-white/15"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-marigold">
                    <Sparkles className="w-3 h-3" /> Planned Roadmap
                  </span>
                  <h3 className="text-[18px] font-bold mt-1">Technician Mobile View</h3>
                  <p className="text-[13px] text-slate-light mt-1">
                    Field schedules, site instructions &amp; job completion updates.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <img
                  src="/images/marketing/hvac-repair.jpg"
                  alt="HVAC technician inspecting rooftop condenser gauges"
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-white/15"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-marigold">
                    <Layers className="w-3 h-3" /> Planned Roadmap
                  </span>
                  <h3 className="text-[18px] font-bold mt-1">Self-Service Client Portal</h3>
                  <p className="text-[13px] text-slate-light mt-1">
                    Online requests, quote approvals, invoices &amp; direct reviews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE PHOTO-LED INDUSTRY SPOTLIGHT */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl mb-10">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
              Industry Directory
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-navy-deep mt-2.5 tracking-[-0.025em] leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Built around the real workflows of your trade.
            </h2>
          </RevealSection>

          <IndustrySpotlight />
        </div>
      </section>

      {/* 8. EDUCATIONAL RESOURCES + HONEST PROOF & FAQ SPLIT (WARM SAND) */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-sand border-b border-sand-dark">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Operational Guides Strip */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
                  Operations Playbooks
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-navy-deep mt-1.5 tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Practical guides for service operators
                </h2>
              </div>
              <Link
                href="/resources"
                className="text-[14px] font-semibold text-cobalt hover:underline inline-flex items-center gap-1"
              >
                Visit Resource Center <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {RESOURCE_ARTICLES.slice(0, 3).map((art) => (
                <Link
                  key={art.slug}
                  href={`/resources/${art.slug}`}
                  className="group p-6 rounded-2xl bg-white border border-border hover:border-cobalt/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cobalt">
                      {art.category} · {art.readingTime}
                    </div>
                    <h3
                      className="text-[17px] font-bold text-navy-deep mt-2.5 group-hover:text-cobalt transition-colors leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {art.title}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border-light text-[13px] font-semibold text-navy-deep inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cobalt" />
                    Read playbook →
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Honest Proof & FAQ Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8 border-t border-sand-dark">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-cobalt">
                Transparency First
              </span>
              <h2
                className="text-3xl font-bold text-navy-deep tracking-[-0.025em] leading-[1.12]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Clear answers before you commit.
              </h2>
              <p className="text-[15.5px] text-slate leading-relaxed">
                We never invent customer logos or fake endorsements. Verified partner
                stories will be published here as commercial rollouts complete.
              </p>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-cobalt hover:underline"
              >
                Compare Pricing &amp; Capabilities <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={GENERAL_FAQS.slice(0, 5)} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CONVERSION BAND */}
      <CtaSection />
    </div>
  );
}
