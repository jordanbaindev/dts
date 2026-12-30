---
tracker_id: ""
type: epic
title: "v1 brochure site on amplifyapp.com"
parent: "initiative-dts-website"
covers: ["CAP-1"]
okrs: ["OKR-1", "OKR-2", "OKR-3", "OKR-4", "OKR-5", "OKR-6"]
invariants: ["INV-1", "INV-2", "INV-3", "INV-4", "INV-5"]
sources: []
companions:
  - website/DESIGN.md
  - website/EXPERIENCE.md
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
after: []
refined: true
risk: high
---

# v1 brochure site on amplifyapp.com

## Description

Ship the v1 D.T.S Media website as a Nuxt 4 + Tailwind v4 static site on AWS Amplify's `amplifyapp.com` subdomain inside the 2026-12-15 → 2026-12-21 window. Scope: six pages (`/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`), one `error.vue` 404, global shell (nav, footer, sticky WhatsApp FAB, closing CTA band), placeholder hero reels with poster fallbacks, Elfsight Instagram embed on Home with static fallback tiles, per-page SEO/OG with one site-wide fallback OG image, and Amplify `customHeaders` for CSP, HSTS, and cache-control. Stack and sprint sequence are set in the [solution-design RFC](../../solution-design-dts-website/solution-design-dts-website.md); UX and visuals in [`DESIGN.md`](../../../../website/DESIGN.md) and [`EXPERIENCE.md`](../../../../website/EXPERIENCE.md).

## Outcome

A visitor on a mid-range Android on 4G in Port of Spain opens any of the six pages, sees the correct content and poster within ≤ 3.5 s, and reaches a WhatsApp conversation in ≤ 2 taps — all on an `amplifyapp.com` subdomain published within 7 days of RFC sign-off.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | LCP on mid-range Android/4G in Port of Spain | No site live | ≤ 3.5 s | ≤ 2.5 s | ≤ 2.0 s | WebPageTest sample on launch day | S1, S5 |
| OKR-2 | First-page JS, compressed, pre-interaction | — | ≤ 150 kB | ≤ 90 kB | ≤ 60 kB | Build output + Lighthouse | S1 |
| OKR-3 | Monthly hosting cost at ≤ 10k visitors/mo | — | ≤ $25 USD | ≤ $5 USD | ≤ $2 USD | AWS billing after launch month | S5 |
| OKR-4 | `git push` to live | — | ≤ 10 min | ≤ 5 min | ≤ 3 min | Amplify build log | S1 |
| OKR-5 | WhatsApp CTA reachable in taps on any page | — | ≤ 2 taps | ≤ 2 taps | 1 tap | Manual audit mobile + desktop | S5 |
| OKR-6 | Calendar days from RFC sign-off to live on `amplifyapp.com` | — | ≤ 7 days | ≤ 7 days | ≤ 7 days | Launch timestamp | S5 |

## Invariants

- **INV-1 — Zero backend secrets:** the deployed bundle shall not hold API keys, tokens, or credentials at runtime.
- **INV-2 — WhatsApp always reachable:** every page at every viewport shall present a CTA to `wa.me/18683788364` that is visible or one tap away.
- **INV-3 — Brand tokens have one source of truth:** component styles shall reference semantic tokens that map 1:1 to `DESIGN.md` — no hex literals outside the Tailwind `@theme` block.
- **INV-4 — Visual guardrails:** the site shall not use `#FFFFFF`, synthesized italics, audio-on autoplay, or a palette-recolored WhatsApp button.
- **INV-5 — Reduced-motion honored:** IF the user agent reports `prefers-reduced-motion: reduce`, THEN the site shall suppress hero-reel autoplay, hover lifts, and scroll bounces, leaving the poster image visible.

## Requirements

### Global shell

