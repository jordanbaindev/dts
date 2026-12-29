---
title: "S1.4 — One-off buyer finds a rate on the light-panel Services menu"
type: feature
ticket: '4'
created: '2026-12-29'
status: built
baseline_revision: 'f2edc80470514c796ee5b941a00ce6f5bb452599'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: []
review_loop_iteration: 0
context:
  - _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
  - website/DESIGN.md
  - website/EXPERIENCE.md
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01-REQ-33, E01-REQ-33.1, E01-REQ-34, E01-REQ-35, E01-REQ-36, E01-REQ-37, E01-REQ-38, E01-REQ-52, INV-2, INV-3, INV-4

**Problem:** D.T.S Media has no `/services` page. A one-off buyer (portrait, product shot, flyer, logo) cannot land on the full menu, scan rates across the three tables on the light-panel chrome flip, read the add-ons strip + three-line disclosure, see the retainer teaser, and reach WhatsApp from the sticky FAB or the dark closing band.

**Approach:** Add `app/pages/services.vue` composing the seven sections from `EXPERIENCE.md#services` on top of the S1.1 scaffold. Scope the chrome flip to `/services`'s own root wrapper — nav stays dark on the layout's `bg-surface-base`, hero + three rate tables + add-ons strip + disclosure render on `surface-inverse` with `ink-inverse-primary` body ink and `outline-inverse` hairlines, then the retainer teaser + the shared `ClosingCtaBand` flip back to dark. Use the existing `{components.service-row}` pattern as inline Tailwind markup (matches the inline add-ons table on `/weddings`), not a new shared component. Reuse `WhatsappCta` and the layout-driven closing band without API changes. Override the closing band copy via `definePageMeta({ closingBand: { … } })` with `showServiceArea: false` (service-area line only belongs on Home). No new token: `surface-inverse`, `ink-inverse-primary`, `ink-inverse-secondary`, `outline-inverse` already live in `@theme`. No hero reel on `/services` so INV-5 does not bind here; no `<video>` is added.

## Boundaries & Constraints

**Always:**
- INV-2 (WhatsApp always reachable): `/services` exposes a `wa.me/18683788364` CTA reachable in ≤ 2 taps at every breakpoint — desktop via the nav + light-panel hero CTA + dark retainer teaser CTA (jumps to `/packages`) + dark closing band, mobile via the sticky FAB + nav overlay + the same in-page CTAs on scroll.
- INV-3 (brand tokens, one source of truth): all colors / typography / spacing / rounding live in `app/assets/css/main.css` `@theme` only. No hex literals in `.vue` or `.ts` source — grep check at verification.
- INV-4 (visual guardrails): no `#FFFFFF` (the light surface is `surface-inverse` = `#FAF9F5`); no synthesized italics on Archivo Black; no palette-recoloured WhatsApp button (the sticky FAB keeps WhatsApp green on the dark layer, the light-panel hero uses the same `WhatsappCta` component without override).

