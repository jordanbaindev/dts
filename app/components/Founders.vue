<!-- Founders.vue — E01-REQ-14.
     Two-column; placeholder lockup slot on the left, 70-word body on the
     right. V1 ships with a lockup placeholder (icon + names); Cutover 3 swaps
     in the real founder photo. -->
<script setup lang="ts">
// Decorative; already inside a surface-raised block. On @error, swap in the
// gold aperture at 48 px so a missing icon.svg still paints the fallback mark
// (E01-REQ-52). The source is the brand icon, and the fallback renders the
// same icon at 48 px, so this is a size+shape change on load failure.
const iconFailed = ref(false)
</script>

<template>
  <section
    class="w-full"
    aria-labelledby="founders-heading"
  >
    <div
      class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        <!-- Left: founder lockup placeholder (icon on dark + names). -->
        <div class="md:col-span-5">
          <div
            class="aspect-[4/5] w-full rounded-[12px] border border-outline bg-surface-raised flex items-center justify-center p-10"
            aria-label="Joshua and Tristan — founder lockup placeholder"
          >
            <div class="text-center">
              <img
                v-if="!iconFailed"
                src="/brand/icon.svg"
                alt=""
                class="w-24 h-24 mx-auto mb-6"
                width="96"
                height="96"
                loading="lazy"
                decoding="async"
                @error="iconFailed = true"
              />
              <img
                v-else
                src="/brand/icon.svg"
                alt=""
                class="w-12 h-12 mx-auto mb-6"
                width="48"
                height="48"
                aria-hidden="true"
              />
              <p class="font-display text-[22px] leading-tight">Joshua &amp; Tristan</p>
              <p class="mt-2 text-ink-secondary text-[14px]">Founders, D.T.S Media</p>
            </div>
          </div>
        </div>

        <!-- Right: copy -->
        <div class="md:col-span-7">
          <p class="eyebrow mb-3">Who shoots</p>
          <h2
            id="founders-heading"
            class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[640px]"
          >
            Two creators, one studio.
          </h2>
          <p class="mt-6 text-[18px] leading-[1.55] text-ink-primary max-w-[640px]">
            D.T.S Media is Joshua and Tristan. Between us: in-house retail
            content production, independent brand activations through GymFiends,
            and national campaigns with Reebok, Monster Energy, and Burger King.
            We&rsquo;re on every shoot &mdash; no subcontracted vision, no junior
            crew showing up when you booked us.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
