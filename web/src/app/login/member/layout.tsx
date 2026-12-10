import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const memberFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Masuk Member | FCC",
  description: "Masuk ke area member Future Combat Camp",
};

export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="id" className={memberFont.className}>
      {children}
    </div>
  );
}
