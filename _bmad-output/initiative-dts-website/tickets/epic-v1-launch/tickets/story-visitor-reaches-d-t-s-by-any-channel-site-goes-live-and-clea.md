---
id: 5
type: story
title: "Visitor reaches D.T.S by any channel; site goes live and clears launch-day audits"
parent: epic-v1-launch
covers: [E01-REQ-45, E01-REQ-46, E01-REQ-47, E01-REQ-48, E01-REQ-51, E01-REQ-52, E01-REQ-63, E01-REQ-65, E01-REQ-66, E01-REQ-67]
okrs: [OKR-1, OKR-3, OKR-4, OKR-5, OKR-6]
invariants: [INV-1, INV-2, INV-5]
context: [_bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md, _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, website/DESIGN.md, website/EXPERIENCE.md]
after: [1, 2, 3, 4]
refined: true
hitl: true
risk: medium
---

# Visitor reaches D.T.S by any channel; site goes live and clears launch-day audits

## Description

This is the story that closes the v1 epic. Two things happen together: `/contact` — the one page still missing from the six-page set — gets built, and the site is shipped to the production `amplifyapp.com` URL and audited against the launch-day OKR measurements.

The page: a visitor on a mid-range Android in Port of Spain lands on `/contact`, sees a tight dark-surface hero (`GET IN TOUCH` eyebrow, "Let's shoot." headline, aperture icon watermark at 15% opacity), four tappable channel cards (WhatsApp gold-outlined primary, Email, Phone, Instagram) on a 2×2 grid on desktop (stacked on mobile), one service-area paragraph, the four-line response-time strip, and the centered gold "Creative content. Real impact." closing tagline that replaces the shared closing CTA band on this page only.

The launch: `pnpm nuxt generate` is pushed to `main`, Amplify builds and serves `.output/public/` on the production `amplifyapp.com` subdomain, and a human audit confirms the four OKR measurements that only make sense once the site is live — LCP on a mid-range Android over 4G via WebPageTest (OKR-1), push-to-live timing from the Amplify build log (OKR-4), WhatsApp reachability at ≤ 2 taps on every page at mobile and desktop (OKR-5), and the public-launch timestamp against the OKR-6 window. OKR-2 (JS budget) and OKR-3 (hosting cost) are listed below in Notes as checks that live outside this story's acceptance moment.

## Requirements

### Contact page (`/contact`)

- **E01-REQ-45 — Contact hero:** `/contact` shall render a tight single-viewport hero on `{colors.surface-base}` with the aperture icon from `docs/brand assets/icon.svg` rendered 480 px wide at 15 % opacity in the top-right of the hero block, the `GET IN TOUCH` eyebrow in `{colors.accent}`, the "Let's shoot." headline in `{typography.display-xl}` on `{colors.ink-primary}`, and the supporting line verbatim "Fastest way to reach us is WhatsApp. We answer same-day, Monday–Saturday.".
- **E01-REQ-46 — Four channel cards:** `/contact` shall render four tappable channel cards on a 2 × 2 grid at desktop and stacked at mobile, each on `{colors.surface-raised}` with `{rounded.lg}` corners and a gold icon top-left, where (a) the WhatsApp card carries a `1px solid {colors.accent}` outline, the handle `1-868-378-8364`, the caption "Tap to chat — fastest response", and an `href` of `https://wa.me/18683788364`; (b) the Email card carries the handle `downtoshootmedia@gmail.com`, the caption "Response within 24 hours on business days", and an `href` of `mailto:downtoshootmedia@gmail.com`; (c) the Phone card carries the handle `1-868-378-8364`, the caption "Call Mon–Sat, 9am–6pm AST", and an `href` of `tel:+18683788364`; (d) the Instagram card carries the handle `@dts.medialtd`, the caption "DM us, or see the latest work", and an `href` of `https://instagram.com/dts.medialtd` opening in a new tab with `rel="noopener"`.
- **E01-REQ-47 — Service-area + response-time strips:** `/contact` shall render under the channel cards the single service-area paragraph verbatim "Based in Trinidad. Serving Greater Port of Spain, Chaguanas & Arima at standard rates. Travel beyond quoted per location — just mention the venue on WhatsApp and we'll come back with a figure." and, below it, the four-line response-time strip in caption weight covering (1) WhatsApp same-day, Monday–Saturday; (2) email within 24 hours on business days; (3) calls Mon–Sat 9am–6pm AST; (4) "Sundays: we're probably shooting. Messages answered Monday.".
- **E01-REQ-48 — Contact closing tagline:** `/contact` shall replace the shared closing CTA band with a centered gold "Creative content. Real impact." tagline block — no WhatsApp primary CTA, no email secondary CTA, no eyebrow — set via `definePageMeta({ closingBand: false })` (or equivalent per the pattern used on `/services`) so the shared `ClosingCtaBand` does not render on this route.

