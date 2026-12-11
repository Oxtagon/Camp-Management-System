"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { UserPageShell, UserTopBar } from "@/components/fcc/user/user-shell";
import { UserMaterialSkeleton } from "@/components/fcc/user/user-page-skeletons";
import { useUserPageLoading } from "@/hooks/use-user-page-loading";
import { userCurricula, type CurriculumLesson } from "@/lib/data/user";
import { cn } from "@/lib/utils";

type CurriculumKey = keyof typeof userCurricula;

const curriculumTabs: { id: CurriculumKey; label: string }[] = [
  { id: "boxing", label: "Boxing" },
  { id: "muay-thai", label: "Muay Thai" },
];

export default function UserMaterialPage() {
  const [selectedCurriculum, setSelectedCurriculum] =
    useState<CurriculumKey>("boxing");
  const [openLesson, setOpenLesson] = useState<number | null>(1);
  const isLoading = useUserPageLoading();

  const curriculum = userCurricula[selectedCurriculum];

  if (isLoading) {
    return (
      <UserPageShell>
        <UserMaterialSkeleton />
      </UserPageShell>
    );
  }

  return (
    <UserPageShell>
      <UserTopBar title="Materi" />

      <section className="px-4 pb-9 pt-1">
        <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 text-white shadow-[0_20px_45px_rgba(8,18,74,0.14)] backdrop-blur-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
            Kurikulum bulanan
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
            {curriculum.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-white/80">
            {curriculum.meta}
          </p>
        </div>
      </section>

      <section className="relative z-10 flex-1 rounded-t-[2.75rem] bg-white px-5 pb-28 pt-6 text-[#101633]">
        <div className="flex flex-wrap gap-2">
          {curriculumTabs.map((tab) => {
            const active = selectedCurriculum === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedCurriculum(tab.id);
                  setOpenLesson(tab.id === "boxing" ? 1 : null);
                }}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-sm font-bold transition-colors",
                  active
                    ? "border-[#2046e9] bg-[#2046e9] text-white shadow-[0_8px_18px_rgba(32,70,233,0.22)]"
                    : "border-[#dce4f4] bg-white text-[#33405e] hover:bg-[#f8faff]",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {curriculum.weeks.length > 0 ? (
          <div className="mt-6 space-y-7">
            {curriculum.weeks.map((week) => (
              <div key={week.week}>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2046e9]">
                  Minggu {week.week}
                </p>
                <h2 className="mt-1 text-lg font-extrabold tracking-tight">
                  {week.title}
                </h2>

                <div className="mt-3 space-y-3">
                  {week.lessons.map((lesson) => (
                    <LessonCard
                      key={lesson.number}
                      lesson={lesson}
                      open={openLesson === lesson.number}
                      onToggle={() =>
                        setOpenLesson(
                          openLesson === lesson.number ? null : lesson.number,
                        )
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.5rem] border border-dashed border-[#dce4f4] bg-[#f8faff] px-5 py-10 text-center">
            <p className="text-base font-bold text-[#33405e]">
              Materi {curriculum.name} belum tersedia.
            </p>
            <p className="mt-2 text-sm leading-6 text-[#8490a8]">
              Kurikulum {curriculum.name} akan ditambahkan pada data contoh
              berikutnya. Pilih Boxing untuk melihat materi yang sudah ada.
            </p>
          </div>
        )}
      </section>
    </UserPageShell>
  );
}

function LessonCard({
  lesson,
  open,
  onToggle,
}: {
  lesson: CurriculumLesson;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-[1.4rem] border border-[#dfe7f5] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-3 py-3.5 text-left"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-base font-extrabold text-[#2046e9]">
          {lesson.number}
        </span>
        <span className="min-w-0 flex-1 text-[15px] font-bold leading-6">
          {lesson.title}
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[#66738e] transition-transform",
            open ? "rotate-180" : undefined,
          )}
        />
      </button>

      {open ? (
        <div className="border-t border-[#edf1f8] px-4 pb-4 pt-3 pl-[68px]">
          {lesson.details && lesson.details.length > 0 ? (
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-5 text-[#4c5873]">
              {lesson.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] leading-5 text-[#8490a8]">
              Rincian materi ini akan tersedia pada data contoh berikutnya.
            </p>
          )}
        </div>
      ) : null}
    </article>
  );
}
