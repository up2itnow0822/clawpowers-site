import Link from "next/link";
import type { ReactNode } from "react";

export default function ProductLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b1016] text-slate-100">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-800 py-6">
          <Link href="/" className="font-semibold tracking-wide text-amber-400">AI Agent Economy LLC</Link>
          <nav aria-label="Products" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <Link href="/products" className="hover:text-slate-100">Products</Link>
            <Link href="/swarmbudget" className="hover:text-slate-100">SwarmBudget</Link>
            <Link href="/guardian" className="hover:text-slate-100">ClawGuardian</Link>
            <Link href="/services" className="hover:text-slate-100">Services</Link>
            <Link href="/coming-soon" className="hover:text-slate-100">Coming Soon</Link>
          </nav>
        </header>
        <main className="max-w-3xl py-16 sm:py-24">{children}</main>
        <footer className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800 py-6 text-sm text-slate-400">
          <span>© 2026 AI Agent Economy LLC</span>
          <Link href="/" className="hover:text-slate-200">Home</Link>
          <Link href="/privacy" className="hover:text-slate-200">Privacy</Link>
          <Link href="/terms" className="hover:text-slate-200">Terms</Link>
          <span>ai-agent-economy.com</span>
        </footer>
      </div>
    </div>
  );
}
