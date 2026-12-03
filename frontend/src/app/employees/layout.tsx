import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Employees — FlowOps",
  description: "Manage your team, organize specializations, and keep your workforce ready.",
};

export default function EmployeesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Employees">{children}</AppShell>;
}
