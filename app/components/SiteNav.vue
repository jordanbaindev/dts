<!-- Sticky nav — E01-REQ-01 / 02 / 03.
     Desktop: logo (links to /) · 5 route links · "Book on WhatsApp" pill.
     Mobile: logo · hamburger that opens an aria-modal full-screen overlay. -->
<script setup lang="ts">
const route = useRoute();
const open = ref(false);
const logoFailed = ref(false);

const links = [
  { to: "/weddings", label: "Weddings" },
  { to: "/music-videos", label: "Music Videos" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" },
];

const isActive = (to: string) => route.path === to;

const close = () => (open.value = false);
const toggle = () => (open.value = !open.value);

// Close on route change + ESC (basic a11y for the overlay).
watch(() => route.path, close);
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") close();
};
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));

// Lock body scroll when the overlay is open so the page beneath doesn't
// scroll on iOS.
watch(open, (v) => {
  if (typeof document === "undefined") return;
  document.documentElement.style.overflow = v ? "hidden" : "";
});
</script>

<template>
  <header
    class="sticky top-0 z-40 w-full backdrop-blur-[12px] border-b border-outline"
    style="background: rgba(20, 22, 26, 0.85)"
  >
    <nav
      class="mx-auto flex items-center justify-between h-16 md:h-[72px] px-5 md:px-12"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
      aria-label="Primary"
    >
      <NuxtLink
        to="/"
        class="flex items-center gap-3 shrink-0"
        aria-label="D.T.S Media — Home"
      >
        <img
          v-if="!logoFailed"
          src="/brand/logo_dark.svg"
          alt="D.T.S Media"
          class="h-8 md:h-9 w-auto"
          width="80"
          height="36"
          loading="eager"
          decoding="async"
          @error="logoFailed = true"
        />
        <span
          v-else
          aria-hidden="true"
          class="font-display text-accent text-[18px] md:text-[20px] leading-none tracking-tight"
        >
          D.T.S
        </span>
      </NuxtLink>

      <!-- Desktop links + CTA -->
      <div class="hidden md:flex items-center gap-8">
        <ul class="flex items-center gap-8">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="relative inline-block py-2 font-body text-[14px] font-semibold tracking-[0.02em] text-ink-primary hover:text-accent transition-colors"
            >
              {{ link.label }}
              <!-- 2 px gold hairline marks the active route (E01-REQ-02). -->
              <span
                v-if="isActive(link.to)"
                class="pointer-events-none absolute left-0 right-0 -bottom-[18px] h-[2px] bg-accent"
                aria-hidden="true"
              />
            </NuxtLink>
          </li>
        </ul>
        <WhatsappCta
          variant="pill"
          label="Book on WhatsApp"
          text="Hi D.T.S Media, I'd like to book."
        />
      </div>

      <!-- Mobile hamburger -->
      <button
        type="button"
        class="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-ink-primary"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        @click="toggle"
      >
        <svg
          v-if="!open"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M3 6h18M3 12h18M3 18h18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
        <svg
          v-else
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </nav>

    <!-- Mobile overlay (E01-REQ-03) -->
    <Teleport to="body">
      <div
        v-if="open"
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        class="fixed inset-0 z-50 flex flex-col"
        style="background: var(--color-surface-overlay)"
        @click.self="close"
      >
        <div
          class="flex items-center justify-between h-16 px-5 border-b border-outline"
        >
          <NuxtLink
            to="/"
            class="flex items-center gap-3"
            aria-label="D.T.S Media — Home"
            @click="close"
          >
            <img
              v-if="!logoFailed"
              src="/brand/logo.svg"
              alt="D.T.S Media"
              class="h-8 w-auto"
              width="80"
              height="32"
              loading="eager"
              decoding="async"
              @error="logoFailed = true"
            />
            <span
              v-else
              aria-hidden="true"
              class="font-display text-accent text-[18px] leading-none tracking-tight"
            >
              D.T.S
            </span>
          </NuxtLink>
          <button
            type="button"
            class="inline-flex items-center justify-center w-11 h-11 -mr-2 text-ink-primary"
            aria-label="Close navigation"
            @click="close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <!-- Taps on empty gutter between/around links close the overlay — the
             "backdrop" closure path in E01-REQ-03's ESC / backdrop / X trio
             for a full-screen overlay. -->
        <ul class="flex-1 flex flex-col gap-2 px-5 py-8" @click.self="close">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="block py-3 font-display text-[32px] leading-tight"
              :class="isActive(link.to) ? 'text-accent' : 'text-ink-primary'"
              @click="close"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>

        <!-- WhatsApp CTA pinned to the bottom (E01-REQ-03 last sentence). -->
        <div class="px-5 pb-8 pt-4 border-t border-outline">
          <WhatsappCta
            variant="primary"
            label="Book on WhatsApp"
            text="Hi D.T.S Media, I'd like to book."
            :block="true"
          />
        </div>

        <!-- Backdrop close (tap outside the stack) — keep interactive buttons
             above this layer; the overlay itself fills screen so this is a
             safety net for click-outside semantics. -->
        <button
          type="button"
          class="sr-only"
          aria-label="Close navigation"
          @click="close"
        />
      </div>
    </Teleport>
  </header>
</template>
