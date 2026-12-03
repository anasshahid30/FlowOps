import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Bookings — FlowOps",
  description: "Schedule appointments, manage requests, and keep your services on track.",
};

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Bookings">{children}</AppShell>;
}
