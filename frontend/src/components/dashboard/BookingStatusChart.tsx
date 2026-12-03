"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { bookingStatusData } from "@/data/mock-data";

export default function BookingStatusChart({
  liveBreakdown,
}: {
  liveBreakdown?: { name: string; value: number; color: string }[];
}) {
  const chartData =
    liveBreakdown && liveBreakdown.length > 0 ? liveBreakdown : bookingStatusData;
  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 md:p-6 h-full flex flex-col">
      <div className="mb-5">
        <h3
          className="text-ink text-[17px] font-semibold"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Booking Status
        </h3>
        <p className="text-slate text-[13px] mt-0.5">Current breakdown</p>
      </div>

      {/* Donut chart */}
      <div className="flex-1 flex items-center justify-center min-h-[180px]">
        <div className="relative w-[180px] h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                stroke="none"
                startAngle={90}
                endAngle={-270}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-ink text-2xl font-bold tabular-nums"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {total}
            </span>
            <span className="text-slate text-[11px]">Total</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-2.5">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[13px] text-slate">{item.name}</span>
            </div>
            <span
              className="text-[13px] text-ink font-semibold tabular-nums"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
