import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Layers, UserCheck, Users, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Solutions — FlowOps for Every Service Team Stage",
  description:
    "See how FlowOps supports home service businesses, commercial contractors, solo operators, growing teams, and multi-team operations.",
};

const SOLUTIONS = [
  {
    id: "home-services",
    title: "Home Services",
    icon: Wrench,
    audience: "HVAC, Plumbing, Electrical, Cleaning, Pest Control & Handyman",
    summary:
      "Manage residential appointments, street addresses, gate/access notes, technician dispatch, and same-day payment collection.",
    highlights: [
      "Service catalog with transparent pricing & minute durations",
      "Customer CRM linking repeat home visits",
      "1–5 star post-job review tracking",
    ],
    href: "/industries/hvac",
    cta: "Explore Home Service Industries",
  },
  {
    id: "commercial-services",
    title: "Commercial Services",
    icon: Building2,
    audience: "Facility Maintenance, Janitorial & Multi-Trade Contractors",
    summary:
      "Coordinate multi-step building maintenance, track bank transfer settlements, and keep commercial accounts organized.",
    highlights: [
      "Multi-task Kanban boards per commercial booking",
      "Cross-trade employee specialization directory",
      "Bank Transfer & Card payment reconciliation",
    ],
    href: "/industries/facility-maintenance",
    cta: "Explore Commercial Solutions",
  },
  {
    id: "small-businesses",
    title: "Small Businesses",
    icon: Users,
    audience: "Solo Operators & 1–4 Person Crews",
    summary:
      "Leave spreadsheets behind without adopting bloated enterprise software. Track every client, booking, and payment in minutes a day.",
    highlights: [
      "Fast booking & customer drawer workflows",
      "Clear daily schedule in Table & Calendar views",
      "Live revenue and pending task visibility",
    ],
    href: "/features",
    cta: "See Core Features",
  },
  {
    id: "growing-teams",
    title: "Growing Teams",
    icon: UserCheck,
    audience: "5–25 Technicians & Office Coordinators",
    summary:
      "Separate office dispatch from field task execution with specialization matching, live availability, and priority Kanban boards.",
    highlights: [
      "Available / Busy / On Leave status tracking",
      "High & Urgent task priority filtering",
      "Booking status breakdown across the whole crew",
    ],
    href: "/features/employee-management",
    cta: "Explore Team Management",
  },
  {
    id: "multi-team",
    title: "Multi-Team Operations",
    icon: Layers,
    audience: "Multi-Department & Multi-Trade Organizations",
    summary:
      "Run HVAC, plumbing, electrical, and cleaning divisions on a single relational database with unified reporting.",
    highlights: [
      "Category-organized service catalogs",
      "Multiple tasks & partial payments per booking",
      "Architected for future multi-workspace expansion",
    ],
    href: "/contact",
    cta: "Discuss Enterprise Deployment",
  },
];

export default function SolutionsPage() {
  return (
    <div>
      <section className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: "Solutions" }]} />
          <div className="max-w-3xl">
            <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
              Solutions by Stage & Sector
            </span>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-ink mt-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Built to grow from your first crew to multi-team operations.
            </h1>
            <p className="text-[16.5px] text-slate mt-4 leading-relaxed">
              Whether you run a single-trade residential team or a multi-service commercial
              contractor, FlowOps adapts to your operational complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto space-y-6">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.id}
                id={sol.id}
                className="scroll-mt-24 p-8 rounded-[var(--radius-xl)] bg-white border border-border shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[var(--radius-md)] bg-lavender text-indigo flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-indigo">
                      {sol.audience}
                    </span>
                  </div>
                  <h2
                    className="text-2xl sm:text-3xl font-bold text-ink mt-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {sol.title}
                  </h2>
                  <p className="text-[15px] text-slate mt-2.5 leading-relaxed">{sol.summary}</p>
                  <Link
                    href={sol.href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-indigo mt-5 hover:underline"
                  >
                    {sol.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="lg:col-span-5 p-6 rounded-[var(--radius-lg)] bg-ivory border border-border-light">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-ink mb-3">
                    Operational Highlights
                  </div>
                  <ul className="space-y-2.5 text-[14px] text-slate">
                    {sol.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
