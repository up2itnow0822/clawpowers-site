import Link from "next/link";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/swarmbudget", label: "SwarmBudget" },
  { href: "/guardian", label: "ClawGuardian" },
  { href: "/services", label: "Services" },
  { href: "/coming-soon", label: "Coming Soon" },
] as const;

export function SiteHeader() {
  return (
    <header className="aae-header justify-between flex-wrap gap-y-3">
      <a className="skip-link" href="#rebuild">
        Skip to content
      </a>
      <Link href="/" className="aae-wordmark">
        <img src="/brand/app-icon.png" alt="" width={28} height={33} />
        <span>AI Agent Economy LLC</span>
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] tracking-[0.18em] uppercase text-[#a3a3a3]">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-[#ff8a00] transition-colors">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="aae-footer">
      <span>© 2026 AI Agent Economy LLC</span>
      <span>ai-agent-economy.com</span>
      <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <Link href="/products">Products</Link>
        <Link href="/swarmbudget">SwarmBudget</Link>
        <Link href="/guardian">ClawGuardian</Link>
        <Link href="/services">Services</Link>
        <Link href="/coming-soon">Coming Soon</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
