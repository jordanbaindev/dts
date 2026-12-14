---
title: "D.T.S Media Website — Technical Solution Design"
template: solution-design
version: 1.0.0
category: decisions
description: "Human-facing technical RFC and proposal for ARB, partner team, or client sign-off."
not_for: "Terse coding-agent build substrate (`arch-spine`); recording a single settled choice (`decision-record`); comparing outside vendors (`tech-evaluation`)."
agents: [bmad-agent-architect]
facilitation_order: [problem-and-constraints, options-considered, proposed-solution, integration-and-data-flows, operational-and-security-posture, rollout-and-risks, cost-and-effort, open-questions, executive-summary]
guidance: /home/admin/.agents/skills/bmod-method/doc-templates/guidance-method.md
rubric: /home/admin/.agents/skills/bmod-method/doc-templates/rubric-architecture.md
status: final
created: "2026-12-14"
updated: "2026-12-14"
view: offer
mode: freeform
sources:
  - website/DESIGN.md
  - website/EXPERIENCE.md
  - docs/brand assets/
  - docs/business info/
  - https://nuxt.com/docs/4.x/getting-started/installation
  - https://nuxt.com/docs/4.x/guide/concepts/rendering
  - https://tailwindcss.com/docs/installation
  - https://nitro.build/deploy/providers/aws-amplify
---

<!-- The template, from /home/admin/.agents/skills/bmod-method/doc-templates/template-solution-design.md. -->

# D.T.S Media Website — Technical Solution Design

## Table of Contents

