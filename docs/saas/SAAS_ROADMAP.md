# FlowOps — Commercial SaaS Roadmap & Readiness Plan

**Objective:** Evolve FlowOps from a single-tenant prototype into a secure, multi-tenant commercial SaaS without breaking existing modules.

---

## 1. Ordered Development Roadmap

### Phase 1 — Stabilize & Unify Existing Business Workspace (Immediate)
1. Fix the 5 failing tests in `backend/tests/test_dashboard.py` (replace MySQL-only `DATE_FORMAT` in `dashboard.py` with dialect-safe grouping or Python-side month bucketing).
2. Add missing `POST`, `PUT`, `PATCH /availability`, and `DELETE` endpoints to `backend/app/routers/employees.py` + tests.
3. Wire `frontend/src/app/dashboard/page.tsx`, `customers/page.tsx`, `services/page.tsx`, `bookings/page.tsx`, and `employees/page.tsx` to FastAPI (`/api/v1/*`) and retire `localStorage` as source of truth.
4. Align enum mismatches (`Task.priority` `Urgent` if needed; `Payment.payment_method` alignment) and remove conflicting `cascade="all, delete-orphan"` on `Customer.bookings`.

### Phase 2 — Multi-Tenancy & Authentication Foundation (Commercial Blocker)
1. Implement `organizations`, `users`, `roles`, `permissions`, `role_permissions`, `organization_memberships`, and `user_sessions`.
2. Execute the zero-data-loss migration adding `organization_id` to all 7 business tables and converting global `UNIQUE` constraints to composite `(organization_id, ...)` constraints.
3. Implement `/api/v1/auth/*` (register organization + owner, login, refresh, logout, password reset) with Argon2/bcrypt hashing and HTTP-only refresh cookies.
4. Add FastAPI `get_current_membership` dependency and enforce tenant + RBAC scoping on every endpoint and cross-table foreign key check.
5. Add `/login`, `/signup`, `/forgot-password`, and `/settings/team` in the frontend; update Marketing **Log In** and **Get Started** links accordingly.

### Phase 3 — Commercial Business Workspace Expansion
1. **Quotes & Estimates (`/quotes`):** Create itemized quotes from Services, track approval status, convert approved quotes to Bookings.
2. **Digital Invoicing (`/invoices`):** Generate printable/PDF invoices from Bookings, linked to `payments`.
3. **Organization Settings (`/settings`):** Business profile, logo, timezone, team invitations (`invitations` table), and role management.
4. **Audit Logging & Operational Alerts:** Add `audit_logs` table and dashboard alert cards (overdue tasks, unassigned bookings).

### Phase 4 — Technician & Customer Portals + Automation
1. **Employee / Technician Workspace:** Mobile-first view of assigned tasks/bookings, job instructions, status updates, and photo/note uploads (S3/GCS object storage).
2. **Customer Portal & Online Booking (`/book`):** Customer self-service requests, quote approvals, appointment tracking, invoice viewing, and review submission.
3. **Workflow Automation:** Service-to-task templates, scheduling conflict detection, recurring bookings, and SMS/email notifications.

### Phase 5 — SaaS Billing & Production Scale
1. **Subscriptions & Billing:** `subscription_plans`, `organization_subscriptions`, `billing_records`, and Stripe/payment gateway integration.
2. **Production Hardening:** Structured JSON logging, rate limiting, automated daily MySQL backups, read-replica/index tuning, and Next.js security upgrade (`next upgrade`).

---

## 2. Commercial Readiness: MVP Launch vs. Later

| Requirement | First Commercial Release (MVP) | Post-Launch / Scale |
| :--- | :--- | :--- |
| **Multi-tenant data isolation** | Mandatory (`organization_id` on all tables + server-side checks) | Row-level audit verification tests in CI |
| **Authentication & RBAC** | Mandatory (Email/password, JWT + refresh cookie, Owner/Admin/Staff roles) | SSO / OAuth, 2FA |
| **Input validation & error handling** | Mandatory (Pydantic v2 schemas, clean 4xx/5xx handlers, no raw SQL errors) | Request tracing IDs |
| **Database transactions & backups** | Mandatory (`Session` commit/rollback on multi-step writes; automated daily `mysqldump`/snapshots) | Point-in-time recovery + read replicas |
| **File / image storage** | Optional for MVP (defer photo attachments to Phase 4) | S3/GCS signed URLs + virus scanning |
| **Logging & monitoring** | Mandatory (structured request/error logs + `/health`) | OpenTelemetry, Sentry, APM |
| **Environment & deployment** | Mandatory (strict `.env` secrets, no default DB creds, HTTPS, restricted CORS) | Multi-region containers + CDN |
