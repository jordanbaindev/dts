---
id: 2
type: story
title: "Couple locks a wedding date on WhatsApp"
parent: epic-v1-launch
covers: [E01-REQ-19, E01-REQ-20, E01-REQ-21, E01-REQ-22, E01-REQ-23, E01-REQ-24, E01-REQ-25, E01-REQ-26, E01-REQ-49, E01-REQ-50, E01-REQ-51, E01-REQ-52, E01-REQ-53]
okrs: []
invariants: [INV-2, INV-3, INV-4, INV-5]
context: [_bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md, website/DESIGN.md, website/EXPERIENCE.md]
after: [1]
refined: true
hitl: true
risk: medium
---

# Couple locks a wedding date on WhatsApp

## Description

A couple comparing vendors lands on `/weddings`, reads the reel-first hero and the four-package comparison, scans inclusions, add-ons, how-it-works, the deposit-and-dates band, and the three-question FAQ-lite, picks a package, and starts a WhatsApp chat with the package name and the wedding-date placeholder prefilled. HITL touchpoint: a person confirms the flagship-badge wording (OQ-5) before the page ships.

## Requirements

### Weddings page (`/weddings`)

- **E01-REQ-19 — Weddings hero:** `/weddings` shall render a reel-first hero with scrim, the `D.T.S WEDDINGS` eyebrow, the "Your day. Shot like a film." headline, the supporting line from `EXPERIENCE.md#weddings`, a WhatsApp primary CTA prefilled with `Hi D.T.S Media, I want to lock a wedding date for [date].`, and a "See packages ↓" secondary CTA scrolling to the package table.
- **E01-REQ-20 — Four wedding packages:** `/weddings` shall render four pricing cards (Budget Solo Shoot $2,800 TTD, Essential Bundle $4,000 TTD, Classic $6,500 TTD, Premium $11,000 TTD) with hours, crew, deliverables, and a "Book this package →" CTA opening WhatsApp with the package name prefilled.
- **E01-REQ-21 — Flagship badge:** the Weddings Premium card shall carry a gold pill badge in its top-right whose text is the Decision recorded for OQ-5.
- **E01-REQ-22 — Wedding inclusions:** `/weddings` shall render the five "What's included in every wedding booking" checklist items from `EXPERIENCE.md#weddings` (50% deposit, one revision round, Greater POS / Chaguanas / Arima on-location crew, on-or-before delivery, online gallery).
- **E01-REQ-23 — Wedding add-ons:** `/weddings` shall render the five-row add-on table (extra hour +$350, extra operator +$700, drone +$600 with Premium note, second event day +$2,500, rush edit +$450 or 25%).
- **E01-REQ-24 — Wedding how-it-works:** `/weddings` shall render the four-step row (WhatsApp → 50% deposit → plan → delivery) with the copy from `EXPERIENCE.md#weddings`.
- **E01-REQ-25 — Deposit & dates band:** `/weddings` shall render the five-clause terms band (deposits non-refundable, 30+ day reschedule free, cancellations <14 days forfeit, weather reschedule, commercial-use permission).
- **E01-REQ-26 — Wedding FAQ-lite:** `/weddings` shall render three Q/A pairs (raws, travel beyond POS, moving the date) stacked without an accordion.

### Shared behaviour verified on `/weddings`

- **E01-REQ-49 — Hero reel autoplay pattern:** the `/weddings` hero `<video>` shall carry `muted`, `playsinline`, `loop`, `preload="metadata"`, and a poster `src` under `public/reels/`.
- **E01-REQ-50 — Poster first:** the `/weddings` hero reel shall render its poster image immediately and swap in the video on `canplaythrough`.
- **E01-REQ-51 (INV-5) — Reduced-motion disables autoplay:** IF the user agent reports `prefers-reduced-motion: reduce`, THEN the `/weddings` hero reel shall skip autoplay and keep the poster visible.
- **E01-REQ-52 — Image placeholder on failure:** IF an `<img>` on `/weddings` fails to load, THEN the site shall render the gold aperture icon at 48 px with any adjacent caption preserved.
- **E01-REQ-53 — Decorative-reel ARIA:** the `/weddings` hero `<video>` shall carry `aria-hidden="true"`.

## Invariants & Boundaries

