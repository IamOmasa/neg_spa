<template>
  <div>
    <PageHeader eyebrow="Our people" title="Meet the team" image="orchard-hole">
      The engineers, agronomists and farmers behind NeG AgriTechnologies and KIK Farm.
    </PageHeader>

    <section class="section">
      <div class="wrap"><TeamGrid /></div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import TeamGrid from '@/components/TeamGrid.vue'
import { usePageMeta } from '@/composables/usePageMeta'

usePageMeta({
  title: 'Our Team of Engineers and Agronomists',
  description:
    'Meet the engineers, agronomists and farmers behind NeG AgriTechnologies and KIK Farm.',
})
</script>
