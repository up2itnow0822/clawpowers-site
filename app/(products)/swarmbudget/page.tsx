import { Checkout, pageMetadata, ProductPage } from "../product";

const description = "Set budgets for parallel agent work and track estimated spend.";

export const metadata = pageMetadata("SwarmBudget", description, "/swarmbudget");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <ProductPage title="SwarmBudget" description={description}>
      <p>Use token and USD limits to control agent loops. USD estimates depend on configured model rates and token accounting.</p>
      <p><a className="text-cyan-300 underline underline-offset-4" href="https://github.com/up2itnow0822/a0-parallel-swarm-plugin">View the Agent Zero plugin source</a></p>
      <Checkout value={process.env.SWARMBUDGET_STRIPE_CHECKOUT_URL} />
    </ProductPage>
  );
}
