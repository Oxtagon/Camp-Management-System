"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  Download,
  LayoutDashboard,
  ScanLine,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { dashboardMeta } from "@/lib/data/dashboard";
import { ExpandableTabs, type TabItem } from "./expandable-tabs";

const primaryNavigation: TabItem[] = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { type: "separator" },
  { title: "Member", icon: Users, href: "/dashboard/member" },
  { title: "Kelas", icon: CalendarDays, href: "/dashboard/kelas" },
  { title: "Verifikasi", icon: ScanLine, href: "/dashboard/verifikasi" },
  { title: "Keuangan", icon: Wallet, href: "/dashboard/keuangan" },
];

const utilityNavigation: TabItem[] = [
  { title: "Pengaturan", icon: Settings },
  { title: "Notifikasi", icon: Bell },
  {
    title: "Unduh laporan",
    icon: Download,
    disabled: true,
    hint: "Unduh laporan (menunggu keputusan QD1)",
  },
];

function NavAccount() {
  return (
    <Avatar className="size-9 border border-border" title="Admin FCC">
      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
        AD
      </AvatarFallback>
    </Avatar>
  );
}

function BrandMark() {
  return (
    <div className="flex h-11 shrink-0 items-center" title="Future Combat Camp">
      <Image
        src="/icon.png"
        alt="Future Combat Camp"
        width={1536}
        height={1024}
        priority
        className="h-11 w-auto rounded-md object-contain"
      />
    </div>
  );
}

export function FccTopbar({
  title = dashboardMeta.title,
}: {
  title?: string;
}) {
  const pathname = usePathname();
  const activePrimaryTab = primaryNavigation.findIndex(
    (tab) => tab.type !== "separator" && tab.href === pathname,
  );

  return (
    <>
      <h1 className="sr-only">{title}</h1>

      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border/60 bg-white px-4 py-3 md:px-8">
        <BrandMark />

        <nav aria-label="Navigasi utilitas" className="min-w-0">
          <ExpandableTabs
            tabs={utilityNavigation}
            trailing={<NavAccount />}
            defaultSelected={null}
            className="w-fit max-w-full rounded-none border-0 bg-transparent p-0 shadow-none"
          />
        </nav>
      </header>

      <header className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto w-fit max-w-full"
        >
          <ExpandableTabs
            tabs={primaryNavigation}
            defaultSelected={activePrimaryTab === -1 ? null : activePrimaryTab}
            className="mx-auto w-fit max-w-full justify-center shadow-lg"
          />
        </nav>
      </header>
    </>
  );
}
