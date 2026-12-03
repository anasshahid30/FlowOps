"use client";

import React from "react";
import { Users, UserCheck, UserPlus, TrendingUp } from "lucide-react";
import type { Customer } from "@/data/customer-data";

interface CustomerSummaryCardsProps {
  customers: Customer[];
}

export default function CustomerSummaryCards({ customers }: CustomerSummaryCardsProps) {
  const activeCount = customers.filter((c) => c.status === "Active").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total Customers */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Total Customers
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-indigo-bg flex items-center justify-center text-indigo">
            <Users size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            248
          </span>
          <span className="inline-flex items-center gap-1 text-emerald text-[11.5px] font-semibold bg-emerald-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
            <TrendingUp size={12} />
            +12.8%
          </span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light flex items-center justify-between">
          <span>Enterprise database total</span>
          <span className="text-slate font-medium tabular-nums">{customers.length} demo records</span>
        </div>
      </div>

      {/* Active Customers */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Active Customers
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-emerald-bg flex items-center justify-center text-emerald">
            <UserCheck size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            186
          </span>
          <span className="text-slate text-[12px]">75% active rate</span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light flex items-center justify-between">
          <span>Customers with recent bookings</span>
          <span className="text-emerald font-medium tabular-nums">{activeCount} active in demo</span>
        </div>
      </div>

      {/* New This Month */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            New This Month
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-lavender flex items-center justify-center text-periwinkle">
            <UserPlus size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            24
          </span>
          <span className="inline-flex items-center text-indigo text-[11.5px] font-semibold bg-lavender px-2 py-0.5 rounded-[var(--radius-pill)]">
            +6 vs last mo
          </span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>Steady customer acquisition</span>
        </div>
      </div>
    </div>
  );
}
