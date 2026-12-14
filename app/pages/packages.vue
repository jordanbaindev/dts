<!-- Packages (/packages) — E01-REQ-39..44, 54, 55.
     Hero + 4 pricing cards (Premium flagged with gold best-value pill) +
     inclusions checklist + how-it-works + scaling band + 3 FAQ-lite rows. -->
<script setup lang="ts">
const smoothScroll = useSmoothScroll()
const config = useRuntimeConfig()
const route = useRoute()

// Packages §7 copy per EXPERIENCE.md — override the default band through
// layouts/default.vue (`route.meta.closingBand`).
definePageMeta({
  closingBand: {
    eyebrow: 'Ready to go on a rhythm?',
    headline: 'Start your retainer.',
    subhead: "Tell us which tier fits — we'll plan month one together.",
    whatsappText:
      "Hi D.T.S Media, I'd like to start a monthly retainer — can you walk me through the tiers?",
    whatsappLabel: 'Chat on WhatsApp',
    emailSubject: 'Hi D.T.S Media — monthly retainer',
    showServiceArea: false,
  },
})

const title = 'Monthly content retainers | D.T.S Media'
const description =
  'Four monthly content retainer tiers for Trinidad & Tobago brands — Essentials $1,450 to Premium $9,500 TTD. 3-month minimum. WhatsApp to start.'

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

const tiers = [
  {
    tier: 'Essentials',
    price: '$1,450',
    cadence: '/mo TTD',
    bullets: ['2 reels / TikToks', '4 static posts', '1 round of minor revisions'],
    ctaLabel: 'Start Essentials on WhatsApp →',
    ctaText: 'Hi D.T.S Media, I want to start the Essentials retainer.',
    minTerm: '3-month minimum term.',
    featured: false,
    badge: '',
  },
  {
    tier: 'Starter',
    price: '$2,800',
    cadence: '/mo TTD',
    bullets: ['4 reels / TikToks', '8 static posts', '1 round of minor revisions'],
    ctaLabel: 'Start Starter on WhatsApp →',
    ctaText: 'Hi D.T.S Media, I want to start the Starter retainer.',
    minTerm: '3-month minimum term.',
    featured: false,
    badge: '',
  },
  {
    tier: 'Growth',
    price: '$5,700',
    cadence: '/mo TTD',
    bullets: [
      '8 reels / TikToks',
      '12 static posts',
      '4 story sets',
      '1 round of minor revisions',
    ],
    ctaLabel: 'Start Growth on WhatsApp →',
    ctaText: 'Hi D.T.S Media, I want to start the Growth retainer.',
    minTerm: '3-month minimum term.',
    featured: false,
    badge: '',
  },
  {
    tier: 'Premium',
    price: '$9,500',
    cadence: '/mo TTD',
    bullets: [
      '12 reels / TikToks',
      '16 static posts',
      '8 story sets',
      '1 promo video',
      '1 round of minor revisions',
    ],
    ctaLabel: 'Start Premium on WhatsApp →',
    ctaText: 'Hi D.T.S Media, I want to start the Premium retainer.',
    minTerm: '3-month minimum term.',
    featured: true,
    badge: 'Best value',
  },
]

const inclusions = [
  'Monthly content calendar planning',
  'All filming + editing + graphic design in-house',
  'Delivery to a shared folder you can download or forward',
  'Captions, sound design, and motion graphics on video pieces',
  'Flyers and print-ready files where the plan calls for them',
  'One round of minor revisions per deliverable',
]

const steps = [
  {
    title: 'Monthly plan on day 1',
    body:
      'We align on themes, campaigns, and the shoot day(s) for the month.',
  },
  {
    title: 'One or two shoot days',
    body: 'Everything captured in-house, scheduled around your calendar.',
  },
  {
    title: 'Content delivered through the month',
    body:
      "Reels and posts drip on schedule — you review, we revise, we post (if that's how you want it).",
  },
  {
    title: 'Month-end review',
    body: 'Short check-in on what performed and what to shift for next month.',
  },
]

const faqs = [
  {
    q: "What if I don't use all my deliverables in a month?",
    a: "Deliverables don't roll over. The rhythm is the point — if you need less content, a smaller tier fits better.",
  },
  {
    q: 'Do you post for us, or just deliver the files?',
    a: 'Either works. Default is delivery to a shared folder; posting on your behalf is available on Growth and Premium as a managed add-on.',
  },
  {
    q: 'Can we pause a month?',
    a: 'We can pause once per 12-month relationship with 14 days\' notice. Pausing twice in a quarter counts as ending the retainer.',
  },
]
</script>

