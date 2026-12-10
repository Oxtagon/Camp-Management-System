import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const visitorFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Visitor | FCC",
  description: "Form kunjungan Future Combat Camp",
};

export default function VisitorLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="id" className={visitorFont.className}>
      {children}
    </div>
  );
}
