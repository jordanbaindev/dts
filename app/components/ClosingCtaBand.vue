<!-- ClosingCtaBand.vue — E01-REQ-06.
     Reused at the bottom of every page except /contact.
     Default copy is the Home / neutral band; pages override per-page via
     `definePageMeta({ closingBand: { ... } })` wired through `default.vue`. -->
<script setup lang="ts">
export interface ClosingBandProps {
  eyebrow?: string
  headline?: string
  subhead?: string
  whatsappText?: string
  whatsappLabel?: string
  emailSubject?: string
  showServiceArea?: boolean
}

withDefaults(defineProps<ClosingBandProps>(), {
  eyebrow: 'Ready to book?',
  headline: "Let's shoot.",
  subhead: 'Creative content. Real impact.',
  whatsappText: "Hi D.T.S Media, let's talk.",
  whatsappLabel: 'Chat on WhatsApp',
  emailSubject: 'Hi D.T.S Media',
  showServiceArea: true,
})
</script>

<template>
  <section class="border-y border-accent bg-surface-base">
    <div
      class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop text-center"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <p class="eyebrow mb-4">{{ eyebrow }}</p>
      <h2 class="font-display text-[36px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight mx-auto max-w-[800px]">
        {{ headline }}
      </h2>
      <p
        v-if="subhead"
        class="mt-6 text-ink-secondary text-[18px] leading-[1.55] mx-auto max-w-[640px]"
      >
        {{ subhead }}
      </p>
      <div class="mt-10 flex flex-wrap gap-4 justify-center">
        <WhatsappCta :label="whatsappLabel" :text="whatsappText" />
        <a
          :href="`mailto:downtoshootmedia@gmail.com?subject=${encodeURIComponent(emailSubject)}`"
          class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
        >
          Email us
        </a>
      </div>
      <p
        v-if="showServiceArea"
        class="mt-8 text-ink-muted"
        style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
      >
        Serving Greater Port of Spain · Chaguanas · Arima — travel fees apply beyond.
      </p>
    </div>
  </section>
</template>
