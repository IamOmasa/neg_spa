<template>
  <RouterLink class="card" :to="{ name: 'story', params: { slug: story.slug } }">
    <div class="card-photo"><AppImage :source="story.cover" /></div>
    <div class="card-body">
      <span class="meta">{{ story.category }} · {{ story.dateLabel }}</span>
      <h3>{{ story.title }}</h3>
      <p>{{ story.excerpt }}</p>
      <span class="card-link">Read the story →</span>
    </div>
  </RouterLink>
</template>

<script setup>
import AppImage from '@/components/AppImage.vue'

defineProps({ story: { type: Object, required: true } })
</script>