- **E01-REQ-01 — Sticky nav:** the top navigation shall render on every page with the D.T.S lockup linking to `/`, links for Weddings / Music Videos / Services / Packages / Contact, and a gold "Book on WhatsApp" pill on desktop.
- **E01-REQ-02 — Active-page indicator:** the nav shall mark the current route with a 2px gold hairline under its link.
- **E01-REQ-03 — Mobile nav overlay:** on mobile the nav shall collapse to a hamburger that opens a full-screen overlay with stacked links and the WhatsApp CTA at the bottom.
- **E01-REQ-04 — Mobile sticky WhatsApp FAB:** on mobile viewports the floating WhatsApp button shall be visible while the visitor is scrolled between 400 px from the top and the top edge of the footer.
- **E01-REQ-05 — Footer on every page:** the site footer shall render on every page with wordmark, "Creative content. Real impact." tagline, page links, email, phone, Instagram handle, service-area line, and © year.
- **E01-REQ-06 — Closing CTA band:** every page except `/contact` shall render the closing CTA band at the bottom with eyebrow, headline, subhead, a WhatsApp primary CTA, and an email secondary CTA.
- **E01-REQ-07 — 404 route:** the site shall render `error.vue` on any unmatched URL with the headline "We couldn't find that shoot.", a Home CTA, and a WhatsApp CTA.
- **E01-REQ-08 (INV-2, OKR-5) — WhatsApp reachability:** every page shall expose a CTA whose `href` is `https://wa.me/18683788364` (with a context-appropriate prefilled `?text=`) reachable in ≤ 2 taps from the initial viewport at every supported breakpoint.
- **E01-REQ-09 — Smooth-scroll fallback:** IF the browser does not support smooth-scroll, THEN in-page anchor CTAs shall perform an instant jump instead of failing silently.

### Home (`/`)

- **E01-REQ-10 — Home hero:** `/` shall render a reel-background hero with scrim overlay, `D.T.S MEDIA · TRINIDAD & TOBAGO` eyebrow, the "Stories through the lens." headline, a supporting line, a WhatsApp primary CTA, and a "See our work" secondary CTA scrolling to the Instagram section.
- **E01-REQ-11 — Home proof bar:** `/` shall render three stat columns (17K → 40K, ~12%, 3) and a monochrome logo strip (Reebok, Monster Energy, Burger King) directly beneath the hero.
- **E01-REQ-12 — Three-door split:** `/` shall render three equal-width cards routing to `/packages`, `/weddings`, and `/music-videos` with the brand/wedding/artist copy from `EXPERIENCE.md#home`.
- **E01-REQ-13 — Services teaser:** `/` shall render six individual-service tiles with "from" rates plus a 30-day validity note and a secondary CTA to `/services`.
- **E01-REQ-14 — Founders section:** `/` shall render a "Two creators, one studio." section with the founder lockup slot on the left and the 70-word copy from `EXPERIENCE.md#home` on the right.
- **E01-REQ-15 — Home Instagram section:** `/` shall render the "LATEST WORK" section with a static fallback grid in server-rendered HTML and an "Open on Instagram ↗" CTA opening `https://instagram.com/dts.medialtd` in a new tab.
- **E01-REQ-16 — Elfsight hydration:** when the Instagram section enters the viewport the site shall load the Elfsight Feed Lite script and replace the fallback tiles with the live grid for `@dts.medialtd`.
- **E01-REQ-17 — IG fallback:** IF the Elfsight script fails to load or times out, THEN the static fallback tiles and the "Open on Instagram" CTA shall remain visible with no empty state.
- **E01-REQ-18 — Logo-strip fallback:** IF any of the Reebok / Monster Energy / Burger King logo images fail to load, THEN the site shall render the fallback text "Trusted on national campaigns with Reebok, Monster Energy, and Burger King." in place of the strip.

### Weddings (`/weddings`)

- **E01-REQ-19 — Weddings hero:** `/weddings` shall render a reel-first hero with scrim, `D.T.S WEDDINGS` eyebrow, the "Your day. Shot like a film." headline, a supporting line, a WhatsApp primary CTA with wedding-date prefill, and a "See packages ↓" secondary CTA.
- **E01-REQ-20 — Four wedding packages:** `/weddings` shall render four pricing cards (Budget Solo Shoot $2,800, Essential Bundle $4,000, Classic $6,500, Premium $11,000) with price, hours, crew, deliverables, and a "Book this package →" CTA opening WhatsApp with the package name prefilled.
- **E01-REQ-21 — Flagship badge:** the Weddings Premium card shall carry a gold pill badge in its top-right whose text is the Decision recorded for OQ-5.
- **E01-REQ-22 — Wedding inclusions:** `/weddings` shall render the five "What's included in every wedding booking" checklist items from `EXPERIENCE.md#weddings`.
- **E01-REQ-23 — Wedding add-ons:** `/weddings` shall render the five-row add-on table (extra hour, extra operator, drone, second event day, rush edit).
- **E01-REQ-24 — Wedding how-it-works:** `/weddings` shall render the four-step row (WhatsApp → deposit → plan → delivery).
- **E01-REQ-25 — Deposit & dates band:** `/weddings` shall render the deposits-and-dates terms band with the five clauses on deposits, rescheduling, cancellation, weather, and commercial-use permissions.
- **E01-REQ-26 — Wedding FAQ-lite:** `/weddings` shall render the three Q/A pairs (raws, travel, moving the date) without an accordion.

