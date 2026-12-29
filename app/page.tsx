import Link from "next/link";
import { Hero } from "./components/Hero";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

const liveChips = ["Agent-native", "Protocol-first", "Local tools", "Future-proof"] as const;

export default function HomePage() {
  return (
    <div className="aae-root">
      <SiteHeader />
      <Hero />
      <main id="rebuild" className="aae-live">
        <p className="aae-tagline-live">Software for building and operating AI agents.</p>
        <p className="aae-status">
          <span className="aae-pulse" aria-hidden="true" />
          We&apos;re rebuilding this site. More coming soon.
        </p>
        <ul className="aae-chips">
          {liveChips.map((label) => (
            <li key={label}>
              <b>/</b>
              {label}
            </li>
          ))}
        </ul>

        <section
          aria-label="Products and roadmap"
          className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-6 text-left sm:grid-cols-2"
        >
          <div className="border border-[#2a2a2a] bg-white/[0.02] p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#ff8a00]">Available now · Non-custodial</p>
            <h2 className="mt-2 text-xl tracking-[0.06em] text-[#f4f4f4]">Products &amp; Services</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#a3a3a3]">
              Open-source tools at $0 plus staged paid beta plans and scoped setup/audit engagements. Paid checkout
              remains disabled pending launch activation.
            </p>
            <ul className="mt-4 space-y-2 text-xs tracking-[0.1em] uppercase">
              <li>
                <Link href="/swarmbudget" className="text-[#f4f4f4] underline decoration-[#ff8a00]/60 underline-offset-4 hover:text-[#ff8a00]">
                  SwarmBudget — Cost Guardrails
                </Link>
              </li>
              <li>
                <Link href="/guardian" className="text-[#f4f4f4] underline decoration-[#ff8a00]/60 underline-offset-4 hover:text-[#ff8a00]">
                  ClawGuardian — Static Skill Scanner
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#f4f4f4] underline decoration-[#ff8a00]/60 underline-offset-4 hover:text-[#ff8a00]">
                  Services — $299 / $399 / $649
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[#ff8a00] hover:underline">
                  View full catalog →
                </Link>
              </li>
            </ul>
          </div>

          <div className="border border-[#2a2a2a] bg-white/[0.02] p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#ff8a00]">Active R&amp;D · No orders yet</p>
            <h2 className="mt-2 text-xl tracking-[0.06em] text-[#f4f4f4]">Coming Soon</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#a3a3a3]">
              Next-wave tools in local evaluation, private preparation, or active development — built to pass
              independent verification before release.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-[#d4d4d4]">
              <li>MapMe Pro — Local-first Markdown agent memory</li>
              <li>Hive Mind — Federated memory &amp; decision checks</li>
              <li>AOS — Rust microkernel &amp; agent operating system</li>
              <li>Know Your Agent (KYA) — Agent ID &amp; policies</li>
              <li>declog &amp; Lean Code Assessor</li>
            </ul>
            <p className="mt-4 text-xs tracking-[0.1em] uppercase">
              <Link href="/coming-soon" className="text-[#ff8a00] hover:underline">
                Explore roadmap &amp; early access →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
