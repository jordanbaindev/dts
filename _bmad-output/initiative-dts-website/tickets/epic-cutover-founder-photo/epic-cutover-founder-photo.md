---
tracker_id: ""
type: epic
title: "Real founder photo replaces placeholder"
parent: "initiative-dts-website"
covers: ["CAP-4"]
okrs: []
invariants: ["INV-3", "INV-4"]
sources: []
companions:
  - website/EXPERIENCE.md
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
after: ["epic-v1-launch"]
refined: false
risk: low
---

# Real founder photo replaces placeholder

## Description

Replace the placeholder founder lockup with the shot-and-edited Joshua + Tristan photo via a `git push` that triggers a normal Amplify build, keeping the same slot, dimensions, and semantic tokens from v1.

## Outcome

The founder lockup shows the real Joshua + Tristan photo wherever `EXPERIENCE.md` calls for it, without any layout or token change.

## OKRs

_No new OKRs — the cutover re-measures OKR-1 only as a regression check._

## Invariants

- **INV-3 — Brand tokens have one source of truth** (inherited): any new overlay or caption styling shall come from semantic tokens, not hex literals.
- **INV-4 — Visual guardrails** (inherited): the photo overlay shall not use `#FFFFFF` or synthesized italics.

## Done when

- The real founder photo replaces the placeholder at its existing path(s) in `public/` and renders at the same slot.
- Alt text is updated to describe the real photo.
- LCP on any page that hosts the founder photo stays within OKR-1 Passable after the swap.

## Boundaries

- Non-goal: layout or token changes.
- Non-goal: shooting or retouching the photo (that work happens upstream of this epic).
- Touch point: founder photo asset (final edited JPEG/WebP); owner: this epic consumes it.

## References

- parent — _bmad-output/initiative-dts-website/initiative-dts-website.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, section "Post-launch cutovers — Cutover 3"
- design — website/EXPERIENCE.md

## Notes

- Assumption: a single founder photo (not a gallery) is the target; confirm at pickup.
