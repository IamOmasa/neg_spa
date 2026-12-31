<template>
  <div>
    <PageHeader
      eyebrow="KIK Farm · Kizazi Kipya"
      title="Our living lab in Dodoma"
      image="harvest-field"
    >
      A new generation of farm: where NeG tests every technology and crop protocol before it reaches
      a client, and where neighbours, young people and farmers learn by seeing.
    </PageHeader>

    <section class="section">
      <div class="wrap split">
        <AppImage
          class="photo"
          name="pickers"
          alt="Harvest day at KIK Farm"
          sizes="(max-width: 860px) 92vw, 600px"
        />
        <div>
          <div class="eyebrow">From bushland to smart farm</div>
          <h2>Built step by step since February 2025</h2>
          <p class="lead intro">
            A soil and groundwater survey chose the land. A borehole, solar pumping, a tank tower
            and drip irrigation followed. Today KIK Farm grows habanero, coloured sweet peppers,
            cucumbers and maize, and an orchard is being planted.
          </p>
          <div class="btn-row">
            <RouterLink class="btn btn-forest" to="/stories">Read the stories</RouterLink>
            <a class="btn btn-line" :href="site.kikFarmApp" target="_blank" rel="noopener"
              >KIK Farm Manage app →</a
            >
          </div>
        </div>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap split timeline">
        <div>
          <div class="eyebrow">Timeline</div>
          <h2>Milestones</h2>
          <AppImage
            class="photo"
            name="gh-planting"
            alt="Transplanting peppers in the KIK Farm greenhouse"
          />
        </div>
        <ol>
          <li v-for="item in milestones" :key="item.title">
            <time>{{ item.date }}</time>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid" style="--min: 240px">
        <div v-for="fact in facts" :key="fact.title" class="fact">
          <h3>{{ fact.title }}</h3>
          <ul>
            <li v-for="point in fact.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import AppImage from '@/components/AppImage.vue'
import PageHeader from '@/components/PageHeader.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { site } from '@/config/site'
import { facts, milestones } from '@/data/kikFarm'

usePageMeta({
  title: 'KIK Farm, a Smart Farm in Dodoma',
  image: 'harvest-field',
  description:
    'KIK Farm in Dodoma is the living lab where NeG tests smart irrigation, greenhouses and crop protocols.',
})
</script>

<style scoped>
.photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 22px;
  object-fit: cover;
}

.intro {
  margin: 14px 0 22px;
}

.timeline {
  align-items: start;
}

.timeline .photo {
  margin-top: 26px;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

ol li {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 18px;
  padding: 16px 0;
  border-top: 1px solid var(--line);
}

time {
  color: var(--accent);
  font-size: 14px;
  font-weight: 700;
}

ol h3 {
  font-size: 17px;
}

ol p {
  margin-top: 3px;
  color: var(--mute);
  font-size: 15px;
}

.fact {
  padding: 22px;
  border-radius: 18px;
  background: var(--soft);
}

.fact ul {
  display: grid;
  gap: 3px;
  margin: 10px 0 0;
  padding-left: 18px;
  color: var(--mute);
  font-size: 15px;
}

@media (max-width: 860px) {
  .timeline .photo {
    display: none;
  }
}

@media (max-width: 520px) {
  ol li {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
