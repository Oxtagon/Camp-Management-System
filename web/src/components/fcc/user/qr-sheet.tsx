"use client";

import { Clock, X } from "lucide-react";
import { MockQr } from "@/components/fcc/user/mock-qr";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  userMember,
  userToday,
  type UserSession,
} from "@/lib/data/user";

export function QrSheet({
  open,
  onOpenChange,
  session,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  session: UserSession;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="mx-auto max-w-[480px] rounded-t-[2.5rem] border-0 bg-white px-5 pb-8 pt-4 text-[#101633] shadow-[0_-20px_60px_rgba(8,18,74,0.24)]"
      >
        <SheetHeader className="gap-0 p-0">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#c8d4e8]" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <SheetTitle className="text-xl font-extrabold tracking-tight">
                QR Absen
              </SheetTitle>
              <SheetDescription className="mt-1 text-sm text-[#6d7994]">
                Tunjukkan ke admin saat tiba
              </SheetDescription>
            </div>
            <SheetClose
              render={
                <button
                  type="button"
                  aria-label="Tutup QR absen"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[#2046e9]"
                />
              }
            >
              <X className="size-5" />
            </SheetClose>
          </div>
        </SheetHeader>

        <div className="mt-5 rounded-[1.75rem] border border-[#dbe4ff] bg-[#f8faff] p-4">
          <MockQr className="mx-auto max-w-[240px] rounded-2xl" />
          <div className="mt-4 text-center">
            <p className="text-base font-extrabold">{userMember.name}</p>
            <p className="mt-1 text-sm text-[#6d7994]">
              Muay Thai · {session.label} · {userToday.fullDate}
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <span className="flex items-center gap-2 rounded-full bg-[#eef3ff] px-4 py-2 text-sm font-semibold text-[#58688b]">
            <Clock className="size-4" />
            Menunggu dipindai admin
          </span>
        </div>

        <p className="mt-4 text-center text-xs leading-5 text-[#77839d]">
          Hadir saat admin memindai QR ini. QR hanya berlaku untuk sesi yang kamu
          pilih.
        </p>
      </SheetContent>
    </Sheet>
  );
}
