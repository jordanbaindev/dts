---
tracker_id: ""
type: epic
title: "v1.1 analytics (conditional)"
parent: "initiative-dts-website"
covers: ["CAP-5"]
okrs: ["OKR-1"]
invariants: ["INV-1"]
sources: []
companions:
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
after: ["epic-v1-launch"]
refined: false
risk: low
---

# v1.1 analytics (conditional)

## Description

Add a cookieless analytics provider (e.g., Plausible) if a concrete measurement need surfaces after launch (OQ-1 reopens). Scope is a one-line script tag in `app.vue` plus a CSP update to allow the provider's host and beacon endpoint. No cookies, no PII, no change to the footer-level privacy line. This epic stays dormant until the user explicitly decides to measure something specific.

## Outcome

If and only if OQ-1 reopens with a specific measurement question, the site reports the chosen metric to a cookieless analytics endpoint and the CSP is updated to allow it, without changing the "no cookies, no personal data" posture.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | LCP regression after analytics beacon | v1 LCP | ≤ 3.5 s | ≤ 2.5 s | ≤ 2.0 s | WebPageTest sample after enable | TBD |

## Invariants

- **INV-1 — Zero backend secrets** (inherited): the analytics integration shall not place any API key, token, or credential in the deployed bundle.

## Done when

- A specific measurement question from Joshua/Tristan is recorded as a Decision in this epic's Notes (otherwise the epic stays dormant).
- The chosen provider is cookieless and complies with INV-1.
- CSP `script-src` and `connect-src` include the provider's hosts only.
- LCP after enable clears OKR-1 Passable (≤ 3.5 s).
- Footer privacy line is updated only if the provider's posture requires it (e.g., a vendor that does set cookies would reopen the cookie-banner decision; that provider is then rejected).

## Boundaries

- Non-goal: enabling analytics in v1 (OQ-1 is Resolved at launch — None in v1).
- Non-goal: any cookied analytics provider (Google Analytics, Hotjar, or any vendor that sets cookies).
- Non-goal: a dedicated privacy page (single footer line stays sufficient as long as the provider is cookieless).
- Non-goal: server-side telemetry or custom dashboards (overkill for a brochure).
- Touch point: whichever cookieless analytics vendor is chosen; owner: this epic.

## References

- parent — _bmad-output/initiative-dts-website/initiative-dts-website.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, section "Post-launch cutovers — Cutover 4" and "Open questions — OQ-1 Resolved"

## Notes

- Open question: OQ-1 reopen trigger — what specific measurement question would reopen this (e.g., "which package tier is viewed most")? Owner: Joshua/Tristan; this epic stays dormant until answered.
- Assumption: a provider whose site ID is public (Plausible pattern) satisfies INV-1 even though a site ID appears in the deployed bundle, because a public site ID is not a secret; a provider that requires a secret token in client code violates INV-1 and is rejected.
- Assumption: Plausible is the default candidate (self-hostable cookieless pattern); confirm at pickup if a different provider is preferred.
