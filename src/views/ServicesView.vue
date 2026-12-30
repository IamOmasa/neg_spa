<template>
  <div>
    <PageHeader eyebrow="Services" title="From the first survey to the final harvest" image="rig">
      Practical services delivered by people who run their own farm, backed by smart hardware tested
      at KIK Farm.
    </PageHeader>

    <section class="section">
      <div class="wrap grid" style="--min: 260px">
        <article v-for="service in services" :key="service.slug" class="card">
          <div class="card-photo"><AppImage :name="service.image" /></div>
          <div class="card-body">
            <h2>
              <RouterLink :to="`/services/${service.slug}`">{{ service.title }}</RouterLink>
            </h2>
            <p>{{ service.summary }}</p>
            <ul>
              <li v-for="point in service.points" :key="point">{{ point }}</li>
            </ul>
            <div class="card-links">
              <RouterLink class="card-link" :to="`/services/${service.slug}`"
                >See details →</RouterLink
              >
              <RouterLink class="card-link" :to="quote(service.title)">Get a quote →</RouterLink>
            </div>
          </div>
        </article>

        <aside class="panel advice">
          <h2>Not sure what you need?</h2>
          <p>
            Tell us where your farm is, how you get water and what you want to grow. We'll suggest
            where to start.
          </p>
          <RouterLink class="btn btn-lime" to="/quote">Ask our team</RouterLink>
        </aside>
      </div>
    </section>

    <section class="section soft">
      <div class="wrap">
        <SectionHeading eyebrow="How we work" title="Four simple steps" />
        <ol class="grid steps" style="--min: 220px">
          <li v-for="(step, index) in steps" :key="step.title" class="panel">
            <span class="number">{{ index + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="products" class="section">
      <div class="wrap">
        <SectionHeading eyebrow="Smart hardware" title="Products tested at KIK Farm" />
        <div class="grid" style="--min: 240px">
          <article v-for="product in products" :key="product.title" class="card">
            <div class="card-body">
              <span class="icon-box"><BaseIcon :name="product.icon" /></span>
              <h3>{{ product.title }}</h3>
              <p>{{ product.summary }}</p>
              <RouterLink class="card-link" :to="quote(product.title)">Inquire →</RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import AppImage from '@/components/AppImage.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import PageHeader from '@/components/PageHeader.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { products, services, steps } from '@/data/services'

usePageMeta({
  title: 'Irrigation, Borehole and Greenhouse Services in Tanzania',
  image: 'rig',
  description:
    'Farm surveys, boreholes and water systems, irrigation, greenhouse and farm management, agronomy and smart hardware in Tanzania.',
})

// Opens the quote form with this service already chosen.
const quote = (service) => ({ path: '/quote', query: { service } })
</script>

<style scoped>
.card-body h2 a {
  text-decoration: none;
}

.card-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 16px;
  margin-top: auto;
}

.card-body h2 {
  font-size: 19px;
  font-weight: 700;
  line-height: 1.25;
}

.advice {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 14px;
}

.advice h2 {
  font-size: 26px;
}

.steps {
  margin: 0;
  padding: 0;
  list-style: none;
}

.number {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-bottom: 14px;
  border-radius: 10px;
  background: var(--lime);
  color: var(--forest);
  font-weight: 800;
}
</style>
