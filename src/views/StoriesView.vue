<template>
  <div>
    <PageHeader eyebrow="KIK Farm blog" title="Stories from the field" image="habanero-pile">
      How a patch of Dodoma bushland became a working smart farm, told through the photos our team
      shared along the way.
    </PageHeader>

    <section class="section">
      <div class="wrap">
        <StoryGrid :stories="stories" :loading="loading" :placeholders="6" />
        <p v-if="!loading && !stories.length" class="lead">
          Our stories could not be loaded. Please check your connection and open this page again.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import StoryGrid from '@/components/StoryGrid.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useStories } from '@/composables/useStories'

usePageMeta({
  title: 'Stories from KIK Farm, Dodoma',
  image: 'habanero-pile',
  description:
    'How KIK Farm in Dodoma was built: water, first crops, greenhouses, harvests and honest lessons.',
})

const { stories, loading } = useStories()
</script>
