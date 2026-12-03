import type { Metadata } from "next";
import {
  FccDashboard,
  type DashboardState,
} from "@/components/fcc/dashboard/dashboard";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";

export const metadata: Metadata = {
  title: "Dashboard | FCC",
  description: "Dashboard Admin Future Combat Camp",
};

export const instant = false;

type DashboardPageProps = {
  searchParams: Promise<{ state?: string }>;
};

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const { state } = await searchParams;
  const dashboardState: DashboardState =
    state === "loading" || state === "empty" || state === "error"
      ? state
      : "ready";

  return (
    <FccDashboardLayout>
      <FccDashboard state={dashboardState} />
    </FccDashboardLayout>
  );
}
