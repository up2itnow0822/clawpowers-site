import type { Metadata } from "next";
import type { ReactNode } from "react";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, "https://ai-agent-economy.com");

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "AI Agent Economy LLC", type: "website" },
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
