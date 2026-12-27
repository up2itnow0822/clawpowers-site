import { ProductPlans } from "../plans";
import { pageMetadata, ProductPage } from "../product";

const description = "Set budgets for parallel agent work and track estimated spend.";

export const metadata = pageMetadata("SwarmBudget", description, "/swarmbudget");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <ProductPage title="SwarmBudget" description={description}>
      <p>Use token and USD limits to control agent loops. USD estimates depend on configured model rates and token accounting.</p>
      <ProductPlans product="swarmbudget" source="https://github.com/up2itnow0822/a0-parallel-swarm-plugin" />
    </ProductPage>
  );
}
