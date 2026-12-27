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
      </main>
      <SiteFooter />
    </div>
  );
}
