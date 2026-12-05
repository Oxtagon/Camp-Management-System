import type { Metadata } from "next";
import { FccDashboardLayout } from "@/components/fcc/dashboard/layout";
import { FccMemberPage } from "@/components/fcc/dashboard/member-page";

export const metadata: Metadata = {
  title: "Member | FCC",
  description: "Dashboard member Future Combat Camp",
};

export default function MemberPage() {
  return (
    <FccDashboardLayout title="Member">
      <FccMemberPage />
    </FccDashboardLayout>
  );
}
