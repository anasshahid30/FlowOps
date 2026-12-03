"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Star,
  UserCheck,
  Users,
} from "lucide-react";

type MockupType =
  | "dashboard"
  | "crm"
  | "bookings"
  | "employees"
  | "tasks"
  | "payments"
  | "portal"
  | "quotes";

/**
 * Layered, high-detail Hero Dispatch & Operations composition.
 * Inspired by Jobber's layered UI-over-surface hero aesthetic using FlowOps's real tokens.
 */
export function HeroLayeredComposition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 24,
  });

  const cardTopX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 24,
  });
  const cardTopY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 24,
  });

  const cardBottomX = useSpring(useTransform(mouseX, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 24,
  });
  const cardBottomY = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: prefersReduced ? undefined : 1200 }}
      className="relative lg:pl-4 pb-8 sm:pb-10"
    >
      {/* 3D Tilted Editorial Documentary Photo Stage */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative rounded-3xl overflow-hidden border border-sand-dark shadow-[0_28px_70px_rgba(18,30,49,0.16)] aspect-[4/3] bg-navy-deep"
      >
        <img
          src="/images/marketing/contractor-team.jpg"
          alt="Field service team coordinators reviewing job details on a tablet on-site"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/55 via-transparent to-transparent"
          aria-hidden="true"
        />
        {/* Bottom-left Photo Caption Badge */}
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-navy-deep/85 backdrop-blur-md text-white border border-white/15">
            <div className="text-[11px] font-bold uppercase tracking-wider text-marigold">
              Live Field Operations
            </div>
            <div className="text-[13px] font-semibold">
              Dispatch, tasks &amp; payments synced in MySQL
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating UI Card 1 — Top Right Overlapping Booking with Parallax Depth */}
      <motion.div
        style={prefersReduced ? undefined : { x: cardTopX, y: cardTopY }}
        className="hidden sm:block sm:absolute -top-5 -right-3 w-72 rounded-2xl border border-border bg-white p-4 shadow-[0_20px_50px_rgba(18,30,49,0.16)]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cobalt">
            Booking #BK-104
          </span>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Confirmed
          </span>
        </div>
        <div className="text-[14.5px] font-bold text-ink mt-1.5">
          AC Master Overhaul &amp; Wash
        </div>
        <div className="text-[12px] text-slate flex items-center gap-1.5 mt-1">
          <MapPin className="w-3.5 h-3.5 text-cobalt" />
          DHA Phase 5 · Today, 09:30 AM
        </div>
        <div className="mt-3 pt-2.5 border-t border-border-light flex items-center justify-between text-[12px]">
          <span className="text-slate">Assigned: <strong className="text-ink">Bilal Ahmed</strong></span>
          <span className="font-bold text-ink tabular-nums">120 min</span>
        </div>
      </motion.div>

      {/* Floating UI Card 2 — Bottom Left Overlapping Payment & Rating with Counter-Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { x: cardBottomX, y: cardBottomY }}
        className="mt-4 sm:mt-0 sm:absolute -bottom-2 -left-4 w-full sm:w-68 rounded-2xl border border-border bg-white p-4 shadow-[0_20px_50px_rgba(18,30,49,0.16)]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
            Payment Settled
          </span>
          <CheckCircle2 className="w-4 h-4 text-emerald" />
        </div>
        <div className="text-[15px] font-bold text-ink mt-1">
          Bank Transfer · Verified Paid
        </div>
        <div className="flex items-center gap-1 mt-1.5 text-marigold">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className="w-3.5 h-3.5 fill-marigold" />
          ))}
          <span className="text-[12px] font-semibold text-slate ml-1">
            5.0 Customer Review
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Detailed reusable mockup component used on Feature & Industry detail pages.
 */
export function ProductMockup({ type }: { type: MockupType }) {
  if (type === "crm") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold text-ink">
            <Users className="w-4 h-4 text-indigo" />
            Customer Directory (CRM)
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Live Module
          </span>
        </div>
        <div className="p-5 space-y-3">
          {[
            { name: "Ayesha Siddiqui", city: "DHA Phase 5, Lahore", jobs: "6 bookings", status: "Active" },
            { name: "Kamran Tariq", city: "Gulberg III, Lahore", jobs: "3 bookings", status: "Active" },
            { name: "Zainab Raza", city: "Model Town, Lahore", jobs: "4 bookings", status: "Active" },
          ].map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-between p-3.5 rounded-xl border border-border-light bg-ivory/60"
            >
              <div>
                <div className="text-[13.5px] font-semibold text-ink">{c.name}</div>
                <div className="text-[12px] text-slate">{c.city}</div>
              </div>
              <div className="text-right">
                <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-bg text-emerald">
                  {c.status}
                </span>
                <div className="text-[11.5px] text-slate mt-1">{c.jobs}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "bookings") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold text-ink">
            <CalendarDays className="w-4 h-4 text-indigo" />
            Bookings & Dispatch Schedule
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Live Module
          </span>
        </div>
        <div className="p-5 space-y-3">
          {[
            { id: "#BK-104", service: "AC Master Overhaul", time: "09:30 AM · 120m", status: "In Progress", tone: "bg-lavender text-indigo" },
            { id: "#BK-105", service: "Pipe Leakage Inspection", time: "12:00 PM · 75m", status: "Confirmed", tone: "bg-emerald-bg text-emerald" },
            { id: "#BK-106", service: "DB Breaker Upgrade", time: "03:00 PM · 120m", status: "Pending", tone: "bg-amber-bg text-amber" },
          ].map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between p-3.5 rounded-xl border border-border-light"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold text-slate">{b.id}</span>
                  <span className="text-[13.5px] font-semibold text-ink">{b.service}</span>
                </div>
                <div className="text-[12px] text-slate flex items-center gap-1.5 mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  {b.time}
                </div>
              </div>
              <span className={`text-[11.5px] font-semibold px-2.5 py-1 rounded-full ${b.tone}`}>
                {b.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "employees") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold text-ink">
            <UserCheck className="w-4 h-4 text-indigo" />
            Team Roster & Availability
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Live Module
          </span>
        </div>
        <div className="p-5 space-y-3">
          {[
            { name: "Bilal Ahmed", role: "Senior HVAC Technician", status: "Available", tone: "bg-emerald-bg text-emerald" },
            { name: "Usman Farooq", role: "Master Pipefitter", status: "Busy", tone: "bg-amber-bg text-amber" },
            { name: "Hamza Nawaz", role: "Certified Electrician", status: "Available", tone: "bg-emerald-bg text-emerald" },
          ].map((e) => (
            <div key={e.name} className="flex items-center justify-between p-3.5 rounded-xl border border-border-light">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-lavender text-indigo font-bold text-[12px] flex items-center justify-center">
                  {e.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-[13.5px] font-semibold text-ink">{e.name}</div>
                  <div className="text-[12px] text-slate">{e.role}</div>
                </div>
              </div>
              <span className={`text-[11.5px] font-semibold px-2.5 py-1 rounded-full ${e.tone}`}>
                {e.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "tasks") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="text-[13px] font-bold text-ink">Kanban Task Board</div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Live Module
          </span>
        </div>
        <div className="p-4 grid grid-cols-3 gap-3 bg-ivory/60">
          {[
            { col: "Pending", badge: "bg-amber-bg text-amber", task: "Inspect condenser unit", priority: "High" },
            { col: "In Progress", badge: "bg-lavender text-indigo", task: "Chemical coil wash", priority: "Medium" },
            { col: "Completed", badge: "bg-emerald-bg text-emerald", task: "Pressure & QA test", priority: "Low" },
          ].map((item) => (
            <div key={item.col} className="rounded-xl bg-white border border-border p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11.5px] font-bold text-ink">{item.col}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${item.badge}`}>
                  {item.priority}
                </span>
              </div>
              <p className="text-[12.5px] font-medium text-ink leading-snug">{item.task}</p>
              <p className="text-[11px] text-slate mt-2">Booking #104</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "payments") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold text-ink">
            <CreditCard className="w-4 h-4 text-indigo" />
            Payments & Verified Reviews
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-bg text-emerald">
            Live Module
          </span>
        </div>
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-ivory border border-border-light">
              <div className="text-[11.5px] text-slate">Payment Status</div>
              <div className="text-[15px] font-bold text-emerald mt-0.5">Paid · Bank Transfer</div>
            </div>
            <div className="p-3.5 rounded-xl bg-ivory border border-border-light">
              <div className="text-[11.5px] text-slate">Customer Rating</div>
              <div className="flex items-center gap-1 mt-0.5 text-amber">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-amber" />
                ))}
                <span className="text-[13px] font-bold text-ink ml-1">5.0</span>
              </div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl border border-border-light text-[12.5px] text-slate">
            “Arrived on time, explained the repair clearly, and left the site spotless.”
          </div>
        </div>
      </div>
    );
  }

  if (type === "quotes" || type === "portal") {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-[var(--shadow-card-hover)] overflow-hidden">
        <div className="px-5 py-3.5 bg-sand border-b border-border flex items-center justify-between">
          <div className="text-[13px] font-bold text-ink">
            {type === "quotes" ? "Quotes & Requests Preview" : "Customer Portal Preview"}
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-lavender text-indigo">
            Planned Roadmap
          </span>
        </div>
        <div className="p-5">
          <div className="p-4 rounded-xl border border-dashed border-periwinkle/50 bg-ivory/60">
            <div className="text-[11.5px] font-bold text-indigo uppercase tracking-wider">
              {type === "quotes" ? "Estimate #QT-204" : "Client Self-Service View"}
            </div>
            <div className="text-[15px] font-bold text-ink mt-1">
              {type === "quotes"
                ? "HVAC Duct Cleaning + Seasonal Inspection"
                : "Upcoming Visit: Thursday, 10:00 AM"}
            </div>
            <p className="text-[12.5px] text-slate mt-1.5">
              {type === "quotes"
                ? "Itemized scope ready for one-click approval and booking conversion."
                : "View service scope, assigned technician, payment status, and leave a review."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <HeroLayeredComposition />;
}
