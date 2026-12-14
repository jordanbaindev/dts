<!-- ServicesTeaser.vue — E01-REQ-13.
     Six individual-service tiles with "from" rates + a 30-day validity note
     + a secondary CTA to /services. /services is owned by sibling story S1.4;
     the link is a stub here. -->
<script setup lang="ts">
type Tile = { name: string; from: string; icon: string }

const tiles: Tile[] = [
  { name: 'Reels & TikToks', from: 'from $350 TTD', icon: 'reel' },
  { name: 'Promo Videos', from: 'from $600 TTD', icon: 'camera' },
  { name: 'Event Coverage', from: 'from $900 TTD', icon: 'event' },
  { name: 'Portrait / Branding Shoots', from: 'from $500 TTD', icon: 'portrait' },
  { name: 'Logo Design', from: 'from $1,200 TTD', icon: 'logo' },
  { name: 'Graphic Design & Carousels', from: 'from $200 TTD', icon: 'graphic' },
]
</script>

<template>
  <section
    class="w-full"
    aria-labelledby="services-teaser-heading"
  >
    <div
      class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <p class="eyebrow mb-3">What we shoot</p>
      <h2
        id="services-teaser-heading"
        class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[760px]"
      >
        Individual bookings, from $200.
      </h2>
      <p class="mt-5 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
        One-off needs we price per project. The full menu lives on the Services page.
      </p>

      <ul class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <li
          v-for="tile in tiles"
          :key="tile.name"
          class="p-6 rounded-[12px] border border-outline bg-surface-raised hover:bg-surface-overlay transition-colors"
        >
          <div class="w-10 h-10 mb-5 flex items-center justify-center text-accent" aria-hidden="true">
            <!-- One small inline icon per tile, all tinted gold via currentColor. -->
            <svg v-if="tile.icon === 'reel'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M7 4v16M17 4v16M3 10h4M17 10h4M3 14h4M17 14h4" />
            </svg>
            <svg v-else-if="tile.icon === 'camera'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <path d="M4 8h4l1-2h6l1 2h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <svg v-else-if="tile.icon === 'event'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" />
              <path d="M3 9h18M8 3v4M16 3v4" />
            </svg>
            <svg v-else-if="tile.icon === 'portrait'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <circle cx="12" cy="9" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <svg v-else-if="tile.icon === 'logo'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12l3 3 5-6" />
            </svg>
            <svg v-else-if="tile.icon === 'graphic'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-8 h-8">
              <rect x="3" y="3" width="8" height="8" />
              <rect x="13" y="3" width="8" height="8" />
              <rect x="3" y="13" width="8" height="8" />
              <rect x="13" y="13" width="8" height="8" />
            </svg>
          </div>
          <h3 class="font-display text-[22px] leading-[1.25] mb-2">{{ tile.name }}</h3>
          <p
            class="text-accent font-body font-semibold"
            style="font-size: var(--text-label); letter-spacing: var(--text-label--letter-spacing)"
          >
            {{ tile.from }}
          </p>
        </li>
      </ul>

      <p
        class="mt-6 text-ink-muted"
        style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
      >
        All rates in TTD. Issued rates are valid 30 days — WhatsApp to lock yours.
      </p>

      <div class="mt-8">
        <NuxtLink
          to="/services"
          class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
        >
          See full service menu &rarr;
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
