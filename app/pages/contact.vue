<!-- Contact (/contact) — E01-REQ-45..48, 52.
     Tight single-viewport hero with the aperture icon watermark top-right at
     15% opacity, four tappable channel cards (WhatsApp outlined gold as the
     primary), service-area paragraph, four-line response-time strip, then the
     centered gold "Creative content. Real impact." tagline — replaces the
     shared closing CTA band on this page only (hideClosingBand: true).
     No hero reel → INV-5 does not bind on this page. -->
<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()

definePageMeta({
  hideClosingBand: true,
})

const title = 'Contact | D.T.S Media'
const description =
  'Reach D.T.S Media in Trinidad — WhatsApp, email, phone, or Instagram. WhatsApp answers same-day, Monday to Saturday.'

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

const iconFailed = ref(false)

type Channel = {
  key: 'whatsapp' | 'email' | 'phone' | 'instagram'
  label: string
  handle: string
  caption: string
  href: string
  newTab?: boolean
  primary?: boolean
  ariaLabel: string
}

const channels: Channel[] = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    handle: '1-868-378-8364',
    caption: 'Tap to chat — fastest response',
    href: 'https://wa.me/18683788364',
    newTab: true,
    primary: true,
    ariaLabel: 'Chat on WhatsApp — 1-868-378-8364',
  },
  {
    key: 'email',
    label: 'Email',
    handle: 'downtoshootmedia@gmail.com',
    caption: 'Response within 24 hours on business days',
    href: 'mailto:downtoshootmedia@gmail.com',
    ariaLabel: 'Email downtoshootmedia@gmail.com',
  },
  {
    key: 'phone',
    label: 'Phone',
    handle: '1-868-378-8364',
    caption: 'Call Mon–Sat, 9am–6pm AST',
    href: 'tel:+18683788364',
    ariaLabel: 'Call 1-868-378-8364',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    handle: '@dts.medialtd',
    caption: 'DM us, or see the latest work',
    href: 'https://instagram.com/dts.medialtd',
    newTab: true,
    ariaLabel: 'Open Instagram @dts.medialtd',
  },
]

const responseLines = [
  'WhatsApp: same-day, Monday–Saturday.',
  'Email: within 24 hours on business days.',
  'Calls: Mon–Sat 9am–6pm AST.',
  "Sundays: we're probably shooting. Messages answered Monday.",
]
</script>

<template>
  <div>
    <!-- 1. Hero (E01-REQ-45). Tight single-viewport hero on surface-base with
         the aperture icon rendered 480px at 15% opacity in the top-right. -->
    <section aria-labelledby="contact-hero-heading" class="relative overflow-hidden">
      <!-- Aperture watermark. Decorative — aria-hidden. On @error we fall back
           to a 48px gold aperture on a surface-raised block (E01-REQ-52). -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-0 right-0 hidden md:block"
        :style="{ width: '480px', height: '480px', opacity: '0.15' }"
      >
        <img
          v-if="!iconFailed"
          src="/brand/icon.svg"
          alt=""
          width="480"
          height="480"
          loading="eager"
          decoding="async"
          class="w-full h-full object-contain"
          @error="iconFailed = true"
        />
        <div
          v-else
          class="w-full h-full flex items-center justify-center bg-surface-raised rounded-md"
        >
          <img src="/brand/icon.svg" alt="" width="48" height="48" class="w-12 h-12" />
        </div>
      </div>

      <div
        class="relative mx-auto px-5 md:px-12 pt-20 md:pt-28 pb-12 md:pb-16"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow">Get in touch</p>
        <h1
          id="contact-hero-heading"
          class="mt-4 font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
        >
          Let's shoot.
        </h1>
        <p class="mt-6 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
          Fastest way to reach us is WhatsApp. We answer same-day, Monday&ndash;Saturday.
        </p>
      </div>
    </section>

    <!-- 2. Four channel cards (E01-REQ-46). 2×2 grid on desktop, stacked on
         mobile. WhatsApp card carries a 1px solid accent outline as the
         primary. Each card is big and tappable (min-h 48px icon row + full
         body tap target). -->
    <section aria-labelledby="channels-heading">
      <div
        class="mx-auto px-5 md:px-12 pb-10 md:pb-14"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <h2 id="channels-heading" class="sr-only">Contact channels</h2>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <li v-for="c in channels" :key="c.key">
            <a
              :href="c.href"
              :target="c.newTab ? '_blank' : undefined"
              :rel="c.newTab ? 'noopener noreferrer' : undefined"
              :aria-label="c.ariaLabel"
              class="group block bg-surface-raised rounded-lg p-6 md:p-8 min-h-[140px] transition-colors hover:bg-surface-overlay"
              :class="c.primary ? 'border border-accent' : 'border border-transparent'"
            >
              <div class="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  class="shrink-0 inline-flex items-center justify-center w-10 h-10 text-accent"
                >
                  <!-- Channel icon -->
                  <svg
                    v-if="c.key === 'whatsapp'"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="w-8 h-8"
                  >
                    <path
                      d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .2.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"
                    />
                  </svg>
                  <svg
                    v-else-if="c.key === 'email'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="w-8 h-8"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <svg
                    v-else-if="c.key === 'phone'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="w-8 h-8"
                  >
                    <path d="M4 5c0 8.3 6.7 15 15 15 .5 0 1-.1 1.5-.2v-3.3l-4-1-1.7 1.7a12 12 0 0 1-5.5-5.5L11 10 10 6H6.7C6.1 6 5.5 6.3 5.2 6.7A3 3 0 0 0 4 9" />
                  </svg>
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="w-8 h-8"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
                  </svg>
                </span>
                <div class="flex flex-col gap-2 flex-1 min-w-0">
                  <span class="eyebrow">{{ c.label }}</span>
                  <span class="font-display text-[20px] md:text-[22px] leading-tight break-words">
                    {{ c.handle }}
                  </span>
                  <span class="text-ink-secondary text-[14px] leading-[1.5]">
                    {{ c.caption }}
                  </span>
                </div>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. Service area paragraph + 4. four-line response-time strip
         (E01-REQ-47). -->
    <section aria-labelledby="service-area-heading">
      <div
        class="mx-auto px-5 md:px-12 pb-12 md:pb-16"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <h2 id="service-area-heading" class="sr-only">Service area and response times</h2>
        <p class="text-ink-primary text-[16px] md:text-[18px] leading-[1.55] max-w-[760px]">
          Based in Trinidad. Serving Greater Port of Spain, Chaguanas &amp; Arima at standard rates. Travel beyond quoted per location &mdash; just mention the venue on WhatsApp and we'll come back with a figure.
        </p>
        <ul class="mt-8 space-y-2 max-w-[760px]">
          <li
            v-for="line in responseLines"
            :key="line"
            class="text-ink-muted"
            style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
          >
            {{ line }}
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. Closing tagline (E01-REQ-48). Replaces the shared ClosingCtaBand
         on this page — centered gold "Creative content. Real impact.", no
         eyebrow, no primary / secondary CTA. Shared band is suppressed via
         definePageMeta({ hideClosingBand: true }) above. -->
    <section
      class="border-y border-outline bg-surface-base"
      aria-labelledby="closing-tagline-heading"
    >
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop text-center"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <h2
          id="closing-tagline-heading"
          class="font-display text-accent text-[36px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight mx-auto max-w-[800px]"
        >
          Creative content. Real impact.
        </h2>
      </div>
    </section>
  </div>
</template>
