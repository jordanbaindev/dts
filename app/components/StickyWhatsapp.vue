<!-- Sticky mobile FAB — E01-REQ-04.
     Visible between 400 px scroll and the top edge of <footer>. Uses an
     IntersectionObserver on the <footer> element plus a window.scrollY guard
     so we don't thrash layout on every scroll frame. -->
<script setup lang="ts">
const show = ref(false)
const pastHero = ref(false)
const footerInView = ref(false)

const update = () => {
  pastHero.value = window.scrollY > 400
  show.value = pastHero.value && !footerInView.value
}

let io: IntersectionObserver | null = null
let onScroll: (() => void) | null = null

onMounted(() => {
  if (typeof window === 'undefined') return
  const footer = document.querySelector('footer')
  if (footer && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          footerInView.value = e.isIntersecting
        }
        update()
      },
      { root: null, rootMargin: '0px', threshold: 0 },
    )
    io.observe(footer)
  }
  onScroll = () => update()
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})

onBeforeUnmount(() => {
  if (io) io.disconnect()
  if (onScroll) window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <!-- Mobile-only (hidden on md+ because the nav CTA covers it there). -->
  <Transition name="fab">
    <div
      v-if="show"
      class="md:hidden fixed bottom-5 right-5 z-30"
    >
      <WhatsappCta
        label="Book"
        text="Hi D.T.S Media, I'd like to book."
      />
    </div>
  </Transition>
</template>

<style scoped>
.fab-enter-active,
.fab-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.fab-enter-from,
.fab-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
