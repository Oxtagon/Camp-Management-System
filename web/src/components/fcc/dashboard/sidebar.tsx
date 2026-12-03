"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ScanLine,
  Settings,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  icon: LucideIcon;
  active?: boolean;
};

type NavSection = {
  label: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  items: NavItem[];
};

const sections: NavSection[] = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", icon: LayoutDashboard, active: true }],
  },
  {
    label: "Operasional",
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: "Member", icon: Users },
      { name: "Kelas", icon: CalendarDays },
      { name: "Verifikasi", icon: ScanLine },
      { name: "Keuangan", icon: Wallet },
    ],
  },
];

const footerItems: NavItem[] = [
  { name: "Pengaturan", icon: Settings },
  { name: "Notifikasi", icon: Bell },
];

function Brand() {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary bg-linear-to-t from-[color-mix(in_oklab,var(--primary)_80%,black)] to-primary text-[10px] font-bold tracking-[0.08em] text-white">
        FCC
      </div>
      <div className="min-w-0 flex-1">
        <span className="block truncate text-lg leading-tight font-medium text-sidebar-accent-foreground">
          FCC
        </span>
        <span className="block truncate text-[11px] leading-tight text-muted-foreground">
          Future Combat Camp
        </span>
      </div>
    </div>
  );
}

function NavButton({ item }: { item: NavItem }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const Icon = item.icon;

  function handleClick() {
    if (isMobile) setOpenMobile(false);
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.name}
        isActive={item.active}
        className={cn(
          "h-auto gap-2 rounded-lg px-3 py-3 text-base leading-5 text-muted-foreground transition-colors",
          "bg-transparent hover:bg-transparent active:bg-transparent data-active:bg-transparent!",
          "data-active:text-sidebar-accent-foreground",
          "[&_svg]:size-5!",
          item.active && "active-sidebar-item",
        )}
        render={
          <button
            type="button"
            onClick={handleClick}
            aria-current={item.active ? "page" : undefined}
            title={item.active ? undefined : "Tersedia di fase berikutnya"}
          />
        }
      >
        <Icon />
        <span className="truncate">{item.name}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function SectionMenu({ items }: { items: NavItem[] }) {
  return (
    <SidebarGroupContent>
      <SidebarMenu className="gap-2">
        {items.map((item) => (
          <NavButton key={item.name} item={item} />
        ))}
      </SidebarMenu>
    </SidebarGroupContent>
  );
}

function NavSection({ section }: { section: NavSection }) {
  if (section.collapsible) {
    return (
      <Collapsible.Root defaultOpen={section.defaultOpen ?? true}>
        <SidebarGroup className="gap-2 p-0">
          <Collapsible.Trigger className="flex w-full cursor-pointer items-center justify-between px-2 py-3 text-base font-normal tracking-tight text-muted-foreground/70 transition-colors hover:text-muted-foreground [&>svg]:size-3 [&>svg]:transition-transform [&>svg]:duration-200 [&>svg]:ease-out data-panel-open:[&>svg]:rotate-180">
            {section.label}
            <ChevronDown className="shrink-0" />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <SectionMenu items={section.items} />
          </Collapsible.Panel>
        </SidebarGroup>
      </Collapsible.Root>
    );
  }

  return (
    <SidebarGroup className="gap-2 p-0">
      <SidebarGroupLabel className="px-2 py-3 text-base font-normal tracking-tight text-muted-foreground/70">
        {section.label}
      </SidebarGroupLabel>
      <SectionMenu items={section.items} />
    </SidebarGroup>
  );
}

export function FccSidebar() {
  return (
    <Sidebar className="border-none! p-0.5 capitalio-dashboard">
      <SidebarHeader className="mb-6 flex-row items-start gap-2 px-4 pt-6 pb-0">
        <Brand />
      </SidebarHeader>

      <SidebarContent className="gap-3 px-4 pb-4">
        {sections.map((section) => (
          <NavSection key={section.label} section={section} />
        ))}
      </SidebarContent>

      <SidebarFooter className="gap-3 px-4 pt-0 pb-5">
        <SidebarMenu className="gap-2">
          {footerItems.map((item) => (
            <NavButton key={item.name} item={item} />
          ))}
        </SidebarMenu>
        <div className="border-t" />
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="size-10 rounded-lg after:rounded-lg">
            <AvatarFallback className="rounded-lg bg-primary/10 text-xs font-semibold text-primary">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="truncate text-base leading-none font-medium text-sidebar-accent-foreground">
              Admin FCC
            </span>
            <span className="inline-block w-fit rounded-full bg-primary/10 px-2 py-1 text-[10px] leading-none font-medium text-primary">
              Admin
            </span>
          </div>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
            aria-label="Keluar (placeholder)"
            title="Keluar (placeholder)"
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
