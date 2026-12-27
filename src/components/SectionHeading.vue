<template>
  <div class="heading">
    <div>
      <div class="eyebrow">{{ eyebrow }}</div>
      <h2>{{ title }}</h2>
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<style scoped>
.heading {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
}
</style>
