# FlowOps — Security Assessment

**Assessment Date:** 2026-12-01  
**Scope:** Authentication, Authorization, Tenant Isolation, API Security, Data Protection

---

## 1. Current Authentication & Session State

| Control | Current Implementation | Risk Level |
| :--- | :--- | :--- |
| Registration & Login | Not implemented (`users` table and auth routers do not exist) | Critical |
| Password Hashing | Not implemented (no `passlib`/`argon2`/`bcrypt` dependency) | Critical |
| Session / JWT Management | Not implemented | Critical |
| Protected Frontend Routes | Not implemented (`/dashboard`, `/customers`, etc. load directly) | Critical |
| API Authorization | Not implemented (all endpoints in `backend/app/routers/` are public) | Critical |
| Logout / Session Expiration | Not implemented | Critical |
| Password Recovery & Email Verification | Not implemented | High |

---

## 2. Authorization & Tenant Isolation Risks

1. **IDOR (Insecure Direct Object Reference):**
   - Endpoints such as `GET /api/v1/customers/{customer_id}`, `PUT /api/v1/bookings/{booking_id}`, `PATCH /api/v1/tasks/{task_id}/status`, and `DELETE /api/v1/reviews/{review_id}` look up records solely by primary key.
   - Once multi-tenancy is introduced, every query **must** scope by `organization_id` derived from the authenticated user's verified membership—never from a client-supplied `organization_id` body field alone.
2. **Role-Based Access Control (RBAC) Absence:**
   - All callers currently have full administrative capability on implemented endpoints.
   - Commercial FlowOps requires server-side permission checks distinguishing `Owner`, `Administrator`, `Office Manager`, `Dispatcher`, `Technician`, and `Accountant`, plus `Customer` portal scopes.
   - Hiding sidebar links in Next.js is **not** security; FastAPI dependencies must enforce permissions on every route.

---

## 3. API & Infrastructure Security Findings

| Finding | Location | Recommendation |
| :--- | :--- | :--- |
| **Permissive CORS** | `backend/app/core/config.py:19-24`, `backend/app/main.py:28-34` | Restrict `allow_methods` and `allow_headers` explicitly in production; load `CORS_ORIGINS` from environment variables. |
| **Raw DB Error Exposure** | `backend/app/main.py:66-68` (`/health`) | Return generic error status in production rather than raw `str(e)` SQLAlchemy exception strings. |
| **Default DB Credentials Fallback** | `backend/app/core/config.py:13-16` | Remove hardcoded `root:@127.0.0.1:3306` fallback for production environments; require explicit `DATABASE_URL` and `JWT_SECRET_KEY`. |
| **No Rate Limiting** | `backend/app/main.py` | Add rate limiting (e.g., on future `/auth/login`, `/auth/register`, `/contact`, and public booking endpoints). |
| **Next.js Security Advisory** | `frontend/package.json` (`next: 16.4.2`) | `next build` flagged a known security vulnerability in `16.4.2`; schedule `next upgrade` after verifying compatibility. |

---

## 4. Required Security Architecture for Commercial Launch

1. **Authentication:**
   - `Argon2id` (or `bcrypt`) password hashing.
   - Short-lived JWT access tokens (e.g., 15 min) + HTTP-only, `Secure`, `SameSite=Lax` refresh token cookies (with server-side `user_sessions` revocation table).
   - Mandatory email verification and time-limited password reset tokens.
2. **Tenant Context Dependency (`get_current_membership`):**
   - Extract user from verified token, validate `X-Organization-ID` (or active org claim) against `organization_memberships` (`status = 'Active'`), and inject `org_id` + `role` into all service/repository queries.
3. **Cross-Tenant Foreign Key Validation:**
   - When creating a `Booking` (`customer_id`, `service_id`), `Task` (`booking_id`, `employee_id`), `Payment` (`booking_id`), or `Review` (`booking_id`, `customer_id`), verify that **every referenced parent record belongs to the same `organization_id`**.
4. **Audit Logging:**
   - Record sensitive mutations (role changes, membership invites/removals, payment status overrides, deletions) in an `audit_logs` table.
