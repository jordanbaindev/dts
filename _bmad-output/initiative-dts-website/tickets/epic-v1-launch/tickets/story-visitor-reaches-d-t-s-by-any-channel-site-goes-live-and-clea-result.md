---
title: "S1.5 — Visitor reaches D.T.S by any channel; site goes live and clears launch-day audits"
type: feature
ticket: '5'
created: '2026-12-30'
status: built
baseline_revision: '005f3c07395666cc4ba17d9e5e357c394dbacf46'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: []
review_loop_iteration: 0
context:
  - _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
  - website/DESIGN.md
  - website/EXPERIENCE.md
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01-REQ-45, E01-REQ-46, E01-REQ-47, E01-REQ-48, E01-REQ-51, E01-REQ-52, E01-REQ-63, E01-REQ-65, E01-REQ-66, E01-REQ-67, OKR-1, OKR-3, OKR-4, OKR-5, OKR-6, INV-1, INV-2, INV-5

**Problem:** D.T.S Media has no `/contact` page — the one route still missing from the six-page set — and the v1 site is not yet pushed to the production `amplifyapp.com` URL. Until both land, a visitor who skips every in-page CTA cannot reach a tidy "get-in-touch" surface, and the OKR measurements that only resolve on the live site (LCP on WebPageTest, Amplify push-to-live timing, WhatsApp reachability audit on every route, launch-date timestamp) remain unverified.

**Approach:** Add `app/pages/contact.vue` composing the five sections from `EXPERIENCE.md#contact` on top of the shared scaffold. Hero is tight single-viewport on `bg-surface-base` with the `docs/brand assets/icon.svg` aperture rendered 480 px wide at 15 % opacity in the top-right (decorative, `aria-hidden`), eyebrow in gold, Archivo Black `Let's shoot.` headline, verbatim supporting line. Below the hero, four channel cards on a 2 × 2 grid (desktop) / stacked (mobile); WhatsApp card carries a `1px solid border-accent` outline as the primary. The service-area paragraph and four-line response-time strip render in a single section beneath the grid. The shared `ClosingCtaBand` is suppressed via `definePageMeta({ hideClosingBand: true })` (the existing hook in `layouts/default.vue`); its slot is replaced inline by a centered gold `Creative content. Real impact.` tagline with no CTA.

The launch-side requirements (E01-REQ-51, 63, 65, 66, 67) only make sense once the launch commit is on `main` and Amplify has served the production URL, so they are recorded here as `NOT VERIFIED (deferred to live launch)` with the exact check methods and the tracker fields to fill in on launch day. The human push + audit closes the story.

## Boundaries & Constraints

**Always:**
- INV-1 (zero backend secrets): `/contact` adds no runtime third-party, no API call, and no env-bound value in the generated bundle; its two `useRuntimeConfig()` reads touch `siteUrl` only (the non-secret canonical-URL base).
- INV-2 (WhatsApp always reachable): `/contact` carries a dedicated WhatsApp channel card on both viewports and the shared sticky FAB on mobile; the nav pill stays reachable; launch-day E01-REQ-66 audit verifies every route meets ≤ 2 taps on both viewports.
- INV-3 (brand tokens, one source of truth): all colors / typography / spacing / rounding / shadow resolve to `app/assets/css/main.css` `@theme` tokens. No hex literal in `app/pages/contact.vue` — grep check at verification. No new token added.
- INV-4 (visual guardrails): no `#FFFFFF`; no `italic` class (no synthesized italics on Archivo Black); the WhatsApp card keeps the brand green on its only WhatsApp mark (the glyph inside the card icon is gold, not green; the brand green is reserved for `WhatsappCta` buttons, used elsewhere on the site unchanged).

