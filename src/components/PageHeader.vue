<template>
  <header class="page-header">
    <AppImage v-if="image" class="photo" :name="image" sizes="100vw" eager />
    <div class="shade" />
    <div class="wrap content">
      <div class="eyebrow">{{ eyebrow }}</div>
      <h1>{{ title }}</h1>
      <p><slot /></p>
      <div v-if="$slots.actions" class="btn-row actions"><slot name="actions" /></div>
    </div>
  </header>
</template>

<script setup>
import AppImage from '@/components/AppImage.vue'

defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  image: { type: String, default: '' },
})
</script>

<style scoped>
.page-header {
  position: relative;
  overflow: hidden;
  padding: clamp(44px, 6vw, 84px) 0;
  background: var(--forest);
  color: #fff;
}

.photo,
.shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.photo {
  object-fit: cover;
}

.shade {
  background: linear-gradient(90deg, rgba(14, 59, 46, 0.96) 35%, rgba(14, 59, 46, 0.72));
}

.content {
  position: relative;
}

.eyebrow {
  color: var(--lime);
}

p {
  max-width: 64ch;
  margin-top: 14px;
  color: var(--forest-text);
  font-size: 18px;
}

.actions {
  margin-top: 24px;
}
</style>
