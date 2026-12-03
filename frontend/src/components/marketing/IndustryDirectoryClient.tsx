"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  INDUSTRIES_DATA,
  INDUSTRY_CATEGORIES,
  getAllSearchableNiches,
} from "@/data/marketing/industries-data";

export function IndustryDirectoryClient() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const allNiches = useMemo(() => getAllSearchableNiches(), []);

  const filteredIndustries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDUSTRIES_DATA.filter((ind) => {
      const matchesCat =
        selectedCategory === "All" || ind.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        ind.name.toLowerCase().includes(q) ||
        ind.category.toLowerCase().includes(q) ||
        ind.shortDescription.toLowerCase().includes(q) ||
        ind.niches.some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const filteredNiches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allNiches.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.niche.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.parentName.toLowerCase().includes(q)
      );
    });
  }, [allNiches, query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Search & Category Filter */}
      <div className="p-6 rounded-[var(--radius-xl)] bg-white border border-border shadow-[var(--shadow-card)] space-y-5">
        <div className="relative">
          <Search className="w-5 h-5 text-slate absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search industries or niches (e.g., HVAC, roofing, carpet cleaning, locksmith, pool)..."
            aria-label="Search service industries"
            className="w-full pl-12 pr-4 py-3 rounded-[var(--radius-md)] border border-border bg-ivory/40 text-ink focus:bg-white focus:border-indigo outline-none transition-colors text-[15px]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-ink text-white"
                : "bg-ivory text-slate hover:text-ink border border-border"
            }`}
          >
            All Categories
          </button>
          {INDUSTRY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.name
                  ? "bg-indigo text-white"
                  : "bg-ivory text-slate hover:text-ink border border-border"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Industry Profiles */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
            Industry Playbooks ({filteredIndustries.length})
          </h2>
        </div>

        {filteredIndustries.length === 0 ? (
          <div className="p-10 text-center rounded-[var(--radius-xl)] bg-white border border-border text-slate">
            No industries matched “{query}”. Try another trade keyword or reset the category filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredIndustries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group p-6 rounded-[var(--radius-xl)] bg-white border border-border hover:border-indigo/40 hover:shadow-[var(--shadow-card-hover)] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo">
                    {ind.category}
                  </span>
                  <h3
                    className="text-[19px] font-bold text-ink mt-1.5 group-hover:text-indigo transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {ind.name}
                  </h3>
                  <p className="text-[13.5px] text-slate mt-2 leading-relaxed">
                    {ind.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ind.niches.slice(0, 4).map((n) => (
                      <span
                        key={n}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-ivory border border-border-light text-slate"
                      >
                        {n}
                      </span>
                    ))}
                    {ind.niches.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 text-indigo font-semibold">
                        +{ind.niches.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-border-light text-[13px] font-semibold text-indigo flex items-center gap-1">
                  View {ind.name} workflow <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Complete Searchable Niche Index */}
      <div className="p-8 rounded-[var(--radius-xl)] bg-white border border-border">
        <h2 className="text-xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
          All Supported Service Niches ({filteredNiches.length})
        </h2>
        <p className="text-[13.5px] text-slate mt-1">
          Select any niche to view its parent industry workflow, example services, and operational setup in FlowOps.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {filteredNiches.map((item) => (
            <Link
              key={`${item.parentSlug}-${item.niche}`}
              href={`/industries/${item.parentSlug}`}
              className="px-3.5 py-2.5 rounded-[var(--radius-md)] border border-border-light bg-ivory/40 hover:bg-lavender/50 hover:border-indigo/30 transition-colors flex items-center justify-between gap-2"
            >
              <span className="text-[13.5px] font-medium text-ink">{item.niche}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-light flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
