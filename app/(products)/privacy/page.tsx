import { pageMetadata, ProductPage } from "../product";

const description = "Data use on the ClawPowers product pages.";

export const metadata = pageMetadata("Privacy | ClawPowers", description, "/privacy");

export default function Page() {
  return (
    <ProductPage title="Privacy" description={description}>
      <p>These pages do not ask for an account, payment card details, or files to scan. This site uses Vercel Web Analytics and Speed Insights to measure visits and page performance.</p>
      <p>If you follow a checkout link, Stripe handles payment details under its <a className="text-cyan-300 underline" href="https://stripe.com/privacy">privacy policy</a>.</p>
    </ProductPage>
  );
}
