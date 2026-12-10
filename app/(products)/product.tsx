import type { Metadata } from "next";
import type { ReactNode } from "react";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, "https://clawpowers.ai");

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "ClawPowers", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export function ProductPage({ title, description, children }: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <>
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">{title}</h1>
      <p className="mt-5 max-w-xl text-xl text-slate-300">{description}</p>
      <div className="mt-10 space-y-5 text-slate-300">{children}</div>
    </>
  );
}

export function Checkout({ value }: { value: string | undefined }) {
  let checkout: URL | undefined;
  try {
    const url = new URL(value ?? "");
    if (url.origin === "https://buy.stripe.com" && !url.username && !url.password &&
        /^\/[A-Za-z0-9_]+\/?$/.test(url.pathname)) {
      checkout = url;
    }
  } catch {
    // Missing and malformed values leave checkout unavailable.
  }

  return checkout ? (
    <a className="inline-flex rounded-md bg-cyan-300 px-5 py-3 font-semibold text-slate-950" href={checkout.href}>
      View pricing on Stripe
    </a>
  ) : <p className="text-sm text-slate-400">Checkout is currently unavailable.</p>;
}
