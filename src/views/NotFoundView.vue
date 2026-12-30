<template>
  <div>
    <PageHeader eyebrow="Page not found" title="Nothing is planted here" image="new-habanero">
      The page you opened does not exist or has moved.
    </PageHeader>
    <section class="section">
      <div class="wrap btn-row">
        <RouterLink class="btn btn-forest" to="/">Go to the home page</RouterLink>
        <RouterLink class="btn btn-line" to="/stories">Read our stories</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import { usePageMeta } from '@/composables/usePageMeta'

usePageMeta({ title: 'Page not found', hidden: true })
</script>
