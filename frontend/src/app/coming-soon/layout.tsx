"use client";

import React from "react";
import { SidebarProvider, useSidebar } from "@/contexts/SidebarContext";
import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";

function ComingSoonShell({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-ivory">
      <AppSidebar />
      <AppHeader pageTitle="Module Preview" />
      <main
        className={`
          pt-[var(--header-height)] min-h-screen main-transition
          ${isCollapsed ? "md:ml-[var(--sidebar-collapsed-width)]" : "md:ml-[var(--sidebar-width)]"}
        `}
      >
        <div className="p-4 md:p-6 lg:p-8 max-w-[1440px]">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <ComingSoonShell>{children}</ComingSoonShell>
    </SidebarProvider>
  );
}
