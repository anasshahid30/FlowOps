export interface ResourceArticle {
  slug: string;
  title: string;
  category:
    | "Service Business Management"
    | "Scheduling"
    | "Customer Management"
    | "Employee Coordination"
    | "Pricing & Estimating"
    | "Invoicing & Payments"
    | "Customer Retention"
    | "Operational Automation";
  readingTime: string;
  summary: string;
  sections: { id: string; heading: string; body: string[] }[];
  relatedSlugs: string[];
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: "organizing-service-business-operations",
    title: "How to Replace Spreadsheets and Chat Threads with One Service Operations Workflow",
    category: "Service Business Management",
    readingTime: "6 min read",
    summary:
      "A practical framework for connecting customer intake, bookings, technician tasks, payments, and reviews without overcomplicating your day.",
    sections: [
      {
        id: "why-disconnected-tools-break",
        heading: "Why disconnected tools break as soon as you grow past 3 technicians",
        body: [
          "Most service businesses start with a phone, a WhatsApp group, and a spreadsheet. That works when one owner dispatches two jobs a day—but the moment you cross 10 bookings a week, context starts slipping.",
          "Addresses get typed twice, technicians arrive without special access instructions, and nobody is 100% sure which cash or bank-transfer jobs were actually settled.",
        ],
      },
      {
        id: "the-seven-part-backbone",
        heading: "The 7-part operational backbone every service company needs",
        body: [
          "A durable service operation connects seven core records: Customers, Services, Bookings, Employees, Tasks, Payments, and Reviews. When each booking links to a real customer and service, downstream tasks and payments inherit that context automatically.",
          "Instead of chasing status updates by phone, coordinators glance at a Kanban board and dashboard summary to see what is Pending, In Progress, or Completed.",
        ],
      },
      {
        id: "rollout-without-disruption",
        heading: "Rolling out structured operations without slowing down your team",
        body: [
          "Start by standardizing your top 10–15 services with realistic durations and clear pricing. Next, import active customers and technician specializations so dispatchers can book and assign in under a minute.",
        ],
      },
    ],
    relatedSlugs: ["dispatch-scheduling-playbook", "employee-task-coordination"],
  },
  {
    slug: "dispatch-scheduling-playbook",
    title: "Scheduling Without Double-Bookings: Time Windows, Durations, and Buffer Rules",
    category: "Scheduling",
    readingTime: "5 min read",
    summary:
      "Learn how standardized service durations and visual calendar views prevent technician overload and late arrivals.",
    sections: [
      {
        id: "duration-first-scheduling",
        heading: "Estimate job duration before promising an arrival window",
        body: [
          "Overbooking happens when every appointment is treated as a generic 1-hour slot. An AC general service takes 60 minutes, while a master chemical overhaul takes 120 minutes and a full home deep clean takes 360 minutes.",
          "By anchoring every service in your catalog with an estimated duration in minutes, your dispatchers immediately see how much real capacity remains in the day.",
        ],
      },
      {
        id: "calendar-plus-status",
        heading: "Pair your calendar view with clear booking statuses",
        body: [
          "Separating Pending, Confirmed, In Progress, Completed, and Cancelled bookings keeps your schedule honest. Confirmed jobs lock in technician time; Pending jobs signal that follow-up is still needed.",
        ],
      },
    ],
    relatedSlugs: ["organizing-service-business-operations", "employee-task-coordination"],
  },
  {
    slug: "building-a-service-crm",
    title: "Building a Service CRM That Actually Helps Field Technicians",
    category: "Customer Management",
    readingTime: "4 min read",
    summary:
      "What information belongs in a service customer profile—and how linking bookings and reviews turns first-time callers into repeat clients.",
    sections: [
      {
        id: "beyond-name-and-number",
        heading: "Go beyond name and phone number",
        body: [
          "In field services, the property matters as much as the person. Storing street address, city, and recurring site notes inside the customer record prevents drivers and technicians from calling the office for directions.",
        ],
      },
      {
        id: "history-drives-trust",
        heading: "Use booking and review history to personalize repeat visits",
        body: [
          "When a customer calls back six months later, seeing their previous service, total amount, and past rating lets your team respond with immediate confidence.",
        ],
      },
    ],
    relatedSlugs: ["customer-retention-reviews", "organizing-service-business-operations"],
  },
  {
    slug: "employee-task-coordination",
    title: "Coordinating Field Teams: Specializations, Availability, and Kanban Task Boards",
    category: "Employee Coordination",
    readingTime: "5 min read",
    summary:
      "How breaking bookings into prioritized tasks with clear assignees eliminates dropped handoffs on multi-step jobs.",
    sections: [
      {
        id: "specialization-matching",
        heading: "Match tasks to specializations, not just whoever picks up the phone",
        body: [
          "Tracking each employee's primary trade—HVAC, Plumbing, Electrical, Deep Cleaning, Pest Control—plus live Available / Busy / On Leave status ensures complex jobs go to qualified specialists.",
        ],
      },
      {
        id: "kanban-clarity",
        heading: "Why a 3-column Kanban board works for field operations",
        body: [
          "Moving tasks from Pending to In Progress to Completed gives office coordinators an instant pulse on daily execution, while priority badges (Low, Medium, High, Urgent) keep emergencies at the top.",
        ],
      },
    ],
    relatedSlugs: ["dispatch-scheduling-playbook", "operational-automation-roadmap"],
  },
  {
    slug: "service-catalog-pricing-guide",
    title: "How to Structure a Service Catalog for Faster Quotes and Consistent Margins",
    category: "Pricing & Estimating",
    readingTime: "5 min read",
    summary:
      "Replace ad-hoc guessing with clear service packages, base rates, and scope descriptions your whole team can quote consistently.",
    sections: [
      {
        id: "standardize-common-jobs",
        heading: "Turn 80% of your repeat work into standardized catalog items",
        body: [
          "Even when custom contracting work needs bespoke estimates, most service businesses repeat the same core offerings every week. Standardizing their scope, price, and estimated duration speeds up booking intake dramatically.",
        ],
      },
      {
        id: "clear-scope-prevents-disputes",
        heading: "Clear scope descriptions prevent post-job billing friction",
        body: [
          "Documenting exactly what is included in a service—such as filter washing, pressure checks, or chemical sanitization—protects both the customer and your technician.",
        ],
      },
    ],
    relatedSlugs: ["clean-payment-reconciliation", "organizing-service-business-operations"],
  },
  {
    slug: "clean-payment-reconciliation",
    title: "Tracking Cash, Card, and Bank Transfers Without Losing Revenue",
    category: "Invoicing & Payments",
    readingTime: "4 min read",
    summary:
      "Best practices for tying every collected and pending payment directly to its booking ID so nothing goes unbilled.",
    sections: [
      {
        id: "tie-payments-to-bookings",
        heading: "Never log a payment without a booking reference",
        body: [
          "Orphan bank transfers and cash envelopes are the fastest way for revenue to leak. Requiring every payment record to reference a valid booking ID keeps your ledger auditable.",
        ],
      },
      {
        id: "separate-paid-from-pending",
        heading: "Separate Paid revenue from Pending and Failed attempts",
        body: [
          "Your revenue dashboard should only count verified Paid transactions while surfacing Pending and Failed payments in a dedicated follow-up queue.",
        ],
      },
    ],
    relatedSlugs: ["service-catalog-pricing-guide", "customer-retention-reviews"],
  },
  {
    slug: "customer-retention-reviews",
    title: "Using Post-Job Reviews to Improve Quality and Win Repeat Bookings",
    category: "Customer Retention",
    readingTime: "4 min read",
    summary:
      "How tracking one verified 1–5 star review per completed booking helps you spot low ratings early and reward great teams.",
    sections: [
      {
        id: "one-review-per-booking",
        heading: "Tie every rating to a real booking and customer",
        body: [
          "Anonymous feedback is hard to act on. When a 1–5 star review links directly to a specific booking, you immediately know which service, date, and crew were involved.",
        ],
      },
      {
        id: "act-on-low-ratings",
        heading: "Follow up on 1–2 star ratings within 24 hours",
        body: [
          "Filtering low ratings in your reviews dashboard lets managers call dissatisfied clients proactively—often turning a bad experience into a retained customer.",
        ],
      },
    ],
    relatedSlugs: ["building-a-service-crm", "clean-payment-reconciliation"],
  },
  {
    slug: "operational-automation-roadmap",
    title: "Where Service Automation Matters Most (and Where Human Judgment Wins)",
    category: "Operational Automation",
    readingTime: "5 min read",
    summary:
      "Identify the repetitive handoffs worth automating first—from booking-to-task generation to post-completion review prompts.",
    sections: [
      {
        id: "automate-handoffs",
        heading: "Automate repetitive handoffs, not customer empathy",
        body: [
          "The highest-leverage automations in a service business are internal: generating standard task checklists when a service is booked, flagging overdue tasks, and prompting for feedback after completion.",
        ],
      },
      {
        id: "clean-data-first",
        heading: "Automation only works on clean relational data",
        body: [
          "Before automating reminders or recurring schedules, make sure customers, services, bookings, employees, and payments live in one structured system.",
        ],
      },
    ],
    relatedSlugs: ["employee-task-coordination", "organizing-service-business-operations"],
  },
];