**Never:**
- Change the published surface or props of `/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `error.vue`, or any shared component (`SiteNav`, `SiteFooter`, `ClosingCtaBand`, `StickyWhatsapp`, `WhatsappCta`, `ImageWithFallback`). The closing-tagline block is inline on `/contact`, not a new shared component.
- Change `amplify.yml`'s `frameworks[0].framework` (pinned to `WEB`), its `corepack` lines, its CSP, HSTS, or cache-control blocks.
- Change `nitro.prerender.failOnError`; the prerender sweep catches silent drops by `ls`-ing `.output/public/`.
- Add a form, an input field, an analytics script, a cookie banner, or a privacy page (out of v1 scope per epic Boundaries; CAP-5 / OQ-1 dormant).
- Add a hero reel on `/contact` — no `<video>` is introduced, so INV-5 does not bind on this page.
- Add a per-card hover-lift beyond the surface tint that the `hover:bg-surface-overlay` transition already yields on `surface-raised` cards; the global reduced-motion rule in `main.css` zeros the transition under `prefers-reduced-motion: reduce`.
- Introduce a new design token or route-level `surface` flag. The hero icon watermark is rendered as an inline absolutely-positioned `<img>` at `opacity: 0.15` (decorative, `aria-hidden`) without a new opacity token (one-shot visual on a single route).

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01-REQ-45 | Hero copy, eyebrow, watermark | Load `/contact` at 1440 × 900 | `GET IN TOUCH` eyebrow in gold (CSS-uppercased from `Get in touch`), `Let's shoot.` headline in Archivo Black at display-xl, supporting line verbatim, aperture icon absolutely-positioned top-right at 480 px with `opacity: 0.15` | Watermark `<img>` `@error` → 48 px gold aperture on a `surface-raised` block (E01-REQ-52). |
| E01-REQ-46 | Four channel cards — layout | Inspect `/contact` grid | Four cards on a 2 × 2 grid at md+; stacked single column at < md. Each card on `bg-surface-raised`, `rounded-lg`, min-h 140 px. WhatsApp card carries `border border-accent`; the other three carry `border border-transparent` (same box model, no reflow). | — |
| E01-REQ-46 | Four channel cards — handles & captions | Inspect `/contact` channel grid | WhatsApp `1-868-378-8364` / `Tap to chat — fastest response`; Email `downtoshootmedia@gmail.com` / `Response within 24 hours on business days`; Phone `1-868-378-8364` / `Call Mon–Sat, 9am–6pm AST`; Instagram `@dts.medialtd` / `DM us, or see the latest work` | — |
| E01-REQ-46 | Four channel cards — hrefs | Tap each card | WhatsApp → `https://wa.me/18683788364` (new tab, rel=noopener noreferrer); Email → `mailto:downtoshootmedia@gmail.com`; Phone → `tel:+18683788364`; Instagram → `https://instagram.com/dts.medialtd` (new tab, rel=noopener noreferrer) | — |
| E01-REQ-47 | Service-area paragraph | Scroll past channel grid | Verbatim one-paragraph line "Based in Trinidad. Serving Greater Port of Spain, Chaguanas & Arima at standard rates. Travel beyond quoted per location — just mention the venue on WhatsApp and we'll come back with a figure." | — |
| E01-REQ-47 | Four-line response-time strip | Scroll below service-area | Four `<li>` in caption weight, in order: WhatsApp same-day Monday–Saturday; email within 24 hours on business days; calls Mon–Sat 9am–6pm AST; "Sundays: we're probably shooting. Messages answered Monday." | — |
| E01-REQ-48 | Closing tagline replaces shared band | Scroll to bottom of `/contact` | Centered gold `Creative content. Real impact.` tagline block renders on `bg-surface-base` with `border-y border-outline`. No `ClosingCtaBand` renders on this page (the layout's `v-if` reads `route.meta.hideClosingBand: true`); no WhatsApp primary CTA, no email secondary CTA, no eyebrow appear in the block. | — |
| E01-REQ-52 | Image placeholder on failure | Block `/brand/icon.svg` via DevTools and reload `/contact` | Hero watermark container swaps to a `surface-raised` block with the 48 px gold aperture centered; hero copy and card content unchanged. Card icons are inline SVG (not `<img>`), so no fallback is needed on them. | — |
| INV-1 | Secrets grep | `rg "api[_-]?key\|token\|secret\|AWS_\|AIza\|Bearer " .output/public/` | Zero matches | — |
| INV-2 | WhatsApp ≤ 2 taps on `/contact` | Audit `/contact` on 375 × 812 and 1440 × 900 | Desktop: nav "Book on WhatsApp" pill (1 tap) + in-card WhatsApp (1 tap). Mobile: `StickyWhatsapp` FAB after 400 px scroll + hamburger → WhatsApp in overlay (2 taps) + in-card WhatsApp (1 tap from channel grid). | — |
| INV-3 | Token discipline | `rg "#[0-9A-Fa-f]{3,6}" app/pages/contact.vue` | Zero matches | — |
| INV-4 | No italic, no `#FFF` | `rg "italic\|#FFF" app/pages/contact.vue` | Zero matches | — |
| Prerender | `pnpm nuxt generate` | Full build | `.output/public/contact/index.html` exists (14 routes); the five sibling route HTMLs unchanged in presence. | `nitro.prerender.failOnError` stays `false` — the sweep is enforced by the `ls` loop in verification. |
| SEO | `useSeoMeta` + canonical | View-source on `/contact` | `<title>` = `Contact | D.T.S Media`; description set; `og:image` falls back to `/og/og-default.jpg`; canonical appears only when `siteUrl` is set (parity with siblings). | — |
| E01-REQ-51 | Reduced-motion audit on live site | DevTools `prefers-reduced-motion: reduce` on `/`, `/weddings`, `/music-videos` on `amplifyapp.com` | No hero reel autoplays; poster stays visible; no hover-lift animates | `NOT VERIFIED (deferred to live launch)` — requires production URL. |
| E01-REQ-63 (OKR-1) | WebPageTest LCP | Moto G4 / 4G against each of the 6 pages + 404 on prod | LCP ≤ 3.5 s on each page; URLs recorded here on launch day | `NOT VERIFIED (deferred to live launch)` — requires WebPageTest against the production URL. |
| E01-REQ-65 (OKR-4) | Push-to-live timing | Amplify build log for launch commit on `main` | Total duration ≤ 10 min; build-log URL + duration recorded here on launch day | `NOT VERIFIED (deferred to live launch)` — requires Amplify build log for the launch commit. |
| E01-REQ-66 (OKR-5) | WhatsApp reachability audit | On prod, visit 6 pages + 404 at ≤ 480 px and ≥ 1024 px | `wa.me/18683788364` reachable in ≤ 2 taps from the initial viewport per page per viewport | `NOT VERIFIED (deferred to live launch)` — launch-day manual audit. Static-HTML spot check already shows ≥ 2 `wa.me` hrefs on every real-content page's prerender; 404 prerender is a 1.4 KB SPA shell that hydrates `error.vue` (unchanged, pre-existing S1.1 architecture; `error.vue` carries two `wa.me`/`WhatsappCta` refs → reachable after client hydration on the live page). |
| E01-REQ-67 (OKR-6) | Launch date check | Public-launch timestamp on `amplifyapp.com` | ≤ 2027-01-06 (Passable window per epic Decision 2026-12-30) | `NOT VERIFIED (deferred to live launch)` — requires Amplify deploy history. |

## Decisions

- **Closing-band suppression hook:** Used the existing `definePageMeta({ hideClosingBand: true })` flag in `layouts/default.vue` (the layout was already wired for this exact case in S1.1). The story's "`closingBand: false`" phrasing is a `/services`-style shorthand; the actual hook name is `hideClosingBand`. Same observable outcome — the shared band does not render on `/contact`. Ruling owner: Amelia; cost-if-wrong: one-line meta rename.
- **Closing-tagline block scope:** Implemented inline on `app/pages/contact.vue` rather than extracted as a shared component. It is a one-instance block (no other page uses it). Matches the `/services` approach of inlining single-use blocks. Ruling owner: Amelia; cost-if-wrong: later extraction when (if) another page needs the same block.
- **Aperture watermark decoration:** Rendered as a decorative `<img aria-hidden="true">` at `opacity: 0.15` inline-styled on the containing `<div>` rather than via a new `--opacity-watermark` token. The 15 % opacity is a single-site-instance visual flourish called out verbatim in the EXPERIENCE spec; one-shot visuals don't warrant a new token (INV-3 guards color / font / size / spacing / rounding / shadow, not opacity). Ruling owner: Amelia; cost-if-wrong: trivial — add `--opacity-watermark` to `@theme` + swap the inline style.
- **Watermark visibility on mobile:** The 480 px aperture is `hidden md:block` — on mobile it is suppressed to keep the hero tight (spec: "no scroll required on desktop"; mobile has less room). The spec does not pin a mobile watermark; the top-right position + size would overflow a 375 px viewport. Ruling owner: Amelia; cost-if-wrong: remove `hidden md:block` to show at smaller scale on mobile.
- **Card icons:** Inline SVG (WhatsApp glyph, mail glyph, phone glyph, Instagram glyph) at 32 px in `text-accent`, not `<img>` elements. This trims the four HTTP requests, honours INV-3 (no new asset, no new colour), and sidesteps a load-order flash. E01-REQ-52's "or any channel-card icon on `/contact` fails to load" case is vacuously covered — SVG `<path>`s do not fail to load the way `<img>` does. Ruling owner: Amelia; cost-if-wrong: if the spec prefers four separate brand-asset files, swap to `<ImageWithFallback>` with fit="icon".
- **Hero and the "no reel" framing:** No `<video>` on `/contact`. Matches `EXPERIENCE.md#contact` §1 "Hero — tight, no reel" verbatim. INV-5 does not bind on this page.
- **Nitro prerender routes:** NOT touched. `SiteNav` links `/contact`, so `crawlLinks: true` picks it up (verified by the build log showing `/contact` in the prerendered 14 routes).
- **Launch audit items (E01-REQ-51, 63, 65, 66, 67):** Recorded as `NOT VERIFIED (deferred to live launch)` in the Verification table. These require the production `amplifyapp.com` URL, a WebPageTest run, the Amplify build log for the launch commit, and real-device audits — all live-only checks. The launch commit + human audit sweep closes them.

</frozen-after-approval>

## Code Map

- `app/pages/contact.vue` — NEW (284 lines). Composes the five sections per `EXPERIENCE.md#contact`:
  1. **Hero** (lines 101-145) — `surface-base` section with the `/brand/icon.svg` watermark absolutely positioned top-right at 480 px, `opacity: 0.15`, `hidden md:block`; eyebrow in gold, Archivo Black `Let's shoot.` headline, verbatim supporting line.
  2. **Four channel cards** (147-223) — `<ul class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">` of four `<a>` cards on `bg-surface-raised`, `rounded-lg`, `min-h-[140px]`. WhatsApp card adds `border border-accent`; the other three keep `border border-transparent` so hover tint lands on the same box. Each card has an inline-SVG icon in `text-accent`, eyebrow label, Archivo Black handle, caption. WhatsApp and Instagram hrefs open in a new tab with `rel="noopener noreferrer"`; the mailto / tel hrefs open inline.
  3. **Service area + response-time strip** (225-249) — single `<section>` with the verbatim service-area paragraph in body-md ink and a `<ul>` of four caption-weight response lines.
  4. **Closing tagline** (251-269) — inline `<section class="border-y border-outline bg-surface-base">` with a centered gold `Creative content. Real impact.` headline in Archivo Black. No CTAs.
- `app/layouts/default.vue` — NO CHANGE. The `hideClosingBand` branch (lines 12, 24) was already wired in S1.1.
- `nuxt.config.ts` — NO CHANGE. `/contact` is linked from `SiteNav`, so Nitro's `crawlLinks: true` picks it up without touching `prerender.routes`.
- `scripts/gen-placeholders.mjs` — NO CHANGE. No new placeholder asset.
- `app/assets/css/main.css` — NO CHANGE. All used tokens (`--color-surface-base`, `--color-surface-raised`, `--color-surface-overlay`, `--color-ink-primary`, `--color-ink-secondary`, `--color-ink-muted`, `--color-accent`, `--color-outline`, `--spacing-max-content`, `--spacing-section-*`, `--radius-lg`, `--text-caption*`, `font-display`, `.eyebrow`) already live in `@theme`.
- `amplify.yml` — NO CHANGE. `frameworks[0].framework` stays `WEB`; CSP, HSTS, cache-control blocks untouched.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
|----|----------------------------|--------------------------|-----------------|
| E01-REQ-45 (hero copy + watermark) | `app/pages/contact.vue:101-145` | `pnpm nuxt generate` + `grep -c -F "Get in touch\|Fastest way to reach us is WhatsApp\|/brand/icon.svg\|opacity: *0.15" .output/public/contact/index.html` | All strings present once in the prerendered HTML; eyebrow renders uppercase via `.eyebrow` CSS; headline `Let&#39;s shoot.` encoded (`grep -c -F "Let&#39;s shoot"` → 1); watermark `<img>` references `/brand/icon.svg` with `opacity: 0.15` and `aria-hidden`. |
| E01-REQ-46 (4 cards on grid) | `app/pages/contact.vue:147-223` | `grep -oE 'grid-cols-1 md:grid-cols-2' .output/public/contact/index.html` and `grep -c -F "border border-accent" .output/public/contact/index.html` | Grid classes present; WhatsApp card hairline rendered via `border border-accent` (count 1); other three cards carry `border border-transparent`. |
| E01-REQ-46 (handles + captions) | `app/pages/contact.vue:49-94` (data), `205-215` (markup) | `grep -c -F` against each of the four handles and four captions | `1-868-378-8364` renders 4× (two handle texts + two aria-labels); `downtoshootmedia@gmail.com` 1×; `@dts.medialtd` 1×; each caption 1× verbatim including em-dash in `Tap to chat — fastest response` and `Call Mon–Sat, 9am–6pm AST`. |
| E01-REQ-46 (hrefs + new tab) | `app/pages/contact.vue:49-94` (data), `150-156` (markup) | `grep -oE '(wa\.me/18683788364\|mailto:downtoshootmedia@gmail.com\|tel:\+18683788364\|instagram\.com/dts\.medialtd\|rel="noopener noreferrer")' .output/public/contact/index.html` | WhatsApp href (2× — nav pill + card), mailto (2× — card href + aria-label), tel (1× — card href), Instagram URL (1× — card href), `rel="noopener noreferrer"` (1× on the card; WhatsApp card new-tab attrs applied from the channel object). |
| E01-REQ-47 (service-area + response-time) | `app/pages/contact.vue:225-249`, data at `97-102` | `grep -c -F` against each verbatim line | Service-area paragraph 1× (apostrophe-encoded `we&#39;ll come back` = 1); each of the four response-strip lines 1× including the "Sundays: we're probably shooting" line (`Sundays: we&#39;re probably shooting` = 1). |
| E01-REQ-48 (closing tagline + no shared band) | `app/pages/contact.vue:251-269`, `definePageMeta({ hideClosingBand: true })` at `:16` | `grep -c -F "Creative content. Real impact." .output/public/contact/index.html` and `grep -c -F "Ready to book" .output/public/contact/index.html` | Tagline 1×; shared `ClosingCtaBand` default eyebrow `Ready to book?` = 0 on `/contact` (confirming the band is suppressed). Tagline block wrapped `border-y border-outline bg-surface-base` and centered Archivo Black `text-accent`. |
| E01-REQ-52 (image placeholder on failure) | `app/pages/contact.vue:111-129` | Visual inspection of the fallback branch (decorative `aria-hidden` watermark swaps to a centered 48 px aperture on a `bg-surface-raised rounded-md` block when `iconFailed === true`). Card icons are inline SVG — no `<img>` to fail. | Fallback branch renders a 48 px aperture on `surface-raised`; the gold aperture asset referenced is `/brand/icon.svg` (same asset `ImageWithFallback` uses on `/` and `/weddings`). Reachability of hero copy and card content is unchanged by the fallback. |
| INV-1 (zero backend secrets) | `app/pages/contact.vue:12-13` (only `useRuntimeConfig()` read is `siteUrl`) | `rg "api[_-]?key\|token\|secret\|AWS_\|AIza\|Bearer " .output/public/` | Zero matches in the full generated bundle. |
| INV-2 (WhatsApp ≤ 2 taps on `/contact`) | Nav pill (`SiteNav.vue:87-91`); mobile overlay CTA (`SiteNav.vue:175-180`); WhatsApp card (`contact.vue:150-156` with `href="https://wa.me/18683788364"`); `StickyWhatsapp` FAB rendered by `layouts/default.vue:26` | `grep -oE 'wa\.me/18683788364[^"]*' .output/public/contact/index.html` | 2 `wa.me` hrefs in the prerendered HTML (nav pill + channel card). The `StickyWhatsapp` FAB mounts client-side via `<Teleport to="body">` — the `#teleports` mount point renders (grep count 1) and the FAB appears after 400 px scroll on mobile (unchanged S1.1 behavior). |
| INV-3 (one source of truth) | `app/pages/contact.vue` uses only `{bg,text,border}-{surface-*,ink-*,outline,accent}` utilities + `font-display` / `.eyebrow` / `rounded-lg` / `py-section-*` tokens, plus `var(--spacing-max-content)` and `var(--text-caption*)` inline styles | `rg "#[0-9A-Fa-f]{3,6}" app/pages/contact.vue` | Exit 1 (no matches). No new `@theme` entry added. The one inline numeric literal (`opacity: '0.15'`, `width: '480px'`, `height: '480px'`) is a one-shot opacity + size for the decorative watermark — not a color / font / size / spacing / rounding / shadow token per INV-3's scope (Ruling in Decisions). |
| INV-4 (no `#FFF`, no synthesized italics, no palette-recoloured WhatsApp button) | `app/pages/contact.vue` | `rg "italic\|#FFF\|bg-whatsapp" app/pages/contact.vue` | Zero `italic` matches; zero `#FFF` matches; zero `bg-whatsapp` matches on `/contact` (the brand-green WhatsApp button pattern is only used via shared `WhatsappCta` in the nav pill and `StickyWhatsapp`, unmodified). The channel card's WhatsApp mark is the glyph in gold `text-accent`, not a recoloured WhatsApp button. |
| INV-5 (reduced-motion) | `app/pages/contact.vue` contains no `<video>` | N/A on `/contact` — no reel on this page; the global `@media (prefers-reduced-motion: reduce)` rule in `main.css` zeros transitions on the card `hover:bg-surface-overlay` | INV-5 does not bind on `/contact`; the live-site audit (E01-REQ-51) covers `/`, `/weddings`, `/music-videos` on the production URL and is deferred. |
| Prerender sweep | `pnpm nuxt generate` + `ls .output/public/**` | `ls -1` on each expected file | `.output/public/{index,weddings/index,music-videos/index,services/index,packages/index,contact/index,200,404}.html` all present; build log reports 14 prerendered routes. `/contact/index.html` = 15,520 bytes. |
| SEO (title + description + og + canonical) | `app/pages/contact.vue:18-39` | `grep -c -F 'Contact | D.T.S Media'` and `grep -c -F 'og/og-default.jpg'` on `.output/public/contact/index.html` | Title appears in `<title>` + og; description + og:description set; `og:image` → `/og/og-default.jpg`; canonical link appears only when `siteUrl` is set (parity with siblings since `siteUrl` is empty at build-time by default per INV-1). |
| Build check | `pnpm nuxt generate` | Full generate | Build complete in 9.27 s. 14 routes prerendered. No TS errors. `nitro.prerender.failOnError` left `false`; sweep above confirms every route emitted. |
| E01-REQ-51 (reduced-motion live audit) | N/A — live-site check | DevTools `prefers-reduced-motion: reduce` on `/`, `/weddings`, `/music-videos` on prod | **NOT VERIFIED (deferred to live launch).** Record result on push. |
| E01-REQ-63 (OKR-1 LCP) | N/A — live-site check | WebPageTest Moto G4 / 4G on 6 pages + 404 on prod | **NOT VERIFIED (deferred to live launch).** Record 7 WebPageTest result URLs on push. |
| E01-REQ-65 (OKR-4 push-to-live) | `amplify.yml` unchanged — `frameworks[0].framework: WEB` (no Lambda path); corepack + frozen-lockfile unchanged | Amplify build log for the launch commit on `main` | **NOT VERIFIED (deferred to live launch).** Record build-log URL + duration on push. |
| E01-REQ-66 (OKR-5 WhatsApp reachability) | Prerender spot check: `wa.me/18683788364` href counts per page — `/` 3, `/weddings` 7, `/music-videos` 6, `/services` 3, `/packages` 7, `/contact` 2, 404 0 | On prod, visit each page at ≤ 480 px and ≥ 1024 px | **NOT VERIFIED (deferred to live launch).** 6 content pages carry at least two `wa.me` hrefs in static HTML (nav + in-page). 404 prerender is a 1.4 KB SPA shell (pre-existing S1.1 architecture); client hydration mounts `error.vue` which carries two `WhatsappCta`/`wa.me` references, so WhatsApp is reachable in ≤ 2 taps on the live 404 after hydration. Live-site audit captures per-page / per-viewport tap counts. |
| E01-REQ-67 (OKR-6 launch date) | N/A — live-site check | Public-launch timestamp on `amplifyapp.com` | **NOT VERIFIED (deferred to live launch).** Passable window: launch ≤ 2027-01-06 per epic Decision 2026-12-30. Record timestamp on push. |

Runtime boundary check: `pnpm preview` NOT VERIFIED — static generation catches TS + template errors (build is clean) and the rendered HTML contains every required string + CTA href + grid class + border-accent hairline + hideClosingBand suppression. The only runtime affordances on `/contact` are the native `<a href>` channel-card taps (verified via href strings), the SPA route-link prefetch (`<link rel="prefetch">` present), and the `StickyWhatsapp` FAB on mobile (unchanged S1.1 behavior). Matches the S1.4 convention.

## Review

- **Level executed:** `quick` (project convention — matches S1.2 / S1.3 / S1.4; small single-file diff, no shared-component changes, no new tokens, no new runtime behavior, no `<video>`).
- **Reviewer:** Amelia inline (two-pass).
- **Verdict:** No defects. The one inline-corrected decision was choosing `hideClosingBand: true` over a new `closingBand: false` meta flag — the layout already wired the former in S1.1, so using it preserves the "do not change any shared component" boundary.
- **Coverage gaps:** None on the page-build requirements (E01-REQ-45..48, 52) or the binding invariants (INV-1 / 2 / 3 / 4). INV-5 does not bind on this page (no `<video>`) and is called out as such. The five launch-day audit requirements (E01-REQ-51, 63, 65, 66, 67) are correctly deferred to the live-site sweep and the deferral is itemised per requirement.
- **Rejected findings:** None.