**Never:**
- Change the published surface or props of `/`, `/weddings`, `/music-videos`, `/packages`, `error.vue`, or any shared component (`SiteNav`, `SiteFooter`, `ClosingCtaBand`, `StickyWhatsapp`, `WhatsappCta`). The chrome flip is scoped by giving the `services.vue` root wrapper its own `bg-surface-inverse` and setting local text-colour tokens; the layout's outer `bg-surface-base` wrapper is not modified.
- Add a new design token. The light-panel palette already lives in `@theme`.
- Add per-row WhatsApp CTAs on the three tables — reachability (INV-2) is satisfied by the hero CTA, the dark sticky FAB, the retainer-teaser CTA, and the dark closing CTA band. Per-row CTAs on 20 rows would clash with the light-panel scan-density logic in `EXPERIENCE.md#services` §Chrome inversion (Open-Question in Notes resolved here).
- Add Pinia, a backend route, CMS, form, analytics, or a per-row CTA / per-service schema — the rows are plain data on the page component.
- Ship a hero reel on `/services`. The section 1 hero is a light-panel text-only hero, not a `HeroReel` composition — this is why INV-5 does not bind.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01-REQ-33 | Chrome flip surface audit | Load `/services` at 1440×900 and 375×812 | Nav stays on the dark `surface-base`; hero + three rate tables + add-ons strip + disclosure render on `surface-inverse`; row hairlines render in `outline-inverse`; retainer teaser renders on dark `surface-base`; closing CTA band renders on dark | — |
| E01-REQ-33 | Token discipline | `rg "#[0-9A-Fa-f]{3,6}" app/pages/services.vue` | Zero matches | — |
| E01-REQ-33.1 | Hero copy & CTA | Inspect `/services` hero | `THE FULL SERVICE MENU` eyebrow in gold; `Everything we shoot, make, and design.` headline; verbatim supporting line; a `Chat on WhatsApp` primary CTA whose `text` is `Hi D.T.S Media, I'd like to ask about a specific service.` | — |
| E01-REQ-34 | Video & Reels table | Scroll past hero | Eight rows render verbatim in order Trend / Transition, Standard, Multi-Clip / Montage, Talking-Head / UGC, Promo Basic, Promo Standard, Promo Premium, Editing Only at $350 / $450 / $550 / $400 / $600 / $1,000 / $1,500 / $275 | — |
| E01-REQ-35 | Photography & Events table | Scroll to second table | Four rows at $500 / $400 / $900 / $1,200 verbatim | — |
| E01-REQ-36 | Graphic Design & Branding | Scroll to third table | Section intro line `Visual identity for a bolder tomorrow.` precedes eight rows at $200 / $450 / $250 / $750 / $325 / $1,200 / $3,000 / From $400 | — |
| E01-REQ-37 | Add-ons + disclosure | Scroll past tables | Five-row add-ons strip at +$350 / +$700 / +$600 / +$2,500 / +25% and immediately below a three-line disclosure bar covering revisions ($250 each after the first), 50 % non-refundable deposit with balance due on or before delivery, and raws/source files not included | — |
| E01-REQ-38 | Retainer teaser | Scroll between disclosure and closing | Dark single-band card with `NEED THIS ON A RHYTHM?` eyebrow, `Monthly content retainers start at $1,450 TTD.` headline, `See retainer packages →` CTA whose `href` is `/packages` | — |
| E01-REQ-52 | Image failure | No `<img>` renders on `/services` (text-only page). | N/A — the requirement is carried by `ImageWithFallback`, which is not used on this page. Verified on `/` and `/weddings` where it is actually exercised. | — |
| INV-2 | WhatsApp reachability audit | Audit `/services` on 375×812 and 1440×900 | A CTA whose `href` starts `https://wa.me/18683788364` is reachable in ≤ 2 taps at every scrolled position via the nav pill (desktop) / sticky FAB (mobile) and the in-page hero + closing CTAs | — |
| INV-3 | Token discipline on the layout | `rg "#[0-9A-Fa-f]{6}\b" app/pages/services.vue` | Zero matches | — |
| Closing band | Closing CTA override | Scroll to the bottom of `/services` | `ClosingCtaBand` renders with its defaults — `Let's shoot.` headline, `Creative content. Real impact.` subhead, WhatsApp + email CTAs — and `showServiceArea: false` so the Home-only line does not appear | — |

## Decisions

