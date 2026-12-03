import React from "react";
import Link from "next/link";
import { FlowOpsLogo } from "./FlowOpsLogo";

export function MarketingFooter() {
  return (
    <footer className="bg-ink text-white border-t border-ink-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <FlowOpsLogo theme="dark" showSubtext />
            </Link>
            <p className="text-[14px] text-slate-light mt-4 max-w-sm leading-relaxed">
              The service business operations platform connecting customer records, scheduling,
              technician tasks, payments, and customer reviews in one organized workspace.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link
                href="/contact"
                className="px-4 py-2 rounded-[var(--radius-md)] bg-indigo hover:bg-periwinkle text-white text-[13px] font-semibold transition-colors"
              >
                Book a Demo
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-[var(--radius-md)] bg-white/10 hover:bg-white/15 text-white text-[13px] font-medium transition-colors"
              >
                Open App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-light mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link href="/features" className="text-white/80 hover:text-white transition-colors">All Features</Link></li>
              <li><Link href="/features/customer-management" className="text-white/80 hover:text-white transition-colors">Customer CRM</Link></li>
              <li><Link href="/features/scheduling-and-calendar" className="text-white/80 hover:text-white transition-colors">Scheduling & Calendar</Link></li>
              <li><Link href="/features/task-management" className="text-white/80 hover:text-white transition-colors">Task Kanban Board</Link></li>
              <li><Link href="/features/employee-management" className="text-white/80 hover:text-white transition-colors">Employee Roster</Link></li>
              <li><Link href="/features/payments" className="text-white/80 hover:text-white transition-colors">Payments Ledger</Link></li>
              <li><Link href="/features/business-reporting" className="text-white/80 hover:text-white transition-colors">Reporting</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-light mb-4">
              Industries
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link href="/industries" className="text-white/80 hover:text-white transition-colors">All Industries</Link></li>
              <li><Link href="/industries/hvac" className="text-white/80 hover:text-white transition-colors">HVAC & Cooling</Link></li>
              <li><Link href="/industries/plumbing" className="text-white/80 hover:text-white transition-colors">Plumbing</Link></li>
              <li><Link href="/industries/electrical" className="text-white/80 hover:text-white transition-colors">Electrical</Link></li>
              <li><Link href="/industries/cleaning" className="text-white/80 hover:text-white transition-colors">Cleaning & Janitorial</Link></li>
              <li><Link href="/industries/landscaping" className="text-white/80 hover:text-white transition-colors">Landscaping</Link></li>
              <li><Link href="/industries/facility-maintenance" className="text-white/80 hover:text-white transition-colors">Commercial Maintenance</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-light mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link href="/resources" className="text-white/80 hover:text-white transition-colors">Resource Center</Link></li>
              <li><Link href="/solutions" className="text-white/80 hover:text-white transition-colors">Solutions</Link></li>
              <li><Link href="/pricing" className="text-white/80 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/faq" className="text-white/80 hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-light mb-4">
              Company & Legal
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">About FlowOps</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-white/80 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-white/80 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-light">
          <p>© FlowOps. Service Business Management & Automation Platform.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
