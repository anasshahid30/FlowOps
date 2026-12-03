import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Payments & Reviews — FlowOps",
  description: "Track payments, revenue, and verified customer reviews.",
};

export default function PaymentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Payments & Reviews">{children}</AppShell>;
}
