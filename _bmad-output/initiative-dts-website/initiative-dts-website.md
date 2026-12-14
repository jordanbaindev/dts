---
tracker_id: ""
type: initiative
title: "D.T.S Media Website"
okrs: ["OKR-1", "OKR-2", "OKR-3", "OKR-4", "OKR-5", "OKR-6"]
sources:
  - docs/business info/
  - docs/brand assets/
companions:
  - website/DESIGN.md
  - website/EXPERIENCE.md
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
risk: medium
---

# D.T.S Media Website

## Description

D.T.S Media — a Trinidad & Tobago video production and content creation studio run by Joshua and Tristan — ships a six-page static marketing and booking brochure website that converts three audiences (brands buying monthly retainers, couples booking weddings, artists booking music videos) into WhatsApp conversations. v1 launches on an `amplifyapp.com` subdomain within a 7-day sprint window; a small set of post-launch cutovers (custom domain, real reels, real founder photo, optional analytics) follow when their inputs land. Visual system and page-by-page UX are final in [`website/DESIGN.md`](../../website/DESIGN.md) and [`website/EXPERIENCE.md`](../../website/EXPERIENCE.md); stack, hosting, and integrations are set by the [solution-design RFC](solution-design-dts-website/solution-design-dts-website.md).

## Outcome

Three audiences visiting the live site reach a WhatsApp conversation with D.T.S Media in two taps or fewer, from a brochure that costs under $5/month to host and clears Core Web Vitals targets on a mid-range Android on 4G in Port of Spain.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Children |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Largest Contentful Paint on mid-range Android/4G in Port of Spain | No site live | ≤ 3.5 s | ≤ 2.5 s | ≤ 2.0 s | WebPageTest sample, quarterly in v1 | epic-v1-launch, epic-cutover-real-reels |
| OKR-2 | Total JavaScript on first page, compressed, pre-interaction | — | ≤ 150 kB | ≤ 90 kB | ≤ 60 kB | Build output + Lighthouse | epic-v1-launch |
| OKR-3 | Monthly hosting cost at ≤ 10k visitors/mo (year 1) | $0 (no site) | ≤ $25 USD | ≤ $5 USD | ≤ $2 USD | AWS billing console | epic-v1-launch, epic-cutover-custom-domain |
| OKR-4 | Time from `git push` to live on production | — | ≤ 10 min | ≤ 5 min | ≤ 3 min | Amplify build log timestamps | epic-v1-launch |
| OKR-5 | WhatsApp CTA reachable from any page in taps | — | ≤ 2 taps | ≤ 2 taps | 1 tap | Manual audit on mobile + desktop | epic-v1-launch |
| OKR-6 | v1 shipped on `amplifyapp.com` within calendar days of RFC sign-off | — | ≤ 7 days | ≤ 7 days | ≤ 7 days | Launch timestamp vs sign-off | epic-v1-launch |

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| CAP-1 | v1 brochure site live on `amplifyapp.com` within 7 days: six pages + 404, global shell + sticky WhatsApp, Instagram embed with fallback, SEO/OG, Amplify hosting with headers | epic-v1-launch | OKR-1, OKR-2, OKR-3, OKR-4, OKR-5, OKR-6 |
| CAP-2 | Custom production domain live with ACM TLS, primary switched from `amplifyapp.com` | epic-cutover-custom-domain | OKR-3 |
| CAP-3 | Real transcoded hero reels replace placeholders on Home, Weddings, Music Videos | epic-cutover-real-reels | OKR-1 |
| CAP-4 | Real founder photo replaces placeholder lockup | epic-cutover-founder-photo | — |
| CAP-5 | Analytics added in v1.1 if a measurement need surfaces (conditional on OQ-1 reopening) | epic-v11-analytics | OKR-1 |

## Invariants

- **INV-1 — Zero backend secrets:** the deployed site shall not hold API keys, tokens, or credentials at runtime.
- **INV-2 — WhatsApp always reachable:** every page at every viewport shall present a CTA to `wa.me/18683788364` that is visible or one tap away.
- **INV-3 — Brand tokens have one source of truth:** component styles shall reference semantic tokens that map 1:1 to `DESIGN.md` — no hex literals outside the Tailwind `@theme` block.
- **INV-4 — Visual guardrails:** the site shall not use `#FFFFFF`, synthesized italics, audio-on autoplay, or a palette-recolored WhatsApp button.
- **INV-5 — Reduced-motion honored:** IF the user agent reports `prefers-reduced-motion: reduce`, THEN the site shall suppress autoplay reels, hover lifts, and scroll bounces, leaving the poster image visible.

## Done when

