<!-- InstagramFeed.vue — E01-REQ-15 / 16 / 17.
     Always renders 6 static fallback tiles in SSR output. On client mount, an
     IntersectionObserver watches the section — when it crosses the viewport
     AND a widget id is configured, inject the Elfsight script + widget div.
     Timeout or onerror leaves the fallback visible. -->
<script setup lang="ts">
const config = useRuntimeConfig()
const widgetId = String(config.public.elfsightWidgetId || '')

const container = ref<HTMLElement | null>(null)
const hydrated = ref(false)

const TILE_COUNT = 6
const fallbackTiles = Array.from({ length: TILE_COUNT }, (_, i) => i)

let io: IntersectionObserver | null = null

const injectScript = () => {
  if (hydrated.value) return
  if (typeof document === 'undefined') return
  // Only hydrate when a widget id is actually set — otherwise fallback stays.
  if (!widgetId) return

  // Idempotent: don't inject twice if another section pulled it in first.
  const existing = document.querySelector(
    'script[src="https://static.elfsight.com/platform/platform.js"]',
  )
  if (!existing) {
    const s = document.createElement('script')
    s.src = 'https://static.elfsight.com/platform/platform.js'
    s.async = true
    s.onload = () => {
      hydrated.value = true
    }
    s.onerror = () => {
      // Leave fallback tiles visible; nothing more to do.
      hydrated.value = false
    }
    document.head.appendChild(s)
  } else {
    hydrated.value = true
  }
}

onMounted(() => {
  if (!container.value) return
  if (!widgetId) return // No widget id → never load Elfsight (OQ-6 deferred).
  if (!('IntersectionObserver' in window)) {
    injectScript()
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          injectScript()
          io?.disconnect()
          io = null
          break
        }
      }
    },
    { rootMargin: '200px 0px' },
  )
  io.observe(container.value)
})

onBeforeUnmount(() => {
  if (io) io.disconnect()
})
</script>

<template>
  <section
    class="w-full"
    aria-labelledby="latest-work-heading"
  >
    <div
      class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <p class="eyebrow mb-3">Latest work</p>
      <h2
        id="latest-work-heading"
        class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[700px]"
      >
        See the reel we live on.
      </h2>
      <p class="mt-5 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
        Follow <a class="text-accent hover:underline" href="https://instagram.com/dts.medialtd" target="_blank" rel="noopener noreferrer">@dts.medialtd</a> &mdash; new work every week.
      </p>

      <div ref="container" class="mt-10">
        <!-- Static fallback — always present in SSR output. Each tile routes
             through ImageWithFallback so a missing icon.svg still paints the
             48 px aperture on the same surface-raised block (E01-REQ-52).
             Grid holds a 2-row shape at every breakpoint (6 tiles → 3×2 on
             sm+, 2×3 on mobile), matching EXPERIENCE.md Home §6 intent even
             though the live-mode "2×4 on desktop" count (8) does not apply
             to the 6-tile fallback. `aria-hidden` lives on the <ul>: the
             grid is decorative, and hiding each <li> individually while
             leaving the <ul> in the tree causes "list, 0 items" AT noise. -->
        <ul
          v-show="!hydrated"
          class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 md:gap-4"
          aria-hidden="true"
        >
          <li
            v-for="i in fallbackTiles"
            :key="i"
            class="aspect-square rounded-[8px] border border-outline"
          >
            <ImageWithFallback
              src="/brand/icon.svg"
              alt=""
              :width="40"
              :height="40"
              loading="lazy"
              ratio="1 / 1"
              rounded="8px"
              fit="icon"
              img-class="w-10 h-10 opacity-40"
            />
          </li>
        </ul>

        <!-- Elfsight mount (only visible after hydrate → guards against the
             runtime script replacing it before the widget id is set). -->
        <div
          v-show="hydrated"
          :class="widgetId ? `elfsight-app-${widgetId}` : ''"
          data-elfsight-app-lazy
        />
      </div>

      <div class="mt-8">
        <a
          href="https://instagram.com/dts.medialtd"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
        >
          Open on Instagram &nearr;
        </a>
      </div>
    </div>
  </section>
</template>
