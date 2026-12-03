import React from "react";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Tasks — FlowOps",
  description: "Assign, track, and complete operational service tasks.",
};

export default function TasksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell pageTitle="Tasks">{children}</AppShell>;
}
