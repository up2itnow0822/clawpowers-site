# AGENTS.md

This is the AI Agent Economy LLC marketing site on Next.js 16 (App Router) + Tailwind v4. Keep that stack. Do not replace the framework, build, or CI toolchain.

## Current product surface

- Public home (`app/page.tsx`) is the AI Agent Economy LLC site, not ClawPowers.
- Below the hero, `/` renders the holding section in order: tagline (`Software for building and operating AI agents.`), rebuild status with amber pulse, and the four non-payment chips (`/Agent-native`, `/Protocol-first`, `/Local tools`, `/Future-proof`). Legacy payment/custody banner assets and `Borderless finance` copy were intentionally removed from public launch surfaces to enforce `HOLD_PAYMENTS` isolation. Do not add invented marketing sections on `/`.
- Standalone Wave-1 public product and policy pages live under `app/(products)/`: `/swarmbudget`, `/guardian`, `/privacy`, and `/terms` (with paid checkout disabled until Stripe Payment Links are wired, and public legal copy validated fail-closed by `scripts/check-launch-config.mjs` via `app/(products)/legal-config.mjs` with environment-variable overrides). Do not add unrelated extra public pages.
- Brand assets live in `public/brand/` (app icon, hero banner PNG + WebP). Tab icons are `app/icon.png` / `public/favicon.png`.
- Additional catalog, services, and active R&D pages live under `app/(products)/`: `/products`, `/services`, and `/coming-soon` (non-custodial only; zero `Anvil` external promotion and zero `HOLD_PAYMENTS` references; paid checkout remains disabled until launch activation).

## Hero contract

`app/components/Hero.tsx` is cinematic and must stay light on CPU:

- SVG AE monogram stroke draw, then forge glow, with the photographic icon fading in (`app/components/AeMonogram.tsx`)
- Sparse ember particles on canvas (`app/components/EmberField.tsx`), paused offscreen / when hidden
- Mouse + scroll parallax via CSS variables (no per-frame React state)
- Soft tower-light flicker over the city layer
- Staggered headline rise + mono tagline type-in
- Amber primary CTA (`#rebuild`) and ghost secondary CTA (`https://www.ai-agent-economy.com`)
- `prefers-reduced-motion` yields a static glowing frame (no particles, no parallax, no typewriter)

On small screens the mark stacks above the type and the left/right rail copy is hidden.

## Archive / rollback

Do not delete ClawPowers source content. To keep legacy payment/x402 materials out of public launch routes (`HOLD_PAYMENTS` isolation), the archive was moved outside the Next.js App Router to:

- `archived-source/clawpowers/` — preserved pages, original `SiteShell`, and demo assets (excluded from TypeScript/public routing)

`scripts/check-release-surfaces.mjs` still pins OpenClaw `2026.5.7` against the preserved files under `archived-source/clawpowers/`.

## Commands

- `npm run dev` — local site
- `npm run lint` — `tsc --noEmit`
- `npm test` — archive release-surface check + AAE lockup check
- `npm run build` — Next.js production build (runs `scripts/check-launch-config.mjs` prebuild gate; this is what CI runs)

There is no ESLint config in this repo. Typecheck is the lint gate. Do not add a new test runner unless asked.

## Out of scope unless explicitly requested

- Merging PRs or marking them ready
- Pushing to `main`
- Deploying or changing Vercel project settings
- Re-exposing archived payment/x402 ClawPowers routes publicly under `app/`
