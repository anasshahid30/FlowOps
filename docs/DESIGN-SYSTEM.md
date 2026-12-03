# FlowOps Unified Design System

FlowOps unifies two complementary surfaces under one recognizable brand:
1. **Marketing Website (`src/app/(marketing)/`)**: Expressive, photo-led, scroll-choreographed, and cinematic.
2. **Business Application (`src/app/(dashboard,customers,services,bookings,employees,tasks,payments)/`)**: Calm, dense, high-clarity, and productivity-focused.

---

## 1. Typography

| Token / Role | Font Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| `--font-display` | `Fraunces`, Georgia, serif | `600`, `700`, `600 italic` | Marketing hero focal phrases, oversized stat numerals, editorial accents |
| `--font-heading` | `Plus Jakarta Sans`, system-ui, sans-serif | `500`, `600`, `700`, `800` | Marketing H1–H3, navbar, app page titles, KPI numerals, table headers |
| `--font-body` | `Inter`, system-ui, sans-serif | `400`, `500`, `600`, `700` | Body copy (`14px` app / `16–18px` marketing), forms, badges, tables |
| `.tabular-nums` | `font-variant-numeric: tabular-nums` | — | Financial amounts, durations, counts, and dashboard KPIs |

---

## 2. Color Palette

### Shared Core Tokens (`src/app/globals.css`)
- **Deep Ink Navy (`--color-ink`):** `#17243A` (App sidebar, primary text, high-contrast headers)
- **Warm Ivory (`--color-ivory`):** `#FAF9F6` (App canvas background)
- **Crisp Surface (`--color-surface`):** `#FFFFFF` (Cards, drawers, tables, modals)
- **Muted Slate (`--color-slate`):** `#68748A` (Secondary labels, metadata)
- **Pale Border (`--color-border`):** `#E7E8EE` (1px hairline dividers)
- **Emerald (`--color-emerald` / `--color-emerald-bg`):** `#169B77` / `#EEFBF5` (Completed, Paid, Available)
- **Amber (`--color-amber` / `--color-amber-bg`):** `#E9A23B` / `#FDF6E9` (Pending, Busy, Warnings)
- **Coral (`--color-coral` / `--color-coral-bg`):** `#E87972` / `#FEF0EF` (Cancelled, Failed, Destructive)

### Marketing Editorial Tokens
- **Deep Maritime Navy (`--color-navy-deep`):** `#121E31` (Dark storytelling bands, footer)
- **Signal Cobalt (`--color-cobalt` / `--color-cobalt-hover`):** `#2B4BF2` / `#1E3AD8` (Primary marketing CTAs)
- **Warm Cream (`--color-cream`):** `#FAF7F0` (Inviting editorial background)
- **Warm Sand (`--color-sand` / `--color-sand-dark`):** `#F1ECE1` / `#E5DEC9` (Alternating warm bands)
- **Marigold (`--color-marigold`):** `#F4A62A` (5-star ratings, dark-band accents)

### Application Accent Tokens
- **Rich Indigo (`--color-indigo` / `--color-indigo-hover`):** `#4D47C8` / `#3F3AB5` (App primary buttons, active states)
- **Electric Periwinkle (`--color-periwinkle`):** `#7875ED` (Focus rings, chart accents)
- **Soft Lavender (`--color-lavender`):** `#EEEDFF` (Selected sidebar/filter pills)

---

## 3. Spacing, Radii & Elevation

- **Spacing Scale:** `4px` base unit (`gap-3` 12px, `gap-4` 16px, `p-5`/`p-6` 20–24px inside app cards; `py-20`/`py-28` 80–112px on marketing bands).
- **Border Radii:**
  - `--radius-sm`: `6px` (badges, small controls)
  - `--radius-md`: `10px` (inputs, buttons)
  - `--radius-lg`: `14px` (app cards, tables)
  - `--radius-xl`: `18px` / `rounded-2xl` / `rounded-3xl` (marketing editorial containers & photo frames)
  - `--radius-pill`: `999px` (status badges, filter pills)
- **Shadows:**
  - `--shadow-card`: subtle 1–3px elevation for app cards
  - `--shadow-card-hover`: 4–12px elevation on hover
  - `--shadow-dropdown` / `--shadow-modal`: layered depth for floating marketing UI cards, mega-menus, and drawers

---

## 4. Components & Patterns

- **Buttons:** Primary (`bg-cobalt` on marketing, `bg-indigo` in app), Secondary (`bg-white border-border`), Ghost (`hover:bg-ivory`), Destructive (`text-coral`). Minimum `40px` touch target.
- **Forms:** 1px `border-border`, `bg-ivory/40` resting state transitioning to `bg-white` + `focus:border-indigo`, explicit labels and inline validation alerts.
- **Cards & Tables:** Hairline `1px` borders instead of heavy shadows; sticky/scrollable table containers on mobile (`overflow-x-auto`).
- **Navigation:**
  - Marketing: Sticky `MarketingNavbar` with accessible mega-menus, mobile drawer, and `ScrollProgressBar`.
  - App: Collapsible `AppSidebar` (`256px` / `72px` collapsed) + mobile slide-over drawer + `AppHeader`.
- **Modals & Drawers:** Slide-over detail/form drawers (`CustomerDetailsDrawer`, `BookingDetailsDrawer`, etc.) and centered confirmation dialogs.

---

## 5. Animation Principles

- **GPU-Only Properties:** Animate `transform` and `opacity` (never `width`/`height` on heavy layouts).
- **Easing:** `[0.22, 1, 0.36, 1]` for marketing entrances & interactive 3D/scroll choreography; `250ms cubic-bezier(0.4, 0, 0.2, 1)` for app sidebar & drawer transitions.
- **3D & Scroll Depth:** Pointer-reactive 3D perspective tilt (`Hero3DStage`) and scroll-linked progress/sticky transitions (`useScroll` + `useTransform`) disabled automatically on touch-small screens or when `prefers-reduced-motion: reduce` is active.

---

## 6. Responsive Breakpoints & Iconography

- **Breakpoints (Tailwind v4):** `sm` (`640px`), `md` (`768px` — app sidebar transitions from drawer to fixed rail), `lg` (`1024px` — marketing desktop grid & mega-menu), `xl` (`1280px`).
- **Iconography:** `lucide-react` (`1.61.0`) consistently across both marketing and app interfaces (`16px–20px` stroke icons).
