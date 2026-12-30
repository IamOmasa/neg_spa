<template>
  <Transition name="fade">
    <button
      v-if="visible"
      type="button"
      class="back-to-top"
      aria-label="Back to top"
      @click="toTop"
    >
      <BaseIcon name="up" />
    </button>
  </Transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'

const visible = ref(false)
const update = () => (visible.value = window.scrollY > 900)

const toTop = () => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
}

onMounted(() => window.addEventListener('scroll', update, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', update))
</script>

<style scoped>
.back-to-top {
  position: fixed;
  right: 20px;
  bottom: 80px; /* above the WhatsApp button */
  z-index: 44;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 14px;
  background: var(--lime);
  color: var(--forest);
  box-shadow: 0 6px 18px rgba(8, 37, 28, 0.25);
  cursor: pointer;
}

@media (max-width: 1100px) {
  .back-to-top {
    right: 14px;
    bottom: calc(142px + env(safe-area-inset-bottom));
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
