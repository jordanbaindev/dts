<!-- HeroReel.vue — E01-REQ-49 / 50 / 53 (+ E01-REQ-28 / 29 via opt-in prop).
     Renders a <video> with every attribute the plan demands — muted,
     playsinline, loop, preload="metadata", aria-hidden="true", and a poster
     under /reels/. If `src` is empty the <source> child is skipped and the
     browser stays on the poster (v1 placeholder mode for Home / Weddings /
     Music Videos). When a real reel URL lands (Cutover 2) the swap-in flips
     on. When `audioToggle` is true, renders a hover-to-unmute button over the
     hero (bottom-right) and pauses playback on tab blur whenever the visitor
     has unmuted — the toggle is the one surface where DESIGN.md §Reel audio
     permits an unmute affordance (Music Videos only). -->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    poster: string
    src?: string
    srcType?: string
    /** Position the scrim and sizing — full-bleed hero backing. */
    bleed?: boolean
    /** Opt-in hover-to-unmute toggle + tab-blur pause. Music Videos only. */
    audioToggle?: boolean
  }>(),
  {
    src: '',
    srcType: 'video/mp4',
    bleed: true,
    audioToggle: false,
  },
)

const videoRef = ref<HTMLVideoElement | null>(null)
const ready = ref(false)
// If the hero poster 404s, drop to the gold aperture on a surface-raised
// block (E01-REQ-52) so the hero never paints blank.
const posterFailed = ref(false)
// Track muted state so the toggle label / icon reflects reality. The <video>
// starts muted (INV-4 — no audio-on autoplay), so this starts true.
const muted = ref(true)

const toggleMuted = () => {
  const v = videoRef.value
  if (!v) return
  // E01-REQ-28: flip muted without pausing or resetting currentTime.
  v.muted = !v.muted
  muted.value = v.muted
}

const onVisibility = () => {
  const v = videoRef.value
  if (!v) return
  // E01-REQ-29: pause only when the visitor has unmuted and the tab hides.
  // Returning to the tab does NOT auto-resume — visitor re-activates
  // playback deliberately via the toggle (or reload).
  if (document.hidden && !v.muted) v.pause()
}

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
  // Only attach the visibility pause when the page opted into the toggle.
  // Home / Weddings leave `audioToggle` at its default false so nothing here
  // runs and their runtime is byte-identical to before this prop landed.
  if (props.audioToggle) {
    document.addEventListener('visibilitychange', onVisibility)
  }
})

onBeforeUnmount(() => {
  if (props.audioToggle && typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', onVisibility)
  }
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
    <!-- Opt-in audio toggle (E01-REQ-28). Absolute-positioned bottom-right of
         the hero backing, above the scrim, below the content slot in paint
         order but above it in interaction because the hero slot sits in the
         top-left region. aria-label swaps to reflect state; the <video>
         itself stays aria-hidden=true (decorative). -->
    <button
      v-if="audioToggle"
      type="button"
      :aria-label="muted ? 'Unmute hero reel' : 'Mute hero reel'"
      class="absolute z-20 bottom-5 right-5 md:bottom-8 md:right-8 inline-flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full border border-outline-strong text-ink-primary hover:text-accent hover:border-accent transition-colors"
      style="background: rgba(20, 22, 26, 0.65); backdrop-filter: blur(6px);"
      @click="toggleMuted"
    >
      <svg
        v-if="muted"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-5 h-5 md:w-6 md:h-6"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <line x1="22" y1="9" x2="16" y2="15" />
        <line x1="16" y1="9" x2="22" y2="15" />
      </svg>
      <svg
        v-else
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-5 h-5 md:w-6 md:h-6"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    </button>
    <!-- Slot sits above the scrim for hero content. -->
    <div class="relative z-10 h-full">
      <slot />
    </div>
  </div>
</template>
