import type { Metadata } from "next";
import { FccAdminPage } from "@/components/fcc/dashboard/admin-page";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";

export const metadata: Metadata = {
  title: "Admin | FCC",
  description: "Profil admin Future Combat Camp",
};

export default function AdminPage() {
  return (
    <FccDashboardLayout title="Admin">
      <FccAdminPage />
    </FccDashboardLayout>
  );
}
