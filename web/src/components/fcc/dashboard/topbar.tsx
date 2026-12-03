"use client";

import { CalendarDays, Download, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { dashboardMeta } from "@/lib/data/dashboard";

export function FccTopbar() {
  return (
    <header className="flex shrink-0 flex-col gap-3 px-4 py-4 md:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="size-8.5 shrink-0 md:hidden [&_svg]:size-5!" />

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="truncate text-lg leading-none font-semibold text-foreground md:text-xl">
            {dashboardMeta.title}
          </h1>
          <p className="truncate text-xs text-muted-foreground md:text-sm">
            {dashboardMeta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
        <div className="hidden h-9 min-w-0 items-center gap-2 rounded-md border border-border bg-background px-2.5 text-sm text-muted-foreground shadow-xs lg:flex">
          <CalendarDays className="size-4 shrink-0" />
          <span className="truncate">{dashboardMeta.period}</span>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled
          title="Menunggu keputusan QD1"
          className="h-9 gap-2 border-border bg-background px-3 text-sm font-normal text-muted-foreground"
        >
          <Download className="size-4" />
          Unduh laporan
        </Button>

        <Button
          type="button"
          title="Tersedia di Fase 4"
          className="h-9 gap-2 px-3 text-sm font-normal"
        >
          <ScanLine className="size-4" />
          Scan verifikasi
        </Button>
      </div>
    </header>
  );
}
