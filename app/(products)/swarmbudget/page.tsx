import { ProductPlans } from "../plans";
import { pageMetadata, ProductPage } from "../product";

const description = "Check the estimated cost of subordinate model calls before they run in Agent Zero.";

export const metadata = pageMetadata("SwarmBudget", description, "/swarmbudget");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <ProductPage title="SwarmBudget" description={description}>
      <p>
        Set token limits for tasks and runs. SwarmBudget reserves estimated USD before supported model calls and
        tracks those reservations by task during the run. Estimates depend on configured model rates and token
        accounting.
      </p>
      <p>The standalone JSONL checker evaluates proposed requests and reports the total reserved tokens and estimated USD.</p>
      <ProductPlans product="swarmbudget" source="https://github.com/up2itnow0822/a0-parallel-swarm-plugin" />
    </ProductPage>
  );
}
