"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Wrench,
  CalendarDays,
  UserCog,
  CheckSquare,
  CreditCard,
  ChevronsLeft,
  ChevronsRight,
  X,
} from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import { navigationItems } from "@/data/mock-data";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  Wrench,
  CalendarDays,
  UserCog,
  CheckSquare,
  CreditCard,
};

export default function AppSidebar() {
  const { isCollapsed, isMobileOpen, toggleCollapsed, closeMobile } = useSidebar();
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50 bg-ink flex flex-col
          sidebar-transition
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          ${isCollapsed ? "md:w-[var(--sidebar-collapsed-width)]" : "md:w-[var(--sidebar-width)]"}
          w-[var(--sidebar-width)]
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo area */}
        <div className="flex items-center justify-between px-5 pt-6 pb-2">
          <div className={`flex items-center gap-3 ${isCollapsed ? "md:justify-center md:w-full" : ""}`}>
            {/* FlowOps Logo Symbol */}
            <div className="w-8 h-8 rounded-[var(--radius-md)] flowops-gradient flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 5.5L9 2L15 5.5V12.5L9 16L3 12.5V5.5Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
                <path d="M9 2V16" stroke="white" strokeWidth="1.2" opacity="0.5" />
                <path d="M3 5.5L15 12.5" stroke="white" strokeWidth="1.2" opacity="0.5" />
                <path d="M15 5.5L3 12.5" stroke="white" strokeWidth="1.2" opacity="0.5" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="hidden md:block">
                <h1
                  className="text-white text-[17px] font-semibold tracking-[-0.02em] leading-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  FlowOps
                </h1>
                <p className="text-slate-light text-[11px] mt-0.5 tracking-wide">
                  Business Operations
                </p>
              </div>
            )}
            {/* Always show on mobile */}
            <div className="block md:hidden">
              <h1
                className="text-white text-[17px] font-semibold tracking-[-0.02em] leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                FlowOps
              </h1>
              <p className="text-slate-light text-[11px] mt-0.5 tracking-wide">
                Business Operations
              </p>
            </div>
          </div>
          {/* Mobile close */}
          <button
            onClick={closeMobile}
            className="md:hidden text-slate-light hover:text-white transition-colors p-1"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-5 my-3 h-px bg-white/[0.08]" />

        {/* Navigation items */}
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {navigationItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive =
              pathname === item.href ||
              (item.href === "/customers" && pathname?.startsWith("/customers")) ||
              (item.href === "/services" && pathname?.startsWith("/services")) ||
              (item.href === "/bookings" && pathname?.startsWith("/bookings")) ||
              (item.href === "/employees" && pathname?.startsWith("/employees")) ||
              (item.href === "/tasks" && pathname?.startsWith("/tasks")) ||
              (item.href === "/payments" && pathname?.startsWith("/payments"));
            const isComingSoon =
              item.href !== "/dashboard" &&
              item.href !== "/customers" &&
              item.href !== "/services" &&
              item.href !== "/bookings" &&
              item.href !== "/employees" &&
              item.href !== "/tasks" &&
              item.href !== "/payments";

            return (
              <Link
                key={item.label}
                href={isComingSoon ? `/coming-soon?page=${encodeURIComponent(item.label)}` : item.href}
                onClick={closeMobile}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] transition-all duration-200
                  ${isCollapsed ? "md:justify-center md:px-0" : ""}
                  ${
                    isActive
                      ? "bg-white/[0.12] text-white"
                      : "text-slate-light hover:bg-white/[0.06] hover:text-white"
                  }
                `}
              >
                {/* Active indicator */}
                {isActive && (
                  <span className="absolute left-0 w-[3px] h-5 rounded-r-full bg-periwinkle" />
                )}
                {Icon && (
                  <Icon
                    size={20}
                    className={`flex-shrink-0 transition-colors duration-200 ${
                      isActive ? "text-periwinkle" : "group-hover:text-white"
                    }`}
                  />
                )}
                {!isCollapsed && (
                  <span
                    className="text-[13.5px] font-medium hidden md:inline"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.label}
                  </span>
                )}
                {/* Always show label on mobile */}
                <span
                  className="text-[13.5px] font-medium md:hidden"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Collapse button - desktop only */}
        <div className="hidden md:block px-3 py-2">
          <button
            onClick={toggleCollapsed}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-slate-light hover:text-white hover:bg-white/[0.06] rounded-[var(--radius-md)] transition-all duration-200"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
            {!isCollapsed && (
              <span className="text-[12.5px] font-medium" style={{ fontFamily: "var(--font-heading)" }}>
                Collapse
              </span>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="mx-5 my-1 h-px bg-white/[0.08]" />

        {/* Business profile */}
        <div className={`px-4 py-4 flex items-center gap-3 ${isCollapsed ? "md:justify-center md:px-2" : ""}`}>
          <div className="w-9 h-9 rounded-full bg-periwinkle/20 flex items-center justify-center flex-shrink-0">
            <span className="text-periwinkle text-xs font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              HH
            </span>
          </div>
          {!isCollapsed && (
            <div className="hidden md:block min-w-0">
              <p className="text-white text-[13px] font-medium truncate" style={{ fontFamily: "var(--font-heading)" }}>
                Horizon Home Services
              </p>
              <p className="text-slate-light text-[11px] truncate">Home Maintenance</p>
            </div>
          )}
          <div className="block md:hidden min-w-0">
            <p className="text-white text-[13px] font-medium truncate" style={{ fontFamily: "var(--font-heading)" }}>
              Horizon Home Services
            </p>
            <p className="text-slate-light text-[11px] truncate">Home Maintenance</p>
          </div>
        </div>
      </aside>
    </>
  );
}
