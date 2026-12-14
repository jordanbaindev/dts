---
id: 1
type: story
title: "Brand owner converts on Home + Packages, on the Nuxt 4 + Amplify foundation"
parent: epic-v1-launch
covers: [E01-REQ-01, E01-REQ-02, E01-REQ-03, E01-REQ-04, E01-REQ-05, E01-REQ-06, E01-REQ-07, E01-REQ-08, E01-REQ-09, E01-REQ-10, E01-REQ-11, E01-REQ-12, E01-REQ-13, E01-REQ-14, E01-REQ-15, E01-REQ-16, E01-REQ-17, E01-REQ-18, E01-REQ-39, E01-REQ-40, E01-REQ-41, E01-REQ-42, E01-REQ-43, E01-REQ-44, E01-REQ-49, E01-REQ-50, E01-REQ-52, E01-REQ-53, E01-REQ-54, E01-REQ-55, E01-REQ-56, E01-REQ-57, E01-REQ-58, E01-REQ-59, E01-REQ-60, E01-REQ-61, E01-REQ-62, E01-REQ-64]
okrs: [OKR-2, OKR-3]
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [_bmad-output/initiative-dts-website/initiative-dts-website.md, _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, website/DESIGN.md, website/EXPERIENCE.md, docs/brand assets/logo.svg, docs/brand assets/logo_dark.svg, docs/brand assets/logo_text.svg, docs/brand assets/logo_text_dark.svg, docs/brand assets/icon.svg, docs/brand assets/icon_dark.svg]
after: []
refined: true
hitl: true
risk: high
---

# Brand owner converts on Home + Packages, on the Nuxt 4 + Amplify foundation

## Description

A brand owner lands on `/`, reads the three-door split, chooses the brand door, lands on `/packages`, picks a retainer tier, and starts a WhatsApp chat with the tier prefilled — all on a Nuxt 4 + Tailwind v4 + Amplify SSG foundation shared by every other page. Scaffold, tokens, global shell (nav, footer, sticky FAB, closing CTA band), `error.vue`, per-page SEO, security + cache headers, and Home's Instagram embed with fallback also land here. HITL touchpoints: a person creates the GitHub repo and connects it to Amplify (OQ-11), confirms the preview policy (OQ-8), signs up for Elfsight and pastes the embed id (OQ-6), and approves the fallback OG image (OQ-3).

## Requirements

### Platform (scaffold, build, hosting, headers)

- **E01-REQ-58 — Static build:** `nuxt generate` shall emit `.output/public/` containing `index.html` plus every route as an `.html` file and hashed `_nuxt/` assets.
- **E01-REQ-59 (OKR-3, INV-1) — Amplify static framework:** `amplify.yml` shall pin `framework: WEB` and set `baseDirectory: .output/public`.
- **E01-REQ-60 — Push triggers deploy:** every push to a branch Amplify watches shall trigger a build whose output replaces that branch's URL.
- **E01-REQ-61 — Security + cache headers:** `amplify.yml` `customHeaders` shall set HSTS `max-age=31536000; includeSubDomains`, the CSP from the RFC §Security, and `cache-control: public, max-age=31536000, immutable` on `/_nuxt/*`.
- **E01-REQ-62 (INV-1) — No runtime secrets:** the deployed bundle shall not contain any API key, token, or credential derived from a build-time environment variable.
- **E01-REQ-64 (OKR-2) — JS budget check:** the Lighthouse (or build) report for `/` and `/packages` shall record first-page compressed JavaScript ≤ 150 kB.

### Global shell (nav, footer, sticky FAB, closing band, 404)

- **E01-REQ-01 — Sticky nav:** the top navigation shall render on every page with the D.T.S lockup linking to `/`, links for Weddings / Music Videos / Services / Packages / Contact, and the "Book on WhatsApp" pill on desktop.
- **E01-REQ-02 — Active-page indicator:** the nav shall mark the current route with a 2 px gold hairline under its link.
- **E01-REQ-03 — Mobile nav overlay:** on mobile the nav shall collapse to a hamburger opening a full-screen overlay with stacked links and the WhatsApp CTA at the bottom.
- **E01-REQ-04 — Mobile sticky WhatsApp FAB:** on mobile viewports the floating WhatsApp button shall be visible while the visitor is scrolled between 400 px and the top of the footer.
- **E01-REQ-05 — Footer on every page:** the site footer shall render with wordmark, the "Creative content. Real impact." tagline, page links, email, phone, Instagram handle, service-area line, and © year.
- **E01-REQ-06 — Closing CTA band:** every page except `/contact` shall render the closing CTA band at the bottom.
- **E01-REQ-07 — 404 route:** `error.vue` shall render on any unmatched URL with the "We couldn't find that shoot." headline, a Home CTA, and a WhatsApp CTA.
- **E01-REQ-08 (INV-2, OKR-5) — WhatsApp reachability:** every page shall expose a CTA whose `href` is `https://wa.me/18683788364` (with a context-appropriate prefilled `?text=`) reachable in ≤ 2 taps.
- **E01-REQ-09 — Smooth-scroll fallback:** IF the browser does not support smooth-scroll, THEN every in-page anchor CTA shall perform an instant jump.