<template>
  <div>
    <!-- 1. Hero (E01-REQ-39). -->
    <section class="relative border-b border-outline" aria-labelledby="packages-heading">
      <!-- Subtle gold radial behind the hero -->
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: radial-gradient(900px 500px at 70% 30%, rgba(184,137,43,0.14), transparent 60%)"
        aria-hidden="true"
      />
      <div
        class="relative mx-auto px-5 md:px-12 pt-20 md:pt-28 pb-16 md:pb-24"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow">Monthly content retainers</p>
        <h1
          id="packages-heading"
          class="mt-4 font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
        >
          Pick your rhythm.
        </h1>
        <p class="mt-6 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
          Four retainer tiers built around how much content you need per month. Three-month minimum term. All rates in Trinidad &amp; Tobago Dollars.
        </p>
        <div class="mt-10 flex flex-wrap gap-4 items-center">
          <WhatsappCta
            label="Chat about retainers on WhatsApp"
            text="Hi D.T.S Media, I want to chat about a monthly retainer."
          />
          <button
            type="button"
            class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
            @click="smoothScroll('#tiers')"
          >
            Compare tiers &darr;
          </button>
        </div>
      </div>
    </section>

    <!-- 2. Four tiers (E01-REQ-40 / 41). -->
    <section id="tiers" aria-labelledby="tiers-heading" class="w-full">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <h2 id="tiers-heading" class="sr-only">The four retainer tiers</h2>
        <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="t in tiers" :key="t.tier" class="h-full">
            <PricingCard
              :tier="t.tier"
              :price="t.price"
              :cadence="t.cadence"
              :bullets="t.bullets"
              :cta-label="t.ctaLabel"
              :cta-text="t.ctaText"
              :min-term="t.minTerm"
              :featured="t.featured"
              :badge="t.badge"
            />
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. Inclusions (E01-REQ-42). -->
    <section class="w-full bg-surface-base border-t border-outline" aria-labelledby="inclusions-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">What's included</p>
        <h2
          id="inclusions-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          In every retainer, no matter the tier.
        </h2>
        <ul class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px]">
          <li v-for="item in inclusions" :key="item" class="flex gap-3 text-[16px] leading-[1.55]">
            <span aria-hidden="true" class="text-accent shrink-0">&#10003;</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. How a retainer month works (E01-REQ-43). -->
    <section class="w-full border-t border-outline" aria-labelledby="how-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">How a retainer month works</p>
        <h2
          id="how-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Plan &middot; shoot &middot; deliver &middot; review.
        </h2>
        <ol class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 counter-reset-step">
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

    <!-- 5. Scaling up or down (E01-REQ-44). -->
    <section class="w-full border-t border-outline" aria-labelledby="scaling-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">Scaling up or down</p>
        <h2
          id="scaling-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Change tiers with notice. Pause rare and clear.
        </h2>
        <div class="mt-8 p-6 md:p-10 rounded-[12px] border border-outline-strong bg-surface-raised max-w-[900px] space-y-4 text-[16px] leading-[1.55]">
          <p>Retainers can move up a tier between months with notice; moving down a tier starts on the next billing cycle.</p>
          <p>One-off needs outside the plan (an extra flyer, a bonus reel) are billed at the individual service rates on <NuxtLink to="/services" class="text-accent hover:underline">/services</NuxtLink> and discounted ~10% because you're on a retainer.</p>
          <p><strong>3-month minimum term</strong> is a floor, not a lock &mdash; after month 3, continue month-to-month or renew in packs of three.</p>
        </div>
      </div>
    </section>

    <!-- 6. FAQ-lite — three questions (E01-REQ-44). -->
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
          Frequently asked, honestly.
        </h2>
        <dl class="mt-8 space-y-6 max-w-[900px]">
          <div v-for="faq in faqs" :key="faq.q" class="pb-6 border-b border-outline">
            <dt class="font-display text-[18px] md:text-[22px] leading-tight mb-3">{{ faq.q }}</dt>
            <dd class="text-ink-secondary text-[16px] leading-[1.55]">{{ faq.a }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>
