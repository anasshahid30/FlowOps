"use client";

import React from "react";
import { Wrench, CheckCircle2, Layers } from "lucide-react";
import type { Service } from "@/data/service-data";

interface ServiceSummaryCardsProps {
  services: Service[];
}

export default function ServiceSummaryCards({ services }: ServiceSummaryCardsProps) {
  const totalCount = services.length;
  const activeCount = services.filter((s) => s.status === "Active").length;
  const categoriesCount = new Set(services.map((s) => s.category)).size;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total Services */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Total Services
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-indigo-bg flex items-center justify-center text-indigo">
            <Wrench size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {totalCount}
          </span>
          <span className="text-slate text-[12px]">Offered across Lahore</span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light flex items-center justify-between">
          <span>Active catalog entries</span>
          <span className="text-slate font-medium tabular-nums">{totalCount} services</span>
        </div>
      </div>

      {/* Active Services */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Active Services
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-emerald-bg flex items-center justify-center text-emerald">
            <CheckCircle2 size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {activeCount}
          </span>
          <span className="inline-flex items-center text-emerald text-[11.5px] font-semibold bg-emerald-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
            {totalCount > 0 ? Math.round((activeCount / totalCount) * 100) : 0}% available
          </span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light flex items-center justify-between">
          <span>Ready for customer booking</span>
          <span className="text-emerald font-medium tabular-nums">{activeCount} active</span>
        </div>
      </div>

      {/* Service Categories */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Service Categories
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-lavender flex items-center justify-center text-periwinkle">
            <Layers size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {categoriesCount}
          </span>
          <span className="text-slate text-[12px]">Specialized sectors</span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>AC, Plumbing, Electrical, Cleaning & Appliances</span>
        </div>
      </div>
    </div>
  );
}
