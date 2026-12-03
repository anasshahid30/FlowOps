import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Customers — FlowOps",
  description: "Manage your customers and keep every relationship organized.",
};

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Customers">{children}</AppShell>;
}
