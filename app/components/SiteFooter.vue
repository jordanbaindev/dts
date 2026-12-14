<!-- Site footer — E01-REQ-05.
     Desktop 4 columns, tablet 2×2, mobile stacked. Wordmark lockup, tagline,
     page links, email, phone, Instagram, service-area line, © year. -->
<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-outline bg-surface-base">
    <div
      class="mx-auto px-5 md:px-12 py-12 md:py-16"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
        <!-- Column 1 — wordmark + tagline. Wordmark routes through
             ImageWithFallback so a missing logo_text.svg paints the gold
             aperture at 48 px on a surface-raised block (E01-REQ-52) while
             the tagline below stays visible. -->
        <div>
          <div class="mb-5 max-w-[200px]">
            <ImageWithFallback
              src="/brand/logo_text.svg"
              alt="D.T.S Media"
              :width="160"
              :height="40"
              loading="lazy"
              ratio="4 / 1"
              rounded="0"
              fit="contain"
              img-class="h-10 w-auto"
            />
          </div>
          <p class="text-ink-secondary text-[16px] leading-[1.55]">
            Creative content. Real impact.
          </p>
        </div>

        <!-- Column 2 — pages -->
        <div>
          <p class="eyebrow mb-4">Pages</p>
          <ul class="space-y-2">
            <li>
              <NuxtLink
                to="/"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Home</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/weddings"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Weddings</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/music-videos"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Music Videos</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/services"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Services</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/packages"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Packages</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="text-ink-primary hover:text-accent transition-colors text-[14px] font-semibold tracking-[0.02em]"
                >Contact</NuxtLink
              >
            </li>
          </ul>
        </div>

        <!-- Column 3 — contact -->
        <div>
          <p class="eyebrow mb-4">Contact</p>
          <ul class="space-y-2 text-[14px]">
            <li>
              <a
                href="mailto:downtoshootmedia@gmail.com"
                class="text-ink-primary hover:text-accent transition-colors"
              >
                downtoshootmedia@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+18683788364"
                class="text-ink-primary hover:text-accent transition-colors"
              >
                +1 (868) 378-8364
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/dts.medialtd"
                target="_blank"
                rel="noopener noreferrer"
                class="text-ink-primary hover:text-accent transition-colors"
              >
                @dts.medialtd
              </a>
            </li>
          </ul>
        </div>

        <!-- Column 4 — area -->
        <div>
          <p class="eyebrow mb-4">Service area</p>
          <p class="text-ink-secondary text-[14px] leading-[1.55]">
            Serving Greater Port of Spain, Chaguanas &amp; Arima. Travel fees apply beyond.
          </p>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="mt-12 pt-6 border-t border-outline flex flex-col sm:flex-row justify-between gap-3 text-ink-muted"
        style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
      >
        <p>&copy; D.T.S Media {{ year }}.</p>
        <p>All rates in TTD. Issued rates valid 30 days.</p>
      </div>
    </div>
  </footer>
</template>
