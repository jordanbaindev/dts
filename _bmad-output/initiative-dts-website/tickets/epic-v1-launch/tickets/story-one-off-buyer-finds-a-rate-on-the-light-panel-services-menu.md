---
id: 4
type: story
title: "One-off buyer finds a rate on the light-panel Services menu"
parent: epic-v1-launch
covers: [E01-REQ-33, E01-REQ-34, E01-REQ-35, E01-REQ-36, E01-REQ-37, E01-REQ-38, E01-REQ-52]
okrs: []
invariants: [INV-2, INV-3, INV-4]
context: [_bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md, website/DESIGN.md, website/EXPERIENCE.md]
after: [1]
refined: true
hitl: false
risk: medium
---

# One-off buyer finds a rate on the light-panel Services menu

## Description

A one-off buyer (portrait, product shot, flyer, logo) lands on `/services`, reads the full menu on the light-panel chrome flip — the one content page that flips from dark to light so service tables scan faster in ink on off-white — finds a specific rate across the three tables (Video & Reels, Photography & Events, Graphic Design & Branding), scans the global add-ons strip and the three-line disclosure, and reaches WhatsApp via the hero CTA, the sticky FAB, the dark retainer-teaser band, or the dark closing CTA band. The nav stays dark, the hero and body flip to light (`surface-inverse`), and the retainer teaser + closing band flip back to dark; no new tokens are introduced because `surface-inverse`, `ink-inverse-*`, and `outline-inverse` already live in `app/assets/css/main.css`'s `@theme` block.

## Requirements

### Services page (`/services`)

- **E01-REQ-33 — Services chrome flip:** `/services` shall render its hero and body on the light surface `{colors.surface-inverse}` with ink at `{colors.ink-inverse-primary}` and hairlines at `{colors.outline-inverse}`, while the shared `SiteNav` stays on the dark surface and the `/services` retainer teaser + the shared closing CTA band render on the dark surface; the chrome flip shall use existing `@theme` tokens, not hex literals.
- **E01-REQ-33.1 — Services hero copy:** `/services` shall render a light-panel hero with the `THE FULL SERVICE MENU` eyebrow in `{colors.accent}`, the "Everything we shoot, make, and design." headline in `{colors.ink-inverse-primary}`, the supporting line "All rates in Trinidad & Tobago Dollars. Issued rates are valid 30 days — WhatsApp to lock yours.", and a "Chat on WhatsApp" primary CTA prefilled with `Hi D.T.S Media, I'd like to ask about a specific service.`.
- **E01-REQ-34 — Video & Reels rate table:** `/services` shall render the eight-row Video & Reels rate table verbatim from `EXPERIENCE.md#services` §2 — Trend / Transition Reel $350, Standard Reel $450, Multi-Clip / Montage Reel $550, Talking-Head / UGC Reel $400, Promo Video: Basic $600, Promo Video: Standard $1,000, Promo Video: Premium $1,500, Editing Only $275 — on the `{components.service-row}` light-panel pattern: `{surface-inverse}` background, `{ink-inverse-primary}` body ink, `{outline-inverse}` hairlines between rows, rate column in `font-display` right-aligned.
- **E01-REQ-35 — Photography & Events rate table:** `/services` shall render the four-row Photography & Event / Shoot Coverage rate table verbatim from `EXPERIENCE.md#services` §3 — Portrait / Branding Shoot $500, Product Photography $400, Event Photography $900, Event / Activation Coverage $1,200 — on the same `{components.service-row}` pattern.
- **E01-REQ-36 — Graphic Design & Branding rate table:** `/services` shall render the eight-row Graphic Design & Branding rate table verbatim from `EXPERIENCE.md#services` §4 — Single Static Post $200, Carousel Post $450, Story Graphic Set $250, Branded Template Set $750, Flyer / Print Graphic $325, Logo Design $1,200, Full Brand Identity $3,000, Custom Illustration From $400 — introduced by the "Visual identity for a bolder tomorrow." tagline as the section intro line.
- **E01-REQ-37 — Global add-ons strip + three-line disclosure:** `/services` shall render the five-row global add-ons strip (extra hour +$350, extra camera operator +$700, drone +$600, second event day +$2,500, rush edit +25%) and immediately below it the three-line disclosure bar covering (1) one included revision round + $250 per additional, (2) 50% non-refundable deposit confirms every booking with balance due on or before delivery, and (3) raw footage and source files are not included and remain property of D.T.S Media unless purchased separately.
- **E01-REQ-38 — Retainer teaser:** `/services` shall render a dark-surface single-band card between the disclosure bar and the shared closing CTA with the `NEED THIS ON A RHYTHM?` eyebrow, the "Monthly content retainers start at $1,450 TTD." headline, and a "See retainer packages →" CTA whose `href` is `/packages`.

