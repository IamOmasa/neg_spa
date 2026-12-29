<template>
  <div>
    <PageHeader eyebrow="Get a quote" title="Tell us about your farm" image="client-drill">
      It takes about two minutes. We'll contact you with practical next steps, starting with a farm
      assessment if your project needs one.
    </PageHeader>

    <section class="section">
      <div class="wrap layout">
        <div v-if="status === 'sent'" ref="thanks" class="panel thanks" tabindex="-1" role="status">
          <h2>Asante sana!</h2>
          <p>
            We have your request and will contact you soon.
            <template v-if="reference">
              Your reference is <b>{{ reference }}</b
              >.
            </template>
          </p>
          <div class="btn-row">
            <RouterLink class="btn btn-lime" to="/projects">See our projects</RouterLink>
            <button class="btn btn-ghost" type="button" @click="status = 'idle'">
              Send another request
            </button>
          </div>
        </div>

        <form v-else class="form" @submit.prevent="submit">
          <h2>Your project</h2>
          <label>
            What do you need?
            <select v-model="form.service" required>
              <option value="" disabled>Choose a service</option>
              <option v-for="name in serviceNames" :key="name">{{ name }}</option>
            </select>
          </label>
          <div class="pair">
            <label>
              Region
              <select v-model="form.region" required>
                <option value="" disabled>Choose a region</option>
                <option v-for="region in regions" :key="region">{{ region }}</option>
              </select>
            </label>
            <label>
              District or village <small>Optional</small>
              <input v-model.trim="form.district" maxlength="80" />
            </label>
          </div>
          <div class="pair">
            <label>
              Farm size <small>Optional</small>
              <span class="size">
                <input v-model.trim="form.size" inputmode="decimal" maxlength="12" />
                <select v-model="form.unit" aria-label="Unit of farm size">
                  <option v-for="unit in sizeUnits" :key="unit">{{ unit }}</option>
                </select>
              </span>
            </label>
            <label>
              Water source <small>Optional</small>
              <select v-model="form.water">
                <option value="">Choose one</option>
                <option v-for="source in waterSources" :key="source">{{ source }}</option>
              </select>
            </label>
          </div>
          <label>
            When would you like to start? <small>Optional</small>
            <select v-model="form.start">
              <option value="">Choose one</option>
              <option v-for="time in startTimes" :key="time">{{ time }}</option>
            </select>
          </label>
          <label>
            Anything else we should know? <small>Optional</small>
            <textarea v-model.trim="form.notes" rows="3" maxlength="1500" />
          </label>

          <h2>How we reach you</h2>
          <div class="pair">
            <label>
              Full name
              <input v-model.trim="form.name" autocomplete="name" maxlength="80" required />
            </label>
            <label>
              Phone or WhatsApp
              <input
                v-model.trim="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="+255"
                pattern="[+0-9 \(\)\-]{9,20}"
                title="A phone number with at least 9 digits"
                required
              />
            </label>
          </div>
          <label>
            Email <small>Optional</small>
            <input v-model.trim="form.email" type="email" autocomplete="email" maxlength="120" />
          </label>

          <!-- Hidden from people. Spam programs fill it in, and those requests are ignored. -->
          <label class="trap" aria-hidden="true">
            Website <input v-model="form.website" tabindex="-1" autocomplete="off" />
          </label>

          <div class="btn-row">
            <button class="btn btn-forest" type="submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'Sending…' : 'Request my quote' }}
            </button>
            <a class="btn btn-line" :href="whatsappLink" target="_blank" rel="noopener">
              Send on WhatsApp instead
            </a>
          </div>
          <p class="meta">We only use these details to answer your request.</p>

          <p v-if="status === 'failed'" class="notice problem" role="alert">
            <b>Your request was not sent.</b> Nothing you typed is lost: press “Send on WhatsApp
            instead”, or call us on <a :href="site.phones[0].href">{{ site.phones[0].label }}</a
            >.
          </p>
        </form>

        <aside>
          <h2>What happens next</h2>
          <ol>
            <li v-for="step in nextSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          </ol>
          <p class="lead">
            Have a general question?
            <RouterLink to="/contact">Contact us</RouterLink>
          </p>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { site } from '@/config/site'
import { regions, sizeUnits, startTimes, waterSources } from '@/data/quoteOptions'
import { products, services } from '@/data/services'
import { quoteLines, sendQuoteRequest } from '@/services/quotes'
import { whatsappTo } from '@/services/whatsapp'

usePageMeta({
  title: 'Get a quote',
  description:
    'Request a quote from NeG AgriTechnologies for a farm survey, borehole, irrigation, greenhouse or farm management in Tanzania.',
})

const nextSteps = [
  { title: 'We contact you', text: 'By phone or WhatsApp, to understand your land and goals.' },
  { title: 'We assess the site', text: 'Where needed, we visit and survey the soil and water.' },
  {
    title: 'You get a clear quote',
    text: 'With a bill of materials, so you know what you pay for.',
  },
]

const serviceNames = [...services, ...products].map(({ title }) => title).concat('Not sure yet')

// Service and product links open this page as /quote?service=…
const { service } = useRoute().query
const form = reactive({
  service: serviceNames.includes(service) ? service : '',
  region: '',
  district: '',
  size: '',
  unit: sizeUnits[0],
  water: '',
  start: '',
  notes: '',
  name: '',
  phone: '',
  email: '',
  website: '',
})

const status = ref('idle') // idle | sending | sent | failed
const reference = ref('')
const thanks = ref(null)

const whatsappLink = computed(() =>
  whatsappTo([
    `Hello ${site.name}, I would like a quote.`,
    form.name && `Name: ${form.name}`,
    ...quoteLines({ ...form, service: form.service || 'Not sure yet' }),
  ]),
)

async function submit() {
  status.value = 'sending'
  try {
    reference.value = await sendQuoteRequest({ ...form })
    status.value = 'sent'
    // Keep the contact details, in case the visitor sends another request.
    Object.assign(form, { service: '', district: '', size: '', water: '', start: '', notes: '' })
    await nextTick()
    thanks.value?.focus()
    thanks.value?.scrollIntoView({ block: 'center' })
  } catch (error) {
    console.error('The quote request was not sent:', error)
    status.value = 'failed'
  }
}
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: clamp(28px, 4vw, 56px);
  align-items: start;
}

h2 {
  font-size: 24px;
}

.form h2:not(:first-child) {
  margin-top: 14px;
}

.size {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 8px;
}

.form .trap {
  position: absolute;
  left: -9999px;
}

.thanks {
  padding: clamp(28px, 4vw, 48px);
}

.thanks:focus {
  outline: none;
}

.thanks p {
  margin: 12px 0 24px;
  font-size: 18px;
}

.thanks b {
  color: var(--lime);
}

ol {
  display: grid;
  gap: 12px;
  margin: 18px 0 22px;
  padding: 0;
  list-style: none;
}

li {
  padding: 18px 20px;
  border-radius: 16px;
  background: var(--soft);
}

li p {
  margin-top: 4px;
  color: var(--mute);
  font-size: 15px;
}

aside a {
  color: var(--accent);
  font-weight: 600;
}

@media (max-width: 860px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
