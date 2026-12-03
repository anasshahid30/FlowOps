"use client";

import React from "react";
import {
  Wallet,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { formatPKR, type PaymentRecord } from "@/data/payment-review-data";

interface PaymentSummaryCardsProps {
  payments: PaymentRecord[];
}

export default function PaymentSummaryCards({ payments }: PaymentSummaryCardsProps) {
  const totalRevenue = payments
    .filter((p) => p.payment_status === "Paid")
    .reduce((sum, p) => sum + parseFloat(p.amount || "0"), 0);
  const totalCount = payments.length;
  const paidCount = payments.filter((p) => p.payment_status === "Paid").length;
  const pendingCount = payments.filter((p) => p.payment_status === "Pending").length;
  const failedCount = payments.filter((p) => p.payment_status === "Failed").length;

  const cards = [
    {
      label: "Total Revenue",
      value: formatPKR(totalRevenue),
      subtitle: "From Paid transactions",
      icon: Wallet,
      iconBg: "bg-emerald-bg text-emerald",
    },
    {
      label: "Total Payments",
      value: totalCount,
      subtitle: "All recorded transactions",
      icon: CreditCard,
      iconBg: "bg-indigo-bg text-indigo",
    },
    {
      label: "Paid Payments",
      value: paidCount,
      subtitle: "Settled & verified",
      icon: CheckCircle2,
      iconBg: "bg-emerald-bg text-emerald",
    },
    {
      label: "Pending Payments",
      value: pendingCount,
      subtitle: "Awaiting settlement",
      icon: Clock,
      iconBg: "bg-amber-bg text-amber",
    },
    {
      label: "Failed Payments",
      value: failedCount,
      subtitle: "Requires follow-up",
      icon: AlertCircle,
      iconBg: "bg-coral-bg text-coral",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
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
              className="text-ink text-xl lg:text-2xl font-bold tracking-tight tabular-nums truncate"
              style={{ fontFamily: "var(--font-heading)" }}
              title={String(card.value)}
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
