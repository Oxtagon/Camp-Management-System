"use client";

import { useState } from "react";
import { UserPageShell, UserTopBar, UserToast } from "@/components/fcc/user/user-shell";
import { UserRenewalSkeleton } from "@/components/fcc/user/user-page-skeletons";
import { useUserPageLoading } from "@/hooks/use-user-page-loading";
import {
  userMember,
  userMembershipClasses,
  userMembershipPackages,
} from "@/lib/data/user";
import { cn } from "@/lib/utils";

export default function UserRenewalPage() {
  const [selectedPackage, setSelectedPackage] = useState("3-bulan");
  const [selectedClass, setSelectedClass] = useState("muay-thai");
  const [notice, setNotice] = useState<string | null>(null);
  const isLoading = useUserPageLoading();

  if (isLoading) {
    return (
      <UserPageShell>
        <UserRenewalSkeleton />
      </UserPageShell>
    );
  }

  return (
    <UserPageShell>
      <UserTopBar title="Perpanjang Member" />

      <section className="px-4 pb-9 pt-1">
        <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 text-white shadow-[0_20px_45px_rgba(8,18,74,0.14)] backdrop-blur-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
            Status member
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
            Aktif sampai {userMember.membershipEnds}
          </h2>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white/80">
              Sisa {userMember.remainingDays} hari
            </p>
            <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#2046e9]">
              {userMember.className}
            </span>
          </div>
        </div>
      </section>

      <section className="relative z-10 flex-1 rounded-t-[2.75rem] bg-white px-5 pb-28 pt-6 text-[#101633]">
        <h2 className="text-xl font-extrabold tracking-tight">Pilih paket</h2>

        <div className="mt-4 space-y-3">
          {userMembershipPackages.map((option) => {
            const active = selectedPackage === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedPackage(option.id)}
                aria-pressed={active}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-[1.4rem] border p-4 text-left transition-colors",
                  active
                    ? "border-[#2046e9] bg-[#f1f5ff] shadow-[inset_0_0_0_1px_rgba(32,70,233,0.08)]"
                    : "border-[#dfe7f5] bg-white hover:bg-[#f8faff]",
                )}
              >
                <span className="min-w-0">
                  <span className="block text-base font-bold">
                    {option.title}
                  </span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#6f7c95]">
                    {option.detail}
                  </span>
                </span>
                <span className="shrink-0 text-base font-extrabold">
                  {option.price}
                </span>
              </button>
            );
          })}
        </div>

        <h2 className="mt-6 text-xl font-extrabold tracking-tight">Kelas</h2>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {userMembershipClasses.map((option) => {
            const active = selectedClass === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedClass(option.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-[1.4rem] border px-3 py-4 text-center transition-colors",
                  active
                    ? "border-[#2046e9] bg-[#f1f5ff]"
                    : "border-[#dfe7f5] bg-white hover:bg-[#f8faff]",
                )}
              >
                <span
                  className={cn(
                    "block text-base font-bold",
                    active ? "text-[#2046e9]" : "text-[#33405e]",
                  )}
                >
                  {option.name}
                </span>
                <span className="mt-1 block text-[13px] text-[#6f7c95]">
                  {option.schedule}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#edf1f8] pt-5">
          <span className="text-base font-medium text-[#6d7994]">Total</span>
          <span className="text-xl font-extrabold">Rp [HARGA]</span>
        </div>

        <button
          type="button"
          onClick={() =>
            setNotice(
              "Pembayaran akan tersedia di tahap berikutnya setelah tarif ditetapkan.",
            )
          }
          className="mt-5 flex h-14 w-full items-center justify-center rounded-2xl bg-[#2046e9] text-base font-bold text-white shadow-[0_12px_26px_rgba(32,70,233,0.28)] transition-transform active:translate-y-px"
        >
          Lanjut ke pembayaran
        </button>
      </section>

      <UserToast message={notice} onClose={() => setNotice(null)} />
    </UserPageShell>
  );
}
