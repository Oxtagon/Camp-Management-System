import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Camp Management System
        </h1>
        <p className="text-muted-foreground">Halaman publik belum dibuat.</p>
      </div>
      <Link href="/dashboard" className={cn(buttonVariants())}>
        Buka dashboard
      </Link>
    </main>
  );
}
