<template>
  <div class="stat">
    <b>{{ shown.toLocaleString('en-US') }}{{ suffix }}</b>
    <span>{{ label }}</span>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true },
})

const DURATION = 1300
const shown = ref(props.value)
let frame = 0

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const start = performance.now()
  const step = (now) => {
    const progress = Math.min(1, Math.max(0, (now - start) / DURATION))
    shown.value = Math.round(props.value * (1 - (1 - progress) ** 3))
    if (progress < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})

onUnmounted(() => cancelAnimationFrame(frame))
</script>

<style scoped>
.stat {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  padding: 22px;
  border-radius: 22px;
  background: var(--forest);
  color: var(--forest-text);
  font-size: 15px;
}

b {
  color: var(--lime);
  font: 800 clamp(34px, 3.4vw, 46px) / 1 var(--font-display);
  font-variant-numeric: tabular-nums;
}
</style>
