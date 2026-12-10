import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const loginFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-login",
});

export const metadata: Metadata = {
  title: "Masuk | FCC",
  description: "Masuk ke Future Combat Camp",
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <div className={loginFont.className}>{children}</div>;
}