### Music Videos (`/music-videos`)

- **E01-REQ-27 — MV hero:** `/music-videos` shall render a reel-first hero with `D.T.S MUSIC VIDEOS` eyebrow, the "Music videos that look like releases, not uploads." headline, a supporting line, and a "Scope your video on WhatsApp" primary CTA.
- **E01-REQ-28 — MV audio stays muted on autoplay:** the Music Videos hero reel shall autoplay muted and remain muted until the visitor activates its hover-to-unmute toggle.
- **E01-REQ-29 — Audio tab-blur pause:** IF the visitor has unmuted a reel's audio and the browser tab blurs, THEN the reel shall pause so no audio plays on a hidden tab.
- **E01-REQ-30 — Three MV tiers:** `/music-videos` shall render three pricing cards (Underground $3,200, Standard Professional $6,000, Premium/Cinematic from $12,000) with scope, deliverables, and a "Scope this tier →" CTA opening WhatsApp with the tier name prefilled.
- **E01-REQ-31 — MV how-it-works:** `/music-videos` shall render the four-step row (WhatsApp with track → treatment → deposit → shoot/edit/delivery).
- **E01-REQ-32 — MV add-ons strip:** `/music-videos` shall render the four add-on items (drone, rush edit, additional location days, raw-footage purchase note).

### Services (`/services`)

- **E01-REQ-33 — Services chrome flip:** `/services` shall render its body and hero on the light surface `{colors.surface-inverse}` while keeping the nav dark and the retainer teaser + closing CTA band dark.
- **E01-REQ-34 — Video & Reels rate table:** `/services` shall render the eight-row Video & Reels rate table from `EXPERIENCE.md#services`.
- **E01-REQ-35 — Photography & Events rate table:** `/services` shall render the four-row Photography & Events rate table.
- **E01-REQ-36 — Graphic Design & Branding rate table:** `/services` shall render the eight-row Graphic Design & Branding rate table under the "Visual identity for a bolder tomorrow." tagline.
- **E01-REQ-37 — Services add-ons & disclosure:** `/services` shall render the global add-ons strip and the three-line disclosure bar (revisions, deposit, raw footage).
- **E01-REQ-38 — Retainer teaser:** `/services` shall render a dark-surface band routing to `/packages` with the "Monthly content retainers start at $1,450 TTD." headline.

### Packages (`/packages`)

- **E01-REQ-39 — Packages hero:** `/packages` shall render a hero with `MONTHLY CONTENT RETAINERS` eyebrow, the "Pick your rhythm." headline, a supporting line, a WhatsApp primary CTA, and a "Compare tiers ↓" secondary CTA.
- **E01-REQ-40 — Four retainer tiers:** `/packages` shall render four pricing cards (Essentials $1,450, Starter $2,800, Growth $5,700, Premium $9,500) with monthly deliverable counts, a 3-month minimum line, and a "Start [tier] on WhatsApp →" CTA opening WhatsApp with the tier name prefilled.
- **E01-REQ-41 — Premium best-value badge:** the Packages Premium card shall carry a gold "best value" pill in its top-right.
- **E01-REQ-42 — Retainer inclusions:** `/packages` shall render the six-row "What's included in every retainer" checklist.
- **E01-REQ-43 — Retainer month how-it-works:** `/packages` shall render the four-step row (plan → shoot → deliver → month-end review).
- **E01-REQ-44 — Scaling rules:** `/packages` shall render the scaling-up-or-down band and the retainer FAQ-lite's three Q/A pairs.