### Home (`/`)

- **E01-REQ-10 — Home hero:** `/` shall render the reel-background hero with scrim, the `D.T.S MEDIA · TRINIDAD & TOBAGO` eyebrow, the "Stories through the lens." headline, the supporting line, a WhatsApp primary CTA, and a "See our work" secondary CTA.
- **E01-REQ-11 — Home proof bar:** `/` shall render three stat columns (17K → 40K, ~12%, 3) and a monochrome logo strip for Reebok, Monster Energy, and Burger King.
- **E01-REQ-12 — Three-door split:** `/` shall render three equal-width cards routing to `/packages`, `/weddings`, and `/music-videos`.
- **E01-REQ-13 — Services teaser:** `/` shall render six individual-service tiles with "from" rates, the 30-day validity note, and a secondary CTA to `/services`.
- **E01-REQ-14 — Founders section:** `/` shall render the "Two creators, one studio." section with the founder lockup slot on the left and the 70-word copy on the right.
- **E01-REQ-15 — Home Instagram section:** `/` shall render the "LATEST WORK" section with six static fallback tiles in server-rendered HTML and an "Open on Instagram ↗" CTA.
- **E01-REQ-16 — Elfsight hydration:** when the Instagram section enters the viewport the site shall load the Elfsight Feed Lite script and replace the fallback tiles with the live grid for `@dts.medialtd`.
- **E01-REQ-17 — IG fallback:** IF the Elfsight script fails to load or times out, THEN the static fallback tiles and the "Open on Instagram" CTA shall remain visible.
- **E01-REQ-18 — Logo-strip fallback:** IF any Reebok / Monster Energy / Burger King logo image fails to load, THEN the site shall render the "Trusted on national campaigns with Reebok, Monster Energy, and Burger King." text line in its place.

### Packages (`/packages`)

- **E01-REQ-39 — Packages hero:** `/packages` shall render a hero with the `MONTHLY CONTENT RETAINERS` eyebrow, the "Pick your rhythm." headline, the supporting line, a WhatsApp primary CTA, and a "Compare tiers ↓" secondary CTA.
- **E01-REQ-40 — Four retainer tiers:** `/packages` shall render four pricing cards (Essentials $1,450, Starter $2,800, Growth $5,700, Premium $9,500) with deliverable counts, 3-month minimum line, and a "Start [tier] on WhatsApp →" CTA.
- **E01-REQ-41 — Premium best-value badge:** the Packages Premium card shall carry a gold "best value" pill in its top-right.
- **E01-REQ-42 — Retainer inclusions:** `/packages` shall render the six-row "What's included in every retainer" checklist.
- **E01-REQ-43 — Retainer month how-it-works:** `/packages` shall render the four-step row (plan → shoot → deliver → month-end review).
- **E01-REQ-44 — Scaling rules:** `/packages` shall render the scaling-up-or-down band and the three FAQ-lite Q/A pairs.

### Shared behaviour

- **E01-REQ-49 — Hero reel autoplay pattern:** every hero `<video>` shall carry `muted`, `playsinline`, `loop`, `preload="metadata"`, and a poster `src` under `public/reels/`.
- **E01-REQ-50 — Poster first:** every hero reel shall render its poster image immediately and swap in the video on `canplaythrough`.
- **E01-REQ-52 — Image placeholder on failure:** IF an `<img>` fails to load, THEN the site shall render the gold aperture icon at 48 px with any adjacent caption preserved.
- **E01-REQ-53 — Decorative-reel ARIA:** every hero `<video>` shall carry `aria-hidden="true"`.
- **E01-REQ-54 — Per-page SEO metadata:** every page in this story shall declare its own `title`, `description`, `canonical` URL, and Open-Graph `title`/`description` via `useSeoMeta`.
- **E01-REQ-55 — Site-wide fallback OG image:** IF a page does not set its own Open-Graph image, THEN the build shall serve `public/og/og-default.jpg` as the fallback.
- **E01-REQ-56 — Self-hosted fonts:** the deployed bundle shall serve Archivo Black and Inter woff2 from the site's own origin without a runtime request to `fonts.googleapis.com`.
- **E01-REQ-57 — Above-fold eager, below-fold lazy:** the site shall load above-the-fold `<img>` elements eagerly and below-the-fold `<img>` elements lazily.

