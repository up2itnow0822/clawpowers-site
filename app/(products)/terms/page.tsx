import { pageMetadata, ProductPage } from "../product";

const description = "Terms for the ClawPowers product pages.";

export const metadata = pageMetadata("Terms | ClawPowers", description, "/terms");

export default function Page() {
  return (
    <ProductPage title="Terms" description={description}>
      <p>AI Agent Economy LLC operates these pages. Each linked repository contains the license governing use of its software.</p>
      <p>Review security findings before relying on scanned files. Check provider invoices for actual model charges.</p>
      <p>If checkout is available, review the price, billing interval, and purchase terms shown before paying.</p>
    </ProductPage>
  );
}
