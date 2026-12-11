import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Jadwal | FCC",
  description: "Jadwal latihan member Future Combat Camp",
};

export default function UserScheduleLayout({ children }: { children: ReactNode }) {
  return children;
}