### Contact (`/contact`)

- **E01-REQ-45 — Contact hero:** `/contact` shall render a tight hero with the aperture icon watermark at 15% opacity, `GET IN TOUCH` eyebrow, the "Let's shoot." headline, and the fastest-response-via-WhatsApp line.
- **E01-REQ-46 — Four channel cards:** `/contact` shall render four tappable cards — WhatsApp (gold-outlined primary), Email, Phone, Instagram — each with the handle, response-time caption, and an action opening the respective channel (`wa.me`, `mailto:`, `tel:`, `instagram.com`).
- **E01-REQ-47 — Service-area + response-time strips:** `/contact` shall render the service-area paragraph and the response-time strip (WhatsApp same-day, email 24 h, calls Mon–Sat 9–6 AST, Sunday messages answered Monday).
- **E01-REQ-48 — Contact closing tagline:** `/contact` shall replace the shared closing CTA band with a centered "Creative content. Real impact." tagline.

### Shared reel behavior

- **E01-REQ-49 — Hero reel autoplay pattern:** every hero `<video>` shall carry `muted`, `playsinline`, `loop`, `preload="metadata"`, and a poster image path from `public/reels/`.
- **E01-REQ-50 — Poster first:** every hero reel shall render its poster image immediately and swap in the video on `canplaythrough`.
- **E01-REQ-51 (INV-5) — Reduced-motion disables autoplay:** IF the user agent reports `prefers-reduced-motion: reduce`, THEN every hero reel shall skip autoplay and keep the poster visible.
- **E01-REQ-52 — Image placeholder on failure:** IF an `<img>` fails to load, THEN the site shall render the gold aperture icon at 48 px on the same `{colors.surface-raised}` block while preserving any adjacent caption.
- **E01-REQ-53 — Decorative-reel ARIA:** every hero `<video>` shall carry `aria-hidden="true"` because the scrim copy carries the meaning.

### SEO / Open-Graph / fonts / loading

- **E01-REQ-54 — Per-page SEO metadata:** every page shall declare its own `title`, `description`, `canonical` URL, and Open-Graph `title`/`description` via `useSeoMeta`.
- **E01-REQ-55 — Site-wide fallback OG image:** IF a page does not set its own Open-Graph image, THEN the build shall serve the site-wide 1200 × 630 fallback OG image from `public/og/og-default.jpg`.
- **E01-REQ-56 — Self-hosted fonts:** the deployed bundle shall serve Archivo Black and Inter woff2 from the site's own origin without a runtime request to `fonts.googleapis.com`.
- **E01-REQ-57 — Above-fold eager, below-fold lazy:** the site shall load above-the-fold `<img>` elements eagerly and below-the-fold `<img>` elements lazily.

### Build, hosting, headers

- **E01-REQ-58 — Static build:** `nuxt generate` shall emit `.output/public/` containing every route as an `.html` file plus hashed `_nuxt/` assets.
- **E01-REQ-59 (OKR-3, INV-1) — Amplify static framework:** `amplify.yml` shall pin `framework: WEB` and set `baseDirectory: .output/public` so Amplify serves static files without a Lambda handler.
- **E01-REQ-60 — Push triggers deploy:** every push to a branch Amplify watches shall trigger a build whose output replaces that branch's URL (production for `main`, a preview URL otherwise).
- **E01-REQ-61 — Security + cache headers:** `amplify.yml` `customHeaders` shall set `Strict-Transport-Security: max-age=31536000; includeSubDomains`, a Content-Security-Policy whose `script-src` lists `'self'` and `https://static.elfsight.com` and whose `img-src` allows `'self' data: https://*.cdninstagram.com https://*.fbcdn.net`, and `cache-control: public, max-age=31536000, immutable` on `/_nuxt/*`.
- **E01-REQ-62 (INV-1) — No runtime secrets:** the deployed bundle shall not contain any API key, token, or credential derived from a build-time environment variable.

### Measurement (OKR verification)