### Shared behaviour verified on `/services`

- **E01-REQ-52 — Image placeholder on failure:** IF an `<img>` on `/services` fails to load, THEN the site shall render the gold aperture icon at 48 px on a `surface-raised` block with any adjacent caption preserved.

## Invariants & Boundaries

- Binding invariants: `INV-2` (WhatsApp always reachable at ≤ 2 taps — via the dark sticky FAB that renders on every mobile viewport, the light-panel hero CTA, the retainer teaser, and the closing CTA band), `INV-3` (brand tokens have one source of truth — the chrome flip uses existing `surface-inverse` / `ink-inverse-*` / `outline-inverse` tokens, no hex literals), `INV-4` (no `#FFFFFF`: the light surface is `surface-inverse` = `#FAF9F5`; no synthesized italics; no palette-recoloured WhatsApp button).
- Must not change: the published surface of `/`, `/weddings`, `/packages`, or any other page. The shared `SiteNav`, `SiteFooter`, `ClosingCtaBand`, `StickyWhatsapp`, and `WhatsappCta` components shall be reused unchanged.
- Must not change: the layout's outer `bg-surface-base` wrapper — this story scopes the chrome flip to `/services`'s own root wrapper so it does not affect any other page.
- Must not add: a new design token. The light-panel palette already lives in `@theme`; the only question is applying it.
- Must not add: per-row WhatsApp CTAs on the three tables — WhatsApp reachability (INV-2) is satisfied by the hero CTA, the dark sticky FAB, the retainer-teaser CTA, and the closing CTA band; per-row CTAs would clash with the light-panel scan-density logic in `EXPERIENCE.md#services` §Chrome inversion.
- Must not change: Reduced-motion behaviour (INV-5) — `/services` has no hero reel, so this invariant does not bind here; no `<video>` is added by this story.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-33 | Load `/services` on the Amplify preview URL | Nav stays on the dark `surface-base`; hero and all three rate tables render on `surface-inverse`; body ink reads at `ink-inverse-primary`; row hairlines at `outline-inverse`; retainer teaser renders on dark `surface-base`; closing CTA band renders on dark | Manual + DevTools Computed styles |
| E01-REQ-33 | Grep `app/pages/services.vue` for hex literals | No hex literal appears; all surfaces, inks, and outlines resolve to `var(--color-*)` tokens | `rg "#[0-9A-Fa-f]{3,6}" app/pages/services.vue` returns empty |
| E01-REQ-33.1 | Inspect the `/services` hero | `THE FULL SERVICE MENU` eyebrow in gold, "Everything we shoot, make, and design." headline, supporting line verbatim, and a "Chat on WhatsApp" primary CTA | Manual |
| E01-REQ-33.1 | Tap the hero "Chat on WhatsApp" CTA | WhatsApp opens with `Hi D.T.S Media, I'd like to ask about a specific service.` prefilled (or the agreed form per the Open question in Notes) | Manual on mobile |
| E01-REQ-34 | Scroll to the Video & Reels table | Eight rows render verbatim in the order Trend / Transition, Standard, Multi-Clip / Montage, Talking-Head / UGC, Promo Basic, Promo Standard, Promo Premium, Editing Only with rates $350 / $450 / $550 / $400 / $600 / $1,000 / $1,500 / $275 | Manual |
| E01-REQ-35 | Scroll to the Photography & Events table | Four rows render verbatim with rates $500 / $400 / $900 / $1,200 | Manual |
| E01-REQ-36 | Scroll to the Graphic Design & Branding table | Section intro line "Visual identity for a bolder tomorrow." precedes eight rows with rates $200 / $450 / $250 / $750 / $325 / $1,200 / $3,000 / From $400 | Manual |
| E01-REQ-37 | Scroll past the three tables | Five-row global add-ons strip renders with rates +$350 / +$700 / +$600 / +$2,500 / +25%; immediately below, a three-line disclosure bar renders covering revisions ($250 each after the first), 50% non-refundable deposit with balance due on or before delivery, and raws/source files not included | Manual |
| E01-REQ-38 | Scroll between the disclosure and the closing band | A dark-surface band renders with `NEED THIS ON A RHYTHM?` eyebrow, "Monthly content retainers start at $1,450 TTD." headline, and a CTA whose `href` is `/packages` | Manual + DOM check |
| E01-REQ-52 | Block any `<img>` request on `/services` via DevTools | Gold aperture placeholder at 48 px renders on a `surface-raised` block in its place | DevTools request-block |
| INV-2 | Audit `/services` on mobile and desktop viewports | A WhatsApp CTA with `href` starting `https://wa.me/18683788364` is reachable in ≤ 2 taps from the initial viewport at every supported breakpoint, including scrolled positions in the middle of the three tables | Manual audit + DOM check |
| INV-3, INV-4 | Inspect `/services` styles | No hex literals outside the Tailwind `@theme` block; no `#FFFFFF`; no synthesized italics on display or body type; WhatsApp button keeps the brand green on the dark sticky FAB and on the dark retainer teaser / closing band | `rg "#[0-9A-Fa-f]{3,6}" app/pages/services.vue` + Manual |
| Closing CTA | Scroll to the bottom of `/services` | The shared closing CTA band renders on the dark surface with `Let's shoot.` headline, the `Creative content. Real impact.` subhead, and WhatsApp + email CTAs — overridden per `/services` via `definePageMeta({ closingBand: {...} })` | Manual |

