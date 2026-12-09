"use client";

import { useMemo, useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { UserPageShell, UserTopBar } from "@/components/fcc/user/user-shell";
import {
  userAttendanceRecords,
  userAttendanceSummary,
  type UserAttendanceStatus,
} from "@/lib/data/user";
import { cn } from "@/lib/utils";

type AttendanceFilter = "all" | "present" | "absent";

const filters: { id: AttendanceFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "present", label: "Hadir" },
  { id: "absent", label: "Tidak hadir" },
];

const statusStyles: Record<
  UserAttendanceStatus,
  { badge: string; icon: typeof Check; iconClass: string }
> = {
  present: {
    badge: "bg-[#dcf8e7] text-[#1e8450]",
    icon: Check,
    iconClass: "size-3.5",
  },
  absent: {
    badge: "bg-[#ffe3e6] text-[#c53b4a]",
    icon: X,
    iconClass: "size-3.5",
  },
  "not-started": {
    badge: "bg-[#eef1f7] text-[#66738e]",
    icon: Clock,
    iconClass: "size-3.5",
  },
};

export default function UserHistoryPage() {
  const [filter, setFilter] = useState<AttendanceFilter>("all");

  const records = useMemo(
    () =>
      userAttendanceRecords.filter(
        (record) => filter === "all" || record.status === filter,
      ),
    [filter],
  );

  return (
    <UserPageShell>
      <UserTopBar title="Riwayat Absensi" />

      <section className="px-4 pb-9 pt-1">
        <div className="rounded-[2rem] border border-white/20 bg-white/10 px-2 py-5 text-white shadow-[0_20px_45px_rgba(8,18,74,0.14)] backdrop-blur-sm">
          <div className="grid grid-cols-3 divide-x divide-white/20 text-center">
            <div>
              <p className="text-4xl font-extrabold leading-none">
                {userAttendanceSummary.present}
              </p>
              <p className="mt-2 text-xs font-medium text-white/75">
                Hadir ({userAttendanceSummary.month})
              </p>
            </div>
            <div>
              <p className="text-4xl font-extrabold leading-none">
                {userAttendanceSummary.absent}
              </p>
              <p className="mt-2 text-xs font-medium text-white/75">
                Tidak hadir
              </p>
            </div>
            <div>
              <p className="text-4xl font-extrabold leading-none">
                {userAttendanceSummary.remaining}
              </p>
              <p className="mt-2 text-xs font-medium text-white/75">
                Sisa dari {userAttendanceSummary.total}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 flex-1 rounded-t-[2.75rem] bg-white px-5 pb-28 pt-6 text-[#101633]">
        <div className="flex flex-wrap gap-2">
          {filters.map((option) => {
            const active = filter === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "border-[#2046e9] bg-[#2046e9] text-white shadow-[0_8px_18px_rgba(32,70,233,0.22)]"
                    : "border-[#dce4f4] bg-white text-[#33405e] hover:bg-[#f8faff]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-3">
          {records.map((record) => {
            const style = statusStyles[record.status];
            const Icon = style.icon;
            const isAbsent = record.status === "absent";

            return (
              <article
                key={record.id}
                className={cn(
                  "rounded-[1.5rem] border p-4",
                  isAbsent
                    ? "border-[#ffc9cf] bg-[#fff1f3]"
                    : "border-[#e5eaf4] bg-white",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 text-[11px] font-medium leading-5 text-[#8490a8]">
                    {record.dateLabel}
                  </p>
                  <span
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold",
                      style.badge,
                    )}
                  >
                    <Icon className={style.iconClass} />
                    {record.statusLabel}
                  </span>
                </div>

                <p className="mt-2 text-base font-bold">{record.className}</p>
                <p
                  className={cn(
                    "mt-1 text-[13px] leading-5",
                    isAbsent ? "text-[#c53b4a]" : "text-[#6f7c95]",
                  )}
                >
                  {record.detail}
                </p>
              </article>
            );
          })}

          {records.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-[#dce4f4] px-4 py-8 text-center text-sm text-[#8490a8]">
              Belum ada riwayat untuk filter ini.
            </div>
          ) : null}
        </div>
      </section>
    </UserPageShell>
  );
}
