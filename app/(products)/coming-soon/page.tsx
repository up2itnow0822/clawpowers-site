import Link from "next/link";
import { resolveLegalConfig } from "../legal-config.mjs";
import { pageMetadata, ProductPage } from "../product";

const description = "Active research and engineering tracks in development at AI Agent Economy LLC.";

export const metadata = pageMetadata("Coming Soon | AI Agent Economy LLC", description, "/coming-soon");
export const dynamic = "force-dynamic";

const roadmap = [
  {
    name: "MapMe Pro",
    stage: "Private beta planned",
    summary:
      "Local-first, user-owned plain-Markdown memory plane with separate vaults and local-model maintenance. Planned after initial Wave-1 release; hosted sync and remote MCP features are not yet shipped.",
    link: null,
  },
  {
    name: "Hive Mind",
    stage: "Active R&D · v2.0.2 OSS live",
    summary:
      "Federated agent memory engine featuring HNSW recall, on-demand heuristic consolidation, and supervised decision-state verification. Automated sleep and autonomous decision injection remain gated pending ongoing reliability evaluation.",
    link: { label: "View Hive-Mind repository", href: "https://github.com/up2itnow0822/Hive-Mind" },
  },
  {
    name: "AOS (Agent Operating System & Rust Microkernel)",
    stage: "Active R&D · Kernel CI passing",
    summary:
      "Custom Rust no_std microkernel paired with an agent-native Ubuntu LTS operating system track. Standalone microkernel build and QEMU gates pass; integrated OS boot and hardware validation are underway.",
    link: null,
  },
  {
    name: "Know Your Agent (KYA) — Agent ID",
    stage: "Local evaluation · Non-custodial",
    summary:
      "Agent identity, per-operation authorization, and delegated policy limits written with Lean 4 modules alongside Linux CLI and Node client tooling. Currently in local evaluation; independent release assessment and external implementation notice triage are underway.",
    link: { label: "View KYA repository", href: "https://github.com/up2itnow0822/Know-Your-Agent_KYA" },
  },
  {
    name: "declog",
    stage: "Private preparation",
    summary:
      "Rust decision-log parser and CI provenance gate designed to track accountability on autonomous coding-agent pull requests. Currently private pending license and public-release review.",
    link: null,
  },
  {
    name: "Lean Code Assessor",
    stage: "Open source · Active testing",
    summary:
      "Static source-review and optional compiler-backed inspection tool for Lean 4 repositories, emitting JSON and SARIF findings for independent review.",
    link: { label: "View Lean-Assessment-Tool repository", href: "https://github.com/up2itnow0822/Lean-Assessment-Tool" },
  },
] as const;

export default function Page() {
  const address = resolveLegalConfig("NEXT_PUBLIC_LEGAL_ADDRESS");

  return (
    <ProductPage title="Coming Soon" description={description}>
      <p>
        These projects are in active research, private preparation, or local evaluation. None accept paid orders
        today, and timelines depend on passing independent verification gates before release.
      </p>

      <div className="space-y-4">
        {roadmap.map((item) => (
          <section key={item.name} className="space-y-2 rounded-lg border border-slate-800 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-100">{item.name}</h2>
              <span className="text-xs uppercase tracking-wider text-amber-400">{item.stage}</span>
            </div>
            <p>{item.summary}</p>
            {item.link ? (
              <p className="pt-1 text-sm">
                <a href={item.link.href} className="text-cyan-300 underline">{item.link.label}</a>
              </p>
            ) : null}
          </section>
        ))}
      </div>

      <section className="mt-10 space-y-3 rounded-lg border border-slate-800 p-5">
        <h2 className="text-xl font-semibold text-slate-100">Request early access updates</h2>
        <p>
          To hear when one of these releases opens for testing or to request our upcoming newsletter, email{" "}
          <a href="mailto:euler-agenteconomy@agentmail.to" className="text-cyan-300 underline">
            euler-agenteconomy@agentmail.to
          </a>{" "}
          with the subject <strong>Early access — &lt;product&gt;</strong>.
        </p>
        <p className="text-sm text-slate-400">
          AI Agent Economy LLC{address ? ` · ${address}` : ""} ·{" "}
          <Link href="/privacy" className="underline">Privacy Policy</Link>. To stop future update emails at any
          time, reply Unsubscribe.
        </p>
      </section>
    </ProductPage>
  );
}
