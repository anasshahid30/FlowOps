# FlowOps — SaaS Architecture Audit

**Assessment Date:** 2026-12-01  
**Scope:** Full-stack inspection of `/Users/mac/Documents/flowops` (`frontend/`, `backend/`, `database/`)

---

## 1. Current Technology Stack

| Layer | Technology / Library | Version / Details | Source |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | Next.js (App Router, Turbopack) | `16.4.2` (`cacheComponents: true`, `partialPrefetching: true`) | `frontend/package.json`, `frontend/next.config.ts` |
| **UI & Styling** | React, TypeScript, Tailwind CSS v4 | React `19.3.0`, TS `5`, `@tailwindcss/turbopack` `^4` | `frontend/package.json`, `frontend/src/app/globals.css` |
| **Frontend Libraries** | Framer Motion, Lucide React, Recharts | `14.5.0`, `1.61.0`, `3.10.1` | `frontend/package.json` |
| **Backend Framework** | FastAPI + Uvicorn | `0.115.0` / `0.30.6` | `backend/requirements.txt`, `backend/app/main.py` |
| **ORM & Migrations** | SQLAlchemy + Alembic | `2.0.35` / `1.13.3` | `backend/requirements.txt`, `backend/alembic/` |
| **Database** | MySQL 8.0.30 (InnoDB, `utf8mb4`) | Driver: `PyMySQL` `1.1.1` | `database/schema.sql`, `backend/.env` |
| **Testing** | Pytest + httpx (Backend), ESLint + `tsc` (Frontend) | `pytest` `8.3.3`, `httpx` `0.27.2` | `backend/tests/`, `frontend/package.json` |

---

## 2. Existing Functionality & Integration Status

