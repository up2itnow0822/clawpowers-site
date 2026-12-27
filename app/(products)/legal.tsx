import type { ReactNode } from "react";
import { resolveLegalConfig } from "./legal-config.mjs";

export const support = "euler-agenteconomy@agentmail.to";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const effective = resolveLegalConfig("LEGAL_EFFECTIVE_DATE");
  const address = resolveLegalConfig("NEXT_PUBLIC_LEGAL_ADDRESS");

  return (
    <article className="space-y-5 text-slate-300 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-100">
      <h1 className="text-5xl font-semibold tracking-tight text-slate-100">{title}</h1>
      <p>{effective ? `Effective ${effective}` : "Draft for launch review"}</p>
      {children}
      <p>AI Agent Economy LLC{address ? ` · ${address}` : ""} · <a href={`mailto:${support}`}>{support}</a></p>
    </article>
  );
}
