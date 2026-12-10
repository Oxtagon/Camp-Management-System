"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, History, Home, UserRound, X, type LucideIcon } from "lucide-react";
import Heatwave from "@/components/Heatwave";
import { cn } from "@/lib/utils";

const userNavigation: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: "Beranda", href: "/user", icon: Home },
  { label: "Jadwal", href: "/user/jadwal", icon: CalendarDays },
  { label: "Riwayat", href: "/user/riwayat", icon: History },
  { label: "Profil", href: "/user/profil", icon: UserRound },
];

export function UserPageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-svh bg-white">
      <div className={cn("relative mx-auto flex min-h-svh w-full max-w-[480px] flex-col overflow-x-hidden bg-black", className)}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Heatwave
            className="h-full w-full"
            fallbackSrc="/brand/heatwave-fallback.webp"
            colors={["#4a3a9c", "#8eb2ea", "#6e8c3c", "#d6f2ef", "#f2d48c"]}
            source="bottom"
            heat={0.8}
            fill={0.35}
            haze={0.2}
            grain={0.18}
            speed={0.65}
            opacity={0.95}
            mouseInteraction={false}
            clickWave={false}
          />
        </div>
        <div className="relative z-10 flex min-h-svh flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

export function UserTopBar({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <header className="relative flex shrink-0 items-center justify-center px-4 pb-4 pt-6 text-white">
      <h1 className="text-xl font-bold tracking-tight">{title}</h1>
      {right ?
        <div className="absolute right-4 top-6">{right}</div>
      : null}
    </header>
  );
}

export function UserBottomNav() {
  const pathname = usePathname();
  const isProfileDetail = pathname === "/user/materi" || pathname === "/user/perpanjang";

  return (
    <nav aria-label="Navigasi pengguna" className="fixed inset-x-0 bottom-3 z-50 mx-auto flex w-[calc(100%-2rem)] max-w-[360px] items-center justify-between rounded-[1.6rem] bg-white p-1 shadow-[0_14px_30px_rgba(8,18,74,0.18)]">
      {userNavigation.map((item) => {
        const active = item.href === "/user" ? pathname === "/user" : pathname === item.href || pathname.startsWith(`${item.href}/`) || (item.href === "/user/profil" && isProfileDetail);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn("flex min-w-0 flex-1 flex-col items-center justify-center gap-0 rounded-[1.35rem] px-1.5 py-0.5 text-[10px] font-semibold transition-colors", active ? "text-[#2046e9]" : "text-[#72809d] hover:bg-[#f0f3ff]")}>
            <span className={cn("flex size-8 items-center justify-center rounded-full transition-colors", active ? "bg-[#2046e9] text-white shadow-[0_6px_16px_rgba(32,70,233,0.28)]" : "text-current")}>
              <Icon className="size-4" strokeWidth={active ? 2.2 : 2} />
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function UserToast({ message, onClose, className }: { message: string | null; onClose: () => void; className?: string }) {
  useEffect(() => {
    if (!message) return;

    const timeout = window.setTimeout(onClose, 3600);

    return () => window.clearTimeout(timeout);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div role="status" className={cn("fixed inset-x-4 z-[60] mx-auto flex max-w-[420px] items-center gap-2 rounded-2xl bg-[#101b4d] px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(8,18,74,0.32)]", className)}>
      <span className="min-w-0 flex-1">{message}</span>
      <button type="button" onClick={onClose} aria-label="Tutup pemberitahuan" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80">
        <X className="size-4" />
      </button>
    </div>
  );
}
