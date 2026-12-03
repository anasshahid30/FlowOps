export interface IndustryCategory {
  id: string;
  name: string;
  description: string;
  featuredSlug: string;
}

export interface IndustryProfile {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  challenges: string[];
  howFlowOpsHelps: string[];
  workflows: { title: string; detail: string }[];
  keyFeatures: string[];
  exampleServices: { name: string; duration: string; note: string }[];
  teamCoordination: string;
  customerNeeds: string;
  quoteAndInvoiceFlow: string;
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
  niches: string[];
}

export const INDUSTRY_CATEGORIES: IndustryCategory[] = [
  {
    id: "cleaning",
    name: "Cleaning",
    description: "Residential, commercial, office, janitorial, deep, carpet, window, move-in/out, and pressure washing.",
    featuredSlug: "cleaning",
  },
  {
    id: "construction-contracting",
    name: "Construction & Contracting",
    description: "General contracting, remodeling, renovation, demolition, concrete, drywall, flooring, carpentry, fencing, decks.",
    featuredSlug: "general-contracting",
  },
  {
    id: "electrical",
    name: "Electrical",
    description: "Electrical contracting, residential & commercial electrical services, installations, and emergency repairs.",
    featuredSlug: "electrical",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Residential & commercial plumbing, drain cleaning, pipe repair, water heater services, and leak detection.",
    featuredSlug: "plumbing",
  },
  {
    id: "hvac",
    name: "HVAC",
    description: "HVAC installation, AC & heating repair, seasonal maintenance, duct cleaning, and ventilation services.",
    featuredSlug: "hvac",
  },
  {
    id: "landscaping-lawn",
    name: "Landscaping & Lawn Care",
    description: "Landscaping, lawn care, garden maintenance, irrigation, tree care, arborists, snow removal, holiday lighting.",
    featuredSlug: "landscaping",
  },
  {
    id: "pest-control",
    name: "Pest Control",
    description: "General pest control, termite barrier treatments, wildlife control, and extermination services.",
    featuredSlug: "pest-control",
  },
  {
    id: "painting",
    name: "Painting",
    description: "Residential & commercial painting, interior room refreshes, and exterior weatherproofing.",
    featuredSlug: "painting",
  },
  {
    id: "property-home",
    name: "Property & Home Services",
    description: "Handyman, appliance repair, locksmith, garage door repair, roofing, window installation, chimney sweeping, junk removal, moving.",
    featuredSlug: "handyman",
  },
  {
    id: "outdoor-specialty",
    name: "Outdoor & Specialty Services",
    description: "Pool & spa maintenance, auto detailing, pressure washing, dog walking, pet waste removal, excavation.",
    featuredSlug: "pool-service",
  },
  {
    id: "other-commercial",
    name: "Other Commercial Services",
    description: "Commercial maintenance, facility maintenance, property maintenance, building services, multi-service contractors.",
    featuredSlug: "facility-maintenance",
  },
];

