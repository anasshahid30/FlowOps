import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Services — FlowOps",
  description: "Organize your services, manage pricing, and keep your offerings up to date.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Services">{children}</AppShell>;
}
