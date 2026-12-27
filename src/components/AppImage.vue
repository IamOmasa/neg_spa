<template>
  <img
    v-if="image"
    :src="image.src"
    :srcset="image.srcset"
    :sizes="sizes"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : 'auto'"
    decoding="async"
  />
</template>

<script setup>
import { computed } from 'vue'
import { localImage } from '@/services/images'

// Pass `name` for a photo in public/img, or `source` for one from Contentful.
const props = defineProps({
  name: { type: String, default: '' },
  source: { type: Object, default: null },
  alt: { type: String, default: '' },
  sizes: { type: String, default: '(max-width: 700px) 92vw, 400px' },
  eager: Boolean,
})

const image = computed(() => props.source || (props.name ? localImage(props.name) : null))
</script>