- [Executive summary](#executive-summary)
- [Problem and constraints](#problem-and-constraints)
- [Options considered](#options-considered)
- [Proposed solution](#proposed-solution)
- [Integration and data flows](#integration-and-data-flows)
- [Operational and security posture](#operational-and-security-posture)
- [Rollout and risks](#rollout-and-risks)
- [Cost and effort](#cost-and-effort)
- [Open questions](#open-questions)

## Executive summary

D.T.S Media needs a six-page marketing and booking brochure website live within one calendar week, converting three audiences (brands, couples, artists) into WhatsApp conversations. UX and visual system are already final in [`DESIGN.md`](../../website/DESIGN.md) and [`EXPERIENCE.md`](../../website/EXPERIENCE.md); this RFC owns stack, hosting, integrations, and operational posture.

**Recommended design.** Build the site as a **Nuxt 4 + Tailwind v4 static site** (`nuxt generate` → `.output/public/`), serve from **AWS Amplify Hosting + CloudFront** on the default `amplifyapp.com` subdomain for v1, and treat the custom production domain as a post-launch cutover. No backend, no Lambda, no analytics, no cookies. One runtime third-party (Elfsight Instagram Feed Lite) on the Home page, with a static fallback. All CTAs are deep links to WhatsApp, email, phone, and Instagram.

**Why it beat the alternatives.** SSG was chosen over SSR / hybrid because the entire site is brochure content with zero per-visitor state — SSR would buy optionality we have no concrete plan to use at a monthly cost of Lambda invocations and cold-starts, when the site has nothing to render dynamically. Nuxt was the user's chosen framework; Astro and plain HTML would clear the OKRs equally well but team familiarity with Vue tips the call to Nuxt. The alternatives are steelmanned in full under [Options considered](#options-considered).

**Trade-offs accepted for the 7-day window.** V1 ships on `amplifyapp.com` (not a custom domain), with **placeholder hero reels** (real reels swap in via `git push` once transcoded), **fallback founder lockup** (real photo swaps in later), **no analytics** (reopens in v1.1 if a measurement need surfaces), and **one site-wide fallback Open-Graph image** (per-page OG later). All of these are structured as reversible post-launch cutovers with one-click Amplify rollback. The site is conversion-capable on `amplifyapp.com` from launch — WhatsApp CTAs work identically regardless of host domain.

**Cost and risk headline.** Monthly infrastructure cost at expected year-1 traffic: **~$1–3/month** on `amplifyapp.com`, **~$1.50–3.50/month** after Cutover 1 to a custom domain. Both clear OKR-3's "Good" band ($5). Largest technical risks are hero-reel file size (mitigated: real reels are a post-launch cutover with a ≤ 10 MB target), Amplify SSR misconfiguration (mitigated: `amplify.yml` pins `framework: WEB`), and 7-day sprint slippage (mitigated: each day's end is independently shippable).

**Sign-off requested from:** Joshua + Tristan (go/no-go on stack, cost, launch window, and the deferred-cutovers trade-off). Sally (UX Designer) consulted to confirm the stack honors [`DESIGN.md`](../../website/DESIGN.md) + [`EXPERIENCE.md`](../../website/EXPERIENCE.md) faithfully. No ARB involved — single-team app.


## Problem and constraints

D.T.S Media — a Trinidad & Tobago video production and content creation studio (Joshua & Tristan) — needs a six-page marketing and booking website that converts three audiences (brands buying monthly retainers, couples booking weddings, artists booking music videos) into WhatsApp conversations. Visual system and page-by-page UX are already final in [`website/DESIGN.md`](../../website/DESIGN.md) and [`website/EXPERIENCE.md`](../../website/EXPERIENCE.md); this document owns the stack, build, host, integrations, and operational posture only.

**Business drivers.** Hard target: **public launch within ~7 days of RFC sign-off** (2026-12-15 to 2026-12-21 window). This is an aggressive window the user has consciously chosen; it constrains several decisions below. Mobile traffic will dominate (TT audience); reel-heavy pages must feel fast on 4G. Primary conversion is a WhatsApp deep link, not a form submission, so there is nothing to collect server-side.

**Scope.**

- **In scope for v1 (launch within 7 days):** six static pages (`/`, `/weddings`, `/music-videos`, `/services`, `/packages`, `/contact`), one 404 page, one Instagram feed embed on `/`, placeholder hero reels on three pages with poster fallbacks, brand-token-driven styling, SEO/Open-Graph metadata with a single site-wide fallback OG image, Amplify hosting on its default `amplifyapp.com` subdomain.
- **Out of scope for v1 (deferred to post-launch cutovers):** custom production domain + ACM TLS (deferred until domain is selected and DNS has propagated — see Rollout § Cutover 1), real transcoded hero reels (swap-in via git push once cuts land — Cutover 2), real founder photo (Cutover 3), analytics (deferred to v1.1 if a measurement need surfaces — see OQ-1).
- **Out of scope (explicit non-goals, not deferred):** forms, accounts, server-side booking, CMS backend, payments, admin UI, blog (deferred — can slot under `/journal/[slug]` later as a separate engagement), WCAG AA certification (we hold a baseline per [`EXPERIENCE.md` Accessibility posture](../../website/EXPERIENCE.md#accessibility-posture), not a signed audit), cookie banner / detailed privacy page (no cookies, no analytics, nothing to disclose beyond a minimal "we don't collect personal data" line in the footer).

**Binding invariants** (`INV-N`) — these must not be violated by any choice below:

- **INV-1 — Zero backend secrets:** the site must not hold API keys, tokens, or credentials at runtime. If an integration (future analytics, future CMS) needs a secret, it is added through a build-time or client-side vendor, not an app server owned by D.T.S.
- **INV-2 — WhatsApp is always reachable:** on every page, at every viewport, a CTA pointing at `wa.me/18683788364` must be either visible or one tap away in the nav/FAB. Breaking this violates the entire conversion thesis in `EXPERIENCE.md`.
- **INV-3 — Brand tokens have one source of truth:** no hex literals outside the Tailwind theme (or `@theme` CSS block); component styles reference semantic tokens that map 1:1 to [`DESIGN.md`](../../website/DESIGN.md).
- **INV-4 — No `#FFFFFF`, no synthesized italics, no audio-on autoplay, no palette-recolored WhatsApp button:** carried verbatim from [`DESIGN.md` Do's and Don'ts](../../website/DESIGN.md#dos-and-donts).
- **INV-5 — Reduced-motion is honored:** `prefers-reduced-motion: reduce` kills autoplay reels, hover lifts, scroll bounces. The poster still shows.

**Target OKRs** (numeric bounds the architecture must clear at launch, measured on a mid-range Android on 4G in Port of Spain):

- **OKR-1 — Largest Contentful Paint:** Passable ≤ 3.5 s, Good ≤ 2.5 s. [ASSUMPTION: thresholds from Core Web Vitals; confirm if a different target applies.]
- **OKR-2 — Total JavaScript on first page (compressed, before user interaction):** Passable ≤ 150 kB, Good ≤ 90 kB. Rules out JS-heavy frameworks and limits what the IG embed can cost us.
- **OKR-3 — Monthly hosting cost at expected traffic (≤ 10k visitors/month in year 1):** Passable ≤ $25 USD, Good ≤ $5 USD. Rules out any always-on compute.
- **OKR-4 — Time from `git push` to live on production:** Passable ≤ 10 min, Good ≤ 5 min. Rules out multi-stage custom build pipelines.
- **OKR-5 — WhatsApp CTA is reachable from any page in ≤ 2 taps** (nav CTA + mobile FAB satisfies this; carried from `EXPERIENCE.md` done-when criteria).
- **OKR-6 — v1 shipped on an `amplifyapp.com` subdomain within 7 calendar days of this document's sign-off.** The scope boundary that makes the launch date meet-able; everything below works backward from this.

**Existing constraints from the UX layer** (do not reopen here):

- Dark-first chrome; light panels only on `/services` body and photography galleries.
- Hero reels muted autoplay, `playsinline`, poster fallback, `prefers-reduced-motion` honored.
- `preload="metadata"` on video, `loading="eager"` above-fold images, `loading="lazy"` below-fold.
- One `h1` per page; eyebrows are `<p class="eyebrow">`, not headings.

## Options considered

Two architectural forks were weighed before drafting this proposal. Both are recorded here because future contributors must be able to see what was ruled out and why.

### Fork A — Render mode

```mermaid
flowchart LR
  subgraph SSG [SSG via nuxt generate — CHOSEN]
    A1[git push] --> A2[Amplify build runs nuxt generate]
    A2 --> A3[.output/public = static HTML + assets]
    A3 --> A4[CloudFront edge]
    A4 --> A5[Browser]
  end
  subgraph SSR [SSR on Amplify Lambda]
    B1[git push] --> B2[Amplify build runs nuxt build]
    B2 --> B3[Lambda handler + static assets]
    B3 --> B4[Lambda cold-start per uncached route]
    B4 --> B5[Browser]
  end
```

| Option | Strengths | Costs & risks | OKR/INV fit |
|---|---|---|---|
| **SSG — `nuxt generate` (chosen)** | Zero server runtime; every page is a file on CloudFront. Instant TTFB after cache fill. Trivial rollback (serve the previous commit's static bundle). No cold starts. No runtime secrets possible (INV-1 free). | Can't do per-request personalization or dynamic routes; blog or CMS additions later need a rebuild on content change. Not a cost for this brochure — rebuilds take < 2 min at 6 pages. | Clears OKR-1 (LCP), OKR-3 (cost → $0 beyond Amplify's static price), OKR-4 (fast deploys). INV-1 trivially held. |
| **SSR — Nuxt server on Amplify Lambda** | Dynamic routes possible, per-request rendering, server-only secrets feasible later. Amplify Nitro `aws-amplify` preset handles the plumbing. | Cold starts ~300–800 ms on first request; pay-per-invocation at ~$0.20/million + Lambda duration; more surface for SRE errors (Lambda misconfig, Node version drift). Nothing in `EXPERIENCE.md` needs this today. | Risks OKR-1 at cold-start boundary; risks OKR-3 as traffic grows unpredictably; unnecessary complexity for INV-1. |
| **Hybrid — SSR default with per-route `prerender: true`** | Keeps the door open for a future `/journal/*` dynamic section with low effort. Nuxt route rules make this one-line. | More knobs to get wrong; Amplify preset must be configured right; the current site has zero dynamic routes, so hybrid is paying the SSR tax for nothing. | Same risks as SSR for current scope; attractive only if a dynamic section lands in v1.1. |

**Why SSG wins.** The entire site is brochure content — six pages, zero per-visitor state, zero server-side work. SSG collapses the operational surface to "files on a CDN." Every rejected option buys optionality we have no concrete plan to use, at a real cost in ops burden and monthly spend. If dynamic routes become necessary later, moving from SSG to hybrid is a one-config-change in `nuxt.config.ts`, not a rewrite.

### Fork B — Framework (kept short; user-landed before this doc)

| Option | Strengths | Costs & risks | OKR/INV fit |
|---|---|---|---|
| **Nuxt 4 + Vue + Tailwind (chosen)** | Vue's SFC style matches a designer-driven brochure; Nuxt 4 handles routing, SSG, SEO (`useSeoMeta`, `useHead`), image optimization (`@nuxt/image`), and reduced-motion-aware video with minimal config. Tailwind maps `DESIGN.md` tokens cleanly. | Nuxt 4 requires Node 22.x+ (verified against [Nuxt 4 install docs](https://nuxt.com/docs/4.x/getting-started/installation)). Larger first-JS payload than a plain HTML+CSS build. | Nuxt's SSG mode (`.output/public/`) clears OKR-1/2/3 if we keep the bundle disciplined. |
| **Astro + Tailwind** | Smaller shipped JS by default (islands architecture); genuinely superb for brochure sites. | User already picked Nuxt; team familiarity with Vue is the real tiebreaker here. No capability we need that Astro lacks and Nuxt has. | Would clear OKRs equally well. |
| **Plain HTML + Tailwind** | Smallest possible bundle; no framework; easiest to host anywhere. | No components, no shared layouts, no typed routing, no image optimization; `EXPERIENCE.md`'s reel + fallback + lazy-load wiring would be hand-rolled per page six times. Maintenance tax over 1–2 years. | Would clear OKRs but at a maintenance cost that outweighs the saving. |

**Why Nuxt 4 wins.** User-chosen stack; aligns with the Vue ecosystem; `@nuxt/image` and `useSeoMeta` pay for themselves on this content shape; Nuxt 4 is current (not Nuxt 3 — flagging the handoff shorthand).

## Proposed solution

### Shape in one diagram

```mermaid
flowchart TB
  subgraph Dev [Developer workflow]
    D1[Local: Nuxt dev server on :3000]
    D2[git push → GitHub]
  end
  subgraph Build [Amplify build container]
    B1[pnpm install]
    B2[nuxt generate]
    B3[Artifact: .output/public/]
  end
  subgraph Host [AWS Amplify Hosting]
    H1[CloudFront edge cache]
    H2[(S3-backed origin)]
    H3[Custom domain + ACM TLS]
  end
  subgraph Browser [User's phone/desktop]
    U1[Static HTML + Tailwind CSS]
    U2[Hero reel video element]
    U3[Elfsight IG embed script]
    U4[WhatsApp / mailto / tel / instagram links]
  end
  D1 -.watches.- D2
  D2 --> B1 --> B2 --> B3
  B3 --> H2
  H2 --> H1
  H3 --> H1
  H1 --> U1
  U1 --> U2
  U1 --> U3
  U1 --> U4
  U4 -. deep-links .-> Ext((External apps:<br/>WhatsApp, mail,<br/>phone, Instagram))
```

### Components and responsibilities

| Component | Where it lives | Responsibility | Verified version / source |
|---|---|---|---|
| **Nuxt 4 app** | GitHub repo root | Six-page SFC-driven site; one layout; `error.vue` carries the 404; `useSeoMeta`/`useHead` per page. | Nuxt 4.x — [install docs](https://nuxt.com/docs/4.x/getting-started/installation) |
| **Nitro (built into Nuxt)** | `.output/public/` at build time | `nuxt generate` renders every page to `.html`. No preset — plain static output, not the `aws-amplify` Nitro preset. | [Nuxt rendering docs](https://nuxt.com/docs/4.x/guide/concepts/rendering) |
| **Tailwind v4 via `@tailwindcss/vite`** | `vite.config.ts` plugin + one `main.css` with `@theme` block | Semantic tokens from `DESIGN.md` surfaced as Tailwind theme values. One source of truth for colors/typography/spacing/rounded/elevation. | Tailwind 4.3 — [install docs](https://tailwindcss.com/docs/installation) |
| **`@nuxt/image`** | Nuxt module | `<NuxtImg>` component with responsive srcset, AVIF/WebP, lazy-loading, placeholder. Used on every image except SVG brand assets. | [ASSUMPTION: current stable; pin at install] |
| **`@nuxtjs/google-fonts`** | Nuxt module, build-time | Downloads Archivo Black + Inter at build and self-hosts woff2 files. Removes runtime DNS lookup to fonts.googleapis.com. | [ASSUMPTION: current stable; pin at install] |
| **Static assets** | `public/` folder | Hero reels, posters, placeholder stills, brand SVGs from `docs/brand assets/`. Served unmodified by Amplify. | — |
| **Elfsight Instagram Feed Lite** | Client-side script on `/` only | Renders the latest IG posts from `@dts.medialtd` into a 2×4 grid. Free tier, ~1 line of embed script. Fallback: six static tiles. | [ASSUMPTION: free tier still offered; verify at install.] |
| **Amplify Hosting** | AWS | Build on `git push`, serve `.output/public/` via CloudFront, manage ACM TLS for the custom domain, run per-branch preview URLs. | [AWS Amplify + Nitro docs](https://nitro.build/deploy/providers/aws-amplify) |
| ~~Analytics~~ | — | **Deliberately none in v1.** No page-view counter, no cookies. Revisit in v1.1 if measurement need surfaces (OQ-1 resolved). | — |

### Repo layout

```text
/
├── nuxt.config.ts              # SSG mode, modules, routeRules, seo defaults
├── tailwind.config.ts          # thin; main tokens live in main.css @theme
├── vite.config.ts              # @tailwindcss/vite plugin
├── package.json                # pnpm; engines.node = ">=22"
├── app/
│   ├── app.vue                 # root; wraps <NuxtLayout><NuxtPage/></NuxtLayout>
│   ├── error.vue               # 404 page — "We couldn't find that shoot."
│   ├── layouts/
│   │   └── default.vue         # <SiteNav/> <main/> <SiteFooter/> <StickyWhatsapp/>
│   ├── pages/
│   │   ├── index.vue           # Home
│   │   ├── weddings.vue
│   │   ├── music-videos.vue
│   │   ├── services.vue        # chrome flips to light on <main>
│   │   ├── packages.vue
│   │   └── contact.vue
│   ├── components/
│   │   ├── SiteNav.vue
│   │   ├── SiteFooter.vue
│   │   ├── StickyWhatsapp.vue
│   │   ├── HeroReel.vue        # <video> + poster + reduced-motion handling
│   │   ├── PricingCard.vue
│   │   ├── ServiceRow.vue
│   │   ├── ThreeDoorCard.vue
│   │   ├── ClosingCtaBand.vue
│   │   ├── InstagramFeed.vue   # Elfsight wrapper with fallback
│   │   └── ... (one per component in DESIGN.md components block)
│   └── assets/
│       └── css/
│           └── main.css        # @import "tailwindcss"; @theme block
└── public/
    ├── reels/
    │   ├── hero-reel-placeholder.mp4
    │   ├── hero-reel-poster.jpg
    │   ├── weddings-hero-placeholder.mp4
    │   ├── weddings-hero-poster.jpg
    │   ├── music-video-hero-placeholder.mp4
    │   └── music-video-hero-poster.jpg
    ├── brand/                  # copies of docs/brand assets/*.svg
    ├── og/
    │   └── og-default.jpg      # [OPEN: fallback OG image]
    └── favicon.ico
```

**Rationale for a few specific choices:**

- **`public/` not `assets/` for media.** `public/` files are served as-is at the exact path; `assets/` runs through Vite and gets fingerprinted. Reels are large (likely 15–30 MB each at launch) and are referenced by stable paths in SFCs — no reason to fingerprint them, and fingerprinting breaks browser-level caching when the reel content hasn't changed.
- **Brand SVGs re-copied into `public/brand/`.** `docs/brand assets/` is the human reference folder; the Nuxt app shouldn't reach up and out of the project. Copying at scaffold time is a one-liner and keeps the app self-contained.
- **No Pinia / no state manager.** Zero client-side state. The only "interactive" elements are a nav hamburger, the reel audio toggle on `/music-videos`, and the mobile sticky FAB — all local component state.

### Design-token pipeline

Tailwind v4 uses a CSS-first `@theme` block instead of a JS config. This happens to line up cleanly with `DESIGN.md`'s YAML frontmatter: both describe design tokens as flat key/value pairs.

**Chosen approach:** hand-translate `DESIGN.md` frontmatter into a `@theme` block in `app/assets/css/main.css` once, during scaffold. `DESIGN.md` remains the human specification (with brand rationale); `main.css` is the machine truth. A one-line comment at the top of `main.css` points at `DESIGN.md` as the authoritative source, and the lint rule bans hex literals anywhere else.

```css
/* Tokens below are the machine translation of /website/DESIGN.md frontmatter.
   DESIGN.md remains the authoritative human-readable spec. If you change
   tokens here, update DESIGN.md in the same commit. */
@import "tailwindcss";

@theme {
  --color-black: #14161A;
  --color-gold: #B8892B;
  --color-off-white: #FAF9F5;
  --color-surface-base: #14161A;
  --color-surface-raised: #1C1E22;
  /* ...rest from DESIGN.md frontmatter.colors... */

  --font-display: "Archivo Black", sans-serif;
  --font-body: "Inter", sans-serif;

  --text-display-xl: 72px;
  --text-display-xl-mobile: 44px;
  /* ...rest from DESIGN.md frontmatter.typography... */

  --spacing-section-desktop: 112px;
  --spacing-section-mobile: 64px;
  --spacing-max-content: 1240px;
  /* ...rest from DESIGN.md frontmatter.spacing... */

  --radius-full: 9999px;
  --shadow-card: 0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.25);
  --shadow-overlay: 0 12px 48px rgba(0,0,0,0.5);
}
```

**Rejected: a build-time YAML → CSS script.** For six pages where tokens change at most twice a year, a script is machinery that pays for itself maybe three times. Hand-translating once is the right amount of work.

## Integration and data flows

The site has effectively one happy-path flow (static page served to visitor), one third-party integration with a user-visible failure mode (Elfsight IG embed), and four deep-link flows (WhatsApp, mail, phone, Instagram) that leave the site entirely.

### Happy path — visitor loads a page

```mermaid
sequenceDiagram
    autonumber
    participant Browser
    participant CloudFront as CloudFront (Amplify)
    participant S3 as S3 origin
    Browser->>CloudFront: GET /weddings
    CloudFront->>CloudFront: Cache hit?
    alt Cache hit
        CloudFront-->>Browser: 200 /weddings/index.html (HTML + inline critical CSS)
    else Cache miss
        CloudFront->>S3: GET weddings/index.html
        S3-->>CloudFront: 200
        CloudFront-->>Browser: 200 (cache populated)
    end
    Browser->>CloudFront: GET /_nuxt/entry.*.js (hashed)
    CloudFront-->>Browser: 200 (immutable; 1-year cache)
    Browser->>CloudFront: GET /reels/weddings-hero-poster.jpg
    CloudFront-->>Browser: 200
    Note right of Browser: Poster shows immediately.
    Browser->>CloudFront: GET /reels/weddings-hero-reel.mp4 (preload=metadata)
    CloudFront-->>Browser: 206 Partial (byte-range metadata)
    Note right of Browser: Video swaps in on canplaythrough.
```

**Cache strategy:**
- HTML pages: `cache-control: public, max-age=0, must-revalidate` (served from CloudFront's edge cache but revalidated against origin each deploy via Amplify's cache invalidation on publish).
- Hashed Nuxt assets (`/_nuxt/*.js`, `/_nuxt/*.css`): `cache-control: public, max-age=31536000, immutable`.
- Static media (`/reels/*`, `/brand/*`, images under `/og/*`): `cache-control: public, max-age=86400, stale-while-revalidate=604800` ([ASSUMPTION: Amplify default is sufficient; confirm in `amplify.yml` `customHeaders` once scaffold lands]).

### Instagram embed — the only runtime third-party

```mermaid
sequenceDiagram
    autonumber
    participant Browser
    participant Page as /index.html (loaded)
    participant Elfsight as static.elfsight.com
    participant IG as graph.instagram.com
    Page->>Browser: Render static fallback tiles immediately (visible)
    Page->>Elfsight: <script async> load widget bundle
    alt Elfsight responds within 5s
        Elfsight->>IG: Fetch latest posts for @dts.medialtd
        IG-->>Elfsight: Posts JSON
        Elfsight->>Browser: Hydrate the <div> — replace fallback with live grid
    else Elfsight fails or times out
        Note over Browser: Static fallback stays visible. CTA "Open on Instagram ↗" still works.
    end
```

**Contract with `EXPERIENCE.md`:** the fallback tiles are *always rendered first* in the static HTML. Elfsight's script is wrapped in a `<InstagramFeed>` component that defers the script load until the component is in viewport (IntersectionObserver), so the embed cost is zero on pages that never reach the fold.

### Deep-link flows (all four look the same)

```mermaid
sequenceDiagram
    participant Visitor
    participant Browser
    participant WhatsApp as WhatsApp app / wa.me
    Visitor->>Browser: Tap "Chat on WhatsApp"
    Browser->>WhatsApp: Follow href="https://wa.me/18683788364?text=..."
    WhatsApp-->>Visitor: Opens chat with prefilled text
```

Same shape for `mailto:`, `tel:`, and `instagram.com`. **No data leaves the site other than the HTTP request to the external host.** Query-string prefills (`?text=Hi%20D.T.S%20Media%20—%20I%20want%20to%20scope%20a%20[tier]%20music%20video`) are embedded in the static HTML — nothing is generated dynamically.

### Analytics flow

**Deliberately none in v1.** No pageview beacon, no third-party analytics script, no cookies. Revisit in v1.1 if a concrete measurement need surfaces — OKR-1 LCP is sampled manually via WebPageTest once per quarter in the meantime.

## Operational and security posture

### Security

- **No secrets at runtime (INV-1).** The static bundle holds no API keys. Nothing is encrypted at rest beyond what AWS S3 does by default. There is no server-side state to protect.
- **TLS.** AWS Amplify provisions an ACM certificate for the custom domain automatically; HTTP → HTTPS redirect is the default. [ASSUMPTION: confirm `redirects` rule in `amplify.yml` enforces this at launch.]
- **HSTS.** Enable `Strict-Transport-Security: max-age=31536000; includeSubDomains` via `amplify.yml` `customHeaders`. Preload submission deferred until domain is live for 30 days without issue.
- **Content-Security-Policy.** Draft:
  - `default-src 'self'`
  - `img-src 'self' data: https://*.cdninstagram.com https://*.fbcdn.net` (for Elfsight-loaded IG thumbnails)
  - `media-src 'self'` (reels are self-hosted)
  - `script-src 'self' https://static.elfsight.com` (no analytics host in v1)
  - `style-src 'self' 'unsafe-inline'` (Tailwind + inline critical CSS from Nuxt; `'unsafe-inline'` is unavoidable with Nuxt SSG head-injected styles — flag as accepted risk)
  - `frame-ancestors 'none'` (no one embeds us in an iframe)
- **Third-party scripts** — only Elfsight in v1 — are loaded with `async` and no credentials. Elfsight has read-only access to the public Instagram feed — nothing to leak.
- **Dependabot / Renovate.** Enable weekly PRs on `package.json` for patch and minor updates. Major versions quarterly, manual review.
- **Data classification.** No user data is collected. No PII is stored. The site exchanges contact details with WhatsApp / mail only after the visitor leaves the site, and those platforms own the privacy surface from that point.

### Observability (operational telemetry)

- **Amplify built-in metrics:** request count, 4xx/5xx rates, cache hit ratio. Dashboard review weekly for the first month, monthly after.
- **CloudWatch alarms:**
  - 5xx rate > 1% over 5 minutes → email Joshua + Tristan.
  - Build failure on `main` → email.
- **OKR-1 (LCP) monitoring in v1:** sampled manually via WebPageTest once per quarter. If this proves inadequate, OQ-1 (analytics) reopens in v1.1.
- **No APM, no RUM.** Overkill for a brochure.

### Accessibility — baseline only

Per `EXPERIENCE.md` §Accessibility posture, we hold these without pursuing formal AA certification:

- Gold-on-black contrast rule respected by only using `{colors.accent}` for display headlines, eyebrows, CTA buttons with dark text, and iconography — never body on dark.
- 2px focus rings on every interactive element.
- Tab order follows DOM order; no keyboard traps.
- `prefers-reduced-motion: reduce` kills autoplay, drift, hover-lift transforms.
- Every image carries a short alt. Decorative reels get `aria-hidden="true"`.
- One `<h1>` per page.

A deliberate choice: we do not run axe-core or pa11y in CI. If the client ever needs a formal audit, that is a separate engagement.

### Compliance

- **Trinidad & Tobago Data Protection Act (2011).** No personal data collected ≠ no obligation, but the obligation surface is minimal. A single-line "We don't collect personal data. All inquiries are handled via WhatsApp, email, or phone — those platforms own their own privacy policies." sits in the footer, no dedicated page needed at v1.
- **GDPR / CCPA.** Site is accessible globally, but we collect nothing and set no cookies. No consent banner is required. If OQ-1 analytics is reopened in v1.1 with a cookied provider, this changes.

## Rollout and risks

### 7-day launch sprint

The window is one calendar week. Everything that can be deferred to a post-launch cutover is deferred. The sprint is sequenced so that at the end of each day there is something working on an Amplify preview URL — if any day slips, the previous day's site is still shippable.

```mermaid
timeline
    title 7-day launch sprint (2026-12-15 → 2026-12-21)
    Day 1 - Mon : Scaffold Nuxt 4 + Tailwind v4 via @tailwindcss/vite
                : Hand-translate DESIGN.md tokens into main.css @theme
                : Amplify app created and connected to GitHub repo
                : First deploy — blank home page lives on amplifyapp.com subdomain
    Day 2 - Tue : SiteNav + SiteFooter + StickyWhatsapp + ClosingCtaBand
                : Default layout wires them together
                : error.vue — "We couldn't find that shoot."
    Day 3 - Wed : / (Home) complete with hero reel placeholder
                : HeroReel component with reduced-motion + poster fallback
                : /weddings complete (package comparison table)
    Day 4 - Thu : /music-videos (3 tiers) complete
                : /packages (4 retainer tiers) complete
    Day 5 - Fri : /services (light panel chrome flip) complete
                : /contact (4-channel card grid) complete
                : Site-wide fallback OG image + useSeoMeta per page
    Day 6 - Sat : Elfsight IG embed + fallback tiles on Home
                : amplify.yml customHeaders — CSP, HSTS, cache-control
                : Mobile pass — 4G throttling, Lighthouse under 50 Mbps 4x CPU slowdown
                : Soft launch — share amplifyapp.com URL with 3–5 trusted viewers
    Day 7 - Sun : Fixes from soft-launch feedback
                : Favicon + manifest + touch icons
                : Public launch — share the amplifyapp.com URL in channels
                : Monitoring dashboard bookmarked
```

### Post-launch cutovers (not blocking v1 ship)

| Cutover | Trigger | Mechanism | Rollback |
|---|---|---|---|
| **Cutover 1 — Custom domain** | User picks domain and it's registered | Point domain's DNS at Amplify, Amplify auto-provisions ACM cert, test on `www.<domain>`, then switch primary. 24–72h DNS propagation. | Switch primary back to `amplifyapp.com`; domain removal in Amplify console. |
| **Cutover 2 — Real reel content** | Final reel cuts delivered + transcoded to ≤ 10 MB | `git push` replaces `public/reels/*-placeholder.mp4` with real files. New build auto-deploys in < 2 min. | Previous commit's build is one-click revert in Amplify. |
| **Cutover 3 — Real founder photo** | Founder photo shot and edited | `git push` replaces placeholder lockup with `founders-joshua-tristan.jpg`. | One-click revert. |
| **Cutover 4 — Analytics (if reopened)** | User decides v1.1 needs measurement | Add Plausible script + CSP host; one-line change in `app.vue`. | Remove the script tag. |

### Rollback (v1)

- **Mechanism:** Amplify's "Redeploy this version" button on any previous successful build. Rollback is always one click, back to any commit's artifact. No DB to migrate; no stateful dependency to unwind.
- **Trigger:** visible regression reported by Joshua/Tristan OR a build that shipped broken Tailwind/CSS OR 5xx > 5% over 2 minutes in Amplify metrics. The trigger is informal — this is a brochure, not a payments system.

### Top technical risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **7-day window slips because a day's scope overruns** | High | Medium | Sprint is sequenced so each day's end is independently shippable. If Day 5 slips, Day 4's build is still publicly share-able; `/services` and `/contact` go to a post-launch cutover. |
| **Hero reel file sizes exceed 20 MB each → slow mobile first load** | High (for real content) | High (misses OKR-1 LCP) | **V1 ships with placeholder reels only.** Real reels are Cutover 2; target 720p + VP9/AV1 fallback via `<source>` tags, ≤ 10 MB per reel. Transcoding is a one-time task on the final cut. Posters do the work on slow connections. |
| **Elfsight free-tier breaks or rate-limits** | Medium | Low (fallback in place) | Static fallback tiles are already specced. If Elfsight churns, swap to a hand-rolled fetch of IG's public feed at build time via a Nuxt build hook — ~30 lines of code. |
| **AWS Amplify misconfigured as SSR when we meant SSG** | Medium (on first setup) | High (OKR-3 cost blows up) | `amplify.yml` explicitly lists `baseDirectory: .output/public` and `framework: WEB` (not `WEB_DYNAMIC`). Pin this in the solution-design + a comment at the top of `amplify.yml`. |
| **Tailwind v4 breaking changes mid-project** | Low | Medium | Pin `tailwindcss` at a specific minor in `package.json`. Renovate PRs reviewed, not auto-merged. |
| **Soft-launch viewers aren't available on Day 6 (Saturday)** | Medium | Low | Fall back to self-review on mobile on 4G; public launch slips by 24h at most. |
| **Instagram API policy change hits Elfsight** | Low | Low | Fallback already in place; swap vendors in a day. |
| **Custom domain never gets picked** | Medium | Low | Site is live and conversion-capable on `amplifyapp.com` indefinitely; Cutover 1 can happen any time later with zero rebuild. |
| **`amplifyapp.com` URL looks unprofessional in marketing** | High (for first weeks) | Medium | Expected trade-off of the 7-day window. Short-term: use a Bitly or similar short URL in marketing copy that redirects to the Amplify URL. Resolved by Cutover 1. |

### Approvers

| Approver | Area | Status |
|---|---|---|
| **[OPEN: Joshua / Tristan]** | Final sign-off on technical stack, hosting cost, launch timing | Pending |
| Winston (Architect) | Technical adequacy of this proposal | Draft owner |
| Sally (UX Designer) | Confirms the stack honors `DESIGN.md` + `EXPERIENCE.md` faithfully | Not yet reviewed |

## Cost and effort

### Build effort

Effort estimates below are **wall-clock dev-days** assuming a full-time developer in the 7-day window.

| Phase | Effort | Notes |
|---|---|---|
| Scaffold + tokens + Amplify wiring (Day 1) | 1 dev-day | Blank page on `amplifyapp.com` by end of day. |
| Global components (Day 2) | 1 dev-day | Nav, Footer, StickyWhatsapp, ClosingCtaBand, error.vue. |
| Home + Weddings (Day 3) | 1 dev-day | HeroReel component written once, reused on 3 pages. |
| Music Videos + Packages (Day 4) | 1 dev-day | Pricing-card pattern reused. |
| Services + Contact + SEO/OG (Day 5) | 1 dev-day | Chrome-flip on Services is the only novel layout. |
| Elfsight + headers + mobile pass + soft launch (Day 6) | 1 dev-day | Lighthouse under 4G throttle; shareable URL to 3–5 viewers. |
| Fixes + public launch (Day 7) | 1 dev-day | Favicon, manifest, launch. |
| **Total v1 effort** | **~7 dev-days** | Tight — assumes placeholders are acceptable and the dev is working full-time for the week. |
| **Post-launch cutovers (not counted in 7 days)** | +1–2 dev-days spread over weeks | Custom domain (0.5 day + DNS wait), real reel swap-in (0.5 day), real founder photo swap-in (0.25 day), optional analytics in v1.1 (0.25 day). |

### Infrastructure cost (year 1)

Assuming ≤ 10k visitors/month, ≤ 50 GB total bandwidth/month (reel-heavy), ≤ 3 builds/week:

| Line item | Monthly | Notes |
|---|---|---|
| Amplify Hosting — build minutes | ~$0.00 | Free tier: 1,000 build minutes/month. Brochure builds run < 2 min; 3/week ≈ 24 min/month. [ASSUMPTION: AWS free tier still offers 1,000 build-min/month to new accounts; verify at setup.] |
| Amplify Hosting — data transfer | ~$1–3 | $0.023/GB after free tier (first 15 GB free for new accounts year 1; $0.15/GB after that on standard). [ASSUMPTION: confirm pricing at setup; AWS pricing drifts.] |
| Amplify default `amplifyapp.com` subdomain | $0.00 | Included; used until Cutover 1. |
| Route 53 — custom domain hosted zone (post-Cutover 1) | $0.50 | $0.50/month + $0.0004 per DNS query. Negligible. Only after domain is picked. |
| ACM TLS cert | $0.00 | Free for AWS-hosted use. |
| Elfsight Feed Lite | $0.00 | Free tier for personal/small-business use. [ASSUMPTION: confirm plan limits at signup.] |
| Google Fonts | $0.00 | Self-hosted via `@nuxtjs/google-fonts`; no runtime cost. |
| Analytics | $0.00 | **None in v1.** OQ-1 resolved. |
| **Total — v1 on `amplifyapp.com` subdomain** | **~$1–3 /month** | Clears OKR-3 "Good" ($5) outright. |
| **Total — after Cutover 1 (custom domain)** | **~$1.50–3.50 /month** | Still clears "Good". |

### Team dependencies

- **Content:** copy and taglines already locked in `EXPERIENCE.md` — zero blocker.
- **Media (v1):** placeholders in the repo — zero blocker.
- **Media (post-launch cutovers):** real hero reels, real founder photo, real IG grid. Each is a `git push` when delivered.
- **Legal:** no privacy page needed in v1 (no cookies, no analytics, no collection). One footer line covers obligation.
- **Brand partnerships:** Reebok / Monster Energy / Burger King logo usage rights — fallback text line already specced in `EXPERIENCE.md`; not a v1 blocker.
- **Domain registrar + DNS admin access:** needed before Cutover 1 can start.

## Open questions

Resolved questions below were settled during facilitation and are recorded for traceability. Remaining open items name owner, question, and needed-by milestone.

### Resolved

- **OQ-1 — Analytics** → **None in v1.** No pageview counter, no cookies, no privacy page tax. Reopen in v1.1 if a concrete measurement need surfaces (e.g., "we need to know which package tier is viewed most").
- **OQ-7 — Target launch** → **Public launch within 7 days** (2026-12-15 → 2026-12-21). Launches on Amplify's `amplifyapp.com` subdomain; custom domain is Cutover 1.

### Open

| ID | Owner | Question | Needed by |
|---|---|---|---|
| **OQ-2 — Production custom domain** | Joshua / Tristan | Confirm production domain (`dtsmedia.com`? `downtoshoot.co.tt`? `dts.media`? other?). Not a v1 blocker — site ships on `amplifyapp.com` and cuts over whenever this lands. | Cutover 1 (any time post-launch) |
| **OQ-3 — Fallback Open-Graph image** | Sally / Joshua | One site-wide 1200×630 OG image for v1. Candidates: a crop of the hero reel poster, the gold-on-black logo lockup, or a composite tile. Per-page custom OG can come later. | Day 5 of sprint |
| **OQ-5 — Flagship badge wording** | Joshua / Tristan | `FLAGSHIP` vs `MOST BOOKED` on the Weddings Premium card. `EXPERIENCE.md` assumes `FLAGSHIP`; confirm or flip. | Day 3 of sprint |
| **OQ-6 — IG embed provider** | Joshua / Tristan | Confirm Elfsight Feed Lite as the v1 provider (free tier). If Joshua/Tristan have a prior preference, flag now. Default: proceed with Elfsight. | Day 6 of sprint |
| **OQ-8 — Preview environment policy** | Winston + devs | Which branches get Amplify previews? Default: enable auto-preview on all non-`main` branches, which costs nothing extra in free-tier build minutes. No PR commenter needed in v1. | Day 1 of sprint |
| **OQ-9 — Reebok / Monster / BK logo rights** | Joshua / Tristan | Written OK to display these logos on the Home proof bar. Fallback text line is already specced; no technical blocker. | Cutover (any time) |
| **OQ-10 — Soft-launch viewer list** | Joshua / Tristan | 3–5 trusted people to share the Amplify URL with on Day 6 for mobile and copy feedback before public launch on Day 7. | Day 5 of sprint |
| **OQ-11 — GitHub repo location** | Joshua / Tristan + Winston | Which GitHub org/account hosts the repo? Amplify needs a specific repo to watch on Day 1. | Day 1 of sprint |

