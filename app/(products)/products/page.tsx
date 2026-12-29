import Link from "next/link";
import { pageMetadata, ProductPage } from "../product";

const description = "Open-source tools and optional paid beta plans for building and operating AI agents.";

export const metadata = pageMetadata("Products | AI Agent Economy LLC", description, "/products");

export default function Page() {
  return (
    <ProductPage title="Products" description={description}>
      <p>
        Every tool below is non-custodial. Open-source repositories are available at $0 with no card required.
        Paid beta checkout is currently disabled pending launch activation.
      </p>

      <h2 className="mt-8 text-2xl font-semibold text-slate-100">Available now</h2>

      <div className="space-y-4">
        <section className="space-y-3 rounded-lg border border-slate-800 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-slate-100">SwarmBudget</h3>
            <span className="text-xs uppercase tracking-wider text-amber-400">Open source · Paid beta staged</span>
          </div>
          <p>
            Python library and CLI that checks estimated token and USD cost before each guarded text model call,
            backed by a single-host SQLite ledger. Estimates depend on configured rates; reconcile actual spend
            against your provider invoice.
          </p>
          <p className="text-sm text-slate-400">
            Free OSS (MIT): $0 · Pro FinOps (beta): $29/month or $290/year · Team Studio (beta): $129/month ·
            Hard-Cap Setup: $299 one-time
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-sm">
            <Link href="/swarmbudget" className="text-cyan-300 underline">View SwarmBudget plans</Link>
            <a href="https://github.com/up2itnow0822/a0-parallel-swarm-plugin" className="text-slate-300 underline">GitHub repository</a>
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-slate-800 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-slate-100">ClawGuardian</h3>
            <span className="text-xs uppercase tracking-wider text-amber-400">Open source · Paid beta staged</span>
          </div>
          <p>
            Static analysis scanner and GitHub Action for reviewing supported agent skills, hooks, and MCP
            configuration files as data. Exports text, JSON, or SARIF for code scanning. Static findings require
            human review and separate runtime controls.
          </p>
          <p className="text-sm text-slate-400">
            Free OSS (MIT): $0 · Pro CI Gate (beta): $39/month or $390/year · Team Registry Shield (beta): $149/month ·
            Security Audit: $399 one-time
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-sm">
            <Link href="/guardian" className="text-cyan-300 underline">View ClawGuardian plans</Link>
            <a href="https://github.com/up2itnow0822/clawpowers-guardian" className="text-slate-300 underline">GitHub repository</a>
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-slate-800 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-slate-100">Fixed-scope setup &amp; audit services</h3>
            <span className="text-xs uppercase tracking-wider text-amber-400">One-time · Checkout staged</span>
          </div>
          <p>
            Scoped, non-custodial technical engagements with written scope confirmed before kickoff: SwarmBudget
            Hard-Cap Setup (48h, $299), ClawGuardian Security Audit (48h, $399), and the Agent Lockdown Bundle
            combining both (72h, $649).
          </p>
          <div className="pt-1 text-sm">
            <Link href="/services" className="text-cyan-300 underline">Explore fixed-scope services</Link>
          </div>
        </section>
      </div>

      <h2 className="mt-10 text-2xl font-semibold text-slate-100">Coming soon</h2>
      <section className="space-y-3 rounded-lg border border-slate-800 p-5">
        <p>
          We are actively developing local-first agent memory, a custom Rust microkernel and agent operating
          system, Lean 4 agent identity primitives (in local evaluation), coding-agent decision logs, and Lean review tooling.
          None of these are accepting paid orders yet.
        </p>
        <div className="pt-1 text-sm">
          <Link href="/coming-soon" className="text-cyan-300 underline">View active R&amp;D roadmap</Link>
        </div>
      </section>
    </ProductPage>
  );
}
