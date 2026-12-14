---
tracker_id: ""
type: epic
title: "Custom domain cutover with ACM TLS"
parent: "initiative-dts-website"
covers: ["CAP-2"]
okrs: ["OKR-3"]
invariants: ["INV-1", "INV-2"]
sources: []
companions:
  - _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md
after: ["epic-v1-launch"]
refined: false
risk: low
---

# Custom domain cutover with ACM TLS

## Description

Point the chosen production domain (OQ-2) at Amplify, auto-provision the ACM TLS certificate, verify the site on `www.<domain>`, and switch the primary from `amplifyapp.com` without re-shipping v1. This is a configuration cutover triggered when Joshua and Tristan pick and register a domain; no code change in the Nuxt app.

## Outcome

Visitors who type or share the production domain land on the same v1 build over HTTPS, and `amplifyapp.com` still resolves as a fallback so inbound links do not break.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-3 | Monthly hosting cost after cutover | $1–3 on amplifyapp.com | ≤ $25 USD | ≤ $5 USD | ≤ $2 USD | AWS billing month after cutover | TBD |

## Invariants

- **INV-1 — Zero backend secrets** (inherited): the cutover shall not introduce runtime secrets on the site.
- **INV-2 — WhatsApp always reachable** (inherited): the cutover shall not disturb the WhatsApp CTA on any page.

## Done when

- The production domain resolves to the same Amplify build over HTTPS with an ACM-issued certificate.
- HTTP → HTTPS redirect is enforced at the edge.
- HSTS header is served with a 1-year max-age on the custom domain.
- Monthly hosting cost after cutover clears OKR-3 Good (≤ $5 USD).
- `amplifyapp.com` continues to serve the same build as a fallback.

## Boundaries

- Non-goal: anything that requires rebuilding or re-shipping the Nuxt app.
- Non-goal: moving to a non-Amplify host.
- Non-goal: picking the domain name (OQ-2 is owned by Joshua/Tristan).
- Touch point: Route 53 or external registrar DNS; owner: this epic.
- Touch point: AWS Certificate Manager (ACM); owner: this epic.

## References

- parent — _bmad-output/initiative-dts-website/initiative-dts-website.md
- rfc — _bmad-output/initiative-dts-website/solution-design-dts-website/solution-design-dts-website.md, section "Post-launch cutovers — Cutover 1"

## Notes

- Open question: OQ-2 Production custom domain (`dtsmedia.com` / `downtoshoot.co.tt` / `dts.media` / other) — owner Joshua/Tristan; this epic cannot start until OQ-2 is settled and the domain is registered.
- Assumption: Amplify ACM auto-provision still covers the chosen TLD at zero marginal cost; verify at cutover.
