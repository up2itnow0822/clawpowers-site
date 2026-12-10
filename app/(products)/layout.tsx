import Link from "next/link";
import type { ReactNode } from "react";

export default function ProductLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b1016] text-slate-100">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-800 py-6">
          <Link href="/swarmbudget" className="font-semibold tracking-wide text-cyan-300">ClawPowers</Link>
          <nav aria-label="Products" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <Link href="/swarmbudget">SwarmBudget</Link>
            <Link href="/guardian">ClawGuardian</Link>
          </nav>
        </header>
        <main className="max-w-3xl py-16 sm:py-24">{children}</main>
        <footer className="flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-800 py-6 text-sm text-slate-400">
          <span>AI Agent Economy LLC</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </footer>
      </div>
    </div>
  );
}
