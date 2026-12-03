"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  CalendarCheck,
  TrendingUp,
  ClipboardList,
} from "lucide-react";
import type { KPI } from "@/data/mock-data";

const iconMap: Record<string, React.ElementType> = {
  Users,
  CalendarCheck,
  TrendingUp,
  ClipboardList,
};

interface MetricCardProps {
  data: KPI;
  index: number;
}

export default function MetricCard({ data, index }: MetricCardProps) {
  const Icon = iconMap[data.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="
        group bg-surface rounded-[var(--radius-lg)] border border-border
        p-5 hover:shadow-card-hover hover:border-border-light
        transition-all duration-200 cursor-default
      "
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center"
          style={{ backgroundColor: `${data.accentColor}10` }}
        >
          {Icon && <Icon size={20} style={{ color: data.accentColor }} />}
        </div>

        {data.changeType === "positive" && (
          <span className="inline-flex items-center text-emerald text-[12px] font-semibold bg-emerald-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
            {data.change}
          </span>
        )}
        {data.changeType === "neutral" && (
          <span className="inline-flex items-center text-coral text-[12px] font-semibold bg-coral-bg px-2 py-0.5 rounded-[var(--radius-pill)]">
            {data.change}
          </span>
        )}
      </div>

      <p className="text-slate text-[13px] mb-1" style={{ fontFamily: "var(--font-heading)" }}>
        {data.label}
      </p>
      <p
        className="text-ink text-[26px] md:text-[30px] font-bold tracking-[-0.02em] tabular-nums"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {data.value}
      </p>

      {data.secondaryLabel && (
        <p className="text-slate-light text-[12px] mt-1">{data.secondaryLabel}</p>
      )}
    </motion.div>
  );
}
