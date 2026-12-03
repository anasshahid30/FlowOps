"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, ArrowUpRight, Database } from "lucide-react";
import DashboardWelcome from "@/components/dashboard/DashboardWelcome";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import MetricCard from "@/components/dashboard/MetricCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import BookingStatusChart from "@/components/dashboard/BookingStatusChart";
import RecentBookingsTable from "@/components/dashboard/RecentBookingsTable";
import TodayTasksPanel from "@/components/dashboard/TodayTasksPanel";
import { kpiData, type KPI } from "@/data/mock-data";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

interface DashboardSummaryAPI {
  total_customers: number;
  total_bookings: number;
  total_revenue: string | number;
  pending_tasks_count: number;
  booking_status_breakdown: { name: string; value: number; color: string }[];
  revenue_chart_data: { month: string; revenue: string | number }[];
  active_services_count: number;
  available_employees_count: number;
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummaryAPI | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/dashboard/summary`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to load dashboard summary");
      const data: DashboardSummaryAPI = await res.json();
      setSummary(data);
      setIsLive(true);
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/dashboard/summary`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load dashboard summary");
        return res.json();
      })
      .then((data: DashboardSummaryAPI) => {
        if (!active) return;
        setSummary(data);
        setIsLive(true);
      })
      .catch(() => {
        if (!active) return;
        setIsLive(false);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeKpis: KPI[] = summary
    ? [
        {
          id: "kpi-customers",
          label: "Total Customers",
          value: summary.total_customers.toLocaleString(),
          change: "MySQL",
          changeType: "positive",
          icon: "Users",
          accentColor: "#4D47C8",
          secondaryLabel: `${summary.active_services_count} active services`,
        },
        {
          id: "kpi-bookings",
          label: "Total Bookings",
          value: summary.total_bookings.toLocaleString(),
          change: "Live",
          changeType: "positive",
          icon: "CalendarCheck",
          accentColor: "#169B77",
          secondaryLabel: "Across all statuses",
        },
        {
          id: "kpi-revenue",
          label: "Paid Revenue",
          value: `PKR ${Number(summary.total_revenue).toLocaleString()}`,
          change: "Verified",
          changeType: "positive",
          icon: "TrendingUp",
          accentColor: "#169B77",
          secondaryLabel: "Realized paid payments",
        },
        {
          id: "kpi-tasks",
          label: "Pending Tasks",
          value: summary.pending_tasks_count.toLocaleString(),
          change: `${summary.available_employees_count} avail`,
          changeType: summary.pending_tasks_count > 0 ? "neutral" : "positive",
          icon: "ClipboardList",
          accentColor: "#E9A23B",
          secondaryLabel: "Open tasks awaiting completion",
        },
      ]
    : kpiData;

  const liveMonthlyRevenue = summary?.revenue_chart_data?.map((pt) => ({
    month: pt.month,
    revenue: Number(pt.revenue),
  }));

  return (
    <>
      {/* Live Status & Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-[12px] font-medium text-slate">
          <Database className={`w-3.5 h-3.5 ${isLive ? "text-emerald" : "text-amber"}`} />
          <span>
            {loading
              ? "Syncing with MySQL..."
              : isLive
              ? "Live MySQL Data Connected"
              : "Offline Fallback Mode (Start backend on :8000 for live data)"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/bookings"
            className="px-3 py-1.5 rounded-[var(--radius-md)] bg-surface border border-border hover:border-indigo/40 text-[12.5px] font-semibold text-ink transition-colors inline-flex items-center gap-1"
          >
            Bookings <ArrowUpRight className="w-3.5 h-3.5 text-slate" />
          </Link>
          <Link
            href="/tasks"
            className="px-3 py-1.5 rounded-[var(--radius-md)] bg-surface border border-border hover:border-indigo/40 text-[12.5px] font-semibold text-ink transition-colors inline-flex items-center gap-1"
          >
            Kanban Tasks <ArrowUpRight className="w-3.5 h-3.5 text-slate" />
          </Link>
          <Link
            href="/payments"
            className="px-3 py-1.5 rounded-[var(--radius-md)] bg-surface border border-border hover:border-indigo/40 text-[12.5px] font-semibold text-ink transition-colors inline-flex items-center gap-1"
          >
            Payments <ArrowUpRight className="w-3.5 h-3.5 text-slate" />
          </Link>
          <button
            type="button"
            onClick={() => void loadSummary()}
            disabled={loading}
            className="px-3 py-1.5 rounded-[var(--radius-md)] bg-indigo hover:bg-indigo-hover text-white text-[12.5px] font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Section A — Welcome header */}
      <DashboardWelcome />

      {/* Section B — Premium welcome banner */}
      <WelcomeBanner />

      {/* Section C — KPI cards (with Skeleton Loading State) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {loading && !summary
          ? [0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 animate-pulse"
              >
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-border-light mb-4" />
                <div className="h-3 w-24 bg-border-light rounded mb-2" />
                <div className="h-7 w-32 bg-border-light rounded" />
              </div>
            ))
          : activeKpis.map((kpi, index) => (
              <MetricCard key={kpi.id} data={kpi} index={index} />
            ))}
      </div>

      {/* Section D & E — Revenue overview + Booking status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <RevenueChart liveMonthlyData={liveMonthlyRevenue} />
        </div>
        <div className="lg:col-span-1">
          <BookingStatusChart liveBreakdown={summary?.booking_status_breakdown} />
        </div>
      </div>

      {/* Section F & G — Recent bookings + Today's tasks */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2">
          <RecentBookingsTable />
        </div>
        <div className="xl:col-span-1">
          <TodayTasksPanel />
        </div>
      </div>
    </>
  );
}
