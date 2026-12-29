<!-- Music Videos (/music-videos) — E01-REQ-27..32, 30.1, 49..53, 54, 55.
     Composes the five sections from EXPERIENCE.md#music-videos on top of the
     S1.1 scaffold:
       1. HeroReel (poster-only in v1) + eyebrow + headline + CTAs +
          opt-in audio toggle (DESIGN.md §Reel audio permits this on /music-videos only)
       2. Three PricingCards (Underground, Standard Professional, Premium / Cinematic)
       3. How-it-works four-step row
       4. Add-ons strip
       5. Closing CTA band (overridden via definePageMeta → layouts/default.vue)
-->
<script setup lang="ts">
const smoothScroll = useSmoothScroll()
const config = useRuntimeConfig()
const route = useRoute()

// Closing-band override — EXPERIENCE.md#music-videos §5. Service-area line is
// off here because the service-area line only belongs on Home (round-1 lesson
// from S1.1 #15, carried through S1.2).
definePageMeta({
  closingBand: {
    eyebrow: 'Got a release coming?',
    headline: 'Lock a shoot day before your date books up.',
    subhead:
      'Underground slots can turn around in two weeks. Cinematic productions need 4–8 weeks of pre.',
    whatsappText:
      'Hi D.T.S Media, I want to scope a music video.',
    whatsappLabel: 'Chat on WhatsApp',
    emailSubject: 'Hi D.T.S Media — music video',
    showServiceArea: false,
  },
})

const title = 'Music videos | D.T.S Media'
const description =
  'Three production tiers scoped around your release — Underground $3,200, Standard Professional $6,000, Premium / Cinematic from $12,000 TTD. WhatsApp D.T.S Media to scope yours.'

const canonical = computed(() => {
  const base = String(config.public.siteUrl || '')
  if (!base) return undefined
  return `${base.replace(/\/$/, '')}${route.path}`
})

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: '/og/og-default.jpg',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead(() => ({
  link: canonical.value ? [{ rel: 'canonical', href: canonical.value }] : [],
}))

// Three MV tiers per EXPERIENCE.md#music-videos §2.
// Tier-name grammar in prefill ships verbatim per the Decisions block in
// -plan.md (default: ship the EXPERIENCE.md form; swap per-tier `ctaText`
// only if Joshua / Tristan return with the `an Underground` / short-label
// alternative).
const tiers = [
  {
    tier: 'The Underground',
    price: '$3,200',
    cadence: 'TTD',
    bullets: [
      '1 location (outdoor / natural light)',
      'Solo shooter',
      '1–2 outfits',
      'Standard color grading',
      'Full edited music video',
      '20–30 BTS / promo photos',
    ],
    ctaLabel: 'Scope this tier →',
    ctaText:
      'Hi D.T.S Media, I want to scope a The Underground music video.',
    featured: false,
    badge: '',
    minTerm: '',
  },
  {
    tier: 'The Standard Professional',
    price: '$6,000',
    cadence: 'TTD',
    bullets: [
      '1–2 locations',
      'Basic lighting & gimbal work',
      'Small crew (assistant / lighting tech)',
      'Storyline elements mixed with performance',
      'Full edited music video',
      '50+ edited promo photos',
    ],
    ctaLabel: 'Scope this tier →',
    ctaText:
      'Hi D.T.S Media, I want to scope a The Standard Professional music video.',
    featured: false,
    badge: '',
    minTerm: '',
  },
  {
    tier: 'The Premium / Cinematic',
    price: 'From $12,000',
    cadence: 'TTD',
    bullets: [
      'Multiple locations',
      'Advanced lighting · full crew',
      'Advanced VFX, transitions & heavy grading',
      'Concept treatment & scriptwriting',
      'Full edited cinematic music video',
      'Full photo package · teaser clips cut for socials',
    ],
    ctaLabel: 'Scope this tier →',
    ctaText:
      'Hi D.T.S Media, I want to scope a The Premium / Cinematic music video.',
    featured: false,
    badge: '',
    // E01-REQ-30.1 — caption below the price in {text-caption} muted styling.
    minTerm: 'scope and crew confirmed per project',
  },
]

// §3 how-it-works — four steps, copy verbatim.
const steps = [
  {
    title: 'WhatsApp us the track + release date',
    body:
      "We'll listen and read the vibe before pricing anything.",
  },
  {
    title: 'We build a treatment',
    body:
      'Underground gets a shot list; Standard Pro gets a treatment doc; Premium gets concept + scriptwriting.',
  },
  {
    title: '50% deposit books the shoot days',
    body:
      'Deposit is non-refundable and locks crew availability for your window.',
  },
  {
    title: 'Shoot → edit → one revision round → delivery',
    body:
      'Rush turnaround available at +25% on total.',
  },
]

