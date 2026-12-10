"use client";

import Image from "next/image";
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";
import {
  CalendarDays,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-[41px] w-full rounded-full border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(214,224,205,0.30))] px-4 text-[13px] font-semibold text-[#211c32] shadow-[inset_0_1px_0_rgba(255,255,255,0.60),0_6px_18px_rgba(26,20,54,0.06)] outline-none backdrop-blur-md placeholder:font-medium placeholder:text-[#716b7f] focus:border-white focus:ring-2 focus:ring-white/45";

export function PublicFormPage({
  title,
  titleTone = "violet",
  children,
  className,
  cardClassName,
  topClassName = "mt-[62px]",
}: {
  title?: string;
  titleTone?: "violet" | "gold";
  children: ReactNode;
  className?: string;
  cardClassName?: string;
  topClassName?: string;
}) {
  return (
    <main className={cn("flex min-h-svh flex-col px-2.5 pb-8", className)}>
      <header className="flex shrink-0 justify-center pt-[25px]">
        <Image
          src="/brand/future-combat-camp.png"
          alt="Future Combat Camp"
          width={97}
          height={64}
          priority
          className="h-auto w-[97px] select-none"
        />
      </header>

      <section
        className={cn(
          "relative mx-auto w-full rounded-[2.35rem] border border-white/55 bg-[linear-gradient(160deg,rgba(231,241,224,0.42)_0%,rgba(222,223,215,0.33)_42%,rgba(166,145,219,0.35)_100%)] px-[22px] pb-6 pt-[18px] shadow-[0_30px_60px_rgba(15,12,40,0.28),inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-[10px]",
          topClassName,
          cardClassName,
        )}
      >
        {title ? (
          <h1
            className={cn(
              "mx-auto mb-4 w-fit bg-clip-text text-center text-[28px] font-black leading-8 tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_#19122b] [filter:drop-shadow(0_2px_0_rgba(20,14,36,0.24))]",
              titleTone === "violet"
                ? "bg-[linear-gradient(180deg,#c66aff_0%,#9635fb_42%,#5210df_100%)]"
                : "bg-[linear-gradient(180deg,#ffe97b_0%,#d5a3f9_48%,#7d3df0_100%)]",
            )}
          >
            {title}
          </h1>
        ) : null}

        {children}
      </section>
    </main>
  );
}

export function PublicField({
  label,
  htmlFor,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label
        htmlFor={htmlFor}
        className="mb-[5px] block pl-2 text-[12px] font-extrabold leading-4 text-[#171329]"
      >
        {label}
        {required ? <span className="text-[#ff3942]">*</span> : null}
      </label>
      {children}
    </div>
  );
}

export function PublicInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldClass, className)} {...props} />;
}

export function PublicSelect({
  className,
  leadingIcon: LeadingIcon,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  leadingIcon?: LucideIcon;
}) {
  return (
    <div className="relative">
      {LeadingIcon ? (
        <LeadingIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6f697c]" />
      ) : null}
      <select
        className={cn(
          fieldClass,
          "appearance-none cursor-pointer pr-11",
          LeadingIcon && "pl-10",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-[#4d465d]">
        <ChevronDown className="size-4" />
      </span>
    </div>
  );
}

export function PublicDateField({
  id,
  value,
  onChange,
  className,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const label = value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Pilih Tanggal";

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          fieldClass,
          "flex items-center gap-2 px-3",
          value ? "text-[#211c32]" : "text-[#716b7f]",
        )}
      >
        <CalendarDays className="size-4 shrink-0 text-[#6f697c]" />
        <span className="min-w-0 truncate">{label}</span>
      </div>
      <input
        id={id}
        type="date"
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Umur, pilih tanggal lahir"
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}

export function PublicSubmitButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="submit"
      className={cn(
        "mt-4 flex h-[50px] w-full items-center justify-center rounded-full bg-white/95 text-[19px] font-semibold tracking-[-0.02em] text-black shadow-[0_12px_28px_rgba(15,12,40,0.18)] transition-transform active:scale-[0.99]",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
