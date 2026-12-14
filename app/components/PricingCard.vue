<!-- PricingCard.vue — E01-REQ-40 / 41 (used on /packages in this story, reused
     on /weddings and /music-videos by sibling stories).
     surface-raised card, {rounded.lg}, 2 px gold border on `featured`,
     optional gold badge pill (top-right). -->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    tier: string
    price: string
    cadence?: string
    bullets: string[]
    ctaLabel: string
    ctaText: string
    featured?: boolean
    badge?: string
    minTerm?: string
  }>(),
  {
    cadence: '',
    featured: false,
    badge: '',
    minTerm: '',
  },
)
</script>

<template>
  <article
    class="relative flex flex-col h-full p-6 md:p-8 bg-surface-raised rounded-[12px] border"
    :class="props.featured ? 'border-accent border-2' : 'border-outline'"
    :aria-label="`${props.tier} tier`"
  >
    <!-- Optional badge pill, top-right. Only renders when a badge is passed. -->
    <span
      v-if="props.badge"
      class="absolute -top-3 right-5 px-3 py-1 rounded-full bg-accent text-highlight-ink uppercase tracking-[0.12em]"
      style="font-size: var(--text-caption); font-weight: 700"
    >
      {{ props.badge }}
    </span>

    <p class="eyebrow mb-3">{{ props.tier }}</p>
    <p class="font-display text-[40px] leading-none text-accent">
      {{ props.price }}
      <span v-if="props.cadence" class="font-body text-ink-secondary text-[14px] font-normal tracking-wide ml-1">
        {{ props.cadence }}
      </span>
    </p>
    <p
      v-if="props.minTerm"
      class="mt-2 text-ink-muted"
      style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
    >
      {{ props.minTerm }}
    </p>

    <ul class="mt-6 space-y-3 text-[14px] text-ink-primary">
      <li v-for="b in props.bullets" :key="b" class="flex gap-2">
        <span aria-hidden="true" class="text-accent shrink-0">&#10003;</span>
        <span>{{ b }}</span>
      </li>
    </ul>

    <div class="mt-auto pt-6">
      <WhatsappCta
        :label="props.ctaLabel"
        :text="props.ctaText"
        :block="true"
      />
    </div>
  </article>
</template>