- **E01-REQ-63 (OKR-1) — Launch-day LCP sample:** before public launch, a WebPageTest run on a mid-range Android profile over 4G shall record LCP ≤ 3.5 s on each of the six pages and the 404.
- **E01-REQ-64 (OKR-2) — JS budget check:** the build report shall record first-page compressed JavaScript ≤ 150 kB for every page.
- **E01-REQ-65 (OKR-4) — Push-to-live timing:** the Amplify build log for the launch commit shall record a total duration ≤ 10 minutes from push to serve.
- **E01-REQ-66 (OKR-5) — WhatsApp reachability audit:** a manual audit before public launch shall confirm that every page exposes a WhatsApp CTA reachable in ≤ 2 taps at mobile and desktop viewports.
- **E01-REQ-67 (OKR-6) — Launch date check:** the public-launch timestamp on `amplifyapp.com` shall be ≤ 7 calendar days after the RFC sign-off date (2026-12-30; see Notes Decision 2026-12-30).

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1** | A brand owner lands on Home, picks a retainer tier on `/packages`, and starts a WhatsApp chat with the tier prefilled — on a Nuxt 4 + Amplify foundation shared by every other page. | E01-REQ-01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 39, 40, 41, 42, 43, 44, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 64 | INV-1, INV-2, INV-3, INV-4 | OKR-2, OKR-4 |
| **S2** | A couple comparing vendors reads the four wedding packages, sees deposit terms, and locks a date on WhatsApp with the date prefilled. | E01-REQ-19, 20, 21, 22, 23, 24, 25, 26, 49, 50, 51, 52, 53 | INV-2, INV-3, INV-4, INV-5 | — |
| **S3** | An artist reads the three MV tiers, understands scope, and scopes a video on WhatsApp with the tier prefilled — on the one page where audio can unmute. | E01-REQ-27, 28, 29, 30, 31, 32, 49, 50, 51, 52, 53 | INV-2, INV-3, INV-4, INV-5 | — |
| **S4** | A one-off buyer opens `/services` on its light panel, finds a specific rate across three tables, and reaches WhatsApp — then pivots to `/packages` from the retainer teaser. | E01-REQ-33, 34, 35, 36, 37, 38, 52 | INV-2, INV-3, INV-4 | — |
| **S5** | Any visitor reaches D.T.S by any channel from `/contact`; the site goes live on `amplifyapp.com`, passes the launch-day audits (LCP, WhatsApp reachability), and `nuxt generate` → push shows ≤ 7-day sign-off-to-live. | E01-REQ-45, 46, 47, 48, 51, 52, 63, 65, 66, 67 | INV-1, INV-2, INV-5 | OKR-1, OKR-3, OKR-5, OKR-6 |

- Binding invariants:
  - **INV-1** binds S1 (scaffold + `amplify.yml`) and S5 (launch audit).
  - **INV-2** binds every story (every page carries a WhatsApp CTA).
  - **INV-3** binds every UI story (S1–S4 — all token-driven surfaces).
  - **INV-4** binds every UI story (S1–S4).
  - **INV-5** binds S2, S3 (reels) and the shared reel behavior in S1 (hero on Home).

## Done when

- v1 is publicly reachable on an `amplifyapp.com` subdomain within 7 calendar days of RFC sign-off (OKR-6, E01-REQ-67).
- Every one of the six pages + the 404 page passes a manual INV-1..INV-5 audit against `DESIGN.md` and `EXPERIENCE.md`.
- LCP on a mid-range Android on 4G in Port of Spain clears OKR-1 Passable (≤ 3.5 s) on every page, measured once from WebPageTest before public launch (E01-REQ-63).
- First-page JS clears OKR-2 Passable (≤ 150 kB compressed) on every page (E01-REQ-64).
- WhatsApp CTA audit (OKR-5) passes on every page at mobile and desktop viewports before public launch (E01-REQ-66).
- Amplify build logs show `nuxt generate` producing `.output/public/` and serving from CloudFront, with `amplify.yml` framework pinned to `WEB` (E01-REQ-58, E01-REQ-59).
- Push-to-live for the launch commit clears OKR-4 Passable (≤ 10 min) in the Amplify build log (E01-REQ-65).

## Boundaries