- Binding invariants: `INV-2` (WhatsApp always reachable), `INV-3` (brand tokens have one source of truth), `INV-4` (visual guardrails — no `#FFFFFF`, no synthesized italics, no audio-on autoplay, no palette-recoloured WhatsApp button), `INV-5` (reduced-motion honored).
- Must not change: the published surface of `/`, `/packages`, or any other page in `EXPERIENCE.md` — this story adds `/weddings` only and reuses the existing global shell, `HeroReel`, `PricingCard`, `ImageWithFallback`, `ClosingCtaBand`, and `WhatsappCta` components without altering their APIs.
- Must not add: audio-unmute affordance — unlike `/music-videos` (S1.3), the Weddings hero stays muted at all times; the audio toggle described in `EXPERIENCE.md#weddings` is deferred to S1.3's reel pattern reuse.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-19 | Load `/weddings` on the Amplify preview URL | Reel-first hero with scrim, `D.T.S WEDDINGS` eyebrow, "Your day. Shot like a film." headline, supporting line, WhatsApp primary CTA, "See packages ↓" secondary CTA all visible above the fold on 1440 × 900 | Manual on preview URL |
| E01-REQ-19 | Tap the hero WhatsApp primary CTA | WhatsApp opens with `Hi D.T.S Media, I want to lock a wedding date for [date].` prefilled | Manual on mobile |
| E01-REQ-19 | Tap the "See packages ↓" secondary CTA | Viewport scrolls to the four-package comparison section | Manual |
| E01-REQ-20 | Scroll to the package comparison on `/weddings` | Four cards render with prices $2,800 / $4,000 / $6,500 / $11,000 TTD, correct hours, crew, deliverables, and a "Book this package →" CTA each | Manual |
| E01-REQ-20 | Tap each package card's "Book this package →" CTA | WhatsApp opens with the package name prefilled (e.g. `(Premium)` or the package label from the card) | Manual on mobile |
| E01-REQ-21 | Inspect the Premium package card | A gold pill badge sits in the top-right whose text matches the OQ-5 Decision recorded in Notes | Manual + Notes check |
| E01-REQ-22 | Scroll past the package cards | Five checklist items render verbatim from `EXPERIENCE.md#weddings` | Manual |
| E01-REQ-23 | Scroll to the add-ons section | Five-row table renders with the rates `+$350`, `+$700`, `+$600`, `+$2,500`, `+$450 (or 25%)` | Manual |
| E01-REQ-24 | Scroll to how-it-works | Four steps render on dark surface with gold number chips in the order WhatsApp → deposit → plan → delivery | Manual |
| E01-REQ-25 | Scroll to the deposit-and-dates band | Five clauses render verbatim covering deposits, rescheduling (30+ days free, <30 days $500 fee), cancellations (<14 days forfeit), weather reschedule, and commercial-use permission | Manual |
| E01-REQ-26 | Scroll to the FAQ-lite | Three Q/A pairs render stacked without an accordion, matching the raws / travel / date-move copy | Manual |
| E01-REQ-49, 50 | Load `/weddings` with 4G throttling | Poster image renders first; the hero `<video>` carries `muted`, `playsinline`, `loop`, `preload="metadata"`; video becomes visible after `canplaythrough` | DevTools Network + Elements |
| E01-REQ-51, INV-5 | Enable `prefers-reduced-motion: reduce` in DevTools, reload `/weddings` | Hero reel does not autoplay; poster stays visible; page scrolls normally | DevTools Emulation |
| E01-REQ-52 | Block the Weddings hero poster request via DevTools | Gold aperture placeholder at 48 px renders on a `surface-raised` block in its place | DevTools request-block |
| E01-REQ-53 | Inspect the `/weddings` hero `<video>` | `aria-hidden="true"` attribute present | DOM check |
| INV-2 | Audit `/weddings` on mobile and desktop viewports | A WhatsApp CTA with `href` starting `https://wa.me/18683788364` is reachable in ≤ 2 taps from the initial viewport at every supported breakpoint | Manual audit + DOM check |
| INV-3, INV-4 | Inspect `/weddings` styles | No hex literals outside the Tailwind `@theme` block; no `#FFFFFF`; no synthesized italics on display or body type; WhatsApp button keeps the brand green, not a palette recolor | `rg "#[Ff]{3,6}" app/pages/weddings.vue` + Manual |
| Closing CTA | Scroll to the bottom of `/weddings` | The shared closing CTA band renders with `READY TO LOCK YOUR DATE?` eyebrow, `Dates fill fast between December and April.` headline, subhead, WhatsApp primary, and email secondary CTAs | Manual |

Verify: On the Amplify preview URL for the S1.2 branch, a visitor on a mid-range Android profile over 4G lands on `/weddings`, scrolls through hero → packages → inclusions → add-ons → how-it-works → deposit terms → FAQ-lite → closing CTA, taps the Premium package's "Book this package →" CTA, and lands in WhatsApp with the Premium package name prefilled; `prefers-reduced-motion: reduce` disables the hero autoplay without breaking the page.

## References

- parent — _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md#weddings
- design — website/EXPERIENCE.md#states--empty-loading-error-offline
- design — website/EXPERIENCE.md#global-components-nav-footer-sticky-cta
- design — website/EXPERIENCE.md#accessibility--responsive-rules
- design — website/EXPERIENCE.md#open-questions

## Notes

- Open question: OQ-5 Flagship badge wording on the Weddings Premium card — `FLAGSHIP` vs `MOST BOOKED` — owner Joshua / Tristan; needed Day 3 of v1 sprint; default per `EXPERIENCE.md#open-questions` is `FLAGSHIP` (avoids any factual claim). Confirm before `/weddings` ships; a `Decision:` line here settles REQ-21.
- Assumption: the existing `HeroReel`, `PricingCard`, `ImageWithFallback`, `WhatsappCta`, and `ClosingCtaBand` components from S1.1 are reused without API changes; if the builder finds an API change is needed to render a package card's deliverables list or the flagship pill, surface it as a `Source conflict:` line rather than editing the shared component silently.
- Assumption: wedding hero reel ships as placeholder `public/reels/weddings-hero-placeholder.mp4` with a matching poster under `public/reels/`; the real reel swap is epic-cutover-real-reels (CAP-3).
