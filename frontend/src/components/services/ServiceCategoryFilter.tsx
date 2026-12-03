"use client";

import React from "react";
import {
  LayoutGrid,
  Wind,
  Droplets,
  Zap,
  Sparkles,
  Tv,
} from "lucide-react";
import type { ServiceCategory } from "@/data/service-data";
import { SERVICE_CATEGORIES } from "@/data/service-data";

export type CategoryFilterOption = "All Services" | ServiceCategory;

interface ServiceCategoryFilterProps {
  selectedCategory: CategoryFilterOption;
  onSelectCategory: (cat: CategoryFilterOption) => void;
  categoryCounts: Record<string, number>;
}

const categoryIcons: Record<string, React.ElementType> = {
  "All Services": LayoutGrid,
  "Air Conditioning": Wind,
  "Plumbing": Droplets,
  "Electrical": Zap,
  "Cleaning": Sparkles,
  "Appliance Repair": Tv,
};

export default function ServiceCategoryFilter({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: ServiceCategoryFilterProps) {
  const options: CategoryFilterOption[] = ["All Services", ...SERVICE_CATEGORIES];

  return (
    <div className="mb-5 overflow-x-auto pb-1.5 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {options.map((opt) => {
          const Icon = categoryIcons[opt] || LayoutGrid;
          const isSelected = selectedCategory === opt;
          const count = categoryCounts[opt] ?? 0;

          return (
            <button
              key={opt}
              onClick={() => onSelectCategory(opt)}
              className={`
                group flex items-center gap-2 px-3.5 py-2 rounded-[var(--radius-pill)]
                text-[12.5px] font-semibold transition-all duration-150 border cursor-pointer
                ${
                  isSelected
                    ? "bg-ink text-white border-ink shadow-sm"
                    : "bg-surface text-slate hover:text-ink hover:bg-ivory border-border"
                }
              `}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Icon
                size={14}
                className={`transition-colors ${
                  isSelected ? "text-periwinkle" : "text-slate group-hover:text-ink"
                }`}
              />
              <span>{opt}</span>
              <span
                className={`
                  text-[11px] px-1.5 py-0.2 rounded-full tabular-nums font-medium transition-colors
                  ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-ivory text-slate-light group-hover:bg-border/60 group-hover:text-slate"
                  }
                `}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
