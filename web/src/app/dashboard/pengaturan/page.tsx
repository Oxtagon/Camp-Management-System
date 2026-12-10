import type { Metadata } from "next";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";
import { FccSettingsPage } from "@/components/fcc/dashboard/settings-page";

export const metadata: Metadata = {
  title: "Pengaturan | FCC",
  description: "Pengaturan akun admin Future Combat Camp",
};

export default function PengaturanPage() {
  return (
    <FccDashboardLayout title="Pengaturan">
      <FccSettingsPage />
    </FccDashboardLayout>
  );
}
