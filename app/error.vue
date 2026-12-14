<!-- 404 / unmatched routes — E01-REQ-07.
     Nuxt renders this when `showError()` is called or no route matches. The
     static build emits it as `.output/public/404.html` so Amplify can serve it
     on any unknown path. -->
<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const handleHome = () => {
  // clearError + navigate back to Home.
  clearError({ redirect: '/' })
}

useSeoMeta({
  title: "Not found | D.T.S Media",
  description: "The page moved or never existed. Back to the Home page, or book on WhatsApp.",
  robots: 'noindex',
})
</script>

<template>
  <div class="min-h-dvh bg-surface-base text-ink-primary flex flex-col">
    <SiteNav />

    <main class="flex-1 flex items-center justify-center px-5 md:px-12 py-section-mobile md:py-section-desktop">
      <div class="max-w-[720px] mx-auto text-center">
        <p class="eyebrow mb-4">Error 404</p>
        <h1 class="font-display text-[44px] md:text-[72px] leading-[1.04] md:leading-[1.02] tracking-tight">
          We couldn't find that shoot.
        </h1>
        <p class="mt-6 text-[18px] leading-[1.55] text-ink-secondary">
          The page moved or never existed. Back to the Home page, or book on WhatsApp.
        </p>
        <div class="mt-10 flex flex-wrap gap-4 justify-center">
          <button
            type="button"
            class="inline-flex items-center justify-center min-h-[48px] px-8 py-4 rounded-full border border-outline-strong text-ink-primary font-body text-[14px] font-semibold tracking-[0.02em] hover:bg-surface-raised transition-colors"
            @click="handleHome"
          >
            Back to Home
          </button>
          <WhatsappCta
            label="Chat on WhatsApp"
            text="Hi D.T.S Media, I hit a missing page on your site."
          />
        </div>
      </div>
    </main>

    <SiteFooter />
    <StickyWhatsapp />
  </div>
</template>
