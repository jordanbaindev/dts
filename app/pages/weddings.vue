<!-- Weddings (/weddings) — E01-REQ-19..26, 49..53, 54, 55.
     Composes the eight sections from EXPERIENCE.md#weddings on top of the
     S1.1 scaffold:
       1. HeroReel (poster-only in v1) + eyebrow + headline + CTAs
       2. Four PricingCards (Premium flagged FLAGSHIP per OQ-5 Decision)
       3. Inclusions checklist
       4. Add-ons table (first table on the site; dark-surface variant)
       5. How-it-works four-step row
       6. Deposit & dates band (surface-raised + outline-strong)
       7. FAQ-lite (three Q/A pairs, no accordion)
       8. Closing CTA band (overridden via definePageMeta → layouts/default.vue)
-->
<script setup lang="ts">
const smoothScroll = useSmoothScroll()
const config = useRuntimeConfig()
const route = useRoute()

// Closing-band override — EXPERIENCE.md#weddings §8. Service-area line is off
// here because the service-area line only belongs on Home (round-1 lesson
// from S1.1 #15).
definePageMeta({
  closingBand: {
    eyebrow: 'Ready to lock your date?',
    headline: 'Dates fill fast between December and April.',
    subhead:
      "WhatsApp us the date you want — we'll tell you in minutes if the crew is free.",
    whatsappText:
      'Hi D.T.S Media, I want to lock a wedding date for [date].',
    whatsappLabel: 'Chat on WhatsApp',
    emailSubject: 'Hi D.T.S Media — wedding date',
    showServiceArea: false,
  },
})

const title = 'Wedding films & photography | D.T.S Media'
const description =
  'Four wedding bundles pairing video and photography under one crew booking — Budget Solo $2,800 to Premium $11,000 TTD. 50% deposit books the date. WhatsApp D.T.S Media to lock yours.'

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

// Four wedding packages per EXPERIENCE.md#weddings §2.
// Bullets carry hours, crew, and deliverables as plain strings — the plan is
// explicit that we do NOT introduce a per-deliverable schema (Code Map).
// CTA text follows E01-REQ-20: "Hi D.T.S Media, I want to book the [name] wedding package."
const packages = [
  {
    tier: 'The Budget Solo Shoot',
    price: '$2,800',
    cadence: 'TTD',
    bullets: [
      '5 hrs of coverage',
      '1 creator',
      'Either 100 edited photos OR a 2-min highlight reel — client picks one',
    ],
    ctaLabel: 'Book this package →',
    ctaText:
      'Hi D.T.S Media, I want to book the Budget Solo Shoot wedding package.',
    featured: false,
    badge: '',
  },
  {
    tier: 'The Essential Bundle',
    price: '$4,000',
    cadence: 'TTD',
    bullets: [
      '5 hrs of coverage',
      '2 crew (1 photographer + 1 videographer)',
      '100 edited photos AND a 2-min highlight reel',
    ],
    ctaLabel: 'Book this package →',
    ctaText:
      'Hi D.T.S Media, I want to book the Essential Bundle wedding package.',
    featured: false,
    badge: '',
  },
  {
    tier: 'Classic',
    price: '$6,500',
    cadence: 'TTD',
    bullets: [
      '8 hrs of coverage',
      '3 crew (2 videographers + 1 photographer)',
      '175 edited photos',
      '4–5 min highlight film',
      'Raw ceremony footage',
    ],
    ctaLabel: 'Book this package →',
    ctaText: 'Hi D.T.S Media, I want to book the Classic wedding package.',
    featured: false,
    badge: '',
  },
  {
    // Flagship — OQ-5 Decision (frozen in the plan Decisions block): badge="FLAGSHIP".
    tier: 'Premium',
    price: '$11,000',
    cadence: 'TTD',
    bullets: [
      '10–12 hrs of coverage',
      '4 crew + drone (2 videographers + 2 photographers)',
      '250 edited photos',
      '8–12 min cinematic film',
      'Same-day teaser clip',
      'Full raw footage',
    ],
    ctaLabel: 'Book this package →',
    ctaText: 'Hi D.T.S Media, I want to book the Premium wedding package.',
    featured: true,
    badge: 'FLAGSHIP',
  },
]