Verify: On the Amplify preview URL for the S1.4 branch, a visitor on a mid-range Android profile over 4G lands on `/services`, scrolls through the light-panel hero → Video & Reels → Photography & Events → Graphic Design & Branding → add-ons strip → disclosure bar → dark retainer teaser → dark closing CTA band, finds the "Portrait / Branding Shoot — $500" row, and taps the dark sticky WhatsApp FAB to reach WhatsApp within ≤ 2 taps; `/services` LCP ≤ 3.5 s on 4G.

## References

- parent — _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md#services
- design — website/EXPERIENCE.md#global-components-nav-footer-sticky-cta
- design — website/EXPERIENCE.md#states--empty-loading-error-offline
- design — website/EXPERIENCE.md#accessibility--responsive-rules

## Notes

- Open question: Hero primary-CTA prefill text. The hero isn't tied to a specific service (visitors arrive to browse the whole menu), so this story proposes the neutral form `Hi D.T.S Media, I'd like to ask about a specific service.`. Confirm before shipping, or supply an alternative (e.g. `Hi D.T.S Media, I saw your rates — I'd like to lock one in.`). Owner: Joshua / Tristan. Lands during S1.4 build.
- Open question: Row-level WhatsApp CTAs on the three tables. `EXPERIENCE.md#services` §Done when says a visitor can "reach WhatsApp from any row". The story reads this as the outcome (WhatsApp reachable from any scrolled position via the sticky FAB) rather than a prescription for per-row CTAs — per-row CTAs on 20 rows would clash with the light-panel scan-density logic. Confirm; if per-row CTAs are wanted, the covers set and this requirement expand. Owner: Joshua / Tristan.
- Assumption: The light-panel surface and ink come from the existing `@theme` tokens (`--color-surface-inverse`, `--color-ink-inverse-primary`, `--color-ink-inverse-secondary`, `--color-outline-inverse`) already in `app/assets/css/main.css`. No new token is added by this story. If the builder finds a token is missing for a specific `{components.service-row}` detail (e.g. a light-panel `surface-raised` equivalent for alternating rows), surface a `Source conflict:` line rather than inventing a hex.
- Assumption: The chrome flip is scoped by giving the `services.vue` root wrapper `bg-surface-inverse` and setting local text colour tokens; the layout's outer `bg-surface-base` wrapper is not modified. If the builder finds the layout wrapper leaks through visibly (e.g. the sticky-nav backdrop creates a seam), surface a `Source conflict:` line and we'll add a route-meta `surface` flag to the layout.
- Assumption: The `{components.service-row}` pattern is implemented as inline Tailwind table markup on `/services`, matching the inline add-ons table on `/weddings` rather than extracting a new shared Vue component. If the pattern recurs on any v1 page besides `/services` (it does not in `EXPERIENCE.md`), extract later.
- Assumption: The closing CTA band copy is set via `definePageMeta({ closingBand: {...} })` on `/services`, matching the `/weddings` and planned `/music-videos` pattern — `Let's shoot.` headline, `Creative content. Real impact.` subhead, WhatsApp + email CTAs — and `showServiceArea: false` because the service-area line only belongs on Home.
