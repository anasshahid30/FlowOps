"use client";

import React from "react";
import { SidebarProvider, useSidebar } from "@/contexts/SidebarContext";
import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";

interface AppShellProps {
  pageTitle: string;
  children: React.ReactNode;
}

function ShellContent({ pageTitle, children }: AppShellProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-ivory">
      <AppSidebar />
      <AppHeader pageTitle={pageTitle} />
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

export default function AppShell({ pageTitle, children }: AppShellProps) {
  return (
    <SidebarProvider>
      <ShellContent pageTitle={pageTitle}>{children}</ShellContent>
    </SidebarProvider>
  );
}
