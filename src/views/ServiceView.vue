<template>
  <div v-if="service">
    <PageHeader eyebrow="Services" :title="page.heading" :image="service.image">
      {{ page.intro }}
      <template #actions>
        <RouterLink class="btn btn-lime" :to="quote">Get a quote</RouterLink>
        <a class="btn btn-ghost" :href="whatsappLink" target="_blank" rel="noopener"
          >Ask on WhatsApp</a
        >
      </template>
    </PageHeader>

    <section class="section">
      <div class="wrap">
        <SectionHeading eyebrow="What you get" title="What's included" />
        <div class="grid" style="--min: 240px">
          <div v-for="item in page.included" :key="item.title" class="included">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading eyebrow="Our experience" :title="page.proof.title" />
        <p class="lead">{{ page.proof.text }}</p>
        <div class="grid photos" style="--min: 260px">
          <figure v-for="photo in page.proof.photos" :key="photo.name">
            <AppImage :name="photo.name" :alt="photo.caption" />
            <figcaption>{{ photo.caption }}</figcaption>
          </figure>
        </div>
        <div class="btn-row">
          <RouterLink
            v-for="story in page.proof.stories"
            :key="story.slug"
            class="btn btn-line"
            :to="{ name: 'story', params: { slug: story.slug } }"
            >{{ story.label }} →</RouterLink
          >
          <RouterLink class="btn btn-line" to="/projects">See our projects →</RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap columns">
        <div>
          <div class="eyebrow">Common questions</div>
          <h2>Before you start</h2>
        </div>
        <dl>
          <div v-for="{ q, a } in page.questions" :key="q">
            <dt>{{ q }}</dt>
            <dd>{{ a }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading eyebrow="Services" title="Other ways we can help" />
        <ServiceLinks :except="slug" />
      </div>
    </section>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed } from 'vue'
import AppImage from '@/components/AppImage.vue'
import PageHeader from '@/components/PageHeader.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ServiceLinks from '@/components/ServiceLinks.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { site } from '@/config/site'
import { servicePages } from '@/data/servicePages'
import { services } from '@/data/services'
import { breadcrumbs } from '@/services/structuredData'
import { whatsappTo } from '@/services/whatsapp'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps({ slug: { type: String, required: true } })

const service = computed(() => services.find(({ slug }) => slug === props.slug))
const page = computed(() => servicePages[props.slug])
const quote = computed(() => ({ path: '/quote', query: { service: service.value.title } }))
const whatsappLink = computed(() =>
  whatsappTo([`Hello ${site.name},`, `I would like to ask about: ${service.value.title}`]),
)

usePageMeta(() => {
  if (!service.value) return { title: 'Page not found', hidden: true }
  const { seoTitle, description } = page.value
  return {
    title: seoTitle,
    description,
    image: service.value.image,
    data: [
      {
        '@type': 'Service',
        name: service.value.title,
        description,
        url: `${site.url}/services/${props.slug}`,
        areaServed: { '@type': 'Country', name: 'Tanzania' },
        provider: { '@type': 'Organization', '@id': `${site.url}/#company`, name: site.name },
      },
      breadcrumbs([
        ['Services', '/services'],
        [service.value.title, `/services/${props.slug}`],
      ]),
    ],
  }
})
</script>

<style scoped>
.included {
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
}

.included p {
  margin-top: 6px;
  color: var(--mute);
}

.photos {
  margin: 28px 0 22px;
}

figure {
  margin: 0;
}

figure img {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 18px;
  object-fit: cover;
}

figcaption {
  margin-top: 8px;
  color: var(--mute);
  font-size: 14px;
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: clamp(20px, 4vw, 56px);
}

dl {
  margin: 0;
}

dl div {
  padding: 18px 0;
  border-top: 1px solid var(--line);
}

dt {
  font: 700 19px/1.3 var(--font-display);
}

dd {
  max-width: 68ch;
  margin: 6px 0 0;
  color: var(--mute);
}

@media (max-width: 860px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
</style>
