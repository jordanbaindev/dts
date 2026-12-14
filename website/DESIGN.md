---
name: D.T.S Media
description: Visual system for the D.T.S Media marketing + booking website — Trinidad & Tobago video production and content creation studio.
status: final
sources:
  - docs/business info/01 - Brand Guide.jpeg
  - docs/brand assets/*.svg
mode: dark-first
colors:
  # Core brand (from Brand Guide)
  black: '#14161A'
  gold: '#B8892B'
  off-white: '#FAF9F5'

  # Semantic — dark surfaces (default site chrome)
  surface-base: '#14161A'           # page background
  surface-raised: '#1C1E22'         # cards, bands, pricing tables
  surface-overlay: '#242730'        # modals, sticky bars, hover-raised
  surface-inverse: '#FAF9F5'        # light panels (gallery sections, service tables)

  # Semantic — ink
  ink-primary: '#FAF9F5'            # body on dark
  ink-secondary: '#B8B4AB'          # captions, metadata on dark
  ink-muted: '#6E6A62'              # footer, fine print on dark
  ink-inverse-primary: '#14161A'    # body on light panels
  ink-inverse-secondary: '#4A4844'  # captions on light panels

  # Accent — gold is the brand's accent, not a UI primary
  accent: '#B8892B'
  accent-hover: '#CFA041'           # 10% lighter — hover/pressed on dark
  accent-muted: '#5E4717'           # subtle outlines, inactive gold on dark

  # Divider & outline
  outline: '#2E323A'                # hairline on dark
  outline-strong: '#3F434C'         # focus rings, emphasized border
  outline-inverse: '#D7D3C9'        # hairline on light panels

  # Status (held in reserve — brochure uses sparingly for "Best Value" badges, etc.)
  highlight-bg: '#B8892B'
  highlight-ink: '#14161A'

typography:
  display-xl:
    fontFamily: Archivo Black
    fontSize: 72px
    fontWeight: '900'
    lineHeight: '1.02'
    letterSpacing: -0.015em
  display-xl-mobile:
    fontFamily: Archivo Black
    fontSize: 44px
    fontWeight: '900'
    lineHeight: '1.04'
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Archivo Black
    fontSize: 52px
    fontWeight: '900'
    lineHeight: '1.05'
    letterSpacing: -0.01em
  display-lg-mobile:
    fontFamily: Archivo Black
    fontSize: 36px
    fontWeight: '900'
    lineHeight: '1.08'
  headline-md:
    fontFamily: Archivo Black
    fontSize: 32px
    fontWeight: '900'
    lineHeight: '1.15'
  headline-sm:
    fontFamily: Archivo Black
    fontSize: 22px
    fontWeight: '900'
    lineHeight: '1.25'
  eyebrow:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: 0.18em
    textTransform: uppercase
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.55'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.55'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: 0.02em
  price:
    fontFamily: Archivo Black
    fontSize: 40px
    fontWeight: '900'
    lineHeight: '1.0'
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.04em

spacing:
  '1': 4px
  '2': 8px
  '3': 12px
  '4': 16px
  '5': 20px
  '6': 24px
  '8': 32px
  '10': 40px
  '12': 48px
  '16': 64px
  '20': 80px
  '24': 96px
  '32': 128px
  gutter-mobile: 20px
  gutter-tablet: 32px
  gutter-desktop: 48px
  section-mobile: 64px              # vertical rhythm between sections
  section-desktop: 112px
  max-content: 1240px               # editorial comfortable max

rounded:
  none: '0'
  sm: 4px
  md: 8px
  lg: 12px
  xl: 20px
  full: 9999px
  DEFAULT: 8px

elevation:
  none: 'none'
  card: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.25)'
  overlay: '0 12px 48px rgba(0,0,0,0.5)'

components:
  button-primary:
    background: '{colors.accent}'
    color: '{colors.highlight-ink}'
    borderRadius: '{rounded.full}'
    paddingY: '{spacing.4}'
    paddingX: '{spacing.8}'
    typography: '{typography.label}'
    minHeight: 48px
    hoverBackground: '{colors.accent-hover}'
  button-secondary:
    background: 'transparent'
    color: '{colors.ink-primary}'
    border: '1px solid {colors.outline-strong}'
    borderRadius: '{rounded.full}'
    paddingY: '{spacing.4}'
    paddingX: '{spacing.8}'
    typography: '{typography.label}'
    minHeight: 48px
    hoverBackground: '{colors.surface-raised}'
  whatsapp-cta:
    background: '#25D366'            # WhatsApp brand green — the one place we break palette
    color: '{colors.highlight-ink}'
    borderRadius: '{rounded.full}'
    paddingY: '{spacing.4}'
    paddingX: '{spacing.8}'
    typography: '{typography.label}'
    minHeight: 48px
    icon: WhatsApp logo at 20px, left of label
  pricing-card:
    background: '{colors.surface-raised}'
    border: '1px solid {colors.outline}'
    borderRadius: '{rounded.lg}'
    padding: '{spacing.8}'
    featuredBorder: '2px solid {colors.accent}'
    featuredBadgeBackground: '{colors.accent}'
    featuredBadgeInk: '{colors.highlight-ink}'
  service-row:
    background: '{colors.surface-inverse}'
    ink: '{colors.ink-inverse-primary}'
    dividerColor: '{colors.outline-inverse}'
    rateInk: '{colors.black}'
    rateFontWeight: '900'
  nav:
    background: 'rgba(20,22,26,0.85)'
    backdropBlur: '12px'
    height: 72px
    logo: logo.svg at 32px height
    linkTypography: '{typography.label}'
    linkColor: '{colors.ink-primary}'
    linkHoverColor: '{colors.accent}'
  hero-video:
    aspectRatio: 16/9 on desktop, 9/16 on mobile when hero is a reel
    overlayScrim: linear-gradient from rgba(20,22,26,0) at top to rgba(20,22,26,0.75) at bottom
---

## Brand & Style

D.T.S Media is an editorial-confident production studio brand: cinematic restraint on black, one gold accent used like punctuation, bold display type set like a film title card. The system is dark-first because the brand guide presents on black and because the work is visual — photography, reel frames, and video thumbnails glow against neutral surround and compete with gold-painted accents. Light panels appear only where a reader is comparing numbers or scanning a service list, never where the work itself is on display.

Three rules carry the feel: **big display, generous air, one accent**. Archivo Black is used in large sizes and in short strings — a page gets one wall-size headline, not six. Section rhythm leans editorial — 96–128px of vertical breathing between content bands on desktop — so the site reads more like a tear sheet than a corporate landing page. Gold is scarce: it marks the primary CTA, the "Best Value" package badge, the active nav state, and the thin hairline under category titles. Nothing else is gold.

The brand already locked (from `docs/business info/01 - Brand Guide.jpeg`) — Black `#14161A`, Gold `#B8892B`, Off-White `#FAF9F5`, with "D.T.S Display" and Inter — is honored exactly. **Archivo Black** is the web substitute for "D.T.S Display"; it is the closest geometric-bold free web font to the logo's lettering (confirmed with the user).

## Colors

Three core brand colors do all the work; the system expands them into semantic roles for consistent re-use across surfaces, ink, and components.

- **`{colors.black}` — `#14161A`.** The site's primary surface. Used for page background on every page except `/services` body (which flips to light). The slight blue tint keeps it from reading as pure matte black and gives video grain something to sit on.
- **`{colors.gold}` — `#B8892B`.** The accent — used like punctuation, never filler. Appears on: CTA buttons, "Best Value" and "Flagship" badges, eyebrow labels, "Book on WhatsApp" pill text (on WhatsApp green), nav active-state hairline, pricing cards' featured outline, and the proof-bar stat numbers. Never used for body text on dark (fails AA small).
- **`{colors.off-white}` — `#FAF9F5`.** Default ink on dark surfaces and the surface color on `/services` body + photography galleries. The warm off-white (not `#FFFFFF`) matches the Brand Guide and reads softer against the near-black.

**Semantic structure:**

- **Surface** scales from `surface-base` (page background) up through `surface-raised` (cards, pricing tables, retained CTA strips) and `surface-overlay` (modals, mobile nav overlay, sticky bars). Each step adds ~4% luminance so hierarchy reads without hard borders.
- **Ink** splits into `ink-primary` (body, on dark), `ink-secondary` (captions, metadata), `ink-muted` (fine print, footer rule lines). The `*-inverse-*` variants apply to light panels on `/services`.
- **Outline** gives two weights: `outline` (hairline dividers between bands) and `outline-strong` (focus rings, emphasized borders on featured cards).
- **Highlight** is reserved for badges — gold background with black ink, used sparingly: `MOST BOOKED` / `FLAGSHIP` / `BEST VALUE`.

**Palette break: WhatsApp green `#25D366`.** The one place we leave the palette. Reserved exclusively for the primary WhatsApp CTA across every page. Non-negotiable — recognition carries conversion, and recolored WhatsApp buttons convert worse.

## Typography

**Two families:** Archivo Black (display, substitute for the brand's "D.T.S Display") and Inter (body, exactly as the Brand Guide specifies). Both are free Google Fonts — no licensing drama, no font-hosting cost.

- **Display is used sparingly.** A page carries one hero-size headline (`display-xl`) and at most two section-level `display-lg` or `headline-md` headings. Display at small sizes reads clumsy — it's a poster face.
- **Hero headlines** on all primary pages land at `display-xl` (72px desktop / 44px mobile). Shorter sub-pages (`/contact`) also use `display-xl` to anchor; only the long-form bands inside `/packages` and `/services` drop to `display-lg`.
- **Eyebrows** (`SMALL CAPS SPACED TEXT ABOVE A HEADLINE`) are Inter 600, uppercase, 0.18em tracking, always `{colors.accent}`. Every section gets an eyebrow — it's the editorial move that keeps the pages reading like a tear sheet.
- **Body copy** is Inter 400 at 16–18px with a 1.55 line-height. Long sections (How it works, FAQ) use `body-md`; emphasis lines under eyebrows and hero subheads use `body-lg`.
- **Captions and fine print** (30-day validity notes, service area lines, footer bottom bar) use `caption` — Inter 500, 12px, 0.04em tracking. Deliberately tiny so they read as reference, not prose.
- **Prices** are rendered in `price` — Archivo Black at 40px — in `{colors.accent}`. The same style is used for the stat numbers in the Home proof bar.
- **Labels** on buttons, nav links, and tags use Inter 600 at 14px with 0.02em tracking.

## Layout & Spacing

**Max content width** is `{spacing.max-content}` = 1240px, centered on wide screens with `{colors.surface-base}` filling the surround. Content never bleeds edge-to-edge except for hero reels, closing CTA bands, and the proof bar.

**Vertical rhythm** between sections is an editorial 112px on desktop (`section-desktop`) and 64px on mobile (`section-mobile`). This is intentionally wider than a typical SaaS marketing site — it keeps each content band reading as its own tear sheet.

**Gutters** scale with viewport: 20px (mobile), 32px (tablet), 48px (desktop). Nav and footer respect the same gutter at their horizontal padding.

**Spacing scale** uses a 4px base (`spacing.1` = 4px) and doubles cleanly through `spacing.32` = 128px. Named tokens (`gutter-*`, `section-*`, `max-content`) handle layout-level reuse so component tokens stay reusable.

**Grid:** no formal grid system (overkill for brochure scope). Instead we rely on flex rows + CSS grid for the three-door, package, and service tables. When a row needs equal-width cells, it's `grid-template-columns: repeat(N, 1fr)` with `gap: {spacing.6}` to `{spacing.8}`.

**Breakpoints** are the four listed in `EXPERIENCE.md`: mobile (320–599), tablet (600–899), desktop (900–1439), wide (1440+). No custom per-component breakpoints — the layout either stacks or spreads, nothing in between.

## Components

The site uses a small, deliberate component set. Every component token references semantic colors / typography / spacing — no raw hex values in components.

- **`{components.button-primary}`** — Gold pill. Primary non-WhatsApp CTA (used for secondary actions on light panels where WhatsApp-green would clash). Hover lifts to `{colors.accent-hover}`.
- **`{components.button-secondary}`** — Transparent with a `{colors.outline-strong}` hairline border and off-white ink. The "ghost" button used for `See our work`, `See full service menu`, `Email us` etc.
- **`{components.whatsapp-cta}`** — WhatsApp green pill with the official WhatsApp glyph at 20px, left of the label. **The only place the palette breaks.** Used for every "Chat on WhatsApp" / "Book on WhatsApp" / "Lock your date on WhatsApp" primary CTA. Never recolored.
- **`{components.pricing-card}`** — `{colors.surface-raised}` with `{colors.outline}` hairline border, `{rounded.lg}` radius, `{spacing.8}` padding. Featured variants carry `2px solid {colors.accent}` instead, plus a gold badge pill in the top-right corner.
- **`{components.service-row}`** — The table row used on the `/services` light panel. White-ish `{colors.surface-inverse}` background, dark ink, thin `{colors.outline-inverse}` dividers. The rate column is Archivo Black (price typography) in black, right-aligned.
- **`{components.nav}`** — Translucent dark bar with backdrop-blur, 72px tall (64px mobile). Specifies logo height, link typography, hover colors.
- **`{components.hero-video}`** — The reel-background pattern used on Home, Weddings, Music Videos. Specifies aspect ratios, scrim gradient, and poster fallback behavior.

### Component rules of thumb

- Pricing cards and service rows live in **two different surface contexts** (dark cards vs light table) — they look different by design, do not try to unify them.
- Every clickable element has a minimum tap target of **48×48px** per iOS / Material guidance — this matters because TT mobile traffic will dominate.
- Buttons are always pill-shaped (`{rounded.full}`). No square buttons. No subtle `{rounded.md}` corners on CTAs. The editorial look wants either sharp rectangles or full pills; we pick pills for CTAs and sharp rectangles for cards.

## Do's and Don'ts

Lifted from the Brand Guide and extended for the website specifically.

**Do:**
- Use the full-color logo on approved surfaces (`{colors.surface-base}`, `{colors.surface-inverse}`, or a flat gold panel).
- Respect the clear-space rule — minimum padding equal to the "X" height of the logo wordmark around every logo placement.
- Lead with video. Reel-first heroes convert on this site; static-image heroes are the fallback, not the default.
- Keep gold scarce. One gold accent per viewport, two at most. Three or more gold elements in view simultaneously is palette abuse.
- Use the eyebrow pattern on every section — it's the editorial signature.
- Pair big display type with generous negative space. A tight hero is not this brand.

**Don't:**
- Don't stretch, distort, or rotate the logo.
- Don't recolor the logo (blue, pink, gradient, photo-fill — all disallowed).
- Don't put the logo on a busy background or a photograph. If it must sit on photography, use the icon-only variant on a flat black or gold plate.
- Don't use gold for body text on dark — contrast fails AA small.
- Don't use pure white `#FFFFFF`. Always `{colors.off-white}`.
- Don't put sans-serif headlines in italics. Archivo Black is not designed for italic rendering; browsers synthesize it and it looks wrong.
- Don't autoplay with audio. Every hero reel is muted on load. Audio is opt-in via toggle on the Music Videos page only.
- Don't add gradients outside the hero scrim and the subtle radial behind the hero. The brand is flat color — gradients break the editorial feel.
- Don't use emojis in headlines or CTAs. Checkmarks (✓), arrows (→ ↓ ↗), and bullets (·) are the only glyph marks allowed in UI copy.
