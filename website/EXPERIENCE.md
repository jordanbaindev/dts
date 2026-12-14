---
title: D.T.S Media Website — Experience
status: final
sources:
  - docs/business info/00 - Media Kit.jpeg
  - docs/business info/01 - Brand Guide.jpeg
  - docs/business info/02 - Retainer Packages.jpeg
  - docs/business info/03 - Full Service Menu - Video and Weddings.jpeg
  - docs/business info/04 - Full Service Menu - Photography and Music Video.jpeg
  - docs/business info/05 - Full Service Menu - Graphic Design and Branding.jpeg
  - docs/business info/06 - Full Service Menu - Terms and Conditions.jpeg
scope: Multi-page marketing + booking brochure. All CTAs funnel to WhatsApp and email. No forms, no in-page booking.
audience:
  - TT business owners & marketing leads (retainer buyers)
  - couples getting married (wedding package buyers)
  - musicians & artists (music video buyers)
  - one-off photography / graphic design / branding buyers
primary_cta: WhatsApp — tap-to-chat on +1-868-378-8364
secondary_cta: Email — downtoshootmedia@gmail.com
pricing_strategy: Retainer packages shown in full. Individual services shown with "from" prices. 30-day validity disclosed near every "from" price.
chrome: dark-first (#14161A). Light panels (#FAFOF5) only for service-rate tables and photography galleries.
pages:
  - home
  - weddings
  - music-videos
  - services
  - packages
  - contact
---

# D.T.S Media Website — Experience

## Narrative — WHY → HOW → WHAT

The site speaks to three audiences with very different awareness levels. A business owner looking for a retainer is problem-aware (posts falling flat, no time to shoot). A couple getting married is solution-aware (they know they need a videographer, they're comparing vendors). An artist is product-aware (they already know they want a music video, they're choosing a studio). The narrative threads through all three without diluting any.

**WHY D.T.S Media exists.** In Trinidad & Tobago, the brands that grow have one thing in common — a studio partner who produces consistent, well-shot work on a rhythm their audience can feel. The couples and artists who get remembered have footage good enough to sit beside international work. That studio partner is scarce, local, and expensive to assemble piece by piece. D.T.S Media is that partner, built for TT brands, TT couples, and TT artists.

**HOW we work.** Joshua and Tristan run every shoot in-house. Concept, filming, editing, graphic design, delivery — one studio, one crew, one aesthetic through the pipe. Rates sit on this site because transparency is the first proof of professionalism in a market that often hides its numbers. 50% deposit books the date; the balance clears on or before delivery day; one revision round comes standard with every deliverable.

**WHAT you can book.** Three ways in:
- **Monthly content retainers** for brands that need the rhythm (Essentials → Premium, 3-month minimum).
- **Individual bookings** for one-off needs — reels, portraits, flyers, logos, product shoots.
- **Project packages** for the two things that happen once — your wedding, your music video.

Every page funnels to the same next step: a WhatsApp conversation.

## Site map & nav

```
Home (/)
Weddings (/weddings)
Music Videos (/music-videos)
Services (/services)
Packages (/packages)
Contact (/contact)
```

**Top nav (desktop & mobile):** D.T.S logo (left, links to Home) · Weddings · Music Videos · Services · Packages · Contact · "Book on WhatsApp" pill CTA (gold). Nav is sticky with a backdrop-blur over the dark surface. On mobile it collapses to a hamburger menu with the CTA as a persistent pill in the top-right.

**Sticky conversion CTA:** On mobile, a floating "Chat on WhatsApp" button hovers bottom-right from scroll position 400px down to the footer. On desktop, the nav CTA is sufficient.

**Footer:** Logo (wordmark lockup) · tagline "Creative content. Real impact." · email · phone · Instagram · service area line ("Serving Greater Port of Spain, Chaguanas & Arima — travel fees apply beyond.") · copyright · year.

**Taglines in rotation (locked placement):**
- *"Stories through the lens"* → Home hero (primary anchor).
- *"Creative content. Real impact."* → footer and closing CTA band on every page.
- *"Visual identity for a bolder tomorrow."* → header hook on the Services page, Branding section.

## Home

**Role in the site.** The reception hall. A business owner, bride, or artist lands here and reaches *their* page in under three taps: hero → three-door split → their page. Nothing sells on Home; Home routes. Full pricing lives on `/packages` and `/services`; wedding bundles live on `/weddings`; music video tiers live on `/music-videos`.

**URL:** `/`

### Sections, in scroll order

#### 1. Hero — reel background + headline + primary CTA

- **Background:** `hero-reel-placeholder.mp4` — muted autoplay loop, 9:16 crop on mobile, 16:9 on desktop, `preload="auto"`, `playsinline`, graceful fallback to `hero-reel-poster.jpg` when video fails or user has reduced-motion set.
- **Scrim overlay:** linear-gradient from `rgba(20,22,26,0)` at top to `rgba(20,22,26,0.75)` at bottom so headline stays legible against any frame.
- **Eyebrow (top-left area, above the fold):** `D.T.S MEDIA · TRINIDAD & TOBAGO` — `{typography.eyebrow}`, `{colors.accent}` (gold).
- **Headline:** `Stories through the lens.` — `{typography.display-xl}` desktop / `{typography.display-xl-mobile}` mobile, `{colors.ink-primary}`.
- **Supporting line (max 20 words):** `Video, photography & content for Trinidad & Tobago brands, weddings & artists — concept to delivery, all in-house.` — `{typography.body-lg}`, `{colors.ink-secondary}`.
- **Primary CTA:** `Chat on WhatsApp` — `{components.whatsapp-cta}`, opens `https://wa.me/18683788364?text=Hi%20D.T.S%20Media%20—` in a new tab.
- **Secondary CTA:** `See our work` — `{components.button-secondary}`, smooth-scrolls to the Instagram embed section.
- **Scroll cue:** thin gold `↓` arrow at bottom-center on desktop only, hidden on mobile.

#### 2. Proof bar

A single horizontal band directly under the hero on `{colors.surface-base}`, 80px padding top/bottom on desktop (48px mobile). Three stats and a client-logo strip.

- **Stats (3 columns desktop, stack on mobile):**
  - `17K → 40K` · _Social following delivered for a major TT retail brand_
  - `~12%` · _Contribution to that brand's YoY sales growth_
  - `3` · _National brand partners_
- Big number uses `{typography.price}`, `{colors.accent}`. Caption uses `{typography.caption}`, `{colors.ink-secondary}`.
- **Logo strip below stats:** Reebok · Monster Energy · Burger King — monochrome white logos on dark, 40px tall, horizontal row with `{spacing.16}` between. If any logo rights aren't cleared yet, swap in: `Trusted on national campaigns with Reebok, Monster Energy, and Burger King.` as a line of text.
- **Divider hairline** `{colors.outline}` above and below the band.

#### 3. Three-door split — "Where do you want to start?"

- **Section eyebrow:** `WHERE DO YOU WANT TO START?`
- **Three cards, equal width on desktop (stack on mobile):**

| Door | Headline | Body | Routes to |
|---|---|---|---|
| Brand | **Grow your brand** | Monthly content retainers that keep your Instagram, TikTok and Facebook moving — reels, posts, stories, and graphics on a rhythm. | `/packages` |
| Wedding | **Capture your wedding** | Video + photo bundles for the day that only happens once. Four tiers from solo-shoot to full cinematic. | `/weddings` |
| Artist | **Shoot your music video** | Three production tiers — Underground, Standard Professional, Premium Cinematic — scoped around your release. | `/music-videos` |

- **Card surface:** `{colors.surface-raised}`, `{rounded.lg}`, `{spacing.8}` padding, `{elevation.card}`.
- **Hover:** thin gold outline (`1px solid {colors.accent}`), small gold `→` arrow in the top-right animates in.
- **Headline typography:** `{typography.headline-md}`. Body: `{typography.body-md}`, `{colors.ink-secondary}`.
- The whole card is clickable; the arrow is cosmetic (whole card has the `<a>`).

#### 4. Services teaser — "What we shoot"

A compact grid of 6 individual-service tiles with "from" prices, for browsers who don't fit into the three-door buckets (e.g. a one-off portrait session). Routes everyone to `/services` for the full menu.

- **Section eyebrow:** `WHAT WE SHOOT`
- **Grid (3 columns × 2 rows on desktop, 2×3 on tablet, 1×6 on mobile):**
  - Reels & TikToks · _from $350 TTD_
  - Promo Videos · _from $600 TTD_
  - Event Coverage · _from $900 TTD_
  - Portrait / Branding Shoots · _from $500 TTD_
  - Logo Design · _from $1,200 TTD_
  - Graphic Design & Carousels · _from $200 TTD_
- **Tile:** icon or shape token top-left in gold, service name `{typography.headline-sm}`, "from" price in `{typography.label}` gold.
- **Tile hover:** `{colors.surface-raised}` → `{colors.surface-overlay}`, tiny underline grow on the name.
- **"From" validity note below grid:** `All rates in TTD. Issued rates are valid 30 days — WhatsApp to lock yours.` — `{typography.caption}`, `{colors.ink-muted}`.
- **CTA below grid:** `See full service menu →` as a `{components.button-secondary}` ghost button linking to `/services`.

#### 5. Founders — "Who shoots"

- **Section eyebrow:** `WHO SHOOTS`
- **Layout:** 2-column on desktop (photo left 5/12, copy right 7/12), stacked on mobile.
- **Photo:** `founders-joshua-tristan.jpg` — placeholder spec: both founders, environmental portrait, dark backdrop or on-location, slight warm grade. 4:5 crop. If no photo available at launch, use icon lockup against black with their names underneath.
- **Headline:** `Two creators, one studio.` — `{typography.headline-md}`.
- **Body (max 70 words):** _D.T.S Media is Joshua and Tristan. Between us: in-house retail content production, independent brand activations through GymFiends, and national campaigns with Reebok, Monster Energy, and Burger King. We're on every shoot — no subcontracted vision, no junior crew showing up when you booked us._ — `{typography.body-lg}`.
- **No CTA.** This is the proof block, not a conversion block; let the reader keep scrolling.

#### 6. Instagram feed embed — "Latest work"

- **Section eyebrow:** `LATEST WORK`
- **Grid:** 2×4 on desktop (8 latest posts), 2×3 on tablet (6), 2×2 on mobile (4). Each tile is a square crop of the post thumbnail; video posts show a small play glyph in the corner.
- **Embed technology:** Elfsight Instagram Feed Lite (free tier, ~1 line of script) or EmbedSocial. Fallback to a static grid of 6 placeholder stills if the embed script fails.
- **Caption below grid:** `Follow @dts.medialtd — new work every week.` — `{typography.body-md}`, `{colors.ink-secondary}`.
- **CTA:** `Open on Instagram ↗` — `{components.button-secondary}`, opens `https://instagram.com/dts.medialtd` in a new tab.

#### 7. Closing CTA band

- **Background:** full-width `{colors.surface-base}` with a thin gold hairline top and bottom.
- **Centered content:**
  - **Eyebrow:** `READY TO BOOK?`
  - **Headline:** `Let's shoot.` — `{typography.display-lg}` desktop / `{typography.display-lg-mobile}` mobile.
  - **Subhead:** `Creative content. Real impact.` — `{typography.body-lg}`, `{colors.ink-secondary}`.
  - **CTA row:** `Chat on WhatsApp` (`{components.whatsapp-cta}`, primary) + `Email us` (`{components.button-secondary}`, secondary, `mailto:downtoshootmedia@gmail.com?subject=Hi%20D.T.S%20Media`).
  - **Service area line below:** `Serving Greater Port of Spain · Chaguanas · Arima — travel fees apply beyond.` — `{typography.caption}`, `{colors.ink-muted}`.

### Home-specific states

- **Hero video fails or user has `prefers-reduced-motion`:** fall back to `hero-reel-poster.jpg`, no video, no autoplay.
- **Slow connection:** poster shows first, video swaps in on `canplaythrough`.
- **Instagram embed fails:** show the 6 placeholder stills with the "Open on Instagram" button still prominent.
- **Logo strip fails to load:** the "Trusted on national campaigns with…" text line is the fallback.

### Done when

A visitor can land at `/`, understand within 10 seconds what D.T.S Media does and where to go next for their audience, and reach `/wa.me/18683788364` within three taps from any section.

## Weddings

**Role in the site.** The decision page for couples who are solution-aware and comparing vendors. The reel at the top is the pitch; the package table below is the price-shop; the deposit/terms section is the safety net; the CTA is WhatsApp to lock the date.

**URL:** `/weddings`

### Sections, in scroll order

#### 1. Hero — reel-first

- **Background:** `weddings-hero-reel.mp4` — 30–45 sec highlight reel cut from real wedding footage (or placeholder `weddings-hero-placeholder.mp4` until a real cut is delivered). Autoplay muted loop with poster fallback. Audio toggle in bottom-right if audio is desired on this specific page.
- **Scrim:** same gradient treatment as Home hero.
- **Eyebrow:** `D.T.S WEDDINGS`
- **Headline:** `Your day. Shot like a film.` — `{typography.display-xl}`.
- **Supporting line:** `Four bundles pairing video and photography under one crew booking — from solo coverage to full cinematic crews with drone.`
- **Primary CTA:** `Lock your date on WhatsApp` — opens WhatsApp with prefilled `Hi D.T.S Media, I want to lock a wedding date for [date].`
- **Secondary CTA:** `See packages ↓` — scrolls to the package table.

#### 2. The four packages

A four-column comparison on desktop, stacked cards on mobile. The whole business of this page.

| Package | Price (TTD) | Hours | Crew | Deliverables |
|---|---|---|---|---|
| **The Budget Solo Shoot** | **$2,800** | 5 hrs | 1 creator | Either 100 edited photos OR a 2-min highlight reel — client picks one |
| **The Essential Bundle** | **$4,000** | 5 hrs | 2 crew (1 photographer + 1 videographer) | 100 edited photos AND a 2-min highlight reel |
| **Classic** | **$6,500** | 8 hrs | 3 crew (2 videographers + 1 photographer) | 175 edited photos · 4–5 min highlight film · raw ceremony footage |
| **Premium** _(flagship)_ | **$11,000** | 10–12 hrs | 4 crew + drone (2 videographers + 2 photographers) | 250 edited photos · 8–12 min cinematic film · same-day teaser clip · full raw footage |

- **Card layout:** each package on `{colors.surface-raised}`, `{rounded.lg}`, `{spacing.8}` padding. Price in `{typography.price}` gold. Features list below.
- **"Flagship" badge** on Premium: small gold pill top-right, label `MOST BOOKED` or `FLAGSHIP` — user to pick.
- **Each card CTA:** `Book this package →` opens WhatsApp with the package name prefilled.

#### 3. What's included in every wedding booking

A small checklist band on `{colors.surface-base}` beneath the package cards. Makes the baseline trust clear.

- ✓ 50% deposit books your date
- ✓ One revision round on your highlight film and gallery
- ✓ On-location crew within Greater Port of Spain, Chaguanas & Arima
- ✓ Delivery on or before the agreed date
- ✓ Online gallery for sharing photos with family & guests

#### 4. Add-ons

Simple two-column list. These are the only variables that move price up from the base package.

| Add-on | Rate (TTD) |
|---|---|
| Extra hour of coverage | +$350 |
| Extra camera operator | +$700 |
| Drone (Solo / Essential / Classic — Premium includes it) | +$600 |
| Second event day (rehearsal dinner, after-party, next-day brunch) | +$2,500 |
| Rush edit — 72 hr turnaround | +$450 (or 25% rush fee on total) |

#### 5. How it works

A four-step row on dark, gold number chips on the left of each step, body copy right.

1. **WhatsApp to check your date.** Dates are first-come first-locked. We hold tentatively while you decide.
2. **50% deposit confirms the booking.** Deposit is non-refundable; deposit is what locks the date in our calendar.
3. **We plan the shoot together.** Shot list, must-have moments, sunset cover shot, family formal order.
4. **Delivery within the agreed window.** Photos first, highlight film second, raws if included in your package.

#### 6. Deposit & dates — the one page you should read

One tight band in `{colors.surface-raised}`, 48px padding, outline-strong border. The section nobody reads closely but everyone asks about on WhatsApp.

> **Deposits are non-refundable.** A 50% deposit books your date and holds it against other inquiries. The balance is due on or before the day of the event.
>
> **Rescheduling with 30+ days' notice** is free and subject to availability. Less than 30 days, a $500 rescheduling fee applies.
>
> **Cancellations less than 14 days** before the booked date forfeit the full deposit. Earlier cancellations may apply the deposit to a future booking within 90 days.
>
> **Weather:** outdoor shoots affected by severe weather reschedule at no additional charge, subject to availability.
>
> **Commercial use of wedding content** requires separate written permission.

#### 7. FAQ-lite — three questions, no accordion

Three short Q/A pairs stacked, no collapse behavior (brochure, not SaaS). Pulled from the Terms + what couples actually ask on first contact.

- **"Do we get the raw footage?"** — Not in the base packages. Raws are included in Premium, available as an add-on in others. We hold raws for 90 days after delivery.
- **"Can you travel beyond Port of Spain?"** — Yes. Travel fees apply beyond Greater POS / Chaguanas / Arima, quoted per location on WhatsApp.
- **"What if I need to move the date?"** — With 30+ days' notice, no fee. Less than 30 days, $500 fee. Dates move subject to crew availability.

#### 8. Closing CTA band

Same shape as Home's closing CTA, with wedding-specific copy.

- **Eyebrow:** `READY TO LOCK YOUR DATE?`
- **Headline:** `Dates fill fast between December and April.`
- **Subhead:** `WhatsApp us the date you want — we'll tell you in minutes if the crew is free.`
- **CTAs:** `Chat on WhatsApp` + `Email us`

### Weddings-specific states

- **Reel fails to load:** fall back to a single hero still (e.g., a bride-walking-down-the-aisle frame) with the same overlay copy.
- **Audio toggle:** if a user enables audio on the reel, pause the loop on tab blur so no audio plays on hidden tabs.

### Done when

A couple comparing vendors can read the four packages in under 60 seconds, understand what their deposit buys them, know the cancellation window, and reach `wa.me/18683788364?text=Hi%20D.T.S%20Media,%20I%20want%20to%20lock%20a%20wedding%20date` within two taps.

## Music Videos

**Role in the site.** The decision page for artists who already know they want a music video and are choosing a studio. Reel does the pitching; three tiers set expectations and price ranges.

**URL:** `/music-videos`

### Sections, in scroll order

#### 1. Hero — reel-first

- **Background:** `music-video-hero-reel.mp4` — 25–40 sec montage cut across prior MV work, color-graded to the brand. Placeholder `music-video-hero-placeholder.mp4` until real cut lands. Audio toggle — on by default here is tempting but **keep muted autoplay**; hover on the toggle to unmute. Music videos with audio-on autoplay get killed by browsers and spook corporate wifi.
- **Eyebrow:** `D.T.S MUSIC VIDEOS`
- **Headline:** `Music videos that look like releases, not uploads.`
- **Supporting line:** `Three production tiers scoped around your release — from one-location underground shoots to multi-day cinematic productions.`
- **Primary CTA:** `Scope your video on WhatsApp`
- **Secondary CTA:** `See tiers ↓`

#### 2. The three tiers

Three cards side-by-side on desktop, stacked on mobile. Each tier is an envelope around a scope, not a fixed deliverable list like Weddings — final scope is quoted per project.

| Tier | Price (TTD) | Scope | What you get |
|---|---|---|---|
| **The Underground** | **$3,200** | 1 location (outdoor / natural light) · solo shooter · 1–2 outfits · standard color grading | Full edited music video · 20–30 BTS / promo photos |
| **The Standard Professional** | **$6,000** | 1–2 locations · basic lighting & gimbal work · small crew (assistant / lighting tech) · storyline elements mixed with performance | Full edited music video · 50+ edited promo photos |
| **The Premium / Cinematic** | **From $12,000** | Multiple locations · advanced lighting · full crew · advanced VFX, transitions & heavy grading · concept treatment & scriptwriting | Full edited cinematic music video · full photo package · teaser clips cut for socials |

- **Card layout:** same `{components.pricing-card}` as Weddings. Price in `{typography.price}` gold.
- **"From" tag** on Premium: small label below price, `{typography.caption}` muted, reading `scope and crew confirmed per project`.
- **Each card CTA:** `Scope this tier →` opens WhatsApp with the tier name prefilled.

#### 3. How it works

Four-step row, same structure as Weddings.

1. **WhatsApp us the track + release date.** We'll listen and read the vibe before pricing anything.
2. **We build a treatment.** Underground gets a shot list; Standard Pro gets a treatment doc; Premium gets concept + scriptwriting.
3. **50% deposit books the shoot days.** Deposit is non-refundable and locks crew availability for your window.
4. **Shoot → edit → one revision round → delivery.** Rush turnaround available at +25% on total.

#### 4. Add-ons & notes

A compact strip. Music video shoots share the same global add-ons (extra hour, extra operator, drone, rush), but a few are more relevant here:

- **Drone:** +$600 (included in Premium)
- **Rush edit (72 hr):** +25% on total booking
- **Additional location days:** scoped per project
- **Raw footage purchase:** quoted per project (not standard; raws remain property of D.T.S Media)

#### 5. Closing CTA band

- **Eyebrow:** `GOT A RELEASE COMING?`
- **Headline:** `Lock a shoot day before your date books up.`
- **Subhead:** `Underground slots can turn around in two weeks. Cinematic productions need 4–8 weeks of pre.`
- **CTAs:** `Chat on WhatsApp` + `Email us`

### Done when

An artist can read the three tiers, understand what each envelope buys them, and reach `wa.me/18683788364?text=Hi%20D.T.S%20Media,%20I%20want%20to%20scope%20a%20[tier]%20music%20video` within two taps.

---

## Services

**Role in the site.** The full menu — every individual booking available outside the retainer + wedding + music-video flagships. This is the page that answers *"Do you also do [portrait / product shot / logo / flyer]?"* with a price.

**URL:** `/services`

### Chrome inversion

This is the one content page that flips from dark to light. The service tables read better in ink on off-white; the rate columns scan faster; and switching surface creates a visual cue that "you're in the menu now." Nav stays dark (sticky, backdrop-blur), hero flips to light, body flips to light, footer returns to dark.

### Sections, in scroll order

#### 1. Hero (light panel)

- **Background:** `{colors.surface-inverse}` (off-white). No reel here.
- **Eyebrow:** `THE FULL SERVICE MENU` — `{colors.accent}` (gold stays gold on light).
- **Headline:** `Everything we shoot, make, and design.` — `{typography.display-lg}`, `{colors.ink-inverse-primary}`.
- **Supporting line:** `All rates in Trinidad &amp; Tobago Dollars. Issued rates are valid 30 days — WhatsApp to lock yours.`
- **Primary CTA:** `Chat on WhatsApp` (`{components.whatsapp-cta}`).

#### 2. Video & Reels (light table)

Full rate table from page 1 of the service menu, laid out as a `{components.service-row}` table on light panel.

| Service | Details | Rate (TTD) |
|---|---|---|
| Trend / Transition Reel | Quick trend-based edit, lower production, fast turnaround | **$350** |
| Standard Reel | Original concept, up to 60 sec, 1 location | **$450** |
| Multi-Clip / Montage Reel | Multiple shots or locations cut into one edit | **$550** |
| Talking-Head / UGC Reel | Presenter-style, testimonial or POV feel | **$400** |
| Promo Video: Basic | 30–45 sec, simple concept, 1 location | **$600** |
| Promo Video: Standard | 60 sec, scripted, on-brand graphics | **$1,000** |
| Promo Video: Premium | 90–120 sec, multiple locations and/or voiceover | **$1,500** |
| Editing Only | Client-supplied footage, per finished video | **$275** |

#### 3. Photography & Event / Shoot Coverage (light table)

| Service | Details | Rate (TTD) |
|---|---|---|
| Portrait / Branding Shoot | 1 hr, 1 location, 15 edited photos | **$500** |
| Product Photography | Up to 20 products, on-brand styling | **$400** |
| Event Photography | Up to 4 hrs, 1 photographer, edited gallery | **$900** |
| Event / Activation Coverage | Up to 4 hrs, 1 videographer, highlight edit | **$1,200** |

#### 4. Graphic Design & Branding (light table)

Header inherits the brand's third tagline: **"Visual identity for a bolder tomorrow."** as the section intro line.

| Service | Details | Rate (TTD) |
|---|---|---|
| Single Static Post | One on-brand feed graphic | **$200** |
| Carousel Post | 3–5 slides, designed as a set | **$450** |
| Story Graphic Set | 3–5 story frames | **$250** |
| Branded Template Set | 3–5 reusable templates, editable source files | **$750** |
| Flyer / Print Graphic | Digital and print-ready file | **$325** |
| Logo Design | 3 concepts, 2 revision rounds, final vector + web files | **$1,200** |
| Full Brand Identity | Logo, colors, typography, brand guide & templates | **$3,000** |
| Custom Illustration | Scope-dependent | **From $400** |

#### 5. Global add-ons & terms (light panel, compact)

- Extra hour of coverage · +$350
- Extra camera operator · +$700
- Drone (Solo / Essential / Classic weddings) · +$600
- Second event day · +$2,500
- Rush edit (72 hr turnaround) · +25% rush fee on total

Below the add-ons, a 3-line disclosure bar:

- `All rates include one round of minor revisions unless otherwise noted. Additional revision rounds are billed at $250 each.`
- `50% deposit confirms every booking. Deposits are non-refundable. Balance due on or before delivery.`
- `Raw footage and source files are not included in any package and remain the property of D.T.S Media unless purchased separately.`

#### 6. Monthly content retainer teaser (dark band)

A single-band card that flips back to dark to pull the eye toward the retainer page.

- **Eyebrow:** `NEED THIS ON A RHYTHM?`
- **Headline:** `Monthly content retainers start at $1,450 TTD.`
- **CTA:** `See retainer packages →` → `/packages`

#### 7. Closing CTA band (dark)

Same shape as Home's closing CTA. `Let's shoot.` headline, `Creative content. Real impact.` tagline, WhatsApp + email CTAs.

### Done when

Any visitor can find a specific service, see its rate in TTD, understand what's included and excluded, and reach WhatsApp from any row.

---

## Packages (Retainers)

**Role in the site.** The deep page for retainer buyers — TT business owners, marketing leads, F&B / retail / fitness brands that need consistent output.

**URL:** `/packages`

### Sections, in scroll order

#### 1. Hero

- **Background:** `{colors.surface-base}` with a subtle gold-tinted radial behind the headline. Could use a single tasteful photo of the aperture icon or a carousel still as a second layer — kept subtle.
- **Eyebrow:** `MONTHLY CONTENT RETAINERS`
- **Headline:** `Pick your rhythm.` — `{typography.display-xl}`.
- **Supporting line:** `Four retainer tiers built around how much content you need per month. Three-month minimum term. All rates in Trinidad &amp; Tobago Dollars.`
- **Primary CTA:** `Chat about retainers on WhatsApp`
- **Secondary CTA:** `Compare tiers ↓`

#### 2. The four retainer tiers

Four cards side-by-side on desktop (one row), 2×2 grid on tablet, stacked on mobile. Premium is the "flagship" / "best value" card, outlined in gold with a label.

| Tier | Price (TTD / mo) | Reels / TikToks | Static posts | Story sets | Promo video | Revision |
|---|---|---|---|---|---|---|
| **Essentials** | **$1,450** | 2 | 4 | — | — | 1 round |
| **Starter** | **$2,800** | 4 | 8 | — | — | 1 round |
| **Growth** | **$5,700** | 8 | 12 | 4 | — | 1 round |
| **Premium** _(best value)_ | **$9,500** | 12 | 16 | 8 | 1 | 1 round |

- **Card layout:** `{components.pricing-card}`. Price in `{typography.price}` gold. Checkmarks (`✓`) in gold for each deliverable.
- **"Best value" badge** on Premium: gold pill, top-right.
- **Each card CTA:** `Start [tier] on WhatsApp →` opens WhatsApp with the tier name prefilled.
- **3-month minimum line** under each card: `3-month minimum term.` in `{typography.caption}` muted.

#### 3. What's included in every retainer

- ✓ Monthly content calendar planning
- ✓ All filming + editing + graphic design in-house
- ✓ Delivery to a shared folder you can download or forward
- ✓ Captions, sound design, and motion graphics on video pieces
- ✓ Flyers and print-ready files where the plan calls for them
- ✓ One round of minor revisions per deliverable

#### 4. How a retainer month works

Four-step row:

1. **Monthly plan on day 1.** We align on themes, campaigns, and the shoot day(s) for the month.
2. **One or two shoot days.** Everything captured in-house, scheduled around your calendar.
3. **Content delivered through the month.** Reels and posts drip on schedule — you review, we revise, we post (if that's how you want it).
4. **Month-end review.** Short check-in on what performed and what to shift for next month.

#### 5. Scaling up or down

- Retainers can move up a tier between months with notice; moving down a tier starts on the next billing cycle.
- One-off needs outside the plan (an extra flyer, a bonus reel) are billed at the individual service rates on `/services` and discounted ~10% because you're on a retainer.
- `3-month minimum term.` is a floor, not a lock — after month 3, continue month-to-month or renew in packs of three.

#### 6. FAQ-lite — three questions

- **"What if I don't use all my deliverables in a month?"** Deliverables don't roll over. The rhythm is the point — if you need less content, a smaller tier fits better.
- **"Do you post for us, or just deliver the files?"** Either works. Default is delivery to a shared folder; posting on your behalf is available on Growth and Premium as a managed add-on.
- **"Can we pause a month?"** We can pause once per 12-month relationship with 14 days' notice. Pausing twice in a quarter counts as ending the retainer.

#### 7. Closing CTA band (dark)

- **Eyebrow:** `READY TO GO ON A RHYTHM?`
- **Headline:** `Start your retainer.`
- **Subhead:** `Tell us which tier fits — we'll plan month one together.`
- **CTAs:** `Chat on WhatsApp` + `Email us`

### Done when

A business owner can compare the four tiers at a glance, see exactly what they get per month, understand the 3-month floor, and reach WhatsApp from each tier card.

---

## Contact

**Role in the site.** The landing surface for anyone who already knows what they want and just needs the phone number. Also the shortest page — no scroll required on desktop.

**URL:** `/contact`

### Sections

#### 1. Hero — tight, no reel

- **Background:** `{colors.surface-base}` with the aperture icon rendered large (480px) at 15% opacity in the top-right corner. No video.
- **Eyebrow:** `GET IN TOUCH`
- **Headline:** `Let's shoot.` — `{typography.display-xl}`.
- **Supporting line:** `Fastest way to reach us is WhatsApp. We answer same-day, Monday–Saturday.`

#### 2. The four channels (card grid)

Four cards on a 2×2 grid on desktop, stacked on mobile. Each card is big, tappable, and routes to the actual channel.

| Channel | Card content | Action |
|---|---|---|
| **WhatsApp** _(primary — gold outlined)_ | `1-868-378-8364` · `Tap to chat — fastest response` | Opens `https://wa.me/18683788364` |
| **Email** | `downtoshootmedia@gmail.com` · `Response within 24 hours on business days` | Opens `mailto:downtoshootmedia@gmail.com` |
| **Phone** | `1-868-378-8364` · `Call Mon–Sat, 9am–6pm AST` | Opens `tel:+18683788364` |
| **Instagram** | `@dts.medialtd` · `DM us, or see the latest work` | Opens `https://instagram.com/dts.medialtd` |

- **Card layout:** `{colors.surface-raised}`, `{rounded.lg}`, `{spacing.8}` padding. Icon top-left in gold (WhatsApp, envelope, phone, IG). WhatsApp card has `1px solid {colors.accent}` to visually mark it as primary.

#### 3. Service area + travel

One line under the cards.

> Based in Trinidad. Serving Greater Port of Spain, Chaguanas & Arima at standard rates. Travel beyond quoted per location — just mention the venue on WhatsApp and we'll come back with a figure.

#### 4. Response time & office hours

Compact strip, caption weight.

- WhatsApp: **same-day**, Monday–Saturday.
- Email: **within 24 hours** on business days.
- Calls: **Mon–Sat 9am–6pm AST**.
- Sundays: we're probably shooting. Messages answered Monday.

#### 5. Closing tagline (no CTA)

Centered, large, gold.

> `Creative content. Real impact.`

### Done when

A visitor can tap exactly one card and start a conversation on their preferred channel, with no form to fill, no information collected, and clear expectations on when they'll hear back.

## Global components (nav, footer, sticky CTA)

### Top navigation

- **Height:** 72px desktop, 64px mobile.
- **Background:** `rgba(20,22,26,0.85)` with 12px backdrop blur. 1px bottom hairline `{colors.outline}`.
- **Logo:** Combined lockup from `docs/brand assets/logo.svg` at 32–36px height, left side. Logo always links to `/`.
- **Nav links (desktop):** Weddings · Music Videos · Services · Packages · Contact. Uses `{typography.label}`, `{colors.ink-primary}`. Hover color `{colors.accent}`.
- **Active state:** gold hairline under the current-page link, 2px high, `{colors.accent}`.
- **Nav CTA (desktop, far right):** `Book on WhatsApp` as a `{components.whatsapp-cta}` pill.
- **Mobile:** hamburger icon far right. Tapping opens a full-screen overlay with the same links stacked large (`{typography.headline-md}` size), plus the WhatsApp CTA at the bottom. Close with a clear X in the top-right.

### Footer

- **Background:** `{colors.surface-base}` with a 1px top hairline `{colors.outline}`.
- **Padding:** 64px top/bottom desktop, 48px mobile.
- **Layout:** 4-column desktop, 2×2 grid on tablet, stacked on mobile.
  - **Column 1:** Wordmark lockup from `docs/brand assets/logo_text.svg`. Below it: `Creative content. Real impact.` in `{typography.body-md}`, `{colors.ink-secondary}`.
  - **Column 2 — Pages:** Home · Weddings · Music Videos · Services · Packages · Contact.
  - **Column 3 — Contact:** `downtoshootmedia@gmail.com` (mailto) · `+1 (868) 378-8364` (tel + wa.me) · `@dts.medialtd` (IG).
  - **Column 4 — Area:** `Serving Greater Port of Spain, Chaguanas & Arima. Travel fees apply beyond.`
- **Bottom bar:** © D.T.S Media [year] · `All rates in TTD. Issued rates valid 30 days.` in `{typography.caption}`, `{colors.ink-muted}`.

### Sticky conversion CTA (mobile only)

- **Appearance:** floating circular / pill button in the bottom-right corner, 56px diameter or ~60×180px pill with WhatsApp logo and label `Book`.
- **Trigger:** appears when user scrolls past 400px from top; disappears when they hit the footer.
- **Z-index:** above everything except the mobile nav overlay.
- **Action:** opens `wa.me/18683788364` in the system WhatsApp app or wa.me web.

### Closing CTA band (reused across pages)

- Full-width, `{colors.surface-base}`, 112px top/bottom padding desktop (72px mobile).
- Eyebrow + big headline + subhead + two CTAs (WhatsApp primary, email secondary).
- Lives at the bottom of every page except `/contact` (which replaces it with the closing tagline).

---

## States — empty, loading, error, offline

**Brochure scope note:** this site has no forms, no accounts, and no data fetching outside the IG embed and one or two video elements. States are narrow by design.

| State | Where it applies | Behavior |
|---|---|---|
| Video poster | All hero reels | Show `*-hero-poster.jpg` immediately; swap in video on `canplaythrough`. If video fails or user has `prefers-reduced-motion`, keep the poster, no video. |
| Reduced motion | Hero reels + scroll animations | Respect `prefers-reduced-motion: reduce` — disable autoplay video, drift animations, scroll cue bounce, and card lift transforms. Hover color changes stay. |
| IG embed loading | Home, Instagram section | Show a 6-tile skeleton grid with `{colors.surface-raised}` tiles while the embed script loads. Replace with embed on load. |
| IG embed fails | Home, Instagram section | Hide skeleton, show six static placeholder tiles with the aperture icon watermarked, plus the `Open on Instagram ↗` CTA still prominent. |
| Image fails | Any `<img>` | Show the gold aperture icon at 48px centered on a `{colors.surface-raised}` block of the same aspect. Caption remains visible if present. |
| Slow network | All pages | Video elements use `preload="metadata"`; above-fold images use `loading="eager"`, below-fold `loading="lazy"`. |
| Offline / no JS | All pages | CTAs still work (anchor links). Hero video is replaced by poster. Smooth-scroll falls back to instant jump. IG embed hides to fallback tiles. |
| 404 | `/*` not matching a defined page | Full-page dark surface. Big headline: `We couldn't find that shoot.` Supporting line: `The page moved or never existed. Back to the Home page, or book on WhatsApp.` Two CTAs: `Home` + `Chat on WhatsApp`. |

---

## Accessibility & responsive rules

### Accessibility posture

Per the UX designer's charter, formal WCAG compliance is opt-in. For D.T.S Media we hold the following **baseline** (not full AA certification unless the client explicitly requests it):

- **Contrast:** off-white text on black surface passes AA large and small. Gold `{colors.accent}` on black measures ~5.4:1 — passes AA large (18pt+) and large bold (14pt+), fails AA small body. **Rule:** gold is for display headlines, eyebrow labels, CTA buttons with black text, and accents — never for body paragraphs on dark.
- **Focus rings:** every interactive element gets a 2px `{colors.outline-strong}` outline at `offset: 2px`. Buttons and CTA pills show a slightly thicker gold ring on focus.
- **Keyboard navigation:** tab order follows DOM order; nav → hero CTAs → in-page sections → footer. No keyboard traps.
- **Reduced motion:** honored on all autoplay, drift, and hover animations.
- **Alt text:** every image needs a short, descriptive alt. The aperture icon alt is `D.T.S Media logo`. Hero reels have `aria-hidden="true"` because they are decorative; the scrim copy carries the meaning.
- **Heading hierarchy:** one `h1` per page (the hero headline). Section eyebrows are `<p class="eyebrow">`, not headings. Section headlines are `h2`. Sub-sections (within packages, etc.) are `h3`.

### Responsive breakpoints

| Breakpoint | Width | Layout notes |
|---|---|---|
| Mobile | 320–599px | Stacked columns, 20px gutter, nav hamburger, sticky WhatsApp FAB visible, display-type uses `*-mobile` scale. |
| Tablet | 600–899px | 2-column grids where applicable, 32px gutter, hamburger still. |
| Desktop | 900–1439px | Full multi-column, 48px gutter, no hamburger, no sticky FAB (nav CTA suffices). |
| Wide | 1440px+ | Content max-width caps at `{spacing.max-content}` (1240px), centered, with surrounding void on `{colors.surface-base}`. |

### Mobile-specific adjustments

- Hero video aspect ratio flips to 9:16 on mobile portrait.
- Three-door cards stack full-width, 16px gap.
- Package comparison table collapses from a 4-col table to stacked cards.
- The service tables on `/services` keep their table structure but reduce column padding and allow horizontal scroll if the rate column would wrap.
- The sticky WhatsApp FAB appears only on mobile; on tablet the nav CTA handles it.

---

## Open questions

- **Reel assets:** real wedding and music-video reels replace `*-hero-placeholder.mp4` when delivered. Spec: 25–45 sec, muted-loop friendly (no audio-dependent cuts), ends on a frame that doesn't look like "end of video" (so the loop is invisible).
- **Founder photo:** `founders-joshua-tristan.jpg` — spec waiting on shoot. Placeholder behavior is the icon lockup + names.
- **"Flagship" wording on Weddings Premium:** pick between `MOST BOOKED` and `FLAGSHIP`. Default to `FLAGSHIP` to avoid any factual claim. [ASSUMPTION: default FLAGSHIP]
- **IG embed provider:** Elfsight free tier vs. EmbedSocial vs. a hand-rolled fetch of the latest 8 posts via a small server. For a brochure, Elfsight free tier is the lowest ops cost. [ASSUMPTION: Elfsight free tier]
- **Reebok / Monster Energy / Burger King logo usage rights:** need written OK to display their trademarks. Fallback to the text line is already specced.
- **Service area travel fee structure:** not published on the site by design — "quoted per location" is the policy. Confirmed.
- **Multi-day wedding bookings outside the "second event day" add-on:** not covered — route to WhatsApp for custom quotes. No specific UX surfacing needed.
- **Blog / case studies:** not included in v1 scope. Can be added as a sub-route under `/services/[slug]` later if evidence-forward storytelling becomes needed.
