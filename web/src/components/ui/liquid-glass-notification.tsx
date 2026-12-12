"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * Liquid-glass notification inspired by the 21st.dev "liquid-glass-notification"
 * component by delapre.baptiste (MIT). The published source requires a 21st API
 * key, so this keeps the same visual language and API shape locally.
 */
export type LiquidNotificationProps = {
  appName?: string;
  title: string;
  message: string;
  duration?: number;
  onClose?: () => void;
  className?: string;
};

export function LiquidNotification({
  appName = "Future Combat Camp",
  title,
  message,
  duration = 5000,
  onClose,
  className,
}: LiquidNotificationProps) {
  useEffect(() => {
    if (!duration || !onClose) return;

    const timeout = window.setTimeout(onClose, duration);

    return () => window.clearTimeout(timeout);
  }, [duration, onClose]);

  return (
    <>
      <style>{CSS}</style>

      <div
        role="status"
        aria-live="polite"
        className={cn("fcc-liquid-notification", className)}
      >
        <div className="fcc-liquid-notification-card">
          <div className="relative z-10 flex items-start gap-3 p-3.5 pr-2.5">
            <Image
              src="/brand/future-combat-camp-logo.webp"
              alt="Future Combat Camp"
              width={480}
              height={335}
              className="h-12 w-auto shrink-0 object-contain"
            />

            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-start justify-between gap-3">
                <p className="truncate text-[10px] font-semibold tracking-[0.08em] text-white/55">
                  {appName}
                </p>
                <span className="shrink-0 text-[10px] font-medium text-white/45">
                  Baru saja
                </span>
              </div>

              <p className="mt-0.5 text-[15px] font-bold leading-5 text-white">
                {title}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[13px] leading-[1.35] text-white/65">
                {message}
              </p>
            </div>

            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pemberitahuan"
                className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronRight className="size-4" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
  .fcc-liquid-notification {
    position: fixed;
    top: max(1rem, env(safe-area-inset-top));
    left: 50%;
    z-index: 100;
    width: min(calc(100vw - 2rem), 430px);
    transform: translateX(-50%);
    color: #ffffff;
    animation: fccLiquidIn 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .fcc-liquid-notification-card {
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 26px;
    background:
      linear-gradient(
        145deg,
        rgba(255, 255, 255, 0.2) 0%,
        rgba(255, 255, 255, 0.06) 36%,
        rgba(10, 12, 24, 0.18) 100%
      ),
      rgba(20, 21, 32, 0.62);
    box-shadow:
      0 24px 60px rgba(0, 0, 0, 0.36),
      0 4px 12px rgba(0, 0, 0, 0.18),
      inset 0 1px 0 rgba(255, 255, 255, 0.3),
      inset 0 -1px 0 rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(28px) saturate(180%);
    -webkit-backdrop-filter: blur(28px) saturate(180%);
  }
  .fcc-liquid-notification-card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      120% 90% at 12% 0%,
      rgba(255, 255, 255, 0.26),
      transparent 48%
    );
    pointer-events: none;
  }
  .fcc-liquid-notification-card::after {
    content: "";
    position: absolute;
    inset: 1px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 25px;
    pointer-events: none;
  }
  @keyframes fccLiquidIn {
    0% {
      opacity: 0;
      filter: blur(8px);
      transform: translate(-50%, -18px) scale(0.96);
    }
    100% {
      opacity: 1;
      filter: blur(0);
      transform: translate(-50%, 0) scale(1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .fcc-liquid-notification {
      animation: none;
    }
  }
`;
