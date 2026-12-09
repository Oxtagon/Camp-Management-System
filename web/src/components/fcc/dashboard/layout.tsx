"use client";

import type { ReactNode } from "react";
import DashboardLayout from "@/components/watermelon/capitalio-dashboard/dashboard-layout";
import { FccSidebar } from "./sidebar";
import { FccTopbar } from "./topbar";

export function FccDashboardLayout({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <DashboardLayout
      sidebar={<FccSidebar />}
      topbar={<FccTopbar title={title} />}
      className="bg-fcc-bg"
      surfaceClassName="bg-fcc-bg"
    >
      {children}
    </DashboardLayout>
  );
}
