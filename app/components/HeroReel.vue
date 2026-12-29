<!-- HeroReel.vue — E01-REQ-49 / 50 / 53.
     Renders a <video> with every attribute the plan demands — muted,
     playsinline, loop, preload="metadata", aria-hidden="true", and a poster
     under /reels/. If `src` is empty the <source> child is skipped and the
     browser stays on the poster (v1 placeholder mode for Home). When a real
     reel URL lands (Cutover 2) the swap-in flips on. -->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    poster: string
    src?: string
    srcType?: string
    /** Position the scrim and sizing — full-bleed hero backing. */
    bleed?: boolean
  }>(),
  {
    src: '',
    srcType: 'video/mp4',
    bleed: true,
  },
)

const videoRef = ref<HTMLVideoElement | null>(null)
const ready = ref(false)
// If the hero poster 404s, drop to the gold aperture on a surface-raised
// block (E01-REQ-52) so the hero never paints blank.
const posterFailed = ref(false)

onMounted(() => {
  if (!videoRef.value) return
  const v = videoRef.value
  // E01-REQ-51 / INV-5: honor prefers-reduced-motion by skipping autoplay
  // entirely. Internal gate — no prop change, so every page that uses
  // HeroReel inherits the behavior (Cutover 2 reel swap stays covered).
  const reduce =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return
  const onReady = () => {
    ready.value = true
    // Explicit play() helps iOS Safari once the element is really ready. It is
    // muted + playsinline so autoplay is permitted.
    v.play().catch(() => { /* ignored — poster stays */ })
  }
  v.addEventListener('canplaythrough', onReady, { once: true })
})
</script>

<template>
  <div
    class="relative w-full overflow-hidden"
    :class="bleed ? 'min-h-[88dvh]' : ''"
    style="background: var(--color-surface-base)"
  >
    <!-- The poster paints immediately via the <video> poster attribute; we
         also paint an <img> layer behind the video so slow connections and
         JS-off visitors see the frame instantly (E01-REQ-50 + offline/no-JS).
         If the poster 404s, swap to the gold aperture at 48 px on a
         surface-raised block (E01-REQ-52). -->
    <img
      v-if="!posterFailed"
      :src="poster"
      alt=""
      aria-hidden="true"
      width="1920"
      height="1080"
      class="absolute inset-0 w-full h-full object-cover"
      loading="eager"
      decoding="async"
      @error="posterFailed = true"
    />
    <div
      v-else
      class="absolute inset-0 flex items-center justify-center"
      style="background: var(--color-surface-raised)"
      aria-hidden="true"
    >
      <img src="/brand/icon.svg" alt="" class="w-12 h-12" width="48" height="48" />
    </div>
    <video
      ref="videoRef"
      :poster="poster"
      muted
      playsinline
      loop
      preload="metadata"
      aria-hidden="true"
      class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
      :style="{ opacity: ready ? '1' : '0' }"
    >
      <source v-if="src" :src="src" :type="srcType" />
    </video>
    <!-- Scrim: top-transparent → bottom-dark gradient (DESIGN.md hero-video). -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: linear-gradient(180deg, rgba(20,22,26,0) 0%, rgba(20,22,26,0.75) 100%)"
      aria-hidden="true"
    />
    <!-- Subtle gold radial for brand warmth. -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: radial-gradient(1200px 600px at 70% 30%, rgba(184,137,43,0.15), transparent 60%)"
      aria-hidden="true"
    />
    <!-- Slot sits above the scrim for hero content. -->
    <div class="relative z-10 h-full">
      <slot />
    </div>
  </div>
</template>