// §4 add-ons — compact strip, four items with inline rate.
const addOns = [
  { name: 'Drone', rate: '+$600', note: 'Included in Premium' },
  { name: 'Rush edit (72 hr)', rate: '+25% on total', note: '' },
  { name: 'Additional location days', rate: 'Scoped per project', note: '' },
  {
    name: 'Raw footage purchase',
    rate: 'Quoted per project',
    note: 'Raws remain property of D.T.S Media',
  },
]
</script>

<template>
  <div>
    <!-- 1. Hero — reel-first with opt-in audio toggle (E01-REQ-27, 28, 29,
         49, 50, 52, 53). HeroReel ships poster-only in v1 (same pattern as
         Home + Weddings): no src is passed, so no <source> child renders and
         the browser stays on the poster. `audio-toggle` renders the
         hover-to-unmute button and wires the tab-blur pause; both stay inert
         under reduced-motion by construction. -->
    <section aria-labelledby="music-videos-hero-heading">
      <HeroReel
        poster="/reels/music-video-hero-poster.jpg"
        :bleed="true"
        :audio-toggle="true"
      >
        <div
          class="mx-auto h-full flex flex-col justify-between px-5 md:px-12 py-10 md:py-16"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow pt-6 md:pt-10">D.T.S Music Videos</p>
          <div class="pt-20 md:pt-28 max-w-[900px]">
            <h1
              id="music-videos-hero-heading"
              class="font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
            >
              Music videos that look like releases, not uploads.
            </h1>
            <p class="mt-6 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
              Three production tiers scoped around your release &mdash; from one-location underground shoots to multi-day cinematic productions.
            </p>
            <div class="mt-10 flex flex-wrap gap-4 items-center">
              <WhatsappCta
                label="Scope your video on WhatsApp"
                text="Hi D.T.S Media, I want to scope a music video."
              />
              <a
                href="#tiers"
                class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
                @click.prevent="smoothScroll('#tiers')"
              >
                See tiers &darr;
              </a>
            </div>
          </div>
          <div class="pb-6 md:pb-10 flex justify-center">
            <span class="hidden md:inline text-accent text-xl" aria-hidden="true">&darr;</span>
          </div>
        </div>
      </HeroReel>
    </section>

    <!-- 2. The three tiers (E01-REQ-30 / 30.1). -->
    <section id="tiers" aria-labelledby="tiers-heading" class="w-full">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">The three tiers</p>
        <h2
          id="tiers-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Pick the envelope. We scope the inside.
        </h2>
        <ul class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <li v-for="t in tiers" :key="t.tier" class="h-full">
            <PricingCard
              :tier="t.tier"
              :price="t.price"
              :cadence="t.cadence"
              :bullets="t.bullets"
              :cta-label="t.ctaLabel"
              :cta-text="t.ctaText"
              :featured="t.featured"
              :badge="t.badge"
              :min-term="t.minTerm"
            />
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. How it works (E01-REQ-31). Same shape as /weddings §5. -->
    <section class="w-full border-t border-outline" aria-labelledby="how-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">How it works</p>
        <h2
          id="how-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Track &middot; treatment &middot; deposit &middot; deliver.
        </h2>
        <ol class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <li
            v-for="(step, i) in steps"
            :key="step.title"
            class="p-6 rounded-[12px] border border-outline bg-surface-raised"
          >
            <div
              class="w-10 h-10 mb-5 flex items-center justify-center rounded-full bg-accent text-highlight-ink font-display text-[18px]"
              :aria-label="`Step ${i + 1}`"
            >
              {{ i + 1 }}
            </div>
            <h3 class="font-display text-[22px] leading-tight mb-3">{{ step.title }}</h3>
            <p class="text-ink-secondary text-[16px] leading-[1.55]">{{ step.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- 4. Add-ons strip (E01-REQ-32). Compact four-item list on
         surface-raised; rate in accent gold at the end of each row; the
         Premium-included / per-project notes carry as muted caption below
         the rate. -->
    <section class="w-full border-t border-outline" aria-labelledby="addons-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">Add-ons &amp; notes</p>
        <h2
          id="addons-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Four variables that move scope.
        </h2>
        <ul class="mt-10 rounded-[12px] border border-outline bg-surface-raised divide-y divide-outline">
          <li
            v-for="a in addOns"
            :key="a.name"
            class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6 px-5 md:px-6 py-4 md:py-5"
          >
            <div class="flex flex-col gap-1">
              <span class="text-ink-primary text-[16px] leading-[1.4]">{{ a.name }}</span>
              <span
                v-if="a.note"
                class="text-ink-muted"
                style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
              >
                {{ a.note }}
              </span>
            </div>
            <span class="text-accent font-display text-[22px] leading-none whitespace-nowrap">
              {{ a.rate }}
            </span>
          </li>
        </ul>
      </div>
    </section>
    <!-- 5. Closing CTA band — rendered by layouts/default.vue and overridden
         via definePageMeta above. No need to render it here. -->
  </div>
</template>
