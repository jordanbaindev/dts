<!-- WhatsappCta.vue — INV-2 and INV-4 bearer. The WhatsApp brand green is the
     one deliberate palette break; it lives as the `--color-whatsapp` token in
     app/assets/css/main.css (the single source of truth, INV-3) so this file
     keeps zero hex literals. The utilities `bg-whatsapp`, `hover:bg-whatsapp-hover`,
     and `border-whatsapp` resolve against that token via Tailwind v4. -->
<script setup lang="ts">
type Variant = 'primary' | 'pill' | 'ghost' | 'card'

const props = withDefaults(
  defineProps<{
    text?: string
    label?: string
    variant?: Variant
    /** Treat as block-width inside a parent width constraint. */
    block?: boolean
    /** Optional href override — defaults to wa.me/18683788364 w/ text prefill. */
    href?: string
  }>(),
  {
    text: 'Hi D.T.S Media, I would like to chat.',
    label: 'Chat on WhatsApp',
    variant: 'primary',
    block: false,
    href: undefined,
  },
)

const PHONE = '18683788364'

const resolvedHref = computed(() => {
  if (props.href) return props.href
  const encoded = encodeURIComponent(props.text)
  return `https://wa.me/${PHONE}?text=${encoded}`
})

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-[10px] min-h-[48px] rounded-full font-body text-[14px] font-semibold tracking-[0.02em] transition-colors bg-whatsapp text-highlight-ink hover:bg-whatsapp-hover'
  const widths = props.block ? ' w-full' : ''
  // The one deliberate palette break — the `whatsapp` utility set resolves to
  // the --color-whatsapp token in main.css (INV-4, DESIGN.md components.whatsapp-cta).
  switch (props.variant) {
    case 'pill':
      return `${base}${widths} px-6 py-[10px]`
    case 'ghost':
      return `inline-flex items-center justify-center gap-[10px] min-h-[48px] rounded-full font-body text-[14px] font-semibold tracking-[0.02em] transition-colors${widths} px-8 py-4 bg-transparent border border-whatsapp text-whatsapp hover:bg-whatsapp/10`
    case 'card':
    case 'primary':
    default:
      return `${base}${widths} px-8 py-4`
  }
})
</script>

<template>
  <a
    :href="resolvedHref"
    target="_blank"
    rel="noopener noreferrer"
    :class="classes"
    :aria-label="label"
  >
    <!-- Official WhatsApp glyph at 20px, left of the label (DESIGN.md
         components.whatsapp-cta.icon). -->
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      class="w-5 h-5 shrink-0"
    >
      <path
        d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .2.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"
      />
    </svg>
    <span>{{ label }}</span>
  </a>
</template>