### A. Public Marketing Website (Implemented)
- Served via `src/app/(marketing)/` with `MarketingNavbar` and `MarketingFooter`, separated from `AppShell`.
- Covers `/`, `/features`, `/features/[feature]` (15 pages), `/industries`, `/industries/[industry]` (13 pages), `/solutions`, `/resources`, `/resources/[article]` (8 pages), `/pricing`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`.
- Entry points to the app: **Log In** links to `/dashboard`; **Get Started** links to `/contact` (client-side validated form; no `/api/v1/contact` backend endpoint yet).

### B. Business Workspace Modules (Actual Code Status)

| Module | Frontend Route | Frontend Data Source | Backend Router (`backend/app/routers/`) | Actual Status |
| :--- | :--- | :--- | :--- | :--- |
| **Dashboard** | `/dashboard` | Static `kpiData` (`src/data/mock-data.ts`) | `dashboard.py` (`GET /api/v1/dashboard/summary`) | **Split / Partial:** Backend aggregates live MySQL data; frontend still reads static `mock-data.ts`. |
| **Customers** | `/customers` | `localStorage` (`src/data/customer-data.ts`) | `customers.py` (Full CRUD: `GET`, `POST`, `PUT`, `DELETE`) | **Split / Partial:** Backend CRUD is complete; frontend is not wired to API. |
| **Services** | `/services` | `localStorage` (`src/data/service-data.ts`) | `services.py` (Full CRUD: `GET`, `POST`, `PUT`, `DELETE`) | **Split / Partial:** Backend CRUD is complete; frontend is not wired to API. |
| **Bookings** | `/bookings` | `localStorage` (`src/data/booking-data.ts`) | `bookings.py` (`GET`, `POST`, `PUT`, `PATCH /status`, `POST /cancel`) | **Split / Partial:** Backend CRUD + cancel is complete; frontend is not wired to API. |
| **Employees** | `/employees` | `localStorage` (`src/data/employee-data.ts`) | `employees.py` (`GET` list & `GET /{id}` only) | **Incomplete Backend + Unwired Frontend:** Missing `POST`, `PUT`, `PATCH`, `DELETE` in `employees.py`. |
| **Tasks** | `/tasks` | Live API (`src/data/task-data.ts` → `/api/v1/tasks`) | `tasks.py` (`GET /summary`, `GET`, `POST`, `PUT`, `PATCH /status`, `DELETE`) | **Complete (Single-Tenant):** Wired end-to-end to MySQL. |
| **Payments & Reviews** | `/payments` | Live API (`src/data/payment-review-data.ts` → `/api/v1/payments`, `/reviews`) | `payments.py` & `reviews.py` | **Complete (Single-Tenant):** Wired end-to-end to MySQL. |

### C. Test Suite Findings
- Running `pytest` in `backend/` yields **54 passed, 5 failed** (`tests/test_dashboard.py`).
- Root cause: `backend/app/routers/dashboard.py` uses MySQL-specific `DATE_FORMAT` which fails under the SQLite in-memory test database used by `conftest.py`, and two test assertions hit `KeyError` on response shape mismatches.

---

## 3. Database Architecture

Seven relational tables exist in `database/schema.sql` and `backend/app/models/`:
1. `customers` (`customer_id` PK, `email` UNIQUE)
2. `services` (`service_id` PK, `service_name` UNIQUE)
3. `employees` (`employee_id` PK, `email` UNIQUE)
4. `bookings` (`booking_id` PK, FKs to `customers`, `services` with `ON DELETE RESTRICT`)
5. `tasks` (`task_id` PK, FKs to `bookings` `RESTRICT` and `employees` `SET NULL`)
6. `payments` (`payment_id` PK, FK to `bookings` `RESTRICT`)
7. `reviews` (`review_id` PK, `booking_id` UNIQUE FK `RESTRICT`, `customer_id` FK `RESTRICT`, `CHECK (rating >= 1 AND rating <= 5)`)

**Enum / Schema Mismatches Observed:**
- `Task.priority` DB enum is `('Low', 'Medium', 'High')` (`backend/app/models/task.py:15`), whereas UI/requirements reference `Urgent`.
- `Payment.payment_method` DB enum is `('Cash', 'Bank Transfer', 'Card')` (`backend/app/models/payment.py:14`), whereas requirements also mention `Credit Card`, `Debit Card`, `Online`.
- `Customer.bookings` SQLAlchemy relationship sets `cascade="all, delete-orphan"` (`backend/app/models/customer.py:21`), conflicting with the DB-level `ON DELETE RESTRICT` foreign key.

---

## 4. Authentication Architecture

- **Current State:** **None.** There are no `users`, `sessions`, `roles`, or `organizations` tables, no login/registration routes, no JWT/cookie verification, and no `Depends(...)` auth guards on any router in `backend/app/routers/`.
- **Frontend:** `/dashboard` and all workspace routes render directly without session checks; marketing **Log In** links straight to `/dashboard`.

---

## 5. Single-Tenant Assumptions & Multi-Tenancy Requirements

1. **No tenant discriminator:** None of the 7 tables carry `organization_id`.
2. **Global uniqueness collisions:** `customers.email`, `employees.email`, and `services.service_name` are globally `UNIQUE`. Two businesses cannot share a customer email or both offer `"AC General Service"`.
3. **Unscoped queries & IDs:** Endpoints accept bare integer IDs (`GET /api/v1/bookings/{booking_id}`) and query `db.query(Model)` without `organization_id` filtering.
4. **Dashboard & summary aggregations:** `dashboard.py`, `tasks.py /summary`, `payments.py /summary`, and `reviews.py /summary` aggregate across the entire table.

---

## 6. Technical Risks

| Risk | Severity | Location | Impact |
| :--- | :--- | :--- | :--- |
| **Zero Auth / Open APIs** | Critical | `backend/app/routers/*` | Anyone reaching port 8000 can read/modify/delete all records. |
| **Frontend Split Persistence** | High | `dashboard`, `customers`, `services`, `bookings`, `employees` pages | User edits in browser `localStorage` never reach MySQL; dashboard shows stale static numbers. |
| **Missing Employee Write APIs** | High | `backend/app/routers/employees.py` | Cannot create/edit/delete employees in MySQL from the UI. |
| **Global Unique Constraints** | High | `customers`, `services`, `employees` models | Blocks multi-tenant onboarding until converted to composite `(organization_id, ...)` uniques. |
| **SQLite Test Dialect Drift** | Medium | `backend/app/routers/dashboard.py` | 5 failing dashboard tests due to MySQL-only `DATE_FORMAT` in SQLite test runs. |
