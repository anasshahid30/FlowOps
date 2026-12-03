# FlowOps Public Marketing Website Architecture

## Route Separation

The public marketing website uses the Next.js App Router route group `src/app/(marketing)/`, keeping its layout (`MarketingNavbar` + `MarketingFooter`) completely separate from the authenticated operational workspace routes (`/dashboard`, `/customers`, `/services`, `/bookings`, `/employees`, `/tasks`, `/payments`), which continue using `AppShell` and `AppSidebar`.

### Public Marketing Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Commercial SaaS homepage (14 sections including Hero, Workflow, Modules, Roles, Industries, FAQ, CTA) |
| `/features` | Features overview organized into 6 operational categories |
| `/features/[feature]` | 15 individual feature detail pages (`generateStaticParams` + `generateMetadata`) |
| `/industries` | Searchable Industry Directory across 11 categories & 60+ niches |
| `/industries/[industry]` | 13 tailored industry pages (HVAC, Plumbing, Electrical, Cleaning, Landscaping, Roofing, Pest Control, General Contracting, Painting, Handyman, Pool Service, Pressure Washing, Facility Maintenance) |
| `/solutions` | Solutions by sector & business stage (Home, Commercial, Small Business, Growing Teams, Multi-Team) |
| `/resources` | Operations Resource Center with guides & insights |
| `/resources/[article]` | 8 long-form operational guides with Table of Contents |
| `/pricing` | 4-tier plan structure (Starter, Growth, Business, Enterprise) + Live vs. Planned capability comparison |
| `/about` | FlowOps mission & product vision |
| `/contact` | Validated demo/contact form (note: `/api/v1/contact` backend endpoint not yet connected) |
| `/faq` | General & platform FAQs |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/sitemap.xml` | Dynamic sitemap (`src/app/sitemap.ts`) |
| `/robots.txt` | Crawler rules (`src/app/robots.ts`) |

## Component & Data Structure

- **Data Modules (`src/data/marketing/`):** `features-data.ts`, `industries-data.ts`, `resources-data.ts`, `pricing-data.ts`
- **Reusable Components (`src/components/marketing/`):**
  - `MarketingNavbar.tsx` (sticky header, mega-menus, mobile drawer)
  - `MarketingFooter.tsx`
  - `FlowOpsLogo.tsx`
  - `MotionPrimitives.tsx` (`RevealSection`, `StaggerGrid`, `StaggerItem`, `AnimatedCounter` honoring `prefers-reduced-motion`)
  - `ProductMockups.tsx` (`InteractivePlatformPreview`, `ProductMockup`)
  - `IndustryDirectoryClient.tsx`
  - `FaqAccordion.tsx`, `Breadcrumbs.tsx`, `CtaSection.tsx`, `ContactForm.tsx`
