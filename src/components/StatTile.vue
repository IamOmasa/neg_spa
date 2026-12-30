<template>
  <div class="stat">
    <b>{{ value.toLocaleString('en-US') }}{{ suffix }}</b>
    <span>{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true },
})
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
}
</style>
