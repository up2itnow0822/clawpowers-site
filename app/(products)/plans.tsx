"use client";

import { useState } from "react";

const customerPortalUrl = "https://billing.stripe.com/p/login/cNi5kxaMF9x2f1fddj9k400";

const plans = {
  swarmbudget: [
    ["Pro FinOps", 29, "month", "https://buy.stripe.com/cNi5kxaMF9x2f1fddj9k400"],
    ["Pro FinOps", 290, "year", "https://buy.stripe.com/28E6oB7At5gM8CR4GN9k404"],
    ["Team Studio", 129, "month", "https://buy.stripe.com/4gM8wJf2V10w3ix0qx9k403"],
  ],
  guardian: [
    ["Pro CI Gate", 39, "month", "https://buy.stripe.com/bJe7sF8Ex10w7yNgpv9k402"],
    ["Pro CI Gate", 390, "year", "https://buy.stripe.com/6oU28l4oh10w3ixgpv9k401"],
    ["Team Registry Shield", 149, "month", "https://buy.stripe.com/8x24gt2g938E06l4GN9k406"],
  ],
} as const;

function PaidPlan({ name, amount, interval, checkoutUrl }: {
  name: string;
  amount: number;
  interval: string;
  checkoutUrl: string;
}) {
  const [consent, setConsent] = useState(false);
  return <section className="space-y-3 rounded-lg border border-slate-800 p-5">
    <h3 className="text-xl font-semibold">{name} · ${amount}/{interval}</h3>
    <p>{name} costs ${amount} per {interval}, plus applicable tax shown before payment. You will be charged today when you subscribe. Your subscription renews at ${amount} per {interval}, plus applicable tax, until canceled.</p>
    <p>Cancel online before renewal to avoid the next charge. When you confirm cancellation, paid access ends immediately and future renewals stop. We do not prorate or refund the current period except as required by law or to correct an improper charge. For billing questions or a refund request, contact <a href="mailto:euler-agenteconomy@agentmail.to">euler-agenteconomy@agentmail.to</a>.</p>
    <label className="flex gap-3">
      <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} />
      <span>I agree to recurring charges of ${amount} per {interval}, plus applicable tax, until I cancel. I can cancel online through Manage or cancel subscription.</span>
    </label>
    <p><a className="underline" href="/terms">Terms of Service</a> · <a className="underline" href="/privacy">Privacy Policy</a></p>
    <button
      type="button"
      disabled={!consent}
      onClick={() => window.location.assign(checkoutUrl)}
      className="rounded border border-slate-700 px-4 py-2 text-cyan-300 enabled:hover:border-cyan-300 disabled:cursor-not-allowed disabled:text-slate-400"
    >
      Subscribe · ${amount}/{interval}
    </button>
  </section>;
}

export function ProductPlans({ product, source }: { product: keyof typeof plans; source: string }) {
  return <div className="space-y-4">
    <h2 className="text-2xl font-semibold">Plans</h2>
    <section className="space-y-3 rounded-lg border border-slate-800 p-5">
      <h3 className="text-xl font-semibold">Free OSS (MIT) · $0/month</h3>
      <p>No subscription or payment card required.</p>
      <a className="text-cyan-300 underline" href={source}>View the source</a>
    </section>
    {plans[product].map(([name, amount, interval, checkoutUrl]) => (
      <PaidPlan key={`${name}-${interval}`} name={name} amount={amount} interval={interval} checkoutUrl={checkoutUrl} />
    ))}
    <p>
      <a className="text-cyan-300 underline" href={customerPortalUrl}>Manage or cancel subscription</a> in Stripe’s Customer Portal.
      Sign in with the email you used at checkout, then choose <strong>Cancel subscription</strong> and confirm to stop future renewals.
    </p>
  </div>;
}