### Shared behaviour verified on `/contact`

- **E01-REQ-52 — Image placeholder on failure:** IF the aperture-icon watermark `<img>` or any channel-card icon on `/contact` fails to load, THEN the site shall render the gold aperture icon at 48 px on a `{colors.surface-raised}` block with any adjacent caption preserved; the hero copy, channel handles, and taglines shall remain readable.

### Launch (OKR verification, done once on the production URL)

- **E01-REQ-51 (INV-5) — Reduced-motion audit on the live site:** a manual sweep of `/`, `/weddings`, and `/music-videos` on the production `amplifyapp.com` URL with `prefers-reduced-motion: reduce` forced in DevTools shall confirm that every hero `<video>` skips autoplay and the poster image stays visible.
- **E01-REQ-63 (OKR-1) — Launch-day LCP sample:** a WebPageTest run on a mid-range Android profile over 4G against the production `amplifyapp.com` URL shall record LCP ≤ 3.5 s on each of `/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`, and the 404 page; each measurement shall be captured as the WebPageTest result URL.
- **E01-REQ-65 (OKR-4) — Push-to-live timing:** the Amplify build log for the launch commit on `main` shall record a total duration ≤ 10 minutes from push to serve; the Amplify build log URL and the measured duration shall be recorded in the result receipt.
- **E01-REQ-66 (OKR-5) — WhatsApp reachability audit:** a manual audit on the production `amplifyapp.com` URL shall confirm that on every one of `/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`, and the 404 page, a CTA with `href="https://wa.me/18683788364"` is reachable in ≤ 2 taps from the initial viewport at both a mobile viewport (≤ 480 px wide) and a desktop viewport (≥ 1024 px wide).
- **E01-REQ-67 (OKR-6) — Launch date check:** the public-launch timestamp on `amplifyapp.com` shall be recorded in the result receipt and be ≤ 7 calendar days after 2026-12-30 (i.e. on or before 2027-01-06, per the epic's Decision 2026-12-30 that reset the OKR-6 reference date); IF the timestamp falls outside this Passable window, THEN the deviation and the settling Decision shall be recorded in the result receipt.

## Invariants & Boundaries

- Binding invariants:
  - `INV-1` — Zero backend secrets: the built `/contact` bundle shall contain no API key, token, or credential; `/contact` adds no runtime third-party.
  - `INV-2` — WhatsApp always reachable: `/contact` carries a WhatsApp card and the shared sticky FAB on mobile; the launch audit (E01-REQ-66) verifies every page meets ≤ 2 taps on both viewports.
  - `INV-5` — Reduced-motion honoured: `/contact` has no hero reel, so this invariant does not bind on the page itself; the launch audit (E01-REQ-51) verifies reels on `/`, `/weddings`, `/music-videos`.
- Also honoured: `INV-3` (brand tokens single source), `INV-4` (no `#FFFFFF`, no synthesized italics, no palette-recoloured WhatsApp button, no audio-on autoplay) — enforced by reusing existing token-driven components; `/contact` adds no new design token and no hex literal.
- Must not change: the published surface of `/`, `/weddings`, `/music-videos`, `/services`, or `/packages`. The shared `SiteNav`, `SiteFooter`, `ClosingCtaBand`, `StickyWhatsapp`, and `WhatsappCta` components shall be reused unchanged. The layout wrapper `bg-surface-base` is not modified.
- Must not change: `amplify.yml`'s `frameworks[0].framework` (pinned to `WEB`), its `corepack` lines, its CSP, HSTS, or cache-control blocks. `nitro.prerender.failOnError` stays `false` but after `nuxt generate` the launcher shall grep `.output/public/` for `/`, `/weddings/`, `/music-videos/`, `/services/`, `/packages/`, `/contact/`, and `200.html`/`404.html` to catch a silently-dropped route.
- Must not add: a form, an input field, an analytics script, a cookie banner, or a privacy page — out of v1 scope per the epic Boundaries.
- Must not add: per-card hover-lift on `/contact` beyond what the design-token lift on `{colors.surface-raised}` cards already yields; respect reduced-motion.
- Scope boundary with downstream epics: the production `amplifyapp.com` URL is what ships. Custom-domain cutover (CAP-2), real reels (CAP-3), real founder photo (CAP-4), and analytics (CAP-5) are out of scope and live in their own refined-false epics gated on this story's completion.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-45 | Load `/contact` on an Amplify preview URL | Dark-surface hero with aperture watermark top-right at ~15 % opacity, `GET IN TOUCH` eyebrow in gold, "Let's shoot." headline, supporting line verbatim | Manual |
| E01-REQ-46 | Inspect `/contact` channel grid on desktop | Four cards on a 2 × 2 grid; WhatsApp card has a gold hairline; icon top-left on each; handles and captions match EXPERIENCE.md verbatim | Manual + DOM check |
| E01-REQ-46 | Tap each of the four cards on mobile | WhatsApp opens `wa.me/18683788364`; Email opens the system mail client composing to `downtoshootmedia@gmail.com`; Phone dials `+18683788364`; Instagram opens `instagram.com/dts.medialtd` in a new tab | Manual on a real phone |
| E01-REQ-46 | Inspect `/contact` channel grid on mobile viewport (375 px wide) | Four cards stack vertically with full-width tap targets; no horizontal scroll | Manual + DevTools device emulation |
| E01-REQ-47 | Scroll past the channel cards | Service-area paragraph renders verbatim; below it the four-line response-time strip in caption weight renders in order (WhatsApp / email / calls / Sundays) | Manual |
| E01-REQ-48 | Scroll to the bottom of `/contact` | Centered gold "Creative content. Real impact." tagline block renders; no shared closing CTA band, no WhatsApp primary CTA, no email secondary CTA appear on this page | Manual + DOM check |
| E01-REQ-52 | Block the aperture-icon or a card icon request on `/contact` via DevTools | Gold aperture placeholder at 48 px renders on a `{colors.surface-raised}` block; hero copy and card handles remain readable | DevTools request-block |
| E01-REQ-51 | On the live `amplifyapp.com` URL, force `prefers-reduced-motion: reduce` in DevTools and visit `/`, `/weddings`, `/music-videos` | No hero reel autoplays; the poster image stays visible on each page; no hover-lift animates on cards | Manual on live URL + DevTools emulation |
| E01-REQ-63 | Run WebPageTest "Moto G4 — 4G" against the production `amplifyapp.com` URL for `/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`, 404 | LCP ≤ 3.5 s on each page; each WebPageTest result URL recorded in the result receipt | WebPageTest run (manual) |
| E01-REQ-65 | Push the launch commit to `main` | Amplify build log records total push-to-live duration ≤ 10 min; the build-log URL and measured duration recorded in the result receipt | Amplify build-log read |
| E01-REQ-66 | On the production `amplifyapp.com` URL, visit `/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`, 404 at a ≤ 480 px wide viewport and at a ≥ 1024 px wide viewport | A CTA with `href="https://wa.me/18683788364"` is reachable in ≤ 2 taps from the initial viewport on each page at each viewport; count recorded per page in the result receipt | Manual audit on real devices + DOM check |
| E01-REQ-67 | Record the public-launch timestamp on `amplifyapp.com` | Timestamp recorded in the result receipt; compared against the agreed OKR-6 reference date (see Notes); any deviation carries a Decision line | Manual + Amplify deploy history |
| Prerender sweep | After `pnpm nuxt generate` | `.output/public/` contains `index.html`, `weddings/index.html`, `music-videos/index.html`, `services/index.html`, `packages/index.html`, `contact/index.html`, `200.html`, and `404.html` | `ls` on the output dir |
| INV-1 | Grep the generated bundle | No API key, token, or credential derived from a build-time env var appears in `.output/public/**`; `runtimeConfig.public` holds only `siteUrl` and `elfsightWidgetId` | `rg` on `.output/public/` + Amplify env-panel read |
| INV-2 | DOM-check `/contact` at both viewports | WhatsApp card `href` is `https://wa.me/18683788364`; sticky FAB visible on mobile between 400 px scroll and footer | Manual + DOM check |
| INV-3, INV-4 | Inspect `app/pages/contact.vue` | No hex literal appears; all surfaces, inks, and outlines resolve to `var(--color-*)` tokens; WhatsApp card keeps the brand green on the gold-outlined primary pattern | `rg "#[0-9A-Fa-f]{3,6}" app/pages/contact.vue` returns empty + Manual |
| SEO consistency | Load `/contact` and `view-source:` | `useSeoMeta` sets `/contact` `title`, `description`, `canonical` to `${siteUrl}/contact`, and `ogImage` falls back to `/og/og-default.jpg` — matching the pattern on `/`, `/weddings`, `/music-videos`, `/services`, `/packages` | View-source + match against sibling pages |

Verify: On the production `amplifyapp.com` URL after the launch push, a visitor on a mid-range Android profile over 4G in Port of Spain lands on `/contact` from the nav, taps the gold-outlined WhatsApp card to reach `wa.me/18683788364` within one tap, backs out, taps Email to compose to `downtoshootmedia@gmail.com`, scrolls to the centered gold "Creative content. Real impact." tagline, and sees no shared closing CTA band; and a WebPageTest Moto G4 / 4G run against each of the six pages + 404 records LCP ≤ 3.5 s, with the result URLs, the Amplify build-log URL, the push-to-live duration, the WhatsApp reachability count per page, and the public-launch timestamp all recorded in `story-visitor-reaches-d-t-s-by-any-channel-site-goes-live-and-clea-result.md`.

## References

- parent — _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, section "7-day launch sprint"
- design — website/DESIGN.md
- design — website/EXPERIENCE.md#contact
- design — website/EXPERIENCE.md#global-components-nav-footer-sticky-cta
- design — website/EXPERIENCE.md#states--empty-loading-error-offline
- design — website/EXPERIENCE.md#accessibility--responsive-rules
- amplify — https://nitro.build/deploy/providers/aws-amplify
- webpagetest — https://www.webpagetest.org/

## Notes

- Decision (2026-12-30): OKR-6 reference date reset to 2026-12-30 (option a). Passable window for E01-REQ-67 is the public-launch timestamp ≤ 2027-01-06. Settled on the epic in `epic-v1-launch.md` Notes (Decision 2026-12-30); the original Source conflict against epic-v1-launch Requirements §Measurement is closed.
- Open question: OKR-10 soft-launch viewer list (epic Note OQ-10) — needed Day 5 per the solution-design sprint. Confirm the soft-launch viewer list (3–5 trusted viewers per solution-design §7-day launch sprint Day 6) is settled before the production push, or record a Decision that the soft-launch step is skipped. Owner: Joshua / Tristan.
- Assumption: `/contact` uses `useSeoMeta` with site-wide fallback `ogImage: '/og/og-default.jpg'` matching the pattern already shipped on `/`, `/weddings`, `/music-videos`, `/services`, `/packages` (E01-REQ-54 / 55 are covered by S1 — not re-opened here). If the builder finds the pattern diverges, surface a `Source conflict:` line.
- Assumption: `/contact` is added to `nitro.prerender.routes` in `nuxt.config.ts` only if the prerender sweep shows it did not emit `.html` from `crawlLinks` (nav + footer link to it, so the crawler should pick it up). If added, the amplify.yml / CSP / cache-control blocks are not modified.
- Assumption: The aperture-icon watermark is rendered as an `<img>` with `aria-hidden="true"` (decorative) sourced from `docs/brand assets/icon.svg` — matching the existing brand-SVG loading pattern. If no watermark path exists yet in `public/`, the builder runs `node scripts/gen-placeholders.mjs` only if the generator produces this asset; otherwise the SVG is copied under `public/brand/` with a referenced path.
- Assumption (deferred check): OKR-2 (first-page JS ≤ 150 kB compressed) was captured on S1 per the epic Story Coverage Matrix (S1 owns E01-REQ-64) — this story does not re-measure it. If the production build shows a regression, surface it as a `Source conflict:` against S1.
- Assumption (deferred check): OKR-3 (monthly hosting cost ≤ $25 USD at ≤ 10k visitors/mo) is measured from AWS billing *after* the launch month and cannot be verified on launch day. This story records the Amplify stack configuration (framework `WEB`, no Lambdas) as the enabling condition and defers the billing measurement to a post-launch Decision on the epic.
- Assumption: `prefers-reduced-motion: reduce` is forced in DevTools under **Rendering → Emulate CSS media feature prefers-reduced-motion** for the audit; no OS-level setting change is required.
- Assumption: The result receipt lives at `_bmad-output/initiative-dts-website/tickets/epic-v1-launch/tickets/story-visitor-reaches-d-t-s-by-any-channel-site-goes-live-and-clea-result.md` and captures the WebPageTest URLs, the Amplify build-log URL and duration, the WhatsApp reachability tap counts per page per viewport, and the public-launch timestamp — matching the receipt pattern used by S1.4.