// §3 inclusions — verbatim from EXPERIENCE.md#weddings.
const inclusions = [
  '50% deposit books your date',
  'One revision round on your highlight film and gallery',
  'On-location crew within Greater Port of Spain, Chaguanas & Arima',
  'Delivery on or before the agreed date',
  'Online gallery for sharing photos with family & guests',
]

// §4 add-ons — five rows; rates include the Premium-included note on drone
// and the rush-edit `or 25%` phrasing per E01-REQ-23.
const addOns = [
  { name: 'Extra hour of coverage', rate: '+$350' },
  { name: 'Extra camera operator', rate: '+$700' },
  {
    name: 'Drone (Solo / Essential / Classic — Premium includes it)',
    rate: '+$600',
  },
  {
    name: 'Second event day (rehearsal dinner, after-party, next-day brunch)',
    rate: '+$2,500',
  },
  { name: 'Rush edit — 72 hr turnaround', rate: '+$450 (or 25%)' },
]

// §5 how-it-works — four steps, copy verbatim.
const steps = [
  {
    title: 'WhatsApp to check your date',
    body:
      'Dates are first-come first-locked. We hold tentatively while you decide.',
  },
  {
    title: '50% deposit confirms the booking',
    body:
      'Deposit is non-refundable; deposit is what locks the date in our calendar.',
  },
  {
    title: 'We plan the shoot together',
    body:
      'Shot list, must-have moments, sunset cover shot, family formal order.',
  },
  {
    title: 'Delivery within the agreed window',
    body:
      'Photos first, highlight film second, raws if included in your package.',
  },
]

// §6 deposit-and-dates clauses — verbatim, five entries.
const terms = [
  {
    lead: 'Deposits are non-refundable.',
    rest:
      ' A 50% deposit books your date and holds it against other inquiries. The balance is due on or before the day of the event.',
  },
  {
    lead: "Rescheduling with 30+ days' notice",
    rest:
      ' is free and subject to availability. Less than 30 days, a $500 rescheduling fee applies.',
  },
  {
    lead: 'Cancellations less than 14 days',
    rest:
      ' before the booked date forfeit the full deposit. Earlier cancellations may apply the deposit to a future booking within 90 days.',
  },
  {
    lead: 'Weather:',
    rest:
      ' outdoor shoots affected by severe weather reschedule at no additional charge, subject to availability.',
  },
  {
    lead: 'Commercial use of wedding content',
    rest: ' requires separate written permission.',
  },
]

// §7 FAQ-lite — three Q/A pairs, no accordion.
const faqs = [
  {
    q: 'Do we get the raw footage?',
    a: 'Not in the base packages. Raws are included in Premium, available as an add-on in others. We hold raws for 90 days after delivery.',
  },
  {
    q: 'Can you travel beyond Port of Spain?',
    a: 'Yes. Travel fees apply beyond Greater POS / Chaguanas / Arima, quoted per location on WhatsApp.',
  },
  {
    q: 'What if I need to move the date?',
    a: "With 30+ days' notice, no fee. Less than 30 days, $500 fee. Dates move subject to crew availability.",
  },
]
</script>

