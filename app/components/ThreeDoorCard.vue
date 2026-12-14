<!-- ThreeDoorCard.vue — E01-REQ-12.
     Home-specific three-door card. The whole card is clickable (arrow is
     cosmetic). Hover reveals a gold hairline border + the → glyph. -->
<script setup lang="ts">
defineProps<{
  door: string
  headline: string
  body: string
  to: string
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="group relative flex flex-col min-h-[280px] md:min-h-[320px] p-6 md:p-8 rounded-[12px] border border-outline bg-surface-raised transition-all duration-200 hover:border-accent motion-safe:hover:-translate-y-0.5"
    style="box-shadow: var(--shadow-card)"
  >
    <span
      class="absolute top-5 right-5 md:top-6 md:right-6 text-accent text-2xl opacity-0 translate-x-[-4px] translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
      aria-hidden="true"
    >
      &rarr;
    </span>
    <p class="eyebrow mb-5">{{ door }}</p>
    <h3 class="font-display text-[28px] md:text-[32px] leading-[1.1] md:leading-[1.15] tracking-tight mb-4">
      {{ headline }}
    </h3>
    <p class="text-ink-secondary text-[16px] leading-[1.55] mt-auto">
      {{ body }}
    </p>
  </NuxtLink>
</template>
