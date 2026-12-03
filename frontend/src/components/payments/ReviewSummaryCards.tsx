"use client";

import React from "react";
import { Star, MessageSquare, Award, AlertTriangle } from "lucide-react";
import type { ReviewRecord } from "@/data/payment-review-data";

interface ReviewSummaryCardsProps {
  reviews: ReviewRecord[];
}

export default function ReviewSummaryCards({ reviews }: ReviewSummaryCardsProps) {
  const totalCount = reviews.length;
  const avgRating =
    totalCount > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
      : "0.0";
  const fiveStarCount = reviews.filter((r) => r.rating === 5).length;
  const lowRatingsCount = reviews.filter((r) => r.rating <= 2).length;

  const cards = [
    {
      label: "Average Rating",
      value: `${avgRating} / 5`,
      subtitle: "Overall customer score",
      icon: Star,
      iconBg: "bg-amber-bg text-amber",
    },
    {
      label: "Total Reviews",
      value: totalCount,
      subtitle: "Verified booking reviews",
      icon: MessageSquare,
      iconBg: "bg-indigo-bg text-indigo",
    },
    {
      label: "Five-Star Reviews",
      value: fiveStarCount,
      subtitle:
        totalCount > 0
          ? `${Math.round((fiveStarCount / totalCount) * 100)}% top-rated`
          : "5-star feedback",
      icon: Award,
      iconBg: "bg-emerald-bg text-emerald",
    },
    {
      label: "Low Ratings",
      value: lowRatingsCount,
      subtitle: "1–2 star reviews",
      icon: AlertTriangle,
      iconBg: "bg-coral-bg text-coral",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-surface rounded-[var(--radius-lg)] border border-border p-4 sm:p-5 hover:shadow-card-hover transition-all duration-200 shadow-card"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span
                className="text-slate text-[12.5px] font-medium"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {card.label}
              </span>
              <div
                className={`w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center ${card.iconBg}`}
              >
                <Icon size={16} />
              </div>
            </div>
            <div
              className="text-ink text-2xl font-bold tracking-tight tabular-nums"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {card.value}
            </div>
            <p className="mt-1.5 text-[11.5px] text-slate-light truncate">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
