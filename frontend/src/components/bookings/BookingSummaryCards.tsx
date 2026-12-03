"use client";

import React from "react";
import { CalendarCheck, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import type { BookingRecord } from "@/data/booking-data";

interface BookingSummaryCardsProps {
  bookings: BookingRecord[];
}

const TODAY_DATE = "2026-10-21";

export default function BookingSummaryCards({ bookings }: BookingSummaryCardsProps) {
  const today = TODAY_DATE;

  const totalCount = bookings.length;
  const upcomingCount = bookings.filter(
    (b) => (b.status === "Confirmed" || b.status === "In Progress") && b.date >= today
  ).length;
  const completedCount = bookings.filter((b) => b.status === "Completed").length;
  const pendingCount = bookings.filter((b) => b.status === "Pending").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Total Bookings */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Total Bookings
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-indigo-bg flex items-center justify-center text-indigo">
            <CalendarCheck size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {totalCount}
          </span>
          <span className="text-slate text-[12px]">All-time records</span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>Active schedule database</span>
        </div>
      </div>

      {/* Upcoming Bookings */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Upcoming Bookings
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-lavender flex items-center justify-center text-periwinkle">
            <Clock size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {upcomingCount}
          </span>
          <span className="inline-flex items-center text-indigo text-[11.5px] font-semibold bg-lavender px-2 py-0.5 rounded-[var(--radius-pill)]">
            Active queues
          </span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>Confirmed & in-progress work</span>
        </div>
      </div>

      {/* Completed Bookings */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Completed Bookings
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
            {completedCount}
          </span>
          <span className="inline-flex items-center text-emerald text-[11.5px] font-semibold bg-emerald-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
            {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% rate
          </span>
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>Successfully fulfilled</span>
        </div>
      </div>

      {/* Pending Requests */}
      <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light transition-all shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-slate text-[13px] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Pending Requests
          </span>
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-amber-bg flex items-center justify-center text-amber">
            <AlertCircle size={16} />
          </div>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-ink text-2xl lg:text-[28px] font-bold tracking-tight tabular-nums"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {pendingCount}
          </span>
          {pendingCount > 0 && (
            <span className="inline-flex items-center text-amber text-[11.5px] font-semibold bg-amber-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
              Action needed
            </span>
          )}
        </div>
        <div className="mt-2 text-[12px] text-slate-light">
          <span>Awaiting confirmation</span>
        </div>
      </div>
    </div>
  );
}
