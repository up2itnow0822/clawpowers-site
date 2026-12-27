"use client";

import { useState } from "react";

const plans = {
  swarmbudget: [
    ["Pro FinOps", 29, "month"], ["Pro FinOps", 290, "year"], ["Team Studio", 129, "month"],
  ],
  guardian: [
    ["Pro CI Gate", 39, "month"], ["Pro CI Gate", 390, "year"], ["Team Registry Shield", 149, "month"],
  ],
} as const;

function PaidPlan({ name, amount, interval }: { name: string; amount: number; interval: string }) {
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
    <button type="button" disabled className="rounded border border-slate-700 px-4 py-2 text-slate-400">Subscribe · ${amount}/{interval}</button>
    <p role="status">Paid checkout is currently unavailable.</p>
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
    {plans[product].map(([name, amount, interval]) => <PaidPlan key={`${name}-${interval}`} name={name} amount={amount} interval={interval} />)}
    <p>After launch, <strong>Manage or cancel subscription</strong> in your account or billing email will open Stripe’s authenticated Customer Portal. Choose <strong>Cancel subscription now</strong> and confirm. Paid access ends and future renewals stop.</p>
  </div>;
}
