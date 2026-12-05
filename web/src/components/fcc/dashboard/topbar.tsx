"use client";

import Image from "next/image";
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

const navigation: TabItem[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { type: "separator" },
  { title: "Member", icon: Users },
  { title: "Kelas", icon: CalendarDays },
  { title: "Verifikasi", icon: ScanLine },
  { title: "Keuangan", icon: Wallet },
  { type: "separator" },
  { title: "Pengaturan", icon: Settings },
  { title: "Notifikasi", icon: Bell },
  {
    title: "Unduh laporan",
    icon: Download,
    disabled: true,
    hint: "Unduh laporan (menunggu keputusan QD1)",
  },
];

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

function NavAccount() {
  return (
    <Avatar className="size-9 border border-border" title="Admin FCC">
      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
        AD
      </AvatarFallback>
    </Avatar>
  );
}

export function FccTopbar() {
  return (
    <header className="shrink-0 px-4 py-4 md:px-8">
      <h1 className="sr-only">{dashboardMeta.title}</h1>

      <nav aria-label="Navigasi utama">
        <ExpandableTabs
          tabs={navigation}
          leading={<BrandMark />}
          trailing={<NavAccount />}
          className="mx-auto w-fit max-w-full"
        />
      </nav>
    </header>
  );
}