- v1 is publicly reachable on an `amplifyapp.com` subdomain within 7 calendar days of RFC sign-off (OKR-6).
- Every page honors INV-1 through INV-5 as checked against `DESIGN.md` and `EXPERIENCE.md`.
- LCP on a mid-range Android on 4G in Port of Spain clears OKR-1 Passable (≤ 3.5 s) on every page at launch.
- Monthly hosting bill at expected traffic clears OKR-3 Good (≤ $5 USD) for at least one full month after launch.
- A WhatsApp CTA is reachable in ≤ 2 taps from every page at every viewport (OKR-5), confirmed by manual audit before public launch.
- Each queued cutover (CAP-2, CAP-3, CAP-4) has landed when its input arrived, without rebuilding the site.

## Boundaries

- Non-goal: forms, accounts, server-side booking, CMS backend, payments, admin UI.
- Non-goal: blog or journal (may slot under `/journal/[slug]` later as a separate engagement).
- Non-goal: WCAG AA certification — we hold a baseline per [`EXPERIENCE.md#accessibility-posture`](../../website/EXPERIENCE.md#accessibility-posture), not a signed audit.
- Non-goal: cookie banner or detailed privacy page — the site sets no cookies and collects no personal data; a single line in the footer covers obligation.
- Non-goal: analytics in v1 (CAP-5 is conditional on OQ-1 reopening; otherwise the capability stays dormant).
- Touch point: WhatsApp (`wa.me/18683788364`) — all CTAs deep-link to it; owner: epic-v1-launch.
- Touch point: Elfsight Instagram Feed Lite — runtime third-party on Home only, with static fallback; owner: epic-v1-launch.
- Touch point: Google Fonts (Archivo Black, Inter) — build-time download, self-hosted woff2; owner: epic-v1-launch.
- Touch point: AWS Amplify Hosting + CloudFront + ACM — host and TLS; owner: epic-v1-launch (hosting), epic-cutover-custom-domain (ACM for custom domain).

## References

- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md
- brand — docs/brand assets/
- business — docs/business info/
- nuxt — https://nuxt.com/docs/4.x/getting-started/installation
- nuxt — https://nuxt.com/docs/4.x/guide/concepts/rendering
- tailwind — https://tailwindcss.com/docs/installation
- amplify — https://nitro.build/deploy/providers/aws-amplify

## Notes

- Decision (2026-12-14): v1 launches on `amplifyapp.com` within 7 days (2026-12-15 → 2026-12-21); custom domain is Cutover 1 (CAP-2). Source: solution-design OKR-6 + Rollout.
- Decision (2026-12-14): Stack is Nuxt 4 + Vue + Tailwind v4 via `@tailwindcss/vite`, SSG via `nuxt generate`, hosted on AWS Amplify + CloudFront. Source: solution-design Proposed solution.
- Decision (2026-12-14): Four post-launch cutovers are modeled as sibling epics under this initiative (CAP-2 custom domain, CAP-3 real reels, CAP-4 real founder photo, CAP-5 optional analytics).
- Decision (2026-12-14): No analytics in v1 (OQ-1 resolved); CAP-5 stays dormant unless a concrete measurement need surfaces. Source: solution-design Open questions, Resolved.
- Open question: OQ-2 Production custom domain (`dtsmedia.com` / `downtoshoot.co.tt` / `dts.media` / other) — owner Joshua/Tristan; needed by Cutover 1 (any time post-launch).
- Open question: OQ-3 Fallback Open-Graph image (one 1200×630 for v1) — owner Sally/Joshua; needed Day 5 of v1 sprint.
- Open question: OQ-5 Flagship badge wording (`FLAGSHIP` vs `MOST BOOKED`) on Weddings Premium card — owner Joshua/Tristan; needed Day 3 of v1 sprint.
- Open question: OQ-6 Confirm Elfsight Feed Lite as v1 IG provider — owner Joshua/Tristan; needed Day 6 of v1 sprint; default proceed with Elfsight.
- Open question: OQ-8 Preview environment policy (which branches get Amplify previews) — owner Winston + devs; needed Day 1 of v1 sprint; default auto-preview on all non-`main`.
- Open question: OQ-9 Reebok / Monster / BK logo usage rights for proof bar — owner Joshua/Tristan; needed at Cutover (any time); fallback text line already specced.
- Open question: OQ-10 Soft-launch viewer list (3–5 trusted people for Day 6 mobile/copy feedback) — owner Joshua/Tristan; needed Day 5 of v1 sprint.
- Open question: OQ-11 GitHub repo location (org/account Amplify watches on Day 1) — owner Joshua/Tristan + Winston; needed Day 1 of v1 sprint.
- Assumption: Target OKR-1 LCP thresholds are the standard Core Web Vitals bands; confirm if a different target applies. Source: solution-design OKR-1 note.
- Assumption: Amplify free-tier offers 1,000 build-min/month and 15 GB free data transfer in year 1; verify at setup. Source: solution-design Cost.
- Assumption: Elfsight Feed Lite free tier remains available; verify at signup. Source: solution-design.
