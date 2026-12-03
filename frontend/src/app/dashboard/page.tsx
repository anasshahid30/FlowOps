"use client";

import React from "react";
import DashboardWelcome from "@/components/dashboard/DashboardWelcome";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import MetricCard from "@/components/dashboard/MetricCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import BookingStatusChart from "@/components/dashboard/BookingStatusChart";
import RecentBookingsTable from "@/components/dashboard/RecentBookingsTable";
import TodayTasksPanel from "@/components/dashboard/TodayTasksPanel";
import { kpiData } from "@/data/mock-data";

export default function DashboardPage() {
  return (
    <>
      {/* Section A — Welcome header */}
      <DashboardWelcome />

      {/* Section B — Premium welcome banner */}
      <WelcomeBanner />

      {/* Section C — KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpiData.map((kpi, index) => (
          <MetricCard key={kpi.id} data={kpi} index={index} />
        ))}
      </div>

      {/* Section D & E — Revenue overview + Booking status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <BookingStatusChart />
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
