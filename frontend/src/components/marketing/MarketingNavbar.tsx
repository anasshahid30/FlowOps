"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  CreditCard,
  FileText,
  HelpCircle,
  Layers,
  Menu,
  MessageSquare,
  PhoneCall,
  Sparkles,
  UserCheck,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { FlowOpsLogo } from "./FlowOpsLogo";

type MenuKey = "product" | "solutions" | "resources" | "company" | null;

const PRODUCT_LINKS = [
  { label: "Product Overview", href: "/features", icon: Layers, desc: "Explore the full FlowOps platform" },
  { label: "Scheduling & Calendar", href: "/features/scheduling-and-calendar", icon: CalendarDays, desc: "Coordinate appointments & slots" },
  { label: "Customer Management", href: "/features/customer-management", icon: Users, desc: "CRM profiles, addresses & history" },
  { label: "Job & Task Management", href: "/features/task-management", icon: CheckSquare, desc: "Kanban board & job checklists" },
  { label: "Quotes & Estimates", href: "/features/quotes-and-estimates", icon: FileText, desc: "Planned: itemized approvals" },
  { label: "Invoicing & Payments", href: "/features/payments", icon: CreditCard, desc: "Track paid, pending & cash ledger" },
  { label: "Employee Management", href: "/features/employee-management", icon: UserCheck, desc: "Specializations & availability" },
  { label: "Customer Portal", href: "/features/customer-portal", icon: MessageSquare, desc: "Planned: client self-service" },
  { label: "Business Automation", href: "/features/workflow-automation", icon: Sparkles, desc: "Planned: rule-based triggers" },
  { label: "Reporting & Analytics", href: "/features/business-reporting", icon: BarChart3, desc: "Live revenue & operational KPIs" },
];

const SOLUTIONS_LINKS = [
  { label: "All Industries", href: "/industries", icon: Building2, desc: "Search 60+ supported service niches" },
  { label: "Home Services", href: "/solutions#home-services", icon: Wrench, desc: "HVAC, plumbing, electrical & cleaning" },
  { label: "Commercial Services", href: "/solutions#commercial-services", icon: Building2, desc: "Facility & multi-trade maintenance" },
  { label: "Small Businesses", href: "/solutions#small-businesses", icon: Users, desc: "Solo pros & lean local crews" },
  { label: "Growing Teams", href: "/solutions#growing-teams", icon: UserCheck, desc: "Coordinate 5–25+ technicians" },
  { label: "Multi-Team Operations", href: "/solutions#multi-team", icon: Layers, desc: "Cross-trade dispatch & oversight" },
];

const RESOURCES_LINKS = [
  { label: "Resource Center", href: "/resources", icon: BookOpen, desc: "Playbooks for service operators" },
  { label: "Operations Guides", href: "/resources#guides", icon: FileText, desc: "Scheduling, CRM & payment guides" },
  { label: "Blog & Insights", href: "/resources#insights", icon: Sparkles, desc: "Practical advice for growing teams" },
  { label: "FAQs", href: "/faq", icon: HelpCircle, desc: "Answers on FlowOps & roadmap" },
  { label: "Help & Support", href: "/contact", icon: PhoneCall, desc: "Talk with the FlowOps team" },
];

const COMPANY_LINKS = [
  { label: "About FlowOps", href: "/about", icon: Building2, desc: "Our mission & product vision" },
  { label: "Contact", href: "/contact", icon: PhoneCall, desc: "Book a demo or ask a question" },
];

