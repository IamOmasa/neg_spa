<template>
  <div class="links">
    <RouterLink v-for="service in shown" :key="service.slug" :to="`/services/${service.slug}`">
      <span class="icon-box"><BaseIcon :name="service.icon" /></span>
      <span>
        {{ service.title }}
        <small>{{ service.summary }}</small>
      </span>
    </RouterLink>
    <RouterLink class="ask" to="/quote">
      <span class="icon-box"><BaseIcon name="contact" /></span>
      <span>
        Not sure where to start?
        <small>Tell us about your farm and we'll advise.</small>
      </span>
    </RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { services } from '@/data/services'

// `except` leaves out the service whose page this is.
const props = defineProps({ except: { type: String, default: '' } })
const shown = computed(() => services.filter(({ slug }) => slug !== props.except))
</script>

<style scoped>
.links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px;
}

a {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--card);
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  transition:
    border-color 0.15s,
    transform 0.15s;
}

a:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

small {
  display: block;
  margin-top: 3px;
  color: var(--mute);
  font-size: 13px;
  font-weight: 500;
}

.ask {
  background: var(--soft);
}
</style>
