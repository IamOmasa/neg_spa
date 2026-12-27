<template>
  <!-- eslint-disable-next-line vue/no-v-html -- our own icon paths, never user content -->
  <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true" v-html="icons[name]" />
</template>

<script setup>
import { icons } from '@/data/icons'

defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 22 },
})
</script>

<style scoped>
svg {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