export const GENERAL_FAQS: { category: string; q: string; a: string }[] = [
  {
    category: "About FlowOps",
    q: "What does FlowOps do?",
    a: "FlowOps is a service business management platform that connects customer records, service catalogs, bookings, employee rosters, Kanban task tracking, payment records, and customer reviews in one unified workspace.",
  },
  {
    category: "About FlowOps",
    q: "Who is FlowOps built for?",
    a: "FlowOps is designed for independent service providers, growing local service companies, multi-technician field teams, and commercial facility/property maintenance contractors across industries like HVAC, plumbing, electrical, cleaning, landscaping, pest control, and home repair.",
  },
  {
    category: "Operations & Scheduling",
    q: "How do businesses use FlowOps day-to-day?",
    a: "Coordinators create or look up a customer, schedule a booking from the service catalog, break the job into tasks assigned to available employees on the Kanban board, record Cash/Card/Bank Transfer payments, and log post-job customer reviews.",
  },
  {
    category: "Customer & Employee Management",
    q: "How are customer and employee records organized?",
    a: "Customers are stored with contact details, street address, city, active status, and linked booking/review history. Employees are tracked with specialization, job title, employment type, joining date, and live availability (Available, Busy, On Leave).",
  },
  {
    category: "Payments & Security",
    q: "How does FlowOps handle payments and data integrity?",
    a: "Every payment is linked to a valid booking in a relational MySQL database with foreign-key constraints, preventing orphan payments or accidental deletion of active customer/booking histories.",
  },
  {
    category: "Access & Plans",
    q: "Which features are live today versus on the roadmap?",
    a: "Today, the core operational workspace—Dashboard, Customers, Services, Bookings (Table & Calendar), Employees, Tasks (Kanban), Payments, and Reviews—is live and backed by MySQL. Self-service Online Booking, Quotes & Estimates, PDF Invoicing, Customer Portal, Technician Mobile Workspace, and Workflow Automation are clearly marked as planned capabilities.",
  },
  {
    category: "Access & Plans",
    q: "How do SaaS plans and subscriptions work?",
    a: "Commercial pricing tiers (Starter, Growth, Business, Enterprise) are currently in pre-launch configuration. You can explore the planned tier structure on the Pricing page or contact us for early access and a live walkthrough.",
  },
];

export function getArticleBySlug(slug: string): ResourceArticle | undefined {
  return RESOURCE_ARTICLES.find((a) => a.slug === slug);
}