export function MarketingNavbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-[var(--shadow-card)]"
          : "bg-cream/95 backdrop-blur-sm border-b border-sand-dark/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-periwinkle rounded-lg">
          <FlowOpsLogo theme="light" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary marketing navigation" className="hidden lg:flex items-center gap-1">
          {(
            [
              { key: "product", label: "Product" },
              { key: "solutions", label: "Solutions" },
              { key: "resources", label: "Resources" },
              { key: "company", label: "Company" },
            ] as const
          ).map((item) => {
            const isActive = openMenu === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-expanded={isActive}
                onClick={() => toggleMenu(item.key)}
                className={`px-3.5 py-2 rounded-[var(--radius-md)] text-[14px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-lavender text-indigo"
                    : "text-ink hover:bg-white hover:text-indigo"
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}

          <Link
            href="/pricing"
            className={`px-3.5 py-2 rounded-[var(--radius-md)] text-[14px] font-medium transition-colors ${
              pathname === "/pricing"
                ? "bg-lavender text-indigo"
                : "text-ink hover:bg-white hover:text-indigo"
            }`}
          >
            Pricing
          </Link>
        </nav>

        {/* Right-side actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-4 py-2 text-[14px] font-semibold text-ink hover:text-indigo transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white text-[14px] font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-[var(--radius-md)] text-ink hover:bg-white border border-border"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Mega Dropdown */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={() => setOpenMenu(null)}
            className="hidden lg:block absolute left-0 right-0 top-[72px] bg-white border-b border-border shadow-[var(--shadow-dropdown)]"
          >
            <div className="max-w-7xl mx-auto px-8 py-7">
              {openMenu === "product" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-9 grid grid-cols-2 gap-3">
                    {PRODUCT_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="group flex items-start gap-3 p-3 rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
                        >
                          <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-lavender text-indigo flex items-center justify-center flex-shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-[14px] font-semibold text-ink group-hover:text-indigo">
                              {link.label}
                            </div>
                            <div className="text-[12.5px] text-slate leading-snug mt-0.5">
                              {link.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="col-span-3 rounded-[var(--radius-lg)] bg-ink p-5 text-white flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-semibold uppercase tracking-wider text-periwinkle-light">
                        Live Workspace
                      </span>
                      <h3
                        className="text-[17px] font-bold mt-3 leading-snug"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        See FlowOps in action
                      </h3>
                      <p className="text-[13px] text-slate-light mt-2 leading-relaxed">
                        Open the live business operations app or schedule a guided walkthrough.
                      </p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        href="/dashboard"
                        className="px-3.5 py-2 rounded-[var(--radius-md)] bg-indigo hover:bg-periwinkle text-white text-[13px] font-semibold text-center transition-colors"
                      >
                        Open App Workspace
                      </Link>
                      <Link
                        href="/features"
                        className="px-3.5 py-2 rounded-[var(--radius-md)] bg-white/10 hover:bg-white/15 text-white text-[13px] font-medium text-center transition-colors"
                      >
                        All Features
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "solutions" && (
                <div className="grid grid-cols-3 gap-4">
                  {SOLUTIONS_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group flex items-start gap-3 p-3.5 rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
                      >
                        <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-lavender text-indigo flex items-center justify-center flex-shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-ink group-hover:text-indigo">
                            {link.label}
                          </div>
                          <div className="text-[12.5px] text-slate mt-0.5">{link.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {openMenu === "resources" && (
                <div className="grid grid-cols-3 gap-4">
                  {RESOURCES_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group flex items-start gap-3 p-3.5 rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
                      >
                        <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-lavender text-indigo flex items-center justify-center flex-shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-ink group-hover:text-indigo">
                            {link.label}
                          </div>
                          <div className="text-[12.5px] text-slate mt-0.5">{link.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {openMenu === "company" && (
                <div className="grid grid-cols-2 gap-4 max-w-2xl">
                  {COMPANY_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group flex items-start gap-3 p-3.5 rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
                      >
                        <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-lavender text-indigo flex items-center justify-center flex-shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-ink group-hover:text-indigo">
                            {link.label}
                          </div>
                          <div className="text-[12.5px] text-slate mt-0.5">{link.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) {
                setMobileOpen(false);
              }
            }}
            className="lg:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="px-4 py-5 space-y-5 max-h-[80vh] overflow-y-auto">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate mb-2">Product</p>
                <div className="grid grid-cols-1 gap-1">
                  {PRODUCT_LINKS.slice(0, 6).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate mb-2">Solutions & Industries</p>
                <div className="grid grid-cols-1 gap-1">
                  <Link href="/industries" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    All Industries Directory
                  </Link>
                  <Link href="/solutions" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    Solutions by Team Size
                  </Link>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate mb-2">Resources & Company</p>
                <div className="grid grid-cols-2 gap-1">
                  <Link href="/resources" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    Resources
                  </Link>
                  <Link href="/pricing" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    Pricing
                  </Link>
                  <Link href="/faq" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    FAQs
                  </Link>
                  <Link href="/about" className="px-3 py-2 rounded-[var(--radius-sm)] text-[14px] font-medium text-ink hover:bg-ivory">
                    About
                  </Link>
                </div>
              </div>
              <div className="pt-3 border-t border-border flex flex-col gap-2.5">
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 text-center rounded-[var(--radius-md)] border border-border text-ink font-semibold text-[14px]"
                >
                  Log In to Workspace
                </Link>
                <Link
                  href="/contact"
                  className="w-full py-2.5 text-center rounded-[var(--radius-md)] bg-indigo text-white font-semibold text-[14px]"
                >
                  Get Started / Book a Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