## Invariants & Boundaries

- Binding invariants: `INV-1` (zero backend secrets), `INV-2` (WhatsApp always reachable), `INV-3` (brand tokens have one source of truth), `INV-4` (visual guardrails — no `#FFFFFF`, no synthesized italics, no audio-on autoplay, no palette-recoloured WhatsApp button).
- Must not change: the published surface of any other page in `EXPERIENCE.md` — `/weddings`, `/music-videos`, `/services`, `/contact` land in sibling stories.
- Must not add: a Pinia store, state-management library, or any backend route — brochure scope.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-58 | `pnpm nuxt generate` on a clean checkout | `.output/public/index.html`, `packages/index.html`, `_nuxt/*.js` exist | Shell on CI artifact |
| E01-REQ-59, 60 | Commit to a branch Amplify watches | Amplify build log shows `framework: WEB`, `baseDirectory: .output/public`, and serves the branch URL within OKR-4 Passable | Amplify console |
| E01-REQ-61 | `curl -I` against a hashed `_nuxt/*.js` on the preview URL | `cache-control: public, max-age=31536000, immutable` and `strict-transport-security: max-age=31536000; includeSubDomains` | `curl -I` |
| E01-REQ-61 | `curl -I` against `/` on the preview URL | Response carries the CSP from the RFC's Operational & security posture | `curl -I` |
| E01-REQ-62, INV-1 | Search the built bundle for runtime secrets | `rg -n "AKIA\|AIza\|sk_live\|xox[pbar]-\|AWS_SECRET\|GH_TOKEN" .output/public` returns zero matches | `rg` |
| E01-REQ-64 (OKR-2) | Lighthouse on `/` and `/packages` on the preview URL | "Transferred JavaScript" ≤ 150 kB on both pages | Lighthouse |
| E01-REQ-01, 02 | Visit each page in `EXPERIENCE.md` on desktop | Nav sticky, logo links to `/`, five link items visible, active link shows the 2 px gold hairline | Manual on preview URL |
| E01-REQ-03 | Load `/` on a 375 × 812 viewport | Hamburger visible, nav links hidden; tapping hamburger reveals full-screen overlay with stacked links + WhatsApp CTA | Manual on preview URL |
| E01-REQ-04 | Scroll `/packages` on a 375 × 812 viewport | WhatsApp FAB appears past 400 px; FAB hides once the footer's top edge enters the viewport | Manual on preview URL |
| E01-REQ-05 | Scroll to the bottom of `/` and `/packages` | Footer renders wordmark, "Creative content. Real impact.", nav links, email, phone, IG, service-area line, © year | Manual |
| E01-REQ-06 | Scroll to the bottom of `/packages` | Closing CTA band renders (headline, subhead, WhatsApp primary + email secondary) | Manual |
| E01-REQ-07 | Navigate to `/does-not-exist` on the preview URL | `error.vue` renders with "We couldn't find that shoot." headline, Home CTA, WhatsApp CTA | Manual |
| E01-REQ-08, INV-2, OKR-5 | For each of `/`, `/packages`, `/does-not-exist` at mobile and desktop | A WhatsApp CTA with `href` starting `https://wa.me/18683788364` reachable in ≤ 2 taps from the initial viewport | Manual audit + DOM check |
| E01-REQ-09 | Click the "See our work" CTA on `/` in a browser that ignores `scroll-behavior: smooth` | Viewport jumps to the Instagram section without error | Manual + `-webkit-overflow-scrolling: auto` test |
| E01-REQ-10 | Load `/` | Hero reel background, scrim gradient, eyebrow, headline, supporting line, WhatsApp + "See our work" CTAs all visible above the fold on 1440 × 900 | Manual |
| E01-REQ-11 | Load `/` | Proof bar renders three stat columns (17K → 40K, ~12%, 3) and the logo strip for Reebok / Monster Energy / Burger King | Manual |
| E01-REQ-12 | Load `/`; tap the brand card | Routes to `/packages`; wedding card routes to `/weddings`; artist card routes to `/music-videos` | Manual on preview URL |
| E01-REQ-13 | Load `/` | Six service tiles with "from" rates render; "See full service menu →" ghost button links to `/services` | Manual |
| E01-REQ-14 | Load `/` | "Who shoots" section renders founder lockup slot (placeholder) on left and the 70-word copy on right | Manual |
| E01-REQ-15, 17 | Load `/` with network throttled so Elfsight times out | Six fallback tiles stay visible and "Open on Instagram ↗" CTA still works | Manual with DevTools offline toggle |
| E01-REQ-16 | Load `/` with Elfsight reachable | Fallback tiles are replaced with the live `@dts.medialtd` grid once the section scrolls into view | Manual |
| E01-REQ-18 | Block Reebok/Monster/BK logo image requests via DevTools | The "Trusted on national campaigns with Reebok, Monster Energy, and Burger King." text line renders in place of the strip | Manual with DevTools request-block |
| E01-REQ-39..44 | Load `/packages`; tap the Premium card | WhatsApp opens with `Hi D.T.S Media, I want to start the Premium retainer.` prefilled; the Premium card shows the gold "best value" badge; inclusions, how-it-works, scaling rules, and three FAQ pairs render | Manual on preview URL |
| E01-REQ-49, 50 | Load `/` with 4G throttling | Poster image renders first; video element carries `muted`, `playsinline`, `loop`, `preload="metadata"`; video becomes visible after `canplaythrough` | DevTools Network + Elements |
| E01-REQ-52 | Block a page image via DevTools | Gold aperture placeholder at 48 px renders on a `surface-raised` block and the caption below stays visible | Manual with DevTools request-block |
| E01-REQ-53 | Inspect every hero `<video>` on `/` | `aria-hidden="true"` present | DOM check |
| E01-REQ-54 | View source of `/` and `/packages` | `<title>`, `<meta name="description">`, `<link rel="canonical">`, and OG `title`/`description` tags all present and page-specific | Manual |
| E01-REQ-55 | View source of `/` or `/packages` | OG `image` resolves to `/og/og-default.jpg` when no page-level OG image is set | Manual |
| E01-REQ-56 | Load `/` with the browser Network panel open | Font requests resolve to the site's own origin; no request to `fonts.googleapis.com` or `fonts.gstatic.com` | DevTools Network |
| E01-REQ-57 | Inspect images on `/` | Above-the-fold images carry `loading="eager"`, below-the-fold images carry `loading="lazy"` | DOM check |

