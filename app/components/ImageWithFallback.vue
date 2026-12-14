<!-- ImageWithFallback.vue — E01-REQ-52.
     <img> wrapper on a surface-raised shaped block. On @error, swaps to the
     gold aperture icon at 48 px centered on the same block, preserving any
     sibling caption. `fit="cover"` (default) stretches/crops the image to
     fill; `fit="contain"` keeps aspect for wordmarks; `fit="icon"` holds the
     image at its intrinsic small size centered (used for placeholder-grid
     tiles). -->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    width?: number | string
    height?: number | string
    loading?: 'eager' | 'lazy'
    ratio?: string
    rounded?: string
    fit?: 'cover' | 'contain' | 'icon'
    imgClass?: string
  }>(),
  {
    width: undefined,
    height: undefined,
    loading: 'lazy',
    ratio: '1 / 1',
    rounded: 'var(--radius-md)',
    fit: 'cover',
    imgClass: '',
  },
)

const failed = ref(false)
const onError = () => (failed.value = true)

const fitClass = computed(() => {
  if (props.fit === 'contain') return 'max-w-full max-h-full w-auto h-auto object-contain block'
  if (props.fit === 'icon') return 'block'
  return 'w-full h-full object-cover block'
})

const needsCenterWrap = computed(() => props.fit !== 'cover')
</script>

<template>
  <div
    class="relative w-full overflow-hidden"
    :style="{ aspectRatio: ratio, borderRadius: rounded, background: 'var(--color-surface-raised)' }"
  >
    <template v-if="!failed">
      <div
        v-if="needsCenterWrap"
        class="absolute inset-0 flex items-center justify-center"
      >
        <img
          :src="props.src"
          :alt="props.alt"
          :width="props.width"
          :height="props.height"
          :loading="props.loading"
          :class="[fitClass, props.imgClass]"
          @error="onError"
        />
      </div>
      <img
        v-else
        :src="props.src"
        :alt="props.alt"
        :width="props.width"
        :height="props.height"
        :loading="props.loading"
        :class="[fitClass, props.imgClass]"
        @error="onError"
      />
    </template>
    <template v-else>
      <div
        class="absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <img src="/brand/icon.svg" alt="" class="w-12 h-12" width="48" height="48" />
      </div>
    </template>
  </div>
</template>
