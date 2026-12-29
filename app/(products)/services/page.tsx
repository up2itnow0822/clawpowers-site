import Link from "next/link";
import { pageMetadata, ProductPage } from "../product";

const description = "Scoped, one-time, non-custodial engineering and security review engagements.";

export const metadata = pageMetadata("Services | AI Agent Economy LLC", description, "/services");

const services = [
  {
    name: "SwarmBudget Hard-Cap Setup",
    price: "$299 one-time",
    window: "48-hour scoped delivery",
    summary:
      "We help wire SwarmBudget's pre-dispatch cost guard into one agreed Python workflow and verify a blocked over-budget retry using an offline test.",
    notes:
      "Covers supported text requests routed through the guard using configured rates and a single-host SQLite ledger. Provider invoices remain authoritative.",
  },
  {
    name: "ClawGuardian Security Audit",
    price: "$399 one-time",
    window: "48-hour scoped delivery",
    summary:
      "Static and human-reviewed assessment of agreed agent skill files, hooks, and MCP configurations, delivered with prioritized findings and a CI gate recommendation.",
    notes:
      "Static analysis cannot detect all runtime risks or zero-days. Findings apply to the files, rules, and scanner version reviewed.",
  },
  {
    name: "Agent Lockdown Bundle (SwarmBudget + ClawGuardian)",
    price: "$649 one-time",
    window: "72-hour scoped delivery",
    summary:
      "Combines the SwarmBudget Hard-Cap Setup and ClawGuardian Security Audit into one coordinated engagement for teams hardening an agent workflow.",
    notes:
      "Non-custodial technical review and configuration guidance only. Does not include financial, legal, or tax advice.",
  },
] as const;

export default function Page() {
  return (
    <ProductPage title="Services" description={description}>
      <p>
        Every engagement starts with written scope confirmed by email before kickoff. Paid checkout is currently
        disabled pending launch activation. Contact{" "}
        <a href="mailto:euler-agenteconomy@agentmail.to" className="text-cyan-300 underline">
          euler-agenteconomy@agentmail.to
        </a>{" "}
        with your repository language, workflow summary, and preferred engagement to confirm fit and schedule.
      </p>

      <div className="space-y-4">
        {services.map((service) => (
          <section key={service.name} className="space-y-3 rounded-lg border border-slate-800 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-100">{service.name}</h2>
              <span className="text-sm font-medium text-amber-400">{service.price}</span>
            </div>
            <p className="text-xs uppercase tracking-wider text-slate-400">{service.window}</p>
            <p>{service.summary}</p>
            <p className="text-sm text-slate-400">{service.notes}</p>
            <p className="text-sm text-slate-400">Paid checkout is currently unavailable pending launch activation.</p>
          </section>
        ))}
      </div>

      <p className="text-sm text-slate-400">
        One-time purchases do not auto-renew. Full scope, cancellation, and warranty terms are in our{" "}
        <Link href="/terms" className="underline">Terms of Service</Link> and{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>.
      </p>
    </ProductPage>
  );
}
