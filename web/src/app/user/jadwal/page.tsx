import type { Metadata } from "next";
import Link from "next/link";
import { UserPageShell, UserTopBar } from "@/components/fcc/user/user-shell";
import {
  userClassInfo,
  userOtherClass,
  userScheduleWeeks,
} from "@/lib/data/user";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Jadwal | FCC",
  description: "Jadwal latihan member Future Combat Camp",
};

const badgeStyles: Record<string, string> = {
  Hadir: "bg-[#dcf8e7] text-[#1e8450]",
  "Hari ini": "bg-[#2046e9] text-white",
  "Akan datang": "bg-[#eef1f7] text-[#66738e]",
};

export default function UserSchedulePage() {
  return (
    <UserPageShell>
      <UserTopBar title="Jadwal" />

      <section className="px-4 pb-9 pt-1">
        <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 text-white shadow-[0_20px_45px_rgba(8,18,74,0.14)] backdrop-blur-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
            Kelas kamu
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight">
              {userClassInfo.name}
            </h2>
            <p className="shrink-0 pb-0.5 text-sm font-medium text-white/80">
              {userClassInfo.days}
            </p>
          </div>

          <div className="mt-4 border-t border-white/20" />

          <div className="mt-3 grid grid-cols-2 gap-4">
            {userClassInfo.sessions.map((session) => (
              <div key={session.label}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65">
                  {session.label}
                </p>
                <p className="mt-1 text-lg font-bold tracking-tight">
                  {session.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 flex-1 rounded-t-[2.75rem] bg-white px-5 pb-28 pt-6 text-[#101633]">
        {userScheduleWeeks.map((week, weekIndex) => (
          <div key={week.label} className={weekIndex > 0 ? "mt-7" : undefined}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold tracking-tight">
                {week.label}
              </h2>
              <p className="shrink-0 text-sm font-medium text-[#8490a8]">
                {week.range}
              </p>
            </div>

            <div className="mt-3 space-y-3">
              {week.days.map((day) => (
                <div
                  key={day.id}
                  className={cn(
                    "flex items-center gap-3 rounded-[1.5rem] border p-3",
                    day.status === "today"
                      ? "border-[#2046e9] bg-[#f1f5ff] shadow-[0_8px_24px_rgba(32,70,233,0.08)]"
                      : "border-[#e5eaf4] bg-white",
                  )}
                >
                  <div
                    className={cn(
                      "flex size-[68px] shrink-0 flex-col items-center justify-center rounded-[1.15rem]",
                      day.status === "today"
                        ? "bg-[#2046e9] text-white"
                        : "bg-[#eef3ff] text-[#2046e9]",
                    )}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                      {day.day}
                    </span>
                    <span className="mt-0.5 text-2xl font-extrabold leading-none">
                      {day.date}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-base font-bold">{day.className}</p>
                    <p className="mt-1 text-[13px] leading-5 text-[#6f7c95]">
                      {day.detail}
                    </p>
                    {weekIndex === 0 && day.badge ? (
                      <span
                        className={cn(
                          "mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold",
                          badgeStyles[day.badge] ??
                            "bg-[#eef1f7] text-[#66738e]",
                        )}
                      >
                        {day.badge}
                      </span>
                    ) : null}
                  </div>

                  {day.status === "today" ? (
                    <Link
                      href="/user"
                      className="shrink-0 rounded-2xl bg-[#2046e9] px-4 py-3 text-xs font-bold text-white shadow-[0_8px_18px_rgba(32,70,233,0.22)] transition-transform active:translate-y-px"
                    >
                      Absen
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-7 rounded-[1.5rem] border border-[#e5eaf4] bg-[#f8faff] p-4">
          <p className="text-sm font-bold">{userOtherClass.name}</p>
          <p className="mt-1 text-sm font-medium text-[#6f7c95]">
            {userOtherClass.days}
          </p>
          <p className="mt-2 text-xs leading-5 text-[#8490a8]">
            {userOtherClass.sessions}
          </p>
        </div>
      </section>
    </UserPageShell>
  );
}
