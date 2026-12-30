<template>
  <div :lang="language">
    <PageHeader :eyebrow="text.eyebrow" :title="text.title" image="client-drill">
      {{ text.intro }}
    </PageHeader>

    <section class="section">
      <div class="wrap languages" role="group" aria-label="Language / Lugha">
        <button
          v-for="{ code, label } in languages"
          :key="code"
          type="button"
          :lang="code"
          :aria-pressed="code === language"
          @click="language = code"
        >
          {{ label }}
        </button>
      </div>

      <div class="wrap layout">
        <div v-if="status === 'sent'" ref="thanks" class="panel thanks" tabindex="-1" role="status">
          <h2>{{ text.thanks }}</h2>
          <p>
            {{ text.received }}
            <template v-if="reference">
              {{ text.reference }} <b>{{ reference }}</b
              >.
            </template>
          </p>
          <div class="btn-row">
            <RouterLink class="btn btn-lime" to="/projects">{{ text.projects }}</RouterLink>
            <button class="btn btn-ghost" type="button" @click="status = 'idle'">
              {{ text.again }}
            </button>
          </div>
        </div>

        <form v-else class="form" @submit.prevent="submit">
          <h2>{{ text.project }}</h2>
          <label>
            {{ text.service }}
            <select v-model="form.service" required>
              <option value="" disabled>{{ text.chooseService }}</option>
              <option v-for="name in serviceNames" :key="name" :value="name">
                {{ translate(name) }}
              </option>
            </select>
          </label>
          <div class="pair">
            <label>
              {{ text.region }}
              <select v-model="form.region" required>
                <option value="" disabled>{{ text.chooseRegion }}</option>
                <option v-for="region in regions" :key="region" :value="region">
                  {{ translate(region) }}
                </option>
              </select>
            </label>
            <label>
              {{ text.district }} <small>{{ text.optional }}</small>
              <input v-model.trim="form.district" maxlength="80" />
            </label>
          </div>
          <div class="pair">
            <label>
              {{ text.size }} <small>{{ text.optional }}</small>
              <span class="size">
                <input v-model.trim="form.size" inputmode="decimal" maxlength="12" />
                <select v-model="form.unit" :aria-label="text.unit">
                  <option v-for="unit in sizeUnits" :key="unit" :value="unit">
                    {{ translate(unit) }}
                  </option>
                </select>
              </span>
            </label>
            <label>
              {{ text.water }} <small>{{ text.optional }}</small>
              <select v-model="form.water">
                <option value="">{{ text.choose }}</option>
                <option v-for="source in waterSources" :key="source" :value="source">
                  {{ translate(source) }}
                </option>
              </select>
            </label>
          </div>
          <label>
            {{ text.start }} <small>{{ text.optional }}</small>
            <select v-model="form.start">
              <option value="">{{ text.choose }}</option>
              <option v-for="time in startTimes" :key="time" :value="time">
                {{ translate(time) }}
              </option>
            </select>
          </label>
          <label>
            {{ text.notes }} <small>{{ text.optional }}</small>
            <textarea v-model.trim="form.notes" rows="3" maxlength="1500" />
          </label>

          <h2>{{ text.reach }}</h2>
          <div class="pair">
            <label>
              {{ text.name }}
              <input v-model.trim="form.name" autocomplete="name" maxlength="80" required />
            </label>
            <label>
              {{ text.phone }}
              <input
                v-model.trim="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="+255"
                pattern="[+0-9 \(\)\-]{9,20}"
                :title="text.phoneHint"
                required
              />
            </label>
          </div>
          <label>
            {{ text.email }} <small>{{ text.optional }}</small>
            <input v-model.trim="form.email" type="email" autocomplete="email" maxlength="120" />
          </label>

          <!-- Hidden from people. Spam programs fill it in, and those requests are ignored. -->
          <label class="trap" aria-hidden="true">
            Website <input v-model="form.website" tabindex="-1" autocomplete="off" />
          </label>

          <div class="btn-row">
            <button class="btn btn-forest" type="submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? text.sending : text.submit }}
            </button>
            <a class="btn btn-line" :href="whatsappLink" target="_blank" rel="noopener">
              {{ text.whatsapp }}
            </a>
          </div>
          <p class="meta">{{ text.privacy }}</p>

          <p v-if="status === 'failed'" class="notice problem" role="alert">
            <b>{{ text.failed }}</b> {{ text.failedHelp }}
            <a :href="site.phones[0].href">{{ site.phones[0].label }}</a
            >.
          </p>
        </form>

        <aside>
          <h2>{{ text.next }}</h2>
          <ol>
            <li v-for="step in text.steps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          </ol>
          <p class="lead">
            {{ text.question }}
            <RouterLink to="/contact">{{ text.contact }}</RouterLink>
          </p>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { site } from '@/config/site'
import { regions, sizeUnits, startTimes, waterSources } from '@/data/quoteOptions'
import { languages, quoteText, swahiliChoices } from '@/data/quoteText'
import { products, services } from '@/data/services'
import { quoteLines, sendQuoteRequest } from '@/services/quotes'
import { whatsappTo } from '@/services/whatsapp'

const route = useRoute()
const router = useRouter()

// /quote?lang=sw opens the page in Swahili. Phones set to Swahili get it by themselves.
const phoneLanguage = ref('en')
onMounted(() => {
  if (navigator.language?.startsWith('sw')) phoneLanguage.value = 'sw'
})
const language = computed({
  get() {
    const asked = route.query.lang
    if (languages.some(({ code }) => code === asked)) return asked
    return phoneLanguage.value
  },
  set: (lang) => router.replace({ query: { ...route.query, lang } }),
})
const text = computed(() => quoteText[language.value])
const translate = (choice) => (language.value === 'sw' && swahiliChoices[choice]) || choice

usePageMeta(() => ({
  title: language.value === 'sw' ? text.value.eyebrow : 'Get a Quote for Your Farm Project',
  image: 'client-drill',
  description:
    language.value === 'sw'
      ? 'Omba makadirio ya bei kutoka NeG AgriTechnologies: upimaji wa shamba, visima, umwagiliaji, greenhouse na usimamizi wa shamba Tanzania.'
      : 'Request a quote from NeG AgriTechnologies for a farm survey, borehole, irrigation, greenhouse or farm management in Tanzania.',
}))

const serviceNames = [...services, ...products].map(({ title }) => title).concat('Not sure yet')

// Service and product links open this page as /quote?service=…
const { service } = route.query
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
    text.value.message.hello,
    form.name && `${text.value.message.name}: ${form.name}`,
    ...quoteLines(
      { ...form, service: form.service || 'Not sure yet' },
      text.value.message,
      translate,
    ),
  ]),
)

async function submit() {
  status.value = 'sending'
  try {
    reference.value = await sendQuoteRequest({ ...form, language: language.value })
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
.languages {
  display: flex;
  gap: 6px;
  margin-bottom: 24px;
}

.languages button {
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--card);
  color: var(--ink);
  font: 600 15px var(--font-body);
  cursor: pointer;
}

.languages button[aria-pressed='true'] {
  border-color: var(--forest);
  background: var(--forest);
  color: #fff;
}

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
