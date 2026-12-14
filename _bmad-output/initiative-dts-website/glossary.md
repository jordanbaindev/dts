# Glossary — D.T.S Media Website

Terms that recur across the initiative, used by tickets, plans, and reviews.

- **D.T.S Media / DTS:** Trinidad & Tobago video production and content creation studio run by Joshua and Tristan. Operating name "Down To Shoot"; brand surfaced as "D.T.S Media" in copy.
- **Three audiences:** the three visitor types every page serves — **brands** (buying monthly retainers), **couples** (booking weddings), **artists** (booking music videos).
- **Three-door nav:** the Home layout pattern in `EXPERIENCE.md` that routes each of the three audiences to the page that serves them.
- **WhatsApp CTA:** any element (button, link, FAB) that deep-links to `wa.me/18683788364`, usually with a prefilled `?text=` for context.
- **FAB:** mobile floating-action button pinned bottom-right that satisfies OKR-5's "≤ 2 taps" rule on scrolled pages. Always a WhatsApp CTA.
- **Hero reel:** the muted autoplay `<video>` at the top of Home, Weddings, and Music Videos. Carries poster fallback, `playsinline`, `preload="metadata"`, and `prefers-reduced-motion` handling.
- **Poster:** the still image shown by a `<video>` before playback or when reduced-motion disables autoplay.
- **Placeholder reel:** low-fidelity reel shipped in v1; replaced by the real transcoded cut in CAP-3 / Cutover 2 without a code change.
- **Brand tokens:** the color, type, spacing, radius, and shadow values in `DESIGN.md` frontmatter, machine-translated into Tailwind v4's `@theme` block in `app/assets/css/main.css`.
- **Chrome flip:** `/services` is the one page where the body switches from the dark surface to a light panel; `EXPERIENCE.md#services` owns the flip rules.
- **Three-door card:** the Home component in `EXPERIENCE.md` that presents the three audiences as entry points.
- **Sticky WhatsApp:** the mobile FAB component that keeps the WhatsApp CTA in the viewport on scroll.
- **Closing CTA band:** the band at the bottom of every page that offers one final WhatsApp hand-off.
- **Proof bar:** the Home section displaying partner/client logos (e.g., Reebok, Monster Energy, Burger King); fallback is a text line if rights are not confirmed (OQ-9).
- **SSG:** static site generation; `nuxt generate` renders every page to `.html` + assets into `.output/public/`, served from CloudFront with no runtime server.
- **Nitro:** the server engine inside Nuxt that owns the build output. v1 uses its default static output, not the `aws-amplify` SSR preset.
- **Cutover:** a reversible post-launch swap that does not re-ship v1 — only a config change or a `git push`. Modeled here as a sibling epic to v1.
- **Elfsight:** third-party JS that renders a live Instagram grid from `@dts.medialtd` on Home. Free tier; fallback tiles render first.
- **Fallback tiles:** six static Instagram-style tiles rendered in HTML before Elfsight loads; they stay if Elfsight fails.
- **Amplify preview:** per-branch URL Amplify issues automatically so a non-`main` branch is viewable without affecting production.
- **amplifyapp.com subdomain:** the Amplify-provisioned host the v1 site ships on (e.g., `<app-id>.amplifyapp.com`) until Cutover 1 moves the primary domain.
- **ACM:** AWS Certificate Manager; provisions the TLS certificate for the custom domain during Cutover 1.
- **OKR / INV / CAP / OQ:** the IDs used throughout — OKR-N target band, INV-N binding invariant, CAP-N capability/workstream, OQ-N open question (numbered from the solution-design document).
