import { LegalPage } from "../legal";
import { resolveLegalConfig } from "../legal-config.mjs";
import { pageMetadata } from "../product";

export const metadata = pageMetadata("Privacy Policy | AI Agent Economy LLC", "Privacy Policy for AI Agent Economy LLC services on ai-agent-economy.com and clawpowers.ai.", "/privacy");
export const dynamic = "force-dynamic";

export default function Page() {
  const postClosure = resolveLegalConfig("LEGAL_POST_CLOSURE_RETENTION") || "a period pending confirmation before launch";
  const supportPeriod = resolveLegalConfig("LEGAL_SUPPORT_RETENTION") || "a period pending confirmation before launch";
  const hostPeriod = resolveLegalConfig("LEGAL_HOST_RETENTION") || "a period pending confirmation before launch";
  return <LegalPage title="Privacy Policy">
    <p>AI Agent Economy LLC operates SwarmBudget, ClawGuardian, and related software services on ai-agent-economy.com and clawpowers.ai.</p>
    <h2>What we collect and why</h2>
    <p>For subscriptions, licensing, and scoped services, we receive your email address, subscription or order status, and minimal license and API metadata needed to verify access, operate the service, protect against abuse, and respond to support requests. We receive information you choose to send us when you contact support or request early access updates. Stripe handles card and billing details during checkout and in its billing portal. We do not collect full payment card numbers. Our hosting and edge-security providers process connection and request data to deliver and protect the site.</p>
    <p>The open-source command-line tools run locally. By default, neither CLI uploads your source code or prompts to AI Agent Economy LLC. If you configure SwarmBudget or its host to call a model provider, the provider receives the inputs required for that call under its own terms. If you enable GitHub code scanning uploads, GitHub receives the SARIF report you choose to submit. Review reports before sharing them.</p>
    <h2>Who receives information</h2>
    <p>Stripe processes checkout and billing. Vercel hosts this site and processes connection and request data. Cloudflare provides DNS and edge-security proxying for site traffic. We disclose information to providers for the purposes described above and when required by law. We do not sell personal information or share it for cross-context behavioral advertising. We do not use personal information for targeted advertising or profiling that produces legal or similarly significant effects.</p>
    <h2>Retention</h2>
    <p>We keep subscription and license information while your account is active and for {postClosure}. We retain support records for {supportPeriod} and hosting or analytics records for {hostPeriod}. We may retain specific records longer where required for tax, accounting, fraud prevention, security, or dispute resolution. We restrict retained records to those purposes and delete or de-identify them when no longer needed.</p>
    <h2>Your privacy choices and rights</h2>
    <p>Depending on your state and applicable law, you may request access to and a portable copy of your information, correction, deletion, and details about categories collected, sources, uses and disclosures. Write to euler-agenteconomy@agentmail.to with “Privacy request” and the email associated with your account. We verify your identity using information proportionate to the request and ask an authorized agent for proof of authority where required or allowed. We respond within applicable deadlines and explain any lawful exception. If we deny a request, reply with “Privacy appeal” for reconsideration. Where applicable, our appeal response explains how to contact your state attorney general or regulator. We do not discriminate against you for exercising privacy rights.</p>
  </LegalPage>;
}
