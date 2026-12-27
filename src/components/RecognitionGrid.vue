<template>
  <div class="grid" style="--min: 230px">
    <component
      :is="item.to ? RouterLink : 'a'"
      v-for="item in recognition"
      :key="item.title"
      class="card"
      v-bind="item.to ? { to: item.to } : { href: item.href, target: '_blank', rel: 'noopener' }"
    >
      <div class="card-photo photo">
        <AppImage :name="item.image" sizes="(max-width: 560px) 92vw, 300px" />
      </div>
      <div class="text">
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </div>
    </component>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import AppImage from '@/components/AppImage.vue'
import { recognition } from '@/data/recognition'
</script>

<style scoped>
.photo {
  aspect-ratio: 4 / 3;
}

.text {
  padding: 14px 16px 18px;
}

h3 {
  font-size: 16px;
}

p {
  margin-top: 4px;
  color: var(--mute);
  font-size: 14px;
}
</style>