<template>
  <div>
    <!-- 1. Hero — reel-first (E01-REQ-19, 49, 50, 52, 53).
         HeroReel ships poster-only in v1 (same pattern as S1.1 Home): no src
         is passed, so no <source> child renders and the browser stays on the
         poster. The reduced-motion gate lives inside HeroReel for S1.3 reuse. -->
    <section aria-labelledby="weddings-hero-heading">
      <HeroReel poster="/reels/weddings-hero-poster.jpg" :bleed="true">
        <div
          class="mx-auto h-full flex flex-col justify-between px-5 md:px-12 py-10 md:py-16"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow pt-6 md:pt-10">D.T.S Weddings</p>
          <div class="pt-20 md:pt-28 max-w-[900px]">
            <h1
              id="weddings-hero-heading"
              class="font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
            >
              Your day. Shot like a film.
            </h1>
            <p class="mt-6 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
              Four bundles pairing video and photography under one crew booking &mdash; from solo coverage to full cinematic crews with drone.
            </p>
            <div class="mt-10 flex flex-wrap gap-4 items-center">
              <WhatsappCta
                label="Lock your date on WhatsApp"
                text="Hi D.T.S Media, I want to lock a wedding date for [date]."
              />
              <a
                href="#packages"
                class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
                @click.prevent="smoothScroll('#packages')"
              >
                See packages &darr;
              </a>
            </div>
          </div>
          <div class="pb-6 md:pb-10 flex justify-center">
            <span class="hidden md:inline text-accent text-xl" aria-hidden="true">&darr;</span>
          </div>
        </div>
      </HeroReel>
    </section>

    <!-- 2. The four packages (E01-REQ-20 / 21). -->
    <section id="packages" aria-labelledby="packages-heading" class="w-full">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">The four bundles</p>
        <h2
          id="packages-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Solo coverage to full cinematic. Pick the one that fits the day.
        </h2>
        <ul class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="p in packages" :key="p.tier" class="h-full">
            <PricingCard
              :tier="p.tier"
              :price="p.price"
              :cadence="p.cadence"
              :bullets="p.bullets"
              :cta-label="p.ctaLabel"
              :cta-text="p.ctaText"
              :featured="p.featured"
              :badge="p.badge"
            />
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. What's included in every wedding booking (E01-REQ-22). -->
    <section class="w-full bg-surface-base border-t border-outline" aria-labelledby="inclusions-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">What's included in every wedding booking</p>
        <h2
          id="inclusions-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          The baseline, in every bundle.
        </h2>
        <ul class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px]">
          <li v-for="item in inclusions" :key="item" class="flex gap-3 text-[16px] leading-[1.55]">
            <span aria-hidden="true" class="text-accent shrink-0">&#10003;</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. Add-ons (E01-REQ-23). Dark-surface table: rows on surface-raised
         with outline hairlines; rate right-aligned in accent/font-display. -->
    <section class="w-full border-t border-outline" aria-labelledby="addons-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">Add-ons</p>
        <h2
          id="addons-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          The only variables that move price up.
        </h2>
        <div class="mt-10 overflow-x-auto">
          <table class="w-full border-collapse">
            <caption class="sr-only">Wedding booking add-ons and rates in TTD</caption>
            <thead class="sr-only">
              <tr>
                <th scope="col">Add-on</th>
                <th scope="col">Rate (TTD)</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="a in addOns"
                :key="a.name"
                class="bg-surface-raised border-b border-outline"
              >
                <td class="px-5 md:px-6 py-4 md:py-5 text-ink-primary text-[16px] leading-[1.55] align-middle">
                  {{ a.name }}
                </td>
                <td class="px-5 md:px-6 py-4 md:py-5 text-right text-accent font-display text-[22px] leading-none whitespace-nowrap align-middle">
                  {{ a.rate }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 5. How it works (E01-REQ-24). -->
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
          WhatsApp &middot; deposit &middot; plan &middot; deliver.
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

    <!-- 6. Deposit & dates — the one page you should read (E01-REQ-25).
         One tight band on surface-raised with an outline-strong border; five
         clauses verbatim from EXPERIENCE.md#weddings §6. -->
    <section class="w-full border-t border-outline" aria-labelledby="terms-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">Deposit &amp; dates</p>
        <h2
          id="terms-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          The one page you should read.
        </h2>
        <div class="mt-8 p-6 md:p-10 rounded-[12px] border border-outline-strong bg-surface-raised max-w-[900px] space-y-4 text-[16px] leading-[1.55]">
          <p v-for="(clause, i) in terms" :key="i">
            <strong>{{ clause.lead }}</strong>{{ clause.rest }}
          </p>
        </div>
      </div>
    </section>

    <!-- 7. FAQ-lite — three Q/A pairs, no accordion (E01-REQ-26). -->
    <section class="w-full border-t border-outline" aria-labelledby="faq-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">FAQ</p>
        <h2
          id="faq-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Three questions couples actually ask.
        </h2>
        <dl class="mt-8 space-y-6 max-w-[900px]">
          <div v-for="faq in faqs" :key="faq.q" class="pb-6 border-b border-outline">
            <dt class="font-display text-[18px] md:text-[22px] leading-tight mb-3">{{ faq.q }}</dt>
            <dd class="text-ink-secondary text-[16px] leading-[1.55]">{{ faq.a }}</dd>
          </div>
        </dl>
      </div>
    </section>
    <!-- 8. Closing CTA band — rendered by layouts/default.vue and overridden
         via definePageMeta above. No need to render it here. -->
  </div>
</template>
