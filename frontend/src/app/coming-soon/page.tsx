"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Clock, Sparkles } from "lucide-react";

function ComingSoonContent() {
  const searchParams = useSearchParams();
  const pageName = searchParams.get("page") || "Module";

  return (
    <div className="max-w-2xl mx-auto py-12 md:py-20 text-center">
      {/* Decorative badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[var(--radius-pill)] bg-lavender text-indigo text-xs font-semibold mb-6">
        <Sparkles size={14} />
        <span>Roadmap Feature • Task 2+</span>
      </div>

      <div className="w-16 h-16 rounded-[var(--radius-xl)] flowops-gradient flex items-center justify-center mx-auto mb-6 text-white shadow-md">
        <Clock size={30} strokeWidth={2} />
      </div>

      <h2
        className="text-2xl md:text-3xl font-bold text-ink tracking-[-0.02em] mb-3"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {pageName} Management
      </h2>

      <p className="text-slate text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
        The <span className="font-semibold text-ink">{pageName}</span> module is scheduled for future tasks. Task 1 delivers the premium frontend foundation and comprehensive Dashboard.
      </p>

      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-6 text-left mb-8 shadow-card">
        <h4
          className="text-ink text-sm font-semibold mb-3 uppercase tracking-wider text-xs"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Planned capabilities for {pageName}:
        </h4>
        <ul className="space-y-2 text-sm text-slate">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-periwinkle flex-shrink-0" />
            Full CRUD operations with PostgreSQL/MySQL and Prisma/Drizzle
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-periwinkle flex-shrink-0" />
            Real-time status updates and activity audit trail
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-periwinkle flex-shrink-0" />
            Automated notifications and scheduling logic
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-periwinkle flex-shrink-0" />
            Comprehensive reporting and export to CSV/PDF
          </li>
        </ul>
      </div>

      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-white text-sm font-semibold rounded-[var(--radius-md)] hover:bg-ink-light transition-all duration-200"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        <ArrowLeft size={16} />
        Return to Dashboard
      </Link>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-slate text-sm">
          Loading preview...
        </div>
      }
    >
      <ComingSoonContent />
    </Suspense>
  );
}