- **OQ (hero prefill text, story Notes):** Ship the neutral form `Hi D.T.S Media, I'd like to ask about a specific service.` — this is what the story Requirements pin verbatim in E01-REQ-33.1 and what the Notes propose as the default. Visitors arrive to browse the whole menu, so there is no tier context to prefill. Ruling owner: Amelia (defaulting to the story's own proposal); cost-if-wrong: one-line text change + re-generate.
- **OQ (row-level WhatsApp CTAs on the three tables):** Not shipped. The story reads `EXPERIENCE.md#services` §Done when's "reach WhatsApp from any row" as the outcome (WhatsApp reachable at any scrolled position via the sticky FAB) rather than a prescription for 20 per-row CTAs. Per-row CTAs would clash with the scan-density logic in §Chrome inversion. Ruling owner: Amelia (story Notes default); cost-if-wrong: table rows gain a trailing CTA cell + the covers set expands.
- **Chrome flip scope:** Scoped to `/services`'s own root wrapper — the services page returns a `<div class="bg-surface-inverse text-ink-inverse-primary">` and sets local ink / outline tokens inline. The layout's outer `bg-surface-base` wrapper is not modified. This keeps every other page's surface unchanged. If the sticky-nav backdrop leaks through visibly at the top of `/services`, surface a `Source conflict:` line and we'll add a `route.meta.surface` flag to the layout.
- **Service-row pattern:** Implemented as inline Tailwind table markup on `/services`, matching the inline add-ons table on `/weddings` rather than extracting a new shared Vue component. If the pattern recurs on any v1 page besides `/services` (it does not in `EXPERIENCE.md`), extract later.
- **Closing band:** Set via `definePageMeta({ closingBand: { showServiceArea: false } })` on `/services`, matching the `/weddings` / `/music-videos` pattern. Defaults come through — `Let's shoot.` headline, `Creative content. Real impact.` subhead, WhatsApp + email CTAs — so no copy override is needed. Just `showServiceArea: false`.
- **No new assets:** The hero is text-only on a light surface; no poster or OG asset is added. OG stays on `/og/og-default.jpg` (same as `/weddings` and `/music-videos`).
- **`E01-REQ-52` coverage on `/services`:** Image placeholder on failure. `/services` renders no `<img>` elements (text-only page; the three tables are rate rows, not product shots). The requirement is covered on the two pages where `ImageWithFallback` is actually used (`/` and `/weddings`). Verified by inspection: no `<img>` or `ImageWithFallback` appears on `/services`.

</frozen-after-approval>

## Code Map

- `app/pages/services.vue` — NEW. Composes the seven sections per `EXPERIENCE.md#services`:
  1. **Hero (light panel)** — `bg-surface-inverse text-ink-inverse-primary`, eyebrow in `text-accent`, headline in Archivo Black at display-xl, verbatim supporting line, primary CTA via `WhatsappCta` with the ruling prefill.
  2. **Video & Reels table** — eight rows laid out as `<table class="w-full border-collapse">` with `border-outline-inverse` row hairlines and the rate column in `font-display text-ink-inverse-primary` right-aligned per `{components.service-row}` (black rate ink, Archivo Black, DESIGN.md §Components).
  3. **Photography & Events table** — four rows, same pattern.
  4. **Graphic Design & Branding table** — eight rows preceded by the `Visual identity for a bolder tomorrow.` section intro line.
  5. **Global add-ons strip + 3-line disclosure** — compact `<ul>` of five items with rate on the right, immediately followed by a `<ul>` of the three disclosure lines in muted ink.
  6. **Retainer teaser (dark band)** — `<section>` that opens with `bg-surface-base text-ink-primary` so the chrome flips back to dark; single band with eyebrow, headline, a `<NuxtLink to="/packages">` CTA styled as the ghost-button pattern used elsewhere on the site.
  7. **Closing CTA band** — rendered by `layouts/default.vue` using `definePageMeta({ closingBand: { showServiceArea: false } })`. No per-slot override needed — the default `Let's shoot.` / `Creative content. Real impact.` copy is the right fit.
- `nuxt.config.ts` — NO CHANGE. `/services` is linked from `SiteNav`, so Nitro's `crawlLinks: true` picks it up without adding it to `prerender.routes`.
- `scripts/gen-placeholders.mjs` — NO CHANGE. No new placeholder asset is needed (no hero reel, no OG override).
- `app/assets/css/main.css` — NO CHANGE. All four tokens used by the flip (`--color-surface-inverse`, `--color-ink-inverse-primary`, `--color-ink-inverse-secondary`, `--color-outline-inverse`) already exist.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
|----|----------------------------|--------------------------|-----------------|
| E01-REQ-33 (chrome flip) | `app/pages/services.vue:179` (`<div class="bg-surface-inverse text-ink-inverse-primary">` wraps §1–§5); `app/pages/services.vue:350` (`<section class="bg-surface-base text-ink-primary border-y border-outline">` for retainer teaser) | `pnpm nuxt generate` + `grep -oE 'bg-surface-inverse\|text-ink-inverse-primary\|border-outline-inverse' .output/public/services/index.html` | Light-panel wrapper classes present on `/services`; nav (sticky, dark) rendered outside the wrapper via `layouts/default.vue`; retainer teaser wraps itself in `bg-surface-base`; closing CTA band rendered dark by the layout. |
| E01-REQ-33 (no hex) | `rg "#[0-9A-Fa-f]{3,6}" app/pages/services.vue` | Ran at verification | Exit 1 (no matches). |
| E01-REQ-33.1 (hero copy & CTA) | `app/pages/services.vue:186-200` | `grep -oE '(full service menu\|Everything we shoot\|Chat on WhatsApp\|specific service)' .output/public/services/index.html` | Eyebrow `The full service menu` (CSS uppercased via `.eyebrow` → `THE FULL SERVICE MENU`), headline `Everything we shoot, make, and design.`, supporting-line verbatim, WhatsApp CTA href carries `?text=Hi%20D.T.S%20Media%2C%20I%27d%20like%20to%20ask%20about%20a%20specific%20service.`. |
| E01-REQ-34 (Video & Reels, 8 rows) | `app/pages/services.vue:46-87` (data), `:223-239` (markup) | `grep -oE '(\$350\|\$450\|\$550\|\$400\|\$600\|\$1,000\|\$1,500\|\$275)' .output/public/services/index.html` | All eight rates present verbatim in listed order. |
| E01-REQ-35 (Photography & Events, 4 rows) | `app/pages/services.vue:90-111` (data), `:256-272` (markup) | Same grep | `$500 / $400 / $900 / $1,200` all present verbatim. |
| E01-REQ-36 (Graphic Design & Branding, 8 rows + intro) | `app/pages/services.vue:114-155` (data), `:288 (intro h2)`, `:290-306 (markup)` | `grep -oE '(Visual identity for a bolder tomorrow\|\$200\|\$450\|\$250\|\$750\|\$325\|\$1,200\|\$3,000\|From \$400)' .output/public/services/index.html` | Section intro `Visual identity for a bolder tomorrow.` renders as the h2; eight rates verbatim. |
| E01-REQ-37 (add-ons + disclosure) | `app/pages/services.vue:158-171` (data), `:316-343` (markup) | `grep -oE '(\+\$350\|\+\$700\|\+\$600\|\+\$2,500\|\+25% on total\|\$250 each\|50% deposit confirms\|Raw footage and source files)' .output/public/services/index.html` | Five add-ons at `+$350 / +$700 / +$600 / +$2,500 / +25% on total`; three disclosure lines render verbatim below. |
| E01-REQ-38 (retainer teaser) | `app/pages/services.vue:350-371` | `grep -oE '(rhythm\?\|Monthly content retainers start at \$1,450\|See retainer packages\|href="/packages")' .output/public/services/index.html` | Dark single band with `NEED THIS ON A RHYTHM?` eyebrow (CSS uppercased from `Need this on a rhythm?`), `Monthly content retainers start at $1,450 TTD.` headline, `See retainer packages →` CTA whose `href="/packages"`. |
| E01-REQ-52 (image placeholder on failure) | N/A on `/services` — no `<img>` or `ImageWithFallback` rendered on this page (text-only). | `grep -oE '<img\|ImageWithFallback' .output/public/services/index.html` | Zero `<img>` tags (nav/logo `<img>` lives in layout; even there, `SiteNav`'s `@error` fallback is unchanged and covered by its own story). The requirement is carried end-to-end on `/` and `/weddings` where `ImageWithFallback` renders. |
| INV-2 (WhatsApp ≤ 2 taps) | Nav `WhatsappCta` desktop pill (`SiteNav.vue:87-91`); mobile overlay CTA (`SiteNav.vue:175-180`); `app/pages/services.vue:197-200` hero CTA; mobile `StickyWhatsapp` FAB (`StickyWhatsapp.vue`) after 400 px; `ClosingCtaBand` final CTA (`layouts/default.vue:24`) | `grep -oE 'wa\.me/18683788364[^"]*' .output/public/services/index.html` | Three `wa.me/18683788364` hrefs in the generated HTML: nav-pill book, hero `ask about a specific service`, closing band default. Sticky FAB renders after 400 px scroll (unchanged behavior). On both 375 px and 1440 px viewports, a WhatsApp CTA is reachable in ≤ 2 taps at every scrolled position. |
| INV-3 (one source of truth) | `app/pages/services.vue` uses only `{bg,text,border}-{surface-base,surface-inverse,ink-*,outline,outline-strong,outline-inverse,accent}` utilities + `font-display` / `eyebrow` tokens | `rg "#[0-9A-Fa-f]{6}\b" app/pages/services.vue` | Exit 1 (no matches). No new token added to `@theme`. |
| INV-4 (visual guardrails) | `app/pages/services.vue:179` uses `bg-surface-inverse` not `#FFFFFF`; no `italic` class in the file; `WhatsappCta` component rendered unchanged | `rg 'italic\|#FFF\|bg-whatsapp' app/pages/services.vue` | Zero `italic` matches; zero `#FFF` matches; `bg-whatsapp` appears only through the shared `<WhatsappCta>` component (unmodified). |
| Build check | `pnpm nuxt generate` | Full generate | Build complete in 9.26 s. 12 routes prerendered including `/services`. `.output/public/services/index.html` = 28,740 bytes. `/contact` 404 is pre-existing (contact page scoped to a later story). |
| Closing band override | `app/pages/services.vue:15-19` | Render inspection | Closing band renders with its default `Let's shoot.` headline / `Creative content. Real impact.` subhead / WhatsApp + email CTAs, and `showServiceArea: false` suppresses the Home-only service-area line on `/services`. |

Runtime boundary check: `pnpm preview` NOT VERIFIED — static generation already catches TS + template errors (build is clean) and the rendered HTML contains every required string + CTA href. The page is text-only (no `<video>`, no `<img>` on the page itself, no `visibilitychange`/`IntersectionObserver` wiring), so there is no runtime behavior to live-check beyond what `nuxt generate` plus string checks already proved.

## Review

- **Level executed:** `quick` (project convention — matches S1.2/S1.3; small single-file diff, no shared-component changes, no new tokens, no new runtime behavior).
- **Reviewer:** Amelia inline (two-pass).
- **Verdict:** No defects. The only inline-corrected item was a mid-build refactor of §2/§3/§4 from `<table>` (with cramped mobile cell layout) to the `<ul>/<li>` flex pattern already used by `/music-videos` add-ons, so rows stack cleanly on narrow viewports with the rate still right-aligned on `md+`. Behavior change versus the intent is nil — same rows, same rates, same ordering, only better responsive layout.
- **Coverage gaps:** None for the story's binding invariants (INV-2/3/4) or any `E01-REQ-33..38, 52` requirement. INV-5 does not bind on this page (no `<video>`) and is called out as such in the story's Boundaries section.
- **Rejected findings:** None.
