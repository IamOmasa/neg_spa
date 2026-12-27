<template>
  <div>
    <PageHeader eyebrow="Projects" title="Our work in the field" image="cgh-rows">
      Government demonstration plots, research institutions and private farms: projects NeG has
      surveyed, built, installed or manages.
    </PageHeader>

    <section class="section">
      <div class="wrap">
        <SectionHeading eyebrow="Featured · farm management" title="Greenhouses managed by NeG">
          <p class="lead intro">
            In October 2026 a client entrusted NeG with the full management of her four greenhouses
            after seeing our crops at KIK Farm. We run production from transplanting to harvest.
          </p>
        </SectionHeading>

        <div class="gallery">
          <figure v-for="photo in gallery" :key="photo.name">
            <AppImage :name="photo.name" :alt="photo.alt" sizes="(max-width: 760px) 92vw, 620px" />
            <figcaption>{{ photo.caption }}</figcaption>
          </figure>
        </div>

        <dl class="grid houses" style="--min: 200px">
          <div v-for="(crop, index) in greenhouses" :key="crop">
            <dt>Greenhouse {{ index + 1 }}</dt>
            <dd>{{ crop }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading eyebrow="All projects" title="Browse by type" />
        <div class="filters" role="group" aria-label="Filter projects">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :aria-pressed="category === active"
            @click="active = category"
          >
            {{ category }}
          </button>
        </div>

        <p v-if="loading" class="lead" role="status">Loading projects…</p>
        <div v-else class="grid projects">
          <article v-for="project in visible" :key="project.id" class="card">
            <div class="card-photo">
              <AppImage v-if="project.photo" :source="project.photo" />
              <div v-else class="cover" aria-hidden="true">{{ project.title }}</div>
            </div>
            <div class="card-body">
              <span class="meta">{{ project.client }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.summary }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import AppImage from '@/components/AppImage.vue'
import PageHeader from '@/components/PageHeader.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { loadProjects } from '@/services/projects'

usePageMeta({
  title: 'Projects',
  description:
    'Greenhouses, smart irrigation, fish ponds, orchards, boreholes and tank towers delivered or managed by NeG in Tanzania.',
})

const gallery = [
  {
    name: 'cgh-tall',
    alt: 'Cucumber crop in a client greenhouse',
    caption: 'Cucumbers flowering, 19 December 2026',
  },
  {
    name: 'cgh-first-transplant',
    alt: 'Transplanting cucumber seedlings',
    caption: 'First greenhouse transplanted, 29 November',
  },
  {
    name: 'cgh-pepper-transplant',
    alt: 'Transplanting coloured peppers',
    caption: 'Red and yellow peppers, 10 December',
  },
  { name: 'cgh-growing', alt: 'Young cucumber plants', caption: 'Growing on drip irrigation' },
  { name: 'cgh-flowers', alt: 'Cucumber flowers', caption: 'First flowers setting fruit' },
]

const greenhouses = [
  'Cucumber',
  'Red sweet pepper',
  'Yellow sweet pepper',
  'English cucumber, melon, cherry tomato',
]

const ALL = 'All projects'
const projects = ref([])
const loading = ref(true)
const active = ref(ALL)

// The filter buttons follow the categories in use, so a new one needs no code.
const categories = computed(() => [
  ALL,
  ...new Set(projects.value.map(({ category }) => category).filter(Boolean)),
])
const visible = computed(() =>
  projects.value.filter(({ category }) => active.value === ALL || category === active.value),
)

onMounted(async () => {
  projects.value = await loadProjects()
  loading.value = false
})
</script>

<style scoped>
.intro {
  max-width: 58ch;
}

.gallery {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: 230px 230px;
  gap: 12px;
}

figure {
  position: relative;
  overflow: hidden;
  margin: 0;
  border-radius: 18px;
}

figure:first-child {
  grid-row: span 2;
}

figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

figcaption {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 28px 14px 12px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.72));
  color: #fff;
  font-size: 13px;
  line-height: 1.35;
}

.houses {
  gap: 12px;
  margin: 16px 0 0;
}

.houses div {
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--card);
}

dt {
  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
}

dd {
  margin: 0;
  font: 700 16px/1.4 var(--font-display);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.filters button {
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--card);
  color: var(--ink);
  font: 600 15px var(--font-body);
  cursor: pointer;
}

.filters button[aria-pressed='true'] {
  border-color: var(--forest);
  background: var(--forest);
  color: #fff;
}

/* auto-fill keeps cards the same width when a filter leaves only one or two. */
.projects {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
}

.cover {
  display: grid;
  place-items: center;
  height: 100%;
  padding: 20px;
  color: var(--lime);
  font: 800 22px/1.2 var(--font-display);
  text-align: center;
}

@media (max-width: 760px) {
  .gallery {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 230px 160px 160px;
  }

  figure:first-child {
    grid-row: auto;
    grid-column: span 2;
  }
}
</style>
