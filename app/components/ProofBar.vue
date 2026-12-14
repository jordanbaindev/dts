<!-- ProofBar.vue — E01-REQ-11 + E01-REQ-18.
     Three stat columns + a monochrome logo strip (Reebok · Monster · BK).
     Logo images are text-rendered placeholders by default; the plan ships
     without the final assets (OQ-9) and falls back to a single text line if
     any logo is unreachable. -->
<script setup lang="ts">
const logosFailed = ref(false)

type Stat = { number: string; caption: string }
const stats: Stat[] = [
  { number: '17K → 40K', caption: 'Social following delivered for a major TT retail brand' },
  { number: '~12%', caption: "Contribution to that brand's YoY sales growth" },
  { number: '3', caption: 'National brand partners' },
]

// The logo strip on first ship is text-rendered inside an <img> through an
// inline SVG data: URL so that:
//  - the strip looks final-ish without requiring unreleased logo rights (OQ-9)
//  - any 404 on one of these images flips the whole strip to the fallback
//    line via <img @error> (E01-REQ-18).
// When rights clear, Sally swaps the three paths to real monochrome SVGs with
// one commit — no component changes needed.
const logos = [
  { name: 'Reebok', src: '/brand/placeholders/logo-reebok.svg' },
  { name: 'Monster Energy', src: '/brand/placeholders/logo-monster.svg' },
  { name: 'Burger King', src: '/brand/placeholders/logo-bk.svg' },
]
const onLogoError = () => (logosFailed.value = true)
</script>

<template>
  <section
    class="w-full border-t border-b border-outline"
    aria-labelledby="proof-heading"
  >
    <h2 id="proof-heading" class="sr-only">Proof</h2>
    <div
      class="mx-auto px-5 md:px-12 py-12 md:py-20"
      :style="{ maxWidth: 'var(--spacing-max-content)' }"
    >
      <!-- Stats -->
      <ul class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 text-center md:text-left mb-10 md:mb-12">
        <li v-for="s in stats" :key="s.number">
          <p class="font-display text-[40px] md:text-[56px] leading-none text-accent">{{ s.number }}</p>
          <p
            class="mt-3 text-ink-secondary"
            style="font-size: var(--text-caption); line-height: var(--text-caption--line-height); letter-spacing: var(--text-caption--letter-spacing)"
          >
            {{ s.caption }}
          </p>
        </li>
      </ul>

      <!-- Logo strip (or fallback text line) -->
      <template v-if="!logosFailed">
        <ul
          class="flex flex-wrap justify-center items-center gap-10 md:gap-16"
        >
          <li v-for="l in logos" :key="l.name">
            <img
              :src="l.src"
              :alt="l.name"
              class="h-10 w-auto opacity-80"
              width="160"
              height="40"
              loading="lazy"
              @error="onLogoError"
            />
          </li>
        </ul>
      </template>
      <template v-else>
        <p class="text-center text-ink-secondary text-[14px]">
          Trusted on national campaigns with Reebok, Monster Energy, and Burger King.
        </p>
      </template>
    </div>
  </section>
</template>
