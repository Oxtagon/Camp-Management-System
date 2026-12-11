"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Tile radio group adapted from Bigbull UI's payment-methods component by
 * f0rextasy (MIT). The 21st.dev registry requires an API key, so this local
 * copy is based on the author's public source:
 * https://github.com/F0Rextasy/bigbullui/blob/main/src/components/ui/payment-methods.tsx
 */
export type BuiltInPaymentIcon = "card" | "bank" | "cash" | "wallet";

export interface PaymentMethod {
  id: string;
  label: string;
  description?: string;
  icon: BuiltInPaymentIcon | React.ReactNode;
}

export interface PaymentMethodsProps extends React.HTMLAttributes<HTMLDivElement> {
  methods: PaymentMethod[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

const ICONS: Record<BuiltInPaymentIcon, React.ReactNode> = {
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  bank: <><path d="M3 10l9-7 9 7" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /><path d="M3 20h18" /></>,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
  wallet: <><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4z" /></>,
};

function isBuiltInIcon(icon: PaymentMethod["icon"]): icon is BuiltInPaymentIcon {
  return typeof icon === "string" && icon in ICONS;
}

/** Tile selector for choosing one option from a small radio group. */
export function PaymentMethods({
  methods = [],
  value,
  defaultValue,
  onValueChange,
  className,
  style,
  "aria-label": ariaLabel,
  ...props
}: PaymentMethodsProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? methods[0]?.id);
  const active = value ?? internal;
  const hasActive = methods.some((method) => method.id === active);
  const buttons = React.useRef<Array<HTMLButtonElement | null>>([]);

  function select(method: PaymentMethod) {
    setInternal(method.id);
    onValueChange?.(method.id);
  }

  function activateAt(index: number) {
    const method = methods[index];
    if (!method) return;

    select(method);
    buttons.current[index]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (methods.length === 0) return;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      activateAt((index + 1) % methods.length);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      activateAt((index - 1 + methods.length) % methods.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      activateAt(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      activateAt(methods.length - 1);
    }
  }

  return (
    <>
      <style>{CSS}</style>

      <div
        {...props}
        role="radiogroup"
        aria-label={ariaLabel ?? "Pilihan"}
        className={cn("grid grid-cols-2 gap-2.5", className)}
        style={style}
      >
        {methods.map((method, index) => {
          const selected = active === method.id;

          return (
            <button
              key={method.id}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected || (!hasActive && index === 0) ? 0 : -1}
              onClick={() => select(method)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              style={{ animationDelay: `${index * 55}ms` }}
              className={cn(
                "fcc-payment-tile flex min-h-[60px] items-center gap-2.5 rounded-[1.25rem] border p-3 text-start transition-colors duration-200 motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2046e9] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                selected
                  ? "border-[#2046e9] bg-[#eef3ff] shadow-[inset_0_0_0_1px_rgba(32,70,233,0.12)]"
                  : "border-[#dce4f4] bg-white hover:border-[#b9c9ee] hover:bg-[#f8faff]",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-[18px] shrink-0 items-center justify-center transition-colors duration-200",
                  selected ? "text-[#2046e9]" : "text-[#8290a8]",
                )}
              >
                {isBuiltInIcon(method.icon) ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[method.icon]}
                  </svg>
                ) : (
                  method.icon
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-[#101633]">
                  {method.label}
                </span>
                {method.description ? (
                  <span className="mt-0.5 block truncate text-[11px] font-medium text-[#73809c]">
                    {method.description}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

const CSS = `
  @keyframes fccPaymentTileIn {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .fcc-payment-tile {
    animation: fccPaymentTileIn 340ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @media (prefers-reduced-motion: reduce) {
    .fcc-payment-tile {
      animation: none;
    }
  }
`;
