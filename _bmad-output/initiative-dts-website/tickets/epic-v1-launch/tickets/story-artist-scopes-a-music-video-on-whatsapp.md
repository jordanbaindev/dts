---
id: 3
type: story
title: "Artist scopes a music video on WhatsApp"
parent: epic-v1-launch
covers: [E01-REQ-27, E01-REQ-28, E01-REQ-29, E01-REQ-30, E01-REQ-31, E01-REQ-32, E01-REQ-49, E01-REQ-50, E01-REQ-51, E01-REQ-52, E01-REQ-53]
okrs: []
invariants: [INV-2, INV-3, INV-4, INV-5]
context: [_bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md, website/DESIGN.md, website/EXPERIENCE.md]
after: [1]
refined: true
hitl: false
risk: medium
---

# Artist scopes a music video on WhatsApp

## Description

An artist lands on `/music-videos`, watches the reel-first hero (muted autoplay with hover-to-unmute audio toggle — the one page where audio can unmute, per `DESIGN.md` §Reel audio), reads the three production-tier cards, scans how-it-works and the add-ons strip, picks a tier, and starts a WhatsApp chat with the tier name prefilled. The page extends the existing `HeroReel` with an opt-in audio toggle and a tab-blur pause (both covered by E01-REQ-28 / E01-REQ-29) and reuses `PricingCard`, `WhatsappCta`, and the layout-driven closing CTA band unchanged.

## Requirements

### Music Videos page (`/music-videos`)

