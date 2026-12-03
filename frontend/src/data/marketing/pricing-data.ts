export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  priceSubtext: string;
  recommended?: boolean;
  ctaLabel: string;
  ctaHref: string;
  highlights: string[];
}

export interface ComparisonRow {
  feature: string;
  category: string;
  availability: "Live" | "Planned";
  starter: string;
  growth: string;
  business: string;
  enterprise: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo operators and small teams getting off spreadsheets.",
    priceLabel: "Early Access",
    priceSubtext: "Pricing finalized at commercial launch",
    ctaLabel: "Request Early Access",
    ctaHref: "/contact?plan=starter",
    highlights: [
      "Customer CRM & Service Catalog",
      "Bookings Table & Calendar",
      "Task Kanban Board",
      "Payment & Review Logging",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For growing local teams coordinating multiple technicians daily.",
    priceLabel: "Early Access",
    priceSubtext: "Pricing finalized at commercial launch",
    recommended: true,
    ctaLabel: "Book a Demo",
    ctaHref: "/contact?plan=growth",
    highlights: [
      "Everything in Starter",
      "Expanded Employee Roster & Specializations",
      "Live Dashboard Revenue & Status Analytics",
      "Planned: Quotes & Online Booking",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For established service companies managing high job volume.",
    priceLabel: "Early Access",
    priceSubtext: "Pricing finalized at commercial launch",
    ctaLabel: "Book a Demo",
    ctaHref: "/contact?plan=business",
    highlights: [
      "Everything in Growth",
      "Multi-Trade Team Coordination",
      "Planned: Digital Invoicing & Customer Portal",
      "Planned: Workflow Automation Rules",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For multi-location & commercial service organizations.",
    priceLabel: "Custom",
    priceSubtext: "Tailored onboarding & deployment",
    ctaLabel: "Contact Sales",
    ctaHref: "/contact?plan=enterprise",
    highlights: [
      "Multi-Location Architecture",
      "Dedicated Onboarding & Schema Migration",
      "Custom Reporting & Role Workspaces",
      "Priority Technical Support",
    ],
  },
];

export const PRICING_COMPARISON: ComparisonRow[] = [
  {
    feature: "Team Users & Roles",
    category: "Users",
    availability: "Planned",
    starter: "Up to 3 users",
    growth: "Up to 15 users",
    business: "Up to 50 users",
    enterprise: "Unlimited",
  },
  {
    feature: "Customer Management (CRM)",
    category: "Operations",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Service Catalog & Pricing",
    category: "Operations",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Booking Management & Calendar",
    category: "Scheduling",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Employee Directory & Availability",
    category: "Team",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Kanban Task Management",
    category: "Execution",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Payment Ledger & Status Tracking",
    category: "Finance",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Customer Reviews & Ratings",
    category: "Relationships",
    availability: "Live",
    starter: "Included",
    growth: "Included",
    business: "Included",
    enterprise: "Included",
  },
  {
    feature: "Executive Dashboard & Reporting",
    category: "Reporting",
    availability: "Live",
    starter: "Standard KPIs",
    growth: "Full Dashboard",
    business: "Full Dashboard",
    enterprise: "Custom Analytics",
  },
  {
    feature: "Quotes & Estimates Pipeline",
    category: "Sales",
    availability: "Planned",
    starter: "Roadmap",
    growth: "Roadmap",
    business: "Roadmap",
    enterprise: "Roadmap",
  },
  {
    feature: "Digital Invoicing",
    category: "Finance",
    availability: "Planned",
    starter: "Roadmap",
    growth: "Roadmap",
    business: "Roadmap",
    enterprise: "Roadmap",
  },
  {
    feature: "Workflow Automation",
    category: "Automation",
    availability: "Planned",
    starter: "—",
    growth: "Roadmap",
    business: "Roadmap",
    enterprise: "Roadmap",
  },
  {
    feature: "Self-Service Customer Portal",
    category: "Relationships",
    availability: "Planned",
    starter: "—",
    growth: "Roadmap",
    business: "Roadmap",
    enterprise: "Roadmap",
  },
  {
    feature: "Support & Onboarding",
    category: "Support",
    availability: "Planned",
    starter: "Email & Docs",
    growth: "Priority Email",
    business: "Guided Onboarding",
    enterprise: "Dedicated Support",
  },
];
