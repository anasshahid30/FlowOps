# FlowOps — Multi-Tenant Database Design & Migration Plan

**Status:** Architectural Specification Only (No migrations executed)  
**Target Engine:** MySQL 8.x (InnoDB, `utf8mb4`)

---

## 1. Core Multi-Tenant Identity & Authorization Entities

### 1.1 `organizations`
Represents each independent service business (tenant) using FlowOps.
- `id` (BIGINT/INT AUTO_INCREMENT PK)
- `name` (`VARCHAR(150) NOT NULL`)
- `slug` (`VARCHAR(120) NOT NULL UNIQUE`)
- `business_email` (`VARCHAR(150) NOT NULL`)
- `phone` (`VARCHAR(50) NULL`)
- `logo_url` (`VARCHAR(500) NULL`)
- `business_type` (`VARCHAR(100) NULL`, e.g., HVAC, Plumbing, Multi-Trade)
- `address` (`VARCHAR(255) NULL`)
- `timezone` (`VARCHAR(64) NOT NULL DEFAULT 'Asia/Karachi'`)
- `status` (`ENUM('Active', 'Suspended', 'Trial', 'Inactive') NOT NULL DEFAULT 'Active'`)
- `created_at`, `updated_at`

### 1.2 `users`
Represents individuals who can authenticate into FlowOps (owners, staff, technicians, or future portal customers).
- `id` (PK)
- `name` (`VARCHAR(150) NOT NULL`)
- `email` (`VARCHAR(150) NOT NULL UNIQUE`)
- `password_hash` (`VARCHAR(255) NOT NULL`)
- `email_verified_at` (`DATETIME NULL`)
- `status` (`ENUM('Active', 'Disabled', 'Pending') NOT NULL DEFAULT 'Active'`)
- `created_at`, `updated_at`

### 1.3 `roles` & `permissions` (Scalable RBAC)
- `roles`: `id`, `name` (`Owner`, `Administrator`, `Office Manager`, `Dispatcher`, `Technician`, `Accountant`), `slug` (UNIQUE), `is_system` (`BOOLEAN`)
- `permissions`: `id`, `key` (e.g., `customers.read`, `customers.write`, `bookings.assign`, `payments.refund`, `org.manage_members`), `description`
- `role_permissions`: `(role_id, permission_id)` composite PK

### 1.4 `organization_memberships`
Links `users` to `organizations` with a role. A single user can belong to multiple organizations.
- `id` (PK)
- `organization_id` (FK → `organizations.id` `ON DELETE CASCADE`)
- `user_id` (FK → `users.id` `ON DELETE CASCADE`)
- `role_id` (FK → `roles.id` `ON DELETE RESTRICT`)
- `status` (`ENUM('Active', 'Invited', 'Suspended') NOT NULL DEFAULT 'Active'`)
- `joined_at` (`DATETIME NULL`)
- **Unique Constraint:** `uq_org_member (organization_id, user_id)`

---

## 2. Relationship Between `employees` and `users`

**Design Rule:** An `Employee` record does **not** require a `User` login account.
- Small service businesses often manage field helpers/technicians on the dispatch board before giving them app logins.
- Therefore, `employees` remains a tenant-owned operational table (`organization_id NOT NULL`), with an **optional nullable `user_id`** (`FK → users.id ON DELETE SET NULL`).
- When a technician is invited to the future Technician Workspace, their `User` + `OrganizationMembership` (`Technician` role) is linked to their `Employee.user_id`.

---

## 3. Additional Future SaaS Entities (Evaluated, Not Yet Implemented)

| Entity | Purpose | Phase |
| :--- | :--- | :--- |
| `invitations` | Tokenized email invites (`organization_id`, `email`, `role_id`, `token_hash`, `expires_at`, `accepted_at`) | Phase 2 (Auth & Team) |
| `user_sessions` | Refresh token tracking (`user_id`, `token_hash`, `expires_at`, `revoked_at`, `user_agent`) | Phase 2 (Auth) |
| `subscription_plans` | Commercial plan catalog (`code`, `name`, `price_monthly`, `max_users`, `features_json`) | Phase 5 (Billing) |
| `organization_subscriptions` | Active tenant plan (`organization_id`, `plan_id`, `status`, `trial_ends_at`, `current_period_end`) | Phase 5 (Billing) |
| `billing_records` | SaaS platform invoices/receipts for tenant subscriptions | Phase 5 (Billing) |
| `audit_logs` | Immutable security & operational trail (`organization_id`, `actor_user_id`, `action`, `entity_type`, `entity_id`, `metadata_json`, `created_at`) | Phase 3 (Hardening) |
| `notifications` | In-app/SMS/email dispatch queue (`organization_id`, `user_id`, `channel`, `status`, `payload_json`) | Phase 4 (Automation) |

