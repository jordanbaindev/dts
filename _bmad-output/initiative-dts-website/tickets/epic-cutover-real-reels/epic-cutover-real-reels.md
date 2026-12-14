---
tracker_id: ""
type: epic
title: "Real hero reels replace placeholders"
parent: "initiative-dts-website"
covers: ["CAP-3"]
okrs: ["OKR-1"]
invariants: ["INV-2", "INV-3", "INV-4", "INV-5"]
sources: []
companions:
  - website/EXPERIENCE.md
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
after: ["epic-v1-launch"]
refined: false
risk: medium
---

# Real hero reels replace placeholders

## Description

Replace the three placeholder hero reels (Home, Weddings, Music Videos) with the final transcoded cuts, each at ≤ 10 MB with 720p source and a VP9 / AV1 fallback via `<source>` tags, through a `git push` that triggers a normal Amplify build. The HeroReel component wiring from v1 stays unchanged; only the files at `public/reels/*.mp4` and their posters change.

## Outcome

Visitors see real D.T.S Media hero reels on the three reel-bearing pages while LCP stays within OKR-1 Good on 4G and every reel still honors poster fallback, muted autoplay, `playsinline`, and `prefers-reduced-motion`.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | LCP on mid-range Android/4G after real-reel swap | v1 LCP on placeholders | ≤ 3.5 s | ≤ 2.5 s | ≤ 2.0 s | WebPageTest sample after swap | TBD |

## Invariants

- **INV-2 — WhatsApp always reachable** (inherited): every reel-bearing page shall continue to present a visible or one-tap WhatsApp CTA after the swap.
- **INV-3 — Brand tokens have one source of truth** (inherited): any new poster or overlay styling shall come from semantic tokens, not hex literals.
- **INV-4 — Visual guardrails** (inherited): the real reels shall not autoplay with audio on.
- **INV-5 — Reduced-motion honored** (inherited): IF the user agent reports `prefers-reduced-motion: reduce`, THEN the real reels shall not autoplay.

## Done when

- The three real reels are served from `public/reels/` at their original paths, so no page-level code change is needed.
- Each reel file is ≤ 10 MB and plays on Chrome, Safari, and Firefox from a 4G connection.
- LCP on each reel-bearing page clears OKR-1 Good (≤ 2.5 s) in a post-swap WebPageTest sample.
- Poster fallback still renders on `prefers-reduced-motion: reduce` and on failed video load.
- The old placeholders are removed from the repo so the artifact size does not grow.

## Boundaries

- Non-goal: changing the HeroReel component or any page layout.
- Non-goal: adding new reels on pages that did not ship with one in v1.
- Non-goal: audio tracks (reels stay muted; `/music-videos` reel keeps its existing audio-toggle behavior from v1).
- Touch point: whichever transcoding pipeline the team uses to produce VP9/AV1; owner: this epic.

## References

- parent — _bmad-output/initiative-dts-website/initiative-dts-website.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, section "Post-launch cutovers — Cutover 2"
- design — website/EXPERIENCE.md, section hero-reel

## Notes

- Assumption: final cuts are supplied already color-graded and audio-balanced; this epic only transcodes and swaps, no editing work.