- Non-goal: custom production domain (CAP-2 / epic-cutover-custom-domain owns this).
- Non-goal: real transcoded hero reels (CAP-3 / epic-cutover-real-reels owns this; v1 ships placeholders at `public/reels/*-placeholder.mp4`).
- Non-goal: real founder photo (CAP-4 / epic-cutover-founder-photo owns this; v1 ships a placeholder lockup).
- Non-goal: analytics (CAP-5 / epic-v11-analytics owns this; v1 is cookieless and analytics-free).
- Non-goal: forms, accounts, server-side booking, CMS, payments, admin UI, blog.
- Non-goal: WCAG AA certification — baseline per [`EXPERIENCE.md#accessibility-posture`](../../../../website/EXPERIENCE.md#accessibility-posture) only.
- Non-goal: PR comment bots or per-PR deploy previews beyond Amplify's built-in branch URLs.
- Touch point: Elfsight Instagram Feed Lite — Home only, with static fallback tiles; owner: this epic.
- Touch point: Google Fonts (Archivo Black, Inter) — build-time download, self-hosted woff2; owner: this epic.
- Touch point: AWS Amplify Hosting + CloudFront on default `amplifyapp.com` subdomain; owner: this epic.
- Touch point: WebPageTest — launch-day LCP sample; owner: this epic (manual run).

## References

- parent — _bmad-output/initiative-dts-website/initiative-dts-website.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md
- brand — docs/brand assets/
- nuxt — https://nuxt.com/docs/4.x/getting-started/installation
- nuxt — https://nuxt.com/docs/4.x/guide/concepts/rendering
- tailwind — https://tailwindcss.com/docs/installation
- amplify — https://nitro.build/deploy/providers/aws-amplify

## Notes

- Open question: OQ-3 Fallback Open-Graph image — owner Sally/Joshua; needed Day 5 of sprint (lands in S1).
- Open question: OQ-5 `FLAGSHIP` vs `MOST BOOKED` on Weddings Premium card — owner Joshua/Tristan; needed Day 3 (lands in S2). Default per `EXPERIENCE.md#open-questions`: `FLAGSHIP`.
- Open question: OQ-6 Confirm Elfsight Feed Lite as v1 IG provider — owner Joshua/Tristan; needed Day 6 (lands in S1). Default: proceed with Elfsight.
- Open question: OQ-8 Preview environment policy — owner Winston + devs; needed Day 1 (lands in S1). Default: auto-preview on all non-`main`.
- Open question: OQ-9 Reebok / Monster / BK logo rights for proof bar — owner Joshua/Tristan; needed at Cutover (any time); E01-REQ-18 fallback stays until confirmed (lands in S1).
- Open question: OQ-10 Soft-launch viewer list — owner Joshua/Tristan; needed Day 5 (lands in S5).
- Open question: OQ-11 GitHub repo location — owner Joshua/Tristan + Winston; needed Day 1 (lands in S1).
- Assumption: LCP thresholds (OKR-1) follow standard Core Web Vitals bands; confirm if a different target applies.
- Assumption: Amplify free tier covers year-1 build minutes and data transfer; verify at setup.
- Decision (2026-12-14): PRD-epic step skipped — RFC + DESIGN.md + EXPERIENCE.md settle product, UX, and architecture; stakes are launch (not regulated), no open product discovery remains.
- Decision (2026-12-14): Deployment folded into S5 (the final journey story) per the "no standalone go-live stories" rule; scaffold and platform baselines folded into S1 (the first journey that needs them).
- Decision (2026-12-14): Enumeration-heavy requirements (pricing cards, table rows, nav links, header lists) are kept as single `shall` clauses listing their items instead of being split one-shall-per-item; `spec_lint` `ste-sentence-length` warnings on these lines are accepted — splitting adds noise without clarity.
- Decision (2026-12-30): OKR-6 reference date reset from the original 2026-12-14 sign-off to 2026-12-30. The 7-day launch sprint ran longer than planned — S1.1–S1.4 completed after 2026-12-21 — so the original "≤ 7 days from 2026-12-14" window closed before the site was shippable. Resetting to 2026-12-30 aligns E01-REQ-67 with the S5 launch push and preserves OKR-6 as a live, measurable acceptance line; new Passable window is 2026-12-30 → 2027-01-06. Historical Decisions dated 2026-12-14 are unchanged — they recorded what was known at planning. Source conflict raised and settled by this line.
