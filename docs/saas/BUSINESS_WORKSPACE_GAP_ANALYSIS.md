# FlowOps — Business Workspace Gap Analysis

**Assessment Date:** 2026-12-01  
**Baseline:** Existing Next.js App (`src/app/(dashboard,customers,services,bookings,employees,tasks,payments)/`) & FastAPI Backend (`backend/app/routers/`)

---

## 1. Capability Classification Matrix

| Area | Capability | Classification | Evidence / Gap |
| :--- | :--- | :--- | :--- |
| **Business Overview** | Dashboard, revenue summaries, upcoming bookings, pending jobs | **Partially implemented** | `backend/app/routers/dashboard.py` computes live KPIs (with 5 SQLite test failures), but `frontend/src/app/dashboard/page.tsx` still displays static `kpiData` from `src/data/mock-data.ts`. |
| | Employee activity & operational alerts | **Missing** | No live employee workload panel or overdue/unassigned alert feed on `/dashboard`. |
| **Customer Management** | Profiles, contact details, addresses | **Partially implemented** | Backend CRUD complete (`customers.py`); frontend `/customers` still uses `localStorage` (`customer-data.ts`). |
| | Service history, customer notes, communication history | **Partially implemented / Missing** | Customer drawer shows mock bookings; DB lacks `customer_notes` and communication log tables. |
| **Service Management** | Catalog, pricing, descriptions, categories, active/inactive | **Partially implemented** | Backend CRUD complete (`services.py`); frontend `/services` still uses `localStorage` (`service-data.ts`). |
| **Scheduling & Bookings** | Booking calendar, appointment CRUD, statuses | **Partially implemented** | Backend CRUD + cancel complete (`bookings.py`); frontend `/bookings` still uses `localStorage` (`booking-data.ts`). |
| | Employee assignment on booking, conflict detection, recurring | **Missing** | Employees are assigned to `Tasks`, not directly on `Bookings`; no overlap/conflict check or recurrence rules. |
| **Employee Management** | Profiles, contact info, roles, availability | **Partially implemented** | Frontend `/employees` uses `localStorage`; backend `employees.py` only has `GET` (missing `POST`, `PUT`, `PATCH`, `DELETE`). |
| | Assigned jobs & employee performance metrics | **Missing** | No per-employee task/rating aggregation view. |
| **Job Management** | Task assignments, priorities, due dates, Kanban completion | **Already implemented** | `/tasks` is wired end-to-end to MySQL (`tasks.py`). Note: `Urgent` priority is not in DB enum (`Low`, `Medium`, `High`). |
| | Work notes & photo attachments | **Missing** | No file/photo upload storage or work-note timeline on tasks/bookings. |
| **Financial Management** | Payments, refunds, revenue summaries | **Already implemented** | `/payments` is wired end-to-end to MySQL (`payments.py`). Note: DB enum is `Cash`, `Bank Transfer`, `Card`. |
| | Quotes, estimates & digital invoices | **Missing** | No `quotes` or `invoices` tables, endpoints, or UI pages yet. |
| **Customer Relationships** | Reviews & customer feedback | **Already implemented** | `/payments` includes Reviews tab wired to `reviews.py` + MySQL (1–5 stars, 1 review per booking). |
| | Customer portal & automated follow-ups | **Missing** | Planned for future Customer Portal & Automation phases. |

---

## 2. Proposed Navigation Evaluation

| Proposed Section | Proposed Items | Existing Route / Status | Recommendation |
| :--- | :--- | :--- | :--- |
| **Overview** | Dashboard | `/dashboard` (Retain) | Wire `dashboard/page.tsx` to `/api/v1/dashboard/summary` and fix SQLite test compatibility. |
| **Customers** | Customers, Requests, Customer History | `/customers` (Retain) | Wire `/customers` to API; add Customer History tab in `CustomerDetailsDrawer`; add `/requests` later. |
| **Operations** | Schedule, Bookings, Jobs, Tasks, Services | `/bookings`, `/tasks`, `/services` (Retain) | Wire `/bookings` and `/services` to API; expose Calendar as `/schedule` or keep inside `/bookings`; keep `/tasks` as Kanban. |
| **Team** | Employees, Assignments, Availability | `/employees` (Retain) | Add `POST/PUT/PATCH/DELETE` to `employees.py`, wire `/employees` to API, add workload/assignment tab in drawer. |
| **Financials** | Quotes, Invoices, Payments | `/payments` (Retain) | Keep `/payments`; add Quotes and Invoices modules in Phase 3/4. |
| **Growth** | Reviews, Reports, Analytics, Automation | Reviews inside `/payments` | Optionally promote Reviews to `/reviews` or keep tabbed; add Reports/Automation later. |
| **Administration** | Business Profile, Users & Permissions, Org Settings, Billing, Integrations | **Missing** | Add `/settings/*` routes once `organizations`, `users`, and `organization_memberships` are implemented. |

---

## 3. Recommended Implementation Sequence

1. **Unify Existing Workspace on MySQL:** Complete `employees.py` write APIs, fix `dashboard.py` tests, and migrate `dashboard`, `customers`, `services`, `bookings`, and `employees` frontend pages off `localStorage` onto FastAPI.
2. **Introduce Auth & Multi-Tenancy:** Add `organizations`, `users`, `roles`, `organization_memberships`, backfill `organization_id`, and enforce JWT + server-side tenant scoping across all routers.
3. **Add Core Commercial SaaS Modules:** Quotes & Estimates, Digital Invoices, Organization Settings / Team Invites, and Contact/Lead Intake (`/requests`).
4. **Launch Companion Workspaces:** Employee/Technician Workspace (mobile-friendly job view + photo uploads) and Customer Portal.
