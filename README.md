# AI Agent Economy LLC

Product site for AI Agent Economy LLC.

## Routes

- `/` — AI Agent Economy home
- `/swarmbudget` and `/guardian` — product plans
- `/privacy` and `/terms` — launch policy drafts

## Brand

- Concrete gray `#8A8A8A`
- Iron black `#0B0B0B`
- Neon amber `#FF8A00`
- Ember gradient `#FF8A00` → `#FF3D00`
- Display: Space Grotesk, extended tracking, all caps
- Secondary: JetBrains Mono
- Mark: angular AE monogram, stone + molten amber

## Run

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm test
npm run build
```

`npm test` checks archived ClawPowers release pins and the new AI Agent Economy lockup, live copy, fonts, and favicon.

## Launch configuration

The old ClawPowers content is preserved under `archived-source/`, outside the
App Router. The site does not load Vercel Analytics or Speed Insights.

Production builds require `NEXT_PUBLIC_LEGAL_ADDRESS`, `LEGAL_EFFECTIVE_DATE`,
`LEGAL_POST_CLOSURE_RETENTION`, `LEGAL_SUPPORT_RETENTION`, and
`LEGAL_HOST_RETENTION`. Set `CLAWPOWERS_LAUNCH_BUILD=1` to check the same
configuration in a pre-production build.

Paid checkout remains disabled. Before enabling it, verify the six paid
Stripe test-mode product/price links, payment authorization and consent
records, recurring billing, authenticated portal cancellation, and access
revocation. Obtain approval of the final privacy and terms text.
