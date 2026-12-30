<template>
  <a class="whatsapp" :href="link" target="_blank" rel="noopener">
    <BaseIcon name="contact" :size="20" />WhatsApp
  </a>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '@/components/BaseIcon.vue'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { whatsappTo } from '@/services/whatsapp'

// On a service page the message already names that service.
const route = useRoute()
const link = computed(() => {
  const service =
    route.name === 'service' && services.find(({ slug }) => slug === route.params.slug)
  return whatsappTo([
    `Hello ${site.name},`,
    service ? `I would like to ask about: ${service.title}` : 'I have a question about my farm.',
  ])
})
</script>

<style scoped>
.whatsapp {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 44;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 18px;
  border: 2px solid #fff;
  border-radius: 999px;
  background: #0b6b45;
  color: #fff;
  box-shadow: 0 6px 18px rgba(8, 37, 28, 0.25);
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 1100px) {
  .whatsapp {
    right: 14px;
    bottom: calc(82px + env(safe-area-inset-bottom));
  }
}
</style>