- **E01-REQ-27 — MV hero:** `/music-videos` shall render a reel-first hero with scrim, the `D.T.S MUSIC VIDEOS` eyebrow, the "Music videos that look like releases, not uploads." headline, the supporting line "Three production tiers scoped around your release — from one-location underground shoots to multi-day cinematic productions.", a WhatsApp primary CTA labeled "Scope your video on WhatsApp" prefilled with `Hi D.T.S Media, I want to scope a music video.`, and a "See tiers ↓" secondary CTA scrolling to the three-tier section.
- **E01-REQ-28 — MV hero audio toggle, muted by default:** the `/music-videos` hero `<video>` shall autoplay with `muted` set, shall render a hover-to-unmute toggle overlaid on the hero, and shall remain muted until the visitor activates that toggle; the toggle shall flip muted state without pausing or restarting playback.
- **E01-REQ-29 — Tab-blur pauses an unmuted MV hero:** IF the visitor has unmuted the `/music-videos` hero reel AND the browser tab blurs, THEN the reel shall pause so no audio plays on a hidden tab; re-focusing the tab shall not auto-resume (the visitor re-enters playback deliberately via the toggle).
- **E01-REQ-30 — Three MV tiers:** `/music-videos` shall render three `PricingCard` cards side-by-side on desktop and stacked on mobile for The Underground ($3,200 TTD), The Standard Professional ($6,000 TTD), and The Premium / Cinematic (From $12,000 TTD), each carrying the scope and deliverables from `EXPERIENCE.md#music-videos` §2 and a "Scope this tier →" CTA opening WhatsApp with `Hi D.T.S Media, I want to scope a [tier] music video.` prefilled using the tier's display name.
- **E01-REQ-30.1 — Premium "From" caption:** the Premium / Cinematic card shall render the caption `scope and crew confirmed per project` below its price in `{text-caption}` muted styling (reusing `PricingCard`'s `minTerm` slot).
- **E01-REQ-31 — MV how-it-works:** `/music-videos` shall render a four-step row with the copy from `EXPERIENCE.md#music-videos` §3 — (1) WhatsApp us the track + release date, (2) We build a treatment, (3) 50% deposit books the shoot days, (4) Shoot → edit → one revision round → delivery — in the same dark-surface + gold number-chip layout used on `/weddings`.
- **E01-REQ-32 — MV add-ons strip:** `/music-videos` shall render a compact add-ons strip with the four items from `EXPERIENCE.md#music-videos` §4 — Drone +$600 (included in Premium), Rush edit (72 hr) +25% on total, Additional location days (scoped per project), and the Raw-footage purchase note (quoted per project; raws remain property of D.T.S Media).

### Shared behaviour verified on `/music-videos`

- **E01-REQ-49 — Hero reel autoplay pattern:** the `/music-videos` hero `<video>` shall carry `muted`, `playsinline`, `loop`, `preload="metadata"`, and a poster `src` at `/reels/music-video-hero-poster.jpg`.
- **E01-REQ-50 — Poster first:** the `/music-videos` hero reel shall render its poster image immediately and swap in the video on `canplaythrough`.
- **E01-REQ-51 (INV-5) — Reduced-motion disables autoplay:** IF the user agent reports `prefers-reduced-motion: reduce`, THEN the `/music-videos` hero reel shall skip autoplay, keep the poster visible, and the hover-to-unmute toggle shall remain inert (no audio plays because no playback is running).
- **E01-REQ-52 — Image placeholder on failure:** IF an `<img>` on `/music-videos` fails to load, THEN the site shall render the gold aperture icon at 48 px with any adjacent caption preserved.
- **E01-REQ-53 — Decorative-reel ARIA:** the `/music-videos` hero `<video>` shall carry `aria-hidden="true"`; the audio toggle button itself shall carry a visible or `aria-label`'d accessible name (e.g. "Unmute hero reel" / "Mute hero reel") because it is interactive and thus not decorative.

## Invariants & Boundaries

- Binding invariants: `INV-2` (WhatsApp always reachable), `INV-3` (brand tokens have one source of truth), `INV-4` (no `#FFFFFF`, no synthesized italics, no audio-on autoplay — the toggle keeps the default muted, so initial playback is still silent; no palette-recoloured WhatsApp button), `INV-5` (reduced-motion honored).
- Must not change: the published surface of `/`, `/weddings`, `/packages`, or any other page — this story adds `/music-videos` only and extends the shared `HeroReel` with an opt-in audio toggle + tab-blur pause (both silent on every other page because the toggle only renders when the page opts in).
- Must not add: an audio toggle on the Home or Weddings hero; the Music Videos page is the only surface where `DESIGN.md` §Reel audio permits an unmute affordance.
- Must not add: audio-on autoplay — the hero shall still load muted; only the deliberate visitor action on the toggle unmutes playback.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-27 | Load `/music-videos` on the Amplify preview URL at 1440 × 900 | Reel-first hero with scrim, `D.T.S MUSIC VIDEOS` eyebrow, "Music videos that look like releases, not uploads." headline, supporting line, "Scope your video on WhatsApp" primary CTA, and "See tiers ↓" secondary CTA all visible above the fold | Manual on preview URL |
| E01-REQ-27 | Tap the hero WhatsApp primary CTA | WhatsApp opens with `Hi D.T.S Media, I want to scope a music video.` prefilled | Manual on mobile |
| E01-REQ-27 | Tap the "See tiers ↓" secondary CTA | Viewport scrolls to the three-tier section | Manual |
| E01-REQ-28 | Load `/music-videos` and let the hero play | Reel autoplays silently (DevTools Media panel reports `muted = true`); an unmute toggle is overlaid on the hero | Manual + DevTools Media |
| E01-REQ-28 | Activate the hover-to-unmute toggle | `muted` flips to `false` on the hero `<video>`; playback continues at the same timestamp (no seek-to-zero, no pause) | DevTools Media panel + DOM check |
| E01-REQ-28 | Activate the toggle a second time | `muted` flips back to `true` without pause or restart | DevTools Media panel |
| E01-REQ-29 | Unmute the hero, then switch to another browser tab (visibilitychange → hidden) | Hero `<video>` pauses (`paused = true`) | DevTools Media panel |
| E01-REQ-29 | Return to the `/music-videos` tab | Hero does not auto-resume; visitor must use the toggle or click the hero to restart (no audio plays until the visitor acts) | Manual |
| E01-REQ-30 | Scroll to the three-tier section | Three `PricingCard`s render with prices `$3,200 TTD`, `$6,000 TTD`, `From $12,000 TTD`, the tier names "The Underground", "The Standard Professional", "The Premium / Cinematic", and scope + deliverables matching `EXPERIENCE.md#music-videos` §2 | Manual |
| E01-REQ-30 | Tap each tier card's "Scope this tier →" CTA | WhatsApp opens with `Hi D.T.S Media, I want to scope a The Underground music video.`, `… a The Standard Professional music video.`, or `… a The Premium / Cinematic music video.` prefilled (or the agreed tier-name form per the Open question in Notes) | Manual on mobile |
| E01-REQ-30.1 | Inspect the Premium / Cinematic card | The caption `scope and crew confirmed per project` renders below the price in muted caption styling (`PricingCard` `minTerm` slot) | Manual + DOM check |
| E01-REQ-31 | Scroll to how-it-works | Four steps render on dark surface with gold number chips in the order track + release date → treatment → deposit → shoot/edit/one-revision/delivery, matching `EXPERIENCE.md` copy | Manual |
| E01-REQ-32 | Scroll to the add-ons strip | Four items render covering Drone +$600 (Premium-included note), Rush edit +25%, Additional location days (per project), and the Raw-footage purchase note | Manual |
| E01-REQ-49, 50 | Load `/music-videos` with 4G throttling | Poster `/reels/music-video-hero-poster.jpg` renders first; the hero `<video>` carries `muted`, `playsinline`, `loop`, `preload="metadata"`; video becomes visible after `canplaythrough` | DevTools Network + Elements |
| E01-REQ-51, INV-5 | Enable `prefers-reduced-motion: reduce` in DevTools, reload `/music-videos` | Hero reel does not autoplay; poster stays visible; the audio toggle is either hidden or inert (no audio plays because nothing is playing); page scrolls normally | DevTools Emulation + Manual |
| E01-REQ-52 | Block the `/music-videos` hero poster request via DevTools | Gold aperture placeholder at 48 px renders on a `surface-raised` block in its place | DevTools request-block |
| E01-REQ-53 | Inspect the `/music-videos` hero `<video>` and audio-toggle button | `<video>` carries `aria-hidden="true"`; the toggle button has a non-empty accessible name via visible text or `aria-label` | DOM check |
| INV-2 | Audit `/music-videos` on mobile and desktop viewports | A WhatsApp CTA with `href` starting `https://wa.me/18683788364` is reachable in ≤ 2 taps from the initial viewport at every supported breakpoint | Manual audit + DOM check |
| INV-3, INV-4 | Inspect `/music-videos` styles | No hex literals outside the Tailwind `@theme` block; no `#FFFFFF`; no synthesized italics on display or body type; WhatsApp button keeps the brand green, not a palette recolor | `rg "#[Ff]{3,6}" app/pages/music-videos.vue app/components/HeroReel.vue` + Manual |
| Closing CTA | Scroll to the bottom of `/music-videos` | The shared closing CTA band renders with `GOT A RELEASE COMING?` eyebrow, `Lock a shoot day before your date books up.` headline, `Underground slots can turn around in two weeks. Cinematic productions need 4–8 weeks of pre.` subhead, a WhatsApp primary CTA, and an email secondary CTA | Manual |

Verify: On the Amplify preview URL for the S1.3 branch, a visitor on a mid-range Android profile over 4G lands on `/music-videos`, scrolls through hero → three tiers → how-it-works → add-ons → closing CTA, taps the Standard Professional card's "Scope this tier →" CTA, and lands in WhatsApp with the Standard Professional tier name prefilled; hovering the hero toggle unmutes audio without seeking to zero, and switching browser tabs pauses the reel so no audio plays on a hidden tab. `prefers-reduced-motion: reduce` disables the hero autoplay without breaking the page.

## References

- parent — _bmad-output/initiative-dts-website/tickets/epic-v1-launch/epic-v1-launch.md
- design — website/DESIGN.md
- design — website/EXPERIENCE.md#music-videos
- design — website/EXPERIENCE.md#states--empty-loading-error-offline
- design — website/EXPERIENCE.md#global-components-nav-footer-sticky-cta
- design — website/EXPERIENCE.md#accessibility--responsive-rules

## Notes

- Open question: Hero primary-CTA prefill text. EXPERIENCE.md §Done when uses the per-tier form `Hi D.T.S Media, I want to scope a [tier] music video.`, which is tier-specific. For the hero (which isn't tied to a tier yet), this story proposes the neutral form `Hi D.T.S Media, I want to scope a music video.` — confirm before shipping, or supply an alternative (e.g. echoing the "track + release date" cue from §How it works). Owner: Joshua / Tristan. Lands during S1.3 build.
- Open question: Tier-name grammar in the prefill — `… scope a The Underground music video.` reads awkwardly because "The" is baked into the tier name. Candidate forms: strip the leading article (`… scope an Underground music video.`), or use a shorter display label per card (Underground / Standard Professional / Cinematic). Owner: Joshua / Tristan; needed before the tier-card prefill lands. If declined, the verbatim tier-name form from EXPERIENCE.md ships.
- Assumption: `HeroReel` gains an opt-in `audioToggle?: boolean` prop (default `false`) and, when set, renders the hover-to-unmute button plus wires a `visibilitychange` listener that pauses playback on tab hidden. Every existing caller (Home, Weddings) omits the prop and keeps today's silent behaviour; the reduced-motion gate still short-circuits before any toggle renders. If the builder finds this API shape doesn't fit (e.g. the toggle must be slotted for layout reasons), surface it as a `Source conflict:` line rather than editing a shared component silently.
- Assumption: Music video hero reel ships as a poster-only placeholder (same v1 pattern as Home and Weddings); `scripts/gen-placeholders.mjs` gains a `music-video-hero-poster.jpg` entry, is run once, and the resulting file is committed under `public/reels/`. The real reel swap is `epic-cutover-real-reels` (CAP-3).
- Assumption: The existing `PricingCard`'s `minTerm` prop is the correct slot for the Premium "scope and crew confirmed per project" caption (muted caption styling, below the price). If `PricingCard`'s API doesn't fit the rendering `EXPERIENCE.md` specifies, surface a `Source conflict:` line.
- Assumption: Closing CTA band copy is set via `definePageMeta({ closingBand: {...} })` on `/music-videos`, matching the `/weddings` pattern; `showServiceArea: false` because the service-area line only belongs on Home (round-1 lesson carried from S1.1 #15).
