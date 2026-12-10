import { Checkout, pageMetadata, ProductPage } from "../product";

const description = "Review agent skills and plugin files for security findings before installation.";

export const metadata = pageMetadata("ClawGuardian", description, "/guardian");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <ProductPage title="ClawGuardian" description={description}>
      <p>Scan source and skill instructions locally, then review findings in the terminal or export a SARIF report for GitHub code scanning.</p>
      <p><a className="text-cyan-300 underline underline-offset-4" href="https://github.com/up2itnow0822/clawpowers-guardian">View the scanner source</a></p>
      <Checkout value={process.env.GUARDIAN_STRIPE_CHECKOUT_URL} />
    </ProductPage>
  );
}
