"use client";

import { type ReactNode } from "react";
import Heatwave from "@/components/Heatwave";
import { cn } from "@/lib/utils";

export function PublicPageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-svh bg-white">
      <div className={cn("relative mx-auto flex min-h-svh w-full max-w-[480px] flex-col overflow-hidden bg-[#13111b]", className)}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Heatwave
            className="h-full w-full"
            fallbackSrc="/brand/heatwave-fallback-login.webp"
            colors={["#4a3a9c", "#8eb2ea", "#6e8c3c", "#d6f2ef", "#f2d48c"]}
            source="bottom"
            spacing={0.6}
            heat={1}
            fill={0.55}
            haze={0.3}
            grain={0.38}
            speed={0.5}
            opacity={1}
            mouseInteraction={false}
            clickWave={false}
          />
        </div>
        <div className="relative z-10 flex min-h-svh flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

export function PublicToast({ message, onClose, className }: { message: string | null; onClose: () => void; className?: string }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className={cn(
        "fixed inset-x-4 z-[60] mx-auto flex max-w-[420px] items-center gap-2 rounded-2xl bg-[#101b4d] px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(8,18,74,0.32)]",
        className
      )}
    >
      <span className="min-w-0 flex-1">{message}</span>
      <button type="button" onClick={onClose} aria-label="Tutup pemberitahuan" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80">
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
