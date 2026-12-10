import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const registerFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Registrasi | FCC",
  description: "Form pendaftaran member Future Combat Camp",
};

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="id" className={registerFont.className}>
      {children}
    </div>
  );
}
