<template>
  <header class="header">
    <div class="wrap bar">
      <RouterLink class="logo" to="/" aria-label="NeG AgriTechnologies home">
        <img :src="publicPath('img/neg-logo.png')" alt="" width="108" height="44" />
      </RouterLink>

      <nav class="nav" aria-label="Main">
        <RouterLink
          v-for="item in mainNav"
          :key="item.to"
          :to="item.to"
          :class="{ active: isCurrent(item) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="actions">
        <RouterLink class="btn btn-sun quote" to="/contact">Get a quote</RouterLink>
        <button
          class="btn btn-line menu-button"
          type="button"
          aria-haspopup="dialog"
          @click="menu.showModal()"
        >
          Menu
        </button>
      </div>
    </div>

    <!-- A native dialog keeps keyboard focus inside and closes with Esc. -->
    <dialog ref="menu" class="sheet" aria-label="All pages" @click="closeOnBackdrop">
      <nav class="sheet-links">
        <div class="sheet-head">
          <strong>Menu</strong>
          <button type="button" aria-label="Close menu" @click="menu.close()">
            <BaseIcon name="close" />
          </button>
        </div>
        <RouterLink
          v-for="item in mainNav"
          :key="item.to"
          :to="item.to"
          :class="{ active: isCurrent(item) }"
        >
          <BaseIcon :name="item.icon" />{{ item.label }}
        </RouterLink>
      </nav>
    </dialog>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '@/components/BaseIcon.vue'
import { mainNav } from '@/config/navigation'
import { publicPath } from '@/services/images'

const route = useRoute()
const menu = ref(null)

const isCurrent = ({ to }) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

const closeOnBackdrop = (event) => {
  if (event.target === menu.value) menu.value.close()
}

watch(
  () => route.fullPath,
  () => menu.value?.close(),
)
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid #e1e8e2;
  background: rgba(255, 255, 255, 0.94);
  color: #0f1f19;
  backdrop-filter: blur(10px);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: 72px;
}

.logo img {
  width: auto;
  height: 44px;
}

.nav {
  display: flex;
  gap: 4px;
  padding: 5px;
  border-radius: 14px;
  background: #f1f5f0;
}

.nav a {
  padding: 9px 14px;
  border-radius: 10px;
  color: #3d4d45;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.nav a:hover {
  background: #fff;
  color: var(--forest);
}

.nav a.active {
  background: var(--forest);
  color: #fff;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions .btn {
  min-height: 44px;
}

.menu-button {
  display: none;
  padding: 0 16px;
  border-color: #e1e8e2;
  background: #fff;
  color: #0f1f19;
}

.sheet {
  width: 100%;
  max-width: none;
  margin: auto 0 0;
  padding: 0;
  border: 0;
  border-radius: 22px 22px 0 0;
  background: #fff;
  color: #0f1f19;
}

.sheet::backdrop {
  background: rgba(5, 20, 14, 0.55);
}

.sheet-links {
  display: grid;
  gap: 6px;
  padding: 14px 18px calc(18px + env(safe-area-inset-bottom));
}

.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 800 18px var(--font-display);
}

.sheet-head button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 12px;
  background: none;
  color: inherit;
  cursor: pointer;
}

.sheet-links a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  border-radius: 12px;
  background: #f1f5f0;
  font-weight: 600;
  text-decoration: none;
}

.sheet-links a.active {
  background: var(--forest);
  color: #fff;
}

@media (max-width: 1100px) {
  .nav {
    display: none;
  }

  .menu-button {
    display: inline-flex;
  }
}

@media (max-width: 420px) {
  .quote {
    padding: 0 14px;
    font-size: 15px;
  }
}
</style>
