"use client";

import type { ReactNode } from "react";
import DashboardLayout from "@/components/watermelon/capitalio-dashboard/dashboard-layout";
import { FccSidebar } from "./sidebar";
import { FccTopbar } from "./topbar";

export function FccDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      sidebar={<FccSidebar />}
      topbar={<FccTopbar />}
      surfaceClassName="bg-fcc-bg"
    >
      {children}
    </DashboardLayout>
  );
}
