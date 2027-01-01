import { LegalPage } from "../legal";
import { pageMetadata } from "../product";

export const metadata = pageMetadata("Terms of Service | AI Agent Economy LLC", "Terms of Service for AI Agent Economy LLC services on ai-agent-economy.com and clawpowers.ai.", "/terms");
export const dynamic = "force-dynamic";

export default function Page() {
  return <LegalPage title="Terms of Service">
    <h2>Who we are</h2>
    <p>AI Agent Economy LLC operates the SwarmBudget, ClawGuardian, and related software services offered on ai-agent-economy.com and clawpowers.ai. These terms apply to our website, paid subscriptions, and fixed-scope services. By using those services, you agree to these terms. If you act for an organization, you represent that you can accept these terms for it.</p>
    <h2>What the software does</h2>
    <ul className="list-disc space-y-2 pl-6"><li><strong>SwarmBudget</strong> provides best-effort local and API circuit breakers for configured workloads. Token counts, rates and cost estimates can differ from provider billing. You remain responsible for charges from your API and infrastructure providers. Review provider invoices and configure provider-side limits where available.</li><li><strong>ClawGuardian</strong> checks files and instructions in scope using static rules, including syntax-tree analysis where supported. A result applies to the scanner version, rules and files identified in the report. A static scan cannot guarantee detection of all malware, zero-days or runtime compromise. Review findings and the underlying files before relying on them.</li><li>Both products provide non-custodial software. We do not hold or escrow customer funds or transmit money for users. SwarmBudget and ClawGuardian provide no investment, trading, financial, legal or tax advice.</li></ul>
    <h2>Subscriptions and cancellation</h2>
    <p>The checkout page shows the plan, price, billing interval, taxes where applicable, and terms before you authorize a charge. Paid subscriptions renew at the stated interval until canceled. Cancel online through <strong>Manage or cancel subscription</strong> in your account or billing email. Immediate cancellation stops renewal and ends paid access when confirmed. Except where law requires a refund or our checkout disclosure expressly provides one, cancellation does not refund the current billing period. Contact euler-agenteconomy@agentmail.to about duplicate or unauthorized charges, billing errors, or rights under applicable law.</p>
    <h2>Fixed-scope services</h2>
    <p>One-time engagements (Hard-Cap Setup, Security Audit, and the Agent Lockdown Bundle) are non-custodial technical services governed by written scope confirmed via email prior to kickoff. Delivery windows begin after written scope confirmation and receipt of any required repository or configuration access. You may cancel for a full refund before work begins. Once scoped work begins, completed review or implementation work is non-refundable except where required by law or to correct an improper charge. Services do not guarantee zero runtime defects, zero security incidents, or specific provider bill savings. Services provide no financial, legal, or tax advice.</p>
    <h2>Acceptable use</h2>
    <p>Use the services only on files, accounts and systems you own or have permission to use or scan. Do not infringe rights, distribute malicious code, disrupt the service, share credentials without permission, or use the service unlawfully. We may restrict access for abuse or a material violation, with notice when reasonably practicable.</p>
    <h2>Software licenses and ownership</h2>
    <p>The MIT license applies to components distributed with that license. These terms do not limit rights granted by an applicable open-source license. We retain rights in our hosted services, paid features and branding. You retain rights in your files and content.</p>
    <h2>Warranties and liability</h2>
    <p>To the extent permitted by law, the services are provided as available and as is, without implied warranties of merchantability, fitness for a particular purpose, or noninfringement. To the extent permitted by law, neither party is liable for indirect or consequential damages arising from use of the services, and our aggregate liability arising from the services is limited to the greater of US$100 or fees you paid us for the affected service in the 12 months before the event giving rise to the claim. These limits do not restrict liability or consumer rights that law does not allow the parties to limit.</p>
    <h2>Governing law and changes</h2>
    <p>Texas law governs these terms, subject to mandatory protections available where you live. We will give notice of material changes before they apply and obtain consent when required by law.</p>
  </LegalPage>;
}
