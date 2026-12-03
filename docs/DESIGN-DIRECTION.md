# FlowOps Marketing Website — Design Direction

**Reference Benchmark:** [Jobber](https://www.getjobber.com/) (structure, visual energy, documentary photography, layered UI-over-photo storytelling, and typographic confidence)  
**Scope:** Public Marketing Website (`frontend/src/app/(marketing)/`) — authenticated Business Workspace (`/dashboard`, `/customers`, `/services`, `/bookings`, `/employees`, `/tasks`, `/payments`) retains its existing application design system untouched.

---

## 1. Why the Initial Design Was Rejected

- Relied on UI-only mockups without real service-business photography.
- Repeated uniform 3- and 4-column card grids across consecutive sections.
- Used generic muted indigo/purple gradients and uniform heading scales without editorial contrast or rhythm.

---

## 2. Typography System

Defined in `frontend/src/app/layout.tsx` and `frontend/src/app/globals.css`:

| Role | Font Family | Weights | Tracking & Leading | Usage Rules |
| :--- | :--- | :--- | :--- | :--- |
| **Display Accent & Large Stats** | `Fraunces` (`--font-display`) | `600`, `700`, `600 italic` | Tight display tracking | Italicized hero/section focal phrases (*"Get paid on time."*) and oversized numeric callouts (`7`, `60+`, `870`). |
| **Headings & Navigation** | `Plus Jakarta Sans` (`--font-heading`) | `500`, `600`, `700`, `800` | Hero: `-0.035em`, `1.01` leading; Section H2: `-0.025em`, `1.08–1.12` | Hero H1 (`44px–66px`) with controlled `<br />` line breaks; Section H2 (`30px–46px`). |
| **Body & UI Copy** | `Inter` (`--font-body`) | `400`, `500`, `600`, `700` | `16px–18px` lead (`1.6–1.65` leading) | Constrain editorial paragraphs to `46ch–50ch` for comfortable scanning. |
| **Eyebrow Labels** | `Inter` / `Plus Jakarta Sans` | `700` | `0.12em–0.14em`, `12px` uppercase | Short 2–4 word section markers above H2s. |

---

## 3. Color Palette & Token Roles

Defined in `frontend/src/app/globals.css` (`@theme inline`):

| Token | Hex | Role & Usage Rules |
| :--- | :--- | :--- |
| `--color-cream` | `#FAF7F0` | Warm inviting editorial surface (Hero, split section B, Industry spotlight cards). |
| `--color-sand` | `#F1ECE1` | Tactile warm contrast band (Interactive Workflow Showcase, Resources & FAQ band). |
| `--color-sand-dark` | `#E5DEC9` | Subtle warm hairline borders on Cream and Sand surfaces. |
| `--color-surface` | `#FFFFFF` | Crisp neutral surface for product UI cards, Split A, Industry section, and Credibility strip. |
| `--color-navy-deep` | `#121E31` | High-contrast anchor surface (Dark Scale/Workspaces band, Final CTA, Footer) and primary headings. |
| `--color-cobalt` | `#2B4BF2` | Primary action color (Get Started, Book a Walkthrough, active workflow labels). Hover: `#1E3AD8`. |
| `--color-marigold` | `#F4A62A` | Warm field accent for 5-star review ratings, dark-band eyebrows, and photo caption highlights. |
| `--color-emerald` | `#169B77` | Live status indicators, settled payments, and verified checkmarks. |
| `--color-slate` | `#68748A` | Secondary body copy and metadata labels. |

**Contrast & Restraint Rules:**
- Alternate surface temperatures (`Cream → White → Sand → White → Cream → Deep Navy → White → Sand → Deep Navy`) so consecutive sections never share the same background.
- Avoid decorative purple gradients or floating abstract blobs.

---

## 4. Photography Direction & Asset Inventory

**Direction:** Authentic, documentary-style photography of real service professionals in residential and commercial environments, paired with overlapping FlowOps UI cards rather than isolated stock thumbnails.

**Verified Local Assets (`frontend/public/images/marketing/`):**

| File | Source | Subject & Placement |
| :--- | :--- | :--- |
| `contractor-team.jpg` | Pexels (`8961065`) | Two field contractors on-site with tablet & radio — Hero layered composition & Landscaping spotlight. |
| `hvac-tech.jpg` | Pexels (`5463581`) | HVAC technician servicing an outdoor condenser — Editorial Split A (Scheduling & CRM) & HVAC spotlight. |
| `cleaning-pro.jpg` | Pexels (`5591850`) | Home cleaning specialist wiping a sunlit kitchen counter — Editorial Split B (Tasks & Reviews) & Cleaning spotlight. |
| `plumber-pipe.jpg` | Pexels (`7220892`) | Plumber adjusting a brass pipe fitting — Deep Navy Workspace strip & Plumbing spotlight. |
| `hvac-repair.jpg` | Pexels (`5463575`) | HVAC technician checking manifold gauges — Deep Navy Workspace strip & Roofing/Exterior spotlight. |
| `tools-pliers.jpg` | Pexels (`5691629`) | Precision trade pliers on stone surface — Electrical / Trade tools spotlight. |

*(Modular structure allows any asset in `frontend/public/images/marketing/` to be swapped with client-supplied photography without code refactoring.)*

---

## 5. Animation & Interaction Language

Implemented in `frontend/src/components/marketing/MotionPrimitives.tsx`, `WorkflowShowcase.tsx`, and `IndustrySpotlight.tsx`:
- **Easing:** Weighted natural curve `[0.22, 1, 0.36, 1]` (`0.22s` for tab switches, `0.48s` for scroll reveals).
- **Motion Types:** Scroll-triggered section reveals (`RevealSection`), animated numeric counters (`AnimatedCounter`), interactive 4-stage workflow tab crossfades (`AnimatePresence mode="wait"`), and subtle button/card hover states.
- **Accessibility:** Every animation respects `useReducedMotion()` and the global `@media (prefers-reduced-motion: reduce)` rule in `globals.css`.

---

## 6. Homepage Section Sequence

1. **Art-Directed Asymmetric Hero:** `Fraunces` + `Plus Jakarta Sans` headline, primary CTAs, live module trust points, and `contractor-team.jpg` with two overlapping FlowOps UI cards (`Booking #BK-104` and `Payment Settled · 5.0 ★`).
2. **Quiet Trade Credibility Bar:** Clean horizontal trade strip on Crisp White.
3. **Interactive Workflow Showcase (`#F1ECE1`):** 4 clickable operational stages (`Schedule & Book` → `Assign Technicians` → `Track Field Tasks` → `Collect & Review`) driving live UI compositions.
4. **Photo-Led Editorial Split A (`#FFFFFF`):** `hvac-tech.jpg` + overlapping Scheduled Job card paired with CRM & Scheduling storytelling.
5. **Photo-Led Editorial Split B (`#FAF7F0`):** `cleaning-pro.jpg` + overlapping Task Completed & 5.0 ★ Review card.
6. **Deep Maritime Navy Scale & Workspaces Band (`#121E31`):** Oversized `Fraunces` numbers (`7`, `60+`, `870`), Live Business Workspace vs. Planned Technician & Customer Portal panels with trade photography.
7. **Interactive Photo-Led Industry Spotlight (`#FFFFFF`):** Trade selector pills (`HVAC`, `Plumbing`, `Electrical`, `Cleaning`, `Landscaping`, `Roofing`) with matched trade photos and sample catalog durations.
8. **Resources Playbooks + Honest Proof & FAQ Split (`#F1ECE1`):** 3 operational guides + transparent FAQ accordion.
9. **High-Contrast Final CTA Band + Multi-Column Footer.**

---

## 7. Staged Rollout Plan

- **Stage 1:** Research & Design Direction *(Complete)*
- **Stage 2:** Homepage Redesign + Real Photography *(Complete; awaiting visual browser inspection)*
- **Stage 3:** Features Overview (`/features`) & 15 Feature Detail Pages (`/features/[feature]`)
- **Stage 4:** Comprehensive Pricing Experience (`/pricing`) with team-size selector, billing toggle, plan comparison, and add-ons
- **Stage 5:** Industry Directory (`/industries`) visual upgrade with photography
- **Stage 6:** Individual Industry Pages (`/industries/[industry]`) with trade-matched photography and deep workflows
- **Stage 7:** Resources, Company, and Legal pages refinement