---

## 4. Transformation Plan for Existing 7 Business Tables

Every existing business table must become tenant-owned via `organization_id INT NOT NULL` with `FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE RESTRICT`:

| Table | Global Unique Change | New Composite Unique / Indexes | Ownership & FK Notes |
| :--- | :--- | :--- | :--- |
| `customers` | Drop `UNIQUE(email)` | `UNIQUE(organization_id, email)`; `INDEX(organization_id, status)`, `INDEX(organization_id, city)` | Different businesses can serve the same customer email independently. |
| `services` | Drop `UNIQUE(service_name)` | `UNIQUE(organization_id, service_name)`; `INDEX(organization_id, category, status)` | Multiple HVAC businesses can each have `"AC General Service"`. |
| `employees` | Drop `UNIQUE(email)` | `UNIQUE(organization_id, email)`; `INDEX(organization_id, availability)`; optional `user_id` FK | Supports staff without login accounts and staff with accounts. |
| `bookings` | None | `INDEX(organization_id, booking_date, status)`, `INDEX(organization_id, customer_id)` | App layer + DB must ensure `customer_id` & `service_id` belong to same `organization_id`. |
| `tasks` | None | `INDEX(organization_id, status, due_date)`, `INDEX(organization_id, employee_id)` | App layer must ensure `booking_id` & `employee_id` belong to same `organization_id`. |
| `payments` | None | `INDEX(organization_id, payment_status, payment_date)` | Ensures revenue summaries aggregate strictly within `organization_id`. |
| `reviews` | Keep `UNIQUE(booking_id)` | `INDEX(organization_id, rating)`, `UNIQUE(organization_id, booking_id)` | Enforces one review per booking within the tenant. |

---

## 5. Zero-Data-Loss Migration Strategy

To preserve all existing records (e.g., the 870 seeded records in `flowops_db`):

1. **Step 1 (Additive Tables):** Create `organizations`, `users`, `roles`, `permissions`, `role_permissions`, and `organization_memberships`.
2. **Step 2 (Default Tenant Seed):** Insert a default organization (e.g., `id = 1`, `name = 'FlowOps Demo Services'`, `slug = 'flowops-demo'`) and initial admin/owner user + membership.
3. **Step 3 (Nullable Column Add):** Add `organization_id INT NULL` to all 7 existing tables.
4. **Step 4 (Backfill):** Run `UPDATE <table> SET organization_id = 1 WHERE organization_id IS NULL;` across `customers`, `services`, `employees`, `bookings`, `tasks`, `payments`, `reviews`.
5. **Step 5 (Enforce Constraints):** Alter `organization_id` to `NOT NULL`, add `FK -> organizations(id)`, drop old global unique indexes on `customers.email`, `employees.email`, `services.service_name`, and create the new composite unique + lookup indexes.

---

## 6. Target Multi-Tenant ER Diagram

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ ORGANIZATION_MEMBERSHIPS : has
    USERS ||--o{ ORGANIZATION_MEMBERSHIPS : belongs_to
    ROLES ||--o{ ORGANIZATION_MEMBERSHIPS : grants

    ORGANIZATIONS ||--o{ CUSTOMERS : owns
    ORGANIZATIONS ||--o{ SERVICES : owns
    ORGANIZATIONS ||--o{ EMPLOYEES : owns
    ORGANIZATIONS ||--o{ BOOKINGS : owns
    ORGANIZATIONS ||--o{ TASKS : owns
    ORGANIZATIONS ||--o{ PAYMENTS : owns
    ORGANIZATIONS ||--o{ REVIEWS : owns

    USERS |o--o| EMPLOYEES : "optional login link"

    CUSTOMERS ||--o{ BOOKINGS : places
    SERVICES ||--o{ BOOKINGS : defines
    BOOKINGS ||--o{ TASKS : decomposes_into
    EMPLOYEES |o--o{ TASKS : assigned_to
    BOOKINGS ||--o{ PAYMENTS : settles
    BOOKINGS ||--o| REVIEWS : receives
    CUSTOMERS ||--o{ REVIEWS : writes
```
