"use client";

import { type ReactNode } from "react";
import Heatwave from "@/components/Heatwave";
import { LiquidNotification } from "@/components/ui/liquid-glass-notification";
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

export function PublicToast({ message, onClose }: { message: string | null; onClose: () => void }) {
  if (!message) return null;

  return (
    <LiquidNotification
      title="Pemberitahuan"
      message={message}
      duration={3600}
      onClose={onClose}
    />
  );
}