export const INDUSTRIES_DATA: IndustryProfile[] = [
  {
    slug: "hvac",
    name: "HVAC & Cooling Services",
    category: "HVAC",
    shortDescription:
      "Manage AC installations, seasonal tune-ups, emergency repair dispatch, technician specializations, and service history.",
    heroTitle: "Operations Software Built for HVAC & Cooling Teams",
    heroSubtitle:
      "Coordinate AC installations, urgent cooling breakdowns, technician dispatch, and payment tracking from one calm workspace.",
    challenges: [
      "Peak-season summer spikes create urgent repair backlogs and double-booked technician slots.",
      "Technicians arrive on-site without knowing prior refrigerant refills or compressor history.",
      "Multi-step overhauls (dismantling, chemical wash, gas recharge, QA) lose accountability without task tracking.",
    ],
    howFlowOpsHelps: [
      "Centralize AC installation, overhaul, and gas refill packages in your Service Catalog with clear pricing and durations.",
      "Track technician availability (Available, Busy, On Leave) and assign HVAC specialists to booking tasks.",
      "Keep every customer's unit history, site address, and past 1–5 star reviews linked to their profile.",
    ],
    workflows: [
      { title: "Emergency Repair Intake", detail: "Log urgent cooling breakdown, set High/Urgent task priority, and dispatch an available HVAC tech." },
      { title: "Multi-Step Overhaul", detail: "Split a Master Overhaul booking into chemical wash, coil check, and final pressure test tasks." },
      { title: "Collection & Review", detail: "Record Cash, Card, or Bank Transfer payment on-site and capture post-service customer rating." },
    ],
    keyFeatures: [
      "HVAC Service Catalog with duration estimates",
      "Technician specialization & availability roster",
      "Kanban task board with Urgent priority flags",
      "Booking-linked payment & review tracking",
    ],
    exampleServices: [
      { name: "AC General Service & Filter Wash", duration: "60 mins", note: "Indoor/outdoor pressure wash and terminal check" },
      { name: "AC Master Overhaul & Chemical Bath", duration: "120 mins", note: "Blower dismantling and evaporator coil cleaning" },
      { name: "Refrigerant Gas Refill (R410A / R32)", duration: "90 mins", note: "Vacuum test, nitrogen leak check, and recharge" },
    ],
    teamCoordination:
      "Filter your employee roster by HVAC specialization so senior cooling technicians handle complex compressor diagnostics while junior techs handle routine washes.",
    customerNeeds:
      "Homeowners and commercial offices expect punctual arrival windows, transparent service pricing, and reliable follow-up if cooling drops again.",
    quoteAndInvoiceFlow:
      "Standardized service rates feed directly into booking totals, with Cash, Card, and Bank Transfer payments reconciled against each job. Itemized PDF quotes and invoices are on the roadmap.",
    relatedSlugs: ["plumbing", "electrical", "facility-maintenance"],
    faqs: [
      {
        q: "Can FlowOps handle both routine AC maintenance and urgent repairs?",
        a: "Yes. You can schedule routine services on the calendar and flag urgent repair tasks as High or Urgent priority on the Kanban board.",
      },
      {
        q: "Can multiple HVAC technicians work on one large installation booking?",
        a: "Yes. One booking supports multiple tasks, each assignable to a different technician.",
      },
    ],
    niches: [
      "HVAC Installation",
      "HVAC Repair",
      "Heating Services",
      "Air Conditioning Services",
      "Duct Cleaning",
      "Ventilation Services",
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing & Pipe Services",
    category: "Plumbing",
    shortDescription:
      "Coordinate leak detection, drain cleaning, water heater servicing, emergency dispatch, and accurate job billing.",
    heroTitle: "Keep Every Plumbing Dispatch, Repair, and Payment on Track",
    heroSubtitle:
      "Stop juggling emergency leak calls on sticky notes. Manage customer properties, pipefitters, task checklists, and payments in FlowOps.",
    challenges: [
      "Emergency pipe bursts and concealed leaks require rapid re-routing of available plumbers.",
      "Property access instructions and valve locations get lost between office intake and field arrival.",
      "Tracking which cash or bank-transfer jobs have actually settled takes hours every week.",
    ],
    howFlowOpsHelps: [
      "Capture exact service addresses and special access instructions right on every Booking.",
      "Assign Senior Plumbers and Pipefitters based on live Available / Busy status.",
      "Record Cash, Card, or Bank Transfer payments per booking with transaction references.",
    ],
    workflows: [
      { title: "Leak Detection Triage", detail: "Create booking with acoustic detection service, attach site notes, and dispatch immediately." },
      { title: "Water Heater & Tank Service", detail: "Break disinfection or geyser descaling jobs into clear, timed tasks with due dates." },
      { title: "Post-Job Settlement", detail: "Log payment status (Paid / Pending) and collect a customer quality rating." },
    ],
    keyFeatures: [
      "Detailed property & special instructions on bookings",
      "Live plumber availability tracking",
      "Priority Kanban board for emergency vs. scheduled jobs",
      "Payment status ledger (Paid, Pending, Failed, Refunded)",
    ],
    exampleServices: [
      { name: "Pipe Leakage Inspection & Repair", duration: "75 mins", note: "Acoustic detection, PPRC thermofusion, pressure test" },
      { name: "Water Tank Deep Disinfection", duration: "150 mins", note: "Rotary cleaning, sludge removal, chlorination" },
      { name: "Water Geyser Service & Descaling", duration: "60 mins", note: "Element descaling, thermostat & safety valve check" },
    ],
    teamCoordination:
      "Use employee availability badges to spot which plumbers are free for same-day emergency calls without disrupting scheduled bathroom installations.",
    customerNeeds:
      "Clients dealing with leaks or no hot water want fast confirmation, clear upfront service rates, and clean workmanship.",
    quoteAndInvoiceFlow:
      "Standard plumbing rates live in your Service Catalog; payments tie directly to each booking so pending balances never slip through the cracks.",
    relatedSlugs: ["hvac", "electrical", "handyman"],
    faqs: [
      {
        q: "Can we store special building access notes for plumbing jobs?",
        a: "Yes. Every booking has dedicated service address and special instructions fields visible to your team.",
      },
    ],
    niches: [
      "Residential Plumbing",
      "Commercial Plumbing",
      "Drain Cleaning",
      "Pipe Repair",
      "Water Heater Services",
      "Leak Detection",
    ],
  },
  {
    slug: "electrical",
    name: "Electrical Contracting & Repair",
    category: "Electrical",
    shortDescription:
      "Organize residential & commercial electrical installations, DB breaker upgrades, safety inspections, and team tasks.",
    heroTitle: "Precision Operations for Residential & Commercial Electricians",
    heroSubtitle:
      "Manage panel upgrades, inverter wiring checks, certified wiremen, and safety checklists in one structured platform.",
    challenges: [
      "Electrical jobs carry strict safety requirements where skipped inspection steps create liability.",
      "Commercial and residential projects have vastly different durations and crew needs.",
      "Tracking multiple tasks across multi-day wiring installations gets messy in spreadsheets.",
    ],
    howFlowOpsHelps: [
      "Standardize electrical services (DB upgrades, UPS/solar wiring, fan/fixture installs) with realistic minute durations.",
      "Break panel or wiring bookings into inspection, installation, and load-testing tasks.",
      "Assign Certified Electricians and track completion status in real time.",
    ],
    workflows: [
      { title: "Safety & Load Assessment", detail: "Schedule initial diagnostic booking with site specifications." },
      { title: "Task-Driven Execution", detail: "Assign breaker upgrade and phase-balancing tasks to certified staff." },
      { title: "Verification & Payment", detail: "Mark tasks complete, log bank transfer or card payment, and record client feedback." },
    ],
    keyFeatures: [
      "Multi-task breakdown per electrical booking",
      "Certification & specialization tags on employee profiles",
      "Calendar & table views for multi-day scheduling",
      "Verified payment & review tracking",
    ],
    exampleServices: [
      { name: "Distribution Box (DB) Breaker Upgrade", duration: "120 mins", note: "Load calculation, RCCB installation, phase balancing" },
      { name: "UPS & Solar Inverter Wiring Check", duration: "75 mins", note: "Battery testing, bypass switch, inverter load test" },
      { name: "Ceiling & Exhaust Fan Installation", duration: "45 mins", note: "Anchoring, regulator wiring, balancing" },
    ],
    teamCoordination:
      "Keep residential wiremen and commercial electrical leads clearly categorized so every booking gets appropriately qualified technicians.",
    customerNeeds:
      "Property owners and facility managers prioritize safety, code compliance, punctuality, and clear documentation of work done.",
    quoteAndInvoiceFlow:
      "Track project deposits and final settlements per booking using FlowOps Payments, with itemized invoicing planned.",
    relatedSlugs: ["hvac", "plumbing", "general-contracting"],
    faqs: [
      {
        q: "Can FlowOps separate commercial vs. residential electrical services?",
        a: "Yes. You can organize your Service Catalog by category and filter bookings and customers accordingly.",
      },
    ],
    niches: [
      "Electrical Contracting",
      "Residential Electrical Services",
      "Commercial Electrical Services",
      "Electrical Installation",
      "Electrical Repair",
    ],
  },
  {
    slug: "cleaning",
    name: "Cleaning & Janitorial Services",
    category: "Cleaning",
    shortDescription:
      "Coordinate residential deep cleans, office janitorial crews, move-in/move-out turnovers, and quality reviews.",
    heroTitle: "Run Cleaning Crews & Turnovers Without Scheduling Chaos",
    heroSubtitle:
      "Manage home deep cleaning, office janitorial teams, carpet & window jobs, and customer feedback in one clean system.",
    challenges: [
      "Coordinating multi-person cleaning crews across back-to-back residential and office slots.",
      "Large deep-cleaning jobs (4–6 hours) need clear room-by-room or area task checklists.",
      "Quality dips go unnoticed unless reviews are tied directly to each booking and crew.",
    ],
    howFlowOpsHelps: [
      "Model exact service durations (e.g., 360 mins for Complete Home Deep Cleaning vs. 90 mins for Sofa Shampooing).",
      "Assign Deep Cleaning Leads and crew members to specific booking tasks.",
      "Monitor 1–5 star ratings per booking to catch and resolve quality issues fast.",
    ],
    workflows: [
      { title: "Scope & Schedule", detail: "Book residential, move-out, or office cleaning with property size notes in special instructions." },
      { title: "Crew Task Split", detail: "Create kitchen degreasing, floor buffing, and upholstery tasks under one booking." },
      { title: "Quality & Payment", detail: "Confirm completion, record Cash or Bank Transfer payment, and track customer rating." },
    ],
    keyFeatures: [
      "Service catalog with accurate minute-based durations",
      "Multi-task checklists per cleaning booking",
      "Crew availability & specialization directory",
      "1–5 star review tracking per completed job",
    ],
    exampleServices: [
      { name: "Complete Home Deep Cleaning", duration: "360 mins", note: "Floor buffing, grout scrubbing, window glazing, kitchen degreasing" },
      { name: "Kitchen Grease & Exhaust Detailing", duration: "120 mins", note: "Hood degreasing, duct cleaning, cabinet sanitation" },
      { name: "Sofa & Carpet Steam Shampooing", duration: "90 mins", note: "Hot water extraction, stain treatment, deodorization" },
    ],
    teamCoordination:
      "Group staff by Deep Cleaning Lead and general cleaning specialists, and check availability before confirming full-day commercial jobs.",
    customerNeeds:
      "Homeowners and office managers expect reliable arrival times, trustworthy crews, spotless results, and easy payment.",
    quoteAndInvoiceFlow:
      "Log one-time payments per booking today; recurring cleaning schedules and automated invoicing are on the FlowOps roadmap.",
    relatedSlugs: ["pressure-washing", "facility-maintenance", "pest-control"],
    faqs: [
      {
        q: "Can we assign multiple cleaners to one deep-cleaning booking?",
        a: "Yes. Create separate tasks under the same booking for different rooms or zones and assign each task to a team member.",
      },
    ],
    niches: [
      "Residential Cleaning",
      "Commercial Cleaning",
      "Office Cleaning",
      "Janitorial Services",
      "Deep Cleaning",
      "Carpet Cleaning",
      "Window Cleaning",
      "Move-In / Move-Out Cleaning",
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping, Lawn Care & Tree Services",
    category: "Landscaping & Lawn Care",
    shortDescription:
      "Manage lawn maintenance, garden design, irrigation, arborist work, snow removal, and outdoor crews.",
    heroTitle: "Keep Crews, Properties, and Seasonal Jobs Moving Smoothly",
    heroSubtitle:
      "Organize landscaping installs, lawn care routes, irrigation repairs, and crew assignments without spreadsheet sprawl.",
    challenges: [
      "Seasonal weather shifts force rapid rescheduling of outdoor lawn, tree, and snow crews.",
      "Irrigation, hardscaping, and tree care require different equipment and specialist staff.",
      "Tracking completed visits and pending client payments across dozens of properties is time-consuming.",
    ],
    howFlowOpsHelps: [
      "Use the Bookings Calendar to reschedule weather-affected outdoor appointments cleanly.",
      "Tag employees by specialization (Irrigation, Arborist, Lawn Maintenance) for accurate dispatch.",
      "Track multi-day landscaping builds with Kanban tasks and due dates.",
    ],
    workflows: [
      { title: "Property Intake", detail: "Save customer property address, gate codes, and lawn notes in CRM." },
      { title: "Crew Dispatch", detail: "Assign irrigation or tree-care tasks with clear due dates." },
      { title: "Billing & Feedback", detail: "Track completed payments and monitor client satisfaction." },
    ],
    keyFeatures: [
      "Visual Calendar for easy weather rescheduling",
      "Property-level special instructions",
      "Specialist crew roster & availability",
      "Revenue & payment status tracking",
    ],
    exampleServices: [
      { name: "Lawn Care & Seasonal Maintenance", duration: "60 mins", note: "Mowing, edging, trimming, and debris clearing" },
      { name: "Irrigation System Check & Repair", duration: "90 mins", note: "Sprinkler head alignment, valve check, timer setup" },
      { name: "Tree Trimming & Arborist Care", duration: "180 mins", note: "Canopy pruning, deadwood removal, site cleanup" },
    ],
    teamCoordination:
      "Separate routine lawn crews from specialized irrigation and arborist teams so high-skill technicians stay focused on complex work.",
    customerNeeds:
      "Residential and commercial property owners want consistent curb appeal, clear communication on schedule changes, and clean billing.",
    quoteAndInvoiceFlow:
      "Track per-visit payments cleanly in FlowOps Payments; recurring seasonal maintenance plans are planned.",
    relatedSlugs: ["pool-service", "pressure-washing", "general-contracting"],
    faqs: [
      {
        q: "Does FlowOps support seasonal services like Snow Removal or Holiday Lighting?",
        a: "Yes. You can keep seasonal services in your catalog and toggle them Active/Inactive as seasons change.",
      },
    ],
    niches: [
      "Landscaping",
      "Lawn Care",
      "Garden Maintenance",
      "Irrigation",
      "Tree Care",
      "Arborists",
      "Snow Removal",
      "Holiday Lighting",
    ],
  },
  {
    slug: "pest-control",
    name: "Pest, Termite & Wildlife Control",
    category: "Pest Control",
    shortDescription:
      "Schedule fumigation, termite barrier injections, bed bug treatments, and follow-up inspections.",
    heroTitle: "Structured Dispatch & Follow-Up for Pest Control Teams",
    heroSubtitle:
      "Track property treatments, certified applicators, safety instructions, and post-treatment reviews in FlowOps.",
    challenges: [
      "Fumigation and termite treatments require strict pre-visit customer prep instructions.",
      "Follow-up inspections are easily forgotten without task due dates.",
      "Certified applicators must be matched carefully to chemical and wildlife jobs.",
    ],
    howFlowOpsHelps: [
      "Document property prep and chemical safety notes in Booking special instructions.",
      "Create initial treatment + follow-up inspection tasks under a single booking.",
      "Track Certified Vector & Termite Applicators in the Employees directory.",
    ],
    workflows: [
      { title: "Inspection & Prep", detail: "Schedule pest assessment and note affected rooms or perimeter zones." },
      { title: "Treatment Execution", detail: "Dispatch certified specialist with clear task priority and due date." },
      { title: "Follow-Up & Review", detail: "Log follow-up check task, settle payment, and capture customer rating." },
    ],
    keyFeatures: [
      "Detailed booking instructions for chemical prep",
      "Follow-up task scheduling with due dates",
      "Applicator specialization tracking",
      "Customer service history per property",
    ],
    exampleServices: [
      { name: "Whole-Home Fumigation & Termite Spray", duration: "180 mins", note: "Barrier injection and perimeter treatment" },
      { name: "Bed Bug Eradication Treatment", duration: "120 mins", note: "Dual-action residual spray with steam penetration" },
      { name: "Commercial Kitchen Pest Control", duration: "90 mins", note: "Gel baiting, monitoring traps, sanitation audit" },
    ],
    teamCoordination:
      "Assign certified applicators only to chemical treatments they're qualified for, while tracking availability across territories.",
    customerNeeds:
      "Families and food businesses need discreet, punctual service, odorless/safe treatment clarity, and reliable follow-up.",
    quoteAndInvoiceFlow:
      "Record one-time treatment payments immediately; recurring quarterly pest-control contracts are on the roadmap.",
    relatedSlugs: ["cleaning", "facility-maintenance", "handyman"],
    faqs: [
      {
        q: "Can we schedule a follow-up inspection task after initial treatment?",
        a: "Yes. Attach a second task with a future due date to the same booking so nothing is missed.",
      },
    ],
    niches: [
      "Pest Control",
      "Termite Control",
      "Wildlife Control",
      "Extermination Services",
    ],
  },
  {
    slug: "general-contracting",
    name: "Construction & General Contracting",
    category: "Construction & Contracting",
    shortDescription:
      "Coordinate remodeling, renovation, carpentry, drywall, flooring, concrete, fencing, and multi-trade tasks.",
    heroTitle: "Coordinate Multi-Trade Contracting Jobs Without Lost Handoffs",
    heroSubtitle:
      "Keep renovation bookings, trade specialists, milestone tasks, and stage payments organized in FlowOps.",
    challenges: [
      "Remodeling and contracting jobs involve multiple trades (carpentry, drywall, flooring, electrical) in sequence.",
      "One delayed trade pushes back every downstream task.",
      "Tracking stage payments (deposit, mid-project, completion) against one project is error-prone in spreadsheets.",
    ],
    howFlowOpsHelps: [
      "Use one Booking per project and break it into sequenced Kanban tasks with individual due dates and trade assignees.",
      "Record multiple partial/milestone payments against a single booking.",
      "Keep all site notes and client communications anchored to one customer profile.",
    ],
    workflows: [
      { title: "Project Setup", detail: "Create booking with site address, scope summary, and total contract amount." },
      { title: "Trade Sequencing", detail: "Create tasks for demolition, framing, drywall, flooring, and final inspection." },
      { title: "Milestone Payments", detail: "Log deposit and completion payments under the same booking ID." },
    ],
    keyFeatures: [
      "Multiple tasks per booking with independent due dates",
      "Multiple payments per booking (deposits + final balance)",
      "Cross-trade employee directory",
      "Live Kanban progress tracking",
    ],
    exampleServices: [
      { name: "Home Remodeling & Renovation", duration: "480 mins", note: "Multi-stage interior renovation coordination" },
      { name: "Flooring & Drywall Installation", duration: "240 mins", note: "Subfloor prep, board hanging, finishing" },
      { name: "Fencing & Deck Building", duration: "360 mins", note: "Post setting, framing, weatherproof sealing" },
    ],
    teamCoordination:
      "Assign each milestone task to the right trade specialist (carpenter, concrete tech, drywall finisher) and monitor overdue tasks daily.",
    customerNeeds:
      "Homeowners and commercial developers want predictable timelines, clean milestone billing, and one point of accountability.",
    quoteAndInvoiceFlow:
      "Log deposit and milestone payments directly against the booking; formal multi-line Quotes & Invoices are planned.",
    relatedSlugs: ["electrical", "painting", "handyman"],
    faqs: [
      {
        q: "Can a contracting booking have multiple milestone payments?",
        a: "Yes. FlowOps supports a one-to-many relationship between bookings and payments.",
      },
    ],
    niches: [
      "General Contracting",
      "Construction",
      "Home Remodeling",
      "Renovation",
      "Demolition",
      "Concrete Services",
      "Drywall",
      "Flooring",
      "Carpentry",
      "Fencing",
      "Deck Building",
      "Garage Door Services",
      "Chimney Services",
    ],
  },
  {
    slug: "painting",
    name: "Residential & Commercial Painting",
    category: "Painting",
    shortDescription:
      "Manage interior/exterior painting bookings, prep & coat tasks, crew assignments, and client sign-offs.",
    heroTitle: "Organized Scheduling & Crew Tracking for Painting Contractors",
    heroSubtitle:
      "Keep surface prep, primer, finish coats, crew availability, and customer payments cleanly aligned.",
    challenges: [
      "Multi-room or exterior jobs span several days and require coordinated prep, priming, and finish coats.",
      "Color codes and surface notes get lost between the estimate and the crew arriving on-site.",
      "Chasing final balances after walkthroughs slows down cash flow.",
    ],
    howFlowOpsHelps: [
      "Store paint codes, room lists, and prep requirements in Booking special instructions.",
      "Track prep, coat, and walkthrough tasks on the Kanban board.",
      "Log deposits and final payments right after client walkthrough.",
    ],
    workflows: [
      { title: "Scope & Color Notes", detail: "Record room count, interior/exterior scope, and paint specs on booking." },
      { title: "Prep to Finish", detail: "Track masking, sanding, priming, and final coat tasks." },
      { title: "Walkthrough & Review", detail: "Settle final payment and capture a 5-star review." },
    ],
    keyFeatures: [
      "Booking notes for paint specs & room details",
      "Multi-stage Kanban task workflow",
      "Crew availability management",
      "Payment & review tracking",
    ],
    exampleServices: [
      { name: "Interior Room & Trim Painting", duration: "240 mins", note: "Masking, patching, two-coat finish" },
      { name: "Exterior Weatherproof Painting", duration: "420 mins", note: "Power wash prep, primer, exterior coat" },
      { name: "Commercial Office Repaint", duration: "360 mins", note: "After-hours scheduling, low-VOC finish" },
    ],
    teamCoordination:
      "Coordinate prep specialists and finish painters across residential and commercial bookings without double-booking.",
    customerNeeds:
      "Clients expect clean drop-cloth protection, crisp lines, on-time completion, and transparent pricing.",
    quoteAndInvoiceFlow:
      "Record booking totals and milestone payments in FlowOps Payments.",
    relatedSlugs: ["general-contracting", "cleaning", "handyman"],
    faqs: [
      {
        q: "Where can we store paint color codes for a job?",
        a: "Use the Special Instructions field on the Booking so every assigned painter can reference them.",
      },
    ],
    niches: [
      "Residential Painting",
      "Commercial Painting",
      "Interior Painting",
      "Exterior Painting",
    ],
  },
  {
    slug: "handyman",
    name: "Handyman, Appliance & Home Repair",
    category: "Property & Home Services",
    shortDescription:
      "Handle multi-skill home repairs, appliance diagnostics, locksmith, roofing, garage doors, and moving/junk jobs.",
    heroTitle: "Built for Fast-Moving Handyman & Home Repair Teams",
    heroSubtitle:
      "Juggle high daily job volume, varied repair skills, parts notes, and instant payment logging without slowing down.",
    challenges: [
      "Handyman and appliance teams run 5–8 short jobs per technician per day—any delay cascades.",
      "Every job requires different tools and specializations (PCB diagnostics vs. carpentry vs. locksmith).",
      "Small-ticket cash and card payments are easy to lose track of by Friday.",
    ],
    howFlowOpsHelps: [
      "Maintain a clear Service Catalog covering appliance repair, carpentry, locksmith, and general fixes with accurate durations.",
      "Match bookings to specialists by trade and live availability.",
      "Log every Cash, Card, or Bank Transfer payment on the spot.",
    ],
    workflows: [
      { title: "Quick Booking", detail: "Pick customer, select repair service, and set time window." },
      { title: "Specialist Dispatch", detail: "Assign Appliance Tech or Handyman based on skill and availability." },
      { title: "Same-Day Close", detail: "Mark task completed, log payment, and track customer rating." },
    ],
    keyFeatures: [
      "Fast booking creation with duration estimates",
      "Multi-trade employee specializations",
      "Daily task priority & overdue tracking",
      "Instant payment status updates",
    ],
    exampleServices: [
      { name: "Automatic Washing Machine Repair", duration: "90 mins", note: "Motor, suspension, valve, and PCB diagnostics" },
      { name: "Refrigerator Gas Leak & Cooling Fix", duration: "105 mins", note: "Capillary flush, drier, R600a recharge" },
      { name: "General Handyman & Fixture Fix", duration: "60 mins", note: "Doors, locks, shelving, minor plumbing/electrical" },
    ],
    teamCoordination:
      "Keep general handymen and specialized appliance/locksmith/roofing techs organized in one roster.",
    customerNeeds:
      "Homeowners want same-day or next-day slots, clear repair pricing, and trustworthy technicians.",
    quoteAndInvoiceFlow:
      "Record per-visit payments immediately under /payments so daily cash reconciliation takes minutes.",
    relatedSlugs: ["plumbing", "electrical", "general-contracting"],
    faqs: [
      {
        q: "Does FlowOps work for specialized trades like Locksmith, Roofing, or Junk Removal?",
        a: "Yes. You can configure any service catalog items, durations, and technician specializations.",
      },
    ],
    niches: [
      "Handyman Services",
      "Appliance Repair",
      "Locksmith Services",
      "Garage Door Repair",
      "Window Installation",
      "Chimney Sweeping",
      "Junk Removal",
      "Moving Services",
    ],
  },
  {
    slug: "roofing",
    name: "Roofing & Exterior Protection",
    category: "Property & Home Services",
    shortDescription:
      "Coordinate roof inspections, leak patching, full replacements, crew tasks, and milestone payments.",
    heroTitle: "Built for Roofing Inspections, Repairs & Replacements",
    heroSubtitle:
      "Keep weather-sensitive schedules, material & safety notes, multi-crew tasks, and project payments organized in FlowOps.",
    challenges: [
      "Rain and wind force frequent rescheduling of tear-offs and shingle installations.",
      "Inspection notes, roof pitch details, and leak locations get lost before the crew arrives.",
      "Roofing projects often split into deposit and final-completion payments.",
    ],
    howFlowOpsHelps: [
      "Reschedule weather-impacted jobs quickly on the Bookings Calendar.",
      "Break each roofing booking into inspection, tear-off, installation, and final cleanup tasks.",
      "Record deposit and completion payments under the same booking ID.",
    ],
    workflows: [
      { title: "Roof Inspection", detail: "Schedule diagnostic visit and capture leak/shingle notes in special instructions." },
      { title: "Crew Execution", detail: "Track tear-off, underlayment, and installation tasks on the Kanban board." },
      { title: "Settlement & Review", detail: "Log milestone payments and record post-job customer rating." },
    ],
    keyFeatures: [
      "Calendar view for rapid weather rescheduling",
      "Multi-task Kanban tracking per roofing job",
      "Multiple payment records per booking",
      "Verified 1–5 star customer reviews",
    ],
    exampleServices: [
      { name: "Roof Leak Inspection & Patching", duration: "90 mins", note: "Flashing check, shingle sealing, moisture trace" },
      { name: "Full Shingle / Metal Roof Replacement", duration: "480 mins", note: "Tear-off, membrane, installation, magnet sweep" },
      { name: "Gutter & Flashing Maintenance", duration: "120 mins", note: "Downspout clearing and seam sealing" },
    ],
    teamCoordination:
      "Separate inspection specialists from full installation crews and track daily availability.",
    customerNeeds:
      "Homeowners want fast leak response, transparent project timelines, and spotless yard cleanup.",
    quoteAndInvoiceFlow:
      "Track deposit and final payments per booking in FlowOps Payments; formal PDF Quotes & Invoices are on the roadmap.",
    relatedSlugs: ["general-contracting", "handyman", "pressure-washing"],
    faqs: [
      {
        q: "Can FlowOps track both roof inspections and multi-day replacements?",
        a: "Yes. Use individual tasks with due dates under a single booking to track multi-day roofing milestones.",
      },
    ],
    niches: ["Roofing", "Roof Repair", "Roof Inspection", "Gutter & Flashing"],
  },
  {
    slug: "pool-service",
    name: "Pool, Spa & Specialty Outdoor Services",
    category: "Outdoor & Specialty Services",
    shortDescription:
      "Organize pool & spa maintenance, mobile auto detailing, pet care, and specialty outdoor service routes.",
    heroTitle: "Streamline Pool, Auto Detailing & Specialty Route Services",
    heroSubtitle:
      "Manage repeat client properties, technician schedules, service checklists, and payments in one modern hub.",
    challenges: [
      "Specialty outdoor teams serve repeat residential clients across wide neighborhoods.",
      "Chemical readings, gate instructions, or vehicle/pet notes need to stay attached to each customer.",
      "Tracking dozens of small-to-medium payments every week gets chaotic without a central ledger.",
    ],
    howFlowOpsHelps: [
      "Store gate codes, pool/vehicle specs, and client preferences in CRM and booking instructions.",
      "Organize service packages (weekly pool balance, full ceramic detail, pressure wash) with clear durations.",
      "Monitor Paid vs. Pending payments and collect 1–5 star reviews.",
    ],
    workflows: [
      { title: "Client & Asset Notes", detail: "Save property address and equipment/vehicle notes in customer & booking records." },
      { title: "Route & Task Execution", detail: "Assign technicians and track completion across daily tasks." },
      { title: "Payment & Retention", detail: "Log payments cleanly and track high-rating repeat clients." },
    ],
    keyFeatures: [
      "Customer CRM with address & city filtering",
      "Package-based Service Catalog",
      "Calendar & Kanban task views",
      "Payment & Review analytics",
    ],
    exampleServices: [
      { name: "Pool Chemical Balance & Skim", duration: "45 mins", note: "pH/chlorine balance, basket clean, filter backwash" },
      { name: "Mobile Auto Interior & Exterior Detail", duration: "150 mins", note: "Foam wash, clay bar, steam interior, wax" },
      { name: "Driveway & Patio Pressure Wash", duration: "90 mins", note: "High-PSI surface wash and stain treatment" },
    ],
    teamCoordination:
      "Assign route specialists clearly and monitor workload using employee availability and Kanban columns.",
    customerNeeds:
      "Clients value reliability, zero hassle at the gate/driveway, and consistent quality every visit.",
    quoteAndInvoiceFlow:
      "Log per-visit payments cleanly; recurring subscription billing is on the FlowOps roadmap.",
    relatedSlugs: ["landscaping", "pressure-washing", "cleaning"],
    faqs: [
      {
        q: "Is FlowOps suitable for mobile auto detailing or pet care?",
        a: "Yes. Any location-based service with scheduled appointments, staff tasks, and payments fits FlowOps directly.",
      },
    ],
    niches: [
      "Pool and Spa Services",
      "Pool Maintenance",
      "Auto Detailing",
      "Dog Walking",
      "Pet Waste Removal",
      "Excavation",
      "Flooring Installation",
    ],
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing & Exterior Restoration",
    category: "Outdoor & Specialty Services",
    shortDescription:
      "Schedule driveway, siding, roof soft-wash, and commercial storefront cleaning with clear pricing.",
    heroTitle: "Book, Dispatch & Bill Pressure Washing Jobs Effortlessly",
    heroSubtitle:
      "Standardize square-footage packages, water-access notes, crew tasks, and fast payments in FlowOps.",
    challenges: [
      "Exterior washing depends on water-hookup access and surface type (soft wash vs. high PSI).",
      "Multi-zone properties (driveway, patio, siding, gutters) need clear task breakdowns.",
      "Weather delays require fast calendar rescheduling without losing customer context.",
    ],
    howFlowOpsHelps: [
      "Keep surface-specific instructions on every Booking so crews bring the right nozzles and solutions.",
      "Schedule and reschedule easily on the Bookings Calendar.",
      "Track every completed wash and payment in real time.",
    ],
    workflows: [
      { title: "Package Selection", detail: "Pick driveway, patio, or full-exterior wash from your Service Catalog." },
      { title: "Crew Dispatch", detail: "Assign exterior tech with water-access and surface notes." },
      { title: "Close & Review", detail: "Log payment and capture before/after customer satisfaction." },
    ],
    keyFeatures: [
      "Standardized exterior wash packages",
      "Calendar rescheduling for weather",
      "Booking-level surface & access notes",
      "Live payment & review tracking",
    ],
    exampleServices: [
      { name: "Driveway & Sidewalk Pressure Wash", duration: "90 mins", note: "Surface cleaner pass and oil stain pre-treat" },
      { name: "House Siding Soft Wash", duration: "120 mins", note: "Low-pressure biodegradable algae & mildew removal" },
      { name: "Commercial Storefront Wash", duration: "75 mins", note: "Early-morning walkway & awning wash" },
    ],
    teamCoordination:
      "Keep exterior washing crews coordinated with clear daily task lists and availability statuses.",
    customerNeeds:
      "Property owners want dramatic curb-appeal results without damage to siding, plants, or pavers.",
    quoteAndInvoiceFlow:
      "Fixed package rates feed booking totals directly, with Cash, Card, and Bank Transfer logged per job.",
    relatedSlugs: ["cleaning", "landscaping", "pool-service"],
    faqs: [
      {
        q: "Can I add surface notes like 'brick pavers' or 'stucco' to a job?",
        a: "Yes. Every booking includes a Special Instructions field for surface and access details.",
      },
    ],
    niches: ["Pressure Washing", "Exterior Cleaning", "Gutter Cleaning"],
  },
  {
    slug: "facility-maintenance",
    name: "Commercial & Facility Maintenance",
    category: "Other Commercial Services",
    shortDescription:
      "Coordinate multi-trade building maintenance, commercial contracts, preventive checks, and multi-team tasks.",
    heroTitle: "Unified Operations for Commercial & Facility Maintenance Teams",
    heroSubtitle:
      "Manage multi-service contractors, building accounts, specialized technicians, and stage payments in one platform.",
    challenges: [
      "Commercial buildings require HVAC, electrical, plumbing, and janitorial coordination under one roof.",
      "Facility managers demand clear accountability, SLAs, and reliable invoicing/payment records.",
      "Dispatching multiple teams across sites breaks down in disconnected spreadsheets.",
    ],
    howFlowOpsHelps: [
      "House all trade categories in one Service Catalog and one cross-functional Employee Directory.",
      "Coordinate multi-department tasks under a single commercial Booking.",
      "Monitor overall revenue, pending tasks, and service ratings from the executive Dashboard.",
    ],
    workflows: [
      { title: "Account & Site Setup", detail: "Store commercial building contacts, addresses, and access protocols." },
      { title: "Cross-Trade Dispatch", detail: "Assign HVAC, electrical, and cleaning tasks under one scheduled visit." },
      { title: "Executive Reporting", detail: "Track bank transfer settlements, pending tasks, and site ratings." },
    ],
    keyFeatures: [
      "Multi-trade Service Catalog & Employee roster",
      "Multi-task Kanban board per commercial booking",
      "Bank Transfer & Card payment tracking",
      "Live executive Dashboard KPIs",
    ],
    exampleServices: [
      { name: "Monthly Commercial HVAC & Electrical Audit", duration: "180 mins", note: "Chiller check, DB panel thermal scan" },
      { name: "Office Janitorial & Sanitization", duration: "240 mins", note: "Workstations, restrooms, common areas" },
      { name: "Building Preventive Handyman Sweep", duration: "120 mins", note: "Doors, lighting, plumbing fixtures" },
    ],
    teamCoordination:
      "Give operations managers a single view of every trade specialist's availability and active task load.",
    customerNeeds:
      "Commercial clients expect zero disruption to tenants, documented completion, and clean bank-transfer reconciliation.",
    quoteAndInvoiceFlow:
      "Track commercial booking amounts and Bank Transfer references today; formal contract invoicing is on the roadmap.",
    relatedSlugs: ["hvac", "electrical", "general-contracting"],
    faqs: [
      {
        q: "Can FlowOps support multi-service contractors?",
        a: "Yes. FlowOps is built around flexible service categories and employee specializations so one company can run multiple trades together.",
      },
    ],
    niches: [
      "Commercial Maintenance",
      "Facility Maintenance",
      "Property Maintenance",
      "Building Services",
      "Multi-Service Contractors",
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryProfile | undefined {
  return INDUSTRIES_DATA.find((ind) => ind.slug === slug);
}

export function getAllSearchableNiches(): {
  niche: string;
  parentName: string;
  parentSlug: string;
  category: string;
}[] {
  const results: {
    niche: string;
    parentName: string;
    parentSlug: string;
    category: string;
  }[] = [];
  for (const ind of INDUSTRIES_DATA) {
    for (const niche of ind.niches) {
      results.push({
        niche,
        parentName: ind.name,
        parentSlug: ind.slug,
        category: ind.category,
      });
    }
  }
  return results;
}
