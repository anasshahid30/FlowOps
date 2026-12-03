"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  revenueDataYearly,
  revenueData30Days,
  revenueData7Days,
} from "@/data/mock-data";

type Period = "7d" | "30d" | "12m";

const periodLabels: Record<Period, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "12m": "Last 12 months",
};

const periodDatasets = {
  "7d": revenueData7Days,
  "30d": revenueData30Days,
  "12m": revenueDataYearly,
};

function formatPKR(value: number): string {
  if (value >= 1000000) return `PKR ${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `PKR ${(value / 1000).toFixed(0)}K`;
  return `PKR ${value}`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-ink text-white px-4 py-2.5 rounded-[var(--radius-md)] shadow-dropdown">
      <p className="text-[11px] text-white/60 mb-0.5" style={{ fontFamily: "var(--font-heading)" }}>
        {label}
      </p>
      <p className="text-sm font-semibold tabular-nums" style={{ fontFamily: "var(--font-heading)" }}>
        PKR {payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function RevenueChart({
  liveMonthlyData,
}: {
  liveMonthlyData?: { month: string; revenue: number }[];
}) {
  const [period, setPeriod] = useState<Period>("12m");
  const data =
    period === "12m" && liveMonthlyData && liveMonthlyData.length > 0
      ? liveMonthlyData
      : periodDatasets[period];

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border p-5 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h3
            className="text-ink text-[17px] font-semibold"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Revenue Overview
          </h3>
          <p className="text-slate text-[13px] mt-0.5">Track your business performance</p>
        </div>

        {/* Period selector */}
        <div className="flex gap-1 bg-ivory rounded-[var(--radius-md)] p-1">
          {(Object.keys(periodLabels) as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`
                px-3 py-1.5 text-[12.5px] font-medium rounded-[var(--radius-sm)] transition-all duration-200
                ${
                  period === p
                    ? "bg-surface text-ink shadow-sm"
                    : "text-slate hover:text-ink"
                }
              `}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {periodLabels[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[280px] md:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 5, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7875ED" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#7875ED" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="none"
              vertical={false}
              stroke="#F0F0F5"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#68748A" }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#68748A" }}
              tickFormatter={formatPKR}
              dx={-4}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#E7E8EE", strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#4D47C8"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#4D47C8",
                stroke: "#FFFFFF",
                strokeWidth: 2.5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
