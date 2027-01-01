import { ProductPlans } from "../plans";
import { pageMetadata, ProductPage } from "../product";

const description = "Review agent skills and plugin files for security findings before installation.";

export const metadata = pageMetadata("ClawGuardian", description, "/guardian");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <ProductPage title="ClawGuardian" description={description}>
      <p>Scan source and skill instructions locally, then review findings in the terminal or export a SARIF report for GitHub code scanning.</p>
      <p>
        A Passed Static Scan result applies to the scanned revision and ruleset. Review the findings before installation.
        Runtime safety requires separate testing.
      </p>
      <ProductPlans product="guardian" source="https://github.com/up2itnow0822/clawpowers-guardian" />
    </ProductPage>
  );
}