Verify: On the Amplify preview URL for the S1 branch, a visitor on a mid-range Android profile over 4G lands on `/`, taps the brand-door card, lands on `/packages`, taps the Premium tier card, and lands in WhatsApp with `Hi D.T.S Media, I want to start the Premium retainer.` prefilled; Lighthouse records first-page JS ≤ 150 kB on both pages; `amplify.yml` in the repo shows `framework: WEB`.

## References

- parent — _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md#home
- design — website/EXPERIENCE.md#packages-retainers
- design — website/EXPERIENCE.md#global-components-nav-footer-sticky-cta
- design — website/EXPERIENCE.md#states--empty-loading-error-offline
- design — website/EXPERIENCE.md#accessibility--responsive-rules
- nuxt — https://nuxt.com/docs/4.x/getting-started/installation
- nuxt — https://nuxt.com/docs/4.x/guide/concepts/rendering
- tailwind — https://tailwindcss.com/docs/installation
- amplify — https://nitro.build/deploy/providers/aws-amplify

## Notes

- Open question: OQ-11 GitHub repo location (org/account Amplify watches) — owner Joshua / Tristan + Winston; blocks the first Amplify connection on Day 1.
- Open question: OQ-8 Preview environment policy — owner Winston + devs; default: auto-preview on all non-`main` branches.
- Open question: OQ-6 Confirm Elfsight Feed Lite — owner Joshua / Tristan; default: proceed with Elfsight.
- Open question: OQ-3 Fallback OG image — owner Sally / Joshua; needed before public launch audit.
- Open question: OQ-9 Reebok / Monster / BK logo rights — owner Joshua / Tristan; E01-REQ-18 fallback stays in place until rights are confirmed.
- Assumption: Core Web Vitals bands apply to OKR-1 (LCP ≤ 3.5 s Passable, ≤ 2.5 s Good); confirm if a different target applies.
- Assumption: AWS Amplify free tier remains in effect for this account (1,000 build minutes + 15 GB data transfer in year 1).
- Decision (2026-12-14): HeroReel is implemented in this story (consumed by `/`) and reused by S1.2 (`/weddings`) and S1.3 (`/music-videos`); no separate "components" story.
- High-risk extra check: before S1.2 starts, run Lighthouse on the current preview build and record LCP + first-page JS for `/` and `/packages`; a regression against OKR-1 Passable or OKR-2 Passable pauses sibling pickup until root-caused.
