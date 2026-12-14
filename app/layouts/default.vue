<!-- Default layout. Pages set `definePageMeta({ hideClosingBand: true })` to
     suppress the closing CTA band (only /contact needs this; S1 ships Home +
     Packages, both of which keep the band).
     Pages override the band copy via
     `definePageMeta({ closingBand: { eyebrow, headline, subhead,
     whatsappText, whatsappLabel, emailSubject } })`; unset keys fall back to
     the component's Home defaults. -->
<script setup lang="ts">
import type { ClosingBandProps } from '~/components/ClosingCtaBand.vue'

const route = useRoute()
const hideClosingBand = computed(() => Boolean(route.meta?.hideClosingBand))
const closingBand = computed<Partial<ClosingBandProps>>(
  () => (route.meta?.closingBand as Partial<ClosingBandProps>) ?? {},
)
</script>

<template>
  <div class="min-h-dvh flex flex-col bg-surface-base">
    <SiteNav />
    <main class="flex-1">
      <slot />
    </main>
    <ClosingCtaBand v-if="!hideClosingBand" v-bind="closingBand" />
    <SiteFooter />
    <StickyWhatsapp />
  </div>
</template>
