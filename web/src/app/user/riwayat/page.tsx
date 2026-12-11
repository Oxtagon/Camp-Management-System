"use client";

import { useMemo, useState } from "react";
import { UserPageShell, UserTopBar } from "@/components/fcc/user/user-shell";
import { UserHistorySkeleton } from "@/components/fcc/user/user-page-skeletons";
import {
  CellToCardCalendarExpansion,
  type CellToCardCalendarEvent,
  type CellToCardLegendItem,
} from "@/components/ui/cell-to-card-calendar-expansion";
import { useUserPageLoading } from "@/hooks/use-user-page-loading";
import {
  userAttendanceRecords,
  userAttendanceSummary,
  userScheduleCalendar,
} from "@/lib/data/user";
import { cn } from "@/lib/utils";

type AttendanceFilter = "all" | "present" | "absent";

const filters: { id: AttendanceFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "present", label: "Hadir" },
  { id: "absent", label: "Tidak hadir" },
];

const attendanceLegend: CellToCardLegendItem[] = [
  { label: "Hadir", tone: "present" },
  { label: "Tidak hadir", tone: "absent" },
  { label: "Belum mulai", tone: "not-started" },
];

const earliestAttendanceMonth = Math.min(
  ...userAttendanceRecords.map((record) => record.month),
);

export default function UserHistoryPage() {
  const [filter, setFilter] = useState<AttendanceFilter>("all");
  const [calendarMonth, setCalendarMonth] = useState<number>(
    userScheduleCalendar.month,
  );
  const isLoading = useUserPageLoading();

  const records = useMemo(
    () =>
      userAttendanceRecords.filter(
        (record) => filter === "all" || record.status === filter,
      ),
    [filter],
  );

  const attendanceEvents: CellToCardCalendarEvent[] = records
    .filter((record) => record.month === calendarMonth)
    .map((record) => {
      const [, ...sessionParts] = record.dateLabel.split(" · ");
      const description = [...sessionParts, record.detail].filter(Boolean).join(" · ");

      return {
        date: record.date,
        title: record.className,
        description,
        badge: record.statusLabel,
        status: record.status,
      };
    });

  if (isLoading) {
    return (
      <UserPageShell>
        <UserHistorySkeleton />
      </UserPageShell>
    );
  }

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

        <CellToCardCalendarExpansion
          year={userScheduleCalendar.year}
          month={calendarMonth}
          today={
            calendarMonth === userScheduleCalendar.month
              ? userScheduleCalendar.today
              : undefined
          }
          events={attendanceEvents}
          eyebrow="Riwayat absensi"
          legend={attendanceLegend}
          legendPosition="bottom"
          onPreviousMonth={() =>
            setCalendarMonth((month) => Math.max(earliestAttendanceMonth, month - 1))
          }
          onNextMonth={() =>
            setCalendarMonth((month) =>
              Math.min(userScheduleCalendar.month, month + 1),
            )
          }
          previousMonthDisabled={calendarMonth <= earliestAttendanceMonth}
          nextMonthDisabled={calendarMonth >= userScheduleCalendar.month}
          className="mt-5"
        />
      </section>
    </UserPageShell>
  );
}
