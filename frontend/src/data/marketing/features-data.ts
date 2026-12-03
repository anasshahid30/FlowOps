export type FeatureStatus = "live" | "planned";

export interface FeatureItem {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | "Win More Jobs"
    | "Manage Operations"
    | "Complete Work"
    | "Get Paid"
    | "Build Customer Relationships"
    | "Grow the Business";
  status: FeatureStatus;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  capabilities: { title: string; detail: string }[];
  workflowSteps: { step: string; title: string; detail: string }[];
  benefits: string[];
  mockupType:
    | "dashboard"
    | "crm"
    | "bookings"
    | "employees"
    | "tasks"
    | "payments"
    | "portal"
    | "quotes";
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
}

export const FEATURE_CATEGORIES = [
  {
    name: "Win More Jobs" as const,
    description:
      "Capture incoming service requests, qualify leads, and turn inquiries into scheduled work without manual back-and-forth.",
    items: [
      { label: "Customer Requests", slug: "customer-requests", status: "planned" as const },
      { label: "Online Booking", slug: "online-booking", status: "planned" as const },
      { label: "Quotes & Estimates", slug: "quotes-and-estimates", status: "planned" as const },
    ],
  },
  {
    name: "Manage Operations" as const,
    description:
      "Keep customer records, service catalogs, bookings, and team availability synchronized in one operational workspace.",
    items: [
      { label: "Customer Management / CRM", slug: "customer-management", status: "live" as const },
      { label: "Service Catalog", slug: "service-management", status: "live" as const },
      { label: "Scheduling & Calendar", slug: "scheduling-and-calendar", status: "live" as const },
      { label: "Employee Management", slug: "employee-management", status: "live" as const },
    ],
  },
  {
    name: "Complete Work" as const,
    description:
      "Break every booking into clear tasks, assign the right technician, and track progress from dispatch to sign-off.",
    items: [
      { label: "Job Management", slug: "job-management", status: "live" as const },
      { label: "Task Management", slug: "task-management", status: "live" as const },
    ],
  },
  {
    name: "Get Paid" as const,
    description:
      "Record cash, card, and bank transfer payments against bookings, monitor pending balances, and keep revenue clear.",
    items: [
      { label: "Invoicing", slug: "invoicing", status: "planned" as const },
      { label: "Payments", slug: "payments", status: "live" as const },
    ],
  },
  {
    name: "Build Customer Relationships" as const,
    description:
      "Give clients visibility into their service history, collect verified post-job ratings, and earn repeat business.",
    items: [
      { label: "Customer Portal", slug: "customer-portal", status: "planned" as const },
      { label: "Reviews & Feedback", slug: "reviews-and-feedback", status: "live" as const },
    ],
  },
  {
    name: "Grow the Business" as const,
    description:
      "Track real-time revenue, booking status breakdowns, and team utilization so you can scale with confidence.",
    items: [
      { label: "Business Reporting", slug: "business-reporting", status: "live" as const },
      { label: "Workflow Automation", slug: "workflow-automation", status: "planned" as const },
    ],
  },
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    slug: "customer-management",
    title: "Customer Management & Service CRM",
    shortTitle: "Customer Management",
    category: "Manage Operations",
    status: "live",
    tagline: "Every customer profile, service address, and booking history in one structured directory.",
    description:
      "Maintain clean, searchable customer records with contact details, city/address data, active status, and linked booking & review history.",
    problem:
      "Service teams often scatter client phone numbers, addresses, and past job notes across WhatsApp threads, spreadsheets, and paper notebooks—leading to missed context and duplicate data entry.",
    solution:
      "FlowOps centralizes every customer in a relational CRM backed by MySQL. When a returning customer books again, your team immediately sees their address, past services, payment records, and review history.",
    capabilities: [
      {
        title: "Structured Customer Profiles",
        detail: "Store full name, email, phone, street address, city, and Active/Inactive status with instant search.",
      },
      {
        title: "Linked Booking & Review History",
        detail: "Every customer record connects directly to their past and upcoming bookings and 1–5 star reviews.",
      },
      {
        title: "Fast Drawer Editing",
        detail: "Inspect, add, or update customer details in a slide-over drawer without losing your place in the directory.",
      },
      {
        title: "Referential Data Integrity",
        detail: "Database constraints protect active booking histories from accidental deletion.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Create or locate client", detail: "Search by name, email, phone, or city in seconds." },
      { step: "02", title: "Link to a booking", detail: "Select the customer when scheduling; address details carry over automatically." },
      { step: "03", title: "Review full history", detail: "Open the customer drawer anytime to verify past jobs and feedback." },
    ],
    benefits: [
      "Eliminates lost customer addresses and repeated phone lookups.",
      "Gives dispatchers full context before sending a technician on-site.",
      "Keeps customer records clean with unique email validation.",
    ],
    mockupType: "crm",
    relatedSlugs: ["service-management", "scheduling-and-calendar", "reviews-and-feedback"],
    faqs: [
      {
        q: "Can one customer have multiple bookings over time?",
        a: "Yes. FlowOps models a one-to-many relationship between customers and bookings so repeat visits are tracked under a single customer profile.",
      },
      {
        q: "Are customer records stored in a real database?",
        a: "Yes. All customer records persist in MySQL via the FastAPI backend.",
      },
    ],
  },
  {
    slug: "service-management",
    title: "Service Catalog & Pricing Management",
    shortTitle: "Service Management",
    category: "Manage Operations",
    status: "live",
    tagline: "Standardize your services, pricing, and estimated durations across the entire team.",
    description:
      "Organize every offering by category with clear descriptions, fixed base pricing, estimated job durations, and active/inactive visibility.",
    problem:
      "When technicians or office staff quote different prices and durations for the same job, margins shrink and schedules overrun.",
    solution:
      "FlowOps gives you a single Service Catalog where every service has a standardized category, description, price, and estimated duration in minutes—feeding directly into bookings.",
    capabilities: [
      {
        title: "Category Organization",
        detail: "Group services cleanly (e.g., HVAC & Cooling, Plumbing, Cleaning, Electrical, Pest Control).",
      },
      {
        title: "Standardized Pricing & Duration",
        detail: "Define base price and estimated duration in minutes so booking totals and time slots stay consistent.",
      },
      {
        title: "Active / Inactive Controls",
        detail: "Pause seasonal services without deleting historical booking references.",
      },
      {
        title: "Rich Service Descriptions",
        detail: "Document exact scope of work so dispatchers and technicians align on expectations.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Define service scope", detail: "Add service name, category, and clear checklist-style description." },
      { step: "02", title: "Set price & duration", detail: "Configure standard rate and expected completion time." },
      { step: "03", title: "Use in bookings", detail: "Selecting the service during booking auto-populates the baseline amount." },
    ],
    benefits: [
      "Consistent pricing across office staff and field teams.",
      "Accurate time estimation for daily dispatch planning.",
      "Clear service breakdowns for revenue reporting.",
    ],
    mockupType: "bookings",
    relatedSlugs: ["scheduling-and-calendar", "quotes-and-estimates", "payments"],
    faqs: [
      {
        q: "Can I deactivate a seasonal service without breaking old bookings?",
        a: "Yes. Setting a service to Inactive hides it from new selections while preserving all historical bookings.",
      },
    ],
  },
  {
    slug: "scheduling-and-calendar",
    title: "Booking Management & Scheduling Calendar",
    shortTitle: "Scheduling & Calendar",
    category: "Manage Operations",
    status: "live",
    tagline: "Coordinate dates, time slots, service addresses, and job statuses without double-booking.",
    description:
      "Manage every scheduled appointment with table and calendar views, status workflows (Pending to Completed), and special field instructions.",
    problem:
      "Paper calendars and manual spreadsheets make it easy to double-book a time slot or forget special access instructions for a job site.",
    solution:
      "FlowOps pairs a structured Bookings table with an interactive Calendar view so your team can filter by status, inspect job details, and update progress in real time.",
    capabilities: [
      {
        title: "Table & Calendar Views",
        detail: "Switch between a searchable bookings ledger and a visual calendar schedule.",
      },
      {
        title: "End-to-End Status Lifecycle",
        detail: "Track bookings through Pending, Confirmed, In Progress, Completed, and Cancelled.",
      },
      {
        title: "Site Address & Instructions",
        detail: "Capture exact service address and special instructions separately from billing details.",
      },
      {
        title: "Summary KPIs",
        detail: "Monitor total, upcoming, in-progress, and completed bookings at a glance.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Select customer & service", detail: "Pick an existing customer and service from your catalog." },
      { step: "02", title: "Assign date, time & address", detail: "Set the appointment window and add on-site notes." },
      { step: "03", title: "Track to completion", detail: "Update status as work progresses and link tasks or payments." },
    ],
    benefits: [
      "Fewer missed appointments and scheduling conflicts.",
      "Clear visibility into daily and weekly workload.",
      "Direct connection to downstream tasks, payments, and reviews.",
    ],
    mockupType: "bookings",
    relatedSlugs: ["employee-management", "task-management", "online-booking"],
    faqs: [
      {
        q: "Can a single booking have multiple tasks and payments?",
        a: "Yes. One booking can have multiple assigned tasks and multiple payment records, plus at most one customer review.",
      },
    ],
  },
  {
    slug: "employee-management",
    title: "Employee & Technician Management",
    shortTitle: "Employee Management",
    category: "Manage Operations",
    status: "live",
    tagline: "Organize your technicians by specialization, job title, and live availability.",
    description:
      "Maintain a complete workforce directory with specializations, employment types, joining dates, and Available / Busy / On Leave status tracking.",
    problem:
      "Dispatching the wrong technician—or assigning a job to someone currently on leave—causes delays, callbacks, and frustrated customers.",
    solution:
      "FlowOps gives operations managers a clean team roster showing every employee's specialization, contact info, and real-time availability status.",
    capabilities: [
      {
        title: "Specialization & Role Tracking",
        detail: "Tag technicians by trade (e.g., HVAC, Plumbing, Electrical, Deep Cleaning) and job title.",
      },
      {
        title: "Live Availability Status",
        detail: "Toggle staff between Available, Busy, and On Leave directly from the directory.",
      },
      {
        title: "Workforce Overview Cards",
        detail: "See total employees, available staff, busy technicians, and team members on leave.",
      },
      {
        title: "Detailed Profile Drawer",
        detail: "View joining date, employment type, address, and internal notes in one place.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Onboard team member", detail: "Add technician details, specialization, and employment type." },
      { step: "02", title: "Manage availability", detail: "Keep Available / Busy / On Leave status current." },
      { step: "03", title: "Assign to tasks", detail: "Select qualified employees directly when creating booking tasks." },
    ],
    benefits: [
      "Right technician assigned to the right trade every time.",
      "Instant visibility into team capacity before accepting new bookings.",
      "Centralized staff directory replacing scattered HR spreadsheets.",
    ],
    mockupType: "employees",
    relatedSlugs: ["task-management", "scheduling-and-calendar", "business-reporting"],
    faqs: [
      {
        q: "What happens to tasks if an employee is removed?",
        a: "The database uses ON DELETE SET NULL on task assignments so historical tasks remain intact as unassigned rather than being lost.",
      },
    ],
  },
  {
    slug: "task-management",
    title: "Task Management & Kanban Job Board",
    shortTitle: "Task Management",
    category: "Complete Work",
    status: "live",
    tagline: "Break every booking into actionable tasks and move work from Pending to Completed.",
    description:
      "Visual three-column Kanban board (Pending, In Progress, Completed) linking each task to its booking, customer, assigned employee, priority, and due date.",
    problem:
      "Complex service jobs often involve multiple steps—inspection, repair, quality check—and without task-level tracking, steps get skipped.",
    solution:
      "FlowOps connects tasks directly to bookings and employees on a responsive Kanban board with priority badges, overdue indicators, and instant status updates.",
    capabilities: [
      {
        title: "Three-Column Kanban Board",
        detail: "Visualize Pending, In Progress, and Completed tasks with clear status transitions.",
      },
      {
        title: "Booking & Employee Context",
        detail: "Every task card displays the linked booking ID, customer name, and assigned technician.",
      },
      {
        title: "Priority & Overdue Tracking",
        detail: "Flag Low, Medium, High, and Urgent tasks and monitor overdue counts in summary cards.",
      },
      {
        title: "Flexible Assignment",
        detail: "Assign or reassign employees anytime, or leave tasks unassigned until dispatch.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Create task for booking", detail: "Link to an existing booking, set priority, due date, and assignee." },
      { step: "02", title: "Track execution", detail: "Move cards from Pending to In Progress as technicians begin work." },
      { step: "03", title: "Complete & verify", detail: "Mark tasks Completed and keep dashboard counts accurate." },
    ],
    benefits: [
      "Zero dropped handoffs on multi-step service bookings.",
      "Clear accountability per technician.",
      "Immediate visibility into overdue or high-priority work.",
    ],
    mockupType: "tasks",
    relatedSlugs: ["job-management", "employee-management", "scheduling-and-calendar"],
    faqs: [
      {
        q: "Do task status changes persist in the database?",
        a: "Yes. Moving or editing any task updates MySQL immediately and reflects in the Dashboard summary.",
      },
    ],
  },
  {
    slug: "job-management",
    title: "End-to-End Job Management",
    shortTitle: "Job Management",
    category: "Complete Work",
    status: "live",
    tagline: "Connect bookings, field instructions, technician tasks, and completion status in one flow.",
    description:
      "Coordinate every service job from initial booking through task execution, status updates, and final completion.",
    problem:
      "When bookings live in one tool and technician checklists live in another, managers spend hours calling the field for status updates.",
    solution:
      "FlowOps ties every job's booking details, special instructions, assigned tasks, and payment status together so operations stay synchronized.",
    capabilities: [
      {
        title: "Unified Job Context",
        detail: "Keep customer address, service scope, and special instructions visible alongside task progress.",
      },
      {
        title: "Multi-Task Breakdown",
        detail: "Attach one or multiple tasks to a single booking for installation, servicing, and QA.",
      },
      {
        title: "Real-Time Status Tracking",
        detail: "Monitor active jobs across Pending, Confirmed, In Progress, and Completed stages.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Schedule booking", detail: "Capture service, customer, date, and site instructions." },
      { step: "02", title: "Dispatch tasks", detail: "Assign one or more technicians to execute the job." },
      { step: "03", title: "Close the loop", detail: "Mark job complete, record payment, and collect review." },
    ],
    benefits: [
      "Fewer status-check phone calls between office and field.",
      "Consistent service quality on multi-step jobs.",
      "Clean handoff from job completion to payment collection.",
    ],
    mockupType: "tasks",
    relatedSlugs: ["task-management", "scheduling-and-calendar", "payments"],
    faqs: [
      {
        q: "Can multiple technicians collaborate on one booking?",
        a: "Yes. You can create multiple tasks under a single booking and assign each task to a different employee.",
      },
    ],
  },
  {
    slug: "payments",
    title: "Payment Tracking & Revenue Ledger",
    shortTitle: "Payments",
    category: "Get Paid",
    status: "live",
    tagline: "Record every payment against its booking and track Paid, Pending, Failed, and Refunded balances.",
    description:
      "Track Cash, Card, and Bank Transfer payments with transaction references, payment dates, status filters, and live revenue summaries.",
    problem:
      "Unrecorded cash collections and unlinked bank transfers create accounting headaches and make it hard to know which bookings are actually paid.",
    solution:
      "FlowOps links every payment directly to a valid booking and customer, calculating Total Revenue from verified Paid records.",
    capabilities: [
      {
        title: "Multi-Method Payment Logging",
        detail: "Record Cash, Card, and Bank Transfer payments with optional transaction references.",
      },
      {
        title: "Status Lifecycle Tracking",
        detail: "Filter and update payments across Paid, Pending, Failed, and Refunded states.",
      },
      {
        title: "Revenue & Summary KPIs",
        detail: "View Total Revenue, Total Payments, Paid, Pending, and Failed counts in real time.",
      },
      {
        title: "Search & Date Filtering",
        detail: "Locate transactions by customer name, booking ID, status, or payment date.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Select booking", detail: "Choose an existing booking so every payment ties to real work." },
      { step: "02", title: "Record amount & method", detail: "Log Cash, Card, or Bank Transfer with date and reference." },
      { step: "03", title: "Reconcile status", detail: "Update from Pending to Paid to reflect in Total Revenue." },
    ],
    benefits: [
      "Clear visibility into collected vs. pending revenue.",
      "No orphan payments—every record links to a valid booking.",
      "Faster end-of-day and monthly financial reconciliation.",
    ],
    mockupType: "payments",
    relatedSlugs: ["invoicing", "business-reporting", "reviews-and-feedback"],
    faqs: [
      {
        q: "Does FlowOps process online credit card charges natively right now?",
        a: "Currently FlowOps records and tracks Cash, Card, and Bank Transfer payments in MySQL. Automated online payment gateway checkout is on the product roadmap.",
      },
    ],
  },
  {
    slug: "reviews-and-feedback",
    title: "Customer Reviews & Rating Analytics",
    shortTitle: "Reviews & Feedback",
    category: "Build Customer Relationships",
    status: "live",
    tagline: "Track 1–5 star customer ratings per booking to protect service quality and spot coaching opportunities.",
    description:
      "Monitor average rating, five-star reviews, low-rating alerts, and written customer comments tied directly to completed bookings.",
    problem:
      "Service businesses often find out about unhappy customers too late—on public review sites—because they don't track feedback per job.",
    solution:
      "FlowOps enforces a clean one-review-per-booking structure so you can log, filter, and sort customer ratings alongside the exact service and technician.",
    capabilities: [
      {
        title: "1–5 Star Rating Summaries",
        detail: "Track Average Rating, Total Reviews, Five-Star count, and Low Ratings (1–2 stars).",
      },
      {
        title: "One Review Per Booking",
        detail: "Database uniqueness constraints prevent duplicate reviews for the same booking.",
      },
      {
        title: "Rating Filters & Sorting",
        detail: "Filter by star rating, search comments, and sort by date or rating.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Complete booking", detail: "Finish the scheduled service and close out tasks." },
      { step: "02", title: "Capture rating & comment", detail: "Record the 1–5 star score and customer feedback." },
      { step: "03", title: "Monitor quality trends", detail: "Filter low ratings to follow up and improve service delivery." },
    ],
    benefits: [
      "Early visibility into service quality issues.",
      "Verified feedback linked to real bookings and customers.",
      "Helps recognize top-performing service lines and teams.",
    ],
    mockupType: "payments",
    relatedSlugs: ["customer-management", "customer-portal", "business-reporting"],
    faqs: [
      {
        q: "Can a booking receive multiple reviews?",
        a: "No. The schema enforces a unique constraint on booking_id in the reviews table so each booking has at most one review.",
      },
    ],
  },
  {
    slug: "business-reporting",
    title: "Business Dashboard & Operational Reporting",
    shortTitle: "Business Reporting",
    category: "Grow the Business",
    status: "live",
    tagline: "Live operational KPIs calculated directly from your bookings, tasks, and paid revenue.",
    description:
      "Monitor total customers, bookings, revenue, pending tasks, booking status breakdowns, and recent activity from one executive dashboard.",
    problem:
      "Owners shouldn't have to export five CSVs at the end of the week just to know how many jobs are pending or how much revenue was collected.",
    solution:
      "FlowOps computes dashboard metrics directly from your live MySQL tables so every new customer, booking, task, or payment updates your numbers immediately.",
    capabilities: [
      {
        title: "Live KPI Cards",
        detail: "Track Total Customers, Total Bookings, Total Revenue, and Pending Tasks at a glance.",
      },
      {
        title: "Booking Status Breakdown",
        detail: "Visual breakdown across Completed, Confirmed, In Progress, Pending, and Cancelled.",
      },
      {
        title: "Revenue Trend & Recent Activity",
        detail: "Inspect revenue trends and jump straight into recent bookings and today's tasks.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Operate daily workflows", detail: "Add bookings, update tasks, and record payments as usual." },
      { step: "02", title: "Watch metrics update live", detail: "Dashboard aggregates recalculate from MySQL automatically." },
      { step: "03", title: "Spot bottlenecks early", detail: "Use pending task and status breakdowns to rebalance team load." },
    ],
    benefits: [
      "Single source of truth for owners and operations managers.",
      "Zero manual spreadsheet reporting.",
      "Immediate visibility into revenue and backlog.",
    ],
    mockupType: "dashboard",
    relatedSlugs: ["payments", "scheduling-and-calendar", "workflow-automation"],
    faqs: [
      {
        q: "Are dashboard numbers real or mock data?",
        a: "All dashboard metrics are queried live from MySQL via the FastAPI `/api/v1/dashboard/summary` endpoint.",
      },
    ],
  },
  {
    slug: "customer-requests",
    title: "Customer Service Requests & Lead Intake",
    shortTitle: "Customer Requests",
    category: "Win More Jobs",
    status: "planned",
    tagline: "Capture inbound service inquiries in one structured queue before they turn into quotes or bookings.",
    description:
      "Planned capability: give prospective and returning clients a structured request form that feeds directly into your FlowOps intake queue.",
    problem:
      "Inbound leads arriving by phone, email, and social messages get forgotten when there is no dedicated intake queue.",
    solution:
      "FlowOps is designed to extend its booking and CRM foundation with a dedicated Requests pipeline—turning every inquiry into a quote or scheduled booking in one click.",
    capabilities: [
      {
        title: "Structured Intake Forms",
        detail: "Capture service type, preferred dates, property address, and issue notes upfront.",
      },
      {
        title: "Lead-to-Booking Conversion",
        detail: "Convert approved requests into full bookings without re-typing customer data.",
      },
      {
        title: "Priority Triage",
        detail: "Flag emergency requests (e.g., leaks or AC outages) for immediate dispatch.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Customer submits request", detail: "Client shares service need, address, and preferred window." },
      { step: "02", title: "Office triages inquiry", detail: "Review scope and decide whether to quote or schedule directly." },
      { step: "03", title: "Convert to booking", detail: "Promote the request into an active FlowOps booking." },
    ],
    benefits: [
      "Faster response times to new inquiries.",
      "No lost leads in personal inboxes.",
      "Cleaner handoff from sales intake to operations.",
    ],
    mockupType: "quotes",
    relatedSlugs: ["online-booking", "quotes-and-estimates", "customer-management"],
    faqs: [
      {
        q: "Is Customer Requests live in FlowOps today?",
        a: "Customer Requests is a planned workflow on the FlowOps roadmap, building on the existing Customers and Bookings modules.",
      },
    ],
  },
  {
    slug: "online-booking",
    title: "Self-Service Online Booking",
    shortTitle: "Online Booking",
    category: "Win More Jobs",
    status: "planned",
    tagline: "Let customers pick a service, choose a time window, and book online 24/7.",
    description:
      "Planned capability: expose your FlowOps Service Catalog and available time slots on a branded public booking page.",
    problem:
      "Customers increasingly expect to book home and commercial services online without waiting for office hours or playing phone tag.",
    solution:
      "Because FlowOps already models services, durations, and bookings in MySQL, a self-service booking storefront plugs naturally into the same schedule.",
    capabilities: [
      {
        title: "Catalog-Driven Service Picker",
        detail: "Display active services with transparent pricing and estimated duration.",
      },
      {
        title: "Time-Slot Selection",
        detail: "Allow clients to choose convenient appointment windows aligned with team capacity.",
      },
      {
        title: "Instant Confirmation",
        detail: "Create the booking record directly in FlowOps so dispatchers see it immediately.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Client picks service", detail: "Customer browses active services and sees transparent pricing." },
      { step: "02", title: "Selects date & address", detail: "Chooses an open slot and enters service location." },
      { step: "03", title: "Lands in Bookings", detail: "Appears in the FlowOps Bookings queue ready for technician assignment." },
    ],
    benefits: [
      "Captures bookings even after business hours.",
      "Reduces phone volume for office coordinators.",
      "Gives customers a modern, frictionless booking experience.",
    ],
    mockupType: "bookings",
    relatedSlugs: ["scheduling-and-calendar", "service-management", "customer-requests"],
    faqs: [
      {
        q: "How does Online Booking differ from internal Bookings?",
        a: "Internal Bookings are live today for your office team. Self-service Online Booking is planned to let end-customers submit bookings directly.",
      },
    ],
  },
  {
    slug: "quotes-and-estimates",
    title: "Quotes & Estimates",
    shortTitle: "Quotes & Estimates",
    category: "Win More Jobs",
    status: "planned",
    tagline: "Create clear, itemized service estimates and convert approved quotes straight into bookings.",
    description:
      "Planned capability: prepare professional quotes from your Service Catalog, track approval status, and convert accepted estimates into scheduled jobs.",
    problem:
      "Sending static PDFs or text-message quotes makes it hard to track which estimates are still pending and forces staff to re-enter job details once approved.",
    solution:
      "FlowOps plans to bridge Services and Bookings with a dedicated Quotes workflow—keeping line items, customer approvals, and follow-ups connected.",
    capabilities: [
      {
        title: "Catalog-Backed Line Items",
        detail: "Pull standardized prices and descriptions directly from your Service Catalog.",
      },
      {
        title: "Approval Tracking",
        detail: "Track Draft, Sent, Approved, and Declined estimates in one pipeline.",
      },
      {
        title: "One-Click Conversion",
        detail: "Turn an approved quote into a scheduled Booking with tasks attached.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Build estimate", detail: "Select services and add scope notes for the customer." },
      { step: "02", title: "Share for approval", detail: "Customer reviews itemized pricing and approves." },
      { step: "03", title: "Convert to booking", detail: "Schedule the job and assign technicians without re-entering data." },
    ],
    benefits: [
      "Higher close rates with professional, transparent estimates.",
      "Clear visibility into pending quote pipeline.",
      "Zero duplicate data entry when a quote is won.",
    ],
    mockupType: "quotes",
    relatedSlugs: ["customer-requests", "invoicing", "service-management"],
    faqs: [
      {
        q: "Are Quotes & Estimates available yet?",
        a: "Quotes & Estimates are currently in the planned roadmap. Today you can set fixed service prices and booking totals directly.",
      },
    ],
  },
  {
    slug: "invoicing",
    title: "Digital Invoicing",
    shortTitle: "Invoicing",
    category: "Get Paid",
    status: "planned",
    tagline: "Generate clean, itemized invoices directly from completed bookings and track payment status.",
    description:
      "Planned capability: turn completed FlowOps bookings into downloadable/shareable invoices connected to your Payments ledger.",
    problem:
      "Manually typing invoices in Word or separate accounting apps after every job wastes hours and introduces billing errors.",
    solution:
      "FlowOps already stores booking amounts, service descriptions, customer addresses, and payment records—making automated invoice generation a natural next step.",
    capabilities: [
      {
        title: "Booking-to-Invoice Generation",
        detail: "Auto-populate customer details, service items, and total amount from the booking.",
      },
      {
        title: "Invoice Status Sync",
        detail: "Reflect Paid, Pending, or Refunded payment states directly on the invoice.",
      },
      {
        title: "Printable & Shareable Format",
        detail: "Provide clean receipts and tax-ready summaries for residential and commercial clients.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Complete the job", detail: "Mark booking and assigned tasks as Completed." },
      { step: "02", title: "Generate invoice", detail: "Produce an itemized invoice from the booking record." },
      { step: "03", title: "Record payment", detail: "Log payment in FlowOps to mark the invoice settled." },
    ],
    benefits: [
      "Eliminates manual invoice re-typing.",
      "Professional billing experience for commercial and residential clients.",
      "Tight alignment between completed work and collected cash.",
    ],
    mockupType: "payments",
    relatedSlugs: ["payments", "quotes-and-estimates", "business-reporting"],
    faqs: [
      {
        q: "What is live today vs. planned for Invoicing?",
        a: "Payment tracking, transaction references, and revenue summaries are live today under /payments. Formatted PDF/shareable invoice generation is planned.",
      },
    ],
  },
  {
    slug: "customer-portal",
    title: "Self-Service Customer Portal",
    shortTitle: "Customer Portal",
    category: "Build Customer Relationships",
    status: "planned",
    tagline: "Give clients one place to check upcoming visits, review past services, and track payments.",
    description:
      "Planned capability: a dedicated client-facing portal where customers can view their bookings, invoices, and submit post-job feedback.",
    problem:
      "Customers repeatedly call the office to ask when their technician is arriving, how much they owe, or for copies of past service records.",
    solution:
      "FlowOps's multi-workspace roadmap includes a dedicated Customer Portal powered by the same MySQL bookings, payments, and reviews data.",
    capabilities: [
      {
        title: "Upcoming & Past Visits",
        detail: "Customers see scheduled dates, time windows, and service history.",
      },
      {
        title: "Payment & Receipt Visibility",
        detail: "Clear view of paid and pending balances per booking.",
      },
      {
        title: "Direct Review Submission",
        detail: "Invite clients to leave a 1–5 star rating after job completion.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Client signs in", detail: "Customer accesses their dedicated portal workspace." },
      { step: "02", title: "Checks booking status", detail: "Views upcoming appointment details and service notes." },
      { step: "03", title: "Reviews & rebooks", detail: "Leaves feedback and requests their next service." },
    ],
    benefits: [
      "Fewer inbound status-check calls for your office team.",
      "Higher customer trust and transparency.",
      "Drives repeat bookings and verified reviews.",
    ],
    mockupType: "portal",
    relatedSlugs: ["reviews-and-feedback", "online-booking", "customer-management"],
    faqs: [
      {
        q: "Is the Customer Portal live today?",
        a: "No—the Customer Portal is part of FlowOps's planned multi-workspace architecture alongside the Technician workspace.",
      },
    ],
  },
  {
    slug: "workflow-automation",
    title: "Operational Workflow Automation",
    shortTitle: "Workflow Automation",
    category: "Grow the Business",
    status: "planned",
    tagline: "Automate repetitive handoffs—from booking-to-task creation to post-job review prompts.",
    description:
      "Planned capability: configure rule-based triggers that automatically generate task checklists, update statuses, and send customer follow-ups.",
    problem:
      "As booking volume grows, manually creating standard tasks and chasing customer feedback for every single job becomes a bottleneck.",
    solution:
      "FlowOps is architected to layer automation rules on top of your live Bookings, Tasks, Payments, and Reviews workflows.",
    capabilities: [
      {
        title: "Service-to-Task Templates",
        detail: "Automatically create standard technician tasks whenever a specific service is booked.",
      },
      {
        title: "Status-Triggered Follow-Ups",
        detail: "Prompt for a customer review automatically when a booking moves to Completed.",
      },
      {
        title: "Overdue Task Escalations",
        detail: "Highlight overdue tasks and unassigned bookings before appointments slip.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Choose trigger", detail: "e.g., Booking Created or Booking Completed." },
      { step: "02", title: "Define action", detail: "Auto-create tasks, assign specialist, or queue follow-up." },
      { step: "03", title: "Scale consistently", detail: "Every job follows your best-practice standard operating procedure." },
    ],
    benefits: [
      "Saves hours of repetitive coordinator work every week.",
      "Standardizes service quality as your team grows.",
      "Reduces human error during busy seasons.",
    ],
    mockupType: "dashboard",
    relatedSlugs: ["task-management", "business-reporting", "scheduling-and-calendar"],
    faqs: [
      {
        q: "Which parts of workflow automation are live vs. planned?",
        a: "Today FlowOps connects bookings, tasks, payments, and reviews relationally in real time. Rule-based triggers and automated notifications are planned.",
      },
    ],
  },
];

export function getFeatureBySlug(slug: string): FeatureItem | undefined {
  return FEATURES_DATA.find((f) => f.slug === slug);
}
