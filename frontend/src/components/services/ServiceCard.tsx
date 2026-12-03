"use client";

import React from "react";
import {
  Wind,
  Droplets,
  Zap,
  Sparkles,
  Tv,
  Clock,
  Banknote,
  Edit3,
  Trash2,
} from "lucide-react";
import type { Service, ServiceCategory } from "@/data/service-data";
import StatusBadge from "@/components/ui/StatusBadge";

interface ServiceCardProps {
  service: Service;
  onView: (service: Service) => void;
  onEdit: (service: Service) => void;
  onDelete: (service: Service) => void;
}

const categoryMeta: Record<
  ServiceCategory,
  { icon: React.ElementType; iconBg: string; textClass: string; badgeBg: string }
> = {
  "Air Conditioning": {
    icon: Wind,
    iconBg: "bg-indigo-bg",
    textClass: "text-indigo",
    badgeBg: "bg-indigo-bg text-indigo",
  },
  "Plumbing": {
    icon: Droplets,
    iconBg: "bg-emerald-bg",
    textClass: "text-emerald",
    badgeBg: "bg-emerald-bg text-emerald",
  },
  "Electrical": {
    icon: Zap,
    iconBg: "bg-amber-bg",
    textClass: "text-amber",
    badgeBg: "bg-amber-bg text-amber",
  },
  "Cleaning": {
    icon: Sparkles,
    iconBg: "bg-lavender",
    textClass: "text-periwinkle",
    badgeBg: "bg-lavender text-periwinkle",
  },
  "Appliance Repair": {
    icon: Tv,
    iconBg: "bg-coral-bg",
    textClass: "text-coral",
    badgeBg: "bg-coral-bg text-coral",
  },
};

function formatDuration(mins: number): string {
  if (mins >= 60) {
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hours}h ${rem}m` : `${hours} hr${hours > 1 ? "s" : ""}`;
  }
  return `${mins} mins`;
}

export default function ServiceCard({
  service,
  onView,
  onEdit,
  onDelete,
}: ServiceCardProps) {
  const meta = categoryMeta[service.category] || categoryMeta["Air Conditioning"];
  const CategoryIcon = meta.icon;

  return (
    <div
      onClick={() => onView(service)}
      className="group bg-surface rounded-[var(--radius-lg)] border border-border p-5 hover:border-border-light hover:shadow-card-hover transition-all duration-200 cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Card Header: Category Icon & Badges */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div
            className={`w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center flex-shrink-0 ${meta.iconBg} ${meta.textClass}`}
          >
            <CategoryIcon size={19} />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-[var(--radius-pill)] text-[11px] font-semibold tracking-wide ${meta.badgeBg}`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {service.category}
            </span>
            <StatusBadge status={service.status} />
          </div>
        </div>

        {/* Service Name & ID */}
        <div className="mb-2">
          <h3
            className="text-ink text-[16px] font-bold tracking-tight group-hover:text-indigo transition-colors line-clamp-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {service.name}
          </h3>
          <p className="text-slate-light text-[11.5px] tabular-nums mt-0.5">
            {service.id}
          </p>
        </div>

        {/* Description */}
        <p className="text-slate text-[13px] leading-relaxed mb-4 line-clamp-2">
          {service.description}
        </p>
      </div>

      <div>
        {/* Price & Duration details bar */}
        <div className="pt-3.5 border-t border-border/70 flex items-center justify-between mb-3 text-sm">
          <div className="flex items-center gap-1.5">
            <Banknote size={15} className="text-slate-light flex-shrink-0" />
            <div>
              <span className="text-[10.5px] text-slate-light block leading-none">Starting from</span>
              <span
                className="text-ink font-bold text-[14px] tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                PKR {service.price.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-right">
            <Clock size={14} className="text-slate-light flex-shrink-0" />
            <div>
              <span className="text-[10.5px] text-slate-light block leading-none">Duration</span>
              <span className="text-slate font-medium text-[12.5px] tabular-nums">
                {formatDuration(service.durationMinutes)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div
          className="pt-2 flex items-center justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onView(service)}
            className="text-[12px] font-semibold text-indigo hover:text-indigo-hover hover:underline"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            View details
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(service)}
              className="p-1.5 text-slate hover:text-ink hover:bg-ivory rounded-[var(--radius-sm)] transition-colors"
              title="Edit service"
              aria-label={`Edit ${service.name}`}
            >
              <Edit3 size={15} />
            </button>
            <button
              onClick={() => onDelete(service)}
              className="p-1.5 text-slate hover:text-coral hover:bg-coral-bg rounded-[var(--radius-sm)] transition-colors"
              title="Delete service"
              aria-label={`Delete ${service.name}`}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
