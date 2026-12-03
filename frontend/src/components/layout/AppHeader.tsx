"use client";

import React from "react";
import { Search, Bell, Menu } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";

interface AppHeaderProps {
  pageTitle: string;
}

export default function AppHeader({ pageTitle }: AppHeaderProps) {
  const { isCollapsed, toggleMobile } = useSidebar();

  return (
    <header
      className={`
        fixed top-0 right-0 z-30 h-[var(--header-height)] bg-surface/80 backdrop-blur-md
        border-b border-border flex items-center justify-between px-5 md:px-7
        main-transition
        ${isCollapsed ? "md:left-[var(--sidebar-collapsed-width)]" : "md:left-[var(--sidebar-width)]"}
        left-0
      `}
    >
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile hamburger */}
        <button
          onClick={toggleMobile}
          className="md:hidden p-2 -ml-2 text-slate hover:text-ink rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <h1
          className="text-ink text-lg md:text-xl font-semibold tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {pageTitle}
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-ivory rounded-[var(--radius-pill)] px-3.5 py-2 border border-border w-56 lg:w-64 transition-all focus-within:border-periwinkle/40 focus-within:ring-2 focus-within:ring-periwinkle/10">
          <Search size={15} className="text-slate flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-ink placeholder:text-slate-light outline-none w-full"
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>

        {/* Mobile search button */}
        <button
          className="md:hidden p-2 text-slate hover:text-ink rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
          aria-label="Search"
        >
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 text-slate hover:text-ink rounded-[var(--radius-md)] hover:bg-ivory transition-colors"
          aria-label="Notifications (preview)"
          title="Notifications — coming in a future update"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-coral border-2 border-surface" />
        </button>

        {/* Divider */}
        <div className="hidden md:block w-px h-8 bg-border mx-1" />

        {/* User */}
        <div className="flex items-center gap-2.5 cursor-default">
          <div className="w-8 h-8 rounded-full bg-indigo flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[11px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              AH
            </span>
          </div>
          <div className="hidden lg:block">
            <p className="text-ink text-[13px] font-medium leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              Adeel Hassan
            </p>
            <p className="text-slate text-[11px] leading-tight">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
