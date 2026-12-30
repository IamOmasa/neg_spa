<template>
  <div>
    <PageHeader
      eyebrow="About NeG AgriTechnologies"
      title="Engineers, agronomists and farmers"
      image="ig-dw"
    >
      An agricultural technology and services company registered in Morogoro, Tanzania, incorporated
      in 2022. We design smart irrigation tools and deliver hands-on farm services, and we farm
      ourselves at KIK Farm.
    </PageHeader>

    <section class="section">
      <div class="wrap grid">
        <div class="panel">
          <h2>Our mission</h2>
          <p>
            To provide quality and affordable agriculture services using the best technologies to
            solve agriculture and environmental problems.
          </p>
        </div>
        <div class="panel">
          <h2>Our vision</h2>
          <p>
            To be the leading company in providing smart agriculture services, solutions and
            technology in Africa.
          </p>
        </div>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading eyebrow="Recognition and media" title="Seen, visited and featured" />
        <RecognitionGrid />
      </div>
    </section>

    <section id="team" class="section">
      <div class="wrap">
        <SectionHeading eyebrow="Our people" title="Meet the team" />
        <TeamGrid />
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import RecognitionGrid from '@/components/RecognitionGrid.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TeamGrid from '@/components/TeamGrid.vue'
import { usePageMeta } from '@/composables/usePageMeta'

usePageMeta({
  title: 'About Us: Agricultural Technology Company in Morogoro',
  image: 'ig-dw',
  description:
    'NeG AgriTechnologies is a Tanzanian agricultural technology and services company, incorporated in 2022.',
})
</script>

<style scoped>
.panel h2 {
  margin-bottom: 8px;
  color: var(--lime);
  font-size: 20px;
}
</style>
