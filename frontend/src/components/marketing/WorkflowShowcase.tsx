"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProductMockup } from "./ProductMockups";

const STAGES = [
  {
    id: "schedule",
    step: "01",
    label: "Schedule & Book",
    badge: "Live",
    title: "Turn customer calls into structured bookings in seconds.",
    detail:
      "Select an existing customer, pick a standardized service with its duration and rate, capture site instructions, and place it on the calendar.",
    mockup: "bookings" as const,
  },
  {
    id: "dispatch",
    step: "02",
    label: "Assign Technicians",
    badge: "Live",
    title: "Match every job to an available, qualified specialist.",
    detail:
      "Check live Available / Busy / On Leave status and specialization tags before assigning work—no more double-booked crews.",
    mockup: "employees" as const,
  },
  {
    id: "execute",
    step: "03",
    label: "Track Field Tasks",
    badge: "Live",
    title: "Break complex jobs into prioritized Kanban tasks.",
    detail:
      "Move tasks from Pending to In Progress to Completed with booking context, customer address, and due dates clearly visible.",
    mockup: "tasks" as const,
  },
  {
    id: "settle",
    step: "04",
    label: "Collect & Review",
    badge: "Live",
    title: "Reconcile payments and capture 1–5 star feedback.",
    detail:
      "Log Cash, Card, or Bank Transfer settlements directly against the booking ID and track verified post-service customer ratings.",
    mockup: "payments" as const,
  },
];

export function WorkflowShowcase() {
  const [activeId, setActiveId] = useState(STAGES[0].id);
  const prefersReduced = useReducedMotion();
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left: Interactive Stage Switcher */}
      <div className="lg:col-span-5 space-y-2.5">
        {STAGES.map((stage) => {
          const isActive = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? "bg-white border-ink/20 shadow-[var(--shadow-card-hover)]"
                  : "bg-transparent border-transparent hover:bg-white/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-[12px] font-mono font-bold ${
                      isActive ? "text-indigo" : "text-slate"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`text-[17px] font-bold ${
                      isActive ? "text-ink" : "text-ink/75"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {stage.label}
                  </span>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
                  {stage.badge}
                </span>
              </div>
              {isActive && (
                <p className="text-[14px] text-slate mt-2.5 leading-relaxed pl-7">
                  {stage.detail}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Right: Animated Product Stage */}
      <div className="lg:col-span-7">
        <div className="rounded-3xl bg-white/80 border border-border p-4 sm:p-6 shadow-[var(--shadow-card)]">
          <div className="mb-4 px-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo">
              Step {activeStage.step} · {activeStage.label}
            </span>
            <h3
              className="text-[20px] sm:text-[22px] font-bold text-ink mt-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {activeStage.title}
            </h3>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductMockup type={activeStage.mockup} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
