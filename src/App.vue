<template>
  <a class="skip-link" href="#main" @click.prevent="focusMain">Skip to content</a>
  <AppHeader />
  <main id="main" ref="main" tabindex="-1">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <CtaBand v-if="!['contact', 'quote'].includes(route.name)" />
  <AppFooter />
  <AppTabBar />
  <BackToTop />
  <WhatsAppButton v-if="!['contact', 'quote'].includes(route.name)" />
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import BackToTop from '@/components/BackToTop.vue'
import CtaBand from '@/components/CtaBand.vue'
import WhatsAppButton from '@/components/WhatsAppButton.vue'

const route = useRoute()
const main = ref(null)
const focusMain = () => main.value.focus()
</script>

<style>
main {
  min-height: 70vh;
}

.skip-link {
  position: absolute;
  top: -60px;
  left: 16px;
  z-index: 80;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--lime);
  color: var(--forest);
  font-weight: 600;
}

.skip-link:focus {
  top: 12px;
}

.page-enter-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.page-leave-active {
  transition: opacity 0.1s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
}
</style>
