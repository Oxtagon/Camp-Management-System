import type { Metadata } from "next";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";
import { FccClassesPage } from "@/components/fcc/dashboard/classes-page";

export const metadata: Metadata = {
  title: "Kelas | FCC",
  description: "Dashboard kelas Future Combat Camp",
};

export default function KelasPage() {
  return (
    <FccDashboardLayout title="Kelas">
      <FccClassesPage />
    </FccDashboardLayout>
  );
}
