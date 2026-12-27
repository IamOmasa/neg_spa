<template>
  <nav class="tab-bar" aria-label="Quick navigation">
    <RouterLink v-for="item in tabBar" :key="item.to" :to="item.to">
      <BaseIcon :name="item.icon" :size="24" />{{ item.label }}
    </RouterLink>
  </nav>
</template>

<script setup>
import BaseIcon from '@/components/BaseIcon.vue'
import { tabBar } from '@/config/navigation'
</script>

<style scoped>
.tab-bar {
  display: none;
}

@media (max-width: 1100px) {
  .tab-bar {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 45;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    padding: 6px 6px calc(6px + env(safe-area-inset-bottom));
    background: var(--forest);
  }

  .tab-bar a {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 56px;
    border-radius: 12px;
    color: var(--forest-text);
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
  }

  .tab-bar a.router-link-exact-active {
    background: rgba(184, 227, 90, 0.16);
    color: var(--lime);
  }
}
</style>
