<!-- Services (/services) — E01-REQ-33, 33.1, 34, 35, 36, 37, 38, 52.
     The one content page that flips from dark to light: the sticky nav stays
     dark on the layout's surface-base, sections 1-5 render on surface-inverse
     with ink-inverse-primary + outline-inverse hairlines, and sections 6-7
     flip back to dark (retainer teaser + layout-rendered closing CTA band).
     No new tokens — surface-inverse / ink-inverse-* / outline-inverse all
     live in app/assets/css/main.css's @theme already. No hero reel here, so
     INV-5 does not bind. -->
<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()

// Closing-band override — defaults to the neutral `Let's shoot.` / `Creative
// content. Real impact.` copy. Service-area line stays off (Home-only).
definePageMeta({
  closingBand: {
    showServiceArea: false,
  },
})

const title = 'The full service menu | D.T.S Media'
const description =
  'Every rate for portraits, product shots, reels, promos, event coverage, flyers, logos and full brand identities in Trinidad & Tobago Dollars. WhatsApp D.T.S Media to lock yours.'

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

// §2 Video & Reels — eight rows verbatim from EXPERIENCE.md#services §2.
const videoRows = [
  {
    name: 'Trend / Transition Reel',
    details: 'Quick trend-based edit, lower production, fast turnaround',
    rate: '$350',
  },
  {
    name: 'Standard Reel',
    details: 'Original concept, up to 60 sec, 1 location',
    rate: '$450',
  },
  {
    name: 'Multi-Clip / Montage Reel',
    details: 'Multiple shots or locations cut into one edit',
    rate: '$550',
  },
  {
    name: 'Talking-Head / UGC Reel',
    details: 'Presenter-style, testimonial or POV feel',
    rate: '$400',
  },
  {
    name: 'Promo Video: Basic',
    details: '30–45 sec, simple concept, 1 location',
    rate: '$600',
  },
  {
    name: 'Promo Video: Standard',
    details: '60 sec, scripted, on-brand graphics',
    rate: '$1,000',
  },
  {
    name: 'Promo Video: Premium',
    details: '90–120 sec, multiple locations and/or voiceover',
    rate: '$1,500',
  },
  {
    name: 'Editing Only',
    details: 'Client-supplied footage, per finished video',
    rate: '$275',
  },
]

// §3 Photography & Event / Shoot Coverage — four rows verbatim.
const photoRows = [
  {
    name: 'Portrait / Branding Shoot',
    details: '1 hr, 1 location, 15 edited photos',
    rate: '$500',
  },
  {
    name: 'Product Photography',
    details: 'Up to 20 products, on-brand styling',
    rate: '$400',
  },
  {
    name: 'Event Photography',
    details: 'Up to 4 hrs, 1 photographer, edited gallery',
    rate: '$900',
  },
  {
    name: 'Event / Activation Coverage',
    details: 'Up to 4 hrs, 1 videographer, highlight edit',
    rate: '$1,200',
  },
]

// §4 Graphic Design & Branding — eight rows verbatim.
const designRows = [
  {
    name: 'Single Static Post',
    details: 'One on-brand feed graphic',
    rate: '$200',
  },
  {
    name: 'Carousel Post',
    details: '3–5 slides, designed as a set',
    rate: '$450',
  },
  {
    name: 'Story Graphic Set',
    details: '3–5 story frames',
    rate: '$250',
  },
  {
    name: 'Branded Template Set',
    details: '3–5 reusable templates, editable source files',
    rate: '$750',
  },
  {
    name: 'Flyer / Print Graphic',
    details: 'Digital and print-ready file',
    rate: '$325',
  },
  {
    name: 'Logo Design',
    details: '3 concepts, 2 revision rounds, final vector + web files',
    rate: '$1,200',
  },
  {
    name: 'Full Brand Identity',
    details: 'Logo, colors, typography, brand guide & templates',
    rate: '$3,000',
  },
  {
    name: 'Custom Illustration',
    details: 'Scope-dependent',
    rate: 'From $400',
  },
]

