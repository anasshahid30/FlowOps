"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: { q: string; a: string; category?: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border border border-border rounded-[var(--radius-xl)] bg-white overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-ivory/60 transition-colors cursor-pointer"
            >
              <div>
                {item.category && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo block mb-1">
                    {item.category}
                  </span>
                )}
                <span
                  className="text-[15.5px] font-semibold text-ink"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.q}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-indigo" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-[14.5px] text-slate leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
