"use client";

import type { ReactNode } from "react";
import DashboardLayout from "@/components/watermelon/capitalio-dashboard/dashboard-layout";
import { FccTopbar } from "./topbar";

export function FccDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      sidebar={null}
      topbar={<FccTopbar />}
      className="bg-fcc-bg"
      surfaceClassName="bg-fcc-bg"
    >
      {children}
    </DashboardLayout>
  );
}