// §5 Global add-ons — five rows verbatim.
const addOns = [
  { name: 'Extra hour of coverage', rate: '+$350' },
  { name: 'Extra camera operator', rate: '+$700' },
  { name: 'Drone (Solo / Essential / Classic weddings)', rate: '+$600' },
  { name: 'Second event day', rate: '+$2,500' },
  { name: 'Rush edit (72 hr turnaround)', rate: '+25% on total' },
]

// §5 three-line disclosure — verbatim.
const disclosure = [
  'All rates include one round of minor revisions unless otherwise noted. Additional revision rounds are billed at $250 each.',
  '50% deposit confirms every booking. Deposits are non-refundable. Balance due on or before delivery.',
  'Raw footage and source files are not included in any package and remain the property of D.T.S Media unless purchased separately.',
]
</script>

<template>
  <div>
    <!-- Sections 1-5 — light panel. The chrome flip is scoped to this
         wrapper; layouts/default.vue keeps bg-surface-base behind it for
         every other page. Nav stays dark on top of this. -->
    <div class="bg-surface-inverse text-ink-inverse-primary">
      <!-- 1. Hero (E01-REQ-33, 33.1). Text-only light-panel hero — no reel. -->
      <section aria-labelledby="services-hero-heading">
        <div
          class="mx-auto px-5 md:px-12 pt-20 md:pt-28 pb-16 md:pb-24"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow">The full service menu</p>
          <h1
            id="services-hero-heading"
            class="mt-4 font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
          >
            Everything we shoot, make, and design.
          </h1>
          <p class="mt-6 text-ink-inverse-secondary text-[18px] leading-[1.55] max-w-[640px]">
            All rates in Trinidad &amp; Tobago Dollars. Issued rates are valid 30 days &mdash; WhatsApp to lock yours.
          </p>
          <div class="mt-10 flex flex-wrap gap-4 items-center">
            <WhatsappCta
              label="Chat on WhatsApp"
              text="Hi D.T.S Media, I'd like to ask about a specific service."
            />
          </div>
        </div>
      </section>

      <!-- 2. Video & Reels (E01-REQ-34). {components.service-row} pattern:
           surface-inverse background inherited from parent, outline-inverse
           hairlines between rows, rate right-aligned in font-display. Uses
           the <ul>/<li> flex pattern from /music-videos add-ons so rows stack
           cleanly on mobile — name + details on the left, rate on the right
           on md+, rate under details on mobile. -->
      <section class="border-t border-outline-inverse" aria-labelledby="video-reels-heading">
        <div
          class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow mb-3">Video &amp; Reels</p>
          <h2
            id="video-reels-heading"
            class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
          >
            From trend edits to premium promos.
          </h2>
          <ul class="mt-10 border-t border-outline-inverse">
            <li
              v-for="r in videoRows"
              :key="r.name"
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6 py-5 md:py-6 border-b border-outline-inverse"
            >
              <div class="flex flex-col gap-1 md:gap-2 md:flex-1">
                <span class="font-display text-[18px] md:text-[20px] leading-tight">{{ r.name }}</span>
                <span class="text-ink-inverse-secondary text-[15px] md:text-[16px] leading-[1.55]">
                  {{ r.details }}
                </span>
              </div>
              <span class="font-display text-[22px] md:text-[28px] leading-none whitespace-nowrap md:text-right md:min-w-[140px]">
                {{ r.rate }}
              </span>
            </li>
          </ul>
        </div>
      </section>

      <!-- 3. Photography & Event / Shoot Coverage (E01-REQ-35). -->
      <section class="border-t border-outline-inverse" aria-labelledby="photo-events-heading">
        <div
          class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow mb-3">Photography &amp; Event / Shoot Coverage</p>
          <h2
            id="photo-events-heading"
            class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
          >
            Portraits, products, and event coverage.
          </h2>
          <ul class="mt-10 border-t border-outline-inverse">
            <li
              v-for="r in photoRows"
              :key="r.name"
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6 py-5 md:py-6 border-b border-outline-inverse"
            >
              <div class="flex flex-col gap-1 md:gap-2 md:flex-1">
                <span class="font-display text-[18px] md:text-[20px] leading-tight">{{ r.name }}</span>
                <span class="text-ink-inverse-secondary text-[15px] md:text-[16px] leading-[1.55]">
                  {{ r.details }}
                </span>
              </div>
              <span class="font-display text-[22px] md:text-[28px] leading-none whitespace-nowrap md:text-right md:min-w-[140px]">
                {{ r.rate }}
              </span>
            </li>
          </ul>
        </div>
      </section>

      <!-- 4. Graphic Design & Branding (E01-REQ-36). The brand's third tagline
           lands as the section intro line above the list. -->
      <section class="border-t border-outline-inverse" aria-labelledby="graphic-design-heading">
        <div
          class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow mb-3">Graphic Design &amp; Branding</p>
          <h2
            id="graphic-design-heading"
            class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
          >
            Visual identity for a bolder tomorrow.
          </h2>
          <ul class="mt-10 border-t border-outline-inverse">
            <li
              v-for="r in designRows"
              :key="r.name"
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6 py-5 md:py-6 border-b border-outline-inverse"
            >
              <div class="flex flex-col gap-1 md:gap-2 md:flex-1">
                <span class="font-display text-[18px] md:text-[20px] leading-tight">{{ r.name }}</span>
                <span class="text-ink-inverse-secondary text-[15px] md:text-[16px] leading-[1.55]">
                  {{ r.details }}
                </span>
              </div>
              <span class="font-display text-[22px] md:text-[28px] leading-none whitespace-nowrap md:text-right md:min-w-[140px]">
                {{ r.rate }}
              </span>
            </li>
          </ul>
        </div>
      </section>

      <!-- 5. Global add-ons strip + three-line disclosure (E01-REQ-37). -->
      <section class="border-t border-outline-inverse" aria-labelledby="addons-heading">
        <div
          class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow mb-3">Global add-ons &amp; terms</p>
          <h2
            id="addons-heading"
            class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
          >
            The variables that move any booking.
          </h2>
          <ul class="mt-10 border-t border-outline-inverse">
            <li
              v-for="a in addOns"
              :key="a.name"
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-6 px-0 md:px-6 py-4 md:py-5 border-b border-outline-inverse"
            >
              <span class="text-[16px] leading-[1.55]">{{ a.name }}</span>
              <span class="font-display text-[22px] leading-none whitespace-nowrap">
                {{ a.rate }}
              </span>
            </li>
          </ul>
          <ul class="mt-8 space-y-3 max-w-[900px]">
            <li
              v-for="line in disclosure"
              :key="line"
              class="text-ink-inverse-secondary text-[14px] leading-[1.55]"
            >
              {{ line }}
            </li>
          </ul>
        </div>
      </section>
    </div>

    <!-- 6. Retainer teaser (E01-REQ-38). Dark single-band card — chrome flips
         back to dark here to pull the eye toward the retainer page. -->
    <section class="bg-surface-base text-ink-primary border-y border-outline" aria-labelledby="retainer-teaser-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop text-center"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-4">Need this on a rhythm?</p>
        <h2
          id="retainer-teaser-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight mx-auto max-w-[800px]"
        >
          Monthly content retainers start at $1,450 TTD.
        </h2>
        <div class="mt-10 flex flex-wrap gap-4 justify-center">
          <NuxtLink
            to="/packages"
            class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
          >
            See retainer packages &rarr;
          </NuxtLink>
        </div>
      </div>
    </section>
    <!-- 7. Closing CTA band — rendered by layouts/default.vue; override set
         via definePageMeta above. No need to render it here. -->
  </div>
</template>
