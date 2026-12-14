<!-- Home (/) — E01-REQ-10..18, 54, 55.
     Composes Hero + ProofBar + three ThreeDoorCards + ServicesTeaser +
     Founders + InstagramFeed. Closing CTA band rendered by the default
     layout. -->
<script setup lang="ts">
const smoothScroll = useSmoothScroll()
const config = useRuntimeConfig()
const route = useRoute()

const title = 'D.T.S Media — Stories through the lens.'
const description =
  'D.T.S Media is a Trinidad & Tobago video production and content studio. Monthly content retainers, wedding films, music videos — WhatsApp us to book.'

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

const doors = [
  {
    door: 'For brands',
    headline: 'Grow your brand.',
    body:
      'Monthly content retainers that keep your Instagram, TikTok and Facebook moving — reels, posts, stories, and graphics on a rhythm.',
    to: '/packages',
  },
  {
    door: 'For couples',
    headline: 'Capture your wedding.',
    body:
      'Video + photo bundles for the day that only happens once. Four tiers from solo-shoot to full cinematic.',
    to: '/weddings',
  },
  {
    door: 'For artists',
    headline: 'Shoot your music video.',
    body:
      'Three production tiers — Underground, Standard Professional, Premium Cinematic — scoped around your release.',
    to: '/music-videos',
  },
]
</script>

<template>
  <div>
    <!-- 1. Hero — reel background + headline + primary CTA (E01-REQ-10). -->
    <section aria-labelledby="hero-heading">
      <HeroReel poster="/reels/hero-reel-poster.jpg" :bleed="true">
        <div
          class="mx-auto h-full flex flex-col justify-between px-5 md:px-12 py-10 md:py-16"
          :style="{ maxWidth: 'var(--spacing-max-content)' }"
        >
          <p class="eyebrow pt-6 md:pt-10">D.T.S Media &middot; Trinidad &amp; Tobago</p>
          <div class="pt-20 md:pt-28 max-w-[900px]">
            <h1
              id="hero-heading"
              class="font-display leading-[1.04] md:leading-[1.02] tracking-tight text-[44px] md:text-[72px]"
            >
              Stories through the lens.
            </h1>
            <p class="mt-6 text-ink-secondary text-[18px] leading-[1.55] max-w-[640px]">
              Video, photography &amp; content for Trinidad &amp; Tobago brands, weddings &amp; artists &mdash; concept to delivery, all in-house.
            </p>
            <div class="mt-10 flex flex-wrap gap-4 items-center">
              <WhatsappCta
                label="Chat on WhatsApp"
                text="Hi D.T.S Media — I'd like to chat about a shoot."
              />
              <button
                type="button"
                class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
                @click="smoothScroll('#latest-work')"
              >
                See our work
              </button>
            </div>
          </div>
          <div class="pb-6 md:pb-10 flex justify-center">
            <!-- Scroll cue (desktop only). -->
            <span class="hidden md:inline text-accent text-xl" aria-hidden="true">&darr;</span>
          </div>
        </div>
      </HeroReel>
    </section>

    <!-- 2. Proof bar (E01-REQ-11 / 18). -->
    <ProofBar />

    <!-- 3. Three-door split (E01-REQ-12). -->
    <section class="w-full" aria-labelledby="three-door-heading">
      <div
        class="mx-auto px-5 md:px-12 py-section-mobile md:py-section-desktop"
        :style="{ maxWidth: 'var(--spacing-max-content)' }"
      >
        <p class="eyebrow mb-3">Where do you want to start?</p>
        <h2
          id="three-door-heading"
          class="font-display text-[32px] md:text-[52px] leading-[1.08] md:leading-[1.05] tracking-tight max-w-[720px]"
        >
          Three ways in. Pick your lane.
        </h2>
        <ul class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <li v-for="d in doors" :key="d.to">
            <ThreeDoorCard :door="d.door" :headline="d.headline" :body="d.body" :to="d.to" />
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. Services teaser (E01-REQ-13). -->
    <ServicesTeaser />

    <!-- 5. Founders (E01-REQ-14). -->
    <Founders />

    <!-- 6. Instagram feed with fallback (E01-REQ-15/16/17). -->
    <div id="latest-work">
      <InstagramFeed />
    </div>
  </div>
</template>
