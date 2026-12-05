import type { Metadata } from "next";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";
import { FccFinancePage } from "@/components/fcc/dashboard/finance-page";

export const metadata: Metadata = {
  title: "Keuangan | FCC",
  description: "Dashboard keuangan Future Combat Camp",
};

export default function KeuanganPage() {
  return (
    <FccDashboardLayout title="Keuangan">
      <FccFinancePage />
    </FccDashboardLayout>
  );
}
