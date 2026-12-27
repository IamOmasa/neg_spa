<template>
  <div class="grid" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="n in placeholders" :key="n" class="card" aria-hidden="true">
        <div class="card-photo pulse" />
        <div class="card-body">
          <span class="bar short" /><span class="bar" /><span class="bar" />
        </div>
      </div>
    </template>
    <template v-else>
      <StoryCard v-for="story in stories" :key="story.id" :story="story" />
    </template>
  </div>
</template>

<script setup>
import StoryCard from '@/components/StoryCard.vue'

defineProps({
  stories: { type: Array, required: true },
  loading: Boolean,
  placeholders: { type: Number, default: 3 },
})
</script>

<style scoped>
/* auto-fill keeps cards a normal width when there are only one or two stories. */
.grid {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
}

.pulse,
.bar {
  background: var(--line);
  animation: pulse 1.2s ease-in-out infinite alternate;
}

.bar {
  height: 14px;
  border-radius: 7px;
}

.short {
  width: 45%;
}

@keyframes pulse {
  to {
    opacity: 0.45;
  }
}
</style>
