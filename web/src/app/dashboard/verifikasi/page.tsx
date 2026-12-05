import type { Metadata } from "next";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";
import { FccVerificationPage } from "@/components/fcc/dashboard/verification-page";

export const metadata: Metadata = {
  title: "Verifikasi | FCC",
  description: "Dashboard verifikasi Future Combat Camp",
};

export default function VerifikasiPage() {
  return (
    <FccDashboardLayout title="Verifikasi">
      <FccVerificationPage />
    </FccDashboardLayout>
  );
}
